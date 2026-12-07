import { resetPassword } from "@/apiServices/user.apiServices";
import InputComponent from "@/components/common/InputComponent";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Field, FieldError } from "@/components/ui/field";
import { routes } from "@/routes.constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Controller, useForm } from "react-hook-form";
import { Link, useSearchParams } from "react-router";
import { z } from "zod";

const formSchema = z
  .object({
    password: z
      .string()
      .trim()
      .refine((password) => {
        const length = [...password].length;
        return length >= 8 && length <= 128;
      }, "Use between 8 and 128 characters."),
    confirmPassword: z.string().trim(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    path: ["confirmPassword"],
    message: "The passwords must match.",
  });

const fields = [
  { name: "password", label: "New password" },
  { name: "confirmPassword", label: "Confirm new password" },
] as const;

const ResetPasswordPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const { control, handleSubmit, reset } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  const resetRequest = useMutation({
    mutationFn: resetPassword,
    gcTime: 0,
    onSuccess: () => {
      reset();
      setSearchParams({}, { replace: true });
    },
  });
  const invalidLink =
    !/^[A-Za-z0-9_-]{43}$/.test(token) ||
    (isAxiosError<{ message?: unknown }>(resetRequest.error) &&
      resetRequest.error.response?.status === 400 &&
      typeof resetRequest.error.response.data?.message === "string");

  return (
    <Card className="mx-4 w-full max-w-md bg-violet-200/50">
      <meta name="referrer" content="no-referrer" />
      <CardHeader>
        <h1 className="text-2xl font-semibold">
          {resetRequest.isSuccess ? "Password reset" : "Reset your password"}
        </h1>
        {resetRequest.isSuccess ? (
          <CardDescription role="status">
            Sign in with your new password.
          </CardDescription>
        ) : invalidLink ? (
          <CardDescription role="alert">
            This reset link is invalid or expired. Request a new link to
            continue.
          </CardDescription>
        ) : (
          <CardDescription>
            Choose a new password for your account.
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {resetRequest.isSuccess || invalidLink ? (
          <Link
            to={
              resetRequest.isSuccess
                ? routes.signInPage
                : routes.forgotPasswordPage
            }
            className={buttonVariants({ className: "min-h-11" })}
          >
            {resetRequest.isSuccess ? "Go to sign in" : "Request a new link"}
          </Link>
        ) : (
          <form
            className="grid gap-4"
            noValidate
            onSubmit={handleSubmit(({ password }) =>
              resetRequest.mutate({ token, password }),
            )}
          >
            {fields.map(({ name, label }) => (
              <Controller
                key={name}
                control={control}
                name={name}
                render={({ field, fieldState }) => {
                  const errorId = `reset-${name}-error`;
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <InputComponent
                        {...field}
                        label={label}
                        type="password"
                        autoComplete="new-password"
                        className="min-h-11 border-0 bg-violet-200"
                        required
                        ariaInvalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.error ? errorId : undefined
                        }
                      />
                      {fieldState.error && (
                        <FieldError id={errorId} errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              />
            ))}
            <Button
              type="submit"
              className="min-h-11"
              disabled={resetRequest.isPending}
            >
              {resetRequest.isPending ? "Resetting…" : "Reset password"}
            </Button>
            {resetRequest.isError && (
              <p role="alert" className="text-sm text-destructive">
                We couldn't reset your password. Please try again.
              </p>
            )}
          </form>
        )}
      </CardContent>
    </Card>
  );
};

export default ResetPasswordPage;
