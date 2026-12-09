import React from 'react';

export default class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to architectural schematic without crashing the UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center rounded-bento border border-carbonBorder bg-carbon p-8 text-center text-cleanroom"
          role="region"
          aria-label={this.props.fallbackTitle || '3D Stage Fallback'}
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-carbonBorder px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-silverMetal">
            WebGL Fallback Mode
          </div>
          <p className="font-display text-lg font-medium text-cleanroom">
            {this.props.fallbackTitle || 'Interactive 3D Silicon Stage'}
          </p>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-silverMetal">
            {this.props.fallbackDescription ||
              'Hardware-accelerated WebGL context is unavailable in this environment. Architectural specifications remain fully accessible.'}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
