/**
 * Literary Works Data
 * 
 * Centralized literary works data.
 */

export interface Book {
  title: string;
  description: string;
  coverImage?: string;
  amazonUrl: string;
  availableFormats: string[];
}

/**
 * Books list
 */
export const books: Book[] = [
  {
    title: 'O Relojoeiro e o Menino de Papel',
    description: 'Uma narrativa envolvente que entrelaça o tempo, a memória e os mecanismos invisíveis que movem nossas vidas.',
    amazonUrl: 'https://amazon.com',
    availableFormats: ['e-book', 'físico'],
  },
];
