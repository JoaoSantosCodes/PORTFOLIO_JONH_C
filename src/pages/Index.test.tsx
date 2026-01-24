import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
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

vi.mock('@/components/Footer', () => ({
  default: () => <div>Footer</div>
}));

vi.mock('@/components/FloatingDock', () => ({
  default: () => <div>FloatingDock</div>
}));

describe('Index Page', () => {
  it('should render index page', () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    );
    expect(screen.getByText('LiterarySection')).toBeInTheDocument();
  });

  it('should render all main sections', () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    );
    expect(screen.getByText('LiterarySection')).toBeInTheDocument();
    expect(screen.getByText('DiscographySection')).toBeInTheDocument();
    expect(screen.getByText('BentoProjects')).toBeInTheDocument();
    expect(screen.getByText('EducationSection')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
    expect(screen.getByText('FloatingDock')).toBeInTheDocument();
  });
});
