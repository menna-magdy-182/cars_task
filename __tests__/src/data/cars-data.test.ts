import { CARS_DATA } from '@/src/data/cars-data';

describe('CARS_DATA', () => {
  it('should have cars data', () => {
    expect(CARS_DATA).toBeDefined();
    expect(Array.isArray(CARS_DATA)).toBe(true);
    expect(CARS_DATA.length).toBeGreaterThan(0);
  });

  it('should have unique car IDs', () => {
    const ids = CARS_DATA.map(car => car.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  describe('Car Data Structure', () => {
    CARS_DATA.forEach((car) => {
      describe(`Car: ${car.name}`, () => {
        it('should have required string properties', () => {
          expect(typeof car.id).toBe('string');
          expect(typeof car.name).toBe('string');
          expect(typeof car.brand).toBe('string');
          expect(typeof car.image).toBe('string');
          expect(typeof car.description).toBe('string');
          expect(typeof car.mileage).toBe('string');
        });

        it('should have required number properties', () => {
          expect(typeof car.price).toBe('number');
          expect(car.price).toBeGreaterThan(0);
          expect(typeof car.year).toBe('number');
          expect(car.year).toBeGreaterThanOrEqual(2000);
        });

        it('should have valid transmission type', () => {
          const validTransmissions = ['Automatic', 'Manual'];
          expect(validTransmissions).toContain(car.transmission);
        });

        it('should have valid fuel type', () => {
          const validFuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
          expect(validFuelTypes).toContain(car.fuelType);
        });

        it('should have non-empty arrays', () => {
          expect(Array.isArray(car.images)).toBe(true);
          expect(car.images.length).toBeGreaterThan(0);
          expect(Array.isArray(car.colors)).toBe(true);
          expect(car.colors.length).toBeGreaterThan(0);
          expect(Array.isArray(car.features)).toBe(true);
          expect(car.features.length).toBeGreaterThan(0);
        });

        it('should have valid image URLs', () => {
          car.images.forEach((image) => {
            expect(typeof image).toBe('string');
            expect(image.length).toBeGreaterThan(0);
          });
        });
      });
    });
  });

  describe('Data Quality', () => {
    it('should have reasonable price range', () => {
      CARS_DATA.forEach((car) => {
        expect(car.price).toBeGreaterThan(10000);
        expect(car.price).toBeLessThan(200000);
      });
    });

    it('should have at least 3 images per car', () => {
      CARS_DATA.forEach((car) => {
        expect(car.images.length).toBeGreaterThanOrEqual(3);
      });
    });

    it('should have at least 2 colors per car', () => {
      CARS_DATA.forEach((car) => {
        expect(car.colors.length).toBeGreaterThanOrEqual(2);
      });
    });

    it('should have at least 3 features per car', () => {
      CARS_DATA.forEach((car) => {
        expect(car.features.length).toBeGreaterThanOrEqual(3);
      });
    });
  });
});
