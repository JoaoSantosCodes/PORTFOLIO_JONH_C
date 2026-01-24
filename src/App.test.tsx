import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('should render app without crashing', () => {
    const { container } = render(<App />);
    // App should render without errors
    expect(container).toBeInTheDocument();
  });

  it('should render app structure', () => {
    const { container } = render(<App />);
    // App should have structure
    expect(container.firstChild).toBeInTheDocument();
  });
});
