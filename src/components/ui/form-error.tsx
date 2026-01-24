import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

interface FormErrorProps {
  error?: string;
  className?: string;
}

/**
 * Form Error Component
 * 
 * Displays form validation errors with consistent styling.
 */
export const FormError = ({ error, className }: FormErrorProps) => {
  if (!error) return null;

  return (
    <Alert variant="destructive" className={cn('mt-2', className)}>
      <AlertCircle className="w-4 h-4" />
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  );
};
