import {
  type ChangeEvent,
  type FC,
  type FocusEventHandler,
  type PropsWithChildren,
  type Ref,
} from "react";
import { Input } from "../ui/input";
import { FieldLabel } from "../ui/field";

interface Props {
  ref?: Ref<HTMLInputElement> | undefined;
  onChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  name?: string;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  type?: string;
  className?: string;
  value: string | number;
  min?: number;
}

const InputComponent: FC<PropsWithChildren<Props>> = ({
  ref,
  onChange,
  label,
  placeholder,
  name,
  onBlur,
  type,
  className,
  value,
  min,
}) => {
  return (
    <div>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        id={name}
        ref={ref}
        name={name}
        className={className}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
        type={type}
        min={min}
      />
    </div>
  );
};

export default InputComponent;
