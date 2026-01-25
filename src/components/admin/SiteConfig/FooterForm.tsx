import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import type { FooterConfig } from '@/lib/supabase/site-config';

interface FooterFormProps {
  value: FooterConfig;
  onChange: (v: FooterConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function FooterForm({ value, onChange, onSave, saving }: FooterFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Texto do rodapé</CardTitle>
        <p className="text-sm text-muted-foreground">
          Marca e frase exibidas no rodapé do site.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="footer-brand">Nome da marca</Label>
          <Input
            id="footer-brand"
            value={value.brandName ?? ''}
            onChange={(e) => onChange({ ...value, brandName: e.target.value })}
            placeholder="Jonh C."
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="footer-tagline">Frase do rodape</Label>
          <Input
            id="footer-tagline"
            value={value.tagline ?? ''}
            onChange={(e) => onChange({ ...value, tagline: e.target.value })}
            placeholder="Arquitetando o futuro, uma linha de codigo e uma nota musical por vez."
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="footer-copyright">Texto de copyright</Label>
          <Input
            id="footer-copyright"
            value={value.copyrightText ?? ''}
            onChange={(e) => onChange({ ...value, copyrightText: e.target.value })}
            placeholder="Todos os direitos reservados"
          />
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id="footer-showYear"
            checked={value.showYear ?? true}
            onCheckedChange={(c) => onChange({ ...value, showYear: c })}
          />
          <Label htmlFor="footer-showYear">Exibir ano atual no copyright</Label>
        </div>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Rodapé'}
        </Button>
      </CardContent>
    </Card>
  );
}
