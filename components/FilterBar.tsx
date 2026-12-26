type FilterBarProps<T extends string> = {
  active: T;
  label: string;
  onChange: (filter: T) => void;
  options: T[];
};

export function FilterBar<T extends string>({ active, label, onChange, options }: FilterBarProps<T>) {
  return (
    <div className="mb-10 flex flex-wrap justify-center gap-2 md:mb-14" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === active} onClick={() => onChange(option)} className="choice">
          {option}
        </button>
      ))}
    </div>
  );
}
