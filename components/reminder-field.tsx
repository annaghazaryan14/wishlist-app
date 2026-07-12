export interface WishReminderFieldProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  date: Date;
  onChangeDate: (date: Date) => void;
}

/**
 * Web fallback: purchase reminders rely on native local notifications and a native
 * date/time picker, neither available on web, so the field is hidden on this platform.
 * The `.native.tsx` sibling provides the real implementation for iOS/Android.
 */
export function WishReminderField(_props: WishReminderFieldProps) {
  return null;
}
