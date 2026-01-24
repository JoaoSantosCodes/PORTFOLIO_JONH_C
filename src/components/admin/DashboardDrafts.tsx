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
 */
export const DashboardDrafts = ({
  drafts,
  onLoadDraft,
  onDeleteDraft,
}: DashboardDraftsProps) => {
  if (drafts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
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
                <div className="flex-1">
                  <p className="font-medium">{draft.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Salvo em {new Date(draft.savedAt).toLocaleString('pt-BR')}
                  </p>
                </div>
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
};
