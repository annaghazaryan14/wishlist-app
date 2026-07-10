import { Pressable, StyleSheet } from "react-native";

import { useThemeColor } from "@/hooks/use-theme-color";

interface RadioButtonProps {
  checked: boolean;
  onPress: () => void;
  accessibilityLabel: string;
}

/** Custom circular radio button used to mark a wish as completed. */
export function RadioButton({ checked, onPress, accessibilityLabel }: RadioButtonProps) {
  const tint = useThemeColor("tint");
  const border = useThemeColor("border");

  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      style={[
        styles.outer,
        { borderColor: checked ? tint : border },
        checked && { backgroundColor: tint },
      ]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={accessibilityLabel}
    >
      {checked && <Pressable pointerEvents="none" style={styles.inner} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  inner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
  },
});
