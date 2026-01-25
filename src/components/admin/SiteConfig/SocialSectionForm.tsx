import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import type { SocialSectionConfig } from '@/lib/supabase/site-config';

interface SocialSectionFormProps {
  value: SocialSectionConfig;
  onChange: (v: SocialSectionConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function SocialSectionForm({ value, onChange, onSave, saving }: SocialSectionFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Últimas Atualizações</CardTitle>
        <p className="text-sm text-muted-foreground">
          Configurações da seção &quot;Últimas Atualizações&quot; (redes sociais). Os itens vêm das APIs; aqui você controla título e quantidade.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Switch
            id="social-enabled"
            checked={value.enabled ?? true}
            onCheckedChange={(c) => onChange({ ...value, enabled: c })}
          />
          <Label htmlFor="social-enabled">Exibir seção na home</Label>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="social-title">Título da seção</Label>
          <Input
            id="social-title"
            value={value.sectionTitle ?? ''}
            onChange={(e) => onChange({ ...value, sectionTitle: e.target.value })}
            placeholder="Últimas Atualizações"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="social-max">Quantidade máxima de itens (carrossel de 3 por vez)</Label>
          <Input
            id="social-max"
            type="number"
            min={3}
            max={12}
            value={value.maxItems ?? 9}
            onChange={(e) => onChange({ ...value, maxItems: Number(e.target.value) || 9 })}
          />
          <p className="text-xs text-muted-foreground">Ex.: 9 itens = 3 páginas de 3. Recomendado: 9.</p>
        </div>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar'}
        </Button>
      </CardContent>
    </Card>
  );
}
