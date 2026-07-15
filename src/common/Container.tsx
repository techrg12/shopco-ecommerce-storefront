import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const Container: React.FC<ContainerProps> = (props) => {
  const { children, className = "", style } = props;
  return (
    <div style={style} className={`sm:max-w-[390px] md:max-w-[1440px] mx-auto w-full px-4 md:px-25 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
