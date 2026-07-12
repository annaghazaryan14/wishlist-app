import * as Notifications from "expo-notifications";

import { WishItem } from "@/types/wishlist";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

/** Requests notification permission if not already granted. Resolves to whether it's usable. */
export async function ensureNotificationPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

/** Schedules a local notification for the given date, returning its identifier. */
export async function scheduleWishReminder(
  title: string,
  body: string,
  date: Date
): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date,
    },
  });
}

/** Cancels a wish's previously scheduled reminder, if any. Safe to call unconditionally. */
export async function cancelWishReminder(
  item: Pick<WishItem, "reminderNotificationId">
): Promise<void> {
  if (!item.reminderNotificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(item.reminderNotificationId);
  } catch {
    // Notification may already have fired or been cleared; nothing to do.
  }
}
