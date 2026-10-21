import { ButtonActions } from "@/data/landingPage.constants";
import { Button } from "./ui/button";

const FooterSection = () => {
  const sortedButtonActions = ButtonActions.toSorted((a, b) => {
    const order = ["Continue as guest", "Sign up", "Sign in"];

    return order.indexOf(a.action) - order.indexOf(b.action);
  });
  return (
    <section className="flex flex-col justify-center items-center gap-1">
      <header>Ready to start learning Japanese?</header>
      <p className="text-muted-foreground">
        Jump in as a guest, or create an account to unlock all features
      </p>
      <div className="my-4 flex gap-2">
        {sortedButtonActions.map(({ iconComponent: Icon, action, primary }) => (
          <Button
            key={action}
            variant={primary ? "default" : "outline"}
            className={"py-5 px-3"}
          >
            <Icon className="mr-1 size-4" />
            <div className="flex flex-col items-start">
              <p className="font-semibold">{action}</p>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default FooterSection;
