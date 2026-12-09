type Props = {
  index: string;
  label: string;
  title?: string;
  note?: string;
  id?: string;
};

/** Reference-style section head: 01 / LABEL, then a 52px statement. */
export function SectionHead({ index, label, title, note, id }: Props) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {index} / {label}
        </p>
        {note ? (
          <p className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-dim sm:block">
            {note}
          </p>
        ) : null}
      </div>

      {title ? (
        <h2
          id={id}
          className="mt-5 max-w-[720px] text-balance text-[34px] font-[650] leading-[1.1] tracking-[-0.03em] text-fg sm:text-[44px] lg:text-[52px]"
        >
          {title}
        </h2>
      ) : null}
    </div>
  );
}
