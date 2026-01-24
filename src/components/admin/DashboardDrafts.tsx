import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export interface DashboardDraft {
  slug: string | null;
  title: string;
  savedAt: string;
}

interface DashboardDraftsProps {
  drafts: DashboardDraft[];
  onLoadDraft: (slug: string | null) => void;
  onDeleteDraft: (slug: string | null) => void;
}

/**
 * DashboardDrafts Component
 * 
 * Displays saved drafts with actions to continue or delete.
 * Memoized to prevent unnecessary re-renders.
 */
export const DashboardDrafts = memo(({
  drafts,
  onLoadDraft,
  onDeleteDraft,
}: DashboardDraftsProps) => {
  // Memoize animation variants (must be before early return)
  const containerVariants = useMemo(() => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  }), []);

  if (drafts.length === 0) return null;

  return (
    <motion.div
      initial={containerVariants.initial}
      animate={containerVariants.animate}
      className="mb-8"
    >
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Rascunhos</CardTitle>
          <CardDescription>Posts salvos automaticamente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {drafts.map((draft) => (
              <div
                key={draft.slug || 'new'}
                className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/30 transition-colors"
              >
                <DraftItem draft={draft} />
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onLoadDraft(draft.slug)}
                    aria-label={`Continuar rascunho: ${draft.title}`}
                  >
                    Continuar
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteDraft(draft.slug)}
                    aria-label={`Excluir rascunho: ${draft.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

DashboardDrafts.displayName = 'DashboardDrafts';

/**
 * DraftItem Component
 * 
 * Individual draft item with memoized date formatting.
 */
interface DraftItemProps {
  draft: DashboardDraft;
}

const DraftItem = memo(({ draft }: DraftItemProps) => {
  const formattedDate = useMemo(
    () => new Date(draft.savedAt).toLocaleString('pt-BR'),
    [draft.savedAt]
  );

  return (
    <div className="flex-1">
      <p className="font-medium">{draft.title}</p>
      <p className="text-xs text-muted-foreground">
        Salvo em {formattedDate}
      </p>
    </div>
  );
});

DraftItem.displayName = 'DraftItem';
