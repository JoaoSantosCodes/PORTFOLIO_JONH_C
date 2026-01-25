import { describe, it, expect } from 'vitest';
import { sanitizeHTML } from './html-sanitizer';

describe('html-sanitizer', () => {
  it('should sanitize script tags', () => {
    const malicious = '<script>alert("xss")</script><p>Safe content</p>';
    const sanitized = sanitizeHTML(malicious);
    
    expect(sanitized).not.toContain('<script>');
    expect(sanitized).toContain('<p>Safe content</p>');
  });

  it('should allow safe HTML tags', () => {
    const safe = '<p>Paragraph</p><strong>Bold</strong><em>Italic</em>';
    const sanitized = sanitizeHTML(safe);
    
    expect(sanitized).toContain('<p>');
    expect(sanitized).toContain('<strong>');
    expect(sanitized).toContain('<em>');
  });

  it('should remove dangerous attributes', () => {
    const dangerous = '<img src="x" onerror="alert(1)">';
    const sanitized = sanitizeHTML(dangerous);
    
    expect(sanitized).not.toContain('onerror');
  });

  it('should preserve safe attributes', () => {
    const safe = '<img src="image.jpg" alt="Image" class="test">';
    const sanitized = sanitizeHTML(safe);
    
    expect(sanitized).toContain('src=');
    expect(sanitized).toContain('alt=');
    expect(sanitized).toContain('class=');
  });
});
