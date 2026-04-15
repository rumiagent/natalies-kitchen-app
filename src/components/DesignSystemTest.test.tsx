import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DesignSystemTest } from './DesignSystemTest';

describe('DesignSystemTest', () => {
  it('should render with correct theme classes', () => {
    render(<DesignSystemTest />);
    
    const heading = screen.getByText(/Heading 1/i);
    expect(heading).toHaveClass('font-heading', 'text-text');
    
    const bodyText = screen.getByText(/Body text/i);
    expect(bodyText).toHaveClass('font-body', 'text-text');
    
    expect(screen.getByText(/Primary Color/i)).toHaveClass('bg-primary');
    expect(screen.getByText(/Secondary Color/i)).toHaveClass('bg-secondary');
    expect(screen.getByText(/Accent Color/i)).toHaveClass('bg-accent');
    expect(screen.getByText(/Background/i)).toHaveClass('bg-background');
  });
});
