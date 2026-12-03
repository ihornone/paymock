'use client';

import { Languages, Moon, Sun } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { usePreferences } from '@/shared/config/preferences';

export function SidebarPreferences() {
  const { theme, toggleTheme, lang, toggleLang, t } = usePreferences();

  return (
    <div className="grid grid-cols-2 gap-1.5 px-2 pb-1.5 group-data-[collapsible=icon]:grid-cols-1 group-data-[collapsible=icon]:px-0">
      <Button
        size="sm"
        variant="outline"
        onClick={toggleLang}
        title="Switch language (UK / EN)"
        className="h-8 w-full justify-center gap-1.5 border-border/60 bg-background/50 font-mono text-xs uppercase"
      >
        <Languages className="size-3.5 shrink-0" />
        <span className="group-data-[collapsible=icon]:hidden">{lang}</span>
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={toggleTheme}
        title={theme === 'dark' ? t.themeLight : t.themeDark}
        className="h-8 w-full justify-center gap-1.5 border-border/60 bg-background/50 text-xs"
      >
        {theme === 'dark' ? (
          <Sun className="size-3.5 shrink-0" />
        ) : (
          <Moon className="size-3.5 shrink-0" />
        )}
        <span className="group-data-[collapsible=icon]:hidden">
          {theme === 'dark'
            ? lang === 'uk'
              ? 'Світла'
              : 'Light'
            : lang === 'uk'
              ? 'Темна'
              : 'Dark'}
        </span>
      </Button>
    </div>
  );
}
