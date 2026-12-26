import Link from "next/link";
import { Arrow } from "@/components/ui";

export function BackLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline hover:underline-offset-4">
      <Arrow direction="left" className="size-4" />
      {children}
    </Link>
  );
}
