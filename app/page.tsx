import Image from "next/image";
import TrafficDemo from "@/components/TrafficDemo";
import { links, projects, scotiabank, tiny } from "@/data/work";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <header className="hero" id="top">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#franco">Franco</a>
          <a href="#projects">Projects</a>
          <a href={links.resume}>Resume</a>
          <a href="#contact">Contact</a>
        </nav>
        <h1>Juhi Bhandari</h1>
        <p className="lead">
          I&rsquo;m a software engineer in Toronto. At Scotiabank I work on the systems that move payments. Outside work I build things people can use, like a free French course.
        </p>
        <TrafficDemo />
      </header>

      <main>
        <section className="work wrap" id="work">
          <div className="work-head">
            <h2>Scotiabank</h2>
            <p>Software Engineer, Cash Management Technology</p>
            <p>Toronto, December 2025 to present</p>
          </div>
          <dl>
            {scotiabank.map((w) => (
              <div key={w.title}>
                <dt>{w.title}</dt>
                <dd>{w.body}</dd>
              </div>
            ))}
          </dl>
          <p className="tools">Working with IBM App Connect Enterprise, ESQL and SQL.</p>
        </section>

        <section className="franco" id="franco">
          <div className="wrap">
            <h2>Franco</h2>
            <p className="big">A free French course that takes you from the alphabet to C2, with practice for Canada&rsquo;s French exams.</p>
            <p className="actions">
              <a className="btn" href="https://franco-dsh.pages.dev">Try Franco</a>
              <a href="https://github.com/jabhandari/franco">See the code</a>
            </p>
          </div>
          <a className="shot" href="https://franco-dsh.pages.dev" aria-label="Open Franco">
            <Image src="/franco.webp" width={1374} height={694} alt="Franco home page with a French question to try: Excusez-moi, la gare, c’est… ?" />
          </a>
          <div className="wrap franco-detail">
            <div>
              <h3>Practice that talks back</h3>
              <p>Learners speak out loud and get a transcript with corrections. Every AI reply is checked before it appears, and a backup model steps in if the first one fails.</p>
            </div>
            <div>
              <h3>Nothing ships unchecked</h3>
              <p>Lessons go through two different AI reviewers, then a person makes the final call.</p>
            </div>
            <div>
              <h3>A real course</h3>
              <p>90 topics and 50 original stories. Mistakes return on a schedule until you get them right, and friends can race each other live.</p>
            </div>
            <p className="credit">Built with <a href="https://github.com/Samyakk123">Samyak</a> using React, TypeScript, Node.js and PostgreSQL.</p>
          </div>
        </section>

        <section className="wrap lens" id="latencylens">
          <h2>LatencyLens</h2>
          <div className="lens-body">
            <p className="big">The system at the top of this page tied for third overall at MLH&rsquo;s Production Engineering Hackathon.</p>
            <p>A teammate and I built a link shortener, then pushed it until it broke. The database ran out of connections at 200 users. Adding a cache in front of it fixed that, and alerts in Discord told us when anything went down.</p>
            <table>
              <caption>Load test results</caption>
              <thead><tr><td /><th scope="col">Before</th><th scope="col">After</th></tr></thead>
              <tbody>
                <tr><th scope="row">Time for 95% of requests</th><td>3.8 s</td><td>under 200 ms</td></tr>
                <tr><th scope="row">Requests that fail</th><td>8%</td><td>under 1%</td></tr>
              </tbody>
            </table>
            <p>We also tied for first in documentation, and for second in reliability, scalability and incident response.</p>
            <p><a href="https://github.com/jabhandari/LatencyLens">See the code</a></p>
          </div>
        </section>

        <section className="wrap lens" id="open-source">
          <h2>Open source</h2>
          <div className="lens-body">
            <p className="big">I contribute to Hyperledger Identus, a Linux Foundation project for digital identity.</p>
            <p>If you restore a digital wallet from a backup, it should still receive the messages sent while it was gone. I wrote the end-to-end test that proves it does.</p>
            <p><a href="https://github.com/hyperledger-identus/sdk-ts/pull/545">TypeScript version, merged</a></p>
            <p><a href="https://github.com/hyperledger-identus/sdk-swift/pull/232">Swift version, in review</a></p>
          </div>
        </section>

        <section className="wrap projects" id="projects">
          <h2>More projects</h2>
          <ul className="rows">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.href}>
                  <b>{p.name}</b>
                  <span>{p.what}</span>
                  <span className="tech">{p.tech}</span>
                  <span className="act">{p.action}</span>
                </a>
              </li>
            ))}
          </ul>
          <h3>Small builds from 100 Days of Code</h3>
          <ul className="tiny">
            {tiny.map((t) => (
              <li key={t.name}><a href={t.href}>{t.name}</a> {t.what}</li>
            ))}
          </ul>
        </section>

        <section className="wrap lens" id="education">
          <h2>Education</h2>
          <div className="lens-body">
            <p><b>Seneca Polytechnic</b><br />Diploma in Computer Programming, with honours, 2025</p>
            <p><b>University of Mumbai</b><br />Studied toward a BSc in Information Technology, 2021 to 2023</p>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Say hello</h2>
          <a className="mail" href={links.email}>juhibhandari774<wbr />@gmail.com</a>
          <p>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.resume}>Resume</a>
          </p>
        </div>
      </footer>
    </>
  );
}
