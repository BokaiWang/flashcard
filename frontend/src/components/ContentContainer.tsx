import { cn } from "cn";
import React from "react";

interface Props {
  className?: string;
  children: React.ReactNode;
}

const ContentContainer = ({ children, className }: Props) => {
  return <div className={cn("p-4 md:p-6 lg:p-10", className)}>{children}</div>;
};

export default ContentContainer;
