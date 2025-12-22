import { useQuery } from "@tanstack/react-query";
import { CarService } from "@/src/services/car-service";
import { Car } from "@/src/types/car.types";

/**
 * Custom hook for fetching and managing cars data using React Query
 * @returns Object with cars data, loading state, error, and refetch function
 */
export const useCars = () => {
  const { data, isLoading, error, refetch } = useQuery<Car[], Error>({
    queryKey: ["cars"],
    queryFn: CarService.fetchCars,
  });

  return {
    cars: data ?? [],
    loading: isLoading,
    error: error?.message ?? null,
    refetch,
  };
};
