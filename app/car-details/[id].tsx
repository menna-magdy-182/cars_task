import { ErrorView, LoadingSpinner } from "@/src/components";
import {
  CarInfoHeader,
  CheckoutButton,
  ColorsSection,
  DescriptionSection,
  FeaturesSection,
  ImageCarousel,
  SpecificationsSection,
} from "@/src/components/CarDetails";
import { useCarDetails } from "@/src/hooks/useCarDetails";
import { CarService } from "@/src/services/car-service";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, View } from "react-native";

const CarDetailsScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { car, loading, error, refetch } = useCarDetails(id);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleCheckout = async () => {
    if (!car) return;

    setCheckoutLoading(true);
    try {
      const result = await CarService.checkout(car.id);
      if (result.success) {
        Alert.alert("Checkout Successful!", result.message, [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]);
      } else {
        Alert.alert("Checkout Failed", result.message);
      }
    } catch {
      Alert.alert("Error", "Failed to process checkout. Please try again.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading car details..." />;
  }

  if (error || !car) {
    return <ErrorView message={error || "Car not found"} onRetry={refetch} />;
  }

  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageCarousel images={car.images} />

        <View className="p-5">
          <CarInfoHeader brand={car.brand} name={car.name} price={car.price} />
          <DescriptionSection description={car.description} />
          <SpecificationsSection
            year={car.year}
            transmission={car.transmission}
            fuelType={car.fuelType}
            mileage={car.mileage}
            engineCapacity={car.engineCapacity}
          />
          <ColorsSection colors={car.colors} />
          <FeaturesSection features={car.features} />
        </View>
      </ScrollView>

      <CheckoutButton onPress={handleCheckout} loading={checkoutLoading} />
    </View>
  );
};

export default CarDetailsScreen;
