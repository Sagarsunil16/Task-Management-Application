import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginPage } from '../presentation/pages/LoginPage/LoginPage';
import { renderWithProviders } from '../test-utils';
import AuthRepository from '../infrastructure/repositories/auth/AuthRepository';

// Mock authRepository
vi.mock('../infrastructure/repositories/auth/AuthRepository', () => ({
  default: {
    login: vi.fn(),
  }
}));

describe('LoginPage', () => {
  it('renders login form correctly', () => {
    renderWithProviders(<LoginPage />);
    
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('shows validation errors when submitting empty form', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);
    
    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitBtn);

    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/password is required/i)).toBeInTheDocument();
  });

  it('calls login api on valid submission', async () => {
    vi.mocked(AuthRepository.login).mockResolvedValueOnce({
      user: { _id: '1', name: 'Test', email: 'test@test.com' },
      accessToken: 'token',
      refreshToken: 'refresh',
    });

    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    await user.type(screen.getByLabelText(/email address/i), 'test@test.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitBtn);

    expect(AuthRepository.login).toHaveBeenCalledWith({
      email: 'test@test.com',
      password: 'password123',
    });
  });
});
