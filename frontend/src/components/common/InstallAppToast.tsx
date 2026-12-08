import { useToastManager } from "@/components/ui/toast";
import { useEffect } from "react";

type InstallAppToastProps = {
  canInstall: boolean;
  install: () => Promise<void>;
  promptFailed: boolean;
};

const InstallAppToast = ({
  canInstall,
  install,
  promptFailed,
}: InstallAppToastProps) => {
  const { add, close } = useToastManager();

  useEffect(() => {
    if (!canInstall && !promptFailed) return;

    const id = canInstall
      ? add({
          title: "Install Kotoba Deck",
          type: "info",
          timeout: 0,
          data: { actionOnMessage: true },
          actionProps: { onClick: install },
        })
      : add({
          title: "Try installing Kotoba Deck from your browser menu.",
          type: "info",
        });

    return () => close(id);
  }, [add, canInstall, close, install, promptFailed]);

  return null;
};

export default InstallAppToast;
