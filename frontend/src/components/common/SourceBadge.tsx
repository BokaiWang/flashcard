import { Layers3, UserRound } from "lucide-react";
import { Badge } from "../ui/badge";
import type { CardSource } from "@/types";

const SourceBadge = ({ source }: { source: CardSource | "My Deck" }) => (
  <Badge
    variant="secondary"
    className={
      source !== "System"
        ? "gap-1 bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200"
        : "gap-1 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
    }
  >
    {source === "System" ? (
      <Layers3 className="size-3.5" />
    ) : (
      <UserRound className="size-3.5" />
    )}
    {source}
  </Badge>
);

export default SourceBadge;
