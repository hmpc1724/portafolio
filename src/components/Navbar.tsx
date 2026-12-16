'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  Home,
  User,
  Award,
  Layers,
  Rocket,
  ExternalLink,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { PROFILE_INFO } from '@/data/projects';

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLogoIndex, setActiveLogoIndex] = useState<0 | 1>(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLogoIndex((prev) => (prev === 0 ? 1 : 0));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    {
      name: 'Inicio',
      subtitle: 'Bienvenida',
      href: '/#inicio',
      icon: Home,
      gradient: 'from-sky-400 to-blue-600 shadow-sky-500/30',
      glow: 'hover:border-sky-400/60',
      external: false,
    },
    {
      name: 'Sobre mí',
      subtitle: 'Perfil',
      href: '/#sobre-mi',
      icon: User,
      gradient: 'from-indigo-400 to-purple-600 shadow-indigo-500/30',
      glow: 'hover:border-indigo-400/60',
      external: false,
    },
    {
      name: 'Proyectos',
      subtitle: '24 proyectos',
      href: '/#proyectos',
      icon: Layers,
      gradient: 'from-cyan-400 to-teal-600 shadow-cyan-500/30',
      glow: 'hover:border-cyan-400/60',
      external: false,
    },
    {
      name: 'Paquetes',
      subtitle: '$4,900+',
      href: '/#paquetes',
      icon: Rocket,
      gradient: 'from-emerald-400 to-teal-600 shadow-emerald-500/30',
      glow: 'hover:border-emerald-400/60',
      external: false,
    },
    {
      name: 'Certificados',
      subtitle: 'Avalados',
      href: '/#certificados',
      icon: Award,
      gradient: 'from-amber-400 to-orange-500 shadow-amber-500/30',
      glow: 'hover:border-amber-400/60',
      external: false,
    },
    {
      name: 'Agencia',
      subtitle: 'Web & IA ↗',
      href: 'https://agencia-liquid-glass.agencia-liquid-glass.workers.dev',
      icon: ExternalLink,
      gradient: 'from-rose-400 to-purple-600 shadow-rose-500/30',
      glow: 'hover:border-rose-400/60',
      external: true,
    },
  ];

  if (pathname?.startsWith('/demo/animalia-esencial')) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 pb-2 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel-elevated py-2.5 px-4 sm:px-5 shadow-lg shadow-black/5 dark:shadow-black/40'
            : 'glass-panel py-3 px-4 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo — HP Digital & AI Agency (Fondo Negro y Letras Doradas) */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none shrink-0"
            id="brand-logo"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-black shadow-lg transition-transform duration-300 group-hover:scale-105 shrink-0">
              <img
                src="/hp-logo-gold.jpg"
                alt="HP Digital IA Agency Dorado"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  activeLogoIndex === 0
                    ? 'opacity-100 blur-0 scale-100'
                    : 'opacity-0 blur-md scale-110 pointer-events-none'
                }`}
              />
              <img
                src="/hp-logo-holo.jpg"
                alt="HP Digital IA Agency Liquid Glass"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  activeLogoIndex === 1
                    ? 'opacity-100 blur-0 scale-100'
                    : 'opacity-0 blur-md scale-110 pointer-events-none'
                }`}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-black font-black text-xs sm:text-sm tracking-tight text-amber-400 shadow-xs whitespace-nowrap">
                  HP Digital &amp; AI Agency
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              </div>
              <span className="text-[10px] font-semibold text-slate-600 dark:text-amber-200/80 tracking-wide whitespace-nowrap mt-0.5">
                {PROFILE_INFO.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links — Cuadros Liquid Glass (iOS / macOS) */}
          <nav aria-label="Menú principal" className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`group glass-panel-interactive glass-shimmer flex items-center gap-2 px-2.5 py-1.5 rounded-xl ${item.glow} whitespace-nowrap shrink-0`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[11px] font-extrabold text-slate-800 dark:text-white">
                      {item.name}
                    </span>
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 font-medium hidden xl:block">
                      {item.subtitle}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons: Theme Toggle & Contact CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-btn"
              aria-label="Cambiar tema claro u oscuro"
              className="relative p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/10 border border-slate-300/60 dark:border-white/15 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400 rotate-0 transition-transform duration-300 hover:rotate-90" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600 rotate-0 transition-transform duration-300 hover:-rotate-12" />
                )
              ) : (
                <div className="w-4 h-4" />
              )}
            </button>

            {/* CTA Button */}
            <Link
              href="/#contacto"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20 hover:shadow-sky-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>Cotizar Proyecto</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/10 border border-slate-300/60 dark:border-white/15 focus:outline-none"
              aria-label="Abrir menú de navegación"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer — Cuadros 2x3 estilo iOS / macOS */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-3 pb-2 border-t border-slate-200/50 dark:border-white/10 mt-3 space-y-3">
            <nav aria-label="Menú principal móvil" className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="glass-panel-interactive rounded-2xl p-3 flex items-center gap-3"
                  >
                    <span
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow-md shrink-0`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="flex flex-col leading-tight min-w-0">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        {item.subtitle}
                      </span>
                    </span>
                  </a>
                );
              })}
            </nav>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="/mexicali"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl glass-panel text-center text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                Demos Mexicali
              </a>
              <Link
                href="/#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-semibold"
              >
                Cotizar Proyecto <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
