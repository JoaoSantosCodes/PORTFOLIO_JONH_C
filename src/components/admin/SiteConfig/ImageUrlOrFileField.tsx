import { useRef, useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { uploadImage } from '@/lib/image-storage';
import { toast } from 'sonner';

interface ImageUrlOrFileFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

/**
 * Campo que aceita URL da imagem ou upload de arquivo.
 */
export function ImageUrlOrFileField({
  id,
  label,
  value,
  onChange,
  placeholder = 'https://...',
}: ImageUrlOrFileFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const image = await uploadImage(file);
      onChange(image.url);
      toast.success('Imagem enviada. Salve o formulário para aplicar.');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao enviar imagem.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          id={id}
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value || '')}
          placeholder={placeholder}
          className="flex-1"
        />
        <div className="flex items-center gap-1 text-sm text-muted-foreground shrink-0">
          <span className="hidden sm:inline">ou</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            className="sr-only"
            aria-label="Enviar arquivo"
            onChange={handleFileChange}
            disabled={uploading}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="gap-1.5"
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Upload className="h-4 w-4" aria-hidden />
            )}
            {uploading ? 'Enviando…' : 'Enviar arquivo'}
          </Button>
        </div>
      </div>
    </div>
  );
}
