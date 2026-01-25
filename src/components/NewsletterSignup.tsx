import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { subscribeNewsletter } from '@/lib/supabase/newsletter';
import { toast } from 'sonner';
import { Loader2, Mail } from 'lucide-react';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter signup form for footer (or other placement).
 * Requires table newsletter_subscribers (see docs/sql/create-newsletter-table.sql).
 */
export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      toast.error('Digite seu e-mail.');
      return;
    }
    if (!emailRegex.test(value)) {
      toast.error('E-mail inválido.');
      return;
    }
    setLoading(true);
    const result = await subscribeNewsletter(value);
    setLoading(false);
    if (result.success) {
      setEmail('');
      toast.success('Inscrito com sucesso!', {
        description: 'Você receberá nossas novidades por e-mail.',
      });
    } else {
      if (result.alreadySubscribed) {
        toast.info('Este e-mail já está inscrito.');
      } else {
        toast.error(result.error ?? 'Erro ao inscrever. Tente de novo.');
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-2 max-w-xs mx-auto justify-center items-stretch sm:items-center"
      aria-label="Cadastro para newsletter"
    >
      <div className="relative flex-1 min-w-0">
        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden />
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          disabled={loading}
          className="pl-9 bg-background/80"
          autoComplete="email"
          aria-label="E-mail para newsletter"
        />
      </div>
      <Button type="submit" disabled={loading} size="default" className="shrink-0">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : 'Inscrever'}
      </Button>
    </form>
  );
}
