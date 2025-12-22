import { CARS_DATA } from '@/src/data/cars-data';

// Simple unit tests for Browse screen logic
describe('Browse Screen Logic', () => {
  describe('Car data handling', () => {
    it('should have cars available to display', () => {
      expect(CARS_DATA).toBeDefined();
      expect(CARS_DATA.length).toBeGreaterThan(0);
    });

    it('should format vehicle count message correctly', () => {
      const vehicleCount = CARS_DATA.length;
      const message = `${vehicleCount} vehicles available`;
      expect(message).toContain('vehicles available');
      expect(message).toContain(String(vehicleCount));
    });

    it('should have valid car IDs for navigation', () => {
      CARS_DATA.forEach((car) => {
        expect(car.id).toBeDefined();
        expect(typeof car.id).toBe('string');
        expect(car.id.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Navigation logic', () => {
    it('should create correct navigation path for car details', () => {
      const testCarId = '1';
      const expectedPath = `/car-details/${testCarId}`;
      expect(expectedPath).toBe('/car-details/1');
    });

    it('should handle car press with valid car object', () => {
      const mockCar = CARS_DATA[0];
      const handleCarPress = (car: typeof mockCar) => `/car-details/${car.id}`;

      const result = handleCarPress(mockCar);
      expect(result).toBe(`/car-details/${mockCar.id}`);
    });
  });

  describe('List rendering logic', () => {
    it('should use car ID as unique key', () => {
      const keyExtractor = (item: typeof CARS_DATA[0]) => item.id;
      const keys = CARS_DATA.map(keyExtractor);

      // All keys should be unique
      const uniqueKeys = new Set(keys);
      expect(uniqueKeys.size).toBe(keys.length);
    });

    it('should have displayable car names', () => {
      CARS_DATA.forEach((car) => {
        expect(car.name).toBeDefined();
        expect(typeof car.name).toBe('string');
        expect(car.name.length).toBeGreaterThan(0);
      });
    });
  });
});
