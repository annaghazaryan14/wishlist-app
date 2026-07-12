import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, StyleSheet, Switch, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RadioButton } from "@/components/radio-button";
import { ThemedText, ThemedView } from "@/components/themed";
import { CURRENCY_OPTIONS } from "@/constants/currency";
import { useSettings } from "@/context/settings-context";
import { useThemeColor } from "@/hooks/use-theme-color";
import { LANGUAGE_OPTIONS } from "@/localization/i18n";
import { parsePriceInput } from "@/utils/format";

export default function SettingsScreen() {
  const {
    themeMode,
    toggleThemeMode,
    currency,
    setCurrency,
    currencySymbol,
    budgetLimit,
    setBudgetLimit,
    language,
    setLanguage,
  } = useSettings();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const border = useThemeColor("border");
  const tint = useThemeColor("tint");
  const card = useThemeColor("card");
  const text = useThemeColor("text");
  const textSecondary = useThemeColor("textSecondary");

  const [budgetInput, setBudgetInput] = useState(budgetLimit?.toString() ?? "");

  useEffect(() => {
    setBudgetInput(budgetLimit?.toString() ?? "");
  }, [budgetLimit]);

  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 20 }]}>
        <ThemedText style={styles.screenTitle}>{t("settings.title")}</ThemedText>

        <View style={styles.section}>
          <ThemedText variant="secondary" style={styles.sectionLabel}>
            {t("settings.language")}
          </ThemedText>
          <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
            {LANGUAGE_OPTIONS.map((option, index) => (
              <Pressable
                key={option.code}
                onPress={() => setLanguage(option.code)}
                style={[
                  styles.row,
                  index < LANGUAGE_OPTIONS.length - 1 && [
                    styles.rowBorder,
                    { borderBottomColor: border },
                  ],
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected: language === option.code }}
                accessibilityLabel={option.label}
              >
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>{option.label}</ThemedText>
                </View>
                <RadioButton
                  checked={language === option.code}
                  onPress={() => setLanguage(option.code)}
                  accessibilityLabel={`Select ${option.label}`}
                />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText variant="secondary" style={styles.sectionLabel}>
            {t("settings.currency")}
          </ThemedText>
          <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
            {CURRENCY_OPTIONS.map((option, index) => (
              <Pressable
                key={option.code}
                onPress={() => setCurrency(option.code)}
                style={[
                  styles.row,
                  index < CURRENCY_OPTIONS.length - 1 && [
                    styles.rowBorder,
                    { borderBottomColor: border },
                  ],
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected: currency === option.code }}
                accessibilityLabel={`${option.label}, ${option.symbol}`}
              >
                <View style={styles.rowText}>
                  <ThemedText style={styles.rowTitle}>{option.label}</ThemedText>
                  <ThemedText variant="secondary" style={styles.rowSubtitle}>
                    {option.code} · {option.symbol}
                  </ThemedText>
                </View>
                <RadioButton
                  checked={currency === option.code}
                  onPress={() => setCurrency(option.code)}
                  accessibilityLabel={`Select ${option.label}`}
                />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText variant="secondary" style={styles.sectionLabel}>
            {t("settings.budget")}
          </ThemedText>
          <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
            <View style={styles.row}>
              <View style={styles.rowText}>
                <ThemedText style={styles.rowTitle}>{t("settings.maxBudgetLimit")}</ThemedText>
                <ThemedText variant="secondary" style={styles.rowSubtitle}>
                  {t("settings.budgetHint")}
                </ThemedText>
              </View>
              <View style={[styles.budgetInputWrap, { borderColor: border }]}>
                <ThemedText variant="secondary" style={styles.currencyPrefix}>
                  {currencySymbol}
                </ThemedText>
                <TextInput
                  value={budgetInput}
                  onChangeText={setBudgetInput}
                  onEndEditing={() => setBudgetLimit(parsePriceInput(budgetInput))}
                  placeholder={t("common.none")}
                  placeholderTextColor={textSecondary}
                  keyboardType="decimal-pad"
                  style={[styles.budgetInput, { color: text }]}
                  accessibilityLabel={t("settings.maxBudgetLimit")}
                />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText variant="secondary" style={styles.sectionLabel}>
            {t("settings.appearance")}
          </ThemedText>
          <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
            <View style={styles.row}>
              <View style={styles.rowText}>
                <ThemedText style={styles.rowTitle}>{t("settings.darkMode")}</ThemedText>
                <ThemedText variant="secondary" style={styles.rowSubtitle}>
                  {themeMode === "dark" ? t("settings.on") : t("settings.off")}
                </ThemedText>
              </View>
              <Switch
                value={themeMode === "dark"}
                onValueChange={toggleThemeMode}
                trackColor={{ true: tint }}
                accessibilityLabel="Toggle dark mode"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    padding: 20,
    paddingBottom: 60,
    gap: 28,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: "700",
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginLeft: 4,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  rowSubtitle: {
    fontSize: 13,
  },
  budgetInputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
    minWidth: 90,
  },
  currencyPrefix: {
    fontSize: 15,
  },
  budgetInput: {
    flex: 1,
    fontSize: 15,
    textAlign: "right",
    padding: 0,
  },
});
