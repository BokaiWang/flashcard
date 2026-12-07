import { verifyEmail } from "@/apiServices/user.apiServices";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { routes } from "@/routes.constants";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Link, useSearchParams } from "react-router";

const VerifyEmailPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const verification = useMutation({
    mutationFn: verifyEmail,
    gcTime: 0,
    onSuccess: () => setSearchParams({}, { replace: true }),
  });
  const invalidLink =
    !/^[A-Za-z0-9_-]{43}$/.test(token) ||
    (isAxiosError(verification.error) &&
      verification.error.response?.status === 400);

  return (
    <Card className="mx-4 w-full max-w-md bg-violet-200/50">
      <meta name="referrer" content="no-referrer" />
      <CardHeader>
        <h1 className="text-2xl font-semibold">
          {verification.isSuccess ? "Email verified" : "Verify your email"}
        </h1>
        {verification.isSuccess ? (
          <CardDescription role="status">You can now sign in.</CardDescription>
        ) : invalidLink ? (
          <CardDescription role="alert">
            This verification link is invalid or expired. Go to sign in to
            request a new one if you still need to verify.
          </CardDescription>
        ) : (
          <CardDescription>
            Confirm your Flashcard email address.
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {verification.isSuccess || invalidLink ? (
          <Link
            to={routes.signInPage}
            className={buttonVariants({ className: "min-h-11" })}
          >
            Go to sign in
          </Link>
        ) : (
          <>
            <Button
              type="button"
              className="min-h-11"
              disabled={verification.isPending}
              onClick={() => verification.mutate(token)}
            >
              {verification.isPending ? "Verifying…" : "Verify email"}
            </Button>
            {verification.isError && (
              <p role="alert" className="text-sm text-destructive">
                We couldn’t verify your email. Please try again.
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default VerifyEmailPage;
