'use client';

import * as React from 'react';

export type ThemeMode = 'dark' | 'light';
export type LangCode = 'uk' | 'en';

const DICT = {
  uk: {
    dashboard: 'Панель керування',
    overview: 'Огляд',
    invoices: 'Рахунки (Invoices)',
    webhooks: 'Webhooks Monitor',
    projectSettings: 'Налаштування проєкту',
    apiDocs: 'Документація API',
    openapi: 'OpenAPI JSON',
    createProject: 'Створити проєкт',
    createNewProject: 'Створити новий проєкт',
    selectProject: 'Оберіть проєкт',
    merchantProjects: 'Мерчант-проєкти',
    merchantFallback: 'Мерчант',
    guest: 'Гість',
    profileTooltip: 'Профіль та API токени',
    themeLight: 'Світла тема',
    themeDark: 'Темна тема',
    signInTitle: 'Потрібно увійти в акаунт',
    signInDesc: 'Увійдіть через Clerk, щоб керувати платіжними проєктами, інвойсами та вебхуками.',
    signInBtn: 'Увійти в акаунт через Clerk',
    noProjectsTitle: 'У вас ще немає створених проєктів',
    noProjectsDesc: 'Створіть свій перший мерчант-проєкт, щоб отримати X-Token і почати тестування.',
    privacyPolicy: 'Політика конфіденційності',
  },
  en: {
    dashboard: 'Dashboard',
    overview: 'Overview',
    invoices: 'Invoices',
    webhooks: 'Webhooks Monitor',
    projectSettings: 'Project Settings',
    apiDocs: 'API Docs',
    openapi: 'OpenAPI JSON',
    createProject: 'Create Project',
    createNewProject: 'Create New Project',
    selectProject: 'Select project',
    merchantProjects: 'Merchant Projects',
    merchantFallback: 'Merchant',
    guest: 'Guest',
    profileTooltip: 'Profile & API Tokens',
    themeLight: 'Light theme',
    themeDark: 'Dark theme',
    signInTitle: 'Sign in required',
    signInDesc: 'Sign in with Clerk to manage payment projects, invoices, and webhooks.',
    signInBtn: 'Sign in with Clerk',
    noProjectsTitle: 'No projects created yet',
    noProjectsDesc: 'Create your first merchant project to get an X-Token and start testing.',
    privacyPolicy: 'Privacy Policy',
  },
} as const;

export type PaymockTranslations = (typeof DICT)[LangCode];

interface PreferencesContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  lang: LangCode;
  toggleLang: () => void;
  t: PaymockTranslations;
}

const PreferencesContext = React.createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<ThemeMode>('dark');
  const [lang, setLang] = React.useState<LangCode>('uk');

  React.useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('paymock.theme');
      if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
      const savedLang = localStorage.getItem('paymock.lang');
      if (savedLang === 'en' || savedLang === 'uk') setLang(savedLang);
    } catch {
      // ignore
    }
  }, []);

  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('paymock.theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  React.useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('paymock.lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((prev) => (prev === 'uk' ? 'en' : 'uk'));

  return (
    <PreferencesContext.Provider
      value={{ theme, toggleTheme, lang, toggleLang, t: DICT[lang] }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = React.useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
