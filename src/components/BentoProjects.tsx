import { motion } from 'framer-motion';
import { memo, useMemo, useState } from 'react';
import { Server, Cloud, Gamepad2, Brain, Cpu, Workflow, ExternalLink, Users, Music, Code, Palette, BookOpen, ChevronLeft, ChevronRight, LucideIcon } from 'lucide-react';
import { useSiteConfig } from '@/hooks/use-site-config';

const ICON_MAP: Record<string, LucideIcon> = {
  server: Server,
  cloud: Cloud,
  gamepad: Gamepad2,
  brain: Brain,
  music: Music,
  code: Code,
  palette: Palette,
  book: BookOpen,
};

const ACCENT_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  primary: { bg: 'bg-primary/10', border: 'border-primary/20', text: 'text-primary' },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400' },
  violet: { bg: 'bg-violet-500/10', border: 'border-violet-500/20', text: 'text-violet-400' },
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400' },
};

/**
 * BentoProjects Component
 *
 * Displays multidisciplinary projects. When admin config has projects, shows a card grid;
 * otherwise shows the default bento layout.
 */
const PAGE_SIZE = 3;

const BentoProjects = memo(() => {
  const { projects: configProjects } = useSiteConfig();
  const items = configProjects?.items ?? [];
  const sectionTitle = configProjects?.sectionTitle ?? 'Projetos Multidisciplinares';
  const useConfig = items.length > 0;
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const [page, setPage] = useState(0);
  const safePage = Math.min(page, totalPages - 1);
  const visibleItems = items.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const canPrev = safePage > 0;
  const canNext = safePage < totalPages - 1;

  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }), []);

  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }), []);

  if (useConfig) {
    return (
      <section id="projetos-multidisciplinares" className="py-24 px-6" aria-labelledby="projetos-heading">
        <div className="max-w-6xl mx-auto">
          <div className="section-divider mb-16">
            <span id="projetos-heading">{sectionTitle}</span>
          </div>

          <div className="relative flex items-center gap-2 md:gap-4">
            {items.length > PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={!canPrev}
                className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                aria-label="Projetos anteriores"
              >
                <ChevronLeft size={24} aria-hidden />
              </button>
            )}

            <div className="flex-1 min-w-0 overflow-hidden">
              <motion.div
                key={safePage}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleItems.map((p, i) => {
                  const Icon = (p.icon && ICON_MAP[p.icon]) ? ICON_MAP[p.icon] : null;
                  const accent = (p.accentColor && ACCENT_STYLES[p.accentColor]) ? ACCENT_STYLES[p.accentColor] : ACCENT_STYLES.primary;
                  return (
                    <motion.div
                      key={p.id ?? `${safePage}-${i}`}
                      variants={itemVariants}
                      className="premium-card p-6 group"
                    >
                      {(Icon || p.subtitle) && (
                        <div className="flex items-center gap-3 mb-2">
                          {Icon && (
                            <div className={`p-2.5 rounded-lg border ${accent.bg} ${accent.border}`}>
                              <Icon className={accent.text} size={20} aria-hidden />
                            </div>
                          )}
                          {p.subtitle && (
                            <span className={`text-xs font-mono uppercase tracking-widest ${accent.text}`}>{p.subtitle}</span>
                          )}
                        </div>
                      )}
                      <h3 className="font-serif text-xl text-gold-gradient mb-2">{p.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{p.description}</p>
                      {(p.tags ?? []).length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {(p.tags ?? []).map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-secondary text-muted-foreground border border-border">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 text-sm ${accent.text} hover:underline`}
                          aria-label={p.linkLabel || `Ver ${p.title}`}
                        >
                          {p.linkLabel || 'Ver projeto'}
                          <ExternalLink size={14} aria-hidden />
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {items.length > PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={!canNext}
                className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                aria-label="Próximos projetos"
              >
                <ChevronRight size={24} aria-hidden />
              </button>
            )}
          </div>

          {items.length > PAGE_SIZE && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {safePage + 1} de {totalPages}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="projetos-multidisciplinares" className="py-24 px-6" aria-labelledby="projetos-heading-default">
      <div className="max-w-6xl mx-auto">
        <div className="section-divider mb-16">
          <span id="projetos-heading-default">{sectionTitle}</span>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bento-premium"
        >
          {/* Infrastructure Block - Large */}
          <motion.div
            variants={itemVariants}
            className="premium-card p-8 col-span-2 row-span-2 group"
          >
            <div className="h-full flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                    <Server className="text-primary" size={24} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-primary">
                      Enterprise
                    </span>
                    <h3 className="font-serif text-2xl text-gold-gradient">
                      Infraestrutura
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-8 leading-relaxed">
                Experiência sólida em ambientes corporativos de alta disponibilidade, 
                gerenciando infraestruturas críticas e implementando soluções escaláveis.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: <Server size={18} />, label: 'DPSP', desc: 'Infraestrutura Corporativa' },
                  { icon: <Cloud size={18} />, label: 'Fujitsu', desc: 'Sistemas Enterprise' },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-secondary/50 border border-border group-hover:border-primary/20 transition-colors">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      {item.icon}
                      <span className="font-medium text-foreground">{item.label}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.desc}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3">
                {['Servidores', 'Cloud', 'Networks', 'Segurança'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-mono bg-secondary text-muted-foreground border border-border">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Game Studio Block - Medium */}
          <motion.div
            variants={itemVariants}
            className="premium-card p-6 col-span-2 row-span-1 group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <Gamepad2 className="text-emerald-400" size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                      Game Studio
                    </span>
                    <h3 className="font-serif text-xl text-foreground">Pet Outbreak</h3>
                  </div>
                </div>
                
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                  <Users size={12} />
                  Projeto em Família
                </span>
              </div>

              <p className="text-muted-foreground text-sm mb-4">
                Aventura survival no Roblox onde você protege seus pets do apocalipse. 
                Um projeto colaborativo que une criatividade e diversão em família.
              </p>

              <a
                href="https://roblox.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jogar Pet Outbreak no Roblox (nova aba)"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-colors text-sm font-medium"
              >
                <span>Jogar no Roblox</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* AI Lab Block - Small */}
          <motion.div
            variants={itemVariants}
            className="premium-card p-6 col-span-2 lg:col-span-2 row-span-1 group"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
                <Brain className="text-violet-400" size={24} />
              </div>
              
              <div className="flex-1">
                <span className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-1 block">
                  AI Lab
                </span>
                <h3 className="font-serif text-xl text-foreground mb-3">
                  Agentes Inteligentes
                </h3>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {[
                    { icon: <Cpu size={14} />, label: 'Agentes IA' },
                    { icon: <Workflow size={14} />, label: 'n8n Automations' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/10 text-violet-300 text-xs border border-violet-500/20">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-sm text-muted-foreground">
                  Desenvolvendo soluções de automação e agentes de IA para otimizar processos complexos.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

BentoProjects.displayName = 'BentoProjects';

export default BentoProjects;
