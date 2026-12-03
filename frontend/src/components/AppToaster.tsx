import { Toaster } from "sonner";
import { useThemeStore } from "../stores/useThemeStore";

const AppToaster = () => {
  const theme = useThemeStore((state) => state.theme);
  return (
    <Toaster
      theme={theme}
      position="bottom-center"
      closeButton
      toastOptions={{ className: "!rounded-2xl !font-sans" }}
    />
  );
};

export default AppToaster;
