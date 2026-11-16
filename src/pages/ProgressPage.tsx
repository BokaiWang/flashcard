import PageHeader from "@/components/common/PageHeader";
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
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import { Skeleton } from "@/components/ui/skeleton";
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

const rangeOptions = [7, 30, 90] as const;
type RangeInDays = (typeof rangeOptions)[number];

const ProgressPage = () => {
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
    <>
      <PageHeader
        title="Progress"
        description={
          <p className="text-muted-foreground">
            Track your learning, analyze your performance, and identify words to
            improve
          </p>
        }
      />
      <div className="p-10">
        <Card>
          <CardHeader>
            <CardTitle>Learning activity</CardTitle>
            <CardDescription>Flashcards reviewed over time</CardDescription>
            <CardAction className="col-span-2 col-start-1 row-start-3 mt-3 w-full justify-self-stretch sm:col-span-1 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:w-auto sm:justify-self-end">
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
                className="w-full rounded-xl border border-primary/20 bg-background p-0.5 sm:w-auto"
              >
                {rangeOptions.map((days) => (
                  <ToggleGroupItem
                    key={days}
                    value={String(days)}
                    aria-label={`Show the last ${days} days`}
                    className="h-9 flex-1 rounded-lg px-4 text-sm font-medium text-foreground hover:bg-primary/5 hover:text-primary aria-pressed:bg-primary/15 aria-pressed:text-primary sm:min-w-24"
                  >
                    {days} days
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </CardAction>
          </CardHeader>
          <CardContent>
            {isPending ? (
              <Skeleton className="h-75 w-full" />
            ) : isError ? (
              <div className="flex h-75 items-center justify-center text-sm text-muted-foreground">
                Learning activity could not be loaded.
              </div>
            ) : (
              <ChartContainer
                config={chartConfig}
                className={`h-75 w-full transition-opacity ${isFetching ? "opacity-60" : ""}`}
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
      </div>
      <div className="p-10 flex gap-6">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Learning breakdown</CardTitle>
          </CardHeader>
          <CardContent>{/* Pie charts */}</CardContent>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Most difficult words</CardTitle>
          </CardHeader>
          <CardContent>{/* Pie charts */}</CardContent>
        </Card>
      </div>
    </>
  );
};

export default ProgressPage;
