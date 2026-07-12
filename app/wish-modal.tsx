import { Picker } from "@react-native-picker/picker";
import { router, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { WishReminderField } from "@/components/reminder-field";
import { ThemedText, ThemedView } from "@/components/themed";
import { PRIORITY_OPTIONS, WishPriority } from "@/constants/priority";
import { WISH_ICON_OPTIONS } from "@/constants/wish-icons";
import { useWishlist, WishInput } from "@/context/wishlist-context";
import { useThemeColor } from "@/hooks/use-theme-color";
import { WISH_CATEGORIES, WishCategory } from "@/types/wishlist";
import { parsePriceInput } from "@/utils/format";
import {
  cancelWishReminder,
  ensureNotificationPermission,
  scheduleWishReminder,
} from "@/utils/reminders";

const NO_CATEGORY = "__none__";
const DEFAULT_REMINDER_DELAY_MS = 60 * 60 * 1000;

export default function WishModalScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items, addItem, updateItem, deleteItem } = useWishlist();
  const { t } = useTranslation();

  const editingItem = useMemo(() => items.find((item) => item.id === id), [items, id]);
  const isEditing = !!editingItem;

  const [title, setTitle] = useState(editingItem?.title ?? "");
  const [price, setPrice] = useState(editingItem?.price?.toString() ?? "");
  const [imageUri, setImageUri] = useState(editingItem?.imageUrl ?? "");
  const [icon, setIcon] = useState(editingItem?.icon ?? "");
  const [priority, setPriority] = useState<WishPriority | undefined>(editingItem?.priority);
  const [category, setCategory] = useState<string>(editingItem?.category ?? NO_CATEGORY);
  const [titleError, setTitleError] = useState<string | undefined>(undefined);
  const [reminderEnabled, setReminderEnabled] = useState(!!editingItem?.reminderAt);
  const [reminderDate, setReminderDate] = useState<Date>(
    editingItem?.reminderAt
      ? new Date(editingItem.reminderAt)
      : new Date(Date.now() + DEFAULT_REMINDER_DELAY_MS)
  );

  const tint = useThemeColor("tint");
  const danger = useThemeColor("danger");
  const border = useThemeColor("border");
  const card = useThemeColor("card");
  const text = useThemeColor("text");
  const textSecondary = useThemeColor("textSecondary");

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(t("wishModal.photoPermissionTitle"), t("wishModal.photoPermissionMessage"));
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

  const handleSubmit = async () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError("Title is required.");
      return;
    }

    if (editingItem?.reminderNotificationId) {
      await cancelWishReminder(editingItem);
    }

    let reminderAt: string | undefined;
    let reminderNotificationId: string | undefined;

    if (reminderEnabled) {
      const granted = await ensureNotificationPermission();
      if (granted) {
        reminderNotificationId = await scheduleWishReminder(
          t("wishModal.reminderNotificationTitle", { title: trimmedTitle }),
          t("wishModal.reminderNotificationBody"),
          reminderDate
        );
        reminderAt = reminderDate.toISOString();
      } else {
        Alert.alert(
          t("wishModal.notificationPermissionTitle"),
          t("wishModal.notificationPermissionMessage")
        );
      }
    }

    const input: WishInput = {
      title: trimmedTitle,
      price: parsePriceInput(price),
      imageUrl: imageUri || undefined,
      icon: icon || undefined,
      priority,
      category: category === NO_CATEGORY ? undefined : (category as WishCategory),
      reminderAt,
      reminderNotificationId,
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
    Alert.alert(
      t("wishModal.deleteConfirmTitle"),
      t("wishModal.deleteConfirmMessage", { title: editingItem.title }),
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("common.delete"),
          style: "destructive",
          onPress: () => {
            cancelWishReminder(editingItem);
            deleteItem(editingItem.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ThemedView style={styles.flex}>
        <View style={[styles.header, { borderBottomColor: border }]}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <ThemedText style={styles.headerAction}>{t("common.cancel")}</ThemedText>
          </Pressable>
          <ThemedText style={styles.headerTitle}>
            {isEditing ? t("wishModal.editTitle") : t("wishModal.newTitle")}
          </ThemedText>
          <Pressable onPress={handleSubmit} hitSlop={8}>
            <ThemedText style={[styles.headerAction, { color: tint, fontWeight: "700" }]}>
              {isEditing ? t("common.save") : t("common.add")}
            </ThemedText>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          <Field label={t("wishModal.titleLabel")} required>
            <TextInput
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (titleError) setTitleError(undefined);
              }}
              placeholder={t("wishModal.titlePlaceholder")}
              placeholderTextColor={textSecondary}
              style={[styles.input, { borderColor: titleError ? danger : border, color: text }]}
              returnKeyType="next"
            />
            {titleError && (
              <ThemedText variant="danger" style={styles.errorText}>
                {t("wishModal.titleError")}
              </ThemedText>
            )}
          </Field>

          <Field label={t("wishModal.priceLabel")}>
            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="0.00"
              placeholderTextColor={textSecondary}
              keyboardType="decimal-pad"
              style={[styles.input, { borderColor: border, color: text }]}
            />
          </Field>

          <Field label={t("wishModal.photoLabel")}>
            <View style={styles.photoRow}>
              <ImageThumbnail uri={imageUri || undefined} icon={icon || undefined} size={72} />
              <View style={styles.photoActions}>
                <Pressable
                  onPress={handlePickImage}
                  style={[styles.photoButton, { borderColor: border }]}
                  accessibilityRole="button"
                  accessibilityLabel={
                    imageUri ? t("wishModal.changePhoto") : t("wishModal.choosePhoto")
                  }
                >
                  <ThemedText style={{ color: tint, fontWeight: "600" }}>
                    {imageUri ? t("wishModal.changePhoto") : t("wishModal.choosePhoto")}
                  </ThemedText>
                </Pressable>
                {!!imageUri && (
                  <Pressable
                    onPress={() => setImageUri("")}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={t("common.remove")}
                  >
                    <ThemedText variant="danger" style={styles.removePhotoText}>
                      {t("common.remove")}
                    </ThemedText>
                  </Pressable>
                )}
              </View>
            </View>
          </Field>

          <Field label={t("wishModal.iconLabel")}>
            <ThemedText variant="secondary" style={styles.iconHint}>
              {imageUri ? t("wishModal.iconHintWithPhoto") : t("wishModal.iconHintNoPhoto")}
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

          <Field label={t("wishModal.priorityLabel")}>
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
                    accessibilityLabel={`Priority ${t(`priority.${option.value}`)}`}
                  >
                    <ThemedText
                      style={[styles.priorityChipText, { color: active ? tint : text }]}
                    >
                      {option.emoji} {t(`priority.${option.value}`)}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </Field>

          <Field label={t("wishModal.categoryLabel")}>
            <View style={[styles.pickerWrapper, { borderColor: border, backgroundColor: card }]}>
              <Picker
                selectedValue={category}
                onValueChange={(value) => setCategory(value)}
                style={{ color: text }}
                dropdownIconColor={textSecondary}
              >
                <Picker.Item label={t("common.none")} value={NO_CATEGORY} />
                {WISH_CATEGORIES.map((cat) => (
                  <Picker.Item key={cat} label={t(`category.${cat}`)} value={cat} />
                ))}
              </Picker>
            </View>
          </Field>

          <WishReminderField
            enabled={reminderEnabled}
            onToggle={setReminderEnabled}
            date={reminderDate}
            onChangeDate={setReminderDate}
          />

          {isEditing && (
            <Pressable
              onPress={handleDelete}
              style={[styles.deleteButton, { borderColor: danger }]}
              accessibilityRole="button"
              accessibilityLabel={t("wishModal.deleteWish")}
            >
              <ThemedText variant="danger" style={styles.deleteButtonText}>
                {t("wishModal.deleteWish")}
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
