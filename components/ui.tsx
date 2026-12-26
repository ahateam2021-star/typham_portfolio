import Link from "next/link";

type ArrowProps = {
  className?: string;
  direction?: "right" | "left" | "down";
};

const arrowPaths = {
  right: "M3 8h10M8.5 3.5 13 8l-4.5 4.5",
  left: "M13 8H3M7.5 3.5 3 8l4.5 4.5",
  down: "M8 3v10M3.5 8.5 8 13l4.5-4.5",
};

export function Arrow({ className, direction = "right" }: ArrowProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={arrowPaths[direction]} />
    </svg>
  );
}

export function ArrowPill({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link href={href} className="arrow-pill">
      <span className="icon-circle bg-canvas text-ink">
        <Arrow />
      </span>
      {children}
    </Link>
  );
}

export function Badges({ className = "", items }: { className?: string; items: string[] }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="badge">
          {item}
        </li>
      ))}
    </ul>
  );
}
