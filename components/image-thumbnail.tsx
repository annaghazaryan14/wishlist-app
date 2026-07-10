import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { useThemeColor } from "@/hooks/use-theme-color";

interface ImageThumbnailProps {
  uri?: string;
  size?: number;
}

/** Item thumbnail with a neutral placeholder watermark when no image is set or it fails to load. */
export function ImageThumbnail({ uri, size = 52 }: ImageThumbnailProps) {
  const border = useThemeColor("border");
  const placeholderColor = useThemeColor("placeholder");
  const [failed, setFailed] = useState(false);
  const dimension = { width: size, height: size, borderRadius: size * 0.22 };

  if (!uri || failed) {
    return (
      <View
        style={[styles.placeholder, dimension, { borderColor: border }]}
        accessibilityLabel="No image"
      >
        <Ionicons name="image-outline" size={size * 0.5} color={placeholderColor} />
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
