import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { WorkspaceView } from './WorkspaceView';
import React from 'react';

// Mock the useGoogleAuth hook
vi.mock('../hooks/useGoogleAuth', () => ({
  useGoogleAuth: () => ({
    isConnected: false,
    loading: false,
    login: vi.fn(),
    logout: vi.fn(),
    checkStatus: vi.fn()
  })
}));

// Mock gemini
vi.mock('../lib/gemini', () => ({
  askGemini: vi.fn(() => Promise.resolve('Mocked Insight'))
}));

describe('WorkspaceView', () => {
  it('renders connect button when not connected', () => {
    render(<WorkspaceView setView={vi.fn()} />);
    expect(screen.getByText(/Connect Google Account/i)).toBeInTheDocument();
  });

  it('renders intelligence feed section', () => {
    render(<WorkspaceView setView={vi.fn()} />);
    expect(screen.getByText(/Intelligence Feed/i)).toBeInTheDocument();
  });
});
