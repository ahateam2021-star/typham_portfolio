export function Wordmark({ className = "text-[24px]" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-medium leading-none tracking-[-0.03em] ${className}`}>
      typhm
      <span aria-hidden="true" className="ml-[0.06em] size-[0.24em] rounded-full bg-ember" />
    </span>
  );
}
