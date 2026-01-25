import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Music, ExternalLink } from 'lucide-react';
import { useState, useMemo, useCallback } from 'react';
import { albums as defaultAlbums } from '@/data/discography';
import { useSiteConfig } from '@/hooks/use-site-config';

/** Converte URL de track/album/playlist do Spotify em URL do iframe de embed. Aceita links com /intl-pt/ etc. */
function spotifyUrlToEmbed(url: string): string | null {
  if (!url || typeof url !== 'string') return null;
  const t = url.trim();
  if (!t.includes('spotify.com')) return null;
  if (t.includes('/embed/')) return t.split('?')[0] + '?utm_source=generator';
  const m = t.match(/(track|album|playlist)\/([a-zA-Z0-9]+)/);
  if (!m) return null;
  return `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator`;
}

/** Extrai ID de vídeo de YouTube / YouTube Music e devolve URL do embed */
function youtubeUrlToEmbed(url: string): string | null {
  if (!url || typeof url !== 'string') return null;
  const t = url.trim();
  if (!t.includes('youtube.com') && !t.includes('youtu.be')) return null;
  if (t.includes('/embed/')) {
    const m = t.match(/embed\/([a-zA-Z0-9_-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : null;
  }
  const m = t.match(/(?:v=|\/)([a-zA-Z0-9_-]{11})(?:\?|&|$)/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

/** Converte URL do Apple Music em URL do iframe de embed (álbum, faixa ou playlist) */
function appleMusicUrlToEmbed(url: string): string | null {
  if (!url || typeof url !== 'string') return null;
  const t = url.trim();
  if (!t.includes('music.apple.com')) return null;
  if (t.includes('embed.music.apple.com')) return t.split('?')[0];
  const m = t.match(/music\.apple\.com\/([a-z]{2})\/(album|song|playlist)\/[^/]+\/(\d+)/);
  if (!m) return null;
  return `https://embed.music.apple.com/${m[1]}/${m[2]}/${m[3]}`;
}

type TrackLike = { spotifyUrl?: string; youtubeUrl?: string; appleMusicUrl?: string; amazonMusicUrl?: string; soundcloudUrl?: string };
type AlbumItem = { title: string; year: string; tracks?: ({ title: string; duration: string } & TrackLike)[]; artist?: string };
type SingleItem = { title: string; duration: string; year?: string; artist?: string } & TrackLike;
const defaultAlbumsTyped = defaultAlbums as AlbumItem[];

function albumLabel(a: AlbumItem, i: number) {
  return a.artist ? `${a.artist} – ${a.title || 'Sem título'}` : a.title || `Álbum ${i + 1}`;
}
function singleLabel(s: SingleItem, i: number) {
  return s.artist ? `${s.artist} – ${s.title || 'Sem título'}` : s.title || `Single ${i + 1}`;
}

const DiscographySection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { discography } = useSiteConfig();
  const albums = (
    discography?.albums?.length
      ? discography.albums
      : discography?.singles?.length
        ? []
        : defaultAlbumsTyped
  ) as AlbumItem[];
  const singles = (discography?.singles ?? []) as SingleItem[];
  const [mode, setMode] = useState<'albums' | 'singles'>('albums');
  const [selectedAlbumIndex, setSelectedAlbumIndex] = useState(0);
  const [selectedSingleIndex, setSelectedSingleIndex] = useState(0);
  /** Filtro por banda nos singles: '' = todas, ou nome da banda */
  const [bandFilter, setBandFilter] = useState<string>('');

  const hasAlbums = albums.length > 0;
  const hasSingles = singles.length > 0;
  const showModeTabs = hasAlbums && hasSingles;
  const effectiveMode = showModeTabs ? mode : hasAlbums ? 'albums' : 'singles';

  /** Bandas que têm singles (para filtrar por banda) */
  const bandasComSingles = useMemo(
    () => [...new Set(singles.map((s) => s.artist || '').filter(Boolean))].sort(),
    [singles]
  );
  const singlesFiltrados = useMemo(
    () => (bandFilter ? singles.filter((s) => (s.artist || '') === bandFilter) : singles),
    [singles, bandFilter]
  );

  const safeAlbumIndex = albums.length ? Math.min(selectedAlbumIndex, albums.length - 1) : 0;
  const safeSingleIndex = singlesFiltrados.length ? Math.min(selectedSingleIndex, singlesFiltrados.length - 1) : 0;

  const album = albums[safeAlbumIndex] ?? albums[0];
  const trackFromAlbum = album?.tracks?.[0];
  const single = singlesFiltrados[safeSingleIndex];

  const isAlbumMode = effectiveMode === 'albums';
  const linkSource: TrackLike | null = isAlbumMode ? (trackFromAlbum ?? null) : (single ?? null);
  const year = isAlbumMode ? (album?.year ?? '2024') : (single?.year ?? '');
  const trackTitle = isAlbumMode ? (trackFromAlbum?.title ?? 'Código e Melodia') : (single?.title ?? '');
  const duration = isAlbumMode ? (trackFromAlbum?.duration ?? '3:45') : (single?.duration ?? '3:45');
  const subtitle = isAlbumMode
    ? (album?.title ?? 'Uma coleção de trilhas que narram histórias sem palavras')
    : single?.artist ? single.artist : 'Single';

  const durationSec = duration.includes(':')
    ? parseInt(duration.split(':')[0], 10) * 60 + parseInt(duration.split(':')[1], 10)
    : 180;
  const showAlbumTabs = isAlbumMode && albums.length > 1;
  const showSingleTabs = !isAlbumMode && singlesFiltrados.length > 1;

  const spotifyEmbedUrl = useMemo(
    () => (linkSource?.spotifyUrl ? spotifyUrlToEmbed(linkSource.spotifyUrl) : null),
    [linkSource?.spotifyUrl]
  );
  const youtubeEmbedUrl = useMemo(
    () => (linkSource?.youtubeUrl ? youtubeUrlToEmbed(linkSource.youtubeUrl) : null),
    [linkSource?.youtubeUrl]
  );
  const appleEmbedUrl = useMemo(
    () => (linkSource?.appleMusicUrl ? appleMusicUrlToEmbed(linkSource.appleMusicUrl) : null),
    [linkSource?.appleMusicUrl]
  );
  const hasSpotify = !!spotifyEmbedUrl;
  const hasYouTube = !!youtubeEmbedUrl;
  const hasApple = !!appleEmbedUrl;
  const hasAnyEmbed = hasSpotify || hasYouTube || hasApple;
  const numEmbeds = (hasSpotify ? 1 : 0) + (hasYouTube ? 1 : 0) + (hasApple ? 1 : 0);
  const showTabs = numEmbeds >= 2;
  type PlayerTab = 'spotify' | 'youtube' | 'apple';
  const [playerTab, setPlayerTab] = useState<PlayerTab>('spotify');

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-divider mb-16"
        >
          <span>Discografia</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="player-card p-8"
        >
          <div className="flex flex-col gap-8">
            {showModeTabs && (
              <div className="flex gap-2" role="tablist" aria-label="Álbuns ou Singles">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'albums'}
                  onClick={() => setMode('albums')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${mode === 'albums' ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
                >
                  Álbuns
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'singles'}
                  onClick={() => setMode('singles')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${mode === 'singles' ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
                >
                  Singles
                </button>
              </div>
            )}
            {!isAlbumMode && bandasComSingles.length >= 2 && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar singles por banda">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!bandFilter}
                  onClick={() => { setBandFilter(''); setSelectedSingleIndex(0); }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${!bandFilter ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
                >
                  Todas as bandas
                </button>
                {bandasComSingles.map((b) => (
                  <button
                    key={b}
                    type="button"
                    role="tab"
                    aria-selected={bandFilter === b}
                    onClick={() => { setBandFilter(b); setSelectedSingleIndex(0); }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${bandFilter === b ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            )}
            {(showAlbumTabs || showSingleTabs) && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label={isAlbumMode ? 'Escolher álbum ou banda' : 'Escolher single'}>
                {isAlbumMode
                  ? albums.map((a, i) => (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={i === safeAlbumIndex}
                        onClick={() => setSelectedAlbumIndex(i)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${i === safeAlbumIndex ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
                      >
                        {albumLabel(a, i)}
                      </button>
                    ))
                  : singlesFiltrados.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={i === safeSingleIndex}
                        onClick={() => setSelectedSingleIndex(i)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${i === safeSingleIndex ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
                      >
                        {singleLabel(s, i)}
                      </button>
                    ))}
              </div>
            )}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-center sm:text-left">
                {year && <span className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-2 block">{year}</span>}
                <h3 className="font-serif text-3xl text-gold-gradient mb-1">{trackTitle}</h3>
                <p className="text-muted-foreground text-sm">{subtitle}</p>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-end gap-3">
                {linkSource?.spotifyUrl && (
                  <a
                    href={linkSource.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir no Spotify (nova aba)"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm group"
                  >
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">Spotify</span>
                    <ExternalLink size={14} className="text-primary" aria-hidden="true" />
                  </a>
                )}
                {linkSource?.youtubeUrl && (
                  <a
                    href={linkSource.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir no YouTube Music / YouTube (nova aba)"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm group"
                  >
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">YouTube Music</span>
                    <ExternalLink size={14} className="text-primary" aria-hidden="true" />
                  </a>
                )}
                {linkSource?.appleMusicUrl && (
                  <a
                    href={linkSource.appleMusicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir no Apple Music (nova aba)"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm group"
                  >
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">Apple Music</span>
                    <ExternalLink size={14} className="text-primary" aria-hidden="true" />
                  </a>
                )}
                {linkSource?.amazonMusicUrl && (
                  <a
                    href={linkSource.amazonMusicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir na Amazon Music (nova aba)"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm group"
                  >
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">Amazon Music</span>
                    <ExternalLink size={14} className="text-primary" aria-hidden="true" />
                  </a>
                )}
                {linkSource?.soundcloudUrl && (
                  <a
                    href={linkSource.soundcloudUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir no SoundCloud (nova aba)"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm group"
                  >
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">SoundCloud</span>
                    <ExternalLink size={14} className="text-primary" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {hasAnyEmbed ? (
              <div className="space-y-4">
                {showTabs && (
                  <div className="flex rounded-lg border border-border p-1 bg-muted/30 w-fit" role="tablist" aria-label="Escolher player">
                    {hasSpotify && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={playerTab === 'spotify'}
                        onClick={() => setPlayerTab('spotify')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${playerTab === 'spotify' ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Spotify
                      </button>
                    )}
                    {hasYouTube && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={playerTab === 'youtube'}
                        onClick={() => setPlayerTab('youtube')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${playerTab === 'youtube' ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        YouTube Music
                      </button>
                    )}
                    {hasApple && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={playerTab === 'apple'}
                        onClick={() => setPlayerTab('apple')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${playerTab === 'apple' ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Apple Music
                      </button>
                    )}
                  </div>
                )}
                <div className="rounded-xl overflow-hidden bg-muted/30" aria-label={showTabs ? (playerTab === 'spotify' ? 'Player Spotify' : playerTab === 'youtube' ? 'Player YouTube Music' : 'Player Apple Music') : hasSpotify ? 'Player Spotify' : hasYouTube ? 'Player YouTube Music' : 'Player Apple Music'}>
                  {(showTabs ? playerTab === 'spotify' : hasSpotify) && spotifyEmbedUrl && (
                    <iframe
                      src={spotifyEmbedUrl}
                      width="100%"
                      height="352"
                      frameBorder={0}
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title={`Ouvir ${trackTitle} no Spotify`}
                      className="block w-full min-h-[352px] rounded-xl"
                    />
                  )}
                  {(showTabs ? playerTab === 'youtube' : hasYouTube) && youtubeEmbedUrl && (
                    <iframe
                      src={youtubeEmbedUrl}
                      width="100%"
                      height="352"
                      frameBorder={0}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      title={`Ouvir ${trackTitle} no YouTube Music`}
                      className="block w-full min-h-[352px] rounded-xl aspect-video"
                    />
                  )}
                  {(showTabs ? playerTab === 'apple' : hasApple) && appleEmbedUrl && (
                    <iframe
                      src={appleEmbedUrl}
                      width="100%"
                      height="352"
                      frameBorder={0}
                      allow="autoplay *; encrypted-media *; fullscreen *"
                      loading="lazy"
                      title={`Ouvir ${trackTitle} no Apple Music`}
                      className="block w-full min-h-[352px] rounded-xl"
                    />
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative">
                  <motion.div
                    animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                    transition={isPlaying ? { duration: 3, repeat: Infinity, ease: 'linear' } : { duration: 0.5 }}
                    className="player-vinyl flex items-center justify-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-background border-2 border-primary/20 flex items-center justify-center">
                      <Music size={16} className="text-primary" />
                    </div>
                  </motion.div>
                  <motion.div
                    animate={isPlaying ? { rotate: 5 } : { rotate: -15 }}
                    transition={{ duration: 0.5 }}
                    className="absolute top-2 -right-4 w-16 h-1 bg-gradient-to-r from-primary/50 to-transparent origin-left"
                    style={{ transformOrigin: 'left center' }}
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-muted-foreground text-sm mb-6">Adicione a URL da faixa no Spotify em Configurações do site → Discografia para tocar a prévia aqui.</p>
                  <div className="flex items-center justify-center md:justify-start gap-4 mb-6" role="group" aria-label="Controles do player">
                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Música anterior">
                      <SkipBack size={20} aria-hidden="true" />
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                      style={{ boxShadow: '0 0 30px hsl(38 60% 55% / 0.4)' }}
                      aria-label={isPlaying ? 'Pausar música' : 'Reproduzir música'}
                    >
                      {isPlaying ? <Pause size={24} aria-hidden="true" /> : <Play size={24} className="ml-1" aria-hidden="true" />}
                    </motion.button>
                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Próxima música">
                      <SkipForward size={20} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="w-full max-w-xs mx-auto md:mx-0">
                    <div
                      className="h-1 bg-secondary rounded-full overflow-hidden"
                      role="progressbar"
                      aria-valuenow={isPlaying ? 50 : 0}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Progresso da música"
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-gold-dark"
                        animate={isPlaying ? { width: ['0%', '100%'] } : {}}
                        transition={{ duration: durationSec, ease: 'linear' }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono" aria-label="Tempo da música">
                      <span>0:00</span>
                      <span>{duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DiscographySection;
