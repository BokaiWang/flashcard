import { isEmpty } from "@/helpers";
import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import { Button } from "../ui/button";

interface PageHeaderProps {
  title: string;
  japaneseTitle?: string;
  description?: React.ReactNode;
  titleTrailing?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  titleClassName?: string;
  rightAction?: {
    onClick: (params: unknown) => void;
    actionTitle: string;
    actionIcon: LucideIcon;
  };
}

const PageHeader = ({
  title,
  japaneseTitle,
  description,
  titleTrailing,
  actions,
  className,
  titleClassName,
  rightAction,
}: PageHeaderProps) => {
  const { onClick, actionTitle, actionIcon: ActionIcon } = rightAction ?? {};

  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <div className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-[url(/image/background.png)]" />
      <div className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex items-center gap-2">
              <p className="flex min-w-0 gap-4">
                <span
                  className={cn(
                    "truncate text-4xl font-semibold",
                    titleClassName,
                  )}
                >
                  {title}
                </span>
                {!isEmpty(japaneseTitle) && (
                  <span className="text-4xl">{japaneseTitle}</span>
                )}
              </p>
              {titleTrailing}
            </div>
            {!isEmpty(description) && description}
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3 md:justify-end">
          {actions}
          {rightAction && ActionIcon && (
            <Button variant={"outline"} size={"lg"} onClick={onClick}>
              <div className="p-1 flex items-center gap-2">
                <div>
                  <ActionIcon />
                </div>
                <span>{actionTitle}</span>
              </div>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
