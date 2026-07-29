import type { ButtonProps } from "../types/Common";

const CustomButton = (props: ButtonProps) => {
  const { className, type, title, onClick } = props;
  return (
    <div className="custombutton">
      <button
        className={
          className
            ? className
            : "px-4 py-2 bg-(--accent) text-white text-sm font-medium rounded-lg cursor-pointer transition-colors hover:opacity-90"
        }
        type={type}
        onClick={onClick}
      >
        {title}
      </button>
    </div>
  );
};

export default CustomButton;
