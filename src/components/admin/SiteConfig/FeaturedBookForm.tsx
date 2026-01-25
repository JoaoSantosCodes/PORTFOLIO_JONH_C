import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { FeaturedBookConfig, BookItemConfig } from '@/lib/supabase/site-config';
import { ImageUrlOrFileField } from './ImageUrlOrFileField';
import { Plus, Trash2 } from 'lucide-react';

const emptyBook = (): BookItemConfig => ({
  title: '',
  description: '',
  amazonUrl: '',
  availableFormats: [],
});

interface FeaturedBookFormProps {
  value: FeaturedBookConfig;
  onChange: (v: FeaturedBookConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function FeaturedBookForm({ value, onChange, onSave, saving }: FeaturedBookFormProps) {
  const books = value.books ?? [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeIndex = books.length ? Math.min(selectedIndex, books.length - 1) : 0;
  const book = books[safeIndex] ?? emptyBook();

  const setBook = (b: BookItemConfig) => {
    const next = [...books];
    next[safeIndex] = b;
    onChange({ ...value, books: next });
  };

  const addBook = () => {
    const next = [...books, emptyBook()];
    onChange({ ...value, books: next });
    setSelectedIndex(next.length - 1);
  };

  const removeBook = () => {
    if (books.length <= 1) return;
    const next = books.filter((_, i) => i !== safeIndex);
    onChange({ ...value, books: next });
    setSelectedIndex(Math.max(0, safeIndex - 1));
  };

  const formats = (book.availableFormats ?? []).join(', ');
  const bookLabel = (b: BookItemConfig, i: number) => b.title?.trim() || `Livro ${i + 1}`;

  const hasAny = books.length > 0;
  if (!hasAny) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Obras Literárias</CardTitle>
          <p className="text-sm text-muted-foreground">
            Livros exibidos na seção “Obras Literárias” da home. Você pode ter vários (ex.: 5 livros).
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
          </div>
          <p className="text-muted-foreground text-sm">Nenhum livro. Adicione pelo menos um para exibir na home.</p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={addBook} className="gap-1.5">
              <Plus size={16} /> Adicionar livro
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Obras Literárias</CardTitle>
        <p className="text-sm text-muted-foreground">
          Livros exibidos na seção “Obras Literárias” da home. Você pode ter vários (ex.: 5 livros); o visitante escolhe qual ver.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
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

        <div className="space-y-3">
          <Label>Livros</Label>
          <div className="flex flex-wrap gap-2">
            {books.map((b, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedIndex(i)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${i === safeIndex ? 'bg-primary/15 border-primary text-foreground' : 'bg-muted/50 border-border text-muted-foreground hover:text-foreground'}`}
              >
                {bookLabel(b, i)}
              </button>
            ))}
            <button
              type="button"
              onClick={addBook}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Plus size={14} /> Adicionar livro
            </button>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-border pt-4">
          <h4 className="font-medium">Livro selecionado</h4>
          <div className="grid gap-2">
            <Label htmlFor="book-title">Título do livro</Label>
            <Input
              id="book-title"
              value={book.title ?? ''}
              onChange={(e) => setBook({ ...book, title: e.target.value })}
              placeholder="O Relojoeiro e o Menino de Papel"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="book-desc">Descrição</Label>
            <Textarea
              id="book-desc"
              value={book.description ?? ''}
              onChange={(e) => setBook({ ...book, description: e.target.value })}
              placeholder="Uma narrativa envolvente que entrelaça o tempo, a memória..."
              rows={4}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="book-desc2">Descrição complementar (opcional)</Label>
            <Textarea
              id="book-desc2"
              value={book.description2 ?? ''}
              onChange={(e) => setBook({ ...book, description2: e.target.value || undefined })}
              placeholder="Neste universo onde o fantástico encontra o cotidiano..."
              rows={3}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="book-amazon">URL (Amazon ou outra loja)</Label>
            <Input
              id="book-amazon"
              type="url"
              value={book.amazonUrl ?? ''}
              onChange={(e) => setBook({ ...book, amazonUrl: e.target.value })}
              placeholder="https://amazon.com/..."
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="book-formats">Formatos disponíveis (separados por vírgula)</Label>
            <Input
              id="book-formats"
              value={formats}
              onChange={(e) =>
                setBook({
                  ...book,
                  availableFormats: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                })
              }
              placeholder="e-book, físico"
            />
          </div>
          <ImageUrlOrFileField
            id={`book-cover-${safeIndex}`}
            label="Capa do livro (URL ou arquivo)"
            value={book.coverImage ?? ''}
            onChange={(url) => setBook({ ...book, coverImage: url || undefined })}
            placeholder="https://... ou envie um arquivo"
          />
          {books.length > 1 && (
            <Button type="button" variant="outline" size="sm" onClick={removeBook} className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5">
              <Trash2 size={14} /> Remover este livro
            </Button>
          )}
        </div>

        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Livros'}
        </Button>
      </CardContent>
    </Card>
  );
}
