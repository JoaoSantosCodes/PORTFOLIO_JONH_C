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

  // Save to storage
  const images = getAllImages();
  images.push(image);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(images));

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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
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
