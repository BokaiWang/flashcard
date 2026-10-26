import { isEmpty } from "@/helpers";

interface PageHeaderProps {
  title: string;
  japaneseTitle?: string;
  description: string;
}

const PageHeader = ({ title, japaneseTitle, description }: PageHeaderProps) => {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-[url(/image/background.png)]" />
      <div className="p-5 flex flex-col gap-4">
        <p className="flex gap-4">
          <span className="font-semibold text-4xl">{title}</span>
          {!isEmpty(japaneseTitle) && (
            <span className="text-4xl">{japaneseTitle}</span>
          )}
        </p>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

export default PageHeader;
