import { describe, it, expect } from 'vitest';
import { screen, waitFor, render } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/contexts/ThemeContext';
import React from 'react';
import BlogPost from './BlogPost';

const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
    },
  });
};

const renderWithProviders = (ui: React.ReactElement, initialEntries = ['/']) => {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MemoryRouter initialEntries={initialEntries}>
          <Routes>
            <Route path="/blog/:slug" element={ui} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

describe('BlogPost Page', () => {
  it('should render blog post for valid slug', async () => {
    renderWithProviders(<BlogPost />, ['/blog/arquitetando-solucoes-escalaveis']);
    
    await waitFor(() => {
      expect(screen.getByText('Arquitetando Soluções Escaláveis: Lições de Infraestrutura')).toBeInTheDocument();
    });
  });

  it('should render 404 for invalid slug', async () => {
    renderWithProviders(<BlogPost />, ['/blog/invalid-slug']);
    
    await waitFor(() => {
      expect(screen.getByText('404')).toBeInTheDocument();
    });
  });

  it('should render back to blog link', async () => {
    renderWithProviders(<BlogPost />, ['/blog/arquitetando-solucoes-escalaveis']);
    
    await waitFor(() => {
      const backLink = screen.getByText('Voltar para o blog');
      expect(backLink).toBeInTheDocument();
      expect(backLink.closest('a')).toHaveAttribute('href', '/blog');
    });
  });

  it('should render share buttons', async () => {
    renderWithProviders(<BlogPost />, ['/blog/arquitetando-solucoes-escalaveis']);
    
    await waitFor(() => {
      expect(screen.getByText('Compartilhar:')).toBeInTheDocument();
    });
  });
});
