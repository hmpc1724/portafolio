'use client';

import React from 'react';
import { Sun, Moon, Film, Globe, Sparkles } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { LANGUAGES, LangCode } from './mexicaliI18n';

interface MexicaliControlsBarProps {
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  cinematic: boolean;
  onToggleCinematic: () => void;
}

export default function MexicaliControlsBar({
  lang,
  onLangChange,
  cinematic,
  onToggleCinematic,
}: MexicaliControlsBarProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = !mounted || theme === 'dark';

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/15 backdrop-blur-xl shadow-sm">
      {/* Multi-language selector (ES + cualquier idioma) */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
          <Globe className="w-3.5 h-3.5 text-cyan-500" />
          Idioma:
        </span>
        {LANGUAGES.map((l) => {
          const active = l.code === lang;
          return (
            <button
              key={l.code}
              type="button"
              onClick={() => onLangChange(l.code)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                active
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow'
                  : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
              }`}
            >
              <span>{l.flag}</span>
              <span>{l.label}</span>
            </button>
          );
        })}
      </div>

      {/* Visual Mode Controls: Light/Dark + Liquid Glass Cinematográfico */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleCinematic}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
            cinematic
              ? 'bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-amber-500/20 border-cyan-400/60 text-cyan-700 dark:text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
              : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
          }`}
        >
          {cinematic ? <Sparkles className="w-3.5 h-3.5 text-amber-400" /> : <Film className="w-3.5 h-3.5" />}
          <span>{cinematic ? 'Liquid Glass Cinematográfico' : 'Modo Estándar'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Cambiar entre modo claro y oscuro"
          className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:brightness-105"
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>Light</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
              <span>Dark</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
