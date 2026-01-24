import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import Index from './Index';

// Mock dos componentes lazy-loaded
vi.mock('@/components/LiterarySection', () => ({
  default: () => <div>LiterarySection</div>
}));

vi.mock('@/components/DiscographySection', () => ({
  default: () => <div>DiscographySection</div>
}));

vi.mock('@/components/BentoProjects', () => ({
  default: () => <div>BentoProjects</div>
}));

vi.mock('@/components/EducationSection', () => ({
  default: () => <div>EducationSection</div>
}));

vi.mock('@/components/SocialMediaSection', () => ({
  default: () => <div>SocialMediaSection</div>
}));

vi.mock('@/components/Footer', () => ({
  default: () => <div>Footer</div>
}));

vi.mock('@/components/FloatingDock', () => ({
  default: () => <div>FloatingDock</div>
}));

describe('Index Page', () => {
  it('should render index page', async () => {
    renderWithProviders(<Index />);
    await waitFor(() => {
      expect(screen.getByText('LiterarySection')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should render all main sections', async () => {
    renderWithProviders(<Index />);
    await waitFor(() => {
      expect(screen.getByText('LiterarySection')).toBeInTheDocument();
      expect(screen.getByText('DiscographySection')).toBeInTheDocument();
      expect(screen.getByText('BentoProjects')).toBeInTheDocument();
      expect(screen.getByText('EducationSection')).toBeInTheDocument();
      expect(screen.getByText('Footer')).toBeInTheDocument();
      expect(screen.getByText('FloatingDock')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
