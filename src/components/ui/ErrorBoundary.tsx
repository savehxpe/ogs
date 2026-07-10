import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex items-center justify-center h-full bg-surface-container-lowest p-8">
            <div className="text-center">
              <span className="material-symbols-outlined text-4xl text-error mb-4">error</span>
              <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">
                Component Error
              </h3>
              <p className="font-mono text-sm text-secondary">
                {this.state.error?.message || 'Something went wrong'}
              </p>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
