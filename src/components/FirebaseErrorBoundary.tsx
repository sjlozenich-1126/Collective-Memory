import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class FirebaseErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected archive error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Archive ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#0d0d0c] text-[#ece6da] px-6 py-16">
          <div className="max-w-lg w-full bg-[#151413] border border-[#ece6da]/16 p-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c83e32]">
              Archive Notice
            </p>
            <h1 className="font-display text-3xl uppercase mt-2">
              Unable to load live archive
            </h1>
            <p className="font-serif text-sm text-[#b5aea0] mt-3 leading-relaxed">
              The connection to cloud storage was interrupted. You can reload the page to retry.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-5 py-2.5 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#a93228] transition-colors cursor-pointer"
            >
              Reload Archive
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
