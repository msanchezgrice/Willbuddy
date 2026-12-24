"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/tools", label: "Free tools", testId: "nav-tools" },
  { href: "/guides", label: "Guides", testId: "nav-guides" },
  { href: "/blog", label: "Articles", testId: "nav-blog" },
  { href: "/#pricing", label: "Pricing", testId: "nav-pricing" },
  { href: "/sign-in", label: "Sign in", testId: "nav-sign-in" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Tying "open" to the path closes the menu whenever navigation happens.
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="border-b border-[#E8E0D6] bg-[#FAF8F5] px-5 sm:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
        <Link
          href="/"
          data-testid="header-brand"
          className="inline-flex min-h-11 items-center font-display text-xl font-bold text-[#2D2A26]"
        >
          WillBuddy
        </Link>
        <nav
          aria-label="Primary"
          data-agent-nav="primary"
          data-testid="nav-primary"
          className="flex items-center gap-2 text-[15px] font-medium text-[#5B4F3E] md:gap-6"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-testid={link.testId}
              aria-current={pathname === link.href ? "page" : undefined}
              className="hidden min-h-11 items-center underline-offset-8 hover:text-[#2D2A26] hover:underline aria-[current=page]:text-[#2D2A26] aria-[current=page]:underline md:inline-flex"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/onboarding"
            data-testid="nav-start"
            data-agent-action="start-plan"
            className="inline-flex min-h-11 items-center rounded-lg bg-pine px-4 font-semibold text-white transition-colors hover:bg-[#35513F]"
          >
            Start free
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            data-testid="nav-toggle"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-[#2D2A26] hover:bg-[#F0EBE4] md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          data-testid="nav-mobile"
          className="-mx-5 border-t border-[#E8E0D6] px-5 pb-4 sm:-mx-8 sm:px-8 pt-1 md:hidden"
        >
          <ul className="divide-y divide-[#E8E0D6]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpenOn(null)}
                  className="flex min-h-13 items-center text-base font-medium text-[#2D2A26]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
