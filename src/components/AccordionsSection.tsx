import AccordionCard from "./AccordionCard";
import AccordionComponent from "./AccordionComponent";
import { Accordions } from "@/data/landingPage.constants";

const AccordionsSection = () => {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:gap-10">
      {Accordions.map(
        ({
          triggerIcon,
          iconBgColor,
          iconColor,
          buttonText,
          title,
          hint,
          details,
          recommended,
        }) => {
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
              />
            </div>
          );
        },
      )}
    </div>
  );
};

export default AccordionsSection;
