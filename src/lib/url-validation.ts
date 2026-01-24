/**
 * URL Validation Utilities
 * 
 * Helper functions for validating URLs in forms.
 */

/**
 * Validate URL format
 */
export const validateURL = (url: string): { valid: boolean; error?: string } => {
  if (!url || url.trim().length === 0) {
    return { valid: true }; // Empty is valid (optional fields)
  }

  try {
    const urlObj = new URL(url);
    
    // Check protocol
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return {
        valid: false,
        error: 'URL deve usar HTTP ou HTTPS',
      };
    }

    // Check for dangerous protocols
    const dangerousProtocols = ['javascript:', 'data:', 'vbscript:', 'file:', 'about:'];
    if (dangerousProtocols.some((protocol) => url.toLowerCase().startsWith(protocol))) {
      return {
        valid: false,
        error: 'URL inválida ou perigosa',
      };
    }

    return { valid: true };
  } catch {
    return {
      valid: false,
      error: 'URL inválida. Use o formato: https://exemplo.com',
    };
  }
};

/**
 * Validate image URL (more strict)
 */
export const validateImageURL = (url: string): { valid: boolean; error?: string } => {
  const baseValidation = validateURL(url);
  if (!baseValidation.valid) {
    return baseValidation;
  }

  if (!url || url.trim().length === 0) {
    return { valid: true }; // Empty is valid (optional fields)
  }

  // Check if URL looks like an image
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
  const urlLower = url.toLowerCase();
  const hasImageExtension = imageExtensions.some((ext) => urlLower.includes(ext));

  // Also check for common image CDN patterns
  const imageCDNPatterns = [
    'cloudinary.com',
    'imgix.net',
    'unsplash.com',
    'pexels.com',
    'images.unsplash.com',
  ];
  const hasImageCDN = imageCDNPatterns.some((pattern) => urlLower.includes(pattern));

  if (!hasImageExtension && !hasImageCDN) {
    return {
      valid: false,
      error: 'URL não parece ser uma imagem válida',
    };
  }

  return { valid: true };
};

/**
 * Sanitize URL (remove dangerous parts)
 */
export const sanitizeURL = (url: string): string => {
  if (!url || typeof url !== 'string') return '';

  const trimmed = url.trim();

  // Remove javascript: and data: URLs
  const dangerousProtocols = ['javascript:', 'data:', 'vbscript:', 'file:', 'about:'];
  if (dangerousProtocols.some((protocol) => trimmed.toLowerCase().startsWith(protocol))) {
    return '';
  }

  // Ensure http:// or https://
  if (trimmed && !trimmed.match(/^https?:\/\//i)) {
    // Try to add https:// if it looks like a domain
    if (trimmed.match(/^[a-z0-9.-]+\.[a-z]{2,}/i)) {
      return `https://${trimmed}`;
    }
  }

  return trimmed;
};
