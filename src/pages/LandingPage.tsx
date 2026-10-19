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
} from "lucide-react";
import LandingPageMenu from "@/components/LandingPageMenu";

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
              <Button className={"py-7 px-4"}>
                <UserPlus className="mr-3 size-6" />
                <div className="flex flex-col items-start">
                  <p>Sign up</p>
                  <p>Save your progress</p>
                </div>
              </Button>
              <Button variant={"outline"} className={"py-7 px-4"}>
                <LogIn className="mr-3 size-6" />
                <div className="flex flex-col items-start">
                  <p>Sign in</p>
                  <p>Access your account</p>
                </div>
              </Button>
              <Button variant={"outline"} className={"py-7 px-4"}>
                <Play className="mr-3 size-6" />
                <div className="flex flex-col items-start">
                  <p>Continue as guest</p>
                  <p>Try it without an account</p>
                </div>
              </Button>
            </div>
          </div>
          <div className="md:flex-1 bg-amber-700 h-60"></div>
        </div>
        <div className="flex md:justify-between gap-2 my-2">
          <section className="bg-white flex-1 text-center rounded-md p-2 max-w-72">
            <div className="m-auto rounded-full size-12 flex items-center justify-center bg-sky-100">
              <BookOpen className="size-6 text-blue-600" />
            </div>
            <header className="text-sm md:text-lg font-semibold">
              JLPT-focused
            </header>
            <p className="md:text-sm text-muted-foreground text-xs">
              Curated vocabulary for N5 - N1 with kanji, readings, and example
              sentences
            </p>
          </section>
          <section className="bg-white flex-1 text-center rounded-md p-2 max-w-64">
            <div className="m-auto rounded-full size-12 flex items-center justify-center bg-emerald-100">
              <ChartColumn className="size-6 text-green-600" />
            </div>
            <header className="text-sm md:text-lg font-semibold">
              Track your progress
            </header>
            <p className="text-xs md:text-sm text-muted-foreground">
              See your learning history and focus on what you need to review
            </p>
          </section>
          <section className="bg-white flex-1 text-center rounded-md p-2 max-w-64">
            <div className="m-auto rounded-full size-12 flex items-center justify-center bg-amber-100">
              <Zap className="size-6 text-yellow-600" />
            </div>
            <header className="text-sm md:text-lg font-semibold">
              Study smarter
            </header>
            <p className="md:text-sm text-xs text-muted-foreground">
              Multiple study modes including review, test, and custom decks
            </p>
          </section>
          <section className="bg-white flex-1 text-center rounded-md p-2 max-w-64">
            <div className="m-auto rounded-full size-12 flex items-center justify-center bg-rose-100">
              <Heart className="size-6 text-red-600" />
            </div>
            <header className="text-sm md:text-lg font-semibold">
              Beautiful and simple
            </header>
            <p className="md:text-sm text-xs text-muted-foreground">
              A clean, focused interface designed for an enjoyable learning
              experience
            </p>
          </section>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
