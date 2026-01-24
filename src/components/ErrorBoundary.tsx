import React, { Component, ErrorInfo, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { logError } from '@/lib/error-tracking';

/**
 * Props for ErrorBoundary component
 */
interface Props {
  /** Child components to wrap */
  children: ReactNode;
  /** Custom fallback UI to show on error */
  fallback?: ReactNode;
}

/**
 * ErrorBoundary component state
 */
interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary Component
 * 
 * Catches JavaScript errors anywhere in the child component tree,
 * logs those errors, and displays a fallback UI instead of crashing.
 * 
 * @example
 * ```tsx
 * <ErrorBoundary>
 *   <App />
 * </ErrorBoundary>
 * ```
 * 
 * @example
 * ```tsx
 * <ErrorBoundary fallback={<CustomErrorUI />}>
 *   <App />
 * </ErrorBoundary>
 * ```
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error using centralized error tracking
    logError(error, {
      componentStack: errorInfo.componentStack,
      errorBoundary: true,
      context: 'ErrorBoundary',
    });

    // Log to console in development
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex min-h-screen items-center justify-center bg-textured px-6 py-12"
          role="alert"
          aria-live="assertive"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-center max-w-md w-full"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              className="mb-6 flex justify-center"
            >
              <div className="relative">
                <AlertTriangle className="w-20 h-20 text-destructive" aria-hidden="true" />
                <motion.div
                  className="absolute inset-0 bg-destructive/20 rounded-full blur-xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
            
            <h1 className="mb-4 text-3xl font-serif font-bold text-gold-gradient">
              Algo deu errado
            </h1>
            <p className="mb-8 text-muted-foreground leading-relaxed">
              Ocorreu um erro inesperado. Por favor, tente recarregar a página ou voltar ao início.
            </p>
            
            {import.meta.env.DEV && this.state.error && (
              <motion.details
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 0.3 }}
                className="mb-6 text-left bg-card border border-border rounded-lg overflow-hidden"
              >
                <summary className="cursor-pointer text-sm text-muted-foreground p-4 hover:bg-accent transition-colors">
                  Detalhes do erro (apenas em desenvolvimento)
                </summary>
                <pre className="text-xs bg-secondary p-4 overflow-auto max-h-64 font-mono">
                  {this.state.error.toString()}
                  {'\n\n'}
                  {this.state.error.stack}
                </pre>
              </motion.details>
            )}
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={this.handleReset}
                className="inline-flex items-center gap-2"
                aria-label="Tentar novamente após erro"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Tentar Novamente
              </Button>
              <Button
                variant="outline"
                asChild
                className="inline-flex items-center gap-2"
              >
                <a href="/" aria-label="Voltar para a página inicial">
                  <Home className="w-4 h-4" aria-hidden="true" />
                  Voltar ao Início
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
