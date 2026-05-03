import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DashboardView } from './DashboardView';
import React from 'react';

describe('DashboardView', () => {
  it('renders correctly', () => {
    const setView = vi.fn();
    render(<DashboardView setView={setView} />);
    
    expect(screen.getByText(/Command Center/i)).toBeInTheDocument();
  });

  it('navigates to blockers when clicking the blockers link', () => {
    const setView = vi.fn();
    render(<DashboardView setView={setView} />);
    
    const blockersLink = screen.getByText(/3 blockers/i);
    fireEvent.click(blockersLink);
    
    expect(setView).toHaveBeenCalledWith('blockers');
  });

  it('renders my tasks section', () => {
    const setView = vi.fn();
    render(<DashboardView setView={setView} />);
    
    expect(screen.getByText(/My Tasks/i)).toBeInTheDocument();
  });
});
