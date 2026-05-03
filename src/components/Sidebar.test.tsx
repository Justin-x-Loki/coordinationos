import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Sidebar } from './Sidebar';
import React from 'react';
import { auth } from '../lib/firebase';

// Mock firebase auth
vi.mock('../lib/firebase', () => ({
  auth: {
    currentUser: {
      displayName: 'Test User',
      photoURL: 'https://test.com/photo.jpg'
    }
  }
}));

// Mock firebase auth signOut
vi.mock('firebase/auth', () => ({
  signOut: vi.fn(),
  getAuth: vi.fn()
}));

describe('Sidebar', () => {
  it('renders navigation items', () => {
    const setView = vi.fn();
    render(<Sidebar currentView="dashboard" setView={setView} />);
    
    expect(screen.getByText(/Command Center/i)).toBeInTheDocument();
    expect(screen.getByText(/Board/i)).toBeInTheDocument();
    expect(screen.getByText(/Tasks/i)).toBeInTheDocument();
  });

  it('calls setView when a nav item is clicked', () => {
    const setView = vi.fn();
    render(<Sidebar currentView="dashboard" setView={setView} />);
    
    const boardButton = screen.getByText(/Board/i);
    fireEvent.click(boardButton);
    
    expect(setView).toHaveBeenCalledWith('board');
  });

  it('displays user information', () => {
    render(<Sidebar currentView="dashboard" setView={vi.fn()} />);
    expect(screen.getByText(/Test User/i)).toBeInTheDocument();
  });
});
