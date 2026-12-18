import { render, screen, within, fireEvent } from '@testing-library/react';
import App from './App';

test('shows Bloomberg as the current position', () => {
  render(<App />);
  const experience = document.getElementById('experience');
  expect(within(experience).getByText('Bloomberg LP')).toBeInTheDocument();
  expect(within(experience).getByText(/Market Data Distribution/)).toBeInTheDocument();
});

test('does not list positions before BSH', () => {
  render(<App />);
  expect(screen.queryByText(/Software Factory/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Hiwi/)).not.toBeInTheDocument();
});

test('switches between project categories', () => {
  render(<App />);
  expect(screen.getByText('Vulkan Volume Renderer')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Game Dev' }));
  expect(screen.getByText('FlipcardVR')).toBeInTheDocument();
  expect(screen.queryByText('Vulkan Volume Renderer')).not.toBeInTheDocument();
});
