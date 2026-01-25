import { useState, KeyboardEvent } from 'react';
import { X, Plus, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

interface PostFormTagsFieldProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

/**
 * PostFormTagsField Component
 * 
 * Tags input field with add/remove functionality.
 */
export const PostFormTagsField = ({
  tags,
  onChange,
}: PostFormTagsFieldProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddTag = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !tags.includes(trimmed) && trimmed.length > 0) {
      onChange([...tags, trimmed]);
      setInputValue('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
      // Remove last tag on backspace when input is empty
      handleRemoveTag(tags[tags.length - 1]);
    }
  };

  const handleInputChange = (value: string) => {
    // Remove commas and trim
    const cleaned = value.replace(/,/g, '').trim();
    setInputValue(cleaned);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Tag className="w-5 h-5" />
          Tags
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="tags-input">Adicionar tags</Label>
          <div className="flex gap-2">
            <Input
              id="tags-input"
              type="text"
              placeholder="Digite uma tag e pressione Enter ou vírgula"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1"
              aria-label="Adicionar tag"
            />
            <Button
              type="button"
              onClick={handleAddTag}
              disabled={!inputValue.trim()}
              size="sm"
              aria-label="Adicionar tag"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Pressione Enter ou vírgula para adicionar. Use Backspace para remover a última tag.
          </p>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="flex items-center gap-1 px-2 py-1"
              >
                <span>{tag}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveTag(tag)}
                  className="h-auto p-0 w-4 h-4 hover:bg-destructive hover:text-destructive-foreground"
                  aria-label={`Remover tag ${tag}`}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            ))}
          </div>
        )}

        {tags.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Nenhuma tag adicionada. Tags ajudam na organização e busca dos posts.
          </p>
        )}
      </CardContent>
    </Card>
  );
};
