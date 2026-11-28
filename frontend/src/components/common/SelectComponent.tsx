import { type FC, type PropsWithChildren } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../ui/select";
import type { Option } from "@/types";
import { FieldLabel } from "../ui/field";
import { cn } from "cn";

interface Props {
  onSelect: (value: string) => void;
  options: Option[];
  label?: string;
  placeholder?: string;
  value?: string;
  name?: string;
  className?: string;
}

const SelectComponent: FC<PropsWithChildren<Props>> = ({
  onSelect,
  options,
  label,
  placeholder,
  value,
  name,
  className,
}) => {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(nextValue) => {
        if (nextValue !== null) onSelect(nextValue);
      }}
    >
      {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
      <SelectTrigger
        id={name}
        className={cn("h-14! w-full text-2xl", className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default SelectComponent;
