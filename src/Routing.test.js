import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders Products component for /products route', () => {
  render(
    <MemoryRouter initialEntries={['/products']}>
      <App />
    </MemoryRouter>
  );

  const productsHeading = screen.getByRole('heading', {
    name: /Products Dashboard/i,
  });
  expect(productsHeading).toBeInTheDocument();
});
