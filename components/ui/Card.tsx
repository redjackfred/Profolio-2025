"use client";

import Image from "next/image";
import Link from "next/link";

export type CardAction =
  | { type: "link"; label: string; href: string }
  | { type: "button"; label: string; onClick?: () => void };

export type CardProps = {
  imageSrc?: string;
  imageAlt?: string;
  title: string;
  description?: string;
  tags?: string[];
  actions?: CardAction[];
  href?: string;
  className?: string;
};

export default function Card({
  imageSrc,
  imageAlt = "",
  title,
  description,
  tags = [],
  actions = [],
  href,
  className = "",
}: CardProps) {
  const CardInner = (
    <>
      {imageSrc ? (
        <div className="relative w-full aspect-video overflow-hidden rounded-t-lg">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(min-width: 640px) 384px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-semibold tracking-tight">{title}</h3>
        {description ? (
          <p className="mt-2 text-sm text-foreground/80">{description}</p>
        ) : null}
        {tags.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs rounded-full border border-black/[.08] dark:border-white/[.145] px-2 py-0.5"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );

  return (
    <div
      className={[
        "rounded-lg border border-black/[.08] dark:border-white/[.145] bg-background shadow-sm",
        "transition-shadow hover:shadow-md",
        className,
      ].join(" ")}
    >
      {href ? (
        <Link href={href} className="block focus:outline-none">
          {CardInner}
        </Link>
      ) : (
        <div>{CardInner}</div>
      )}
      {actions.length ? (
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 flex flex-wrap gap-2">
          {actions.map((a, idx) =>
            a.type === "link" ? (
              <Link
                key={idx}
                href={a.href}
                className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium border border-black/[.08] dark:border-white/[.145] hover:bg-foreground hover:text-background transition-colors"
              >
                {a.label}
              </Link>
            ) : (
              <button
                key={idx}
                type="button"
                onClick={a.onClick}
                className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium border border-black/[.08] dark:border-white/[.145] hover:bg-foreground hover:text-background transition-colors"
              >
                {a.label}
              </button>
            )
          )}
        </div>
      ) : null}
    </div>
  );
}
