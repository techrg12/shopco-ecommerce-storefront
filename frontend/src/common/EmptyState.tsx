import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: ReactNode;
}

const EmptyState = ({ icon: Icon, title, text, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center rounded-5xl bg-mist px-6 py-20 text-center">
    <span className="mb-6 flex size-20 items-center justify-center rounded-3xl bg-white shadow-soft">
      <Icon className="size-8" strokeWidth={1.5} />
    </span>
    <h2 className="display-title text-2xl md:text-3xl">{title}</h2>
    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{text}</p>
    {action && <div className="mt-8">{action}</div>}
  </div>
);

export default EmptyState;
