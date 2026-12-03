import { Check } from "lucide-react";
import type { CustomRadioProps } from "../types/Common";
import { getColorName } from "../utils/colors";

const LIGHT_SWATCHES = ["#F5F5F5", "#F5DD06", "#B9B4B4"];

const CustomRadio = ({ name, value, checked, onChange, className }: CustomRadioProps) => {
  const isLight = LIGHT_SWATCHES.includes(value);

  return (
    <label className="relative inline-flex cursor-pointer" title={getColorName(value)}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className={`peer ${className ?? "sr-only"}`}
        aria-label={getColorName(value)}
      />
      <span
        className={`flex size-9 items-center justify-center rounded-full ring-1 ring-black/10 ring-inset transition-all duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${checked ? "scale-105 shadow-[0_0_0_2px_var(--color-white),0_0_0_4px_var(--color-ink)]" : "hover:scale-105"}`}
        style={{ backgroundColor: value }}
      >
        {checked && (
          <Check className={`size-4 ${isLight ? "text-[#0b0b0c]" : "text-snow"}`} strokeWidth={3} />
        )}
      </span>
    </label>
  );

};

export default CustomRadio;
