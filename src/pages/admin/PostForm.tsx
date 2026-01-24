import { useState, useEffect, FormEvent, lazy, Suspense } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Eye, EyeOff, Code } from 'lucide-react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import PostPreview from '@/components/admin/PostPreview';
import SaveIndicator from '@/components/admin/SaveIndicator';
import EditorStats from '@/components/admin/EditorStats';
import LoadingFallback from '@/components/LoadingFallback';

// Lazy load Rich Text Editor for better performance
const RichTextEditor = lazy(() => import('@/components/admin/RichTextEditor'));
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { saveDraft, loadDraft, clearDraft } from '@/lib/auto-save';
import { trackFormSubmission, trackButtonClick } from '@/lib/analytics';
import { sanitizeHTML } from '@/lib/html-sanitizer';
import MediaManager from '@/components/admin/MediaManager';
import { FormError } from '@/components/ui/form-error';
import { validateImageURL, sanitizeURL } from '@/lib/url-validation';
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
    seoMetaDescription: '',
    seoKeywords: '',
    seoOgImage: '',
    seoTwitterCard: 'summary_large_image',
  });

  const [autoSlug, setAutoSlug] = useState(true);
  const [customSlug, setCustomSlug] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPreview, setShowPreview] = useState(false);
  const [showMediaManager, setShowMediaManager] = useState(false);
  const { insertImage } = useEditor();
  const [editorMode, setEditorMode] = useState<'rich' | 'html'>('rich');
  const [published, setPublished] = useState(true);
  const [scheduledDate, setScheduledDate] = useState<string>('');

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
          seoMetaDescription: post.seoMetaDescription || '',
          seoKeywords: post.seoKeywords || '',
          seoOgImage: post.seoOgImage || '',
          seoTwitterCard: post.seoTwitterCard || 'summary_large_image',
        });
        setCustomSlug(post.slug);
        setAutoSlug(false);
        setPublished(post.published !== false);
        setScheduledDate(post.scheduledDate || '');
      } else {
        toast.error('Post não encontrado');
        navigate('/admin');
      }
    } else {
      // Try to load draft for new post
      const draft = loadDraft(null);
      if (draft) {
        setFormData({
          title: draft.title,
          excerpt: draft.excerpt,
          content: draft.content,
          date: draft.date,
          category: draft.category,
        });
        if (draft.customSlug) {
          setCustomSlug(draft.customSlug);
          setAutoSlug(false);
        }
        toast.info('Rascunho recuperado automaticamente');
      }
    }
  }, [isEditing, slug, navigate]);

  // Auto-save draft every 30 seconds
  useEffect(() => {
    if (!formData.title && !formData.content) return;

    const autoSaveInterval = setInterval(() => {
      setIsSaving(true);
      const finalSlug = autoSlug ? generateSlug(formData.title) : customSlug;
      saveDraft(isEditing ? slug || null : null, {
        ...formData,
        customSlug: autoSlug ? undefined : customSlug,
      });
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }, 30000); // 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [formData, customSlug, autoSlug, isEditing, slug]);

  // Real-time validation
  const validateField = (field: string, value: string) => {
    const validation = validateBlogPost({
      title: field === 'title' ? value : formData.title,
      slug: field === 'slug' ? value : (autoSlug ? generateSlug(formData.title) : customSlug),
      excerpt: field === 'excerpt' ? value : formData.excerpt,
      content: field === 'content' ? value : formData.content,
      date: formData.date,
      category: formData.category,
    });

    if (validation.errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validation.errors[field] }));
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({ ...prev, title }));
    if (autoSlug) {
      const newSlug = generateSlug(title);
      setCustomSlug(newSlug);
      // Validate slug if auto-generated
      if (title.trim().length >= 3) {
        validateField('slug', newSlug);
      }
    }
    // Validate title in real-time (debounced)
    if (title.trim().length > 0) {
      validateField('title', title);
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.title;
        return newErrors;
      });
    }
  };

  const handleContentChange = (content: string) => {
    setFormData((prev) => ({ ...prev, content }));
    // Validate content in real-time (only if user has started typing)
    if (content.trim().length > 0) {
      validateField('content', content);
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.content;
        return newErrors;
      });
    }
  };

  const handleExcerptChange = (excerpt: string) => {
    setFormData((prev) => ({ ...prev, excerpt }));
    // Validate excerpt in real-time
    if (excerpt.trim().length > 0) {
      validateField('excerpt', excerpt);
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.excerpt;
        return newErrors;
      });
    }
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

      // Validate SEO image URL if provided
      if (formData.seoOgImage) {
        const imageValidation = validateImageURL(formData.seoOgImage);
        if (!imageValidation.valid) {
          setErrors({ ...errors, seoOgImage: imageValidation.error });
          toast.error('Por favor, corrija o erro na URL da imagem');
          setLoading(false);
          return;
        }
      }

      const readTime = calculateReadTime(formData.content);

      // Sanitize HTML content before saving
      const sanitizedContent = sanitizeHTML(formData.content);

      const post: BlogPost = {
        id: isEditing && slug ? getBlogPostBySlug(slug)?.id || Date.now().toString() : Date.now().toString(),
        ...formData,
        content: sanitizedContent,
        slug: finalSlug,
        readTime,
      };

      saveBlogPost(post);
      
      // Clear draft after successful save
      clearDraft(isEditing ? slug || null : null);
      
      trackFormSubmission(isEditing ? 'edit_post' : 'create_post', true);
      
      toast.success(isEditing ? 'Post atualizado com sucesso!' : 'Post criado com sucesso!', {
        description: published 
          ? 'O post está visível no blog' 
          : scheduledDate 
            ? `Será publicado em ${new Date(scheduledDate).toLocaleString('pt-BR')}`
            : 'Salvo como rascunho',
      });
      navigate('/admin');
    } catch (error) {
      toast.error('Erro ao salvar post');
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = () => {
    const finalSlug = autoSlug ? generateSlug(formData.title) : customSlug;
    trackButtonClick('preview_post', '/admin/posts');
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
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl text-gold-gradient">
              {isEditing ? 'Editar Post' : 'Criar Novo Post'}
            </h2>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowPreview(!showPreview)}
            >
              {showPreview ? (
                <>
                  <EyeOff className="w-4 h-4 mr-2" />
                  Ocultar Preview
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Mostrar Preview
                </>
              )}
            </Button>
          </div>

          <div className={showPreview ? 'grid lg:grid-cols-2 gap-6' : ''}>
            <form onSubmit={handleSubmit} className={showPreview ? '' : 'max-w-5xl'}>
            <div className="grid gap-6">
              {/* Title */}
              <Card>
                <CardHeader>
                  <CardTitle>Título</CardTitle>
                </CardHeader>
                <CardContent>
                  <Input
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Digite o título do post..."
                    required
                    aria-label="Título do post"
                    aria-describedby={errors.title ? 'title-error' : 'title-description'}
                    aria-invalid={!!errors.title}
                    className={`text-lg ${errors.title ? 'border-destructive' : ''}`}
                  />
                  <p id="title-description" className="sr-only">
                    Título do post que será exibido no blog
                  </p>
                  <FormError error={errors.title} />
                  {formData.title && !errors.title && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {formData.title.length}/100 caracteres
                    </p>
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
                      if (newSlug.trim().length > 0) {
                        validateField('slug', newSlug);
                      } else {
                        setErrors((prev) => {
                          const newErrors = { ...prev };
                          delete newErrors.slug;
                          return newErrors;
                        });
                      }
                    }}
                    placeholder="url-do-post"
                    required
                    disabled={autoSlug}
                    aria-label="URL do post (slug)"
                    aria-describedby={errors.slug ? 'slug-error' : 'slug-description'}
                    aria-invalid={!!errors.slug}
                    className={`font-mono ${errors.slug ? 'border-destructive' : ''}`}
                  />
                  <p id="slug-description" className="sr-only">
                    URL amigável do post, gerada automaticamente a partir do título
                  </p>
                  <FormError error={errors.slug} />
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
                    onChange={(e) => handleExcerptChange(e.target.value)}
                    placeholder="Breve descrição do post (aparece na listagem)..."
                    rows={3}
                    required
                    aria-label="Resumo do post"
                    aria-describedby={errors.excerpt ? 'excerpt-error' : 'excerpt-description'}
                    aria-invalid={!!errors.excerpt}
                    className={errors.excerpt ? 'border-destructive' : ''}
                  />
                  <p id="excerpt-description" className="sr-only">
                    Breve resumo do post que será exibido na listagem do blog
                  </p>
                  <FormError error={errors.excerpt} />
                  {formData.excerpt && !errors.excerpt && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {formData.excerpt.length}/300 caracteres
                    </p>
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
                      <SelectTrigger aria-label="Categoria do post">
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
                    <CardTitle>Data de Publicação</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                      required
                      aria-label="Data de publicação do post"
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Publication Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Configurações de Publicação</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="published"
                      checked={published}
                      onChange={(e) => {
                        setPublished(e.target.checked);
                        if (e.target.checked) {
                          setScheduledDate('');
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="published" className="text-sm font-normal cursor-pointer">
                      Publicar imediatamente
                    </Label>
                  </div>

                  {!published && (
                    <div className="space-y-2">
                      <Label htmlFor="scheduledDate">Agendar publicação (opcional)</Label>
                      <Input
                        id="scheduledDate"
                        type="datetime-local"
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        min={new Date().toISOString().slice(0, 16)}
                        aria-label="Data e hora para agendar publicação"
                        aria-describedby="scheduledDate-description"
                      />
                      <p id="scheduledDate-description" className="sr-only">
                        Data e hora em que o post será publicado automaticamente
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {scheduledDate
                          ? `Será publicado em ${new Date(scheduledDate).toLocaleString('pt-BR')}`
                          : 'Deixe em branco para salvar como rascunho'}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* SEO Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Configurações SEO</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Personalize as meta tags e informações de compartilhamento social
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="seoMetaDescription">
                      Meta Description (opcional)
                      <span className="text-xs text-muted-foreground ml-2">
                        {formData.seoMetaDescription.length}/160 caracteres
                      </span>
                    </Label>
                    <Textarea
                      id="seoMetaDescription"
                      value={formData.seoMetaDescription}
                      onChange={(e) => {
                        const value = e.target.value.slice(0, 160);
                        setFormData((prev) => ({ ...prev, seoMetaDescription: value }));
                      }}
                      placeholder="Descrição otimizada para SEO (usada se não fornecer, será o excerpt)"
                      rows={3}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Se deixado em branco, será usado o excerpt do post
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoKeywords">Keywords (opcional)</Label>
                    <Input
                      id="seoKeywords"
                      value={formData.seoKeywords}
                      onChange={(e) => setFormData((prev) => ({ ...prev, seoKeywords: e.target.value }))}
                      placeholder="palavra-chave1, palavra-chave2, palavra-chave3"
                      aria-label="Palavras-chave para SEO"
                      aria-describedby="seoKeywords-description"
                      className="mt-1"
                    />
                    <p id="seoKeywords-description" className="sr-only">
                      Palavras-chave separadas por vírgula para melhorar o SEO do post
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Separe as palavras-chave por vírgula
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoOgImage">Imagem Open Graph (opcional)</Label>
                    <Input
                      id="seoOgImage"
                      type="url"
                      value={formData.seoOgImage}
                      onChange={(e) => setFormData((prev) => ({ ...prev, seoOgImage: e.target.value }))}
                      placeholder="https://exemplo.com/imagem.jpg"
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      URL da imagem para compartilhamento em redes sociais (1200x630px recomendado)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoTwitterCard">Tipo de Card Twitter</Label>
                    <Select
                      value={formData.seoTwitterCard}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, seoTwitterCard: value as 'summary' | 'summary_large_image' }))}
                    >
                      <SelectTrigger className="mt-1" aria-label="Tipo de card do Twitter">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summary">Summary (pequeno)</SelectItem>
                        <SelectItem value="summary_large_image">Summary Large Image (grande)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* SEO Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Configurações SEO</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Personalize as meta tags e informações de compartilhamento social
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="seoMetaDescription">
                      Meta Description (opcional)
                      <span className="text-xs text-muted-foreground ml-2">
                        {formData.seoMetaDescription?.length || 0}/160 caracteres
                      </span>
                    </Label>
                    <Textarea
                      id="seoMetaDescription"
                      value={formData.seoMetaDescription || ''}
                      onChange={(e) => {
                        const value = e.target.value.slice(0, 160);
                        setFormData((prev) => ({ ...prev, seoMetaDescription: value }));
                      }}
                      placeholder="Descrição otimizada para SEO (se não fornecer, será usado o excerpt)"
                      rows={3}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Se deixado em branco, será usado o excerpt do post
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoKeywords">Keywords (opcional)</Label>
                    <Input
                      id="seoKeywords"
                      value={formData.seoKeywords || ''}
                      onChange={(e) => setFormData((prev) => ({ ...prev, seoKeywords: e.target.value }))}
                      placeholder="palavra-chave1, palavra-chave2, palavra-chave3"
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Separe as palavras-chave por vírgula
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoOgImage">Imagem Open Graph (opcional)</Label>
                    <Input
                      id="seoOgImage"
                      type="url"
                      value={formData.seoOgImage || ''}
                      onChange={(e) => setFormData((prev) => ({ ...prev, seoOgImage: e.target.value }))}
                      placeholder="https://exemplo.com/imagem.jpg"
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      URL da imagem para compartilhamento em redes sociais (1200x630px recomendado)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoTwitterCard">Tipo de Card Twitter</Label>
                    <Select
                      value={formData.seoTwitterCard || 'summary_large_image'}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, seoTwitterCard: value as 'summary' | 'summary_large_image' }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summary">Summary (pequeno)</SelectItem>
                        <SelectItem value="summary_large_image">Summary Large Image (grande)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Content */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Conteúdo</CardTitle>
                    <Tabs value={editorMode} onValueChange={(v) => setEditorMode(v as 'rich' | 'html')}>
                      <TabsList aria-label="Modo de edição do conteúdo">
                        <TabsTrigger value="rich" aria-label="Editor visual">Editor Visual</TabsTrigger>
                        <TabsTrigger value="html" aria-label="Editor HTML">
                          <Code className="w-4 h-4 mr-2" />
                          HTML
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>
                <CardContent>
                  {editorMode === 'rich' ? (
                    <div>
                      <Suspense fallback={<LoadingFallback />}>
                        <RichTextEditor
                          content={formData.content}
                          onChange={handleContentChange}
                          placeholder="Digite o conteúdo do post..."
                          onImageButtonClick={handleImageButtonClick}
                        />
                      </Suspense>
                      <FormError error={errors.content} />
                      <EditorStats content={formData.content} />
                    </div>
                  ) : (
                    <div>
                      <Textarea
                        value={formData.content}
                        onChange={(e) => handleContentChange(e.target.value)}
                        placeholder="<p>Conteúdo do post em HTML...</p>"
                        rows={20}
                        required
                        aria-label="Conteúdo do post em HTML"
                        aria-describedby={errors.content ? 'content-error' : 'content-description'}
                        aria-invalid={!!errors.content}
                        className={`font-mono text-sm ${errors.content ? 'border-destructive' : ''}`}
                      />
                      <p id="content-description" className="sr-only">
                        Conteúdo completo do post em formato HTML
                      </p>
                      <FormError error={errors.content} />
                      <EditorStats content={formData.content} />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handlePreview}
                        disabled={!formData.title || !formData.content}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Visualizar
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Visualizar post em nova aba</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="text-xs text-muted-foreground">
                    <kbd className="px-2 py-1 bg-muted rounded border border-border">Ctrl+B</kbd> Negrito • <kbd className="px-2 py-1 bg-muted rounded border border-border">Ctrl+I</kbd> Itálico • <kbd className="px-2 py-1 bg-muted rounded border border-border">Ctrl+Z</kbd> Desfazer
                  </div>
                </div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button type="submit" disabled={loading}>
                      <Save className="w-4 h-4 mr-2" />
                      {loading ? 'Salvando...' : isEditing ? 'Atualizar Post' : 'Criar Post'}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{loading ? 'Salvando...' : isEditing ? 'Atualizar post existente' : 'Criar novo post'}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </form>

          {/* Live Preview */}
          {showPreview && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="sticky top-24"
            >
              <PostPreview
                post={{
                  title: formData.title,
                  excerpt: formData.excerpt,
                  content: formData.content,
                  date: formData.date,
                  category: formData.category,
                  readTime: calculateReadTime(formData.content),
                }}
              />
            </motion.div>
          )}
          </div>
        </main>

        {/* Save Indicator */}
        <SaveIndicator isSaving={isSaving} isSaved={isSaved} />
      </div>

      {/* Media Manager Dialog */}
      {showMediaManager && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <MediaManager
              onImageSelect={(url) => {
                insertImage(url);
                setShowMediaManager(false);
              }}
              onClose={() => {
                setShowMediaManager(false);
              }}
            />
        </div>
      )}
    </ProtectedRoute>
  );
};

export default PostForm;
