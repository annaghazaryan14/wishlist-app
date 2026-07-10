import { ActionSheetIOS, Alert, Platform } from "react-native";

interface WishActionSheetOptions {
  title: string;
  onRestore: () => void;
  onDelete: () => void;
}

/** Presents "Restore to Open" / "Delete" / "Cancel" using the platform-native pattern. */
export function showWishActionSheet({ title, onRestore, onDelete }: WishActionSheetOptions) {
  if (Platform.OS === "ios") {
    ActionSheetIOS.showActionSheetWithOptions(
      {
        title,
        options: ["Restore to Open", "Delete", "Cancel"],
        destructiveButtonIndex: 1,
        cancelButtonIndex: 2,
      },
      (buttonIndex) => {
        if (buttonIndex === 0) onRestore();
        if (buttonIndex === 1) onDelete();
      }
    );
    return;
  }

  Alert.alert(title, undefined, [
    { text: "Restore to Open", onPress: onRestore },
    { text: "Delete", style: "destructive", onPress: onDelete },
    { text: "Cancel", style: "cancel" },
  ]);
}
