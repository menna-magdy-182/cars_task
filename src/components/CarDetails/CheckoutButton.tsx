import { COLORS, SHADOW } from "@/src/constants/styles-constants";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CheckoutButtonProps {
  onPress: () => void;
  loading: boolean;
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  onPress,
  loading,
}) => {
  return (
    <View className="p-5 bg-white border-t border-gray-200">
      <TouchableOpacity
        className={`py-4 rounded-xl items-center shadow-lg ${
          loading ? "bg-gray-400" : "bg-primary"
        }`}
        onPress={onPress}
        disabled={loading}
        style={!loading && styles.checkoutButton}
      >
        <Text className="text-white text-lg font-bold">
          {loading ? "Processing..." : "Proceed to Checkout"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  checkoutButton: {
    ...SHADOW.lg,
    shadowColor: COLORS.primary,
  },
});
