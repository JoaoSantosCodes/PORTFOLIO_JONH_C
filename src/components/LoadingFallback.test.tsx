import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LoadingFallback from './LoadingFallback';

describe('LoadingFallback', () => {
  it('should render loading message', () => {
    render(<LoadingFallback />);
    expect(screen.getByText('Carregando...')).toBeInTheDocument();
  });

  it('should have proper structure', () => {
    const { container } = render(<LoadingFallback />);
    const loader = container.querySelector('.animate-spin');
    expect(loader).toBeInTheDocument();
  });
});
