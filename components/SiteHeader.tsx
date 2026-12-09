"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/data/siteData";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/home" && (pathname === "/" || pathname === "/home")) {
      return true;
    }
    return pathname === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 border-b border-slate-200 ${
        scrolled
          ? "bg-white/98 shadow-md backdrop-blur-md"
          : "bg-white"
      } text-slate-900`}
    >
      {/* Top Regulatory & Contact Bar */}
      <div className="hidden lg:block bg-[#0f172a] border-b border-slate-800 text-[12px] text-slate-300">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="tracking-wide">
            RBI-Registered Middle Layer NBFC (ND-SI-NBFC) &bull; Est. 1995
          </span>
          <div className="flex items-center gap-5">
            <a
              href="mailto:admin@rgslgroup.com"
              className="hover:text-[#f5d061] transition-colors"
            >
              admin@rgslgroup.com
            </a>
            <span className="text-slate-600">|</span>
            <a
              href="tel:+919810278244"
              className="hover:text-[#f5d061] transition-colors"
            >
              +91 9810 27 8244
            </a>
            <span className="text-slate-600">|</span>
            <Link
              href="/public-disclosures"
              className="text-[#f5d061] font-medium hover:underline"
            >
              Public Disclosures
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/home"
          onClick={closeMenus}
          className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-[#0f172a] hover:opacity-90 transition-opacity"
        >
          <Image
            src="/images/image.png"
            alt="Rajasthan Global Securities Pvt. Ltd. Logo"
            width={42}
            height={42}
            className="h-10 w-10 object-contain"
            priority
          />
          <span className="font-sans text-sm sm:text-[16px] lg:text-[18px] font-semibold text-[#0f172a] leading-tight">
            Rajasthan Global Securities Pvt Ltd.
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV_ITEMS.map((item) => {
            if (item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                  className={`whitespace-nowrap px-2.5 lg:px-3.5 py-2 text-[14px] lg:text-[14.5px] font-medium rounded transition-colors ${
                    isActive(item.href)
                      ? "text-[#0f172a] bg-slate-100 font-semibold"
                      : "text-slate-700 hover:text-[#0f172a] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const hasActiveChild = item.children?.some((c) => isActive(c.href));

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === item.label ? null : item.label
                    )
                  }
                  className={`whitespace-nowrap flex items-center gap-1 px-2.5 lg:px-3.5 py-2 text-[14px] lg:text-[14.5px] font-medium rounded transition-colors ${
                    hasActiveChild
                      ? "text-[#0f172a] bg-slate-100 font-semibold"
                      : "text-slate-700 hover:text-[#0f172a] hover:bg-slate-50"
                  }`}
                >
                  <span>{item.label}</span>
                  <svg
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openDropdown === item.label ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openDropdown === item.label && item.children && (
                  <div className="absolute right-0 top-full pt-1 w-64">
                    <div className="rounded-md bg-white py-1.5 shadow-xl ring-1 ring-black/10">
                      {item.children.map((child) =>
                        child.external ? (
                          <a
                            key={child.label}
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between px-4 py-2 text-[14px] text-slate-700 hover:bg-slate-50 hover:text-[#0f172a] transition-colors"
                          >
                            <span>{child.label}</span>
                            <svg
                              className="h-3.5 w-3.5 text-slate-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </a>
                        ) : (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={closeMenus}
                            className={`block px-4 py-2 text-[14px] transition-colors ${
                              isActive(child.href)
                                ? "bg-slate-100 font-semibold text-[#0f172a]"
                                : "text-slate-700 hover:bg-slate-50 hover:text-[#0f172a]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden inline-flex items-center justify-center rounded p-2 text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-xl">
          <div className="rounded-md bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600 border border-slate-200">
            RBI-Registered Middle Layer NBFC (ND-SI-NBFC)
          </div>
          {NAV_ITEMS.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenus}
                className={`block rounded px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-slate-100 text-[#0f172a] font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <div key={item.label} className="space-y-1">
                <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#b8860b]">
                  {item.label}
                </div>
                <div className="pl-3 space-y-0.5">
                  {item.children?.map((child) =>
                    child.external ? (
                      <a
                        key={child.label}
                        href={child.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
                      >
                        {child.label} ↗
                      </a>
                    ) : (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={closeMenus}
                        className={`block rounded px-3 py-1.5 text-sm ${
                          isActive(child.href)
                            ? "bg-slate-100 text-[#0f172a] font-semibold"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {child.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            )
          )}
        </div>
      )}
    </header>
  );
}
