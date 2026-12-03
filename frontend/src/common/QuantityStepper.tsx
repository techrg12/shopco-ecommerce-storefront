import { Minus, Plus } from "lucide-react";
import type { QuantityStepperProps } from "../types/Common";

const QuantityStepper = ({ value, onDecrement, onIncrement, size = "md" }: QuantityStepperProps) => {
  const isSmall = size === "sm";
  const buttonClass = `inline-flex items-center justify-center rounded-full text-ink transition-colors hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent ${isSmall ? "size-8" : "size-10"}`;

  return (
    <div className={`inline-flex items-center gap-1 rounded-full bg-mist p-1 ${isSmall ? "h-10" : "h-12"}`}>
      <button type="button" onClick={onDecrement} disabled={value <= 1} className={buttonClass} aria-label="Decrease quantity">
        <Minus className="size-4" />
      </button>
      <span className={`text-center text-sm font-semibold tabular-nums ${isSmall ? "w-6" : "w-8"}`} aria-live="polite">
        {value}
      </span>
      <button type="button" onClick={onIncrement} className={buttonClass} aria-label="Increase quantity">
        <Plus className="size-4" />
      </button>
    </div>
  );
};

export default QuantityStepper;
