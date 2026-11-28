import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CardSource } from "@/types";
import type { ReactNode } from "react";
import SourceBadge from "@/components/common/SourceBadge";

interface CardDetailsDesktopProps {
  open: boolean;
  source: CardSource;
  children: ReactNode;
  actions?: ReactNode;
  onOpenChange: (open: boolean) => void;
}

const CardDetailsDesktop = ({
  open,
  source,
  children,
  actions,
  onOpenChange,
}: CardDetailsDesktopProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl p-0">
      <DialogHeader className="flex-row items-center gap-3 border-b px-7 py-5 pr-14 text-left">
        <DialogTitle className="text-2xl">Card Details</DialogTitle>
        <SourceBadge source={source} />
      </DialogHeader>
      {children}
      {actions && (
        <DialogFooter className="flex gap-3 border-t bg-background px-6 py-4">
          {actions}
        </DialogFooter>
      )}
    </DialogContent>
  </Dialog>
);

export default CardDetailsDesktop;
