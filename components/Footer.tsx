import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { contactInfo, navItems } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="shell mt-24">
      <div className="flex flex-col gap-x-10 gap-y-4 border-t border-mist py-10 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" aria-label="Typhm home" className="inline-flex min-h-11 w-fit items-center">
          <Wordmark />
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4">
              {item.label}
            </Link>
          ))}
        </nav>
        <a href={`mailto:${contactInfo.email}`} className="text-link inline-flex min-h-11 w-fit items-center break-all">
          {contactInfo.email}
        </a>
      </div>
    </footer>
  );
}
