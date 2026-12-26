import { Arrow } from "@/components/ui";

type SectionHeaderProps = {
  /** How many items the section holds, for example "16+". */
  count?: string;
  label: string;
  title: string;
};

export function SectionHeader({ count, label, title }: SectionHeaderProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4 border-b border-mist pb-4 text-[18px] font-medium">
        <p className="flex items-center gap-3">
          <span className="icon-circle !size-6 bg-ink text-canvas [&_svg]:!size-3">
            <Arrow direction="down" />
          </span>
          {label}
        </p>
        {count ? <p className="tabular-nums">({count})</p> : null}
      </div>
      <h2 className="headline mx-auto max-w-[20ch] pb-12 pt-12 text-center md:pb-14 md:pt-16">{title}</h2>
    </div>
  );
}
