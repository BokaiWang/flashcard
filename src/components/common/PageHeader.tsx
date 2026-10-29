import { isEmpty } from "@/helpers";
import type { LucideIcon } from "lucide-react";
import { Button } from "../ui/button";

interface PageHeaderProps {
  title: string;
  japaneseTitle?: string;
  description?: React.ReactNode;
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
  rightAction,
}: PageHeaderProps) => {
  const { onClick, actionTitle, actionIcon: ActionIcon } = rightAction ?? {};

  return (
    <div className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-[url(/image/background.png)]" />
      <div className="flex items-center justify-between">
        <div className="p-5 flex flex-col gap-4">
          <p className="flex gap-4">
            <span className="font-semibold text-4xl">{title}</span>
            {!isEmpty(japaneseTitle) && (
              <span className="text-4xl">{japaneseTitle}</span>
            )}
          </p>
          {!isEmpty(description) && description}
        </div>
        <div className="mr-10">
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
