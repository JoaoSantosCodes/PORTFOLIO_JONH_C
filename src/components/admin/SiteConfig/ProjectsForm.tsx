import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { ProjectsConfig, ProjectItemConfig } from '@/lib/supabase/site-config';

interface ProjectsFormProps {
  value: ProjectsConfig;
  onChange: (v: ProjectsConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function ProjectsForm({ value, onChange, onSave, saving }: ProjectsFormProps) {
  const items = value.items ?? [];

  const update = (i: number, patch: Partial<ProjectItemConfig>) => {
    const next = [...items];
    next[i] = { ...next[i], id: next[i].id || `p-${i}`, ...patch };
    onChange({ ...value, items: next });
  };
  const add = () =>
    onChange({
      ...value,
      items: [...items, { id: `p-${Date.now()}`, title: '', description: '', link: '', linkLabel: '' }],
    });
  const remove = (i: number) => onChange({ ...value, items: items.filter((_, j) => j !== i) });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projetos Multidisciplinares</CardTitle>
        <p className="text-sm text-muted-foreground">
          Projetos exibidos na seção &quot;Projetos Multidisciplinares&quot; da home.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {items.map((p, i) => (
          <Card key={p.id || i}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Projeto {i + 1}</span>
                <Button type="button" variant="ghost" size="sm" onClick={() => remove(i)}>
                  Remover
                </Button>
              </div>
              <div className="grid gap-2">
                <Label>Título</Label>
                <Input
                  value={p.title}
                  onChange={(e) => update(i, { title: e.target.value })}
                  placeholder="Infraestrutura"
                />
              </div>
              <div className="grid gap-2">
                <Label>Subtítulo (opcional)</Label>
                <Input
                  value={p.subtitle ?? ''}
                  onChange={(e) => update(i, { subtitle: e.target.value || undefined })}
                  placeholder="Enterprise"
                />
              </div>
              <div className="grid gap-2">
                <Label>Descricao</Label>
                <Textarea
                  value={p.description}
                  onChange={(e) => update(i, { description: e.target.value })}
                  placeholder="Experiencia solida em ambientes corporativos..."
                  rows={3}
                />
              </div>
              <div className="grid gap-2">
                <Label>Link (opcional)</Label>
                <Input
                  type="url"
                  value={p.link ?? ''}
                  onChange={(e) => update(i, { link: e.target.value || undefined })}
                  placeholder="https://..."
                />
              </div>
              <div className="grid gap-2">
                <Label>Texto do botão do link (opcional)</Label>
                <Input
                  value={p.linkLabel ?? ''}
                  onChange={(e) => update(i, { linkLabel: e.target.value || undefined })}
                  placeholder="Ver projeto"
                />
              </div>
              <div className="grid gap-2">
                <Label>Tags (separadas por virgula)</Label>
                <Input
                  value={(p.tags ?? []).join(', ')}
                  onChange={(e) =>
                    update(i, { tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })
                  }
                  placeholder="Servidores, Cloud, Networks"
                />
              </div>
            </CardContent>
          </Card>
        ))}
        <Button type="button" variant="outline" onClick={add}>
          Adicionar projeto
        </Button>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Projetos'}
        </Button>
      </CardContent>
    </Card>
  );
}
