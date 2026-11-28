import { LogIn, Play, Sprout, UserPlus } from "lucide-react";

export const SignUp = "Sign up";
export const SignIn = "Sign in";
export const asGuest = "Continue as guest";

export const ButtonActions = [
  {
    iconComponent: UserPlus,
    action: SignUp,
    hint: "Save your progress",
    primary: true,
  },
  {
    iconComponent: LogIn,
    action: SignIn,
    hint: "Access your account",
    primary: false,
  },
  {
    iconComponent: Play,
    action: asGuest,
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
    buttonText: asGuest,
    buttonIcon: Play,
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
    buttonText: SignUp,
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
    buttonText: SignIn,
    recommended: false,
  },
];
