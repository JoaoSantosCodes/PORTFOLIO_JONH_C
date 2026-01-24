import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormError } from '@/components/ui/form-error';
import { getCharacterCount, formatCharacterCount } from '@/lib/forms';

interface PostFormExcerptFieldProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

/**
 * PostFormExcerptField Component
 * 
 * Excerpt field for the post form.
 */
export const PostFormExcerptField = ({ value, onChange, error }: PostFormExcerptFieldProps) => {
  const characterCount = getCharacterCount(value);
  const maxLength = 300;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo</CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Breve descrição do post (aparece na listagem)..."
          rows={3}
          required
          aria-label="Resumo do post"
          aria-describedby={error ? 'excerpt-error' : 'excerpt-description'}
          aria-invalid={!!error}
          className={error ? 'border-destructive' : ''}
        />
        <p id="excerpt-description" className="sr-only">
          Breve resumo do post que será exibido na listagem do blog
        </p>
        <FormError error={error} />
        {value && !error && (
          <p className="text-xs text-muted-foreground mt-1">
            {formatCharacterCount(characterCount, maxLength)}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
