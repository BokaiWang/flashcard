import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<unknown>;
};

export default function useInstallPrompt() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(
    null,
  );
  const [promptFailed, setPromptFailed] = useState(false);

  useEffect(() => {
    const onInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
      setPromptFailed(false);
    };
    const onInstalled = () => {
      setInstallPrompt(null);
      setPromptFailed(false);
    };

    window.addEventListener("beforeinstallprompt", onInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!installPrompt) return;

    setInstallPrompt(null);
    try {
      await installPrompt.prompt();
    } catch {
      setPromptFailed(true);
    }
  };

  return { canInstall: installPrompt !== null, install, promptFailed };
}
