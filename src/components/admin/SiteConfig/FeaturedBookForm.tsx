import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { FeaturedBookConfig } from '@/lib/supabase/site-config';

interface FeaturedBookFormProps {
  value: FeaturedBookConfig;
  onChange: (v: FeaturedBookConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function FeaturedBookForm({ value, onChange, onSave, saving }: FeaturedBookFormProps) {
  const formats = (value.availableFormats ?? []).join(', ');
  return (
    <Card>
      <CardHeader>
        <CardTitle>Livro em destaque</CardTitle>
        <p className="text-sm text-muted-foreground">
          Obra literária exibida na seção “Obras Literárias” da home.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="book-section-title">Título da seção</Label>
          <Input
            id="book-section-title"
            value={value.sectionTitle ?? ''}
            onChange={(e) => onChange({ ...value, sectionTitle: e.target.value || undefined })}
            placeholder="Obras Literárias"
          />
          <p className="text-xs text-muted-foreground">Texto exibido no divisor da seção na home.</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-title">Título do livro</Label>
          <Input
            id="book-title"
            value={value.title ?? ''}
            onChange={(e) => onChange({ ...value, title: e.target.value })}
            placeholder="O Relojoeiro e o Menino de Papel"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-desc">Descrição</Label>
          <Textarea
            id="book-desc"
            value={value.description ?? ''}
            onChange={(e) => onChange({ ...value, description: e.target.value })}
            placeholder="Uma narrativa envolvente que entrelaça o tempo, a memória..."
            rows={4}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-desc2">Descrição complementar (opcional)</Label>
          <Textarea
            id="book-desc2"
            value={value.description2 ?? ''}
            onChange={(e) => onChange({ ...value, description2: e.target.value || undefined })}
            placeholder="Neste universo onde o fantástico encontra o cotidiano..."
            rows={3}
          />
          <p className="text-xs text-muted-foreground">Segundo parágrafo exibido na seção. Se vazio, usa o texto padrão.</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-amazon">URL (Amazon ou outra loja)</Label>
          <Input
            id="book-amazon"
            type="url"
            value={value.amazonUrl ?? ''}
            onChange={(e) => onChange({ ...value, amazonUrl: e.target.value })}
            placeholder="https://amazon.com/..."
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-formats">Formatos disponíveis (separados por vírgula)</Label>
          <Input
            id="book-formats"
            value={formats}
            onChange={(e) =>
              onChange({
                ...value,
                availableFormats: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
              })
            }
            placeholder="e-book, físico"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-cover">URL da capa (opcional)</Label>
          <Input
            id="book-cover"
            type="url"
            value={value.coverImage ?? ''}
            onChange={(e) => onChange({ ...value, coverImage: e.target.value || undefined })}
            placeholder="https://..."
          />
        </div>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Livro'}
        </Button>
      </CardContent>
    </Card>
  );
}
