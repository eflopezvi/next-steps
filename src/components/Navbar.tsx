"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string; desc?: string }[];
};

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Nosotros" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openServicesMobile, setOpenServicesMobile] = useState(false);
  const [openServicesDesktop, setOpenServicesDesktop] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/70 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white font-bold">
            <Image src={"/logo.jpg"} width={100} height={100} alt={"logo"}            
            />
          </span>
          <span className="text-lg font-semibold">Bloquera Ron</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const hasChildren = !!item.children?.length;

            if (!hasChildren) {
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={[
                      "px-3 py-2 rounded-md text-sm font-medium transition",
                      active ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            // Item con submenu (Servicios)
            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenServicesDesktop(true)}
                onMouseLeave={() => setOpenServicesDesktop(false)}
              >
                <button
                  className={[
                    "px-3 py-2 rounded-md text-sm font-medium transition inline-flex items-center gap-1",
                    active ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100",
                  ].join(" ")}
                  aria-haspopup="menu"
                  aria-expanded={openServicesDesktop}
                  onClick={() => setOpenServicesDesktop((v) => !v)}
                >
                  {item.label}
                  <svg width="16" height="16" viewBox="0 0 20 20" className="opacity-70">
                    <path d="M5 7l5 5 5-5" fill="currentColor" />
                  </svg>
                </button>

                {/* Dropdown */}
                <div
                  className={[
                    "absolute left-0 top-full w-64 rounded-lg border bg-white p-2 shadow-lg transition",
                    openServicesDesktop
                      ? "opacity-100 translate-y-0"
                      : "pointer-events-none opacity-0 -translate-y-1",
                  ].join(" ")}
                  role="menu"
                >
                  {item.children!.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="block rounded-md px-3 py-2 hover:bg-slate-200"
                    >
                      <div className="text-sm font-medium">{sub.label}</div>
                      {sub.desc && (
                        <div className="text-xs text-gray-500">{sub.desc}</div>
                      )}
                    </Link>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden md:inline-flex rounded-md border border-black px-3 py-2 text-sm font-medium hover:bg-black hover:text-white transition"
          >
            Contacto
          </Link>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpenDrawer((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border text-gray-700"
          >
            {openDrawer ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={[
          "md:hidden border-t bg-white transition-[max-height] duration-300 overflow-hidden",
          openDrawer ? "max-h-96" : "max-h-0",
        ].join(" ")}
      >
        <ul className="flex flex-col p-2">
          {navItems.map((item) => {
            const hasChildren = !!item.children?.length;
            const active = isActive(item.href);

            if (!hasChildren) {
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenDrawer(false)}
                    className={[
                      "block rounded-md px-3 py-2 text-sm font-medium",
                      active ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            // Acordeón para Servicios en móvil
            return (
              <li key={item.href} className="rounded-md">
                <button
                  onClick={() => setOpenServicesMobile((v) => !v)}
                  className={[
                    "w-full text-left px-3 py-2 text-sm font-medium rounded-md inline-flex items-center justify-between",
                    active ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100",
                  ].join(" ")}
                  aria-expanded={openServicesMobile}
                >
                  {item.label}
                  <svg width="16" height="16" viewBox="0 0 20 20" className="opacity-70">
                    <path
                      d={openServicesMobile ? "M5 13l5-5 5 5" : "M5 7l5 5 5-5"}
                      fill="currentColor"
                    />
                  </svg>
                </button>
                <div
                  className={[
                    "pl-2 transition-[max-height] duration-300 overflow-hidden",
                    openServicesMobile ? "max-h-60" : "max-h-0",
                  ].join(" ")}
                >
                  {item.children!.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => {
                        setOpenServicesMobile(false);
                        setOpenDrawer(false);
                      }}
                      className="block rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </li>
            );
          })}

          <li className="mt-1 border-t pt-2">
            <Link
              href="/"
              onClick={() => setOpenDrawer(false)}
              className="block rounded-md border border-black px-3 py-2 text-sm font-medium text-center hover:bg-black hover:text-white transition"
            >
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
