import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { CoursesConfig, CourseItemConfig } from '@/lib/supabase/site-config';

interface CoursesFormProps {
  value: CoursesConfig;
  onChange: (v: CoursesConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function CoursesForm({ value, onChange, onSave, saving }: CoursesFormProps) {
  const items = value.items ?? [];

  const update = (i: number, patch: Partial<CourseItemConfig>) => {
    const next = [...items];
    next[i] = { ...next[i], ...patch };
    onChange({ ...value, items: next });
  };
  const add = () =>
    onChange({ ...value, items: [...items, { title: '', rating: 5, students: '', link: '' }] });
  const remove = (i: number) => onChange({ ...value, items: items.filter((_, j) => j !== i) });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Educacao e Mentoria</CardTitle>
        <p className="text-sm text-muted-foreground">
          Cursos exibidos na secao Educacao e Mentoria da home.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {items.map((c, i) => (
          <Card key={i}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Curso {i + 1}</span>
                <Button type="button" variant="ghost" size="sm" onClick={() => remove(i)}>
                  Remover
                </Button>
              </div>
              <div className="grid gap-2">
                <Label>Titulo</Label>
                <Input
                  value={c.title}
                  onChange={(e) => update(i, { title: e.target.value })}
                  placeholder="Automacao Profissional com n8n"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Avaliação (1-5)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={c.rating}
                    onChange={(e) => update(i, { rating: Number(e.target.value) || 5 })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Alunos (ex: 2.4k)</Label>
                  <Input
                    value={c.students}
                    onChange={(e) => update(i, { students: e.target.value })}
                    placeholder="2.4k"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Link do curso</Label>
                <Input
                  type="url"
                  value={c.link}
                  onChange={(e) => update(i, { link: e.target.value })}
                  placeholder="https://udemy.com/..."
                />
              </div>
            </CardContent>
          </Card>
        ))}
        <Button type="button" variant="outline" onClick={add}>
          Adicionar curso
        </Button>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Cursos'}
        </Button>
      </CardContent>
    </Card>
  );
}
