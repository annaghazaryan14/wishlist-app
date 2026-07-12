import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { DEFAULT_WISH_ICON } from "@/constants/wish-icons";
import { useThemeColor } from "@/hooks/use-theme-color";

interface ImageThumbnailProps {
  uri?: string;
  /** Emoji shown when there's no image. Falls back to a generic gift box. */
  icon?: string;
  size?: number;
}

/** Item thumbnail. Shows the photo when set, otherwise an emoji icon (custom or default). */
export function ImageThumbnail({ uri, icon, size = 52 }: ImageThumbnailProps) {
  const border = useThemeColor("border");
  const [failed, setFailed] = useState(false);
  const dimension = { width: size, height: size, borderRadius: size * 0.22 };

  if (!uri || failed) {
    return (
      <View
        style={[styles.placeholder, dimension, { borderColor: border }]}
        accessibilityLabel={icon ? "Item icon" : "No image"}
      >
        <Text style={{ fontSize: size * 0.5 }}>{icon || DEFAULT_WISH_ICON}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={[dimension, { borderWidth: StyleSheet.hairlineWidth, borderColor: border }]}
      contentFit="cover"
      transition={150}
      accessibilityLabel="Wish image"
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
});
