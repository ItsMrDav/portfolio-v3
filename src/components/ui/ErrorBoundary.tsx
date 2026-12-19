'use client';

import React, { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary component for catching and gracefully handling runtime errors
 * Particularly useful for 3D/WebGL components that may fail on unsupported browsers
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log to console in development
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Call optional error handler
    this.props.onError?.(error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Render fallback UI
      return this.props.fallback || <DefaultErrorFallback />;
    }

    return this.props.children;
  }
}

/**
 * Default fallback when no custom fallback is provided
 */
function DefaultErrorFallback() {
  return (
    <div className="error-fallback">
      <div className="error-fallback__content">
        <span className="error-fallback__icon">⚠️</span>
        <p className="error-fallback__message">Something went wrong</p>
      </div>
    </div>
  );
}

/**
 * Fallback specifically for 3D/Canvas scenes
 * Shows a gradient background with subtle animation
 */
export function Scene3DFallback() {
  return (
    <div className="scene-fallback">
      <div className="scene-fallback__glow" />
      <div className="scene-fallback__content">
        <div className="scene-fallback__icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </div>
        <p className="scene-fallback__text">3D view unavailable</p>
        <p className="scene-fallback__subtext">Your browser may not support WebGL</p>
      </div>
    </div>
  );
}

/**
 * Fallback for the About section 3D scene
 */
export function AboutSceneFallback() {
  return (
    <div className="about-scene-fallback">
      <div className="about-scene-fallback__gradient" />
      <div className="about-scene-fallback__pattern" />
    </div>
  );
}

export default ErrorBoundary;
