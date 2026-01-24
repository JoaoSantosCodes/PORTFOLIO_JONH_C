import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { getAllImages, deleteImage, getStorageSize, type StoredImage } from '@/lib/image-storage';
import { getStorageWarning, formatBytes } from '@/lib/storage-utils';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import { toast } from 'sonner';

interface UseMediaManagerOptions {
  onImageSelect?: (url: string) => void;
  onClose?: () => void;
}

interface UseMediaManagerReturn {
  // State
  images: StoredImage[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchDebounced: string;
  deleteDialog: {
    open: boolean;
    image: StoredImage | null;
  };
  setDeleteDialog: (dialog: { open: boolean; image: StoredImage | null }) => void;
  showUpload: boolean;
  setShowUpload: (show: boolean) => void;
  storageWarning: {
    warning: boolean;
    message: string;
  };
  searchInputRef: React.RefObject<HTMLInputElement>;
  
  // Computed
  filteredImages: StoredImage[];
  totalStorageSize: string;
  
  // Actions
  loadImages: () => void;
  handleDelete: (image: StoredImage) => void;
  confirmDelete: () => void;
  handleCopyUrl: (url: string) => void;
  handleSelect: (url: string) => void;
  formatFileSize: (bytes: number) => string;
}

/**
 * Custom hook for Media Manager logic
 */
export const useMediaManager = (options?: UseMediaManagerOptions): UseMediaManagerReturn => {
  const { onImageSelect, onClose } = options || {};
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // State
  const [images, setImages] = useState<StoredImage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDebounced, setSearchDebounced] = useState('');
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    image: StoredImage | null;
  }>({
    open: false,
    image: null,
  });
  const [showUpload, setShowUpload] = useState(false);
  const [storageWarning, setStorageWarning] = useState<{ warning: boolean; message: string }>({
    warning: false,
    message: '',
  });

  // Load images
  const loadImages = useCallback(() => {
    const allImages = getAllImages();
    // Sort by upload date (newest first)
    allImages.sort((a, b) => 
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
    setImages(allImages);
    updateStorageWarning();
  }, []);

  // Update storage warning
  const updateStorageWarning = useCallback(() => {
    const warning = getStorageWarning();
    setStorageWarning(warning);
  }, []);

  // Initial load
  useEffect(() => {
    loadImages();
    updateStorageWarning();
  }, [loadImages, updateStorageWarning]);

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

  // Filter images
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

  // Calculate total storage size
  const totalStorageSize = useMemo(() => {
    const total = images.reduce((sum, img) => sum + img.size, 0);
    return formatBytes(total);
  }, [images]);

  // Handle delete
  const handleDelete = useCallback((image: StoredImage) => {
    setDeleteDialog({ open: true, image });
  }, []);

  // Confirm delete
  const confirmDelete = useCallback(() => {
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
  }, [deleteDialog.image, loadImages]);

  // Handle copy URL
  const handleCopyUrl = useCallback((url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('URL copiada para a área de transferência');
  }, []);

  // Handle select
  const handleSelect = useCallback((url: string) => {
    onImageSelect?.(url);
    onClose?.();
  }, [onImageSelect, onClose]);

  // Format file size
  const formatFileSize = useCallback((bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }, []);

  return {
    // State
    images,
    searchQuery,
    setSearchQuery,
    searchDebounced,
    deleteDialog,
    setDeleteDialog,
    showUpload,
    setShowUpload,
    storageWarning,
    searchInputRef,
    
    // Computed
    filteredImages,
    totalStorageSize,
    
    // Actions
    loadImages,
    handleDelete,
    confirmDelete,
    handleCopyUrl,
    handleSelect,
    formatFileSize,
  };
};
