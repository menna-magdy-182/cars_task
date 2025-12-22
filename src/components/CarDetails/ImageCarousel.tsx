import { COLORS, DETAIL_IMAGE_HEIGHT } from "@/src/constants/styles-constants";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

interface ImageCarouselProps {
  images: string[];
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageLoadingStates, setImageLoadingStates] = useState<
    Record<number, boolean>
  >({});

  return (
    <View className="relative">
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(event) => {
          const slideSize = event.nativeEvent.layoutMeasurement.width;
          const index = Math.round(
            event.nativeEvent.contentOffset.x / slideSize
          );
          setActiveImageIndex(index);
        }}
        scrollEventThrottle={16}
      >
        {images.map((image, index) => (
          <View key={index} className="relative" style={styles.imageContainer}>
            <Image
              source={{ uri: image }}
              className="bg-gray-100"
              style={styles.image}
              resizeMode="cover"
              onLoadStart={() =>
                setImageLoadingStates((prev) => ({
                  ...prev,
                  [index]: true,
                }))
              }
              onLoad={() =>
                setImageLoadingStates((prev) => ({
                  ...prev,
                  [index]: false,
                }))
              }
            />
            {imageLoadingStates[index] && (
              <View className="absolute inset-0 justify-center items-center bg-gray-100">
                <ActivityIndicator size="large" color={COLORS.gray400} />
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Image Indicators */}
      <View className="absolute bottom-4 left-0 right-0 flex-row justify-center gap-2">
        {images.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded ${
              activeImageIndex === index ? "w-6 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    width,
    height: DETAIL_IMAGE_HEIGHT,
  },
  image: {
    width,
    height: DETAIL_IMAGE_HEIGHT,
  },
});
