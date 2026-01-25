import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { CoursesConfig, CourseItemConfig } from '@/lib/supabase/site-config';
import { Plus, Trash2 } from 'lucide-react';

interface CoursesFormProps {
  value: CoursesConfig;
  onChange: (v: CoursesConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function CoursesForm({ value, onChange, onSave, saving }: CoursesFormProps) {
  const items = value.items ?? [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeIndex = items.length ? Math.min(selectedIndex, items.length - 1) : 0;
  const course = items[safeIndex];

  const update = (patch: Partial<CourseItemConfig>) => {
    const next = [...items];
    next[safeIndex] = { ...next[safeIndex], ...patch };
    onChange({ ...value, items: next });
  };
  const add = () => {
    const newItem: CourseItemConfig = {
      title: '',
      rating: 5,
      students: '',
      link: '',
    };
    onChange({ ...value, items: [...items, newItem] });
    setSelectedIndex(items.length);
  };
  const remove = () => {
    if (items.length <= 1) return;
    const next = items.filter((_, j) => j !== safeIndex);
    onChange({ ...value, items: next });
    setSelectedIndex(Math.max(0, safeIndex - 1));
  };

  const courseLabel = (c: CourseItemConfig, i: number) => c.title?.trim() || `Curso ${i + 1}`;

  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Cursos na Udemy</CardTitle>
          <p className="text-sm text-muted-foreground">
            Cursos exibidos na seção Educação &amp; Mentoria da home. Adicione quantos cursos quiser.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">Nenhum curso. Adicione um para exibir na home.</p>
          <Button type="button" variant="outline" onClick={add} className="gap-1.5">
            <Plus size={16} /> Adicionar curso
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cursos na Udemy</CardTitle>
        <p className="text-sm text-muted-foreground">
          Cursos exibidos na seção Educação &amp; Mentoria. Selecione um curso para editar.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Cursos</Label>
          <div className="flex flex-wrap gap-2">
            {items.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedIndex(i)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${i === safeIndex ? 'bg-primary/15 border-primary text-foreground' : 'bg-muted/50 border-border text-muted-foreground hover:text-foreground'}`}
              >
                {courseLabel(c, i)}
              </button>
            ))}
            <button
              type="button"
              onClick={add}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Plus size={14} /> Adicionar curso
            </button>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-border">
          <div className="flex justify-between items-center">
            <h4 className="font-medium">Curso selecionado</h4>
            {items.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={remove} className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5">
                <Trash2 size={14} /> Remover este curso
              </Button>
            )}
          </div>
          <div className="grid gap-2">
            <Label>Título</Label>
            <Input
              value={course.title}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="Automação Profissional com n8n"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Avaliação (1–5)</Label>
              <Input
                type="number"
                min={1}
                max={5}
                value={course.rating}
                onChange={(e) => update({ rating: Number(e.target.value) || 5 })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Alunos (ex: 2.4k)</Label>
              <Input
                value={course.students}
                onChange={(e) => update({ students: e.target.value })}
                placeholder="2.4k"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Link do curso</Label>
            <Input
              type="url"
              value={course.link}
              onChange={(e) => update({ link: e.target.value })}
              placeholder="https://udemy.com/..."
            />
          </div>
        </div>

        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Cursos'}
        </Button>
      </CardContent>
    </Card>
  );
}
