import { Share2, Twitter, Linkedin, Link as LinkIcon, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { trackBlogPostShare } from '@/lib/analytics';

/**
 * ShareButtons Component
 * 
 * Social sharing buttons for blog posts.
 * 
 * @param title - Post title
 * @param url - Post URL
 * @returns Share buttons component
 */
const ShareButtons = ({ title, url }: { title: string; url: string }) => {
  const [copied, setCopied] = useState(false);
  const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;

  const shareData = {
    title,
    url: fullUrl,
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        trackBlogPostShare('native', url);
      } catch (err) {
        // User cancelled or error occurred - silent fail
        if (import.meta.env.DEV) {
          console.debug('Share cancelled or error:', err);
        }
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      trackBlogPostShare('copy', url);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('Failed to copy:', err);
      }
    }
  };

  const shareToTwitter = () => {
    trackBlogPostShare('twitter', url);
    const text = encodeURIComponent(title);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(fullUrl)}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  };

  const shareToLinkedIn = () => {
    trackBlogPostShare('linkedin', url);
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`;
    window.open(linkedInUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex items-center gap-2 pt-6 border-t border-border">
      <span className="text-sm text-muted-foreground mr-2">Compartilhar:</span>
      
      {/* Native Share (mobile) */}
      {navigator.share && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleShare}
          className="gap-2"
          aria-label="Compartilhar"
        >
          <Share2 size={16} />
          <span className="hidden sm:inline">Compartilhar</span>
        </Button>
      )}

      {/* Twitter */}
      <Button
        variant="outline"
        size="sm"
        onClick={shareToTwitter}
        className="gap-2"
        aria-label="Compartilhar no Twitter"
      >
        <Twitter size={16} />
        <span className="hidden sm:inline">Twitter</span>
      </Button>

      {/* LinkedIn */}
      <Button
        variant="outline"
        size="sm"
        onClick={shareToLinkedIn}
        className="gap-2"
        aria-label="Compartilhar no LinkedIn"
      >
        <Linkedin size={16} />
        <span className="hidden sm:inline">LinkedIn</span>
      </Button>

      {/* Copy Link */}
      <Button
        variant="outline"
        size="sm"
        onClick={handleCopyLink}
        className="gap-2"
        aria-label={copied ? 'Link copiado' : 'Copiar link'}
      >
        {copied ? <Check size={16} /> : <LinkIcon size={16} />}
        <span className="hidden sm:inline">{copied ? 'Copiado!' : 'Copiar'}</span>
      </Button>
    </div>
  );
};

export default ShareButtons;
