import { RoleForm } from '../role-form';

export default function GTMFellowshipPage() {
  return (
    <main className="apply-page">
      <header className="apply-page-header">
        <span className="apply-tag">[ ROLE 02 · 4-WEEK COHORT · 6 SPOTS · GLOBAL REMOTE ]</span>
        <h1 className="apply-page-title">THEOFF9 GTM Fellowship</h1>
        <p className="apply-page-hook">
          6 spots. 4 weeks. Open to students anywhere on Earth. Help launch our first stealth
          product and learn how distribution actually works.
        </p>

        <section className="apply-page-section" aria-labelledby="the-deal">
          <h2 id="the-deal" className="apply-page-section-title">THE DEAL</h2>
          <p className="apply-page-section-body">
            Good products fail all the time because nobody knows they exist. We're picking 6
            high-energy students to form our first growth cohort and get our upcoming product
            into the hands of real users.
          </p>
        </section>

        <section className="apply-page-section" aria-labelledby="what-youll-do">
          <h2 id="what-youll-do" className="apply-page-section-title">WHAT YOU'LL ACTUALLY DO</h2>
          <ul className="apply-page-bullets">
            <li>Post sharp, honest content on X, LinkedIn, and student communities</li>
            <li>Bring in early beta users and help them get started</li>
            <li>Tell us what users actually say—good or bad</li>
            <li>Test creative ways to grow without spending a dollar on ads</li>
          </ul>
        </section>

        <section className="apply-page-section" aria-labelledby="who-this-is-for">
          <h2 id="who-this-is-for" className="apply-page-section-title">WHO THIS IS FOR</h2>
          <ul className="apply-page-bullets">
            <li>School or college student anywhere in the world—zero marketing experience required</li>
            <li>You know how people talk online and aren't afraid to put yourself out there</li>
            <li>You can show up for 1 focused hour every day for 4 weeks</li>
          </ul>
        </section>

        <section className="apply-page-section" aria-labelledby="what-you-get">
          <h2 id="what-you-get" className="apply-page-section-title">WHAT YOU GET</h2>
          <ul className="apply-page-bullets">
            <li>Hands-on experience growing a real product from zero</li>
            <li>Official THEOFF9 GTM Fellowship Certificate + LinkedIn recommendation</li>
            <li>Performance rewards on real results you bring in</li>
            <li>Top 2 fellows get offered permanent core roles after the 4 weeks</li>
          </ul>
        </section>

        <RoleForm
          role="gtm-fellowship"
          roleTitle="GTM Fellowship"
          roleDescription=""
        />
      </header>
    </main>
  );
}