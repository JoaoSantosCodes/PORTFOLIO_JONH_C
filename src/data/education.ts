/**
 * Education Data
 * 
 * Centralized education and courses data.
 */

export interface Course {
  title: string;
  rating: number;
  students: string;
  link: string;
}

/**
 * Courses list
 */
export const courses: Course[] = [
  { title: 'Automação Profissional com n8n', rating: 5, students: '2.4k', link: 'https://udemy.com' },
  { title: 'Infraestrutura de TI para Iniciantes', rating: 4, students: '1.8k', link: 'https://udemy.com' },
  { title: 'Gestão de Sistemas Corporativos', rating: 5, students: '3.1k', link: 'https://udemy.com' },
];
