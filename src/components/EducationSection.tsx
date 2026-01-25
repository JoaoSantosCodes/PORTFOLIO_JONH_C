import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GraduationCap, Users, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { courses as defaultCourses } from '@/data/education';
import { useSiteConfig } from '@/hooks/use-site-config';

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={14}
        className={i < rating ? 'star-gold fill-current' : 'text-muted-foreground/30'}
      />
    ))}
  </div>
);

const EducationSection = () => {
  const { courses: configCourses } = useSiteConfig();
  const courses = (configCourses?.items?.length ? configCourses.items : defaultCourses) as typeof defaultCourses;
  const total = courses.length;
  const [index, setIndex] = useState(0);
  const currentIndex = total ? Math.min(index, total - 1) : 0;
  const course = courses[currentIndex];
  const canPrev = total > 1 && currentIndex > 0;
  const canNext = total > 1 && currentIndex < total - 1;

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="section-divider mb-16">
          <span>Educação & Mentoria</span>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <GraduationCap className="text-primary" size={28} />
            <h2 className="font-serif text-3xl text-gold-gradient">Cursos na Udemy</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compartilhando conhecimento através de cursos práticos e objetivos,
            ajudando profissionais a evoluírem suas carreiras em tecnologia.
          </p>
        </div>

        {course ? (
          <div className="relative flex items-center gap-4">
            {total > 1 && (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={!canPrev}
                className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                aria-label="Curso anterior"
              >
                <ChevronLeft size={24} aria-hidden />
              </button>
            )}

            <div className="flex-1 min-w-0">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="premium-card p-6 group hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2 group-hover:text-gold-light transition-colors">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-4">
                      <StarRating rating={course.rating} />
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Users size={14} />
                        <span>{course.students} alunos</span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Inscrever-se no curso ${course.title}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-all text-sm font-medium group/btn"
                  >
                    <span>Inscrever-se</span>
                    <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-transform" aria-hidden />
                  </a>
                </div>
              </motion.div>
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
                disabled={!canNext}
                className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                aria-label="Próximo curso"
              >
                <ChevronRight size={24} aria-hidden />
              </button>
            )}
          </div>
        ) : null}

        {total > 1 && (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {currentIndex + 1} de {total}
          </p>
        )}
      </div>
    </section>
  );
};

export default EducationSection;
