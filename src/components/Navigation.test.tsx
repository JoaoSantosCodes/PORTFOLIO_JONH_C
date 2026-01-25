import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import Navigation from './Navigation';

describe('Navigation', () => {
  it('should render navigation', () => {
    renderWithProviders(<Navigation />);
    expect(screen.getByText('Jonh C.')).toBeInTheDocument();
  });

  it('should render all navigation links', () => {
    renderWithProviders(<Navigation />);
    expect(screen.getByText('Início')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('Contato')).toBeInTheDocument();
  });

  it('should have correct links', () => {
    renderWithProviders(<Navigation />);
    const homeLink = screen.getByText('Início').closest('a');
    const blogLink = screen.getByText('Blog').closest('a');
    
    expect(homeLink).toHaveAttribute('href', '/');
    expect(blogLink).toHaveAttribute('href', '/blog');
  });
});
