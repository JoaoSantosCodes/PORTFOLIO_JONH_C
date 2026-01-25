import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { DiscographyConfig, AlbumConfig, TrackConfig, SingleConfig } from '@/lib/supabase/site-config';
import { ImageUrlOrFileField } from './ImageUrlOrFileField';
import { Plus, Trash2 } from 'lucide-react';

const emptyAlbum = (): AlbumConfig => ({
  title: '',
  year: '',
  tracks: [{ title: '', duration: '0:00' }],
});

const emptySingle = (): SingleConfig => ({
  title: '',
  duration: '0:00',
});

interface DiscographyFormProps {
  value: DiscographyConfig;
  onChange: (v: DiscographyConfig) => void;
  onSave: () => void;
  saving: boolean;
}

export function DiscographyForm({ value, onChange, onSave, saving }: DiscographyFormProps) {
  const albums = value.albums ?? [];
  const singles = value.singles ?? [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedSingleIndex, setSelectedSingleIndex] = useState(0);
  const safeIndex = albums.length ? Math.min(selectedIndex, Math.max(0, albums.length - 1)) : 0;
  const safeSingleIndex = singles.length ? Math.min(selectedSingleIndex, Math.max(0, singles.length - 1)) : 0;
  const album = albums[safeIndex] ?? emptyAlbum();
  const track = album.tracks?.[0] ?? { title: '', duration: '0:00', spotifyUrl: '', youtubeUrl: '', appleMusicUrl: '', amazonMusicUrl: '', soundcloudUrl: '' };
  const single = singles[safeSingleIndex] ?? emptySingle();

  const setAlbum = (a: AlbumConfig) => {
    const next = [...albums];
    next[safeIndex] = a;
    onChange({ ...value, albums: next });
  };
  const setTrack = (t: TrackConfig) => {
    setAlbum({ ...album, tracks: [t, ...(album.tracks?.slice(1) ?? [])] });
  };

  const setSingle = (s: SingleConfig) => {
    const next = [...singles];
    next[safeSingleIndex] = s;
    onChange({ ...value, singles: next });
  };

  const addAlbum = () => {
    const next = [...albums, emptyAlbum()];
    onChange({ ...value, albums: next });
    setSelectedIndex(next.length - 1);
  };

  const removeAlbum = () => {
    if (albums.length <= 1) return;
    const next = albums.filter((_, i) => i !== safeIndex);
    onChange({ ...value, albums: next });
    setSelectedIndex(Math.max(0, safeIndex - 1));
  };

  const addSingle = () => {
    const next = [...singles, emptySingle()];
    onChange({ ...value, singles: next });
    setSelectedSingleIndex(next.length - 1);
  };

  const removeSingle = () => {
    if (singles.length <= 1) return;
    const next = singles.filter((_, i) => i !== safeSingleIndex);
    onChange({ ...value, singles: next });
    setSelectedSingleIndex(Math.max(0, safeSingleIndex - 1));
  };

  const displayName = (a: AlbumConfig, i: number) =>
    a.artist ? `${a.artist} – ${a.title || 'Sem título'}` : a.title || `Álbum ${i + 1}`;

  const singleDisplayName = (s: SingleConfig, i: number) =>
    s.artist ? `${s.artist} – ${s.title || 'Sem título'}` : s.title || `Single ${i + 1}`;

  /** Bandas/artistas que aparecem nos álbuns — para vincular singles à mesma banda */
  const bandasDosAlbums = useMemo(
    () => [...new Set((albums.map((a) => a.artist).filter(Boolean) as string[]))].sort(),
    [albums]
  );

  const hasAny = albums.length > 0 || singles.length > 0;
  if (!hasAny) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Discografia em destaque</CardTitle>
          <p className="text-sm text-muted-foreground">
            Álbuns e singles exibidos no player da home. Adicione álbuns e/ou singles.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground text-sm">Nenhum álbum nem single. Adicione pelo menos um para exibir na home.</p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={addAlbum} className="gap-1.5">
              <Plus size={16} /> Adicionar álbum
            </Button>
            <Button type="button" variant="outline" onClick={addSingle} className="gap-1.5">
              <Plus size={16} /> Adicionar single
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Discografia em destaque</CardTitle>
        <p className="text-sm text-muted-foreground">
          Álbuns e singles no player da home. Você pode ter vários álbuns, bandas e até 10+ singles; o visitante escolhe qual ouvir.
        </p>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <Label>Álbuns</Label>
          {albums.length === 0 ? (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm text-muted-foreground">Nenhum álbum.</span>
              <button type="button" onClick={addAlbum} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                <Plus size={14} /> Adicionar álbum
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {albums.map((a, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedIndex(i)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${i === safeIndex ? 'bg-primary/15 border-primary text-foreground' : 'bg-muted/50 border-border text-muted-foreground hover:text-foreground'}`}
                  >
                    {displayName(a, i)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={addAlbum}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                >
                  <Plus size={14} /> Adicionar álbum
                </button>
              </div>

        <div className="space-y-4 pt-2">
          <h4 className="font-medium">Álbum selecionado</h4>
          <div className="grid gap-2">
            <Label>Artista / Banda (opcional)</Label>
            <Input
              value={album.artist ?? ''}
              onChange={(e) => setAlbum({ ...album, artist: e.target.value || undefined })}
              placeholder="Ex.: AURANTIS"
            />
          </div>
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
          <ImageUrlOrFileField
            id={`album-cover-${safeIndex}`}
            label="Capa do álbum (URL ou arquivo)"
            value={album.coverImage ?? ''}
            onChange={(url) => setAlbum({ ...album, coverImage: url || undefined })}
            placeholder="https://... ou envie um arquivo"
          />
          {albums.length > 1 && (
            <Button type="button" variant="outline" size="sm" onClick={removeAlbum} className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5">
              <Trash2 size={14} /> Remover este álbum
            </Button>
          )}
        </div>
        <div className="space-y-4">
          <h4 className="font-medium">Faixa em preview (álbum)</h4>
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
            <Label>Spotify (prévia na home)</Label>
            <Input
              type="url"
              value={track.spotifyUrl ?? ''}
              onChange={(e) => setTrack({ ...track, spotifyUrl: e.target.value || undefined })}
              placeholder="https://open.spotify.com/track/... ou /album/... ou /playlist/..."
            />
            <p className="text-xs text-muted-foreground">
              Faixa, álbum ou playlist. Ex.: open.spotify.com/album/...
            </p>
          </div>
          <div className="grid gap-2">
            <Label>YouTube Music / YouTube (prévia na home)</Label>
            <Input
              type="url"
              value={track.youtubeUrl ?? ''}
              onChange={(e) => setTrack({ ...track, youtubeUrl: e.target.value || undefined })}
              placeholder="https://music.youtube.com/... ou youtube.com/watch?v=..."
            />
            <p className="text-xs text-muted-foreground">
              Vídeo ou música no YouTube / YouTube Music. Ex.: youtube.com/watch?v=ID ou music.youtube.com/watch?v=ID
            </p>
          </div>
          <div className="grid gap-2">
            <Label>Apple Music (prévia na home)</Label>
            <Input
              type="url"
              value={track.appleMusicUrl ?? ''}
              onChange={(e) => setTrack({ ...track, appleMusicUrl: e.target.value || undefined })}
              placeholder="https://music.apple.com/br/album/..."
            />
            <p className="text-xs text-muted-foreground">
              Álbum ou faixa. Ex.: music.apple.com/br/album/ecos-do-amanhã/1844780721
            </p>
          </div>
          <div className="grid gap-2">
            <Label>Amazon Music (link para abrir)</Label>
            <Input
              type="url"
              value={track.amazonMusicUrl ?? ''}
              onChange={(e) => setTrack({ ...track, amazonMusicUrl: e.target.value || undefined })}
              placeholder="https://music.amazon.com.br/albums/..."
            />
            <p className="text-xs text-muted-foreground">
              Link do álbum. Será exibido como botão; a Amazon não oferece player embutido.
            </p>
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
            </>
          )}
        </div>

        <div className="space-y-3 pt-4 border-t border-border">
          <Label>Singles</Label>
          {singles.length === 0 ? (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm text-muted-foreground">Nenhum single.</span>
              <button type="button" onClick={addSingle} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                <Plus size={14} /> Adicionar single
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {singles.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedSingleIndex(i)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${i === safeSingleIndex ? 'bg-primary/15 border-primary text-foreground' : 'bg-muted/50 border-border text-muted-foreground hover:text-foreground'}`}
                  >
                    {singleDisplayName(s, i)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={addSingle}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                >
                  <Plus size={14} /> Adicionar single
                </button>
              </div>
              <div className="space-y-4 pt-2">
                <h4 className="font-medium">Single selecionado</h4>
                {bandasDosAlbums.length > 0 && (
                  <div className="grid gap-2">
                    <Label>Vincular à banda (dos álbuns)</Label>
                    <select
                      value={single.artist ?? ''}
                      onChange={(e) => setSingle({ ...single, artist: e.target.value || undefined })}
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="">— Escolher ou digitar abaixo —</option>
                      {bandasDosAlbums.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    <p className="text-xs text-muted-foreground">Ao escolher, este single fica vinculado à banda. Ou digite outro em &quot;Artista / Banda&quot;.</p>
                  </div>
                )}
                <div className="grid gap-2">
                  <Label>Artista / Banda</Label>
                  <Input value={single.artist ?? ''} onChange={(e) => setSingle({ ...single, artist: e.target.value || undefined })} placeholder="Ex.: AURANTIS (vincula à banda)" />
                </div>
                <div className="grid gap-2">
                  <Label>Título do single</Label>
                  <Input value={single.title} onChange={(e) => setSingle({ ...single, title: e.target.value })} placeholder="Nome da faixa" />
                </div>
                <div className="grid gap-2">
                  <Label>Duração (ex: 3:45)</Label>
                  <Input value={single.duration} onChange={(e) => setSingle({ ...single, duration: e.target.value })} placeholder="3:45" />
                </div>
                <div className="grid gap-2">
                  <Label>Ano (opcional)</Label>
                  <Input value={single.year ?? ''} onChange={(e) => setSingle({ ...single, year: e.target.value || undefined })} placeholder="2025" />
                </div>
                <div className="grid gap-2">
                  <Label>Spotify (prévia na home)</Label>
                  <Input type="url" value={single.spotifyUrl ?? ''} onChange={(e) => setSingle({ ...single, spotifyUrl: e.target.value || undefined })} placeholder="https://open.spotify.com/track/..." />
                </div>
                <div className="grid gap-2">
                  <Label>YouTube Music / YouTube (prévia)</Label>
                  <Input type="url" value={single.youtubeUrl ?? ''} onChange={(e) => setSingle({ ...single, youtubeUrl: e.target.value || undefined })} placeholder="https://music.youtube.com/..." />
                </div>
                <div className="grid gap-2">
                  <Label>Apple Music (prévia)</Label>
                  <Input type="url" value={single.appleMusicUrl ?? ''} onChange={(e) => setSingle({ ...single, appleMusicUrl: e.target.value || undefined })} placeholder="https://music.apple.com/br/song/..." />
                </div>
                <div className="grid gap-2">
                  <Label>Amazon Music (link)</Label>
                  <Input type="url" value={single.amazonMusicUrl ?? ''} onChange={(e) => setSingle({ ...single, amazonMusicUrl: e.target.value || undefined })} placeholder="https://music.amazon.com.br/..." />
                </div>
                <div className="grid gap-2">
                  <Label>SoundCloud (opcional)</Label>
                  <Input type="url" value={single.soundcloudUrl ?? ''} onChange={(e) => setSingle({ ...single, soundcloudUrl: e.target.value || undefined })} placeholder="https://soundcloud.com/..." />
                </div>
                {singles.length > 1 && (
                  <Button type="button" variant="outline" size="sm" onClick={removeSingle} className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5">
                    <Trash2 size={14} /> Remover este single
                  </Button>
                )}
              </div>
            </>
          )}
        </div>

        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar Discografia'}
        </Button>
      </CardContent>
    </Card>
  );
}
