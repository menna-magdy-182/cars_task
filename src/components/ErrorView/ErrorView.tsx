import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({ message, onRetry }) => {
  return (
    <View className="flex-1 justify-center items-center bg-background p-6">
      <Text className="text-[64px] mb-4">⚠️</Text>
      <Text className="text-base text-gray-500 text-center mb-6">
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity
          className="bg-primary px-6 py-3 rounded-lg"
          onPress={onRetry}
        >
          <Text className="text-white text-base font-semibold">Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
