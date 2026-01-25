/**
 * Validation Utilities
 * 
 * Form validation helpers for admin panel.
 */

/**
 * Validate blog post title
 */
export const validateTitle = (title: string): { valid: boolean; error?: string } => {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: 'Título é obrigatório' };
  }
  if (title.length < 5) {
    return { valid: false, error: 'Título deve ter pelo menos 5 caracteres' };
  }
  if (title.length > 100) {
    return { valid: false, error: 'Título deve ter no máximo 100 caracteres' };
  }
  return { valid: true };
};

/**
 * Validate slug
 */
export const validateSlug = (slug: string): { valid: boolean; error?: string } => {
  if (!slug || slug.trim().length === 0) {
    return { valid: false, error: 'URL é obrigatória' };
  }
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return { valid: false, error: 'URL deve conter apenas letras minúsculas, números e hífens' };
  }
  if (slug.length < 3) {
    return { valid: false, error: 'URL deve ter pelo menos 3 caracteres' };
  }
  if (slug.length > 50) {
    return { valid: false, error: 'URL deve ter no máximo 50 caracteres' };
  }
  return { valid: true };
};

/**
 * Validate excerpt
 */
export const validateExcerpt = (excerpt: string): { valid: boolean; error?: string } => {
  if (!excerpt || excerpt.trim().length === 0) {
    return { valid: false, error: 'Resumo é obrigatório' };
  }
  if (excerpt.length < 20) {
    return { valid: false, error: 'Resumo deve ter pelo menos 20 caracteres' };
  }
  if (excerpt.length > 300) {
    return { valid: false, error: 'Resumo deve ter no máximo 300 caracteres' };
  }
  return { valid: true };
};

/**
 * Validate content
 */
export const validateContent = (content: string): { valid: boolean; error?: string } => {
  if (!content || content.trim().length === 0) {
    return { valid: false, error: 'Conteúdo é obrigatório' };
  }
  if (content.length < 50) {
    return { valid: false, error: 'Conteúdo deve ter pelo menos 50 caracteres' };
  }
  return { valid: true };
};

/**
 * Validate date
 */
export const validateDate = (date: string): { valid: boolean; error?: string } => {
  if (!date) {
    return { valid: false, error: 'Data é obrigatória' };
  }
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return { valid: false, error: 'Data inválida' };
  }
  return { valid: true };
};

/**
 * Validate category
 */
export const validateCategory = (category: string): { valid: boolean; error?: string } => {
  const validCategories = ['Tecnologia', 'Criatividade', 'Automação', 'Desenvolvimento', 'Infraestrutura'];
  if (!category || !validCategories.includes(category)) {
    return { valid: false, error: 'Categoria inválida' };
  }
  return { valid: true };
};

/**
 * Validate entire blog post
 */
export const validateBlogPost = (post: {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
}): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  const titleValidation = validateTitle(post.title);
  if (!titleValidation.valid) {
    errors.title = titleValidation.error || '';
  }

  const slugValidation = validateSlug(post.slug);
  if (!slugValidation.valid) {
    errors.slug = slugValidation.error || '';
  }

  const excerptValidation = validateExcerpt(post.excerpt);
  if (!excerptValidation.valid) {
    errors.excerpt = excerptValidation.error || '';
  }

  const contentValidation = validateContent(post.content);
  if (!contentValidation.valid) {
    errors.content = contentValidation.error || '';
  }

  const dateValidation = validateDate(post.date);
  if (!dateValidation.valid) {
    errors.date = dateValidation.error || '';
  }

  const categoryValidation = validateCategory(post.category);
  if (!categoryValidation.valid) {
    errors.category = categoryValidation.error || '';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate image URL
 */
export const validateImageURL = (url: string): { valid: boolean; error?: string } => {
  if (!url || url.trim().length === 0) {
    return { valid: false, error: 'URL da imagem é obrigatória' };
  }

  // Check if it's a data URL
  if (url.startsWith('data:image/')) {
    return { valid: true };
  }

  // Check if it's a valid HTTP/HTTPS URL
  try {
    const urlObj = new URL(url);
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return { valid: false, error: 'URL deve usar HTTP ou HTTPS' };
    }

    // Check if it's an image file extension
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    const pathname = urlObj.pathname.toLowerCase();
    const hasImageExtension = imageExtensions.some(ext => pathname.endsWith(ext));

    if (!hasImageExtension && !url.includes('image') && !url.includes('img')) {
      // Allow URLs without extension if they contain image-related keywords
      // This is lenient to allow CDN URLs
      return { valid: true };
    }

    return { valid: true };
  } catch {
    return { valid: false, error: 'URL inválida' };
  }
};
