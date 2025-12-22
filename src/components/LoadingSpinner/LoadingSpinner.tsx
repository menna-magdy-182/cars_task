import { COLORS } from "@/src/constants/styles-constants";
import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = "Loading...",
}) => {
  return (
    <View className="flex-1 justify-center items-center bg-background">
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text className="mt-4 text-base text-gray-500 font-medium">
        {message}
      </Text>
    </View>
  );
};
