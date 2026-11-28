import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export type ThemeModeState = {
  theme: "DARK" | "LIGHT";
};

export type ThemeModeActions = {
  updateTheme: (theme: "DARK" | "LIGHT") => void;
};

const useThemeMode = create<ThemeModeState & ThemeModeActions>()(
  devtools(
    persist(
      (set) => ({
        theme: "LIGHT",
        updateTheme: (theme: "DARK" | "LIGHT") =>
          set(() => ({ theme }), false, "updateTheme"),
      }),
      { name: "themeModeStore" },
    ),
  ),
);

export default useThemeMode;
