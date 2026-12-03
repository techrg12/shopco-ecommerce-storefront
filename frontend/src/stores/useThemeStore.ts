import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Theme, ThemeState } from "../types/Common";

export const THEME_STORAGE_KEY = "theme_storage";

const getSystemTheme = (): Theme =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export const applyTheme = (theme: Theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
};

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            theme: getSystemTheme(),
            toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
        }),
        { name: THEME_STORAGE_KEY }
    )
)

applyTheme(useThemeStore.getState().theme);
useThemeStore.subscribe((state) => applyTheme(state.theme));
