import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import useLearningActivity from "@/hooks/useLearningActivity";
import {
  eachDayOfInterval,
  format,
  startOfDay,
  subDays,
} from "date-fns";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const chartConfig = {
  flashcards: {
    label: "Flashcards reviewed",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const rangeOptions = [1, 7, 14] as const;
type RangeInDays = (typeof rangeOptions)[number];

const LearningActivity = () => {
  const [rangeInDays, setRangeInDays] = useState<RangeInDays>(7);
  const startDate = useMemo(
    () => startOfDay(subDays(new Date(), rangeInDays - 1)),
    [rangeInDays],
  );
  const {
    data: learningActivity = [],
    isError,
    isFetching,
    isPending,
  } = useLearningActivity(startDate);

  const chartData = useMemo(() => {
    const flashcardsByDay = learningActivity.reduce<Map<string, number>>(
      (totals, activity) => {
        const day = format(new Date(activity.studiedAt), "yyyy-MM-dd");
        totals.set(day, (totals.get(day) ?? 0) + activity.flashcardsCount);
        return totals;
      },
      new Map(),
    );

    return eachDayOfInterval({ start: startDate, end: new Date() }).map(
      (date) => {
        const day = format(date, "yyyy-MM-dd");
        return {
          day,
          label: format(date, rangeInDays === 7 ? "EEE" : "MMM d"),
          flashcards: flashcardsByDay.get(day) ?? 0,
        };
      },
    );
  }, [learningActivity, rangeInDays, startDate]);

  return (
    <Card className="min-w-0 max-w-full [--card-spacing:--spacing(4)] md:[--card-spacing:--spacing(6)]">
      <CardHeader className="min-w-0">
        <CardTitle>Learning activity</CardTitle>
        <CardDescription>Flashcards reviewed over time</CardDescription>
        <CardAction className="col-span-2 col-start-1 row-start-3 mt-2 min-w-0 w-full max-w-full justify-self-stretch md:col-span-1 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:w-auto md:justify-self-end">
          <ToggleGroup
            aria-label="Learning activity date range"
            value={[String(rangeInDays)]}
            onValueChange={(values) => {
              const value = Number(values[0]);
              if (rangeOptions.includes(value as RangeInDays)) {
                setRangeInDays(value as RangeInDays);
              }
            }}
            spacing={1}
            className="min-w-0 w-full max-w-full rounded-xl border border-primary/20 bg-background p-0.5 md:w-auto"
          >
            {rangeOptions.map((days) => (
              <ToggleGroupItem
                key={days}
                value={String(days)}
                aria-label={`Show the last ${days} ${days === 1 ? "day" : "days"}`}
                className="h-9 flex-1 rounded-lg px-2 text-xs font-medium text-foreground hover:bg-primary/5 hover:text-primary aria-pressed:bg-primary/15 aria-pressed:text-primary md:min-w-24 md:px-4 md:text-sm"
              >
                {days} {days === 1 ? "day" : "days"}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent className="min-w-0 overflow-hidden">
        {isPending ? (
          <Skeleton className="h-56 w-full md:h-75" />
        ) : isError ? (
          <div className="flex h-56 items-center justify-center text-sm text-muted-foreground md:h-75">
            Learning activity could not be loaded.
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className={`h-56 min-w-0 w-full max-w-full overflow-hidden transition-opacity md:h-75 ${isFetching ? "opacity-60" : ""}`}
          >
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                interval={rangeInDays === 7 ? 0 : "preserveStartEnd"}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent />}
              />
              <Bar
                dataKey="flashcards"
                fill="var(--color-flashcards)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default LearningActivity;
