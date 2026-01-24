import { useState, useCallback } from 'react';

export interface ValidationRule<T = unknown> {
  validate: (value: T) => boolean | string;
  message?: string;
}

export interface UseFormValidationOptions<T extends Record<string, unknown>> {
  initialValues: T;
  rules?: Partial<Record<keyof T, ValidationRule[]>>;
  onSubmit?: (values: T) => void | Promise<void>;
}

export interface UseFormValidationReturn<T extends Record<string, unknown>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  setValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setValues: (values: Partial<T>) => void;
  setError: <K extends keyof T>(field: K, error: string | undefined) => void;
  setTouched: <K extends keyof T>(field: K, touched: boolean) => void;
  validateField: <K extends keyof T>(field: K) => boolean;
  validateAll: () => boolean;
  handleSubmit: (e?: React.FormEvent) => Promise<void>;
  reset: () => void;
  resetField: <K extends keyof T>(field: K) => void;
}

/**
 * Custom hook for form validation
 */
export function useFormValidation<T extends Record<string, unknown>>(
  options: UseFormValidationOptions<T>
): UseFormValidationReturn<T> {
  const { initialValues, rules = {}, onSubmit } = options;

  const [values, setValuesState] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const setValue = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setValuesState((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const setValues = useCallback((newValues: Partial<T>) => {
    setValuesState((prev) => ({ ...prev, ...newValues }));
  }, []);

  const setError = useCallback(<K extends keyof T>(field: K, error: string | undefined) => {
    setErrors((prev) => {
      if (error === undefined) {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      }
      return { ...prev, [field]: error };
    });
  }, []);

  const setTouchedField = useCallback(<K extends keyof T>(field: K, isTouched: boolean) => {
    setTouched((prev) => ({ ...prev, [field]: isTouched }));
  }, []);

  const validateField = useCallback(<K extends keyof T>(field: K): boolean => {
    const fieldRules = rules[field];
    if (!fieldRules || fieldRules.length === 0) {
      return true;
    }

    const value = values[field];
    for (const rule of fieldRules) {
      const result = rule.validate(value);
      if (result !== true) {
        const errorMessage = typeof result === 'string' ? result : (rule.message || 'Campo inválido');
        setError(field, errorMessage);
        return false;
      }
    }

    setError(field, undefined);
    return true;
  }, [values, rules, setError]);

  const validateAll = useCallback((): boolean => {
    let isValid = true;
    const newErrors: Partial<Record<keyof T, string>> = {};

    Object.keys(rules).forEach((field) => {
      const fieldRules = rules[field as keyof T];
      if (!fieldRules || fieldRules.length === 0) {
        return;
      }

      const value = values[field as keyof T];
      for (const rule of fieldRules) {
        const result = rule.validate(value);
        if (result !== true) {
          isValid = false;
          const errorMessage = typeof result === 'string' ? result : (rule.message || 'Campo inválido');
          newErrors[field as keyof T] = errorMessage;
          break;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [values, rules]);

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    // Mark all fields as touched
    const allTouched: Partial<Record<keyof T, boolean>> = {};
    Object.keys(values).forEach((field) => {
      allTouched[field as keyof T] = true;
    });
    setTouched(allTouched);

    if (!validateAll()) {
      return;
    }

    if (onSubmit) {
      await onSubmit(values);
    }
  }, [values, validateAll, onSubmit]);

  const reset = useCallback(() => {
    setValuesState(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const resetField = useCallback(<K extends keyof T>(field: K) => {
    setValue(field, initialValues[field]);
    setError(field, undefined);
    setTouchedField(field, false);
  }, [initialValues, setValue, setError, setTouchedField]);

  const isValid = Object.keys(errors).length === 0;

  return {
    values,
    errors,
    touched,
    isValid,
    setValue,
    setValues,
    setError,
    setTouched: setTouchedField,
    validateField,
    validateAll,
    handleSubmit,
    reset,
    resetField,
  };
}
