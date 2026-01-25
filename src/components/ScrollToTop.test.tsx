import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ScrollToTop from './ScrollToTop';

describe('ScrollToTop', () => {
  beforeEach(() => {
    // Mock window.scrollTo
    window.scrollTo = vi.fn();
    // Mock pageYOffset
    Object.defineProperty(window, 'pageYOffset', {
      writable: true,
      configurable: true,
      value: 0,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should not render when scrolled less than threshold', () => {
    Object.defineProperty(window, 'pageYOffset', {
      writable: true,
      configurable: true,
      value: 100,
    });
    
    render(<ScrollToTop />);
    expect(screen.queryByLabelText('Voltar ao topo')).not.toBeInTheDocument();
  });

  it('should render when scrolled more than threshold', async () => {
    Object.defineProperty(window, 'pageYOffset', {
      writable: true,
      configurable: true,
      value: 500,
    });

    render(<ScrollToTop />);
    window.dispatchEvent(new Event('scroll'));

    await waitFor(() => {
      expect(screen.getByLabelText('Voltar ao topo')).toBeInTheDocument();
    }, { timeout: 1000 });
  });

  it('should scroll to top when clicked', async () => {
    Object.defineProperty(window, 'pageYOffset', {
      writable: true,
      configurable: true,
      value: 500,
    });

    render(<ScrollToTop />);
    window.dispatchEvent(new Event('scroll'));

    await waitFor(() => {
      expect(screen.getByLabelText('Voltar ao topo')).toBeInTheDocument();
    }, { timeout: 1000 });
    const button = screen.getByLabelText('Voltar ao topo');
    fireEvent.click(button);
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    });
  });
});
