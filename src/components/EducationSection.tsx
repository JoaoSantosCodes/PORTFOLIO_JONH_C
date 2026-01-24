import { motion } from 'framer-motion';
import { Star, GraduationCap, Users, ExternalLink } from 'lucide-react';

interface Course {
  title: string;
  rating: number;
  students: string;
  link: string;
}

const courses: Course[] = [
  { title: 'Automação Profissional com n8n', rating: 5, students: '2.4k', link: 'https://udemy.com' },
  { title: 'Infraestrutura de TI para Iniciantes', rating: 4, students: '1.8k', link: 'https://udemy.com' },
  { title: 'Gestão de Sistemas Corporativos', rating: 5, students: '3.1k', link: 'https://udemy.com' },
];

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
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-divider mb-16"
        >
          <span>Educação & Mentoria</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <GraduationCap className="text-primary" size={28} />
            <h2 className="font-serif text-3xl text-gold-gradient">Cursos na Udemy</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compartilhando conhecimento através de cursos práticos e objetivos, 
            ajudando profissionais a evoluírem suas carreiras em tecnologia.
          </p>
        </motion.div>

        <div className="space-y-4">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
                  <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
