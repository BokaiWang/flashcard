import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserRound, ChevronDown } from "lucide-react";

const ProfileDropdown = () => {
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" className="rounded-full">
              <UserRound />
              <p className="hidden md:block">Joeasdgasrhbresb</p>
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
              <p>Joeasdgasrhbresb Doe</p>
              <p className="text-muted-foreground text-sm">joe@exmple.com</p>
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
              onClick={() => console.log("Clicked!")}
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
