import { useState, useEffect, useMemo, useRef } from 'react';
import { Image as ImageIcon, Trash2, Copy, X, Search, AlertTriangle, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { getAllImages, deleteImage, getStorageSize, type StoredImage } from '@/lib/image-storage';
import { getStorageWarning, formatBytes } from '@/lib/storage-utils';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import { toast } from 'sonner';
import ImageUpload from './ImageUpload';

interface MediaManagerProps {
  onImageSelect?: (url: string) => void;
  onClose?: () => void;
}

/**
 * Media Manager Component
 * 
 * Manages uploaded images with view, delete, and copy functionality.
 */
const MediaManager = ({ onImageSelect, onClose }: MediaManagerProps) => {
  const [images, setImages] = useState<StoredImage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    image: StoredImage | null;
  }>({
    open: false,
    image: null,
  });
  const [showUpload, setShowUpload] = useState(false);
  const [searchDebounced, setSearchDebounced] = useState('');
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [storageWarning, setStorageWarning] = useState<{ warning: boolean; message: string }>({
    warning: false,
    message: '',
  });

  useEffect(() => {
    loadImages();
    updateStorageWarning();
  }, []);

  // Debounce search query
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setSearchDebounced(searchQuery);
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  const updateStorageWarning = () => {
    const warning = getStorageWarning();
    setStorageWarning(warning);
  };

  const loadImages = () => {
    const allImages = getAllImages();
    // Sort by upload date (newest first)
    allImages.sort((a, b) => 
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
    setImages(allImages);
    updateStorageWarning();
  };

  const handleDelete = (image: StoredImage) => {
    setDeleteDialog({ open: true, image });
  };

  const confirmDelete = () => {
    if (deleteDialog.image) {
      const success = deleteImage(deleteDialog.image.id);
      if (success) {
        toast.success('Imagem excluída', {
          description: 'A imagem foi removida permanentemente',
        });
        loadImages();
      } else {
        toast.error('Erro ao excluir imagem', {
          description: 'Tente novamente ou recarregue a página',
        });
      }
    }
    setDeleteDialog({ open: false, image: null });
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('URL copiada para a área de transferência');
  };

  const handleSelect = (url: string) => {
    if (onImageSelect) {
      onImageSelect(url);
    }
    if (onClose) {
      onClose();
    }
  };

  const filteredImages = useMemo(() => {
    if (!searchDebounced.trim()) {
      return images;
    }
    const query = searchDebounced.toLowerCase();
    return images.filter((img) =>
      img.name.toLowerCase().includes(query) ||
      img.type.toLowerCase().includes(query)
    );
  }, [images, searchDebounced]);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'u',
      ctrl: true,
      handler: (e) => {
        e.preventDefault();
        if (!showUpload) {
          setShowUpload(true);
        }
      },
      description: 'Abrir upload de imagem',
    },
    {
      key: 'k',
      ctrl: true,
      handler: (e) => {
        e.preventDefault();
        searchInputRef.current?.focus();
      },
      description: 'Focar na busca',
    },
  ]);

  // Handle Escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose && !showUpload) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose, showUpload]);

  return (
    <Card className="w-full max-w-4xl max-h-[80vh] flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Gerenciador de Mídia
          </CardTitle>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden flex flex-col space-y-4">
        {/* Storage Warning */}
        {storageWarning.warning && (
          <Alert className="flex-shrink-0 border-yellow-500/50 bg-yellow-500/10">
            <AlertTriangle className="w-4 h-4 text-yellow-500" />
            <AlertDescription className="text-yellow-700 dark:text-yellow-400">
              {storageWarning.message}
            </AlertDescription>
          </Alert>
        )}

        {/* Storage Info */}
        <div className="flex items-center justify-between text-xs text-muted-foreground flex-shrink-0" role="status" aria-live="polite">
          <span>
            {images.length} {images.length === 1 ? 'imagem' : 'imagens'} • {formatBytes(getStorageSize())}
          </span>
        </div>

        {/* Upload Section */}
        {showUpload ? (
          <div className="flex-shrink-0">
            <ImageUpload
              onImageSelect={(url) => {
                handleSelect(url);
                setShowUpload(false);
                loadImages();
              }}
              onClose={() => setShowUpload(false)}
            />
          </div>
        ) : (
          <>
            {/* Search and Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar imagens..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  aria-label="Buscar imagens"
                />
              </div>
              <Button onClick={() => setShowUpload(true)}>
                <ImageIcon className="w-4 h-4 mr-2" />
                Enviar
              </Button>
            </div>

            {/* Images Grid */}
            <div className="flex-1 overflow-y-auto">
              {filteredImages.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground" role="status" aria-live="polite">
                  {images.length === 0 ? (
                    <div className="space-y-2">
                      <ImageIcon className="w-12 h-12 mx-auto opacity-50" aria-hidden="true" />
                      <p>Nenhuma imagem enviada</p>
                      <Button
                        variant="outline"
                        onClick={() => setShowUpload(true)}
                        aria-label="Enviar primeira imagem"
                      >
                        Enviar primeira imagem
                      </Button>
                    </div>
                  ) : (
                    <p>Nenhuma imagem encontrada</p>
                  )}
                </div>
              ) : (
                <div
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                  role="list"
                  aria-label="Lista de imagens"
                >
                  {filteredImages.map((image) => (
                    <Card key={image.id} className="overflow-hidden" role="listitem">
                      <div className="relative aspect-square bg-muted">
                        <img
                          src={image.url}
                          alt={image.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0 bg-black/0 hover:bg-black/50 focus-within:bg-black/50 transition-colors flex items-center justify-center gap-2 opacity-0 hover:opacity-100 focus-within:opacity-100 group"
                          role="group"
                          aria-label={`Ações para imagem ${image.name}`}
                        >
                          {onImageSelect && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  onClick={() => handleSelect(image.url)}
                                  variant="secondary"
                                  aria-label={`Selecionar imagem ${image.name}`}
                                >
                                  Selecionar
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Selecionar esta imagem</p>
                              </TooltipContent>
                            </Tooltip>
                          )}
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                onClick={() => handleCopyUrl(image.url)}
                                variant="secondary"
                                aria-label={`Copiar URL da imagem ${image.name}`}
                              >
                                <Copy className="w-4 h-4" aria-hidden="true" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Copiar URL da imagem</p>
                            </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                onClick={() => handleDelete(image)}
                                variant="destructive"
                                aria-label={`Excluir imagem ${image.name}`}
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Excluir imagem permanentemente</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                      <CardContent className="p-2">
                        <p className="text-xs font-medium truncate" title={image.name}>
                          {image.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(image.size)}
                          {image.width && image.height && ` • ${image.width}×${image.height}`}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialog.open} onOpenChange={(open) => 
        setDeleteDialog({ open, image: deleteDialog.image })
      }>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir Imagem</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir esta imagem? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default MediaManager;
