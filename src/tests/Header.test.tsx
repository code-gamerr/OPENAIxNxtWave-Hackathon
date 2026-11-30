import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '../contexts/CartContext';
import { ThemeProvider } from '../contexts/ThemeContext';
import { AuthProvider } from '../contexts/AuthContext';
import { Header } from '../components/Header';

describe('Header Component', () => {
  const renderHeader = () => {
    return render(
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <Header />
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    );
  };

  it('renders the logo', () => {
    renderHeader();
    expect(screen.getByText('kirana store')).toBeDefined();
  });

  it('renders navigation links', () => {
    renderHeader();
    expect(screen.getByText('for merchants')).toBeDefined();
    expect(screen.getByText('login')).toBeDefined();
    expect(screen.getByText('signup')).toBeDefined();
  });

  it('renders cart button', () => {
    renderHeader();
    expect(screen.getByText(/Cart/i)).toBeDefined();
  });
});
