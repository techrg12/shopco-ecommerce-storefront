import Header from "./Header";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";
import type { LayoutProps } from "../types/Common";

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isAuthPage = ["/login", "/register", "/forgot-password"].includes(location.pathname);

  return (
    <div className="w-full min-h-screen flex flex-col">
      {!isAuthPage && <Header />}
      <main className="flex-1 flex flex-col">{children}</main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

export default Layout;
