import axiosInstance from "@/apiServices/apiInstance";
import googleLogo from "@/assets/google-g.png";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router";

const messages = {
  account:
    "Use a Gmail or Google Workspace account. If you already registered with that email, verify it in Kotoba Deck first.",
  cancelled: "Google sign-in was cancelled.",
  failed: "Google sign-in couldn't be completed. Please try again.",
  unavailable: "Google sign-in is unavailable right now.",
};

const GoogleSignIn = () => {
  const [params] = useSearchParams();
  const error = params.get("google");
  const message =
    error && Object.hasOwn(messages, error)
      ? messages[error as keyof typeof messages]
      : undefined;

  if (import.meta.env.VITE_GOOGLE_SIGN_IN_ENABLED !== "true") return null;

  return (
    <>
      {message && (
        <p role="alert" className="text-sm text-destructive">
          {message}
        </p>
      )}
      <Button
        variant="ghost"
        nativeButton={false}
        render={
          <a
            href={axiosInstance.getUri({ url: "/auth/oidc/google/login" })}
            role="link"
          />
        }
        className="min-h-11 gap-2.5 border-[#747775] bg-white px-3 text-[#1f1f1f] hover:bg-[#f8f9fa]"
      >
        <img
          src={googleLogo}
          alt=""
          className="h-[18px] w-[18px] object-contain"
        />
        Continue with Google
      </Button>
    </>
  );
};

export default GoogleSignIn;
