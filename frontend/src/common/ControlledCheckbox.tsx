import { Controller, type FieldValues } from "react-hook-form";
import type { ControlledInputProps } from "../types/Form";
import CustomCheckBox from "./CustomCheckBox";

const ControlledCheckbox = <T extends FieldValues>({
  name,
  control,
  label,
  errors }:
  ControlledInputProps<T>) => {
  return (

    <label className="group flex cursor-pointer items-center gap-2.5">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <CustomCheckBox
            {...field}
            checked={field.value as boolean}
            onChange={(e) => field.onChange(e.target.checked)}
            error={errors[name]?.message as string}
          />
        )}
      />
      {label &&
        <span className="text-sm text-muted transition-colors select-none group-hover:text-ink">
          {label}
        </span>
      }
    </label>
  )
}

export default ControlledCheckbox;
