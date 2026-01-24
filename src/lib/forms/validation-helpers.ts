/**
 * Validation helper functions for forms
 */

/**
 * Create a required validation rule
 */
export const required = (message = 'Este campo é obrigatório') => ({
  validate: (value: unknown) => {
    if (value === null || value === undefined || value === '') {
      return message;
    }
    if (typeof value === 'string' && value.trim().length === 0) {
      return message;
    }
    return true;
  },
  message,
});

/**
 * Create a min length validation rule
 */
export const minLength = (min: number, message?: string) => ({
  validate: (value: string) => {
    if (typeof value !== 'string') {
      return message || `Deve ser uma string`;
    }
    if (value.length < min) {
      return message || `Deve ter pelo menos ${min} caracteres`;
    }
    return true;
  },
  message: message || `Mínimo ${min} caracteres`,
});

/**
 * Create a max length validation rule
 */
export const maxLength = (max: number, message?: string) => ({
  validate: (value: string) => {
    if (typeof value !== 'string') {
      return message || `Deve ser uma string`;
    }
    if (value.length > max) {
      return message || `Deve ter no máximo ${max} caracteres`;
    }
    return true;
  },
  message: message || `Máximo ${max} caracteres`,
});

/**
 * Create a pattern validation rule
 */
export const pattern = (regex: RegExp, message: string) => ({
  validate: (value: string) => {
    if (typeof value !== 'string') {
      return message;
    }
    if (!regex.test(value)) {
      return message;
    }
    return true;
  },
  message,
});

/**
 * Create an email validation rule
 */
export const email = (message = 'Email inválido') => ({
  validate: (value: string) => {
    if (typeof value !== 'string') {
      return message;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return message;
    }
    return true;
  },
  message,
});

/**
 * Create a URL validation rule
 */
export const url = (message = 'URL inválida') => ({
  validate: (value: string) => {
    if (typeof value !== 'string' || value.trim().length === 0) {
      return true; // Optional field
    }
    try {
      new URL(value);
      return true;
    } catch {
      return message;
    }
  },
  message,
});

/**
 * Create a custom validation rule
 */
export const custom = <T = unknown>(
  validator: (value: T) => boolean | string,
  message?: string
) => ({
  validate: validator,
  message: message || 'Validação falhou',
});
