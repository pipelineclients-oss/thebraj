import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    let message = 'Something went wrong while loading this view.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error) message = parsed.error;
    } catch {
      if (error.message) message = error.message;
    }
    return { hasError: true, message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary caught:', error, info.componentStack);
  }

  handleReload = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] px-4 py-12 text-stone-900">
          <div className="w-full max-w-md rounded-2xl border border-amber-900/15 bg-white p-8 text-center shadow-sm">
            <ShieldAlert className="mx-auto h-10 w-10 text-[#651C32]" />
            <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900">
              The Braj · Display Interrupted
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {this.state.message}
            </p>
            <button
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#651C32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#521528]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
