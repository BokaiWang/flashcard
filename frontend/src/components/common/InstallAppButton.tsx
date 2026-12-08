import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
type InstallAppButtonProps = {
  canInstall: boolean;
  install: () => Promise<void>;
  promptFailed: boolean;
};

const InstallAppButton = ({
  canInstall,
  install,
  promptFailed,
}: InstallAppButtonProps) => {
  if (!canInstall) {
    return promptFailed ? (
      <p role="status" className="text-sm text-muted-foreground">
        Try installing Kotoba Deck from your browser menu.
      </p>
    ) : null;
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className="min-h-11"
      onClick={install}
    >
      <Download aria-hidden="true" />
      Install Kotoba Deck
    </Button>
  );
};

export default InstallAppButton;
