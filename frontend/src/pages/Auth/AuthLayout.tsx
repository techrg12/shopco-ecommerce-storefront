import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AuthBanner from "./AuthBanner";
import FadeIn from "../../common/FadeIn";

interface AuthLayoutProps {
  usePage: "login" | "createAccount" | "forgotPassword";
  title: string;
  subtitle: string;
  children: ReactNode;
}

const AuthLayout = ({ usePage, title, subtitle, children }: AuthLayoutProps) => {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-paper lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="hidden p-3 lg:block">
        <div className="sticky top-3 h-[calc(100vh-1.5rem)]">
          <AuthBanner usePage={usePage} />
        </div>
      </div>

      <div className="flex flex-col px-6 py-6 sm:px-12">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-display text-2xl font-extrabold tracking-[-0.04em] lg:invisible">
            SHOP.CO
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft className="size-4" />
            Back to store
          </Link>
        </div>

        <FadeIn className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">
          <div className="mb-8">
            <h1 className="display-title text-4xl">{title}</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{subtitle}</p>
          </div>
          {children}
        </FadeIn>
      </div>
    </div>
  );
};

export default AuthLayout;
