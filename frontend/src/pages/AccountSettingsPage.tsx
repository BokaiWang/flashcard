import usePageTitle from "@/hooks/usePageTitle";
import {
  updateAccountProfile,
} from "@/apiServices/user.apiServices";
import PageHeader from "@/components/common/PageHeader";
import ContentContainer from "@/components/ContentContainer";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import useCurrentUser from "@/hooks/useCurrentUser";
import { routes } from "@/routes.constants";
import type { AccountProfile } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { ArrowLeft, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { z } from "zod";

const profileSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your last name."),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
});

const profileFields = [
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Email address", autoComplete: "email" },
] as const;

function ProfileForm({ profile }: { profile: AccountProfile }) {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
    },
  });

  const save = useMutation({
    mutationFn: (values: z.infer<typeof profileSchema>) =>
      updateAccountProfile(profile.id, values),
    onSuccess: (updatedProfile) => {
      reset({
        firstName: updatedProfile.firstName,
        lastName: updatedProfile.lastName,
        email: updatedProfile.email,
      });
      queryClient.setQueryData(["currentUser"], updatedProfile);
    },
  });

  return (
    <Card aria-labelledby="profile-heading">
      <CardHeader className="border-b">
        <h2 id="profile-heading" className="text-lg font-semibold">
          Personal information
        </h2>
        <CardDescription>
          Your name appears in the app. Use your email address to sign in.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          noValidate
          className="space-y-6"
          onSubmit={handleSubmit((values) => save.mutate(values))}
        >
          <fieldset
            disabled={save.isPending}
            className="grid min-w-0 gap-4 sm:grid-cols-2"
          >
            {profileFields.map(({ name, label, autoComplete }) => {
              const isEmail = name === "email";
              const error = errors[name];
              const inputId = `account-${name}`;
              return (
                <Field
                  key={name}
                  className={isEmail ? "sm:col-span-2" : undefined}
                  data-invalid={Boolean(error)}
                >
                  <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
                  <Input
                    {...register(name)}
                    id={inputId}
                    type={isEmail ? "email" : "text"}
                    autoComplete={autoComplete}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                  />
                  {error && (
                    <FieldError id={`${inputId}-error`} errors={[error]} />
                  )}
                </Field>
              );
            })}
          </fieldset>
          <div className="flex flex-wrap items-center gap-3 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={!isDirty || save.isPending}
              onClick={() => {
                reset();
                save.reset();
              }}
            >
              Discard changes
            </Button>
            <Button type="submit" disabled={!isDirty || save.isPending}>
              {save.isPending ? "Saving…" : "Save changes"}
            </Button>
            {save.isSuccess && !isDirty && (
              <p role="status" className="text-sm text-muted-foreground">
                Changes saved.
              </p>
            )}
            {save.isError && (
              <p role="alert" className="text-sm text-destructive">
                Couldn’t save your changes. Check your details and try again.
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

const AccountSettingsPage = () => {
  usePageTitle("Account settings");
  const { data: profile, error, isPending, refetch } = useCurrentUser();
  const isGuest =
    !profile &&
    (!error || (isAxiosError(error) && error.response?.status === 401));

  return (
    <>
      <PageHeader
        title="Account settings"
        titleClassName="text-2xl md:text-4xl"
        description={
          <p className="text-muted-foreground">
            Manage your profile and sign-in email.
          </p>
        }
      />
      <ContentContainer className="grid min-w-0 gap-5">
        <Link
          to={routes.homePage}
          className={buttonVariants({
            variant: "ghost",
            className: "justify-self-start",
          })}
        >
          <ArrowLeft aria-hidden="true" />
          Back to Home
        </Link>
        {isPending ? (
          <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <p role="status" className="sr-only">
              Loading account settings…
            </p>
            <Skeleton className="h-44" />
            <Skeleton className="h-80" />
          </div>
        ) : profile ? (
          <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <Card>
              <CardContent>
                <div className="mb-1 grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                  <UserRound aria-hidden="true" className="size-6" />
                </div>
                <div className="min-w-0">
                  <p className="wrap-break-word text-base font-semibold">
                    {profile.firstName} {profile.lastName}
                  </p>
                  <p className="wrap-break-word text-muted-foreground">
                    {profile.email}
                  </p>
                </div>
              </CardContent>
            </Card>
            <ProfileForm key={profile.id} profile={profile} />
          </div>
        ) : (
          <Card>
            <CardContent className="items-start">
              {isGuest ? (
                <>
                  <p>Sign in to manage your account settings.</p>
                  <Link to={routes.signInPage} className={buttonVariants()}>
                    Sign in
                  </Link>
                </>
              ) : (
                <>
                  <p role="alert">Couldn't load your account settings.</p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => void refetch()}
                  >
                    Try again
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        )}
      </ContentContainer>
    </>
  );
};

export default AccountSettingsPage;
