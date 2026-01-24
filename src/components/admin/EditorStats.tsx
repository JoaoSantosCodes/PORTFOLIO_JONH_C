import { useMemo } from 'react';
import { FileText, Clock } from 'lucide-react';

interface EditorStatsProps {
  content: string;
}

/**
 * Editor Stats Component
 * 
 * Shows word count and read time for the editor content.
 */
const EditorStats = ({ content }: EditorStatsProps) => {
  const stats = useMemo(() => {
    // Remove HTML tags
    const text = content.replace(/<[^>]*>/g, '');
    // Count words
    const words = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
    // Calculate read time (200 words per minute)
    const readTime = Math.ceil(words / 200);
    
    return { words, readTime };
  }, [content]);

  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
      <div className="flex items-center gap-1.5">
        <FileText className="w-3.5 h-3.5" />
        <span>{stats.words} palavras</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5" />
        <span>{stats.readTime} min de leitura</span>
      </div>
    </div>
  );
};

export default EditorStats;
