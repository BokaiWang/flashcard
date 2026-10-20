import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Menu } from "lucide-react";

const LandingPageMenu = () => {
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <div className="md:hidden flex justify-end sticky top-0">
              <Button variant="ghost">
                <Menu />
              </Button>
            </div>
          }
        />
        <DropdownMenuContent
          align="end"
          className={"flex flex-col justify-end w-fit bg-white"}
        >
          <DropdownMenuItem
            render={<Button className={"w-full"}>Sign up</Button>}
          />
          <DropdownMenuItem
            render={
              <Button variant={"ghost"} className={"w-full"}>
                Sign in
              </Button>
            }
          />
          <DropdownMenuItem
            render={
              <Button variant={"ghost"} className={"w-full"}>
                Continue as guest
              </Button>
            }
          />
        </DropdownMenuContent>
      </DropdownMenu>
      <nav className="hidden sticky top-0 bg-white p-2 md:flex justify-end gap-2 ">
        <Button variant={"ghost"}>Continue as guest</Button>
        <Button variant={"secondary"}>Sign in</Button>
        <Button>Sign up</Button>
      </nav>
    </>
  );
};

export default LandingPageMenu;
