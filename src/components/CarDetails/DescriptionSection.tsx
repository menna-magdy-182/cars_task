import React from "react";
import { Text, View } from "react-native";

interface DescriptionSectionProps {
  description: string;
}

export const DescriptionSection: React.FC<DescriptionSectionProps> = ({
  description,
}) => {
  return (
    <View className="mb-6">
      <Text className="text-xl font-semibold text-gray-800 mb-3">
        Description
      </Text>
      <Text className="text-base leading-6 text-gray-600">{description}</Text>
    </View>
  );
};
