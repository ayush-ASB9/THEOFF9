import Link from 'next/link';

const roles = [
  {
    href: '/apply/founders-office',
    title: "Founder's Office Intern",
    description: 'Work directly with the founding team on strategy, operations, and special projects.',
  },
  {
    href: '/apply/gtm-fellowship',
    title: 'GTM Fellow',
    description: 'Own go-to-market experiments: growth, sales, partnerships, and community.',
  },
  {
    href: '/apply/founding-engineer',
    title: 'Founding Engineer',
    description: 'Build core product from day one. Ship fast, own architecture, set the bar.',
  },
];

export default function ApplyHubPage() {
  return (
    <main className="apply-hub">
      <header className="apply-header">
        <h1 className="apply-title">careers</h1>
        <p className="apply-subtitle">open roles at theoff9</p>
      </header>
      <ul className="apply-roles" role="list">
        {roles.map((role) => (
          <li key={role.href} className="apply-role">
            <Link href={role.href} className="apply-role-link">
              <div className="apply-role-content">
                <h2 className="apply-role-title">{role.title}</h2>
                <p className="apply-role-description">{role.description}</p>
              </div>
              <span className="apply-role-arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}