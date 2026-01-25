import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, BookOpen } from 'lucide-react';
import { books as defaultBooks } from '@/data/literary';
import { useSiteConfig } from '@/hooks/use-site-config';
import type { BookItemConfig } from '@/lib/supabase/site-config';

const DEFAULT_SECTION_TITLE = 'Obras Literárias';
const DEFAULT_TITLE = 'O Relojoeiro e o Menino de Papel';
const DEFAULT_DESC = 'Uma narrativa envolvente que entrelaça o tempo, a memória e os mecanismos invisíveis que movem nossas vidas.';
const DEFAULT_DESC2 = 'Neste universo onde o fantástico encontra o cotidiano, cada página revela engrenagens de uma história que ressoa com a delicadeza de um mecanismo suíço e a profundidade de um sonho ancestral.';
const DEFAULT_FORMATS = 'e-book e físico';
const DEFAULT_AMAZON = 'https://amazon.com';

const defaultBooksTyped: BookItemConfig[] = defaultBooks.map((b) => ({
  title: b.title,
  description: b.description,
  amazonUrl: b.amazonUrl,
  availableFormats: b.availableFormats,
  coverImage: b.coverImage,
}));

const LiterarySection = () => {
  const { featuredBook } = useSiteConfig();
  const raw = featuredBook as Record<string, unknown> | undefined;
  const hasLegacy = raw && typeof raw.title === 'string' && !Array.isArray(raw.books);
  const booksFromConfig = raw?.books && (raw.books as BookItemConfig[]).length
    ? (raw.books as BookItemConfig[])
    : hasLegacy && raw
      ? [{ title: raw.title, description: raw.description, description2: raw.description2, amazonUrl: raw.amazonUrl, availableFormats: raw.availableFormats, coverImage: raw.coverImage } as BookItemConfig]
      : defaultBooksTyped;
  const books = booksFromConfig as BookItemConfig[];
  const [selectedBookIndex, setSelectedBookIndex] = useState(0);
  const safeIndex = books.length ? Math.min(selectedBookIndex, books.length - 1) : 0;
  const book = books[safeIndex];

  const sectionTitle = featuredBook?.sectionTitle || DEFAULT_SECTION_TITLE;
  const title = book?.title || DEFAULT_TITLE;
  const description = book?.description || DEFAULT_DESC;
  const amazonUrl = book?.amazonUrl || DEFAULT_AMAZON;
  const description2 = book?.description2 ?? DEFAULT_DESC2;
  const formatsList = book?.availableFormats?.length ? book.availableFormats : ['e-book', 'físico'];
  const formatsText = formatsList.join(' e ');
  const coverImage = book?.coverImage;

  const parts = title.split(' e ');
  const titlePart1 = parts[0] || 'O Relojoeiro';
  const titlePart2 = parts.length > 1 ? `e ${parts.slice(1).join(' e ')}` : 'e o Menino de Papel';
  const showBookTabs = books.length > 1;

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-divider mb-16"
        >
          <span>{sectionTitle}</span>
        </motion.div>

        {showBookTabs && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-10"
            role="tablist"
            aria-label="Escolher livro"
          >
            {books.map((b, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === safeIndex}
                onClick={() => setSelectedBookIndex(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${i === safeIndex ? 'bg-primary/15 border-primary text-foreground' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/50'}`}
              >
                {b.title?.trim() || `Livro ${i + 1}`}
              </button>
            ))}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="book-3d">
              <div className="book-3d-inner">
                <div
                  className="book-cover w-64 h-96 bg-gradient-to-br from-secondary to-background flex flex-col items-center justify-center p-8 border border-border relative overflow-hidden"
                  style={coverImage ? { backgroundImage: `url(${coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
                >
                  {!coverImage && (
                    <>
                      <div className="absolute inset-4 border border-primary/20 rounded-sm" />
                      <BookOpen className="w-12 h-12 text-primary mb-6 relative z-10" />
                      <h3 className="font-serif text-2xl text-center text-gold-gradient mb-2 relative z-10">
                        {titlePart1}
                      </h3>
                      <p className="font-serif text-lg text-center text-muted-foreground italic relative z-10">
                        {titlePart2}
                      </p>
                      <div className="absolute bottom-8 left-0 right-0 text-center">
                        <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                          Jonh C.
                        </span>
                      </div>
                    </>
                  )}
                  {coverImage && (
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" aria-hidden="true" />
                  )}
                </div>
              </div>
            </div>
          </motion.div>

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
                {title}
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-foreground/80">
              {description}
            </p>

            <p className="text-muted-foreground leading-relaxed">
              {description2}
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Adquirir obra '${title}' na Amazon (nova aba)`}
                className="btn-premium inline-flex items-center gap-3"
              >
                <span>Adquirir Obra</span>
                <ExternalLink size={18} aria-hidden="true" />
              </a>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-px h-8 bg-border" />
                <span>Disponível em {formatsText}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiterarySection;
