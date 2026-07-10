import { Picker } from "@react-native-picker/picker";
import { router, useLocalSearchParams } from "expo-router";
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

import { ThemedText, ThemedView } from "@/components/themed";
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
  const [imageUrl, setImageUrl] = useState(editingItem?.imageUrl ?? "");
  const [linkUrl, setLinkUrl] = useState(editingItem?.linkUrl ?? "");
  const [category, setCategory] = useState<string>(editingItem?.category ?? NO_CATEGORY);
  const [titleError, setTitleError] = useState<string | undefined>(undefined);

  const tint = useThemeColor("tint");
  const danger = useThemeColor("danger");
  const border = useThemeColor("border");
  const card = useThemeColor("card");
  const text = useThemeColor("text");
  const textSecondary = useThemeColor("textSecondary");

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError("Title is required.");
      return;
    }

    const input: WishInput = {
      title: trimmedTitle,
      price: parsePriceInput(price),
      imageUrl: imageUrl.trim() || undefined,
      linkUrl: linkUrl.trim() || undefined,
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

          <Field label="Image URL">
            <TextInput
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor={textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              style={[styles.input, { borderColor: border, color: text }]}
            />
          </Field>

          <Field label="Link URL">
            <TextInput
              value={linkUrl}
              onChangeText={setLinkUrl}
              placeholder="https://example.com/product"
              placeholderTextColor={textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              style={[styles.input, { borderColor: border, color: text }]}
            />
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
