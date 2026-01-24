import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormError } from '@/components/ui/form-error';
import { generateSlug } from '@/lib/blog-storage';

interface PostFormSlugFieldProps {
  value: string;
  onChange: (value: string) => void;
  autoSlug: boolean;
  onAutoSlugChange: (value: boolean) => void;
  title: string;
  error?: string;
  onValidate?: (field: string, value: string) => void;
  onErrorClear?: (field: string) => void;
}

/**
 * PostFormSlugField Component
 * 
 * Slug field for the post form with auto-generation option.
 */
export const PostFormSlugField = ({
  value,
  onChange,
  autoSlug,
  onAutoSlugChange,
  title,
  error,
  onValidate,
  onErrorClear,
}: PostFormSlugFieldProps) => {
  const handleSlugChange = (newSlug: string) => {
    const sanitized = newSlug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    onChange(sanitized);
    onAutoSlugChange(false);
    
    if (sanitized.trim().length > 0) {
      onValidate?.('slug', sanitized);
    } else {
      onErrorClear?.('slug');
    }
  };

  const handleAutoSlugToggle = (checked: boolean) => {
    onAutoSlugChange(checked);
    if (checked) {
      const newSlug = generateSlug(title);
      onChange(newSlug);
      if (title.trim().length >= 3) {
        onValidate?.('slug', newSlug);
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>URL (Slug)</CardTitle>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoSlug"
              checked={autoSlug}
              onChange={(e) => handleAutoSlugToggle(e.target.checked)}
              className="w-4 h-4"
              aria-label="Gerar slug automaticamente"
            />
            <Label htmlFor="autoSlug" className="text-sm font-normal cursor-pointer">
              Gerar automaticamente
            </Label>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Input
          value={value}
          onChange={(e) => handleSlugChange(e.target.value)}
          placeholder="url-do-post"
          required
          disabled={autoSlug}
          aria-label="URL do post (slug)"
          aria-describedby={error ? 'slug-error' : 'slug-description'}
          aria-invalid={!!error}
          className={`font-mono ${error ? 'border-destructive' : ''}`}
        />
        <p id="slug-description" className="sr-only">
          URL amigável do post, gerada automaticamente a partir do título
        </p>
        <FormError error={error} />
        <p className="text-xs text-muted-foreground mt-2">
          URL será: /blog/{value || 'url-do-post'}
        </p>
      </CardContent>
    </Card>
  );
};
