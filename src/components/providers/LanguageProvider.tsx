"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { dictionaries } from "@/i18n/dictionary";
import type { Language, TranslationKey } from "@/i18n/types";

const LANG_STORAGE_KEY = "yang_lang";
const LANG_CHANGE_EVENT = "yang-lang-change";

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "vi" ? "vi" : "en";
  } catch {
    return "en";
  }
}

function subscribeLanguage(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === LANG_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(LANG_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LANG_CHANGE_EVENT, onStoreChange);
  };
}

function persistLanguage(nextLang: Language) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
  } catch {
    // Ignore storage errors in restricted environments
  }
  window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
}

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    readStoredLanguage,
    () => "en" as Language,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    persistLanguage(nextLang);
  }, []);

  const toggleLang = useCallback(() => {
    const nextLang: Language = readStoredLanguage() === "en" ? "vi" : "en";
    persistLanguage(nextLang);
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      lang,
      setLang,
      toggleLang,
      t: (key: string) => dictionaries[lang][key as TranslationKey] ?? key,
    };
  }, [lang, setLang, toggleLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
