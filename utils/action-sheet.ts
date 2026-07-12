import { ActionSheetIOS, Alert, Platform } from "react-native";

interface WishActionSheetOptions {
  title: string;
  restoreLabel: string;
  deleteLabel: string;
  cancelLabel: string;
  onRestore: () => void;
  onDelete: () => void;
}

/** Presents "Restore to Open" / "Delete" / "Cancel" using the platform-native pattern. */
export function showWishActionSheet({
  title,
  restoreLabel,
  deleteLabel,
  cancelLabel,
  onRestore,
  onDelete,
}: WishActionSheetOptions) {
  if (Platform.OS === "ios") {
    ActionSheetIOS.showActionSheetWithOptions(
      {
        title,
        options: [restoreLabel, deleteLabel, cancelLabel],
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
    { text: restoreLabel, onPress: onRestore },
    { text: deleteLabel, style: "destructive", onPress: onDelete },
    { text: cancelLabel, style: "cancel" },
  ]);
}
