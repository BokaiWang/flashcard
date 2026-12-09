import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import InputComponent from "./common/InputComponent";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "./ui/card";
import { Button, buttonVariants } from "./ui/button";
import EmailVerificationDialog from "./EmailVerificationDialog";
import GoogleSignIn from "./common/GoogleSignIn";
import { cn } from "cn";
import { Link } from "react-router";
import { routes } from "@/routes.constants";
import { useMutation } from "@tanstack/react-query";
import { resendVerificationEmail, signUp } from "@/apiServices/user.apiServices";

const formSchema = z.object({
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.email(),
  password: z.string().trim().min(1),
});

type FormValues = z.infer<typeof formSchema>;

const SignUpForm = () => {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  const {
    mutate: signUpUser,
    isPending,
    data: registeredUser,
    variables: signUpInput,
    reset: clearSignUp,
  } = useMutation({
    mutationFn: signUp,
    gcTime: 0,
    onSuccess: () => reset(),
  });

  const submitHandler: SubmitHandler<FormValues> = (formValues) => {
    signUpUser(formValues);
  };

  return (
    <Card className="bg-violet-200/50 m-4 p-3 w-full md:w-1/2">
      <CardTitle className="font-semibold text-2xl text-center">
        Create your account
      </CardTitle>
      <CardDescription className="text-center">
        Save your progress and personalize your Japanese learning journey.
      </CardDescription>
      <CardContent>
        <form id="signUpForm" onSubmit={handleSubmit(submitHandler)}>
          <FieldGroup>
            <Field>
              <Controller
                control={control}
                name="firstName"
                render={({ field, fieldState }) => {
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <InputComponent
                        {...field}
                        label="First Name"
                        aria-invalid={fieldState.invalid}
                        placeholder="John"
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
                name="lastName"
                render={({ field, fieldState }) => {
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <InputComponent
                        {...field}
                        label="Last Name"
                        aria-invalid={fieldState.invalid}
                        placeholder="Doe"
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
            form="signUpForm"
            disabled={isPending}
            className="min-h-11"
          >
            {isPending ? "Creating account…" : "Create account"}
          </Button>
          <GoogleSignIn />
          <Link
            to={routes.signInPage}
            className={buttonVariants({
              variant: "outline",
              className: "min-h-11",
            })}
          >
            Already have an account? Sign in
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
        email={registeredUser?.email ?? null}
        onClose={clearSignUp}
        onResend={
          registeredUser && signUpInput
            ? () =>
                resendVerificationEmail({
                  email: registeredUser.email,
                  password: signUpInput.password,
                })
            : undefined
        }
      />
    </Card>
  );
};

export default SignUpForm;
