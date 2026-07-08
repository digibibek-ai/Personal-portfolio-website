import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-sky-500 text-white shadow-glow hover:bg-sky-600"
      : "border border-sky-200 bg-white/70 text-ink hover:border-sky-400 hover:bg-sky-50";

  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition ${styles}`}>
      {children}
    </Link>
  );
}
