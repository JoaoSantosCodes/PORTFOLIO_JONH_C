import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import BlogPost from './BlogPost';
import NotFound from './NotFound';

describe('BlogPost Page', () => {
  it('should render blog post for valid slug', () => {
    render(
      <MemoryRouter initialEntries={['/blog/arquitetando-solucoes-escalaveis']}>
        <BlogPost />
      </MemoryRouter>
    );
    
    expect(screen.getByText('Arquitetando Soluções Escaláveis: Lições de Infraestrutura')).toBeInTheDocument();
  });

  it('should render 404 for invalid slug', () => {
    render(
      <MemoryRouter initialEntries={['/blog/invalid-slug']}>
        <BlogPost />
      </MemoryRouter>
    );
    
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('should render back to blog link', () => {
    render(
      <MemoryRouter initialEntries={['/blog/arquitetando-solucoes-escalaveis']}>
        <BlogPost />
      </MemoryRouter>
    );
    
    const backLink = screen.getByText('Voltar para o blog');
    expect(backLink).toBeInTheDocument();
    expect(backLink.closest('a')).toHaveAttribute('href', '/blog');
  });

  it('should render share buttons', () => {
    render(
      <MemoryRouter initialEntries={['/blog/arquitetando-solucoes-escalaveis']}>
        <BlogPost />
      </MemoryRouter>
    );
    
    expect(screen.getByText('Compartilhar:')).toBeInTheDocument();
  });
});
