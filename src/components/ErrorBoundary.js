import React, { Component } from 'react';
import InternalError from './InternalError';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    const { errorHandler = (...args) => {} } = this.props
    errorHandler(error, errorInfo);
  }

  render() {
    const { hasError } = this.state;

    const {
      errorComponent: ErrorComponent = InternalError, children,
    } = this.props;

    return hasError ? (<ErrorComponent />) : children;
  }
}

export default ErrorBoundary;
