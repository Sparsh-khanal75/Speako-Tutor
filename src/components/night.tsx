/** The night sky a page opens with. It runs under the header, so the page needs <Header over />. */
export function Night({ unit, className = "", children }: { unit?: string; className?: string; children: React.ReactNode }) {
  return (
    <div data-unit={unit} className="dusk night overflow-hidden bg-night">
      <div className={`wrap pt-24 pb-10 sm:pt-32 sm:pb-14 ${className}`}>{children}</div>
    </div>
  );
}
