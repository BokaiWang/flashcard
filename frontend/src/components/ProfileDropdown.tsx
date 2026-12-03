import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useCurrentUser from "@/hooks/useCurrentUser";
import { UserRound, ChevronDown } from "lucide-react";
import { Spinner } from "./ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router";
import { signOut } from "@/apiServices/user.apiServices";
import { routes } from "@/routes.constants";
import { cn } from "cn";

const ProfileDropdown = () => {
  const { data: user, isLoading } = useCurrentUser();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: signUserOut } = useMutation({
    mutationFn: signOut,
    onSuccess: async () => {
      queryClient.clear();
      navigate("/sign-in");
    },
  });

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" className="rounded-full">
              <UserRound />
              <p className="hidden md:block">
                {user ? `${user.firstName} ${user.lastName}` : "Guest"}
              </p>
              <ChevronDown className="hidden md:block" />
            </Button>
          }
        />
        <DropdownMenuContent className="w-52 p-3">
          <DropdownMenuGroup
            className={
              "flex justify-center items-center gap-2 focus:bg-inherit!"
            }
          >
            <div>
              <UserRound />
            </div>
            <div>
              <p>{user ? `${user.firstName} ${user.lastName}` : "Guest"}</p>
              <p className="text-muted-foreground text-sm">
                {user ? user.email : "You're browsing as a guest"}
              </p>
            </div>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {user ? (
              <DropdownMenuItem
                onClick={() => navigate(routes.accountSettingsPage)}
                className={"justify-center"}
              >
                Account settings
              </DropdownMenuItem>
            ) : (
              <div className="flex flex-col items-center gap-3 p-3">
                <p className="text-sm text-muted-foreground">
                  Save your learning progress and access it across devices
                </p>

                <Link
                  to={routes.signUpPage}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "w-full",
                  )}
                >
                  Create an account
                </Link>
              </div>
            )}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {user ? (
              <DropdownMenuItem
                variant={user ? "destructive" : "default"}
                className={"justify-center"}
                onClick={() => signUserOut()}
              >
                Sign Out
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem
                variant={user ? "destructive" : "default"}
                className={"justify-center"}
                onClick={() => navigate(routes.signInPage)}
              >
                Sign In
              </DropdownMenuItem>
            )}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProfileDropdown;
