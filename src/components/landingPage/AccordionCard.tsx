import type { ElementType } from "react";
import { cn } from "cn";
import { Check } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "../ui/badge";
import { buttonVariants } from "../ui/button";

interface Props {
  recommended: boolean;
  iconBgColor: string;
  iconColor: string;
  icon: ElementType;
  title: string;
  hint: string;
  details: string[];
  buttonText: string;
  buttonIcon?: ElementType;
  path: string;
}

const AccordionCard = ({
  recommended,
  iconBgColor,
  iconColor,
  icon: Icon,
  title,
  hint,
  details,
  buttonText,
  buttonIcon: ButtonIcon,
  path,
}: Props) => {
  return (
    <section
      className={cn(
        "hidden md:flex flex-col justify-between text-center border rounded-md p-2 gap-3 h-full",
        recommended ? "border-violet-500" : "border-zinc-100",
      )}
    >
      <div className="flex gap-2 items-center">
        <div
          className={cn(
            "shrink-0 rounded-md size-10 flex items-center justify-center bg-emerald-50",
            iconBgColor,
          )}
        >
          <Icon className={iconColor} />
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between">
            <p className="text-lg font-semibold">{title}</p>
            {recommended && <Badge>Recommended</Badge>}
          </div>
          <p className="text-muted-foreground text-sm text-start">{hint}</p>
        </div>
      </div>
      <div className={"text-muted-foreground flex flex-col gap-1 p-2"}>
        {details.map((text) => (
          <span key={text} className="flex items-center gap-2 text-sm">
            <Check className="text-emerald-500 size-4" />
            {text}
          </span>
        ))}
      </div>
      <div>
        <Link
          to={path}
          className={cn(
            buttonVariants({
              variant: recommended ? "default" : "outline",
            }),
            "w-full no-underline!",
          )}
        >
          {ButtonIcon ? (
            <ButtonIcon className="mr-1 size-4" />
          ) : (
            <Icon className="mr-1 size-4" />
          )}
          <div className="flex flex-col items-start">
            <p className="font-semibold">{buttonText}</p>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default AccordionCard;
