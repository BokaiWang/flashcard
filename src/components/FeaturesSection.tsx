import { cn } from "cn";
import { BookOpen, ChartColumn, Heart, Zap } from "lucide-react";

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
    title: "Beautiful and simple",
    iconComponent: Heart,
    iconBgColor: "bg-rose-100",
    iconColor: "text-red-600",
    hint: "A clean, focused interface designed for an enjoyable learning experience",
  },
] as const;

const FeaturesSection = () => {
  return (
    <div className="flex md:justify-between gap-2 my-2">
      {Features.map(
        ({ title, hint, iconComponent: Icon, iconBgColor, iconColor }) => (
          <section
            key={title}
            className="bg-white flex-1 text-center rounded-md p-2 max-w-100"
          >
            <div
              className={cn(
                "m-auto rounded-full size-12 flex items-center justify-center bg-sky-100",
                iconBgColor,
              )}
            >
              <Icon className={cn("size-6", iconColor)} />
            </div>
            <header className="text-sm md:text-xl font-semibold">
              {title}
            </header>
            <p className="md:text-lg text-muted-foreground text-xs">{hint}</p>
          </section>
        ),
      )}
    </div>
  );
};

export default FeaturesSection;
