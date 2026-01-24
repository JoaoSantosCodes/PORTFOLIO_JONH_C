import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('should not render on home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Breadcrumbs />
      </MemoryRouter>
    );
    expect(screen.queryByLabelText('Breadcrumb')).not.toBeInTheDocument();
  });

  it('should render on blog page', () => {
    render(
      <MemoryRouter initialEntries={['/blog']}>
        <Breadcrumbs />
      </MemoryRouter>
    );
    expect(screen.getByLabelText('Breadcrumb')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
  });

  it('should render on blog post page', () => {
    render(
      <MemoryRouter initialEntries={['/blog/test-slug']}>
        <Breadcrumbs />
      </MemoryRouter>
    );
    expect(screen.getByLabelText('Breadcrumb')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
  });

  it('should have home link', () => {
    render(
      <MemoryRouter initialEntries={['/blog']}>
        <Breadcrumbs />
      </MemoryRouter>
    );
    const homeLink = screen.getByLabelText('Voltar para o início');
    expect(homeLink).toHaveAttribute('href', '/');
  });
});
