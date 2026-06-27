import { useEffect } from "react";

// Apply dark/light theme from localStorage / OS preference.
export function useTheme(): void {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (dark: boolean) => {
      document.documentElement.classList.toggle("dark", dark);
    };
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") {
      apply(stored === "dark");
    } else {
      apply(mediaQuery.matches);
    }
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("theme")) apply(e.matches);
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);
}

// Always "connected" in a browser context — returns a stub query result.
export function useConnection() {
  return { data: true, error: null, isLoading: false };
}

// Returns a stub environment object.
export function useEnvironment() {
  return { data: { name: "browser" }, error: null, isLoading: false };
}
