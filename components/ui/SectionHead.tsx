type Props = {
  index: string;
  label: string;
  title?: string;
  note?: string;
  id?: string;
};

/** Numbered section head: 01 / LABEL, optional statement, hairline. */
export function SectionHead({ index, label, title, note, id }: Props) {
  return (
    <div className="border-t border-line pt-5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow flex items-center gap-2 text-fg">
          <span className="text-dim">{index}</span>
          <span className="text-line-2">/</span>
          <span>{label}</span>
        </p>
        {note ? (
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            {note}
          </p>
        ) : null}
      </div>

      {title ? (
        <h2
          id={id}
          className="mt-6 max-w-3xl text-balance text-[27px] font-semibold leading-[1.15] tracking-[-0.03em] text-fg sm:text-[34px] lg:text-[40px]"
        >
          {title}
        </h2>
      ) : null}
    </div>
  );
}
