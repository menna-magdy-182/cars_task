import { CARS_DATA } from "@/src/data/cars-data";

/**
 * Simulates API delay
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * API delay constants (in milliseconds)
 */
const FETCH_CARS_DELAY = 1500;
const FETCH_CAR_BY_ID_DELAY = 800;
const CHECKOUT_DELAY = 1000;

/**
 * Mock API service for fetching cars
 */
export class CarService {
  /**
   * Fetches all cars with a simulated delay
   * @returns Promise resolving to array of cars
   */
  static async fetchCars() {
    await delay(FETCH_CARS_DELAY);

    // Simulate potential network errors (5% chance)
    if (Math.random() < 0.05) {
      throw new Error("Failed to fetch cars. Please try again.");
    }

    return CARS_DATA;
  }

  /**
   * Fetches a single car by ID with a simulated delay
   * @param id - Car ID
   * @returns Promise resolving to a car or null
   */
  static async fetchCarById(id: string) {
    await delay(FETCH_CAR_BY_ID_DELAY);

    const car = CARS_DATA.find((car) => car.id === id);
    return car || null;
  }

  /**
   * Simulates a checkout operation
   * @param carId - Car ID
   * @returns Promise resolving to success status
   */
  static async checkout(carId: string) {
    await delay(CHECKOUT_DELAY);

    const car = CARS_DATA.find((car) => car.id === carId);

    if (!car) {
      return {
        success: false,
        message: "Car not found",
      };
    }

    // Simulate successful checkout
    return {
      success: true,
      message: `Successfully initiated checkout for ${car.name}!`,
    };
  }
}
