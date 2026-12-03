import { Controller, type FieldValues } from "react-hook-form";
import CustomInput from "./CustomInput";
import type { ControlledInputProps } from "../types/Form";

const ControlledInput = <T extends FieldValues>({
  name,
  control,
  label,
  type,
  placeholder,
  errors
}: ControlledInputProps<T>) => {

  return (
    <div>
      {label &&
        <label htmlFor={name} className="field-label">
          {label}
        </label>}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <CustomInput
            {...field}
            id={name}
            value={field.value as string}
            type={type}
            placeholder={placeholder}
            className="field"
            error={errors[name]?.message as string}
          />
        )}
      />
    </div>
  )
}

export default ControlledInput
