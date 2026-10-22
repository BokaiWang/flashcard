import AccordionCard from "./AccordionCard";
import AccordionComponent from "./AccordionComponent";
import { Accordions, SignIn, SignUp } from "@/data/landingPage.constants";
import { routes } from "@/routes.constants";

const AccordionsSection = () => {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:gap-10">
      {Accordions.map(
        ({
          triggerIcon,
          iconBgColor,
          iconColor,
          buttonText,
          buttonIcon,
          title,
          hint,
          details,
          recommended,
        }) => {
          const path =
            buttonText === SignUp
              ? routes.signUpPage
              : buttonText === SignIn
                ? routes.signInPage
                : routes.homePage;
          return (
            <div key={title} className="md:flex-1">
              <AccordionComponent
                recommended={recommended}
                iconBgColor={iconBgColor}
                iconColor={iconColor}
                icon={triggerIcon}
                title={title}
                hint={hint}
                details={details}
                buttonText={buttonText}
                buttonIcon={buttonIcon}
                path={path}
              />
              <AccordionCard
                recommended={recommended}
                iconBgColor={iconBgColor}
                iconColor={iconColor}
                icon={triggerIcon}
                title={title}
                hint={hint}
                details={details}
                buttonText={buttonText}
                buttonIcon={buttonIcon}
                path={path}
              />
            </div>
          );
        },
      )}
    </div>
  );
};

export default AccordionsSection;
