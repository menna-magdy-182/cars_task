import { CarCard, ErrorView, LoadingSpinner } from "@/src/components";
import { useCars } from "@/src/hooks/useCars";
import { Car } from "@/src/types/car.types";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";

const CarsScreen = () => {
  const { cars, loading, error, refetch } = useCars();
  const router = useRouter();

  const handleCarPress = (car: Car) => router.push(`/car-details/${car.id}`);

  const renderListHeaderComponent = () => (
    <View className="px-4 pt-4 pb-2">
      <Text className="text-4xl font-bold text-gray-800 mb-1">Browse Cars</Text>
      <Text className="text-base text-gray-500">
        {cars.length} vehicles available
      </Text>
    </View>
  );

  const renderItem = ({ item }: { item: Car }) => (
    <CarCard car={item} onPress={handleCarPress} />
  );

  if (loading) {
    return <LoadingSpinner message="Loading cars..." />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={refetch} />;
  }

  return (
    <View className="flex-1 bg-background pb-8">
      <FlatList
        data={cars}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderListHeaderComponent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default CarsScreen;
