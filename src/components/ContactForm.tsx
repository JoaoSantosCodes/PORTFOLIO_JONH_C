import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useFormValidation } from '@/hooks/use-form-validation';
import { submitContactMessage } from '@/lib/supabase/contact';
import { toast } from 'sonner';

/**
 * Contact Form Component
 * 
 * Form for submitting contact messages.
 */
const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    values,
    errors,
    touched,
    isValid,
    setValue,
    setTouched,
    validateAll,
    handleSubmit: formHandleSubmit,
    reset,
  } = useFormValidation({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    rules: {
      name: [
        {
          validate: (value) => value.trim().length >= 2,
          message: 'Nome deve ter pelo menos 2 caracteres',
        },
      ],
      email: [
        {
          validate: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value);
          },
          message: 'Email inválido',
        },
      ],
      message: [
        {
          validate: (value) => value.trim().length >= 10,
          message: 'Mensagem deve ter pelo menos 10 caracteres',
        },
      ],
    },
    onSubmit: async (values) => {
      setIsSubmitting(true);
      setSubmitSuccess(false);

      try {
        const result = await submitContactMessage({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim() || undefined,
          message: values.message.trim(),
        });

        if (result.success) {
          setSubmitSuccess(true);
          toast.success('Mensagem enviada com sucesso!', {
            description: 'Entrarei em contato em breve.',
          });
          reset();
          // Reset success state after 3 seconds
          setTimeout(() => setSubmitSuccess(false), 3000);
        } else {
          toast.error('Erro ao enviar mensagem', {
            description: result.error || 'Tente novamente mais tarde.',
          });
        }
      } catch (error) {
        toast.error('Erro ao enviar mensagem', {
          description: 'Ocorreu um erro inesperado. Tente novamente.',
        });
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateAll()) {
      await formHandleSubmit(e);
    } else {
      toast.error('Por favor, corrija os erros no formulário');
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Mail className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Entre em Contato</CardTitle>
            <CardDescription>
              Preencha o formulário abaixo e entrarei em contato o mais breve possível.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Nome <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              type="text"
              value={values.name}
              onChange={(e) => setValue('name', e.target.value)}
              onBlur={() => setTouched('name', true)}
              placeholder="Seu nome completo"
              required
              aria-invalid={touched.name && !!errors.name}
              aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
              className={touched.name && errors.name ? 'border-destructive' : ''}
            />
            {touched.name && errors.name && (
              <p id="name-error" className="text-sm text-destructive" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={values.email}
              onChange={(e) => setValue('email', e.target.value)}
              onBlur={() => setTouched('email', true)}
              placeholder="seu@email.com"
              required
              aria-invalid={touched.email && !!errors.email}
              aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
              className={touched.email && errors.email ? 'border-destructive' : ''}
            />
            {touched.email && errors.email && (
              <p id="email-error" className="text-sm text-destructive" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Subject Field */}
          <div className="space-y-2">
            <Label htmlFor="subject">Assunto (opcional)</Label>
            <Input
              id="subject"
              type="text"
              value={values.subject}
              onChange={(e) => setValue('subject', e.target.value)}
              placeholder="Assunto da mensagem"
            />
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <Label htmlFor="message">
              Mensagem <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="message"
              value={values.message}
              onChange={(e) => setValue('message', e.target.value)}
              onBlur={() => setTouched('message', true)}
              placeholder="Sua mensagem..."
              rows={6}
              required
              aria-invalid={touched.message && !!errors.message}
              aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
              className={touched.message && errors.message ? 'border-destructive' : ''}
            />
            {touched.message && errors.message && (
              <p id="message-error" className="text-sm text-destructive" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              disabled={isSubmitting || !isValid}
              className="w-full"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : submitSuccess ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Enviado!
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Enviar Mensagem
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
