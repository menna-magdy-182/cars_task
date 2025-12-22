import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { useRouter } from 'expo-router';
import CarsScreen from '@/app/browse/index';
import { useCars } from '@/src/hooks/useCars';

// Mock the custom hooks
jest.mock('@/src/hooks/useCars');
jest.mock('expo-router');

const mockCarsData = [
  {
    id: '1',
    name: 'Toyota Camry 2024',
    brand: 'Toyota',
    price: 28500,
    year: 2024,
    image: 'https://example.com/image1.jpg',
    images: ['https://example.com/image1.jpg'],
    colors: ['White', 'Black'],
    description: 'Test car',
    features: ['Feature 1'],
    transmission: 'Automatic' as const,
    fuelType: 'Hybrid' as const,
    mileage: '52 MPG',
    engineCapacity: '2.5L',
  },
  {
    id: '2',
    name: 'Honda Accord 2024',
    brand: 'Honda',
    price: 27800,
    year: 2024,
    image: 'https://example.com/image2.jpg',
    images: ['https://example.com/image2.jpg'],
    colors: ['Red', 'Blue'],
    description: 'Test car 2',
    features: ['Feature 2'],
    transmission: 'Manual' as const,
    fuelType: 'Petrol' as const,
    mileage: '45 MPG',
    engineCapacity: '2.0L',
  },
];

describe('CarsScreen Component Tests', () => {
  const mockPush = jest.fn();
  const mockRefetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
  });

  it('should render loading state', () => {
    (useCars as jest.Mock).mockReturnValue({
      cars: [],
      loading: true,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarsScreen />);

    expect(screen.getByText('Loading cars...')).toBeTruthy();
  });

  it('should render error state with retry button', () => {
    (useCars as jest.Mock).mockReturnValue({
      cars: [],
      loading: false,
      error: 'Failed to fetch cars',
      refetch: mockRefetch,
    });

    render(<CarsScreen />);

    expect(screen.getByText('Failed to fetch cars')).toBeTruthy();
  });

  it('should render Browse Cars header', () => {
    (useCars as jest.Mock).mockReturnValue({
      cars: mockCarsData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarsScreen />);

    expect(screen.getByText('Browse Cars')).toBeTruthy();
  });

  it('should display correct vehicle count', () => {
    (useCars as jest.Mock).mockReturnValue({
      cars: mockCarsData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarsScreen />);

    expect(screen.getByText('2 vehicles available')).toBeTruthy();
  });

  it('should render car list when data is loaded', () => {
    (useCars as jest.Mock).mockReturnValue({
      cars: mockCarsData,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<CarsScreen />);

    // Car cards should be rendered
    expect(screen.getByText('Toyota Camry 2024')).toBeTruthy();
    expect(screen.getByText('Honda Accord 2024')).toBeTruthy();
  });
});
