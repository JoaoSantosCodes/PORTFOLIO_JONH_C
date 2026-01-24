/**
 * Form helper functions
 */

/**
 * Get character count for a field
 */
export const getCharacterCount = (value: string | undefined | null): number => {
  if (!value || typeof value !== 'string') {
    return 0;
  }
  return value.length;
};

/**
 * Format character count display
 */
export const formatCharacterCount = (current: number, max?: number): string => {
  if (max !== undefined) {
    return `${current}/${max} caracteres`;
  }
  return `${current} caracteres`;
};

/**
 * Check if field is valid based on errors
 */
export const isFieldValid = (errors: Record<string, string>, field: string): boolean => {
  return !errors[field];
};

/**
 * Check if field has been touched
 */
export const isFieldTouched = (touched: Record<string, boolean>, field: string): boolean => {
  return !!touched[field];
};

/**
 * Get field status (valid, invalid, untouched)
 */
export type FieldStatus = 'valid' | 'invalid' | 'untouched';

export const getFieldStatus = (
  errors: Record<string, string>,
  touched: Record<string, boolean>,
  field: string
): FieldStatus => {
  if (!touched[field]) {
    return 'untouched';
  }
  return errors[field] ? 'invalid' : 'valid';
};

/**
 * Debounce function for form inputs
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
};
