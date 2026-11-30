import { RoleForm } from '../role-form';

export default function FoundersOfficePage() {
  return (
    <main className="apply-page">
      <header className="apply-page-header">
        <span className="apply-tag">[ ROLE 01 · 3-MONTH INTERNSHIP · 1 SPOT · GLOBAL REMOTE ]</span>
        <h1 className="apply-page-title">Founder's Office Intern</h1>
        <p className="apply-page-hook">
          We've built 2 products in stealth. Looking for 1 hungry student anywhere on Earth who
          wants to start their own company someday. Basically a 3-month mini-founder seat.
        </p>

        <section className="apply-page-section" aria-labelledby="the-deal">
          <h2 id="the-deal" className="apply-page-section-title">THE DEAL</h2>
          <p className="apply-page-section-body">
            Most student internships give you boring tasks nobody else wants. Here, you sit right
            next to me and help take two real products from stealth to their first users. You'll
            jump between hiring people, managing a small team, content, GTM, and fixing whatever
            breaks during launch.
          </p>
        </section>

        <section className="apply-page-section" aria-labelledby="what-youll-do">
          <h2 id="what-youll-do" className="apply-page-section-title">WHAT YOU'LL ACTUALLY DO</h2>
          <ul className="apply-page-bullets">
            <li>Hire and manage a small team of student fellows</li>
            <li>Run daily content, outreach, and early user onboarding</li>
            <li>Talk to real users, find out what sucks, and help fix it fast</li>
            <li>Keep launch ops moving without waiting to be told what to do</li>
          </ul>
        </section>

        <section className="apply-page-section" aria-labelledby="who-this-is-for">
          <h2 id="who-this-is-for" className="apply-page-section-title">WHO THIS IS FOR</h2>
          <ul className="apply-page-bullets">
            <li>High school or college student anywhere in the world</li>
            <li>Zero prior experience needed (seriously—we care about speed, not a resume)</li>
            <li>You're the person who figures things out on Google/YouTube in 10 minutes instead of asking for instructions</li>
            <li>You want to be a founder someday and want to see how 0-to-1 actually works</li>
          </ul>
        </section>

        <section className="apply-page-section" aria-labelledby="what-you-get">
          <h2 id="what-you-get" className="apply-page-section-title">WHAT YOU GET</h2>
          <ul className="apply-page-bullets">
            <li>Learn how to use existing AI tools and build simple automations to do the work of 5 people</li>
            <li>Official THEOFF9 Internship Certificate + a personal recommendation from me if you crush it</li>
            <li>A permanent core role after 3 months if you prove yourself</li>
          </ul>
        </section>

        <RoleForm
          role="founders-office"
          roleTitle="Founder's Office Intern"
          roleDescription=""
        />
      </header>
    </main>
  );
}