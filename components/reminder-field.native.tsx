import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, StyleSheet, Switch, View } from "react-native";

import { ThemedText } from "@/components/themed";
import { useThemeColor } from "@/hooks/use-theme-color";

export interface WishReminderFieldProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  date: Date;
  onChangeDate: (date: Date) => void;
}

function formatDateTime(date: Date, locale: string) {
  return date.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
}

/** Toggle + native date/time picker for scheduling a purchase reminder notification. */
export function WishReminderField({ enabled, onToggle, date, onChangeDate }: WishReminderFieldProps) {
  const { t, i18n } = useTranslation();
  const tint = useThemeColor("tint");
  const border = useThemeColor("border");

  const [showIOSPicker, setShowIOSPicker] = useState(false);

  const openPicker = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: date,
        mode: "date",
        minimumDate: new Date(),
        onChange: (event, selectedDate) => {
          if (event.type !== "set" || !selectedDate) return;
          DateTimePickerAndroid.open({
            value: selectedDate,
            mode: "time",
            onChange: (timeEvent, selectedTime) => {
              if (timeEvent.type !== "set" || !selectedTime) return;
              onChangeDate(selectedTime);
            },
          });
        },
      });
    } else {
      setShowIOSPicker((prev) => !prev);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <ThemedText style={styles.label}>{t("wishModal.reminderLabel")}</ThemedText>
        <Switch
          value={enabled}
          onValueChange={onToggle}
          trackColor={{ true: tint }}
          accessibilityLabel={t("wishModal.reminderLabel")}
        />
      </View>

      {enabled && (
        <>
          <Pressable
            onPress={openPicker}
            style={[styles.dateButton, { borderColor: border }]}
            accessibilityRole="button"
            accessibilityLabel={t("wishModal.reminderDateLabel")}
          >
            <ThemedText style={{ color: tint, fontWeight: "600" }}>
              {formatDateTime(date, i18n.language)}
            </ThemedText>
          </Pressable>
          <ThemedText variant="secondary" style={styles.hint}>
            {t("wishModal.reminderHint")}
          </ThemedText>
          {Platform.OS === "ios" && showIOSPicker && (
            <DateTimePicker
              value={date}
              mode="datetime"
              display="spinner"
              minimumDate={new Date()}
              onChange={(_event, selectedDate) => {
                if (selectedDate) onChangeDate(selectedDate);
              }}
            />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  dateButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignSelf: "flex-start",
  },
  hint: {
    fontSize: 12,
  },
});
