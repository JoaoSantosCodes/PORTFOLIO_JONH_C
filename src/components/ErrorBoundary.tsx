import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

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
           // Log error to error reporting service
           if (import.meta.env.DEV) {
             console.error('ErrorBoundary caught an error:', error, errorInfo);
           }
           
           // Em produção, enviar para serviço de monitoramento
           if (import.meta.env.PROD) {
             // Uncomment and configure when ready to use error tracking
             // Example with Sentry:
             // import * as Sentry from '@sentry/react';
             // Sentry.captureException(error, {
             //   contexts: {
             //     react: {
             //       componentStack: errorInfo.componentStack,
             //     },
             //   },
             // });
             
             // Example with custom error reporting:
             // fetch('/api/errors', {
             //   method: 'POST',
             //   body: JSON.stringify({
             //     error: error.message,
             //     stack: error.stack,
             //     componentStack: errorInfo.componentStack,
             //   }),
             //   headers: { 'Content-Type': 'application/json' },
             // });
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
        <div className="flex min-h-screen items-center justify-center bg-muted px-6">
          <div className="text-center max-w-md">
            <div className="mb-6 flex justify-center">
              <AlertTriangle className="w-16 h-16 text-destructive" />
            </div>
            <h1 className="mb-4 text-3xl font-bold">Algo deu errado</h1>
            <p className="mb-6 text-muted-foreground">
              Ocorreu um erro inesperado. Por favor, tente recarregar a página.
            </p>
            {import.meta.env.DEV && this.state.error && (
              <details className="mb-6 text-left">
                <summary className="cursor-pointer text-sm text-muted-foreground mb-2">
                  Detalhes do erro (apenas em desenvolvimento)
                </summary>
                <pre className="text-xs bg-secondary p-4 rounded-lg overflow-auto">
                  {this.state.error.toString()}
                  {this.state.error.stack}
                </pre>
              </details>
            )}
            <div className="flex gap-4 justify-center">
              <button
                onClick={this.handleReset}
                className="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Tentar Novamente
              </button>
              <a
                href="/"
                className="px-6 py-3 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                Voltar ao Início
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
