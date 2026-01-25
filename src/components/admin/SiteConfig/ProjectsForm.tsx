import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { ProjectsConfig, ProjectItemConfig } from '@/lib/supabase/site-config';
import { Plus, Trash2 } from 'lucide-react';

interface ProjectsFormProps {
  value: ProjectsConfig;
  onChange: (v: ProjectsConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function ProjectsForm({ value, onChange, onSave, saving }: ProjectsFormProps) {
  const items = value.items ?? [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeIndex = items.length ? Math.min(selectedIndex, items.length - 1) : 0;
  const project = items[safeIndex];

  const update = (patch: Partial<ProjectItemConfig>) => {
    const next = [...items];
    next[safeIndex] = { ...next[safeIndex], id: next[safeIndex].id || `p-${safeIndex}`, ...patch };
    onChange({ ...value, items: next });
  };
  const add = () => {
    const newItem: ProjectItemConfig = {
      id: `p-${Date.now()}`,
      title: '',
      description: '',
      link: '',
      linkLabel: '',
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

  const projectLabel = (p: ProjectItemConfig, i: number) => p.title?.trim() || `Projeto ${i + 1}`;

  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Projetos Multidisciplinares</CardTitle>
          <p className="text-sm text-muted-foreground">
            Projetos exibidos na seção da home. Edite o título da seção e adicione quantos projetos quiser.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Título da seção</Label>
            <Input
              value={value.sectionTitle ?? 'Projetos Multidisciplinares'}
              onChange={(e) => onChange({ ...value, sectionTitle: e.target.value || undefined })}
              placeholder="Projetos Multidisciplinares"
            />
          </div>
          <p className="text-sm text-muted-foreground">Nenhum projeto. Adicione um para exibir na home.</p>
          <Button type="button" variant="outline" onClick={add} className="gap-1.5">
            <Plus size={16} /> Adicionar projeto
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projetos Multidisciplinares</CardTitle>
        <p className="text-sm text-muted-foreground">
          Projetos exibidos na seção da home. Selecione um projeto para editar; não ficam mais empilhados.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-2">
          <Label>Título da seção</Label>
          <Input
            value={value.sectionTitle ?? 'Projetos Multidisciplinares'}
            onChange={(e) => onChange({ ...value, sectionTitle: e.target.value || undefined })}
            placeholder="Projetos Multidisciplinares"
          />
          <p className="text-xs text-muted-foreground">Texto exibido no divisor da seção na home.</p>
        </div>

        <div className="space-y-3">
          <Label>Projetos</Label>
          <div className="flex flex-wrap gap-2">
            {items.map((p, i) => (
              <button
                key={p.id || i}
                type="button"
                onClick={() => setSelectedIndex(i)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${i === safeIndex ? 'bg-primary/15 border-primary text-foreground' : 'bg-muted/50 border-border text-muted-foreground hover:text-foreground'}`}
              >
                {projectLabel(p, i)}
              </button>
            ))}
            <button
              type="button"
              onClick={add}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Plus size={14} /> Adicionar projeto
            </button>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-border">
          <div className="flex justify-between items-center">
            <h4 className="font-medium">Projeto selecionado</h4>
            {items.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={remove} className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5">
                <Trash2 size={14} /> Remover este projeto
              </Button>
            )}
          </div>
          <div className="grid gap-2">
            <Label>Título</Label>
            <Input
              value={project.title}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="Infraestrutura"
            />
          </div>
          <div className="grid gap-2">
            <Label>Subtítulo (opcional)</Label>
            <Input
              value={project.subtitle ?? ''}
              onChange={(e) => update({ subtitle: e.target.value || undefined })}
              placeholder="Enterprise"
            />
          </div>
          <div className="grid gap-2">
            <Label>Descrição</Label>
            <Textarea
              value={project.description}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Experiência sólida em ambientes corporativos..."
              rows={3}
            />
          </div>
          <div className="grid gap-2">
            <Label>Link (opcional)</Label>
            <Input
              type="url"
              value={project.link ?? ''}
              onChange={(e) => update({ link: e.target.value || undefined })}
              placeholder="https://..."
            />
          </div>
          <div className="grid gap-2">
            <Label>Texto do botão do link (opcional)</Label>
            <Input
              value={project.linkLabel ?? ''}
              onChange={(e) => update({ linkLabel: e.target.value || undefined })}
              placeholder="Ver projeto"
            />
          </div>
          <div className="grid gap-2">
            <Label>Tags (separadas por vírgula)</Label>
            <Input
              value={(project.tags ?? []).join(', ')}
              onChange={(e) => update({ tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })}
              placeholder="Servidores, Cloud, Networks"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Cor de destaque (opcional)</Label>
              <select
                value={project.accentColor ?? ''}
                onChange={(e) => update({ accentColor: e.target.value || undefined })}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">Padrão</option>
                <option value="primary">Dourado / Primário</option>
                <option value="emerald">Esmeralda</option>
                <option value="violet">Violeta</option>
                <option value="blue">Azul</option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label>Ícone (opcional)</Label>
              <select
                value={project.icon ?? ''}
                onChange={(e) => update({ icon: e.target.value || undefined })}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">Nenhum</option>
                <option value="server">Servidor</option>
                <option value="cloud">Nuvem</option>
                <option value="gamepad">Game / Controle</option>
                <option value="brain">Cérebro / IA</option>
                <option value="music">Música</option>
                <option value="code">Código</option>
                <option value="palette">Paleta / Design</option>
                <option value="book">Livro</option>
              </select>
            </div>
          </div>
        </div>

        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Projetos'}
        </Button>
      </CardContent>
    </Card>
  );
}
