import { render, screen, fireEvent } from '@testing-library/react';
import Sum from './sum.jsx';
import '@testing-library/jest-dom';

describe('SumCalculator Component', () => {
  test('renders inputs and button', () => {
    render(<Sum />);
    expect(screen.getByPlaceholderText(/first number/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/second number/i)).toBeInTheDocument();
    expect(screen.getByText(/calculate/i)).toBeInTheDocument();
  });

  test('calculates sum correctly', () => {
    render(<Sum />);
    fireEvent.change(screen.getByPlaceholderText(/first number/i), {
      target: { value: '5' }
    });
    fireEvent.change(screen.getByPlaceholderText(/second number/i), {
      target: { value: '7' }
    });
    fireEvent.click(screen.getByText(/calculate/i));
    expect(screen.getByTestId('result')).toHaveTextContent('Result: 12');
  });

  test('handles invalid input', () => {
    render(<Sum />);
    fireEvent.change(screen.getByPlaceholderText(/first number/i), {
      target: { value: 'abc' }
    });
    fireEvent.change(screen.getByPlaceholderText(/second number/i), {
      target: { value: '5' }
    });
    fireEvent.click(screen.getByText(/calculate/i));
    expect(screen.getByTestId('result')).toHaveTextContent('Result: Invalid input');
  });
});
