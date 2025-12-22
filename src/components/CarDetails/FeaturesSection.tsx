import React from "react";
import { Text, View } from "react-native";

interface FeaturesSectionProps {
  features: string[];
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  features,
}) => {
  return (
    <View className="mb-6">
      <Text className="text-xl font-semibold text-gray-800 mb-3">Features</Text>
      <View className="gap-2">
        {features.map((feature, index) => (
          <View key={index} className="flex-row items-center">
            <Text className="text-lg text-success mr-2 font-bold">✓</Text>
            <Text className="text-base text-gray-600">{feature}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
