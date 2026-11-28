import {
  Card,
  CardContent,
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
import useDashboard from "@/hooks/useDashboard";
import { RefreshCcw } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";

const chartConfig = {
  mastered: {
    label: "Mastered",
    color: "var(--chart-4)",
  },
  familiar: {
    label: "Familiar",
    color: "var(--chart-1)",
  },
  unknown: {
    label: "Unknown",
    color: "var(--destructive)",
  },
} satisfies ChartConfig;

const LearningBreakdown = () => {
  const { data: dashboard, isError, isPending } = useDashboard();
  const overview = dashboard?.learningOverview;

  const chartData = [
    {
      state: "mastered",
      count: overview?.mastered ?? 0,
      fill: "var(--chart-4)",
    },
    {
      state: "familiar",
      count: overview?.familiar ?? 0,
      fill: "var(--chart-1)",
    },
    {
      state: "unknown",
      count: overview?.unknown ?? 0,
      fill: "var(--destructive)",
    },
  ];
  const total = chartData.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="min-w-0 w-full flex-1 [--card-spacing:--spacing(4)] md:[--card-spacing:--spacing(6)]">
      <CardHeader className="flex flex-row items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary md:size-11 md:rounded-xl">
          <RefreshCcw className="size-5 md:size-6" aria-hidden="true" />
        </div>
        <CardTitle className="text-base font-semibold md:text-lg">
          Learning breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="min-w-0 overflow-hidden">
        {isPending ? (
          <Skeleton className="h-56 w-full" />
        ) : isError ? (
          <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
            Learning breakdown could not be loaded.
          </div>
        ) : (
          <div className="flex min-w-0 flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
            <ChartContainer
              config={chartConfig}
              className="aspect-square h-32 w-32 shrink-0 md:h-52 md:w-52"
            >
              <PieChart accessibilityLayer>
                <ChartTooltip
                  content={<ChartTooltipContent hideLabel nameKey="state" />}
                />
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="state"
                  innerRadius="58%"
                  outerRadius="88%"
                  stroke="var(--card)"
                  strokeWidth={2}
                >
                  <Label
                    content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        return (
                          <text
                            x={viewBox.cx}
                            y={viewBox.cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy ?? 0) - 7}
                              className="fill-foreground text-2xl font-bold md:text-3xl"
                            >
                              {total}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy ?? 0) + 17}
                              className="fill-muted-foreground text-xs md:text-sm"
                            >
                              Words
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>

            <div className="grid min-w-0 w-full max-w-xs flex-1 gap-3 md:max-w-64 md:gap-5">
              {chartData.map(({ state, count, fill }) => {
                const percentage = total
                  ? Math.round((count / total) * 100)
                  : 0;

                return (
                  <div
                    key={state}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-2 md:gap-3"
                  >
                    <span
                      className="size-2.5 rounded-full md:size-3"
                      style={{ backgroundColor: fill }}
                    />
                    <span className="truncate text-xs font-medium md:text-sm">
                      {chartConfig[state as keyof typeof chartConfig].label}
                    </span>
                    <span className="whitespace-nowrap text-xs font-medium tabular-nums md:text-sm">
                      {percentage}% ({count})
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LearningBreakdown;
