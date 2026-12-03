import type { ContainerProps } from "../types/Common";

const Container: React.FC<ContainerProps> = (props) => {
  const { children, className = "", style } = props;
  return (
    <div style={style} className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
