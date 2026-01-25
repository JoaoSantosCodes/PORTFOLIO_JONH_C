import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import EducationSection from './EducationSection';

describe('EducationSection', () => {
  it('should render education section', () => {
    renderWithProviders(<EducationSection />);
    expect(screen.getByText('Educação & Mentoria')).toBeInTheDocument();
  });

  it('should render course title', () => {
    renderWithProviders(<EducationSection />);
    expect(screen.getByText('Cursos na Udemy')).toBeInTheDocument();
  });

  it('should render all courses', () => {
    renderWithProviders(<EducationSection />);
    expect(screen.getByText('Automação Profissional com n8n')).toBeInTheDocument();
    expect(screen.getByText('Infraestrutura de TI para Iniciantes')).toBeInTheDocument();
    expect(screen.getByText('Gestão de Sistemas Corporativos')).toBeInTheDocument();
  });

  it('should render course links', () => {
    renderWithProviders(<EducationSection />);
    const links = screen.getAllByText(/inscrever-se/i);
    expect(links.length).toBeGreaterThan(0);
    links.forEach(link => {
      expect(link.closest('a')).toHaveAttribute('href', 'https://udemy.com');
      expect(link.closest('a')).toHaveAttribute('target', '_blank');
    });
  });
});
