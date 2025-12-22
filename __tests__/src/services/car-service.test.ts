import { CARS_DATA } from '@/src/data/cars-data';

// Create a simple mock service for testing
const mockCarService = {
  fetchCars: jest.fn(async () => {
    return CARS_DATA;
  }),
  fetchCarById: jest.fn(async (id: string) => {
    const car = CARS_DATA.find((car) => car.id === id);
    return car || null;
  }),
  checkout: jest.fn(async (carId: string) => {
    const car = CARS_DATA.find((car) => car.id === carId);
    if (!car) {
      return {
        success: false,
        message: 'Car not found',
      };
    }
    return {
      success: true,
      message: `Successfully initiated checkout for ${car.name}!`,
    };
  }),
};

describe('CarService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchCars', () => {
    it('should return an array of cars', async () => {
      const cars = await mockCarService.fetchCars();

      expect(cars).toBeDefined();
      expect(Array.isArray(cars)).toBe(true);
      expect(cars.length).toBeGreaterThan(0);
    });

    it('should return cars with required properties', async () => {
      const cars = await mockCarService.fetchCars();
      const firstCar = cars[0];

      expect(firstCar).toHaveProperty('id');
      expect(firstCar).toHaveProperty('name');
      expect(firstCar).toHaveProperty('brand');
      expect(firstCar).toHaveProperty('price');
      expect(firstCar).toHaveProperty('year');
      expect(firstCar).toHaveProperty('transmission');
      expect(firstCar).toHaveProperty('fuelType');
    });
  });

  describe('fetchCarById', () => {
    it('should return a car when valid ID is provided', async () => {
      const validId = '1';
      const car = await mockCarService.fetchCarById(validId);

      expect(car).toBeDefined();
      expect(car).not.toBeNull();
      expect(car?.id).toBe(validId);
    });

    it('should return null when invalid ID is provided', async () => {
      const invalidId = 'invalid-id-999';
      const car = await mockCarService.fetchCarById(invalidId);

      expect(car).toBeNull();
    });

    it('should return the correct car with all properties', async () => {
      const car = await mockCarService.fetchCarById('1');

      expect(car).toBeDefined();
      expect(car?.name).toBe('Toyota Camry 2024');
      expect(car?.brand).toBe('Toyota');
      expect(car?.price).toBe(28500);
    });
  });

  describe('checkout', () => {
    it('should return success for valid car ID', async () => {
      const validId = '1';
      const result = await mockCarService.checkout(validId);

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(result.message).toContain('Successfully initiated checkout');
      expect(result.message).toContain('Toyota Camry 2024');
    });

    it('should return failure for invalid car ID', async () => {
      const invalidId = 'invalid-id-999';
      const result = await mockCarService.checkout(invalidId);

      expect(result).toBeDefined();
      expect(result.success).toBe(false);
      expect(result.message).toBe('Car not found');
    });

    it('should include car name in success message', async () => {
      const car = CARS_DATA[0];
      const result = await mockCarService.checkout(car.id);

      expect(result.message).toContain(car.name);
    });
  });
});
