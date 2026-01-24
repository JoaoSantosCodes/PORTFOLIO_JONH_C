import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';

interface SaveIndicatorProps {
  isSaving: boolean;
  isSaved: boolean;
}

/**
 * Save Indicator Component
 * 
 * Shows save status with visual feedback.
 */
const SaveIndicator = ({ isSaving, isSaved }: SaveIndicatorProps) => {
  return (
    <AnimatePresence>
      {(isSaving || isSaved) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-background border border-border shadow-lg">
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm">Salvando...</span>
              </>
            ) : isSaved ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-500">Salvo</span>
              </>
            ) : null}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SaveIndicator;
