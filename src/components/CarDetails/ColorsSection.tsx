import { COLORS } from "@/src/constants/styles-constants";
import React from "react";
import { Text, View } from "react-native";

interface ColorsSectionProps {
  colors: string[];
}

export const ColorsSection: React.FC<ColorsSectionProps> = ({ colors }) => {
  return (
    <View className="mb-6">
      <Text className="text-xl font-semibold text-gray-800 mb-3">
        Available Colors
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {colors.map((color, index) => (
          <View
            key={index}
            className="px-4 py-2 rounded-full border border-primary"
            style={{ backgroundColor: COLORS.primaryLight }}
          >
            <Text className="text-sm text-primary font-medium">{color}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
