"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

export type DisplayMode = "human" | "machine";
export type ThemeMode = "light" | "dark";

type SiteContextValue = {
  mode: DisplayMode;
  setMode: (next: DisplayMode) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<DisplayMode>("human");
  const [theme, setThemeState] = useState<ThemeMode>("light");

  const applyMode = useCallback((next: DisplayMode, persist: boolean) => {
    setModeState(next);
    document.documentElement.dataset.mode = next;
    if (persist) {
      try {
        window.localStorage.setItem("portfolio-mode", next);
      } catch {
        // ignore storage errors
      }
      const url = new URL(window.location.href);
      if (next === "machine") url.searchParams.set("mode", "machine");
      else url.searchParams.delete("mode");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
  }, []);

  const setMode = useCallback((next: DisplayMode) => applyMode(next, true), [applyMode]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("portfolio-theme", next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("portfolio-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      }

      const params = new URLSearchParams(window.location.search);
      const urlMode = params.get("mode");
      const savedMode = window.localStorage.getItem("portfolio-mode");
      const initialMode: DisplayMode =
        urlMode === "machine" || urlMode === "human"
          ? urlMode
          : savedMode === "machine"
            ? "machine"
            : "human";
      applyMode(initialMode, false);
    } catch {
      // ignore storage errors
    }
  }, [applyMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "m" || e.key === "M") {
        const current =
          document.documentElement.dataset.mode === "machine" ? "machine" : "human";
        applyMode(current === "machine" ? "human" : "machine", true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [applyMode]);

  return (
    <SiteContext.Provider value={{ mode, setMode, theme, toggleTheme }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
