import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SkipToContent from './SkipToContent';

describe('SkipToContent', () => {
  it('should render skip to content link', () => {
    render(<SkipToContent />);
    const link = screen.getByLabelText('Pular para o conteúdo principal');
    expect(link).toBeInTheDocument();
  });

  it('should have correct href', () => {
    render(<SkipToContent />);
    const link = screen.getByLabelText('Pular para o conteúdo principal');
    expect(link).toHaveAttribute('href', '#main-content');
  });

  it('should have sr-only class by default', () => {
    render(<SkipToContent />);
    const link = screen.getByLabelText('Pular para o conteúdo principal');
    expect(link).toHaveClass('sr-only');
  });
});
