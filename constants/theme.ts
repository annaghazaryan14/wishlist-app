import { Platform } from "react-native";

const tintColorLight = "#2F6FED";
const tintColorDark = "#5B9BFF";

/** System light/dark color palettes used across the app. */
export const Colors = {
  light: {
    text: "#11181C",
    textSecondary: "#5C6672",
    background: "#F5F6F8",
    card: "#FFFFFF",
    border: "#E3E6EA",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#9AA3AC",
    tabIconSelected: tintColorLight,
    danger: "#E5484D",
    success: "#2E9E5B",
    warning: "#F5A524",
    placeholder: "#C8CDD3",
    overlay: "rgba(0,0,0,0.4)",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    background: "#0F1113",
    card: "#1C1F22",
    border: "#2A2E32",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#6B7278",
    tabIconSelected: tintColorDark,
    danger: "#FF6369",
    success: "#3FC97A",
    warning: "#F7B955",
    placeholder: "#3A3F44",
    overlay: "rgba(0,0,0,0.6)",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    rounded: "normal",
    mono: "monospace",
  },
});
