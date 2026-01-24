import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DiscographySection from './DiscographySection';

describe('DiscographySection', () => {
  it('should render discography section', () => {
    render(<DiscographySection />);
    expect(screen.getByText('Discografia')).toBeInTheDocument();
  });

  it('should render player controls', () => {
    render(<DiscographySection />);
    expect(screen.getByLabelText(/reproduzir música|pausar música/i)).toBeInTheDocument();
  });

  it('should toggle play/pause on button click', () => {
    render(<DiscographySection />);
    const playButton = screen.getByLabelText(/reproduzir música/i);
    fireEvent.click(playButton);
    expect(screen.getByLabelText(/pausar música/i)).toBeInTheDocument();
  });

  it('should render external links', () => {
    render(<DiscographySection />);
    const spotifyLink = screen.getByLabelText(/abrir no spotify/i);
    const soundcloudLink = screen.getByLabelText(/abrir no soundcloud/i);
    
    expect(spotifyLink).toBeInTheDocument();
    expect(soundcloudLink).toBeInTheDocument();
    expect(spotifyLink).toHaveAttribute('href', 'https://spotify.com');
    expect(soundcloudLink).toHaveAttribute('href', 'https://soundcloud.com');
  });
});
