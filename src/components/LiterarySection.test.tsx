import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LiterarySection from './LiterarySection';

describe('LiterarySection', () => {
  it('should render literary section', () => {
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
});
