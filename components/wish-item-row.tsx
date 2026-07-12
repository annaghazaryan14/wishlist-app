import { Ionicons } from "@expo/vector-icons";
import { Alert, Linking, Pressable, StyleSheet, View } from "react-native";

import { ImageThumbnail } from "@/components/image-thumbnail";
import { RadioButton } from "@/components/radio-button";
import { ThemedText } from "@/components/themed";
import { priorityEmoji } from "@/constants/priority";
import { useSettings } from "@/context/settings-context";
import { useThemeColor } from "@/hooks/use-theme-color";
import { WishItem } from "@/types/wishlist";
import { formatPrice } from "@/utils/format";

interface WishItemRowProps {
  item: WishItem;
  onPress: (item: WishItem) => void;
  onToggleComplete: (item: WishItem) => void;
}

/** Opens a link in the device's default browser, surfacing any failure to the user. */
async function openLink(url: string) {
  try {
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      Alert.alert("Can't open link", `This link doesn't look valid:\n${url}`);
      return;
    }
    await Linking.openURL(url);
  } catch {
    Alert.alert("Couldn't open link", "Something went wrong while opening this link.");
  }
}

/** A single wishlist row: checkbox, thumbnail, title/link, and price. */
export function WishItemRow({ item, onPress, onToggleComplete }: WishItemRowProps) {
  const border = useThemeColor("border");
  const tint = useThemeColor("tint");
  const textSecondary = useThemeColor("textSecondary");
  const { currencySymbol } = useSettings();

  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({ pressed }) => [
        styles.row,
        { borderBottomColor: border },
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.isCompleted ? "completed" : "open"}`}
    >
      <RadioButton
        checked={item.isCompleted}
        onPress={() => onToggleComplete(item)}
        accessibilityLabel={
          item.isCompleted ? "Mark as not completed" : "Mark as completed"
        }
      />

      <ImageThumbnail uri={item.imageUrl} icon={item.icon} />

      <View style={styles.center}>
        <ThemedText
          numberOfLines={2}
          style={[styles.title, item.isCompleted && styles.strikethrough]}
        >
          {item.title}
        </ThemedText>

        {(item.category || item.priority) && (
          <View style={styles.metaRow}>
            {item.category && (
              <ThemedText variant="secondary" style={styles.category}>
                {item.category}
              </ThemedText>
            )}
            {item.priority && (
              <View style={[styles.priorityTag, { borderColor: border }]}>
                <ThemedText style={styles.priorityTagText}>
                  {priorityEmoji(item.priority)} {item.priority}
                </ThemedText>
              </View>
            )}
          </View>
        )}

        {item.linkUrl && (
          <Pressable
            onPress={() => openLink(item.linkUrl!)}
            hitSlop={8}
            style={styles.linkRow}
            accessibilityRole="link"
            accessibilityLabel="Open link"
          >
            <Ionicons name="open-outline" size={13} color={tint} />
            <ThemedText style={[styles.linkText, { color: tint }]} numberOfLines={1}>
              View link
            </ThemedText>
          </Pressable>
        )}
      </View>

      <ThemedText
        style={[
          styles.price,
          { color: item.price !== undefined ? undefined : textSecondary },
          item.isCompleted && styles.strikethrough,
        ]}
      >
        {item.price !== undefined ? formatPrice(item.price, currencySymbol) : "—"}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  pressed: {
    opacity: 0.65,
  },
  center: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  strikethrough: {
    textDecorationLine: "line-through",
    opacity: 0.55,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 2,
  },
  category: {
    fontSize: 12,
  },
  priorityTag: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  priorityTagText: {
    fontSize: 11,
    fontWeight: "600",
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },
  linkText: {
    fontSize: 12,
    fontWeight: "500",
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
  },
});
