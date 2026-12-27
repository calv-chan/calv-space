import { createContext, useContext, useEffect, useState } from "react";

const LocaleContext = createContext({
  locale: "zh-HK",
  setLocale: () => {},
});

const STORAGE_KEY = "calv-space-preview-locale";

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState("zh-HK");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "zh-HK") setLocaleState(stored);
    } catch {
      /* ignore */
    }
  }, []);

  function setLocale(next) {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
