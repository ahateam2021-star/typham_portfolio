import Link from "next/link";
import { Arrow } from "@/components/ui";

type Neighbor = {
  href: string;
  title: string;
};

type PageNeighborsProps = {
  label: string;
  next?: Neighbor;
  previous?: Neighbor;
};

export function PageNeighbors({ label, next, previous }: PageNeighborsProps) {
  return (
    <nav className="shell section" aria-label={label}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {previous ? (
          <Link href={previous.href} className="group flex items-center gap-4 rounded-card border border-mist p-5 transition-colors hover:border-ink">
            <span className="icon-circle bg-ink text-canvas">
              <Arrow direction="left" />
            </span>
            <span>
              <span className="block text-smoke">Previous</span>
              <span className="block text-[18px] font-medium">{previous.title}</span>
            </span>
          </Link>
        ) : null}
        {next ? (
          <Link
            href={next.href}
            className="group flex items-center justify-end gap-4 rounded-card border border-mist p-5 text-right transition-colors hover:border-ink sm:col-start-2"
          >
            <span>
              <span className="block text-smoke">Next</span>
              <span className="block text-[18px] font-medium">{next.title}</span>
            </span>
            <span className="icon-circle bg-ink text-canvas">
              <Arrow />
            </span>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
