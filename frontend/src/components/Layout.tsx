import Header from "./Header";
import Footer from "./Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { LayoutProps } from "../types/Common";

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isAuthPage = ["/login", "/register", "/forgot-password"].includes(location.pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-paper">
      {!isAuthPage && <Header />}
      <main className="flex flex-1 flex-col">{children}</main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

export default Layout;
