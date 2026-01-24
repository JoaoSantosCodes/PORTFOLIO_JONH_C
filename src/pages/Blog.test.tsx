import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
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
    renderWithProviders(<Blog />);
    
    await waitFor(() => {
      expect(screen.getByText('Blog & Atualizações')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should render blog post list', async () => {
    renderWithProviders(<Blog />);
    
    await waitFor(() => {
      expect(screen.getByText('BlogPostList')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should render social feed', async () => {
    renderWithProviders(<Blog />);
    
    await waitFor(() => {
      expect(screen.getByText('SocialFeed')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
