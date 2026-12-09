import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "./ui/card";
import { Field, FieldError, FieldGroup } from "./ui/field";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import InputComponent from "./common/InputComponent";
import { Button, buttonVariants } from "./ui/button";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { routes } from "@/routes.constants";
import { cn } from "cn";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { resendVerificationEmail, signIn } from "@/apiServices/user.apiServices";
import { isAxiosError } from "axios";
import EmailVerificationDialog from "./EmailVerificationDialog";
import GoogleSignIn from "./common/GoogleSignIn";

const formSchema = z.object({
  email: z.email(),
  password: z.string().trim().min(1),
});

type FormValues = z.infer<typeof formSchema>;

const SignInForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    mutate: signInUser,
    error,
    isPending,
    variables: credentials,
    reset: clearSignIn,
  } = useMutation({
    mutationFn: signIn,
    gcTime: 0,
    onSuccess: (user) => {
      queryClient.setQueryData(["currentUser"], user);
      navigate(routes.homePage, { replace: true });
    },
  });

  const verificationCredentials =
    isAxiosError<{ error?: string }>(error) &&
    error.response?.status === 403 &&
    error.response.data?.error === "email_unverified"
      ? credentials
      : undefined;

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitHandler: SubmitHandler<FormValues> = (formValues) => {
    signInUser(formValues);
  };

  return (
    <Card className="bg-violet-200/50 m-4 p-3 w-full md:w-1/2">
      <CardTitle className="font-semibold text-2xl text-center">
        Welcome back!
      </CardTitle>
      <CardDescription className="text-center">
        Sign in to pick up where you left off
      </CardDescription>
      <CardContent>
        <form id="signInForm" onSubmit={handleSubmit(submitHandler)}>
          <FieldGroup>
            <Field>
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => {
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <InputComponent
                        {...field}
                        label="Email"
                        aria-invalid={fieldState.invalid}
                        placeholder="john@example.com"
                        className={"bg-violet-200 border-0"}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              />
            </Field>
            <Field>
              <Controller
                control={control}
                name="password"
                render={({ field, fieldState }) => {
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <InputComponent
                        {...field}
                        label="Password"
                        aria-invalid={fieldState.invalid}
                        type={"password"}
                        className={"bg-violet-200 border-0"}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              />
              <Link
                to={routes.forgotPasswordPage}
                className={buttonVariants({
                  variant: "link",
                  className: "min-h-11 self-end px-1 underline",
                })}
              >
                Forgot password?
              </Link>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field>
          <Button
            type="submit"
            form="signInForm"
            disabled={isPending}
            className="min-h-11"
          >
            {isPending ? "Signing in…" : "Sign in"}
          </Button>
          <GoogleSignIn />
          <Link
            to={routes.signUpPage}
            className={buttonVariants({
              variant: "outline",
              className: "min-h-11",
            })}
          >
            New here? Create an account
          </Link>
          <div className="flex justify-center items-center">
            <Link
              to={routes.homePage}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "text-xs text-muted-foreground",
              )}
            >
              Continue as guest
            </Link>
            <Link
              to={"/"}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "text-xs text-muted-foreground",
              )}
            >
              Back to landing page
            </Link>
          </div>
        </Field>
      </CardFooter>
      <EmailVerificationDialog
        email={verificationCredentials?.email ?? null}
        onClose={clearSignIn}
        onResend={
          verificationCredentials
            ? () => resendVerificationEmail(verificationCredentials)
            : undefined
        }
        onSignInPage
      />
    </Card>
  );
};

export default SignInForm;
