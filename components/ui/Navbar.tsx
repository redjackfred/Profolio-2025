"use client";

import Link from "next/link";
import Image from "next/image";

type NavItem = { label: string; href: string };

export type NavbarProps = {
  brand?: { label: string; href?: string; logoUrl?: string };
  items?: NavItem[];
};

const defaultItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({
  brand = { label: "Profolio", href: "/" },
  items = defaultItems,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[.08] dark:border-white/[.145] bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href={brand.href ?? "/"} className="flex items-center gap-2 font-semibold tracking-tight">
          {brand.logoUrl ? (
            <Image
              src={brand.logoUrl}
              alt={brand.label}
              width={24}
              height={24}
              className="rounded"
            />
          ) : null}
          <span>{brand.label}</span>
        </Link>
        <ul className="hidden sm:flex items-center gap-6 text-sm">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline hover:underline-offset-4">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
