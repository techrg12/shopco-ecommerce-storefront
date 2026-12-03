import { useState } from "react";
import { Eye, EyeOff, Search } from "lucide-react";
import type { InputProps } from "../types/Common";

const CustomInput = (props: InputProps) => {
  const { id, name, type, className, onChange, placeholder, hasPreIcon, value, error } = props;
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && isPasswordVisible ? "text" : type;
  const errorId = error && name ? `${name}-error` : undefined;

  return (
    <div className="relative w-full">
      <div className="relative">
        {hasPreIcon && (
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted"
          />
        )}
        <input
          id={id}
          name={name}
          type={inputType}
          className={`${className ? className : "field"} ${error ? "field-error" : ""} ${isPassword ? "pr-12" : ""}`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-ink"
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
          >
            {isPasswordVisible ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} className="mt-1.5 px-1 text-[13px] text-accent">
          {error}
        </p>
      )}
    </div>
  );
};

export default CustomInput;
