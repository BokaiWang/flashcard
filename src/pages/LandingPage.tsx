import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sprout,
  UserPlus,
  LogIn,
  Play,
  BookOpen,
  ChartColumn,
  Zap,
  Heart,
  Check,
} from "lucide-react";
import LandingPageMenu from "@/components/LandingPageMenu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const ButtonActions = [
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
] as const;

const Features = [
  {
    title: "JLPT-focused",
    iconComponent: BookOpen,
    iconBgColor: "bg-sky-100",
    iconColor: "text-blue-600",
    hint: "Curated vocabulary for N5 - N1 with kanji, readings, and example sentences",
  },
  {
    title: "Track your progress",
    iconComponent: ChartColumn,
    iconBgColor: "bg-emerald-100",
    iconColor: "text-green-600",
    hint: "See your learning history and focus on what you need to review",
  },
  {
    title: "Study smarter",
    iconComponent: Zap,
    iconBgColor: "bg-amber-100",
    iconColor: "text-yellow-600",
    hint: "Multiple study modes including review, test, and custom decks",
  },
  {
    title: "JLPT-focused",
    iconComponent: Heart,
    iconBgColor: "bg-rose-100",
    iconColor: "text-red-600",
    hint: "A clean, focused interface designed for an enjoyable learning experience",
  },
] as const;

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
] as const;

const LandingPage = () => {
  return (
    <div
      className={
        "min-h-screen min-w-screen bg-cover bg-center bg-no-repeat bg-[url(/image/japanese-landscape-mobile.webp)] md:bg-[url(/image/japanese-landscape-desktop.webp)]"
      }
    >
      <LandingPageMenu />
      <section className="py-3 px-8">
        <div className="flex flex-col h-fit md:flex-row gap-3">
          <div className="md:flex-1">
            <Badge className="bg-emerald-100 text-black">
              <Sprout className="text-emerald-500 size-24" />
              Learn・Practice・Remember
            </Badge>
            <h1 className="text-5xl font-bold">
              Learn Japanese, <span className="text-primary">one card</span> at
              a time
            </h1>
            <p className="text-muted-foreground">
              Study JLPT N5-N1 vocabulary with beautiful flashcards. Track your
              progress, review smarter, and build real Japanese skills.
            </p>
            <div className="flex flex-col md:flex-row gap-3">
              {ButtonActions.map(
                ({ iconComponent: Icon, action, hint, primary }) => (
                  <Button
                    key={action}
                    variant={primary ? "default" : "outline"}
                    className={"py-7 px-4"}
                  >
                    <Icon className="mr-3 size-6" />
                    <div className="flex flex-col items-start">
                      <p>{action}</p>
                      <p>{hint}</p>
                    </div>
                  </Button>
                ),
              )}
            </div>
          </div>
          <div className="md:flex-1 bg-amber-700 h-60"></div>
        </div>
        <div className="flex md:justify-between gap-2 my-2">
          {Features.map(
            ({ title, hint, iconComponent: Icon, iconBgColor, iconColor }) => (
              <section
                key={title}
                className="bg-white flex-1 text-center rounded-md p-2 max-w-72"
              >
                <div
                  className={cn(
                    "m-auto rounded-full size-12 flex items-center justify-center bg-sky-100",
                    iconBgColor,
                  )}
                >
                  <Icon className={cn("size-6", iconColor)} />
                </div>
                <header className="text-sm md:text-lg font-semibold">
                  {title}
                </header>
                <p className="md:text-sm text-muted-foreground text-xs">
                  {hint}
                </p>
              </section>
            ),
          )}
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <Badge className="p-4 bg-violet-100 text-primary">
            Choose how you want to start
          </Badge>
          <p className="text-2xl font-semibold">Three ways to get started</p>
          {Accordions.map(
            ({
              triggerIcon: Icon,
              iconBgColor,
              iconColor,
              buttonText,
              title,
              hint,
              details,
              recommended,
            }) => (
              <Accordion key={title} className={"bg-white border rounded-lg"}>
                <AccordionItem value="guest">
                  <AccordionTrigger
                    className={"flex justify-center items-center gap-2 p-2"}
                  >
                    <div
                      className={cn(
                        "shrink-0 rounded-md size-10 flex items-center justify-center bg-emerald-50",
                        iconBgColor,
                      )}
                    >
                      <Icon className={iconColor} />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex justify-between">
                        <p>{title}</p>
                        {recommended && <Badge>Recommended</Badge>}
                      </div>
                      <p className="text-muted-foreground">{hint}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className={"flex flex-col gap-1"}>
                    <div
                      className={
                        "text-muted-foreground flex flex-col gap-1 p-2"
                      }
                    >
                      {details.map((text) => (
                        <span key={text} className="flex items-center gap-2">
                          <Check className="text-emerald-500 size-4" />
                          {text}
                        </span>
                      ))}
                    </div>
                    <Button
                      className={"mx-5"}
                      variant={recommended ? "default" : "outline"}
                    >
                      {buttonText}
                    </Button>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ),
          )}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
