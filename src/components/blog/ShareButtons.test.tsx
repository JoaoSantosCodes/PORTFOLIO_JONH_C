import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ShareButtons from './ShareButtons';

describe('ShareButtons', () => {
  beforeEach(() => {
    // Mock navigator.share
    global.navigator.share = vi.fn().mockResolvedValue(undefined);
    // Mock navigator.clipboard
    global.navigator.clipboard = {
      writeText: vi.fn().mockResolvedValue(undefined),
    } as unknown as Clipboard;
    // Mock window.open
    window.open = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render share buttons', () => {
    render(<ShareButtons title="Test Post" url="/blog/test" />);
    expect(screen.getByText('Compartilhar:')).toBeInTheDocument();
  });

  it('should render Twitter button', () => {
    render(<ShareButtons title="Test Post" url="/blog/test" />);
    const twitterButton = screen.getByLabelText('Compartilhar no Twitter');
    expect(twitterButton).toBeInTheDocument();
  });

  it('should render LinkedIn button', () => {
    render(<ShareButtons title="Test Post" url="/blog/test" />);
    const linkedinButton = screen.getByLabelText('Compartilhar no LinkedIn');
    expect(linkedinButton).toBeInTheDocument();
  });

  it('should render copy link button', () => {
    render(<ShareButtons title="Test Post" url="/blog/test" />);
    const copyButton = screen.getByLabelText('Copiar link');
    expect(copyButton).toBeInTheDocument();
  });

  it('should copy link when copy button is clicked', async () => {
    render(<ShareButtons title="Test Post" url="/blog/test" />);
    const copyButton = screen.getByLabelText('Copiar link');
    
    fireEvent.click(copyButton);
    
    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalled();
    });
  });

  it('should open Twitter when Twitter button is clicked', () => {
    render(<ShareButtons title="Test Post" url="/blog/test" />);
    const twitterButton = screen.getByLabelText('Compartilhar no Twitter');
    
    fireEvent.click(twitterButton);
    
    expect(window.open).toHaveBeenCalled();
  });
});
