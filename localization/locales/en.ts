export interface TranslationResource {
  common: {
    cancel: string;
    save: string;
    add: string;
    delete: string;
    remove: string;
    none: string;
    all: string;
  };
  tabs: {
    wishlist: string;
    completed: string;
    settings: string;
  };
  wishlist: {
    title: string;
    totalEstimatedCost: string;
    emptyTitle: string;
    emptySubtitle: string;
    noMatchTitle: string;
    noMatchSubtitle: string;
    sortByPriority: string;
    sortByCategory: string;
    allWishes: string;
    share: string;
    shareHeading: string;
    shareTotal: string;
    shareEmpty: string;
    shareFooter: string;
    shareFailedTitle: string;
  };
  completed: {
    totalSpent: string;
    emptyTitle: string;
    emptySubtitle: string;
    restoreAction: string;
  };
  sort: {
    prefix: string;
    date: string;
    price: string;
  };
  priorityFilter: {
    prefix: string;
  };
  categoryFilter: {
    prefix: string;
  };
  priority: {
    High: string;
    Medium: string;
    Low: string;
  };
  category: {
    Tech: string;
    Clothing: string;
    Books: string;
    Travel: string;
    Other: string;
  };
  wishItem: {
    markComplete: string;
    markIncomplete: string;
    viewLink: string;
    deleteAction: string;
    linkInvalidTitle: string;
    linkInvalidMessage: string;
    linkErrorTitle: string;
    linkErrorMessage: string;
  };
  wishModal: {
    newTitle: string;
    editTitle: string;
    titleLabel: string;
    titlePlaceholder: string;
    titleError: string;
    priceLabel: string;
    photoLabel: string;
    choosePhoto: string;
    changePhoto: string;
    iconLabel: string;
    iconHintWithPhoto: string;
    iconHintNoPhoto: string;
    priorityLabel: string;
    categoryLabel: string;
    reminderLabel: string;
    reminderDateLabel: string;
    reminderHint: string;
    reminderNotificationTitle: string;
    reminderNotificationBody: string;
    deleteWish: string;
    deleteConfirmTitle: string;
    deleteConfirmMessage: string;
    photoPermissionTitle: string;
    photoPermissionMessage: string;
    notificationPermissionTitle: string;
    notificationPermissionMessage: string;
  };
  settings: {
    title: string;
    currency: string;
    budget: string;
    maxBudgetLimit: string;
    budgetHint: string;
    appearance: string;
    darkMode: string;
    on: string;
    off: string;
    language: string;
  };
}

const en: TranslationResource = {
  common: {
    cancel: "Cancel",
    save: "Save",
    add: "Add",
    delete: "Delete",
    remove: "Remove",
    none: "None",
    all: "All",
  },
  tabs: {
    wishlist: "Wishlist",
    completed: "Completed",
    settings: "Settings",
  },
  wishlist: {
    title: "Wishlist",
    totalEstimatedCost: "Total Estimated Cost",
    emptyTitle: "Your wishlist is empty",
    emptySubtitle: "Tap the + button to add something you'd love to get.",
    noMatchTitle: "No matching items",
    noMatchSubtitle: "Try a different filter.",
    sortByPriority: "Sort by Priority",
    sortByCategory: "Sort by Category",
    allWishes: "All Wishes",
    share: "Share wishlist",
    shareHeading: "🎁 My Wishlist",
    shareTotal: "Total Estimated Cost",
    shareEmpty: "My wishlist is empty right now!",
    shareFooter: "Shared from the Wishlist app",
    shareFailedTitle: "Couldn't open share sheet",
  },
  completed: {
    totalSpent: "Total Amount Spent",
    emptyTitle: "Nothing completed yet",
    emptySubtitle: "Items you check off your wishlist will show up here.",
    restoreAction: "Restore to Open",
  },
  sort: {
    prefix: "Sort by",
    date: "Date Added",
    price: "Price",
  },
  priorityFilter: {
    prefix: "Priority",
  },
  categoryFilter: {
    prefix: "Category",
  },
  priority: {
    High: "High",
    Medium: "Medium",
    Low: "Low",
  },
  category: {
    Tech: "Tech",
    Clothing: "Clothing",
    Books: "Books",
    Travel: "Travel",
    Other: "Other",
  },
  wishItem: {
    markComplete: "Mark as completed",
    markIncomplete: "Mark as not completed",
    viewLink: "View link",
    deleteAction: "Delete",
    linkInvalidTitle: "Can't open link",
    linkInvalidMessage: "This link doesn't look valid:\n{{url}}",
    linkErrorTitle: "Couldn't open link",
    linkErrorMessage: "Something went wrong while opening this link.",
  },
  wishModal: {
    newTitle: "New Wish",
    editTitle: "Edit Wish",
    titleLabel: "Title",
    titlePlaceholder: "e.g. Noise-cancelling headphones",
    titleError: "Title is required.",
    priceLabel: "Price",
    photoLabel: "Photo",
    choosePhoto: "Choose Photo",
    changePhoto: "Change Photo",
    iconLabel: "Icon",
    iconHintWithPhoto: "Only used when there's no photo.",
    iconHintNoPhoto: "No photo? Pick an icon to represent this wish.",
    priorityLabel: "Priority",
    categoryLabel: "Category",
    reminderLabel: "Set Purchase Reminder",
    reminderDateLabel: "Remind me on",
    reminderHint: "We'll send you a notification at this time.",
    reminderNotificationTitle: "Time to buy: {{title}}",
    reminderNotificationBody: "Don't forget to purchase this gift!",
    deleteWish: "Delete Wish",
    deleteConfirmTitle: "Delete Wish",
    deleteConfirmMessage: 'Delete "{{title}}"? This can\'t be undone.',
    photoPermissionTitle: "Permission needed",
    photoPermissionMessage: "Allow access to your photo library to add an image.",
    notificationPermissionTitle: "Notifications disabled",
    notificationPermissionMessage:
      "Allow notifications in Settings to get purchase reminders.",
  },
  settings: {
    title: "Settings",
    currency: "Currency",
    budget: "Budget",
    maxBudgetLimit: "Max Budget Limit",
    budgetHint: "Tracked on the Wishlist tab",
    appearance: "Appearance",
    darkMode: "Dark Mode",
    on: "On",
    off: "Off",
    language: "Language",
  },
};

export default en;
