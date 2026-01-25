import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MessageSquare, Loader2, Check, X, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminNav from '@/components/admin/AdminNav';
import {
  getAllCommentsForAdmin,
  updateCommentApproved,
  deleteComment,
  type PostComment,
} from '@/lib/supabase/comments';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Link } from 'react-router-dom';

export default function CommentsPage() {
  const queryClient = useQueryClient();
  const { data: comments = [], isLoading } = useQuery({
    queryKey: ['adminComments'],
    queryFn: getAllCommentsForAdmin,
    staleTime: 60 * 1000,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, approved }: { id: string; approved: boolean }) =>
      updateCommentApproved(id, approved),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminComments'] });
      toast.success('Comentário atualizado.');
    },
    onError: (e) => toast.error((e as Error).message),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminComments'] });
      toast.success('Comentário excluído.');
    },
    onError: (e) => toast.error((e as Error).message),
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div>
              <h1 className="font-serif text-2xl text-gold-gradient">Comentários dos posts</h1>
              <p className="text-sm text-muted-foreground">
                Aprovar, rejeitar ou excluir comentários
              </p>
            </div>
            <AdminNav />
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
            </div>
          ) : comments.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Nenhum comentário ainda.</p>
                <p className="text-sm mt-1">Os comentários feitos nos posts do blog aparecem aqui.</p>
                <p className="text-xs mt-2">Execute <code className="bg-muted px-1 rounded">docs/sql/create-post-comments-table.sql</code> no Supabase se ainda não criou a tabela.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {comments.map((c) => (
                <CommentCard
                  key={c.id}
                  comment={c}
                  onApprove={() => updateMutation.mutate({ id: c.id, approved: true })}
                  onReject={() => updateMutation.mutate({ id: c.id, approved: false })}
                  onDelete={() => deleteMutation.mutate(c.id)}
                  updating={updateMutation.isPending}
                  deleting={deleteMutation.isPending}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

function CommentCard({
  comment,
  onApprove,
  onReject,
  onDelete,
  updating,
  deleting,
}: {
  comment: PostComment;
  onApprove: () => void;
  onReject: () => void;
  onDelete: () => void;
  updating: boolean;
  deleting: boolean;
}) {
  const createdAt = comment.created_at
    ? format(new Date(comment.created_at), "d MMM yyyy 'às' HH:mm", { locale: ptBR })
    : '';

  return (
    <Card className={comment.approved ? '' : 'border-amber-500/50 bg-amber-500/5'}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <span className="font-medium">{comment.author_name}</span>
            <span className="text-muted-foreground text-sm ml-2">{comment.author_email}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant={comment.approved ? 'default' : 'secondary'}>
              {comment.approved ? 'Aprovado' : 'Pendente'}
            </Badge>
            <Link
              to={`/blog/${comment.post_slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground"
              aria-label={`Ver post ${comment.post_slug}`}
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-2">
          Em <strong>{comment.post_slug}</strong> · {createdAt}
        </p>
        <p className="text-sm whitespace-pre-wrap mb-3">{comment.content}</p>
        <div className="flex flex-wrap gap-2">
          {!comment.approved && (
            <Button
              variant="outline"
              size="sm"
              onClick={onApprove}
              disabled={updating || deleting}
              className="gap-1"
            >
              {updating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              Aprovar
            </Button>
          )}
          {comment.approved && (
            <Button
              variant="outline"
              size="sm"
              onClick={onReject}
              disabled={updating || deleting}
              className="gap-1"
            >
              <X className="h-3.5 w-3.5" />
              Rejeitar
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            disabled={updating || deleting}
            className="gap-1 text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
            Excluir
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
