interface ButtonProps {
  className?: string;
  type: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  title: string | number | React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | string;
}

const CustomButton: React.FC<ButtonProps> = (props) => {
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
