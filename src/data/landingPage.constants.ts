import { LogIn, Play, Sprout, UserPlus } from "lucide-react";

export const ButtonActions = [
  {
    iconComponent: UserPlus,
    action: "Sign up",
    hint: "Save your progress",
    primary: true,
  },
  {
    iconComponent: LogIn,
    action: "Sign in",
    hint: "Access your account",
    primary: false,
  },
  {
    iconComponent: Play,
    action: "Continue as guest",
    hint: "Try it without an account",
    primary: false,
  },
];

export const Accordions = [
  {
    triggerIcon: Sprout,
    iconBgColor: "bg-emerald-100",
    iconColor: "text-green-600",
    title: "Continue as guest?",
    hint: "Try the app immediately without creating an account",
    details: [
      "Study all public word decks",
      "Try different study modes",
      "No sign-up required",
    ],
    buttonText: "Continue as guest",
    recommended: false,
  },
  {
    triggerIcon: UserPlus,
    iconBgColor: "bg-sky-100",
    iconColor: "text-blue-600",
    title: "Sign up",
    hint: "Create a free account to save your progress and customize your learning experience",
    details: [
      "Save your learning history",
      "Create custom decks",
      "Track your progress",
      "Access across devices",
    ],
    buttonText: "Sign up",
    recommended: true,
  },
  {
    triggerIcon: LogIn,
    iconBgColor: "bg-zinc-100",
    iconColor: "text-black",
    title: "Sign in",
    hint: "Already have an account? Sing in to continue your learning journey",
    details: [
      "Access your saved progress",
      "Sync across devices",
      "Continue where you left off",
    ],
    buttonText: "Sign in",
    recommended: false,
  },
];
