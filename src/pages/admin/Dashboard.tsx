import { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, LogOut, FileText, Calendar, Clock, Eye, EyeOff, Search, Filter, ArrowUp, ArrowDown, Download, Image as ImageIcon } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import DeleteConfirmDialog from '@/components/admin/DeleteConfirmDialog';
import PostStats from '@/components/admin/PostStats';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getAllBlogPosts, deleteBlogPost, exportBlogPosts } from '@/lib/blog-storage';
import { trackButtonClick, trackDownload } from '@/lib/analytics';
import { getAllDrafts, loadDraft, clearDraft } from '@/lib/auto-save';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import type { BlogPost } from '@/data/blog-posts';
import { toast } from 'sonner';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import MediaManager from '@/components/admin/MediaManager';

/**
 * Admin Dashboard
 * 
 * Main admin panel with blog posts management.
 */
const Dashboard = () => {
  const [posts, setPosts] = useState<Omit<BlogPost, 'content'>[]>([]);
  const [drafts, setDrafts] = useState<Array<{ slug: string | null; title: string; savedAt: string }>>([]);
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
  const { logout } = useAdmin();
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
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

  useEffect(() => {
    loadPosts();
    loadDrafts();
  }, []);

  const loadPosts = () => {
    try {
      const allPosts = getAllBlogPosts(true); // Include drafts in admin
      setPosts(allPosts);
    } catch (error) {
      toast.error('Erro ao carregar posts');
    } finally {
      setLoading(false);
    }
  };

  const loadDrafts = () => {
    try {
      const allDrafts = getAllDrafts();
      setDrafts(allDrafts);
    } catch (error) {
      console.error('Error loading drafts:', error);
    }
  };

  const handleLoadDraft = (slug: string | null) => {
    const draft = loadDraft(slug);
    if (draft) {
      navigate(slug ? `/admin/posts/edit/${slug}` : '/admin/posts/new');
      toast.info('Rascunho carregado');
    }
  };

  const handleDeleteDraft = (slug: string | null) => {
    clearDraft(slug);
    loadDrafts();
    toast.success('Rascunho excluído');
  };

  const handleExport = () => {
    try {
      trackButtonClick('export_posts', '/admin');
      const json = exportBlogPosts();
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
      toast.error('Erro ao exportar posts');
    }
  };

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
      filtered = filtered.filter((post) => (post as any).published !== false);
    } else if (statusFilter === 'drafts') {
      filtered = filtered.filter((post) => (post as any).published === false);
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

  const handleDeleteClick = (slug: string, title: string) => {
    setDeleteDialog({
      open: true,
      slug,
      title,
    });
  };

  const handleDeleteConfirm = () => {
    if (!deleteDialog.slug) return;

    try {
      deleteBlogPost(deleteDialog.slug);
      toast.success('Post excluído com sucesso', {
        description: 'A ação não pode ser desfeita',
      });
      loadPosts();
      setDeleteDialog({ open: false, slug: null, title: '' });
    } catch (error) {
      toast.error('Erro ao excluir post', {
        description: 'Tente novamente ou recarregue a página',
      });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        {/* Header */}
        <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl text-gold-gradient">Painel Administrativo</h1>
                <p className="text-sm text-muted-foreground">Gerenciamento de conteúdo</p>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to="/blog"
                  target="_blank"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Ver Blog
                </Link>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl text-gold-gradient mb-2">Posts do Blog</h2>
              <p className="text-muted-foreground">Gerencie seus artigos e publicações</p>
            </div>
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" onClick={() => setShowMediaManager(true)}>
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Mídia
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Gerenciar imagens e mídia</p>
                </TooltipContent>
              </Tooltip>
              {posts.length > 0 && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" onClick={handleExport}>
                      <Download className="w-4 h-4 mr-2" />
                      Exportar
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Exportar todos os posts como JSON</p>
                  </TooltipContent>
                </Tooltip>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link to="/admin/posts/new">
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Novo Post
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Criar novo post (Ctrl+N)</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>

          {/* Statistics */}
          {loading ? (
            <div className="grid gap-4 md:grid-cols-3 mb-8">
              <div className="h-24 bg-muted rounded-lg animate-pulse" />
              <div className="h-24 bg-muted rounded-lg animate-pulse" />
              <div className="h-24 bg-muted rounded-lg animate-pulse" />
            </div>
          ) : (
            posts.length > 0 && <PostStats posts={posts} />
          )}

          {/* Search and Filters */}
          {loading ? (
            <div className="space-y-4 mb-8">
              <div className="h-10 bg-muted rounded-lg animate-pulse" />
              <div className="flex gap-2">
                <div className="h-10 w-32 bg-muted rounded-lg animate-pulse" />
                <div className="h-10 w-32 bg-muted rounded-lg animate-pulse" />
              </div>
            </div>
          ) : posts.length > 0 ? (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      ref={searchInputRef}
                      placeholder="Buscar posts... (Ctrl+K)"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                      aria-label="Buscar posts"
                    />
                  </div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todas as categorias" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas as categorias</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos os status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os status</SelectItem>
                      <SelectItem value="published">Publicados</SelectItem>
                      <SelectItem value="drafts">Rascunhos</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Select value={sortBy} onValueChange={(v) => setSortBy(v as 'date' | 'title' | 'category')}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date">Data</SelectItem>
                        <SelectItem value="title">Título</SelectItem>
                        <SelectItem value="category">Categoria</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                      className="px-3"
                    >
                      {sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                {searchQuery || categoryFilter !== 'all' || statusFilter !== 'all' ? (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Filter className="w-4 h-4" />
                    <span>
                      {filteredPosts.length} {filteredPosts.length === 1 ? 'post encontrado' : 'posts encontrados'}
                    </span>
                    {(searchQuery || categoryFilter !== 'all' || statusFilter !== 'all') && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSearchQuery('');
                          setCategoryFilter('all');
                          setStatusFilter('all');
                        }}
                        className="ml-auto"
                      >
                        Limpar filtros
                      </Button>
                    )}
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ) : null}

          {/* Drafts Section */}
          {drafts.length > 0 && (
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
                            onClick={() => handleLoadDraft(draft.slug)}
                          >
                            Continuar
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteDraft(draft.slug)}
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
          )}

          {loading ? (
            <div className="grid gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-secondary rounded w-3/4 mb-2" />
                    <div className="h-3 bg-secondary rounded w-full mb-2" />
                    <div className="h-3 bg-secondary rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-serif text-xl mb-2">
                  {searchQuery || categoryFilter !== 'all' || statusFilter !== 'all'
                    ? 'Nenhum post encontrado'
                    : 'Nenhum post encontrado'}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery || categoryFilter !== 'all' || statusFilter !== 'all'
                    ? 'Tente ajustar os filtros de busca'
                    : 'Comece criando seu primeiro post do blog'}
                </p>
                {!(searchQuery || categoryFilter !== 'all' || statusFilter !== 'all') && (
                  <Link to="/admin/posts/new">
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Criar Primeiro Post
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="hover:border-primary/30 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="mb-2">{post.title}</CardTitle>
                          <CardDescription className="line-clamp-2">
                            {post.excerpt}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(post.date).toLocaleDateString('pt-BR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                          </div>
                          <span className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20">
                            {post.category}
                          </span>
                          {(post as any).published === false && (
                            <span className="px-2 py-1 rounded-full text-xs bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 flex items-center gap-1">
                              <EyeOff className="w-3 h-3" />
                              Rascunho
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Link to={`/admin/posts/edit/${post.slug}`}>
                                <Button variant="outline" size="sm">
                                  <Edit className="w-4 h-4 mr-2" />
                                  Editar
                                </Button>
                              </Link>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Editar post</p>
                            </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteClick(post.slug, post.title)}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Excluir
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Excluir post permanentemente</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </main>

        {/* Delete Confirmation Dialog */}
        <DeleteConfirmDialog
          open={deleteDialog.open}
          onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}
          onConfirm={handleDeleteConfirm}
          title={deleteDialog.title}
        />
      </div>

      {/* Media Manager Dialog */}
      {showMediaManager && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <MediaManager
            onClose={() => setShowMediaManager(false)}
          />
        </div>
      )}
    </ProtectedRoute>
  );
};

export default Dashboard;
