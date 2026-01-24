import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Music, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { albums } from '@/data/discography';

const DiscographySection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Ensure albums is available
  if (!albums || albums.length === 0) {
    if (import.meta.env.DEV) {
      console.warn('DiscographySection: No albums data available');
    }
  }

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
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Vinyl/Album Cover */}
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
              
              {/* Decorative arm */}
              <motion.div
                animate={isPlaying ? { rotate: 5 } : { rotate: -15 }}
                transition={{ duration: 0.5 }}
                className="absolute top-2 -right-4 w-16 h-1 bg-gradient-to-r from-primary/50 to-transparent origin-left"
                style={{ transformOrigin: 'left center' }}
              />
            </div>

            {/* Player Info */}
            <div className="flex-1 text-center md:text-left">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-2 block">
                {albums[0]?.year || '2024'}
              </span>
              <h3 className="font-serif text-3xl text-gold-gradient mb-2">
                {albums[0]?.tracks[0]?.title || 'Código e Melodia'}
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Uma coleção de trilhas que narram histórias sem palavras
              </p>

              {/* Controls */}
              <div className="flex items-center justify-center md:justify-start gap-4 mb-6" role="group" aria-label="Controles do player">
                <button 
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Música anterior"
                >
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
                
                <button 
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Próxima música"
                >
                  <SkipForward size={20} aria-hidden="true" />
                </button>
              </div>

              {/* Progress bar */}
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
                    transition={{ 
                      duration: albums[0]?.tracks[0]?.duration 
                        ? parseInt(albums[0].tracks[0].duration.split(':')[0]) * 60 + parseInt(albums[0].tracks[0].duration.split(':')[1])
                        : 180, 
                      ease: 'linear' 
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono" aria-label="Tempo da música">
                  <span>0:00</span>
                  <span>{albums[0]?.tracks[0]?.duration || '3:45'}</span>
                </div>
              </div>
            </div>

        {/* External Links */}
        <div className="flex flex-col gap-3">
          {albums[0]?.tracks[0]?.spotifyUrl && (
            <a
              href={albums[0].tracks[0].spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir no Spotify (nova aba)"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm group"
            >
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">Spotify</span>
              <ExternalLink size={14} className="text-primary" aria-hidden="true" />
            </a>
          )}
          {albums[0]?.tracks[0]?.soundcloudUrl && (
            <a
              href={albums[0].tracks[0].soundcloudUrl}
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
        </motion.div>
      </div>
    </section>
  );
};

export default DiscographySection;
