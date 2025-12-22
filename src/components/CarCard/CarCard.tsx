import { Car } from "@/src/types/car.types";
import { COLORS } from "@/src/constants/styles-constants";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CarCardProps {
  car: Car;
  onPress: (car: Car) => void;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onPress }) => {
  const [imageLoading, setImageLoading] = useState(true);

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(car.price);

  return (
    <TouchableOpacity
      className="bg-white rounded-xl mx-4 my-2 overflow-hidden shadow-md"
      onPress={() => onPress(car)}
      activeOpacity={0.7}
    >
      <View className="relative w-full h-[200px]">
        <Image
          source={{ uri: car.image }}
          className="w-full h-[200px] bg-gray-100"
          resizeMode="cover"
          onLoadStart={() => setImageLoading(true)}
          onLoad={() => setImageLoading(false)}
        />
        {imageLoading && (
          <View className="absolute inset-0 justify-center items-center bg-gray-100">
            <ActivityIndicator size="small" color={COLORS.gray400} />
          </View>
        )}
      </View>
      <View className="p-4">
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-sm text-gray-500 font-semibold uppercase tracking-wider">
            {car.brand}
          </Text>
          <Text className="text-xl font-bold text-primary">
            {formattedPrice}
          </Text>
        </View>
        <Text className="text-lg font-semibold text-gray-800 mb-3">
          {car.name}
        </Text>
        <View className="flex-row gap-2">
          <View className="bg-gray-100 px-3 rounded-sm">
            <Text className="text-xs text-gray-600 font-medium">
              {car.year}
            </Text>
          </View>
          <View className="bg-gray-100 px-3 rounded-sm">
            <Text className="text-xs text-gray-600 font-medium">
              {car.fuelType}
            </Text>
          </View>
          <View className="bg-gray-100 px-3 rounded-sm">
            <Text className="text-xs text-gray-600 font-medium">
              {car.transmission}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
