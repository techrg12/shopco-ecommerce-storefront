import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./tailwind.css";
import App from "./App.tsx";
import QueryProvider from "./providers/QueryProvider.tsx";
import AppToaster from "./components/AppToaster.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <MotionConfig reducedMotion="user">
        <App />
        <AppToaster />
      </MotionConfig>
    </QueryProvider>
  </StrictMode>,
);
