import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BlogSearch from './BlogSearch';

const mockPosts = [
  {
    id: '1',
    title: 'Test Post 1',
    excerpt: 'Test excerpt 1',
    category: 'Tecnologia',
    slug: 'test-1',
  },
  {
    id: '2',
    title: 'Test Post 2',
    excerpt: 'Test excerpt 2',
    category: 'Criatividade',
    slug: 'test-2',
  },
];

describe('BlogSearch', () => {
  it('should render search input', () => {
    const onFilterChange = vi.fn();
    render(<BlogSearch posts={mockPosts} onFilterChange={onFilterChange} />);
    expect(screen.getByPlaceholderText(/Buscar artigos/)).toBeInTheDocument();
  });

  it('should filter posts by search query', () => {
    const onFilterChange = vi.fn();
    render(<BlogSearch posts={mockPosts} onFilterChange={onFilterChange} />);

    const input = screen.getByPlaceholderText(/Buscar artigos/);
    fireEvent.change(input, { target: { value: 'Test Post 1' } });

    expect(onFilterChange).toHaveBeenCalled();
  });

  it('should show category filters', () => {
    const onFilterChange = vi.fn();
    render(<BlogSearch posts={mockPosts} onFilterChange={onFilterChange} />);

    expect(screen.getAllByText('Todas').length).toBeGreaterThanOrEqual(1);
    const categoryTriggers = screen.getAllByRole('combobox');
    fireEvent.click(categoryTriggers[0]);
    expect(screen.getByText('Tecnologia')).toBeInTheDocument();
    expect(screen.getByText('Criatividade')).toBeInTheDocument();
  });

  it('should filter by category', () => {
    const onFilterChange = vi.fn();
    render(<BlogSearch posts={mockPosts} onFilterChange={onFilterChange} />);

    const categoryTriggers = screen.getAllByRole('combobox');
    fireEvent.click(categoryTriggers[0]);
    const option = screen.getByText('Tecnologia');
    fireEvent.click(option);

    expect(onFilterChange).toHaveBeenCalled();
  });
});
