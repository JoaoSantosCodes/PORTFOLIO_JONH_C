import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Mail, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminNav from '@/components/admin/AdminNav';
import { getAllContactMessages, markContactMessageAsRead, type ContactMessage } from '@/lib/supabase/contact';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function ContactMessagesPage() {
  const queryClient = useQueryClient();
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['adminContactMessages'],
    queryFn: getAllContactMessages,
    staleTime: 60 * 1000,
  });

  const markReadMutation = useMutation({
    mutationFn: markContactMessageAsRead,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['adminContactMessages'] });
      toast.success('Marcada como lida.');
    },
    onError: () => toast.error('Erro ao marcar como lida.'),
  });

  const unread = messages.filter((m) => !m.read);
  const read = messages.filter((m) => m.read);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl text-gold-gradient">Mensagens de contato</h1>
                <p className="text-sm text-muted-foreground">
                  Mensagens enviadas pelo formulário em /contact
                </p>
              </div>
              <Button variant="outline" onClick={() => window.open('/contact', '_blank')}>
                Ver página de contato
              </Button>
            </div>
            <AdminNav />
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
            </div>
          ) : messages.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Nenhuma mensagem ainda.</p>
                <p className="text-sm mt-1">As mensagens aparecem aqui quando alguém envia pelo formulário de contato.</p>
                <p className="text-xs mt-2">Confira se a tabela <code className="bg-muted px-1 rounded">contact_messages</code> existe no Supabase e se o formulário está enviando para ela.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {unread.length > 0 && (
                <section>
                  <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    Não lidas
                    <Badge variant="secondary">{unread.length}</Badge>
                  </h2>
                  <div className="space-y-3">
                    {unread.map((m) => (
                      <MessageCard
                        key={m.id}
                        message={m}
                        onMarkRead={() => m.id && markReadMutation.mutate(m.id)}
                        marking={markReadMutation.isPending}
                      />
                    ))}
                  </div>
                </section>
              )}
              {read.length > 0 && (
                <section>
                  <h2 className="text-lg font-semibold mb-2 text-muted-foreground">Lidas</h2>
                  <div className="space-y-3">
                    {read.map((m) => (
                      <MessageCard key={m.id} message={m} onMarkRead={undefined} marking={false} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

function MessageCard({
  message,
  onMarkRead,
  marking,
}: {
  message: ContactMessage;
  onMarkRead?: () => void;
  marking: boolean;
}) {
  const created = message.created_at
    ? format(new Date(message.created_at), "d MMM yyyy 'às' HH:mm", { locale: ptBR })
    : '';

  return (
    <Card className={message.read ? 'opacity-80' : ''}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-base">{message.name}</CardTitle>
            <CardDescription>
              <a href={`mailto:${message.email}`} className="hover:underline">
                {message.email}
              </a>
              {message.subject && ` · ${message.subject}`}
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-muted-foreground">{created}</span>
            {!message.read && onMarkRead && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onMarkRead}
                disabled={marking}
                aria-label="Marcar como lida"
              >
                {marking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm whitespace-pre-wrap">{message.message}</p>
      </CardContent>
    </Card>
  );
}
