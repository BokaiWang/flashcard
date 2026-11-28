import { type ElementType } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { cn } from "cn";
import { Badge } from "../ui/badge";
import { buttonVariants } from "../ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router";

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

const AccordionComponent = ({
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
    <Accordion
      className={cn(
        "bg-white border rounded-lg md:hidden",
        recommended ? "border-violet-500" : "border-zinc-100",
      )}
    >
      <AccordionItem value="guest">
        <AccordionTrigger
          className={"flex justify-center items-center gap-2 p-2"}
        >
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
              <p>{title}</p>
              {recommended && <Badge>Recommended</Badge>}
            </div>
            <p className="text-muted-foreground">{hint}</p>
          </div>
        </AccordionTrigger>
        <AccordionContent className={"flex flex-col gap-1"}>
          <div className={"text-muted-foreground flex flex-col gap-1 p-2"}>
            {details.map((text) => (
              <span key={text} className="flex items-center gap-2">
                <Check className="text-emerald-500 size-4" />
                {text}
              </span>
            ))}
          </div>
          <Link
            to={path}
            className={cn(
              buttonVariants({
                variant: recommended ? "default" : "outline",
              }),
              "mx-5 no-underline!",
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
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default AccordionComponent;
