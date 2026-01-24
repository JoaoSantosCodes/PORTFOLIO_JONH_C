import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Blog from './Blog';

// Mock dos componentes lazy-loaded
vi.mock('@/components/blog/BlogPostList', () => ({
  default: () => <div>BlogPostList</div>
}));

vi.mock('@/components/blog/SocialFeed', () => ({
  default: () => <div>SocialFeed</div>
}));

describe('Blog Page', () => {
  it('should render blog page', async () => {
    render(
      <BrowserRouter>
        <Blog />
      </BrowserRouter>
    );
    
    await waitFor(() => {
      expect(screen.getByText('Blog & Atualizações')).toBeInTheDocument();
    });
  });

  it('should render blog post list', async () => {
    render(
      <BrowserRouter>
        <Blog />
      </BrowserRouter>
    );
    
    await waitFor(() => {
      expect(screen.getByText('BlogPostList')).toBeInTheDocument();
    });
  });

  it('should render social feed', async () => {
    render(
      <BrowserRouter>
        <Blog />
      </BrowserRouter>
    );
    
    await waitFor(() => {
      expect(screen.getByText('SocialFeed')).toBeInTheDocument();
    });
  });
});
