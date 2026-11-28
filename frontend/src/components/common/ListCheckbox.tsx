import { Checkbox } from "@/components/ui/checkbox";

interface ListCheckboxProps {
  checked: boolean;
  label: string;
  indeterminate?: boolean;
  onChange: () => void;
}

const ListCheckbox = ({
  checked,
  label,
  indeterminate = false,
  onChange,
}: ListCheckboxProps) => (
  <Checkbox
    checked={checked}
    indeterminate={indeterminate}
    onCheckedChange={onChange}
    aria-label={label}
    className="size-5"
  />
);

export default ListCheckbox;
