"use client";

export default function Swatch({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            aria-pressed={active}
            className={`min-w-[3rem] rounded-brand border px-4 py-2 text-sm transition-colors duration-brand ${active ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface text-ink hover:border-ink"}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
