import type { ButtonProps } from "../types/Common";

const CustomButton = (props: ButtonProps) => {
  const { className, type, title, onClick, disabled, ariaLabel } = props;
  return (
    <button
      className={className ? className : "btn btn-primary"}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {title}
    </button>
  );
};

export default CustomButton;
