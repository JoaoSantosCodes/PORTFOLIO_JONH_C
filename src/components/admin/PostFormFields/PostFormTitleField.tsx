import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormError } from '@/components/ui/form-error';
import { getCharacterCount, formatCharacterCount } from '@/lib/forms';

interface PostFormTitleFieldProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

/**
 * PostFormTitleField Component
 * 
 * Title field for the post form.
 */
export const PostFormTitleField = ({ value, onChange, error }: PostFormTitleFieldProps) => {
  const characterCount = getCharacterCount(value);
  const maxLength = 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Título</CardTitle>
      </CardHeader>
      <CardContent>
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Digite o título do post..."
          required
          aria-label="Título do post"
          aria-describedby={error ? 'title-error' : 'title-description'}
          aria-invalid={!!error}
          className={`text-lg ${error ? 'border-destructive' : ''}`}
        />
        <p id="title-description" className="sr-only">
          Título do post que será exibido no blog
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
