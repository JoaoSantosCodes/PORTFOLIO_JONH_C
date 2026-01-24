import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, LogOut, FileText, Calendar, Clock } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import DeleteConfirmDialog from '@/components/admin/DeleteConfirmDialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllBlogPosts, deleteBlogPost } from '@/lib/blog-storage';
import type { BlogPost } from '@/data/blog-posts';
import { toast } from 'sonner';

/**
 * Admin Dashboard
 * 
 * Main admin panel with blog posts management.
 */
const Dashboard = () => {
  const [posts, setPosts] = useState<Omit<BlogPost, 'content'>[]>([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    try {
      const allPosts = getAllBlogPosts();
      setPosts(allPosts);
    } catch (error) {
      toast.error('Erro ao carregar posts');
    } finally {
      setLoading(false);
    }
  };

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
      toast.success('Post excluído com sucesso');
      loadPosts();
      setDeleteDialog({ open: false, slug: null, title: '' });
    } catch (error) {
      toast.error('Erro ao excluir post');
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
            <Link to="/admin/posts/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Novo Post
              </Button>
            </Link>
          </div>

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
          ) : posts.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-serif text-xl mb-2">Nenhum post encontrado</h3>
                <p className="text-muted-foreground mb-6">
                  Comece criando seu primeiro post do blog
                </p>
                <Link to="/admin/posts/new">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Primeiro Post
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {posts.map((post, index) => (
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
                        </div>
                        <div className="flex items-center gap-2">
                          <Link to={`/admin/posts/edit/${post.slug}`}>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4 mr-2" />
                              Editar
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteClick(post.slug, post.title)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Excluir
                          </Button>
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
    </ProtectedRoute>
  );
};

export default Dashboard;
