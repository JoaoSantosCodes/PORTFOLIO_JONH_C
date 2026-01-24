/**
 * HTML Sanitizer
 * 
 * Basic client-side HTML sanitization to prevent XSS attacks.
 * For production, use a proper library like DOMPurify.
 */

/**
 * Sanitize HTML content by removing potentially dangerous tags and attributes
 * @param html - HTML string to sanitize
 * @returns Sanitized HTML string
 */
export const sanitizeHTML = (html: string): string => {
  if (!html || typeof html !== 'string') return '';

  // Create a temporary DOM element
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;

  // List of allowed tags
  const allowedTags = [
    'p', 'br', 'strong', 'em', 'u', 's', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'a', 'img',
    'div', 'span', 'table', 'thead', 'tbody', 'tr', 'td', 'th',
  ];

  // List of allowed attributes per tag
  const allowedAttributes: Record<string, string[]> = {
    a: ['href', 'title', 'target', 'rel'],
    img: ['src', 'alt', 'title', 'width', 'height', 'loading', 'decoding', 'srcset', 'sizes', 'class'],
    code: ['class'],
    pre: ['class'],
    div: ['class'],
    span: ['class'],
    p: ['class'],
    h1: ['class'],
    h2: ['class'],
    h3: ['class'],
    h4: ['class'],
    h5: ['class'],
    h6: ['class'],
  };

  // Remove script tags and their content
  const scripts = tempDiv.querySelectorAll('script, style, iframe, object, embed, form, input, button');
  scripts.forEach((el) => el.remove());

  // Process all elements
  const allElements = tempDiv.querySelectorAll('*');
  allElements.forEach((el) => {
    const tagName = el.tagName.toLowerCase();

    // Remove disallowed tags
    if (!allowedTags.includes(tagName)) {
      el.outerHTML = el.innerHTML;
      return;
    }

    // Remove dangerous attributes
    const allowedAttrs = allowedAttributes[tagName] || [];
    Array.from(el.attributes).forEach((attr) => {
      const attrName = attr.name.toLowerCase();

      // Remove javascript: and data: URLs
      if (attrName === 'href' || attrName === 'src') {
        const value = attr.value.toLowerCase();
        if (value.startsWith('javascript:') || value.startsWith('data:text/html') || value.startsWith('vbscript:')) {
          el.removeAttribute(attrName);
          return;
        }
      }

      // Remove event handlers (onclick, onerror, etc.)
      if (attrName.startsWith('on')) {
        el.removeAttribute(attrName);
        return;
      }

      // Remove disallowed attributes
      if (!allowedAttrs.includes(attrName) && attrName !== 'id') {
        el.removeAttribute(attrName);
      }
    });

    // Ensure target="_blank" links have rel="noopener noreferrer"
    if (tagName === 'a' && el.getAttribute('target') === '_blank') {
      const rel = el.getAttribute('rel') || '';
      if (!rel.includes('noopener')) {
        el.setAttribute('rel', `${rel} noopener noreferrer`.trim());
      }
    }
  });

  return tempDiv.innerHTML;
};

/**
 * Sanitize text content (strip all HTML)
 * @param html - HTML string
 * @returns Plain text string
 */
export const stripHTML = (html: string): string => {
  if (!html || typeof html !== 'string') return '';

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || '';
};

/**
 * Validate URL to prevent javascript: and data: URLs
 * @param url - URL to validate
 * @returns true if URL is safe
 */
export const isValidURL = (url: string): boolean => {
  if (!url || typeof url !== 'string') return false;

  const lowerUrl = url.toLowerCase().trim();
  const dangerousProtocols = ['javascript:', 'data:text/html', 'vbscript:', 'file:', 'about:'];

  return !dangerousProtocols.some((protocol) => lowerUrl.startsWith(protocol));
};
