import { FaJava } from "react-icons/fa6";
import {
  SiSpringboot,
  SiPostgresql,
  SiDocker,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import Link from "next/link";
import { ArrowRight, ArrowDown, FileText, Coffee } from "lucide-react";
import {
  Portrait,
  Social,
  Bio,
  Contact,
  Background,
  Education,
  Card,
} from "./sections";
import { person, projects } from "./data";
import { meta, origin } from "./server";

export const metadata = meta(
  "Faisal Ahmad — Software Engineer & Backend Enthusiast",
  "Faisal Ahmad is a software engineer based in Bengaluru, India, exploring Java backend engineering, full-stack development and modern software systems through professional experience and personal projects.",
  "/",
);
export default function Home() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: person.name,
          url: origin.href,
          jobTitle: "Project Engineer",
          worksFor: { "@type": "Organization", name: "Wipro Technologies" },
          sameAs: [person.github, person.linkedin, person.x],
        })}
      </script>
      <div className="hero">
        <div>
          <div className="label intro">
            Software Engineer · Bengaluru, India
          </div>
          <h1>
            Faisal <em>Ahmad.</em>
          </h1>
          <p>
            I build Java backends and full-stack applications. At <b>Wipro</b>,
            I work on Spring Boot services, track down bugs, and test fixes.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              Explore my work <ArrowDown />
            </a>
            <Link href="/resume" className="btn">
              <FileText />
              View résumé
            </Link>
          </div>
          <div className="hero-links">
            <Social />
            <a href="#coffee">
              <Coffee /> Coffee break
            </a>
          </div>
        </div>
        <Portrait hero />
      </div>
      <ul className="tools" aria-label="Technologies I use">
        <li>
          <FaJava /> Java
        </li>
        <li>
          <SiSpringboot /> Spring Boot
        </li>
        <li>
          <SiPostgresql /> PostgreSQL
        </li>
        <li>
          <SiReact /> React
        </li>
        <li>
          <SiTypescript /> TypeScript
        </li>
        <li>
          <SiDocker /> Docker
        </li>
      </ul>
      <section id="work">
        <div className="flex justify-between items-center mb-8">
          <h2>Selected work</h2>
          <Link className="more" href="/work">
            View all work <ArrowRight />
          </Link>
        </div>
        <div className="pair">
          {projects.map((item) => (
            <Card key={item.slug} item={item} />
          ))}
        </div>
      </section>
      <Background />
      <Bio illustrated />
      <Education />
      <Contact />
    </>
  );
}
