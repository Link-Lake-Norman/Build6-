// Build6 course page — live on build6.education via the Vercel Git connection (Dec 3, 2026).
import type { Metadata } from "next";
import SponsorBanner from "../../components/SponsorBanner";
import SiteHeader from "../../components/SiteHeader";
import PublicFooter from "../../components/PublicFooter";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "Behavioral Economics & Responsible AI in Careers | BUILD6™",
  description:
    "A 6-session BUILD6™ workshop on how behavioral economics shapes career decisions in an AI world — and the Try-First approach that keeps AI from replacing the practice that builds skill.",
};

const sessions = [
  {
    number: "01",
    title: "Present Bias",
    subtitle: "Why “future you” loses",
    text: "We grab the reward that is close and put off the move that pays off later. Learn to spot present bias in your own career decisions and shrink the first step until it is easy to start today.",
    asset: "Builds: your Future-You commitment and a first step you can take this week.",
  },
  {
    number: "02",
    title: "Loss Aversion",
    subtitle: "Fear of looking behind",
    text: "Losses feel bigger than gains, so we avoid the application, the class, or the conversation that might not work out. Learn to weigh what staying put actually costs.",
    asset: "Builds: a simple risk check you can run before you talk yourself out of an opportunity.",
  },
  {
    number: "03",
    title: "Choice Overload",
    subtitle: "Too many options, no move",
    text: "Endless job boards, courses, and AI tools can freeze a decision completely. Learn to cut a long list down to a short list — and pick one next move.",
    asset: "Builds: your shortlist method and the one next move you commit to.",
  },
  {
    number: "04",
    title: "Defaults",
    subtitle: "The settings deciding for you",
    text: "Whatever is automatic usually wins: the apps you open, the suggestions you accept, the AI answers you paste. Learn to audit your defaults and reset the ones that work against you.",
    asset: "Builds: your personal defaults audit — what stays automatic, what changes.",
  },
  {
    number: "05",
    title: "Social Norms & Guardrails",
    subtitle: "Using AI responsibly",
    text: "We copy what people around us do — including their shortcuts. Learn the guardrails for responsible AI use: verify output, protect private information, and keep a human responsible for the final work.",
    asset: "Builds: your responsible-AI guardrails checklist for school and work.",
  },
  {
    number: "06",
    title: "Capstone",
    subtitle: "Your personal Nudge Plan",
    text: "Put it all together. Design the small changes to your environment, defaults, and routines that make the right career move the easy move — and commit to them in writing.",
    asset: "Builds: your personal Nudge Plan — the capstone of the workshop.",
  },
];

const enrollOptions = [
  {
    name: "Early Registration",
    price: "$149",
    note: "Full 6-session workshop at the early rate.",
    href: "https://connect.intuit.com/pay/LinkLakeNorman/scs-v1-c0c0c93a8cac4886b160ecc65143d72c4e45497a58ba49938aa85aa0217de71703a37a4a50f24a78947ba7451f8a1b40?locale=EN_US&cta=saveandcopylink",
  },
  {
    name: "Regular Registration",
    price: "$179",
    note: "Full 6-session workshop at the standard rate.",
    href: "https://connect.intuit.com/pay/LinkLakeNorman/scs-v1-c87afe3ace074a198064a24b2d459959eb2e9cf6b9354172ad9914823c2989e4816039aa244e492095b40378d9187349-1?locale=EN_US&cta=saveandcopylink",
  },
  {
    name: "Homeschool / Student",
    price: "$49",
    note: "Per-student rate for homeschool and student learners.",
    href: "https://connect.intuit.com/pay/LinkLakeNorman/scs-v1-975a96d2143446e59f44cd1b76657454a7caaa671aad4ec4a21af7647b3db44f0524a0eec77547318d4d672c476c7c6d-1?locale=EN_US&cta=saveandcopylink",
  },
  {
    name: "Webinar Seat",
    price: "$19",
    note: "One seat at a live introductory webinar session.",
    href: "https://connect.intuit.com/pay/LinkLakeNorman/scs-v1-2919af5dd7514b8dbc112dc1695f28029929a490520a47f39b0c9d2c25713a1528edfbf8cf2b4516b8dac5692ec4d4c5-1?locale=EN_US&cta=saveandcopylink",
  },
];

export default function BehavioralEconomicsAiPage() {
  return (
    <main className="public-page">
      <SiteHeader />

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>BUILD6™ ONLINE WORKSHOP</div>
          <h1 className={styles.title}>
            Behavioral Economics &amp; Responsible AI in Careers
          </h1>
          <p className={styles.lead}>
            Why do smart people put off the application, skip the practice, and
            accept the first answer an AI tool hands them? This 6-session
            workshop looks at how behavioral economics — present bias, loss
            aversion, choice overload, defaults, and social norms — shapes
            career decisions in an AI world, and teaches the Try-First
            approach: try the work yourself first, so AI supports your skill
            instead of replacing the practice that builds it.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.cta} href="#enroll">
              Enroll now
            </a>
            <a className={styles.ctaSecondary} href="#sessions">
              See the 6 sessions
            </a>
          </div>

          <div className={styles.howItWorks}>
            <div>
              <strong>Start</strong>
              <span>5-question pre-assessment before Session 1</span>
            </div>
            <div>
              <strong>Each session</strong>
              <span>A scored check, plus one career asset you build and keep</span>
            </div>
            <div>
              <strong>Finish</strong>
              <span>10-question final — 80% to pass — and your Nudge Plan capstone</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} id="sessions">
        <div className={styles.inner}>
          <div className={styles.eyebrow}>THE SIX SESSIONS</div>
          <h2 className={styles.heading}>One decision trap per session. One asset per session.</h2>
          <div className={styles.sessionGrid}>
            {sessions.map((session) => (
              <article className={styles.sessionCard} key={session.number}>
                <span className={styles.sessionNumber}>{session.number}</span>
                <h3>{session.title}</h3>
                <p className={styles.sessionSubtitle}>{session.subtitle}</p>
                <p>{session.text}</p>
                <p className={styles.sessionAsset}>{session.asset}</p>
              </article>
            ))}
          </div>

          <div className={styles.statement}>
            <strong>Try-First:</strong>
            <span>
              AI can make your output look strong while your skill stays
              untested. In this workshop you attempt the real work first,
              then use AI to check, stretch, and improve it — so the ability
              stays yours.
            </span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>CERTIFICATION</div>
          <h2 className={styles.heading}>
            Build6 Certified: Behavioral Economics &amp; Responsible AI in Careers
          </h2>
          <p className={styles.body}>
            Learners who pass every session check, complete all six session
            assets, and score at least 80% on the final earn the{" "}
            <strong>
              “Build6 Certified: Behavioral Economics &amp; Responsible AI in
              Careers”
            </strong>{" "}
            certification, issued by Build6. The certification is aligned to
            the NIST AI Risk Management Framework, ISO/IEC 42001, and NCDPI AI
            guidance.
          </p>
          <p className={styles.disclaimer}>
            This is a Build6-issued certification. It is not a NIST or ISO
            certification: the NIST AI Risk Management Framework is voluntary
            and not certifiable, and ISO/IEC 42001 certification is issued
            only by accredited certification bodies.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} id="enroll">
        <div className={styles.inner}>
          <div className={styles.eyebrow}>ENROLL</div>
          <h2 className={styles.heading}>Choose your rate and pay securely through QuickBooks.</h2>
          <div className={styles.priceGrid}>
            {enrollOptions.map((option) => (
              <article className={styles.priceCard} key={option.name}>
                <h3>{option.name}</h3>
                <p className={styles.price}>{option.price}</p>
                <p>{option.note}</p>
                <a
                  className={styles.cta}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pay {option.price}
                </a>
              </article>
            ))}
          </div>

          <div className={styles.cohortBox}>
            <div>
              <span className={styles.tag}>SCHOOLS &amp; EMPLOYERS</span>
              <h3>Bring this workshop to a group</h3>
            </div>
            <p>
              School cohorts are $1,200 for up to 20 learners; employer
              cohorts run $1,500–$2,500 depending on group size and format.
              Cohorts are booked by email — write to{" "}
              <a href="mailto:info@build6.education">info@build6.education</a>{" "}
              and we will set up your group.
            </p>
          </div>

          <div className={styles.afterPay}>
            <h3>After you pay</h3>
            <p>
              Email{" "}
              <a href="mailto:support@build6.education">
                support@build6.education
              </a>{" "}
              with your name and the email you paid with to register your seat
              and receive your course access. For any purchase or download
              trouble, contact support@build6.education (an alias of the
              info@build6.education mailbox, so your message reaches the same
              inbox). General questions:{" "}
              <a href="mailto:info@build6.education">info@build6.education</a>.
            </p>
            <p>
              Not ready to enroll?{" "}
              <a href="mailto:info@build6.education?subject=Notify%20me%20about%20new%20Build6%20courses">
                Email us to be notified when new courses launch
              </a>
              .
            </p>
          </div>

          <p className={styles.legal}>
            © 2026 LINK Lake Norman, LLC / Build6. All rights reserved. Course
            materials are licensed for the registered learner’s use only — no
            copying, sharing, or reselling. Build6 stores no card data;
            payments are processed by QuickBooks.
          </p>
        </div>
      </section>

      <SponsorBanner />
      <PublicFooter />
    </main>
  );
}
