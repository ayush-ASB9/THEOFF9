import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      <header className="border-b border-[#222222] px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="font-sans font-semibold text-[1.5rem] tracking-[0.25em] uppercase">
            THEOFF9
          </h1>
          <nav className="flex items-center gap-8">
            <Link
              href="/apply"
              className="font-mono text-[12px] tracking-[0.15em] text-[#888888] hover:text-white transition-colors"
              aria-label="Careers"
            >
              [ CAREERS → ]
            </Link>
            <span className="font-mono text-[12px] tracking-[0.15em] text-[#555555]">
              careers@theoff9.xyz
            </span>
          </nav>
        </div>
      </header>

      <section className="px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-mono text-[12px] tracking-[0.15em] text-[#555555] mb-8">
              [ BUILDING IN STEALTH · GLOBAL REMOTE ]
            </p>
            <h2 className="font-sans font-semibold text-[3rem] md:text-[4.5rem] tracking-[0.02em] leading-[1.1] mb-8">
              we build products<br />that shouldn't exist.
            </h2>
            <p className="text-lg md:text-xl text-[#aaaaaa] leading-[1.7] max-w-2xl mx-auto mb-16">
              two live products. zero marketing. global remote. we don't care about credentials, we care about output.
            </p>
            <Link
              href="/apply"
              className="inline-block px-8 py-4 bg-white text-black font-sans font-semibold text-base tracking-[0.05em] hover:bg-[#cccccc] transition-colors"
              aria-label="View open roles"
            >
              [ VIEW OPEN ROLES ]
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[#222222] px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <article className="border border-[#222222] p-6 md:p-8">
              <span className="font-mono text-[11px] tracking-[0.15em] text-[#555555] block mb-4">
                [ 01 · LIVE ]
              </span>
              <h3 className="font-sans font-semibold text-[1.25rem] md:text-[1.5rem] tracking-[0.02em] mb-4">
                CHK9
              </h3>
              <p className="text-[#aaaaaa] leading-[1.7]">
                quant trading signals for crypto. real math, no fluff. used by traders who want edge, not entertainment.
              </p>
            </article>

            <article className="border border-[#222222] p-6 md:p-8">
              <span className="font-mono text-[11px] tracking-[0.15em] text-[#555555] block mb-4">
                [ 02 · LIVE ]
              </span>
              <h3 className="font-sans font-semibold text-[1.25rem] md:text-[1.5rem] tracking-[0.02em] mb-4">
                XORVAI
              </h3>
              <p className="text-[#aaaaaa] leading-[1.7]">
                ai agents that execute, not just chat. deployed in production. cutting API burn for teams that ship.
              </p>
            </article>

            <article className="border border-[#222222] p-6 md:p-8">
              <span className="font-mono text-[11px] tracking-[0.15em] text-[#555555] block mb-4">
                [ 03 · STEALTH ]
              </span>
              <h3 className="font-sans font-semibold text-[1.25rem] md:text-[1.5rem] tracking-[0.02em] mb-4">
                PROJECT 03
              </h3>
              <p className="text-[#aaaaaa] leading-[1.7]">
                the next one. if you&apos;re reading this, you might be the person we need to build it.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-[#222222] px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-mono text-[12px] tracking-[0.15em] text-[#555555] mb-6">
            [ HOW WE WORK ]
          </p>
          <h3 className="font-sans font-semibold text-[2rem] md:text-[3rem] tracking-[0.02em] mb-8 max-w-2xl mx-auto">
            no managers. no meetings. no permission slips.
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-left">
            <div>
              <h4 className="font-sans font-semibold text-[1.125rem] tracking-[0.02em] mb-2 text-white">
                ship daily
              </h4>
              <p className="text-[#aaaaaa] leading-[1.7]">
                code pushes to prod every day. if it&apos;s not live, it doesn&apos;t exist.
              </p>
            </div>
            <div>
              <h4 className="font-sans font-semibold text-[1.125rem] tracking-[0.02em] mb-2 text-white">
                own outcomes
              </h4>
              <p className="text-[#aaaaaa] leading-[1.7]">
                you own the problem end-to-end. no handoffs, no tickets, no blame.
              </p>
            </div>
            <div>
              <h4 className="font-sans font-semibold text-[1.125rem] tracking-[0.02em] mb-2 text-white">
                global by default
              </h4>
              <p className="text-[#aaaaaa] leading-[1.7]">
                timezone doesn&apos;t matter. output does. work from anywhere on earth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#222222] px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[12px] tracking-[0.15em] text-[#555555]">
            THEOFF9 · STEALTH · GLOBAL REMOTE
          </p>
          <div className="flex items-center gap-8">
            <Link
              href="/apply"
              className="font-mono text-[12px] tracking-[0.15em] text-[#888888] hover:text-white transition-colors"
              aria-label="Careers"
            >
              [ CAREERS → ]
            </Link>
            <span className="font-mono text-[12px] tracking-[0.15em] text-[#555555]">
              careers@theoff9.xyz
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}