/** One figure on the night sky. Wrap several in a <dl>. */
export function Stat({ label, value, mark = "" }: { label: string; value: number | string; mark?: string }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="flex items-center gap-2 leading-tight text-soft">{mark && <span aria-hidden className={`size-3 shrink-0 ${mark}`} />}{label}</dt>
      <dd className="text-4xl leading-none font-semibold tabular-nums [font-stretch:112%] sm:text-5xl">{value}</dd>
    </div>
  );
}
