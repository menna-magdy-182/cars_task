import React from "react";
import { Text, View } from "react-native";

interface CarInfoHeaderProps {
  brand: string;
  name: string;
  price: number;
}

export const CarInfoHeader: React.FC<CarInfoHeaderProps> = ({
  brand,
  name,
  price,
}) => {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <View className="mb-6">
      <Text className="text-base text-primary font-semibold uppercase tracking-wide mb-1">
        {brand}
      </Text>
      <Text className="text-3xl font-bold text-gray-800 mb-2">{name}</Text>
      <Text className="text-4xl font-bold text-primary">{formattedPrice}</Text>
    </View>
  );
};
