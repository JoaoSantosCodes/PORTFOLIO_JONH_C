import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllBlogPosts, deleteBlogPost, exportBlogPosts } from '@/lib/blog-storage';
import { getAllDrafts, loadDraft, clearDraft } from '@/lib/auto-save';
import { trackButtonClick, trackDownload } from '@/lib/analytics';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import { logError } from '@/lib/logger';
import type { BlogPost } from '@/data/blog-posts';
import { toast } from 'sonner';

export interface DashboardPost extends Omit<BlogPost, 'content'> {
  published?: boolean;
}

export interface DashboardDraft {
  slug: string | null;
  title: string;
  savedAt: string;
}

interface UseDashboardOptions {
  logout?: () => void;
}

// Type for Supabase post data transformation
interface SupabasePostData {
  id?: string;
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  date?: string;
  read_time?: string;
  published?: boolean;
  seo_meta_description?: string;
  seo_keywords?: string;
  seo_og_image?: string;
  seo_twitter_card?: string;
}

interface UseDashboardReturn {
  // State
  posts: DashboardPost[];
  drafts: DashboardDraft[];
  loading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  sortBy: 'date' | 'title' | 'category';
  setSortBy: (sort: 'date' | 'title' | 'category') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (order: 'asc' | 'desc') => void;
  deleteDialog: {
    open: boolean;
    slug: string | null;
    title: string;
  };
  setDeleteDialog: (dialog: { open: boolean; slug: string | null; title: string }) => void;
  showMediaManager: boolean;
  setShowMediaManager: (show: boolean) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
  
  // Computed
  filteredPosts: DashboardPost[];
  categories: string[];
  
  // Actions
  loadPosts: () => void;
  loadDrafts: () => void;
  handleLoadDraft: (slug: string | null) => void;
  handleDeleteDraft: (slug: string | null) => void;
  handleExport: () => void;
  handleDeleteClick: (slug: string, title: string) => void;
  handleDeleteConfirm: () => void;
  handleLogout: () => void;
}

/**
 * Custom hook for Dashboard logic
 */
export const useDashboard = (options?: UseDashboardOptions): UseDashboardReturn => {
  const { logout } = options || {};
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // State
  const [posts, setPosts] = useState<DashboardPost[]>([]);
  const [drafts, setDrafts] = useState<DashboardDraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'category'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    slug: string | null;
    title: string;
  }>({
    open: false,
    slug: null,
    title: '',
  });
  const [showMediaManager, setShowMediaManager] = useState(false);

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'n',
      ctrl: true,
      handler: () => {
        trackButtonClick('new_post_shortcut', '/admin');
        navigate('/admin/posts/new');
      },
      description: 'Criar novo post',
    },
    {
      key: 'k',
      ctrl: true,
      handler: () => {
        searchInputRef.current?.focus();
      },
      description: 'Focar na busca',
    },
  ]);

  // Load posts
  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      const allPosts = await getAllBlogPosts(true); // Include drafts in admin
      setPosts(allPosts);
    } catch (error) {
      logError(error as Error, { context: 'loadPosts' });
      toast.error('Erro ao carregar posts');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load drafts
  const loadDrafts = useCallback(() => {
    try {
      const allDrafts = getAllDrafts();
      setDrafts(allDrafts);
    } catch (error) {
      logError(error as Error, { context: 'loadDrafts' });
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadPosts();
    loadDrafts();
  }, [loadPosts, loadDrafts]);

  // Handle load draft
  const handleLoadDraft = useCallback((slug: string | null) => {
    const draft = loadDraft(slug);
    if (draft) {
      navigate(slug ? `/admin/posts/edit/${slug}` : '/admin/posts/new');
      toast.info('Rascunho carregado');
    }
  }, [navigate]);

  // Handle delete draft
  const handleDeleteDraft = useCallback((slug: string | null) => {
    clearDraft(slug);
    loadDrafts();
    toast.success('Rascunho excluído');
  }, [loadDrafts]);

  // Handle export
  const handleExport = useCallback(async () => {
    try {
      trackButtonClick('export_posts', '/admin');
      const json = await exportBlogPosts();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const fileName = `blog-posts-${new Date().toISOString().split('T')[0]}.json`;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      trackDownload(fileName, 'json');
      toast.success('Posts exportados com sucesso');
    } catch (error) {
      logError(error as Error, { context: 'handleExport' });
      toast.error('Erro ao exportar posts');
    }
  }, []);

  // Filter posts
  const filteredPosts = useMemo(() => {
    let filtered = [...posts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((post) => post.category === categoryFilter);
    }

    // Status filter
    if (statusFilter === 'published') {
      filtered = filtered.filter((post) => post.published !== false);
    } else if (statusFilter === 'drafts') {
      filtered = filtered.filter((post) => post.published === false);
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title, 'pt-BR');
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category, 'pt-BR');
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [posts, searchQuery, categoryFilter, statusFilter, sortBy, sortOrder]);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(posts.map((p) => p.category));
    return Array.from(cats).sort();
  }, [posts]);

  // Handle delete click
  const handleDeleteClick = useCallback((slug: string, title: string) => {
    setDeleteDialog({
      open: true,
      slug,
      title,
    });
  }, []);

  // Handle delete confirm
  const handleDeleteConfirm = useCallback(async () => {
    if (!deleteDialog.slug) return;

    try {
      await deleteBlogPost(deleteDialog.slug);
      toast.success('Post excluído com sucesso', {
        description: 'A ação não pode ser desfeita',
      });
      await loadPosts();
      setDeleteDialog({ open: false, slug: null, title: '' });
    } catch (error) {
      logError(error as Error, { context: 'handleDeleteConfirm', slug: deleteDialog.slug });
      toast.error('Erro ao excluir post', {
        description: 'Tente novamente ou recarregue a página',
      });
    }
  }, [deleteDialog.slug, loadPosts]);

  // Handle logout
  const handleLogout = useCallback(() => {
    logout?.();
    navigate('/admin/login');
  }, [logout, navigate]);

  return {
    // State
    posts,
    drafts,
    loading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    deleteDialog,
    setDeleteDialog,
    showMediaManager,
    setShowMediaManager,
    searchInputRef,
    
    // Computed
    filteredPosts,
    categories,
    
    // Actions
    loadPosts,
    loadDrafts,
    handleLoadDraft,
    handleDeleteDraft,
    handleExport,
    handleDeleteClick,
    handleDeleteConfirm,
    handleLogout,
  };
};
