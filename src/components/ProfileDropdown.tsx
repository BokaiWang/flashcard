import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { UserRound, ChevronDown } from "lucide-react";
import { Spinner } from "./ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { signOut } from "@/apiServices/user.apiServices";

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
              <p className="hidden md:block">{`${user?.firstName} ${user?.lastName}`}</p>
              <ChevronDown className="hidden md:block" />
            </Button>
          }
        />
        <DropdownMenuContent className="w-fit p-3">
          <DropdownMenuGroup
            className={
              "flex justify-center items-center gap-2 focus:bg-inherit!"
            }
          >
            <div>
              <UserRound />
            </div>
            <div>
              <p>{`${user?.firstName} ${user?.lastName}`}</p>
              <p className="text-muted-foreground text-sm">{user?.email}</p>
            </div>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem className={"justify-center"}>
              My Profile
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem
              variant="destructive"
              className={"justify-center"}
              onClick={() => signUserOut()}
            >
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProfileDropdown;
