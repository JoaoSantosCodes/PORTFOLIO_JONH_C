import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Loader2, User, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCommentsForPost, submitComment, type PostComment } from '@/lib/supabase/comments';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PostCommentsProps {
  postSlug: string;
}

/**
 * Comments section for a blog post.
 * Requires table post_comments (see docs/sql/create-post-comments-table.sql).
 */
export default function PostComments({ postSlug }: PostCommentsProps) {
  const [comments, setComments] = useState<PostComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');

  const loadComments = useCallback(async () => {
    if (!postSlug) return;
    setLoading(true);
    const list = await getCommentsForPost(postSlug);
    setComments(list);
    setLoading(false);
  }, [postSlug]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const txt = content.trim();
    if (!n || !em || !txt) {
      toast.error('Preencha nome, e-mail e comentário.');
      return;
    }
    if (!emailRegex.test(em)) {
      toast.error('E-mail inválido.');
      return;
    }
    if (txt.length < 3) {
      toast.error('Comentário deve ter pelo menos 3 caracteres.');
      return;
    }
    setSubmitting(true);
    const result = await submitComment({
      post_slug: postSlug,
      author_name: n,
      author_email: em,
      content: txt,
    });
    setSubmitting(false);
    if (result.success) {
      setName('');
      setEmail('');
      setContent('');
      toast.success('Comentário enviado.');
      loadComments();
    } else {
      toast.error(result.error ?? 'Erro ao enviar. Tente de novo.');
    }
  };

  return (
    <Card className="mt-10 border-border bg-card/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <MessageSquare className="h-5 w-5" aria-hidden />
          Comentários {comments.length > 0 && `(${comments.length})`}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3" aria-label="Enviar comentário">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="comment-name">Nome</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
                <Input
                  id="comment-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  disabled={submitting}
                  className="pl-9"
                  autoComplete="name"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment-email">E-mail</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
                <Input
                  id="comment-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  disabled={submitting}
                  className="pl-9"
                  autoComplete="email"
                />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="comment-content">Comentário</Label>
            <Textarea
              id="comment-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Escreva seu comentário..."
              disabled={submitting}
              rows={3}
              className="resize-none"
            />
          </div>
          <Button type="submit" disabled={submitting}>
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden />
                Enviar
              </>
            )}
          </Button>
        </form>

        {/* List */}
        <div className="border-t border-border pt-4">
          {loading ? (
            <p className="text-sm text-muted-foreground">Carregando comentários...</p>
          ) : comments.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhum comentário ainda. Seja o primeiro!</p>
          ) : (
            <ul className="space-y-4" aria-label="Lista de comentários">
              {comments.map((c) => (
                <motion.li
                  key={c.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-border bg-muted/30 p-3 text-sm"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <span className="font-medium text-foreground">{c.author_name}</span>
                    <time
                      className="text-xs text-muted-foreground"
                      dateTime={c.created_at}
                    >
                      {format(new Date(c.created_at), "d 'de' MMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                    </time>
                  </div>
                  <p className="text-muted-foreground whitespace-pre-wrap break-words">{c.content}</p>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
