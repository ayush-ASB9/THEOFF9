import { RoleForm } from '../role-form';

export default function FoundingEngineerPage() {
  return (
    <main className="apply-page">
      <header className="apply-page-header">
        <span className="apply-tag">[ ROLE 03 · EQUITY + REV SHARE · 18+ · GLOBAL REMOTE ]</span>
        <h1 className="apply-page-title">Founding Engineer</h1>
        <p className="apply-page-hook">
          Two products are already built in stealth. Looking for 1 sharp 18+ builder anywhere on
          Earth to own the tech, cut API waste, and keep everything fast as real users come in
          (non-co-founder core role).
        </p>

        <section className="apply-page-section" aria-labelledby="the-deal">
          <h2 id="the-deal" className="apply-page-section-title">THE DEAL</h2>
          <p className="apply-page-section-body">
            The prototypes are built and working—now they need someone who actually knows
            engineering to make them rock-solid. You'll own the codebase, databases, and cloud
            setup so nothing crashes when we open the doors.
          </p>
        </section>

        <section className="apply-page-section" aria-labelledby="what-youll-do">
          <h2 id="what-youll-do" className="apply-page-section-title">WHAT YOU'LL ACTUALLY DO</h2>
          <ul className="apply-page-bullets">
            <li>Clean up bugs and stabilize full-stack apps and databases</li>
            <li>Cut LLM latency and token burn so our APIs stay fast and cheap</li>
            <li>Set up clean deployments, auth, rate limits, and cloud infra</li>
            <li>Ship updates fast with zero meetings or corporate process</li>
          </ul>
        </section>

        <section className="apply-page-section" aria-labelledby="who-this-is-for">
          <h2 id="who-this-is-for" className="apply-page-section-title">WHO THIS IS FOR</h2>
          <ul className="apply-page-bullets">
            <li>18+ student or indie dev anywhere in the world who ships fast</li>
            <li>Comfortable working with TypeScript/Next.js, Python APIs, Postgres, and cloud tools</li>
            <li>You care more about making things work cleanly than over-complicating them</li>
          </ul>
        </section>

        <section className="apply-page-section" aria-labelledby="what-you-get">
          <h2 id="what-you-get" className="apply-page-section-title">WHAT YOU GET</h2>
          <ul className="apply-page-bullets">
            <li>Meaningful early core equity + direct revenue share once paid plans go live</li>
            <li>Full technical ownership over real products with real users</li>
            <li>Direct say in how we build everything next at THEOFF9</li>
          </ul>
        </section>

        <RoleForm
          role="founding-engineer"
          roleTitle="Founding Engineer"
          roleDescription=""
        />
      </header>
    </main>
  );
}