import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useSiteConfig } from '@/hooks/use-site-config';
import LiterarySection from './LiterarySection';

vi.mock('@/hooks/use-site-config', () => ({
  useSiteConfig: vi.fn(() => ({ featuredBook: {} })),
}));

describe('LiterarySection', () => {
  it('should render literary section with default title', () => {
    render(<LiterarySection />);
    expect(screen.getByText('Obras Literárias')).toBeInTheDocument();
  });

  it('should render book title', () => {
    render(<LiterarySection />);
    expect(screen.getByText('O Relojoeiro e o Menino de Papel')).toBeInTheDocument();
  });

  it('should render book description', () => {
    render(<LiterarySection />);
    expect(screen.getByText(/Uma narrativa envolvente/i)).toBeInTheDocument();
  });

  it('should render purchase link', () => {
    render(<LiterarySection />);
    const link = screen.getByLabelText(/adquirir obra/i);
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://amazon.com');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should render custom section title and book title from site config', () => {
    vi.mocked(useSiteConfig).mockReturnValueOnce({
      featuredBook: { sectionTitle: 'Minhas Obras', title: 'Meu Livro' },
    } as ReturnType<typeof useSiteConfig>);
    render(<LiterarySection />);
    expect(screen.getByText('Minhas Obras')).toBeInTheDocument();
    expect(screen.getAllByText('Meu Livro').length).toBeGreaterThanOrEqual(1);
  });
});
