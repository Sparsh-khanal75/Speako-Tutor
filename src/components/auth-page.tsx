import { Header } from "./header";
import { Kites } from "./kites";

/** The form beside the kites. On a narrow screen the kites are below it. */
export function AuthPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="grid flex-1 max-lg:grid-rows-[1fr_auto] lg:grid-cols-2">
        <main id="main" className="py-12 lg:self-center lg:pl-[max(0px,calc((100vw-1168px)/2))]">
          <div className="wrap max-w-lg! lg:mx-0">{children}</div>
        </main>
        <aside aria-label="Hear some French" className="dusk flex flex-col justify-end overflow-hidden bg-night max-lg:pt-6">
          <Kites />
        </aside>
      </div>
    </>
  );
}
