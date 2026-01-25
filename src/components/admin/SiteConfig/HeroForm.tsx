import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { HeroConfig } from '@/lib/supabase/site-config';
import { ImageUrlOrFileField } from './ImageUrlOrFileField';

interface HeroFormProps {
  value: HeroConfig;
  onChange: (v: HeroConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function HeroForm({ value, onChange, onSave, saving }: HeroFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Textos da página inicial (Hero)</CardTitle>
        <p className="text-sm text-muted-foreground">
          Badge, nome, manifesto e chamada do topo da home.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ImageUrlOrFileField
          id="hero-image"
          label="Foto de perfil (hero)"
          value={value.heroImage ?? ''}
          onChange={(url) => onChange({ ...value, heroImage: url || undefined })}
          placeholder="https://... ou use o botão para enviar do computador"
        />
        <p className="text-xs text-muted-foreground -mt-1">
          Se preenchido, a foto aparece à esquerda com moldura dourada e o texto à direita (estilo capa).
        </p>
        <div className="grid gap-2">
          <Label htmlFor="hero-badge">Badge (texto pequeno acima do nome)</Label>
          <Input
            id="hero-badge"
            value={value.badge ?? ''}
            onChange={(e) => onChange({ ...value, badge: e.target.value })}
            placeholder="Portfolio"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="hero-name">Nome em destaque</Label>
          <Input
            id="hero-name"
            value={value.name ?? ''}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            placeholder="Jonh C."
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="hero-line1">Linha 1 do manifesto (destaque)</Label>
          <Input
            id="hero-line1"
            value={value.line1 ?? ''}
            onChange={(e) => onChange({ ...value, line1: e.target.value })}
            placeholder="Arquitetando fundações digitais robustas"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="hero-line2">Linha 2 do manifesto</Label>
          <Input
            id="hero-line2"
            value={value.line2 ?? ''}
            onChange={(e) => onChange({ ...value, line2: e.target.value })}
            placeholder="narrando mundos imaginários e compondo a trilha sonora da inovação."
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="hero-tagline">Tagline (frase secundária)</Label>
          <Input
            id="hero-tagline"
            value={value.tagline ?? ''}
            onChange={(e) => onChange({ ...value, tagline: e.target.value })}
            placeholder="Onde a precisão da infraestrutura de TI encontra a alma da criação artística."
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="hero-cta">Texto do indicador de scroll</Label>
          <Input
            id="hero-cta"
            value={value.ctaText ?? ''}
            onChange={(e) => onChange({ ...value, ctaText: e.target.value })}
            placeholder="Explorar"
          />
        </div>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Hero'}
        </Button>
      </CardContent>
    </Card>
  );
}
