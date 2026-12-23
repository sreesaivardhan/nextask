import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';

const DashboardPage = lazy(() =>
  import('../pages/DashboardPage').then((module) => ({ default: module.DashboardPage }))
);
const LoginPage = lazy(() =>
  import('../pages/LoginPage').then((module) => ({ default: module.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('../pages/RegisterPage').then((module) => ({ default: module.RegisterPage }))
);
const ForgotPasswordPage = lazy(() =>
  import('../pages/ForgotPasswordPage').then((module) => ({ default: module.ForgotPasswordPage }))
);
const ResetPasswordPage = lazy(() =>
  import('../pages/ResetPasswordPage').then((module) => ({ default: module.ResetPasswordPage }))
);
const BoardPage = lazy(() =>
  import('../pages/BoardPage').then((module) => ({ default: module.BoardPage }))
);
const ProfilePage = lazy(() =>
  import('../pages/ProfilePage').then((module) => ({ default: module.ProfilePage }))
);

function RouteLoadingFallback(): React.ReactElement {
  return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
}

class RouteErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Failed to load route:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg border"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function withRouteSuspense(element: ReactNode): React.ReactElement {
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<RouteLoadingFallback />}>
        {element}
      </Suspense>
    </RouteErrorBoundary>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: '/dashboard',
        element: withRouteSuspense(<DashboardPage />),
      },
      {
        path: '/profile',
        element: withRouteSuspense(<ProfilePage />),
      },
      {
        path: 'boards/:boardId',
        element: withRouteSuspense(<BoardPage />),
      },
    ],
  },
  {
    path: '/login',
    element: withRouteSuspense(<LoginPage />),
  },
  {
    path: '/register',
    element: withRouteSuspense(<RegisterPage />),
  },
  {
    path: '/forgot-password',
    element: withRouteSuspense(<ForgotPasswordPage />),
  },
  {
    path: '/reset-password',
    element: withRouteSuspense(<ResetPasswordPage />),
  },
]);
