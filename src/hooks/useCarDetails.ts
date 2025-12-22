import { useQuery } from "@tanstack/react-query";
import { CarService } from "@/src/services/car-service";
import { Car } from "@/src/types/car.types";

/**
 * Custom hook for fetching car details by ID using React Query
 * @param id - Car ID
 * @returns Object with car data, loading state, error, and refetch function
 */
export const useCarDetails = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery<Car | null, Error>({
    queryKey: ["car", id],
    queryFn: async () => {
      const car = await CarService.fetchCarById(id);
      if (!car) {
        throw new Error("Car not found");
      }
      return car;
    },
    enabled: !!id,
  });

  return {
    car: data ?? null,
    loading: isLoading,
    error: error?.message ?? null,
    refetch,
  };
};
