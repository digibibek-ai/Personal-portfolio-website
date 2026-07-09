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
      ? "bg-sky-500 text-white shadow-glow hover:bg-sky-400"
      : "border border-sky-300/35 bg-slate-950/70 text-sky-50 hover:border-sky-300 hover:bg-sky-500/15";

  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition ${styles}`}>
      {children}
    </Link>
  );
}
