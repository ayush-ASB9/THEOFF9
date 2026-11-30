import Image from 'next/image';
import Link from 'next/link';
import styles from './home.module.css';

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-label="THEOFF9">
        <Image
          className={styles.mark}
          src="/theoff9-mark.png"
          alt="THEOFF9 sliced O mark"
          width={44}
          height={44}
          priority
        />
        <p className={styles.wordmark}>THEOFF9</p>
        <h1 className={styles.tagline}>smthing is being built.</h1>
        <p className={styles.slots}>
          01 / REDACTED <span aria-hidden="true">·</span> 02 / REDACTED
        </p>
        <Link className={styles.cta} href="/apply">
          ENTER CAREERS <span aria-hidden="true">→</span>
        </Link>
      </section>

      <footer className={styles.footer}>
        <span>GLOBAL REMOTE</span>
        <span aria-hidden="true">·</span>
        <a href="mailto:careers@theoff9.xyz">careers@theoff9.xyz</a>
      </footer>
    </main>
  );
}
