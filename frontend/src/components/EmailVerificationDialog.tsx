import { routes } from "@/routes.constants";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Button, buttonVariants } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

const RESEND_COOLDOWN_SECONDS = 60;

type EmailVerificationDialogProps = {
  email: string | null;
  onClose: () => void;
  onResend?: () => Promise<void>;
  onSignInPage?: boolean;
};

const EmailVerificationDialog = ({
  email,
  onClose,
  onResend,
  onSignInPage = false,
}: EmailVerificationDialogProps) => {
  const [nextResendAt, setNextResendAt] = useState(0);
  const [now, setNow] = useState(Date.now);
  const secondsRemaining = Math.max(0, Math.ceil((nextResendAt - now) / 1000));
  const countdown = `${Math.floor(secondsRemaining / 60)}:${String(
    secondsRemaining % 60,
  ).padStart(2, "0")}`;

  useEffect(() => {
    if (email === null || nextResendAt === 0) return;

    const interval = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      if (currentTime >= nextResendAt) window.clearInterval(interval);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [email, nextResendAt]);

  const startResendCooldown = () => {
    const currentTime = Date.now();
    setNextResendAt(currentTime + RESEND_COOLDOWN_SECONDS * 1000);
    setNow(currentTime);
  };

  const resend = useMutation({ mutationFn: onResend, gcTime: 0 });
  const isOnCooldown =
    isAxiosError(resend.error) && resend.error.response?.status === 429;

  return (
    <Dialog
      open={email !== null}
      onOpenChange={(open) => {
        if (!open) {
          resend.reset();
          setNextResendAt(0);
          onClose();
        }
      }}
    >
      <DialogContent className="motion-reduce:transition-none">
        <DialogHeader className="pr-8">
          <DialogTitle>Check your inbox</DialogTitle>
          <DialogDescription>
            Open the verification link for{" "}
            <strong className="wrap-anywhere font-medium text-foreground">
              {email}
            </strong>
            , then come back to sign in.
          </DialogDescription>
        </DialogHeader>
        {resend.isSuccess && (
          <p role="status" className="text-sm text-muted-foreground">
            Resend request accepted. Check your inbox.
          </p>
        )}
        {resend.isError && (!isOnCooldown || secondsRemaining > 0) && (
          <p role="alert" className="text-sm text-destructive">
            {isOnCooldown
              ? "Wait a minute between requests, then try again."
              : "Couldn't resend the verification email. Please try again."}
          </p>
        )}
        <DialogFooter className="sm:items-center">
          <div className="flex flex-wrap items-center gap-x-1.5">
            <p className="text-sm text-muted-foreground">
              Didn't receive the link?
            </p>
            <Button
              type="button"
              variant="link"
              className="min-h-11 px-0 underline"
              disabled={!onResend || resend.isPending || secondsRemaining > 0}
              onClick={() => {
                startResendCooldown();
                resend.mutate(undefined, {
                  onError: (error) => {
                    if (isAxiosError(error) && error.response?.status === 429) {
                      startResendCooldown();
                    }
                  },
                });
              }}
            >
              {resend.isPending ? "Sending…" : "Resend"}
            </Button>
            {secondsRemaining > 0 && (
              <span
                role="timer"
                className="text-sm text-muted-foreground tabular-nums"
              >
                <span className="sr-only">Resend available in </span>
                {countdown}
              </span>
            )}
          </div>
          {onSignInPage ? (
            <DialogClose render={<Button className="min-h-11" />}>
              Back to sign in
            </DialogClose>
          ) : (
            <Link
              to={routes.signInPage}
              className={buttonVariants({ className: "min-h-11" })}
              replace
            >
              Go to sign in
            </Link>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EmailVerificationDialog;
