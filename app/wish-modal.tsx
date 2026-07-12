import { Picker } from "@react-native-picker/picker";
import { router, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { ImageThumbnail } from "@/components/image-thumbnail";
import { ThemedText, ThemedView } from "@/components/themed";
import { PRIORITY_OPTIONS, WishPriority } from "@/constants/priority";
import { WISH_ICON_OPTIONS } from "@/constants/wish-icons";
import { useWishlist, WishInput } from "@/context/wishlist-context";
import { useThemeColor } from "@/hooks/use-theme-color";
import { WISH_CATEGORIES, WishCategory } from "@/types/wishlist";
import { parsePriceInput } from "@/utils/format";

const NO_CATEGORY = "__none__";

export default function WishModalScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items, addItem, updateItem, deleteItem } = useWishlist();

  const editingItem = useMemo(() => items.find((item) => item.id === id), [items, id]);
  const isEditing = !!editingItem;

  const [title, setTitle] = useState(editingItem?.title ?? "");
  const [price, setPrice] = useState(editingItem?.price?.toString() ?? "");
  const [imageUri, setImageUri] = useState(editingItem?.imageUrl ?? "");
  const [icon, setIcon] = useState(editingItem?.icon ?? "");
  const [priority, setPriority] = useState<WishPriority | undefined>(editingItem?.priority);
  const [category, setCategory] = useState<string>(editingItem?.category ?? NO_CATEGORY);
  const [titleError, setTitleError] = useState<string | undefined>(undefined);

  const tint = useThemeColor("tint");
  const danger = useThemeColor("danger");
  const border = useThemeColor("border");
  const card = useThemeColor("card");
  const text = useThemeColor("text");
  const textSecondary = useThemeColor("textSecondary");

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission needed",
        "Allow access to your photo library to add an image."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
      setIcon("");
    }
  };

  const handleSelectIcon = (emoji: string) => {
    setIcon((prev) => (prev === emoji ? "" : emoji));
    setImageUri("");
  };

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError("Title is required.");
      return;
    }

    const input: WishInput = {
      title: trimmedTitle,
      price: parsePriceInput(price),
      imageUrl: imageUri || undefined,
      icon: icon || undefined,
      priority,
      category: category === NO_CATEGORY ? undefined : (category as WishCategory),
    };

    if (isEditing && editingItem) {
      updateItem(editingItem.id, input);
    } else {
      addItem(input);
    }
    router.back();
  };

  const handleDelete = () => {
    if (!editingItem) return;
    Alert.alert("Delete Wish", `Delete "${editingItem.title}"? This can't be undone.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteItem(editingItem.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ThemedView style={styles.flex}>
        <View style={[styles.header, { borderBottomColor: border }]}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <ThemedText style={styles.headerAction}>Cancel</ThemedText>
          </Pressable>
          <ThemedText style={styles.headerTitle}>
            {isEditing ? "Edit Wish" : "New Wish"}
          </ThemedText>
          <Pressable onPress={handleSubmit} hitSlop={8}>
            <ThemedText style={[styles.headerAction, { color: tint, fontWeight: "700" }]}>
              {isEditing ? "Save" : "Add"}
            </ThemedText>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          <Field label="Title" required>
            <TextInput
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (titleError) setTitleError(undefined);
              }}
              placeholder="e.g. Noise-cancelling headphones"
              placeholderTextColor={textSecondary}
              style={[styles.input, { borderColor: titleError ? danger : border, color: text }]}
              returnKeyType="next"
            />
            {titleError && (
              <ThemedText variant="danger" style={styles.errorText}>
                {titleError}
              </ThemedText>
            )}
          </Field>

          <Field label="Price">
            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="0.00"
              placeholderTextColor={textSecondary}
              keyboardType="decimal-pad"
              style={[styles.input, { borderColor: border, color: text }]}
            />
          </Field>

          <Field label="Photo">
            <View style={styles.photoRow}>
              <ImageThumbnail uri={imageUri || undefined} icon={icon || undefined} size={72} />
              <View style={styles.photoActions}>
                <Pressable
                  onPress={handlePickImage}
                  style={[styles.photoButton, { borderColor: border }]}
                  accessibilityRole="button"
                  accessibilityLabel={imageUri ? "Change photo" : "Choose photo"}
                >
                  <ThemedText style={{ color: tint, fontWeight: "600" }}>
                    {imageUri ? "Change Photo" : "Choose Photo"}
                  </ThemedText>
                </Pressable>
                {!!imageUri && (
                  <Pressable
                    onPress={() => setImageUri("")}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel="Remove photo"
                  >
                    <ThemedText variant="danger" style={styles.removePhotoText}>
                      Remove
                    </ThemedText>
                  </Pressable>
                )}
              </View>
            </View>
          </Field>

          <Field label="Icon">
            <ThemedText variant="secondary" style={styles.iconHint}>
              {imageUri
                ? "Only used when there's no photo."
                : "No photo? Pick an icon to represent this wish."}
            </ThemedText>
            <View style={styles.iconRow}>
              {WISH_ICON_OPTIONS.map((emoji) => {
                const active = icon === emoji;
                return (
                  <Pressable
                    key={emoji}
                    onPress={() => handleSelectIcon(emoji)}
                    style={[
                      styles.iconChip,
                      { borderColor: active ? tint : border },
                      active && { backgroundColor: tint + "1A" },
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={`Use ${emoji} icon`}
                  >
                    <ThemedText style={styles.iconChipText}>{emoji}</ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </Field>

          <Field label="Priority">
            <View style={styles.priorityRow}>
              {PRIORITY_OPTIONS.map((option) => {
                const active = priority === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() =>
                      setPriority((prev) => (prev === option.value ? undefined : option.value))
                    }
                    style={[
                      styles.priorityChip,
                      { borderColor: active ? tint : border },
                      active && { backgroundColor: tint + "1A" },
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={`Priority ${option.label}`}
                  >
                    <ThemedText
                      style={[styles.priorityChipText, { color: active ? tint : text }]}
                    >
                      {option.emoji} {option.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </Field>

          <Field label="Category">
            <View style={[styles.pickerWrapper, { borderColor: border, backgroundColor: card }]}>
              <Picker
                selectedValue={category}
                onValueChange={(value) => setCategory(value)}
                style={{ color: text }}
                dropdownIconColor={textSecondary}
              >
                <Picker.Item label="None" value={NO_CATEGORY} />
                {WISH_CATEGORIES.map((cat) => (
                  <Picker.Item key={cat} label={cat} value={cat} />
                ))}
              </Picker>
            </View>
          </Field>

          {isEditing && (
            <Pressable
              onPress={handleDelete}
              style={[styles.deleteButton, { borderColor: danger }]}
              accessibilityRole="button"
              accessibilityLabel="Delete Wish"
            >
              <ThemedText variant="danger" style={styles.deleteButtonText}>
                Delete Wish
              </ThemedText>
            </Pressable>
          )}
        </ScrollView>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <ThemedText variant="secondary" style={styles.fieldLabel}>
        {label}
        {required ? " *" : ""}
      </ThemedText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerAction: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  form: {
    padding: 20,
    gap: 18,
    paddingBottom: 60,
  },
  field: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  errorText: {
    fontSize: 13,
  },
  photoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  photoActions: {
    gap: 10,
  },
  photoButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignSelf: "flex-start",
  },
  removePhotoText: {
    fontSize: 13,
    fontWeight: "600",
  },
  iconHint: {
    fontSize: 13,
    marginBottom: 4,
    textTransform: "none",
  },
  iconRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  iconChip: {
    borderWidth: 1,
    borderRadius: 10,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  iconChipText: {
    fontSize: 20,
  },
  priorityRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  priorityChip: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  priorityChipText: {
    fontSize: 14,
    fontWeight: "600",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
  },
  deleteButton: {
    marginTop: 12,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
