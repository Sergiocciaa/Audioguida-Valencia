import React, { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FBF9F4] text-[#18181B] p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#E7E2D8] p-6 space-y-4 text-center">
            <h1 className="text-xl font-serif font-semibold">
              Impossibile avviare la guida in questo momento
            </h1>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Si è verificato un errore inatteso durante il caricamento dell&apos;interfaccia.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0369A1] text-white text-sm font-semibold cursor-pointer"
            >
              Ricarica pagina
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
