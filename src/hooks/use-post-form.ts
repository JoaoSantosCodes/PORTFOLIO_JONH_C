import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { getBlogPostBySlug, saveBlogPost, generateSlug, calculateReadTime, getAllBlogPosts } from '@/lib/blog-storage';
import { validateBlogPost } from '@/lib/validation';
import { saveDraft, loadDraft, clearDraft } from '@/lib/auto-save';
import { trackFormSubmission } from '@/lib/analytics';
import { sanitizeHTML } from '@/lib/html-sanitizer';
import { validateImageURL } from '@/lib/url-validation';
import type { BlogPost } from '@/data/blog-posts';

export interface PostFormData {
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
  seoMetaDescription: string;
  seoKeywords: string;
  seoOgImage: string;
  seoTwitterCard: 'summary' | 'summary_large_image';
}

interface UsePostFormOptions {
  onSuccess?: () => void;
}

interface UsePostFormReturn {
  formData: PostFormData;
  setFormData: React.Dispatch<React.SetStateAction<PostFormData>>;
  autoSlug: boolean;
  setAutoSlug: (value: boolean) => void;
  customSlug: string;
  setCustomSlug: (value: string) => void;
  loading: boolean;
  errors: Record<string, string>;
  setErrors: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  published: boolean;
  setPublished: (value: boolean) => void;
  scheduledDate: string;
  setScheduledDate: (value: string) => void;
  isEditing: boolean;
  isSaving: boolean;
  isSaved: boolean;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  handleTitleChange: (title: string) => void;
  handleContentChange: (content: string) => void;
  handleExcerptChange: (excerpt: string) => void;
  validateField: (field: string, value: string) => void;
}

const initialFormData: PostFormData = {
  title: '',
  excerpt: '',
  content: '',
  date: new Date().toISOString().split('T')[0],
  category: 'Tecnologia',
  tags: [],
  seoMetaDescription: '',
  seoKeywords: '',
  seoOgImage: '',
  seoTwitterCard: 'summary_large_image',
};

/**
 * Custom hook for managing post form state and logic
 */
export const usePostForm = (options?: UsePostFormOptions): UsePostFormReturn => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const isEditing = !!slug;

  const [formData, setFormData] = useState<PostFormData>(initialFormData);
  const [autoSlug, setAutoSlug] = useState(true);
  const [customSlug, setCustomSlug] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [published, setPublished] = useState(true);
  const [scheduledDate, setScheduledDate] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Load post data when editing
  useEffect(() => {
    if (isEditing && slug) {
      setLoading(true);
      getBlogPostBySlug(slug).then((post) => {
        if (post) {
          setFormData({
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            date: post.date,
            category: post.category,
            tags: post.tags || [],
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
        setLoading(false);
      });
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
          tags: draft.tags || [],
          seoMetaDescription: draft.seoMetaDescription || '',
          seoKeywords: draft.seoKeywords || '',
          seoOgImage: draft.seoOgImage || '',
          seoTwitterCard: draft.seoTwitterCard || 'summary_large_image',
        });
        setCustomSlug(draft.slug || '');
        setAutoSlug(!draft.slug);
        setPublished(draft.published !== false);
        setScheduledDate(draft.scheduledDate || '');
      }
    }
  }, [isEditing, slug, navigate]);

  // Auto-save draft
  useEffect(() => {
    if (!formData.title && !formData.content) return;

    const autoSaveInterval = setInterval(() => {
      setIsSaving(true);
      const draft = {
        ...formData,
        slug: autoSlug ? generateSlug(formData.title) : customSlug,
        published,
        scheduledDate,
      };
      saveDraft(isEditing ? slug || null : null, draft);
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [formData, customSlug, autoSlug, isEditing, slug, published, scheduledDate]);

  // Real-time validation
  const validateField = useCallback((field: string, value: string) => {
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
  }, [formData, autoSlug, customSlug]);

  const handleTitleChange = useCallback((title: string) => {
    setFormData((prev) => ({ ...prev, title }));
    if (autoSlug) {
      const newSlug = generateSlug(title);
      setCustomSlug(newSlug);
      if (title.trim().length >= 3) {
        validateField('slug', newSlug);
      }
    }
    if (title.trim().length > 0) {
      validateField('title', title);
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.title;
        return newErrors;
      });
    }
  }, [autoSlug, validateField]);

  const handleContentChange = useCallback((content: string) => {
    setFormData((prev) => ({ ...prev, content }));
    if (content.trim().length > 0) {
      validateField('content', content);
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.content;
        return newErrors;
      });
    }
  }, [validateField]);

  const handleExcerptChange = useCallback((excerpt: string) => {
    setFormData((prev) => ({ ...prev, excerpt }));
    if (excerpt.trim().length > 0) {
      validateField('excerpt', excerpt);
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.excerpt;
        return newErrors;
      });
    }
  }, [validateField]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const finalSlug = autoSlug ? generateSlug(formData.title) : customSlug;

      // Validate slug uniqueness
      if (!isEditing || (isEditing && slug !== finalSlug)) {
        const existingPosts = await getAllBlogPosts();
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
          setErrors((prev) => ({ ...prev, seoOgImage: imageValidation.error || '' }));
          toast.error('Por favor, corrija o erro na URL da imagem');
          setLoading(false);
          return;
        }
      }

      const readTime = calculateReadTime(formData.content);
      const sanitizedContent = sanitizeHTML(formData.content);

      // Get existing post ID if editing
      let postId = Date.now().toString();
      if (isEditing && slug) {
        const existingPost = await getBlogPostBySlug(slug);
        postId = existingPost?.id || postId;
      }

      const post: BlogPost = {
        id: postId,
        ...formData,
        content: sanitizedContent,
        slug: finalSlug,
        readTime,
        published,
        scheduledDate: scheduledDate || undefined,
      };

      await saveBlogPost(post);
      clearDraft(isEditing ? slug || null : null);
      trackFormSubmission(isEditing ? 'edit_post' : 'create_post', true);

      toast.success(isEditing ? 'Post atualizado com sucesso!' : 'Post criado com sucesso!', {
        description: published
          ? 'O post está visível no blog'
          : scheduledDate
            ? `Será publicado em ${new Date(scheduledDate).toLocaleString('pt-BR')}`
            : 'Salvo como rascunho',
      });

      options?.onSuccess?.();
      navigate('/admin');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro ao salvar post';
      toast.error(errorMessage);
      trackFormSubmission(isEditing ? 'edit_post' : 'create_post', false);
    } finally {
      setLoading(false);
    }
  }, [formData, autoSlug, customSlug, isEditing, slug, published, scheduledDate, navigate, options]);

  return {
    formData,
    setFormData,
    autoSlug,
    setAutoSlug,
    customSlug,
    setCustomSlug,
    loading,
    errors,
    setErrors,
    published,
    setPublished,
    scheduledDate,
    setScheduledDate,
    isEditing,
    isSaving,
    isSaved,
    handleSubmit,
    handleTitleChange,
    handleContentChange,
    handleExcerptChange,
    validateField,
  };
};
