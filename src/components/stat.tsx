export function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex flex-col-reverse justify-end px-4 py-4 sm:px-5">
      <dt className="leading-tight text-soft">{label}</dt>
      <dd className="text-3xl leading-tight font-semibold tabular-nums [font-stretch:112%]">{value}</dd>
    </div>
  );
}
