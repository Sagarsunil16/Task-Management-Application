import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { ProtectedRoute } from '../presentation/router/ProtectedRoute';
import { renderWithProviders } from '../test-utils';
import { Routes, Route } from 'react-router-dom';

describe('ProtectedRoute', () => {
  it('redirects to login if not authenticated', () => {
    renderWithProviders(
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<div>Protected Content</div>} />
        </Route>
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>,
      {
        preloadedState: {
          auth: { user: null, isAuthenticated: false, loading: false },
        },
      }
    );

    expect(screen.getByText(/login page/i)).toBeInTheDocument();
    expect(screen.queryByText(/protected content/i)).not.toBeInTheDocument();
  });

  it('renders children if authenticated', () => {
    renderWithProviders(
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<div>Protected Content</div>} />
        </Route>
      </Routes>,
      {
        preloadedState: {
          auth: {
            user: { _id: '1', name: 'Test', email: 'test@test.com' },
            isAuthenticated: true,
            loading: false,
          },
        },
      }
    );

    expect(screen.getByText(/protected content/i)).toBeInTheDocument();
  });
});
