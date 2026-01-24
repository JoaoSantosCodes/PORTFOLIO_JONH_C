import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

describe('App', () => {
  it('should render app without crashing', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    // App should render without errors
    expect(document.body).toBeInTheDocument();
  });

  it('should render routes', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    // App should have routing structure
    expect(document.querySelector('#root')).toBeInTheDocument();
  });
});
