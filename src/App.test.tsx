import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders homepage title', () => {
  render(<App />);
  const titleElement = screen.getAllByText(/Villages/i)[0];
  expect(titleElement).toBeInTheDocument();
});
