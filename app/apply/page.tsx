import Link from 'next/link'

const roles = [
  {
    number: '01',
    meta: '3-MONTH INTERNSHIP · 1 SPOT · REMOTE',
    title: "Founder's Office Intern",
    summary: 'Mini-founder role spanning hiring, managing people, GTM, content, and launch ops. Zero experience needed.',
    href: '/apply/founders-office',
  },
  {
    number: '02',
    meta: '4-WEEK COHORT · 6 SPOTS · REMOTE',
    title: 'GTM Fellowship',
    summary: 'Create content on X & LinkedIn, onboard early users, and help launch our stealth product from 0 to 1.',
    href: '/apply/gtm-fellowship',
  },
  {
    number: '03',
    meta: 'EQUITY + REV SHARE · 18+ · REMOTE',
    title: 'Founding Engineer',
    summary: 'Own production stability, LLM routing, and cloud infra as we take our stealth products live.',
    href: '/apply/founding-engineer',
  },
]

export const metadata = {
  title: 'Careers | THEOFF9',
  description: 'Explore open remote roles at THEOFF9, building products in stealth.',
}

export default function CareersPage() {
  return (
    <main className="apply-shell">
      <div className="apply-column careers-column">
        <nav aria-label="Main navigation">
          <Link className="apply-back" href="/">← THEOFF9</Link>
        </nav>

        <header className="careers-header">
          <p className="apply-eyebrow">[ CAREERS · STEALTH · REMOTE ]</p>
          <h1>Join THEOFF9</h1>
          <p className="apply-description">
            We&apos;ve built 2 products in stealth. We don&apos;t care about resumes, degrees, or whether you&apos;re in school or college—only speed, ownership, and hunger to build.
          </p>
        </header>

        <section className="careers-roles" aria-label="Open roles">
          {roles.map((role) => (
            <Link className="careers-role" href={role.href} key={role.number}>
              <span className="careers-role-meta">[ {role.number} · {role.meta} ]</span>
              <span className="careers-role-title">{role.title}<span aria-hidden="true"> + →</span></span>
              <span className="careers-role-summary">{role.summary}</span>
            </Link>
          ))}
        </section>

        <footer className="careers-footer">
          Questions: <a href="mailto:careers@theoff9.xyz">careers@theoff9.xyz</a>
        </footer>
      </div>
    </main>
  )
}
