import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button, buttonVariants } from "../ui/button";
import { Menu } from "lucide-react";
import { Link } from "react-router";
import { cn } from "cn";
import { routes } from "@/routes.constants";

const LandingPageMenu = () => {
  return (
    <>
      <div className="md:hidden flex justify-end sticky top-0 z-50 bg-white">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline">
                <Menu />
              </Button>
            }
          />
          <DropdownMenuContent
            align="end"
            className={"flex flex-col justify-end w-fit bg-white"}
          >
            <DropdownMenuItem
              className={"focus:bg-primary/80! focus:text-primary-foreground!"}
              render={
                <Link
                  to={routes.signUpPage}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "w-full",
                  )}
                >
                  Sign up
                </Link>
              }
            />
            <DropdownMenuItem
              render={
                <Link
                  to={routes.signInPage}
                  className={cn(buttonVariants({ variant: "ghost" }), "w-full")}
                >
                  Sign in
                </Link>
              }
            />
            <DropdownMenuItem
              render={
                <Link
                  to={routes.homePage}
                  className={cn(buttonVariants({ variant: "ghost" }), "w-full")}
                >
                  Continue as guest
                </Link>
              }
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <nav className="hidden sticky top-0 z-50 bg-white p-2 md:flex justify-end gap-2">
        <Link
          to={routes.homePage}
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          Continue as guest
        </Link>
        <Link
          to={routes.signInPage}
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          Sign in
        </Link>
        <Link
          to={routes.signUpPage}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          Sign up
        </Link>
      </nav>
    </>
  );
};

export default LandingPageMenu;
