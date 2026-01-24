import { useState, FormEvent, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, User, LogIn, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import { validateUsername, sanitizeUsername } from '@/lib/auth-utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FormError } from '@/components/ui/form-error';

/**
 * Admin Login Page
 * 
 * Login page for admin panel access with real-time validation.
 */
const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const { login } = useAdmin();
  const navigate = useNavigate();

  // Real-time username validation
  const handleUsernameChange = useCallback((value: string) => {
    setUsername(value);
    setUsernameTouched(true);
    setError(''); // Clear general error when user types
    
    if (value.trim().length === 0) {
      setUsernameError('');
      return;
    }

    const validation = validateUsername(value);
    if (!validation.valid) {
      setUsernameError(validation.error || '');
    } else {
      setUsernameError('');
    }
  }, []);

  // Real-time password validation
  const handlePasswordChange = useCallback((value: string) => {
    setPassword(value);
    setPasswordTouched(true);
    setError(''); // Clear general error when user types
    
    if (value.trim().length === 0) {
      setPasswordError('');
      return;
    }

    if (value.length < 6) {
      setPasswordError('Senha deve ter pelo menos 6 caracteres');
    } else {
      setPasswordError('');
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Mark fields as touched
    setUsernameTouched(true);
    setPasswordTouched(true);

    try {
      // Validate username format
      const usernameValidation = validateUsername(username);
      if (!usernameValidation.valid) {
        setUsernameError(usernameValidation.error || 'Usuário inválido');
        setError(usernameValidation.error || 'Usuário inválido');
        setLoading(false);
        return;
      }

      // Validate password
      if (password.length < 6) {
        setPasswordError('Senha deve ter pelo menos 6 caracteres');
        setError('Senha deve ter pelo menos 6 caracteres');
        setLoading(false);
        return;
      }

      // Sanitize username
      const sanitized = sanitizeUsername(username);
      
      // Attempt login
      const success = await login(sanitized, password);
      if (success) {
        navigate('/admin');
      } else {
        setError('Credenciais inválidas. Tente novamente.');
        setPasswordError('Credenciais inválidas');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer login. Tente novamente.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = !usernameError && !passwordError && username.trim().length > 0 && password.length >= 6;

  return (
    <div className="min-h-screen bg-textured flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-serif text-gold-gradient">
              Painel Administrativo
            </CardTitle>
            <CardDescription>
              Faça login para gerenciar o conteúdo do site
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence>
                {error && !usernameError && !passwordError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <Label htmlFor="username">Usuário</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="admin"
                    value={username}
                    onChange={(e) => handleUsernameChange(e.target.value)}
                    onBlur={() => setUsernameTouched(true)}
                    className={`pl-10 ${usernameError ? 'border-destructive' : usernameTouched && !usernameError && username.trim().length > 0 ? 'border-green-500' : ''}`}
                    required
                    autoFocus
                    aria-label="Nome de usuário"
                    aria-describedby={usernameError ? 'username-error' : 'username-description'}
                    aria-invalid={!!usernameError}
                  />
                  {usernameTouched && !usernameError && username.trim().length > 0 && (
                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" aria-hidden="true" />
                  )}
                </div>
                <p id="username-description" className="sr-only">
                  Digite seu nome de usuário (mínimo 3 caracteres, apenas letras minúsculas, números e underscore)
                </p>
                <FormError error={usernameError} />
                {usernameTouched && !usernameError && username.trim().length > 0 && (
                  <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    Usuário válido
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    onBlur={() => setPasswordTouched(true)}
                    className={`pl-10 ${passwordError ? 'border-destructive' : passwordTouched && !passwordError && password.length >= 6 ? 'border-green-500' : ''}`}
                    required
                    aria-label="Senha"
                    aria-describedby={passwordError ? 'password-error' : 'password-description'}
                    aria-invalid={!!passwordError}
                  />
                  {passwordTouched && !passwordError && password.length >= 6 && (
                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" aria-hidden="true" />
                  )}
                </div>
                <p id="password-description" className="sr-only">
                  Digite sua senha (mínimo 6 caracteres)
                </p>
                <FormError error={passwordError} />
                {passwordTouched && !passwordError && password.length >= 6 && (
                  <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    Senha válida
                  </p>
                )}
                {passwordTouched && password.length > 0 && password.length < 6 && (
                  <p className="text-xs text-muted-foreground">
                    {password.length}/6 caracteres mínimos
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading || !isFormValid}
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 mr-2 border-2 border-primary-foreground border-t-transparent rounded-full"
                    />
                    Entrando...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" aria-hidden="true" />
                    Entrar
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground text-center">
                <strong>Credenciais padrão:</strong><br />
                Usuário: <code className="px-1 py-0.5 bg-background rounded">admin</code><br />
                Senha: <code className="px-1 py-0.5 bg-background rounded">admin123</code>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;
