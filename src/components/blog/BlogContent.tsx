import { useMemo } from 'react';
import { sanitizeHTML } from '@/lib/html-sanitizer';

interface BlogContentProps {
  content: string;
  className?: string;
}

/**
 * Blog Content Component
 * 
 * Renders blog post content with optimized image attributes.
 * Processes HTML content to add lazy loading and optimization attributes to images.
 */
const BlogContent = ({ content, className = '' }: BlogContentProps) => {
  const processedContent = useMemo(() => {
    if (!content) return '';

    // Sanitize HTML first to prevent XSS
    const sanitized = sanitizeHTML(content);

    // Create a temporary DOM element to parse and modify HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = sanitized;

    // Find all images and optimize them
    const images = tempDiv.querySelectorAll('img');
    
    images.forEach((img) => {
      // Add lazy loading
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
      
      // Add async decoding for better performance
      if (!img.hasAttribute('decoding')) {
        img.setAttribute('decoding', 'async');
      }
      
      // Ensure images are responsive
      if (!img.hasAttribute('style')) {
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
      }
      
      // Add rounded corners if not already styled
      if (!img.className.includes('rounded')) {
        img.className = `${img.className} rounded-lg`.trim();
      }
      
      // Add srcset if not present (for responsive images)
      if (!img.hasAttribute('srcset') && img.src) {
        // Generate basic srcset for common breakpoints
        const baseSrc = img.src;
        const srcset = [
          `${baseSrc}?w=320 320w`,
          `${baseSrc}?w=640 640w`,
          `${baseSrc}?w=768 768w`,
          `${baseSrc}?w=1024 1024w`,
          `${baseSrc}?w=1280 1280w`,
        ].join(', ');
        img.setAttribute('srcset', srcset);
        img.setAttribute('sizes', '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw');
      }
    });

    return tempDiv.innerHTML;
  }, [content]);

  return (
    <div
      className={`prose prose-invert prose-lg max-w-none
        prose-headings:text-gold-gradient
        prose-p:text-foreground/90
        prose-a:text-primary
        prose-strong:text-foreground
        prose-code:text-primary
        prose-pre:bg-secondary
        prose-blockquote:border-primary/30
        prose-blockquote:text-muted-foreground
        prose-img:rounded-lg
        prose-img:my-6
        ${className}`}
      dangerouslySetInnerHTML={{ __html: processedContent }}
    />
  );
};

export default BlogContent;
