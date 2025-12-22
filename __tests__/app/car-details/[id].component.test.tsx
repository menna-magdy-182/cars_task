import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import CarDetailsScreen from '@/app/car-details/[id]';
import { useCarDetails } from '@/src/hooks/useCarDetails';

// Mock dependencies
jest.mock('@/src/hooks/useCarDetails');
jest.mock('expo-router');

const mockCarData = {
  id: '1',
  name: 'Toyota Camry 2024',
  brand: 'Toyota',
  price: 28500,
  year: 2024,
  image: 'https://example.com/image1.jpg',
  images: ['https://example.com/image1.jpg', 'https://example.com/image2.jpg'],
  colors: ['White', 'Black', 'Silver'],
  description: 'The Toyota Camry is a reliable and stylish sedan.',
  features: ['Adaptive Cruise Control', 'Lane Departure Warning', 'Apple CarPlay'],
  transmission: 'Automatic' as const,
  fuelType: 'Hybrid' as const,
  mileage: '52 MPG',
  engineCapacity: '2.5L',
};

describe('CarDetailsScreen Component Tests', () => {
  const mockBack = jest.fn();
  const mockRefetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      back: mockBack,
    });
    (useLocalSearchParams as jest.Mock).mockReturnValue({ id: '1' });
  });

  it('should render loading state', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: null,
      loading: true,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    expect(screen.getByText('Loading car details...')).toBeTruthy();
  });

  it('should render error state when car is not found', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: null,
      loading: false,
      error: 'Car not found',
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    expect(screen.getByText('Car not found')).toBeTruthy();
  });

  it('should render car details when loaded', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: mockCarData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    // Check if car name is displayed
    expect(screen.getByText('Toyota Camry 2024')).toBeTruthy();

    // Check if price is displayed
    expect(screen.getByText('$28,500')).toBeTruthy();

    // Check if description is displayed
    expect(screen.getByText('The Toyota Camry is a reliable and stylish sedan.')).toBeTruthy();
  });

  it('should display specifications', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: mockCarData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    expect(screen.getByText('2024')).toBeTruthy();
    expect(screen.getByText('Automatic')).toBeTruthy();
    expect(screen.getByText('Hybrid')).toBeTruthy();
    expect(screen.getByText('52 MPG')).toBeTruthy();
  });

  it('should display available colors', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: mockCarData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    expect(screen.getByText('White')).toBeTruthy();
    expect(screen.getByText('Black')).toBeTruthy();
    expect(screen.getByText('Silver')).toBeTruthy();
  });

  it('should display features', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: mockCarData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    expect(screen.getByText('Adaptive Cruise Control')).toBeTruthy();
    expect(screen.getByText('Lane Departure Warning')).toBeTruthy();
    expect(screen.getByText('Apple CarPlay')).toBeTruthy();
  });

  it('should render checkout button', () => {
    (useCarDetails as jest.Mock).mockReturnValue({
      car: mockCarData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarDetailsScreen />);

    expect(screen.getByText('Proceed to Checkout')).toBeTruthy();
  });
});
