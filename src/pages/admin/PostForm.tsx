import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { getBlogPostBySlug, saveBlogPost, generateSlug, calculateReadTime, getAllBlogPosts } from '@/lib/blog-storage';
import { validateBlogPost, validateSlug } from '@/lib/validation';
import type { BlogPost } from '@/data/blog-posts';
import { toast } from 'sonner';

/**
 * Post Form Component
 * 
 * Form for creating and editing blog posts.
 */
const PostForm = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const isEditing = !!slug;

  const [formData, setFormData] = useState<Omit<BlogPost, 'id' | 'slug' | 'readTime'>>({
    title: '',
    excerpt: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    category: 'Tecnologia',
  });

  const [autoSlug, setAutoSlug] = useState(true);
  const [customSlug, setCustomSlug] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEditing && slug) {
      const post = getBlogPostBySlug(slug);
      if (post) {
        setFormData({
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          date: post.date,
          category: post.category,
        });
        setCustomSlug(post.slug);
        setAutoSlug(false);
      } else {
        toast.error('Post não encontrado');
        navigate('/admin');
      }
    }
  }, [isEditing, slug, navigate]);

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({ ...prev, title }));
    if (autoSlug) {
      setCustomSlug(generateSlug(title));
    }
  };

  const handleContentChange = (content: string) => {
    setFormData((prev) => ({ ...prev, content }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const finalSlug = autoSlug ? generateSlug(formData.title) : customSlug;

      // Validate slug uniqueness (if editing, allow same slug)
      if (!isEditing || (isEditing && slug !== finalSlug)) {
        const existingPosts = getAllBlogPosts();
        const slugExists = existingPosts.some((p) => p.slug === finalSlug);
        if (slugExists) {
          setErrors({ slug: 'Esta URL já está em uso. Escolha outra.' });
          setLoading(false);
          return;
        }
      }

      // Validate all fields
      const validation = validateBlogPost({
        title: formData.title,
        slug: finalSlug,
        excerpt: formData.excerpt,
        content: formData.content,
        date: formData.date,
        category: formData.category,
      });

      if (!validation.valid) {
        setErrors(validation.errors);
        toast.error('Por favor, corrija os erros no formulário');
        setLoading(false);
        return;
      }

      const readTime = calculateReadTime(formData.content);

      const post: BlogPost = {
        id: isEditing && slug ? getBlogPostBySlug(slug)?.id || Date.now().toString() : Date.now().toString(),
        ...formData,
        slug: finalSlug,
        readTime,
      };

      saveBlogPost(post);
      toast.success(isEditing ? 'Post atualizado com sucesso!' : 'Post criado com sucesso!');
      navigate('/admin');
    } catch (error) {
      toast.error('Erro ao salvar post');
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = () => {
    const finalSlug = autoSlug ? generateSlug(formData.title) : customSlug;
    window.open(`/blog/${finalSlug}`, '_blank');
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        {/* Header */}
        <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => navigate('/admin')}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
                <div>
                  <h1 className="font-serif text-2xl text-gold-gradient">
                    {isEditing ? 'Editar Post' : 'Novo Post'}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Form */}
        <main className="max-w-5xl mx-auto px-6 py-8">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Title */}
              <Card>
                <CardHeader>
                  <CardTitle>Título</CardTitle>
                </CardHeader>
                <CardContent>
                  <Input
                    value={formData.title}
                    onChange={(e) => {
                      handleTitleChange(e.target.value);
                      if (errors.title) setErrors({ ...errors, title: '' });
                    }}
                    placeholder="Digite o título do post..."
                    required
                    className={`text-lg ${errors.title ? 'border-destructive' : ''}`}
                  />
                  {errors.title && (
                    <Alert variant="destructive" className="mt-2">
                      <AlertDescription>{errors.title}</AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              {/* Slug */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>URL (Slug)</CardTitle>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="autoSlug"
                        checked={autoSlug}
                        onChange={(e) => {
                          setAutoSlug(e.target.checked);
                          if (e.target.checked) {
                            setCustomSlug(generateSlug(formData.title));
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoSlug" className="text-sm font-normal cursor-pointer">
                        Gerar automaticamente
                      </Label>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Input
                    value={customSlug}
                    onChange={(e) => {
                      const newSlug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-');
                      setCustomSlug(newSlug);
                      setAutoSlug(false);
                      if (errors.slug) setErrors({ ...errors, slug: '' });
                    }}
                    placeholder="url-do-post"
                    required
                    disabled={autoSlug}
                    className={`font-mono ${errors.slug ? 'border-destructive' : ''}`}
                  />
                  {errors.slug && (
                    <Alert variant="destructive" className="mt-2">
                      <AlertDescription>{errors.slug}</AlertDescription>
                    </Alert>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">
                    URL será: /blog/{customSlug || 'url-do-post'}
                  </p>
                </CardContent>
              </Card>

              {/* Excerpt */}
              <Card>
                <CardHeader>
                  <CardTitle>Resumo</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={formData.excerpt}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, excerpt: e.target.value }));
                      if (errors.excerpt) setErrors({ ...errors, excerpt: '' });
                    }}
                    placeholder="Breve descrição do post (aparece na listagem)..."
                    rows={3}
                    required
                    className={errors.excerpt ? 'border-destructive' : ''}
                  />
                  {errors.excerpt && (
                    <Alert variant="destructive" className="mt-2">
                      <AlertDescription>{errors.excerpt}</AlertDescription>
                    </Alert>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">
                    {formData.excerpt.length}/300 caracteres
                  </p>
                </CardContent>
              </Card>

              {/* Category and Date */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Categoria</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="Criatividade">Criatividade</SelectItem>
                        <SelectItem value="Automação">Automação</SelectItem>
                        <SelectItem value="Desenvolvimento">Desenvolvimento</SelectItem>
                        <SelectItem value="Infraestrutura">Infraestrutura</SelectItem>
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Data</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                      required
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Content */}
              <Card>
                <CardHeader>
                  <CardTitle>Conteúdo</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Use HTML para formatar o conteúdo. Ex: &lt;p&gt;, &lt;h2&gt;, &lt;strong&gt;, etc.
                  </p>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={formData.content}
                    onChange={(e) => {
                      handleContentChange(e.target.value);
                      if (errors.content) setErrors({ ...errors, content: '' });
                    }}
                    placeholder="<p>Conteúdo do post em HTML...</p>"
                    rows={20}
                    required
                    className={`font-mono text-sm ${errors.content ? 'border-destructive' : ''}`}
                  />
                  {errors.content && (
                    <Alert variant="destructive" className="mt-2">
                      <AlertDescription>{errors.content}</AlertDescription>
                    </Alert>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">
                    {formData.content.replace(/<[^>]*>/g, '').length} caracteres (sem HTML)
                  </p>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePreview}
                  disabled={!formData.title || !formData.content}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Visualizar
                </Button>
                <Button type="submit" disabled={loading}>
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Salvando...' : isEditing ? 'Atualizar Post' : 'Criar Post'}
                </Button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default PostForm;
