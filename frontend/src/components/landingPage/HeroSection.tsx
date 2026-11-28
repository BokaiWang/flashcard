import { Badge } from "../ui/badge";
import { Sprout } from "lucide-react";
import { buttonVariants } from "../ui/button";
import { cn } from "cn";
import { ButtonActions, SignIn, SignUp } from "@/data/landingPage.constants";
import { Link } from "react-router";
import { routes } from "@/routes.constants";

const HeroSection = () => {
  return (
    <div>
      <div className="flex flex-col h-fit md:flex-row gap-3">
        <div className="">
          <Badge className="bg-emerald-100 text-black">
            <Sprout className="text-emerald-500 size-24" />
            Learn・Practice・Remember
          </Badge>
          <h1 className="text-5xl font-bold">
            Learn Japanese, <span className="text-primary">one card</span> at a
            time
          </h1>
          <p className="text-muted-foreground">
            Study JLPT N5-N1 vocabulary with beautiful flashcards. Track your
            progress, review smarter, and build real Japanese skills.
          </p>
          <div className="flex flex-col md:flex-row gap-3">
            {ButtonActions.map(
              ({ iconComponent: Icon, action, hint, primary }) => (
                <Link
                  key={action}
                  to={
                    action === SignUp
                      ? routes.signUpPage
                      : action === SignIn
                        ? routes.signInPage
                        : routes.homePage
                  }
                  className={cn(
                    buttonVariants({
                      variant: primary ? "default" : "outline",
                    }),
                    "py-7 px-4",
                  )}
                >
                  <Icon className="mr-3 size-6" />
                  <div className="flex flex-col items-start">
                    <p className="font-semibold">{action}</p>
                    <p
                      className={cn(
                        "text-muted-foreground text-xs",
                        primary && "text-white",
                      )}
                    >
                      {hint}
                    </p>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
        <div className="w-5/6 h-60 hidden md:flex" />
      </div>
    </div>
  );
};

export default HeroSection;
