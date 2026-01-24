import { CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FieldStatusProps {
  isValid?: boolean;
  isTouched?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
}

/**
 * FieldStatus Component
 * 
 * Visual indicator for field validation status.
 * Shows success icon when valid, error icon when invalid.
 * 
 * @param isValid - Whether the field is valid
 * @param isTouched - Whether the field has been touched/interacted with
 * @param error - Error message to display
 * @param helperText - Helper text to display
 * @param className - Additional CSS classes
 */
export const FieldStatus = ({
  isValid,
  isTouched,
  error,
  helperText,
  className,
}: FieldStatusProps) => {
  if (!isTouched) return null;

  if (isValid && !error) {
    return (
      <div className={cn('flex items-center gap-2 text-xs text-green-600 dark:text-green-400 mt-1', className)}>
        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
        <span>{helperText || 'Campo válido'}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn('flex items-center gap-2 text-xs text-destructive mt-1', className)}>
        <AlertCircle className="w-3 h-3" aria-hidden="true" />
        <span>{error}</span>
      </div>
    );
  }

  return null;
};
