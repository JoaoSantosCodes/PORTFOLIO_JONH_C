/**
 * Image Storage Utilities
 * 
 * Manages image uploads and storage using localStorage.
 * In production, this should be replaced with a backend API.
 */

export interface StoredImage {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: string;
  width?: number;
  height?: number;
}

const STORAGE_KEY = 'blog_images';
/** Limite aproximado (bytes) para não estourar quota do localStorage (tip. 5–10 MB) */
const SOFT_QUOTA_BYTES = 4 * 1024 * 1024;
/** Máximo de imagens guardadas; ao passar, as mais antigas são removidas ao adicionar nova */
const MAX_IMAGES = 15;

/**
 * Grava a lista de imagens no localStorage. Se der QuotaExceededError,
 * remove as mais antigas e tenta de novo até caber ou acabar a lista.
 */
function saveImages(images: StoredImage[]): void {
  let list = [...images];

  while (true) {
    try {
      const json = JSON.stringify(list);
      localStorage.setItem(STORAGE_KEY, json);
      return;
    } catch (e) {
      const isQuota = e instanceof DOMException && (e.name === 'QuotaExceededError' || e.code === 22);
      if (!isQuota || list.length === 0) {
        if (isQuota && list.length === 0) {
          throw new Error('Espaço de armazenamento cheio. Apague imagens antigas no gerenciador de mídia ou use URLs externas.');
        }
        throw e;
      }
      const byDate = [...list].sort((a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime());
      const oldest = byDate[0];
      list = list.filter((img) => img.id !== oldest.id);
    }
  }
}

/**
 * Convert File to base64 data URL
 */
export const fileToDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Get image dimensions from data URL
 */
export const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
};

/**
 * Validate image file
 */
export const validateImageFile = (file: File): { valid: boolean; error?: string } => {
  // Check file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Tipo de arquivo não suportado. Use JPEG, PNG, GIF ou WebP.',
    };
  }

  // Check file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'Arquivo muito grande. Tamanho máximo: 5MB.',
    };
  }

  return { valid: true };
};

/**
 * Compress image (basic client-side compression)
 */
export const compressImage = (
  dataUrl: string,
  maxWidth: number = 1920,
  maxHeight: number = 1920,
  quality: number = 0.8
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      // Calculate new dimensions
      if (width > maxWidth || height > maxHeight) {
        if (width > height) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        } else {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      resolve(compressedDataUrl);
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
};

/**
 * Convert image to WebP format with fallback
 * Returns both WebP and original format
 */
export const convertToWebP = (
  dataUrl: string,
  maxWidth: number = 1920,
  maxHeight: number = 1920,
  quality: number = 0.8
): Promise<{ webp: string | null; original: string }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      // Calculate new dimensions
      if (width > maxWidth || height > maxHeight) {
        if (width > height) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        } else {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      // Try to convert to WebP
      let webpDataUrl: string | null = null;
      try {
        // Check if browser supports WebP
        const webpSupported = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
        if (webpSupported) {
          webpDataUrl = canvas.toDataURL('image/webp', quality);
        }
      } catch {
        // WebP not supported, will use original
        webpDataUrl = null;
      }

      // Original format (JPEG or PNG)
      const originalFormat = dataUrl.includes('image/png') ? 'image/png' : 'image/jpeg';
      const originalDataUrl = canvas.toDataURL(originalFormat, quality);

      resolve({
        webp: webpDataUrl,
        original: originalDataUrl,
      });
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
};

/**
 * Upload and store image
 */
export const uploadImage = async (file: File): Promise<StoredImage> => {
  // Validate file
  const validation = validateImageFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  // Convert to data URL
  let dataUrl = await fileToDataURL(file);

  // Get dimensions
  const dimensions = await getImageDimensions(dataUrl);

  // Try to convert to WebP with fallback
  let webpDataUrl: string | null = null;
  try {
    const converted = await convertToWebP(dataUrl);
    webpDataUrl = converted.webp;
    // Use compressed original if WebP conversion succeeded
    if (converted.original) {
      dataUrl = converted.original;
    }
  } catch {
    // If WebP conversion fails, just compress normally
    if (file.size > 1024 * 1024) {
      dataUrl = await compressImage(dataUrl);
    }
  }

  // Fallback: compress if not already compressed
  if (!webpDataUrl && file.size > 1024 * 1024) {
    dataUrl = await compressImage(dataUrl);
  }

  // Create image object
  const image: StoredImage = {
    id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: file.name,
    url: dataUrl,
    webpUrl: webpDataUrl || undefined,
    size: file.size,
    type: file.type,
    uploadedAt: new Date().toISOString(),
    width: dimensions.width,
    height: dimensions.height,
  };

  // Save to storage (evict oldest if over limit before adding)
  let images = getAllImages();
  const sorted = [...images].sort((a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime());
  let totalSize = images.reduce((s, i) => s + (i.size || 0), 0);
  while ((totalSize + (image.size || 0) > SOFT_QUOTA_BYTES || images.length >= MAX_IMAGES) && sorted.length > 0) {
    const oldest = sorted.shift()!;
    images = images.filter((i) => i.id !== oldest.id);
    totalSize -= oldest.size || 0;
  }
  images.push(image);
  saveImages(images);

  return image;
};

/**
 * Get all stored images
 */
export const getAllImages = (): StoredImage[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

/**
 * Get image by ID
 */
export const getImageById = (id: string): StoredImage | null => {
  const images = getAllImages();
  return images.find((img) => img.id === id) || null;
};

/**
 * Delete image
 */
export const deleteImage = (id: string): boolean => {
  try {
    const images = getAllImages();
    const filtered = images.filter((img) => img.id !== id);
    saveImages(filtered);
    return true;
  } catch {
    return false;
  }
};

/**
 * Get storage size (approximate)
 */
export const getStorageSize = (): number => {
  const images = getAllImages();
  return images.reduce((total, img) => total + img.size, 0);
};

/**
 * Clear all images
 */
export const clearAllImages = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
