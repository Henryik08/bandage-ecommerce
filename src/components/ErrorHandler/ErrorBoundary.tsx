import { Component, type ErrorInfo, type ReactNode } from "react";
import "../../styles/components/ErrorHandler/ErrorBoundary.css";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Uncaught render error:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary container">
          <p className="error-boundary__icon">⚠️</p>
          <h1>Something went wrong</h1>
          <p className="error-boundary__message">
            An unexpected error occurred. Please try reloading the page.
          </p>
          <button className="error-boundary__btn" onClick={this.handleReload}>
            Back to Homepage
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;