import { useQuery } from '@tanstack/react-query';
import { Users, Loader2, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminNav from '@/components/admin/AdminNav';
import { getNewsletterSubscribers } from '@/lib/supabase/newsletter';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function NewsletterPage() {
  const { data: subscribers = [], isLoading } = useQuery({
    queryKey: ['adminNewsletterSubscribers'],
    queryFn: getNewsletterSubscribers,
    staleTime: 2 * 60 * 1000,
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl text-gold-gradient">Inscritos na newsletter</h1>
                <p className="text-sm text-muted-foreground">
                  E-mails cadastrados no formulário do rodapé
                </p>
              </div>
            </div>
            <AdminNav />
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
            </div>
          ) : subscribers.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Nenhum inscrito ainda.</p>
                <p className="text-sm mt-1">Os e-mails aparecem aqui quando alguém se inscreve pelo formulário do rodapé.</p>
                <p className="text-xs mt-2">Execute <code className="bg-muted px-1 rounded">docs/sql/create-newsletter-table.sql</code> no Supabase se ainda não criou a tabela.</p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-0">
                <ul className="divide-y divide-border">
                  {subscribers.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between gap-4 px-6 py-3 hover:bg-muted/30"
                    >
                      <a
                        href={`mailto:${s.email}`}
                        className="flex items-center gap-2 text-sm font-medium hover:underline"
                      >
                        <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                        {s.email}
                      </a>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {s.subscribed_at
                          ? format(new Date(s.subscribed_at), "d MMM yyyy", { locale: ptBR })
                          : '-'}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
