import { motion } from 'framer-motion';
import { ExternalLink, BookOpen } from 'lucide-react';

const LiterarySection = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-divider mb-16"
        >
          <span>Obras Literárias</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Book 3D Cover */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="book-3d">
              <div className="book-3d-inner">
                <div className="book-cover w-64 h-96 bg-gradient-to-br from-secondary to-background flex flex-col items-center justify-center p-8 border border-border">
                  {/* Decorative frame */}
                  <div className="absolute inset-4 border border-primary/20 rounded-sm" />
                  
                  <BookOpen className="w-12 h-12 text-primary mb-6" />
                  
                  <h3 className="font-serif text-2xl text-center text-gold-gradient mb-2">
                    {books[0]?.title.split(' e ')[0] || 'O Relojoeiro'}
                  </h3>
                  <p className="font-serif text-lg text-center text-muted-foreground italic">
                    {books[0]?.title.split(' e ')[1] ? `e ${books[0].title.split(' e ')[1]}` : 'e o Menino de Papel'}
                  </p>
                  
                  <div className="absolute bottom-8 left-0 right-0 text-center">
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                      Jonh C.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Book Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-4 block">
                Romance
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-gold-gradient mb-6">
                O Relojoeiro e o Menino de Papel
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-foreground/80">
              Uma narrativa envolvente que entrelaça o tempo, a memória e os mecanismos invisíveis 
              que movem nossas vidas. Acompanhe a jornada de um mestre relojoeiro que descobre 
              que os ponteiros do destino podem ser recalibrados.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Neste universo onde o fantástico encontra o cotidiano, cada página revela 
              engrenagens de uma história que ressoa com a delicadeza de um mecanismo suíço 
              e a profundidade de um sonho ancestral.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <a
                href={books[0]?.amazonUrl || 'https://amazon.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Adquirir obra '${books[0]?.title || 'O Relojoeiro e o Menino de Papel'}' na Amazon (nova aba)`}
                className="btn-premium inline-flex items-center gap-3"
              >
                <span>Adquirir Obra</span>
                <ExternalLink size={18} aria-hidden="true" />
              </a>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-px h-8 bg-border" />
                <span>Disponível em {books[0]?.availableFormats.join(' e ') || 'e-book e físico'}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiterarySection;
