import { describe, it, expect } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import DiscographySection from './DiscographySection';

describe('DiscographySection', () => {
  it('should render discography section', () => {
    renderWithProviders(<DiscographySection />);
    expect(screen.getByText('Discografia')).toBeInTheDocument();
  });

  it('should render player controls', () => {
    renderWithProviders(<DiscographySection />);
    expect(screen.getByLabelText(/reproduzir música|pausar música/i)).toBeInTheDocument();
  });

  it('should toggle play/pause on button click', async () => {
    renderWithProviders(<DiscographySection />);
    const playButton = screen.getByLabelText(/reproduzir música/i);
    fireEvent.click(playButton);
    await waitFor(() => {
      expect(screen.getByLabelText(/pausar música/i)).toBeInTheDocument();
    });
  });

  it('should render external links', () => {
    renderWithProviders(<DiscographySection />);
    const spotifyLink = screen.getByLabelText(/abrir no spotify/i);
    const soundcloudLink = screen.getByLabelText(/abrir no soundcloud/i);
    
    expect(spotifyLink).toBeInTheDocument();
    expect(soundcloudLink).toBeInTheDocument();
    expect(spotifyLink).toHaveAttribute('href', 'https://spotify.com');
    expect(soundcloudLink).toHaveAttribute('href', 'https://soundcloud.com');
  });
});
