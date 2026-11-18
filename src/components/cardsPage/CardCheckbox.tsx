import { Check, Minus } from "lucide-react";
import { useEffect, useRef } from "react";

interface CardCheckboxProps {
  checked: boolean;
  label: string;
  indeterminate?: boolean;
  onChange: () => void;
}

const CardCheckbox = ({
  checked,
  label,
  indeterminate = false,
  onChange,
}: CardCheckboxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className="relative flex size-5 shrink-0 cursor-pointer items-center justify-center">
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={label}
        className={`peer size-5 appearance-none rounded border-2 transition-colors checked:border-primary checked:bg-primary ${indeterminate ? "border-primary bg-primary" : "border-input bg-background"}`}
      />
      {indeterminate ? (
        <Minus className="pointer-events-none absolute size-3.5 text-primary-foreground" />
      ) : (
        <Check className="pointer-events-none absolute size-3.5 text-primary-foreground opacity-0 peer-checked:opacity-100" />
      )}
    </label>
  );
};

export default CardCheckbox;
