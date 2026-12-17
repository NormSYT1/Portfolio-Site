import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => localStorage.clear());

test('renders portfolio title', () => {
  render(<App />);
  expect(screen.getByText(/Kişisel Portfolyo/i)).toBeInTheDocument();
});

test('switches language to English', () => {
  render(<App />);
  userEvent.click(screen.getByRole('button', { name: 'EN' }));
  expect(screen.getByText('Contact', { selector: 'h2' })).toBeInTheDocument();
  expect(screen.getByText('Game & Software Developer')).toBeInTheDocument();
});

test('shows Steam project by default', () => {
  render(<App />);
  expect(screen.getByText('The Ice Is Watching')).toBeInTheDocument();
  expect(screen.queryByText('Helix Jump')).not.toBeInTheDocument();
});

test.each([
  ['Basic / Itch.io Projeler', 'Helix Jump'],
  ['Genel / Yazılım Projeler', 'Food Site'],
  ['Unity Asset Store', 'Water Surface'],
])('group "%s" lists %s', (label, title) => {
  render(<App />);
  userEvent.click(screen.getByRole('button', { name: new RegExp(label) }));
  expect(screen.getByText(title)).toBeInTheDocument();
  expect(screen.queryByText('The Ice Is Watching')).not.toBeInTheDocument();
});

test('renders contact links', () => {
  render(<App />);
  expect(screen.getByText('github.com/normsyt1')).toHaveAttribute(
    'href',
    'https://github.com/normsyt1'
  );
});
