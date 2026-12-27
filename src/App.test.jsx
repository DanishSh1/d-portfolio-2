import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the navigation and profile photo', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Background' })).toBeInTheDocument();
  expect(screen.getByAltText('Danish Profile')).toHaveAttribute(
    'src',
    expect.stringContaining('media.licdn.com'),
  );
});
