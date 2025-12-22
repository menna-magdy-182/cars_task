/**
 * Application-wide constants
 */

export const API_CONFIG = {
  DEFAULT_DELAY: 1500,
  QUICK_DELAY: 800,
  SLOW_DELAY: 2000,
  ERROR_RATE: 0.05, // 5% chance of simulated error
};

export const COLORS = {
  // Primary colors
  primary: "#2563eb",
  primaryLight: "#eff6ff",

  // Neutral colors
  white: "#ffffff",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray400: "#9ca3af",
  gray500: "#6b7280",
  gray600: "#4b5563",
  gray800: "#1f2937",

  // Semantic colors
  success: "#10b981",

  // Background
  background: "#f9fafb",
  surface: "#ffffff",

  // Shadow
  shadow: "#000",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FONT_SIZE = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  huge: 32,
};

export const FONT_WEIGHT = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export const BORDER_RADIUS = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  round: 9999,
};

export const SHADOW = {
  sm: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const IMAGE_HEIGHT = 200;
export const DETAIL_IMAGE_HEIGHT = 300;
