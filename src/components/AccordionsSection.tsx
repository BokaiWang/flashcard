import { LogIn, Sprout, UserPlus } from "lucide-react";
import AccordionCard from "./AccordionCard";
import AccordionComponent from "./AccordionComponent";

const Accordions = [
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

const AccordionsSection = () => {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:gap-10">
      {Accordions.map(
        ({
          triggerIcon,
          iconBgColor,
          iconColor,
          buttonText,
          title,
          hint,
          details,
          recommended,
        }) => {
          return (
            <div key={title} className="md:flex-1">
              <AccordionComponent
                recommended={recommended}
                iconBgColor={iconBgColor}
                iconColor={iconColor}
                icon={triggerIcon}
                title={title}
                hint={hint}
                details={details}
                buttonText={buttonText}
              />
              <AccordionCard
                recommended={recommended}
                iconBgColor={iconBgColor}
                iconColor={iconColor}
                icon={triggerIcon}
                title={title}
                hint={hint}
                details={details}
                buttonText={buttonText}
              />
            </div>
          );
        },
      )}
    </div>
  );
};

export default AccordionsSection;
