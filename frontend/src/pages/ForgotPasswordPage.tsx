import { requestPasswordReset } from "@/apiServices/user.apiServices";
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
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";
import { z } from "zod";

const formSchema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
});

const ForgotPasswordPage = () => {
  const { control, handleSubmit } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });
  const resetRequest = useMutation({ mutationFn: requestPasswordReset });

  return (
    <Card className="mx-4 w-full max-w-md bg-violet-200/50">
      <CardHeader>
        <h1 className="text-2xl font-semibold">Forgot your password?</h1>
        <CardDescription>
          Enter your email address to request a password reset link.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4"
          noValidate
          onSubmit={handleSubmit(({ email }) => resetRequest.mutate(email))}
        >
          <Controller
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <InputComponent
                  {...field}
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  className="min-h-11 border-0 bg-violet-200"
                  required
                  ariaInvalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.error ? "reset-email-error" : undefined
                  }
                />
                {fieldState.error && (
                  <FieldError
                    id="reset-email-error"
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />
          <Button
            type="submit"
            className="min-h-11"
            disabled={resetRequest.isPending}
          >
            {resetRequest.isPending ? "Sending…" : "Send reset link"}
          </Button>
          {resetRequest.isSuccess && (
            <p role="status" className="text-sm text-muted-foreground">
              If an account exists for that email, you’ll receive a reset link.
            </p>
          )}
          {resetRequest.isError && (
            <p role="alert" className="text-sm text-destructive">
              We couldn’t request a reset link. Please try again.
            </p>
          )}
        </form>
        <Link
          to={routes.signInPage}
          className={buttonVariants({
            variant: "link",
            className: "min-h-11 self-center underline",
          })}
        >
          Back to sign in
        </Link>
      </CardContent>
    </Card>
  );
};

export default ForgotPasswordPage;
