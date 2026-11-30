import Link from 'next/link';

export default function ApplyHubPage() {
  return (
    <main className="apply-hub">
      <header className="apply-header">
        <span className="apply-tag">[ CAREERS · STEALTH · GLOBAL REMOTE ]</span>
        <h1 className="apply-title">Work at THEOFF9</h1>
        <p className="apply-subtitle">
          We've already built 2 products in stealth. No resumes, no GPA checks, doesn't matter
          if you're in school or college or where on Earth you live. If you move fast and figure
          things out, pick a role below.
        </p>
      </header>
      <ul className="apply-roles" role="list">
        <li className="apply-role">
          <Link href="/apply/founders-office" className="apply-role-link">
            <div className="apply-role-content">
              <h2 className="apply-role-title">Founder's Office Intern</h2>
              <p className="apply-role-description">
                Work directly with the founding team on strategy, operations, and special projects.
              </p>
            </div>
            <span className="apply-role-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
        <li className="apply-role">
          <Link href="/apply/gtm-fellowship" className="apply-role-link">
            <div className="apply-role-content">
              <h2 className="apply-role-title">GTM Fellow</h2>
              <p className="apply-role-description">
                Drive go-to-market strategy, growth experiments, and user acquisition.
              </p>
            </div>
            <span className="apply-role-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
        <li className="apply-role">
          <Link href="/apply/founding-engineer" className="apply-role-link">
            <div className="apply-role-content">
              <h2 className="apply-role-title">Founding Engineer</h2>
              <p className="apply-role-description">
                Build core product from day one. Ship fast, own architecture, set the bar.
              </p>
            </div>
            <span className="apply-role-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
      </ul>
    </main>
  );
}