import Image from 'next/image';
import Link from 'next/link';
import styles from './apply.module.css';

export default function ApplyPage() {
  return (
    <main className={styles.page}>
      <header className="apply-page-header">
        <Link href="/" className="apply-back-link" aria-label="Back to home">
          <Image
            className="apply-mark"
            src="/theoff9-mark.png"
            alt=""
            width={24}
            height={24}
          />
          ← THEOFF9
        </Link>
        <span className="apply-tag">[ THEOFF9 · STEALTH · GLOBAL REMOTE ]</span>
        <h1 className="apply-page-title">we're building in the dark. come help.</h1>
        <p className="apply-page-hook">
          two products are already built. we don't care about your resume, your grades, what school you go to,
          or where on earth you live. if you move fast and figure things out without hand-holding, pick a seat.
        </p>
      </header>

      <section className="apply-roles-grid" aria-label="Open roles">
        <Link
          href="/apply/founders-office"
          className="apply-role-card"
        >
          <span className="apply-role-tag">[ 01 · 3 MONTHS · 1 SEAT ]</span>
          <h2 className="apply-role-title">Founder's Office Intern</h2>
          <p className="apply-role-description">
            a mini-founder seat. hire people, run launch ops, learn AI automations,
            take real products to their first users.
          </p>
        </Link>

        <Link
          href="/apply/gtm-fellowship"
          className="apply-role-card"
        >
          <span className="apply-role-tag">[ 02 · 4 WEEKS · 6 SEATS ]</span>
          <h2 className="apply-role-title">THEOFF9 GTM Fellowship</h2>
          <p className="apply-role-description">
            6 kids, 4 weeks, zero ad spend. get our first drop into the hands of real people.
          </p>
        </Link>

        <Link
          href="/apply/founding-engineer"
          className="apply-role-card"
        >
          <span className="apply-role-tag">[ 03 · EQUITY + REV SHARE · 18+ ]</span>
          <h2 className="apply-role-title">Founding Engineer</h2>
          <p className="apply-role-description">
            the prototypes work. now come own the code, cut API burn, and keep things
            from breaking under real traffic.
          </p>
        </Link>
      </section>

      <footer className="apply-footer">
        <p>questions: careers@theoff9.xyz</p>
      </footer>
    </main>
  );
}