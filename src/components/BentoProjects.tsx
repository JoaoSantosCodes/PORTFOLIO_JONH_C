import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';
import { Server, Cloud, Gamepad2, Brain, Cpu, Workflow, ExternalLink, Users } from 'lucide-react';

/**
 * BentoProjects Component
 * 
 * Displays multidisciplinary projects in a bento grid layout.
 * Features animated cards with project information.
 * 
 * @returns Bento grid section with projects
 */
const BentoProjects = memo(() => {
  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }), []);

  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }), []);

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-divider mb-16"
        >
          <span>Projetos Multidisciplinares</span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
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
