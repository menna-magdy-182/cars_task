import React from "react";
import { Text, View } from "react-native";

interface SpecCardProps {
  label: string;
  value: string | number;
}

const SpecCard: React.FC<SpecCardProps> = ({ label, value }) => {
  return (
    <View className="bg-gray-100 p-3 rounded-lg min-w-[45%]">
      <Text className="text-xs text-gray-500 mb-1 font-medium">{label}</Text>
      <Text className="text-base text-gray-800 font-semibold">{value}</Text>
    </View>
  );
};

interface SpecificationsSectionProps {
  year: number;
  transmission: string;
  fuelType: string;
  mileage: string;
  engineCapacity?: string;
}

export const SpecificationsSection: React.FC<SpecificationsSectionProps> = ({
  year,
  transmission,
  fuelType,
  mileage,
  engineCapacity,
}) => {
  return (
    <View className="mb-6">
      <Text className="text-xl font-semibold text-gray-800 mb-3">
        Specifications
      </Text>
      <View className="flex-row flex-wrap gap-3">
        <SpecCard label="Year" value={year} />
        <SpecCard label="Transmission" value={transmission} />
        <SpecCard label="Fuel Type" value={fuelType} />
        <SpecCard label="Mileage" value={mileage} />
        {engineCapacity && <SpecCard label="Engine" value={engineCapacity} />}
      </View>
    </View>
  );
};
