"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Calculator,
  ChevronDown,
  Code2,
  Compass,
  Cpu,
  FileCheck2,
  FolderDown,
  Globe,
  GraduationCap,
  Info,
  Layers,
  Layout,
  Menu,
  Search,
  Share2,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import ThemeToggle from "@/components/ThemeToggle";
import SearchModal from "@/components/SearchModal";
import { tracking } from "@/lib/tracking";

const iconMap = {
  TrendingUp,
  Search,
  Target,
  Briefcase,
  Globe,
  Bot,
  Cpu,
  Code2,
  GraduationCap,
  Compass,
  BookOpen,
  Layers,
  BarChart3,
  Share2,
  Layout,
  Calculator,
  FolderDown,
  FileCheck2,
  Info,
} as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#090A0F]/90 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Left: Official BeOSMM Light & Dark Mode Logos */}
          <Link
            href="/"
            className="flex items-center shrink-0 group focus:outline-none"
            aria-label={`${siteConfig.brandName} Home`}
          >
            <div className="relative h-8 sm:h-9 w-32 sm:w-40 flex items-center">
              <Image
                src="/images/beosmm-logo-light.png"
                alt="beosmm"
                width={180}
                height={45}
                priority
                className="h-full w-auto object-contain block dark:hidden transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <Image
                src="/images/beosmm-logo-dark.png"
                alt="beosmm"
                width={180}
                height={45}
                priority
                className="h-full w-auto object-contain hidden dark:block transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {mainNavigation.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const active =
                isActive(item.href) ||
                Boolean(item.children?.some((sub) => isActive(sub.href)));
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-lg text-sm transition-colors ${
                      active
                        ? "font-bold text-[#E50914] dark:text-[#FF3B30] bg-red-50 dark:bg-[#E50914]/15"
                        : "font-normal text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm transition-colors ${
                      active || isOpen
                        ? "font-bold text-[#E50914] dark:text-[#FF3B30] bg-red-50 dark:bg-[#E50914]/15"
                        : "font-normal text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && item.children && (
                    <div className="absolute left-0 top-full pt-2 w-[350px]">
                      <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#13151E] p-2.5 shadow-2xl">
                        {item.children.map((sub) => {
                          const Icon =
                            iconMap[sub.iconName as keyof typeof iconMap] ||
                            Layers;
                          return (
                            <Link
                              key={sub.href + sub.title}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-slate-50 dark:hover:bg-white/[0.06] transition-colors group"
                            >
                              <div className="mt-0.5 rounded-lg bg-red-50 dark:bg-[#E50914]/15 p-2 text-[#E50914] shrink-0">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#E50914] transition-colors">
                                  {sub.title}
                                </p>
                                <p className="text-xs font-normal text-slate-600 dark:text-slate-400 leading-snug mt-0.5">
                                  {sub.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Search, Dark/Light Toggle, Red "Work With Us" Button, Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              title="Search (Cmd+K)"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#13151E] text-slate-700 dark:text-slate-200 hover:border-[#E50914]/50 hover:text-[#E50914] transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>

            <ThemeToggle />

            <Link
              href="/contact"
              onClick={() => tracking.consultationClick("Work With Us", "navbar")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E50914] via-[#FF3838] to-[#F97316] hover:opacity-95 px-4 py-2.5 text-xs md:text-sm font-bold text-white shadow-red-glow transition-all"
            >
              <span>Work With Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#13151E] text-slate-900 dark:text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#090A0F] px-4 py-4 max-h-[82vh] overflow-y-auto space-y-2">
            {mainNavigation.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const expanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-[#13151E]"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : item.label)
                    }
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        expanded ? "rotate-180 text-[#E50914]" : ""
                      }`}
                    />
                  </button>
                  {expanded && item.children && (
                    <div className="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#13151E] p-2 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href + sub.title}
                          href={sub.href}
                          className="block rounded-lg px-3 py-2 text-xs font-normal text-slate-700 dark:text-slate-200 hover:text-[#E50914]"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => tracking.consultationClick("Work With Us", "mobile_menu")}
                className="btn-brand w-full"
              >
                <span>Work With Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
