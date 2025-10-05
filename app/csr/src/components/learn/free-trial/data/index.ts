import event from "@/assets/learn/event.svg";
import lock from "@/assets/learn/lock.svg";
import notification from "@/assets/learn/notifications.svg";

export const freeTrialBenefits = [
  {
    icon: lock,
    title: "Today: Get Access",
    description: "Get instant access to learning modules, 2 free credits for Care Navigator calls, and more.",
  },
  {
    icon: notification,
    title: "Day {{FREE_TRIAL_EXPIRY_REMINDER_DAYS_BEFORE}}: Trial Reminder",
    description: "Your 7-day trial ends soon! We'll send you an email to keep you informed. Cancel anytime.",
  },
  {
    icon: event,
    title: "Day {{FREE_TRIAL_DURATION}}: Trial Ends",
    description: "Your trial ends today. You’ll be charged {{PRICE}} and your plan will renew annually unless you cancel.",
  },
];
