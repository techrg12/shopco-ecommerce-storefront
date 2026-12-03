import type { SectionHeadingProps } from "../types/Common";

const SectionHeading = ({ eyebrow, title, description, action, align = "left", className = "" }: SectionHeadingProps) => {
  const isCentered = align === "center";

  return (
    <div
      className={`mb-10 flex flex-col gap-5 md:mb-12 ${isCentered ? "items-center text-center" : "flex-row items-end justify-between"} ${className}`}
    >
      <div className={`max-w-2xl ${isCentered ? "mx-auto" : ""}`}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="display-title text-[34px] leading-[1.05] md:text-5xl">{title}</h2>
        {description && <p className="mt-4 text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default SectionHeading;
