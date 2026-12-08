import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import App from './App';
import { ConfigProvider } from './context/ConfigContext';

test('renders the transport brand and main navigation', () => {
  render(
    <ConfigProvider>
      <App />
    </ConfigProvider>
  );

  expect(screen.getByText('Servicios de Transporte Andina')).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Menú principal' })).toBeInTheDocument();
});
