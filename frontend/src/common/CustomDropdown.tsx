import { ChevronDown } from "lucide-react";
import type { CustomDropdownProps } from "../types/Common";

const CustomDropdown = (props: CustomDropdownProps) => {
  const { options, className, onchange, name } = props;
  return (
    <div className="relative">
      <select
        name={name}
        className={
          className
            ? className
            : "field appearance-none pr-10"
        }
        onChange={onchange}
      >
        {options?.map((data, key) => {
          return (
            <option key={key} value={data}>
              {data}
            </option>
          );
        })}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
};

export default CustomDropdown;
