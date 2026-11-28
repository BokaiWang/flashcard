import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

interface LoadingDialogProps {
  open: boolean;
  message?: string;
}

const LoadingDialog = ({
  open,
  message = "Loading…",
}: LoadingDialogProps) => (
  <Dialog open={open} disablePointerDismissal>
    <DialogContent
      showCloseButton={false}
      className="max-w-xs justify-items-center py-8 text-center"
    >
      <Spinner className="size-8 text-primary" aria-hidden="true" />
      <DialogTitle>{message}</DialogTitle>
    </DialogContent>
  </Dialog>
);

export default LoadingDialog;
