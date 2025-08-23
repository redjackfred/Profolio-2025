import Link from "next/link";

type FooterLink = { label: string; href: string };

export type FooterProps = {
  links?: FooterLink[];
  copyrightName?: string;
};

const defaultLinks: FooterLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/redjackfred" },
  { label: "GitHub", href: "https://github.com/redjackfred" },
  { label: "Twitter", href: "https://x.com/peiwen1229" },
  { label: "Email", href: "mailto:redjackfred@gmail.com" },
];

export default function Footer({
  links = defaultLinks,
  copyrightName = "Profolio",
}: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-black/[.08] dark:border-white/[.145]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-foreground/80">© {year} {copyrightName}. All rights reserved.</p>
        <ul className="flex flex-wrap items-center gap-4 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline hover:underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
