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
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  name?: string;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  type?: string;
  className?: string;
  value: string | number;
  min?: number;
  required?: boolean;
  ariaInvalid?: boolean;
  autoComplete?: string;
  "aria-describedby"?: string;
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
  required,
  ariaInvalid,
  autoComplete,
  "aria-describedby": ariaDescribedBy,
}) => {
  return (
    <div className="grid gap-1.5">
      {label && (
        <FieldLabel htmlFor={name}>
          {label}
          {required && <span className="text-destructive">*</span>}
        </FieldLabel>
      )}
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
        required={required}
        autoComplete={autoComplete}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
      />
    </div>
  );
};

export default InputComponent;
