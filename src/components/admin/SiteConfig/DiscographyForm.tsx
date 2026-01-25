import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { DiscographyConfig, AlbumConfig, TrackConfig } from '@/lib/supabase/site-config';

interface DiscographyFormProps {
  value: DiscographyConfig;
  onChange: (v: DiscographyConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function DiscographyForm({ value, onChange, onSave, saving }: DiscographyFormProps) {
  const albums = value.albums ?? [];
  const album = albums[0] ?? { title: '', year: '', tracks: [] };
  const track = album.tracks[0] ?? { title: '', duration: '0:00', spotifyUrl: '', soundcloudUrl: '' };

  const setAlbum = (a: AlbumConfig) => {
    const next = [a, ...albums.slice(1)];
    onChange({ ...value, albums: next });
  };
  const setTrack = (t: TrackConfig) => {
    setAlbum({ ...album, tracks: [t, ...(album.tracks?.slice(1) ?? [])] });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Discografia em destaque</CardTitle>
        <p className="text-sm text-muted-foreground">
          Album e faixa exibidos no player de preview da home. Edite o album principal e a primeira faixa.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-medium">Album</h4>
          <div className="grid gap-2">
            <Label>Título do álbum</Label>
            <Input
              value={album.title}
              onChange={(e) => setAlbum({ ...album, title: e.target.value })}
              placeholder="Trilhas Digitais"
            />
          </div>
          <div className="grid gap-2">
            <Label>Ano</Label>
            <Input
              value={album.year}
              onChange={(e) => setAlbum({ ...album, year: e.target.value })}
              placeholder="2024"
            />
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-medium">Faixa em preview</h4>
          <div className="grid gap-2">
            <Label>Titulo da faixa</Label>
            <Input
              value={track.title}
              onChange={(e) => setTrack({ ...track, title: e.target.value })}
              placeholder="Código e Melodia"
            />
          </div>
          <div className="grid gap-2">
            <Label>Duracao (ex: 3:45)</Label>
            <Input
              value={track.duration}
              onChange={(e) => setTrack({ ...track, duration: e.target.value })}
              placeholder="3:45"
            />
          </div>
          <div className="grid gap-2">
            <Label>URL Spotify (opcional)</Label>
            <Input
              type="url"
              value={track.spotifyUrl ?? ''}
              onChange={(e) => setTrack({ ...track, spotifyUrl: e.target.value || undefined })}
              placeholder="https://spotify.com/..."
            />
          </div>
          <div className="grid gap-2">
            <Label>URL SoundCloud (opcional)</Label>
            <Input
              type="url"
              value={track.soundcloudUrl ?? ''}
              onChange={(e) => setTrack({ ...track, soundcloudUrl: e.target.value || undefined })}
              placeholder="https://soundcloud.com/..."
            />
          </div>
        </div>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Discografia'}
        </Button>
      </CardContent>
    </Card>
  );
}
