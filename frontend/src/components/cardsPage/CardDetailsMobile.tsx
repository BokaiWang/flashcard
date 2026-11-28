import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { CardSource } from "@/types";
import type { ReactNode } from "react";
import SourceBadge from "@/components/common/SourceBadge";

interface CardDetailsMobileProps {
  open: boolean;
  source: CardSource;
  children: ReactNode;
  actions?: ReactNode;
  onOpenChange: (open: boolean) => void;
}

const CardDetailsMobile = ({
  open,
  source,
  children,
  actions,
  onOpenChange,
}: CardDetailsMobileProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent
      side="bottom"
      className="max-h-[calc(100dvh-0.5rem)] gap-0 overflow-hidden rounded-t-2xl p-0 data-[side=bottom]:h-[calc(100dvh-0.5rem)]"
    >
      <SheetHeader className="flex-row items-center gap-2 border-b px-4 py-4 pr-12 text-left">
        <SheetTitle className="text-lg font-semibold">Card Details</SheetTitle>
        <SourceBadge source={source} />
      </SheetHeader>
      {children}
      {actions && (
        <SheetFooter className="mt-0 grid grid-cols-2 gap-3 border-t bg-background p-3">
          {actions}
        </SheetFooter>
      )}
    </SheetContent>
  </Sheet>
);

export default CardDetailsMobile;
