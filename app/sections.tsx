import { SiWipro } from "react-icons/si";
import { Stack } from "./art";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { ArrowUpRight, Mail, Phone, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CopyValue } from "./client";
import { person as p, projects } from "./data";
import { repository } from "./server";
export function Social() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={p.github}>
        <FaGithub />
      </a>
      <a aria-label="LinkedIn" href={p.linkedin}>
        <FaLinkedin />
      </a>
      <a aria-label="X" href={p.x}>
        <FaXTwitter />
      </a>
      <a aria-label="Email" href={"mailto:" + p.email}>
        <Mail />
      </a>
    </div>
  );
}
export function Preview({ book }: { book: boolean }) {
  return book ? (
    <div className="preview book">
      <div className="ticket">
        <Ticket size={38} />
        BookIt
        <div className="barcode" />
      </div>
      <small>Ticket illustration</small>
    </div>
  ) : (
    <div className="preview">
      <Image
        src="/images/urban.webp"
        width={1440}
        height={900}
        sizes="(max-width:760px) 90vw, 530px"
        alt="UrbanFix local landing page with report and community actions"
      />
    </div>
  );
}
export async function Card({ item }: { item: (typeof projects)[number] }) {
  const repo = await repository(item.repo);
  return (
    <article>
      {item.slug && (
        <Link
          aria-label={item.title + " case study"}
          href={"/work/" + item.slug}
        >
          <Preview book={item.slug === "bookit"} />
          <span className="case-icon" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </Link>
      )}
      <div className="label">
        {item.category} / {item.field}
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <small>{item.tech}</small>
      <div className="flex gap-6 mt-5 flex-wrap">
        {item.slug && (
          <Link
            aria-label={item.title + " case study"}
            href={"/work/" + item.slug}
          >
            Case study <ArrowUpRight />
          </Link>
        )}
        <a href={repo.url}>
          GitHub <ArrowUpRight />
        </a>
      </div>
      <small className="mt-3">
        Independent project · Public source{" "}
        {repo.date && "· " + repo.language + " · Updated " + repo.date}
      </small>
    </article>
  );
}
export function Portrait({ hero = false }) {
  const photo = (
    <div className="portrait">
      <Image
        src="/images/faisal.jpg"
        alt="Faisal Ahmad on a city street"
        width={768}
        height={1024}
        sizes="(max-width: 760px) 90vw, (max-width: 1200px) 38vw, 420px"
        preload={hero}
      />
    </div>
  );
  if (!hero) return photo;
  return (
    <div className="portrait-stage">
      {photo}
      <div className="role-card">
        <SiWipro aria-hidden="true" />
        <div>
          <small>Currently at Wipro</small>
          <b>Project Engineer</b>
        </div>
      </div>
    </div>
  );
}

export function Bio({ illustrated = false }) {
  return (
    <section className="bio">
      {illustrated ? <Stack /> : <Portrait />}
      <div>
        <h2>About me</h2>
        <p>
          I’m Faisal Ahmad, a software engineer based in Bengaluru, India. I
          work as a Project Engineer at Wipro Technologies.
        </p>
        <p>
          Outside work, I build projects around questions I want to understand
          better. How close should two reports be to count as duplicates? What
          happens when two people try to book the last seat?
        </p>
        <p>
          Those questions keep drawing me back to Java, databases and the
          details of building reliable APIs.
        </p>
        <Social />
      </div>
    </section>
  );
}
export function Background() {
  return (
    <>
      <section>
        <h2>Experience</h2>
        <div className="row">
          <small>
            31 Mar 2026 – Present
            <br />
            Bengaluru, India
          </small>
          <div>
            <h3>Project Engineer</h3>
            <strong className="employer">
              <SiWipro aria-hidden="true" /> Wipro Technologies · Full-time
            </strong>
            <p>
              I make small enhancements to Java and Spring Boot applications,
              investigate defects with teammates and run test cases to verify
              backend behavior. I also help troubleshoot and maintain existing
              services.
            </p>
            <small>Technology exposure · Apache Kafka and Redis</small>
          </div>
        </div>
      </section>
      <section>
        <h2>Technical expertise</h2>
        {Object.entries({
          Languages: "Java, JavaScript, TypeScript, SQL",
          Backend:
            "Spring Boot, Spring WebMVC, Spring Data JPA, Hibernate, REST APIs",
          Frontend: "React, Redux Toolkit, Next.js, Tailwind CSS",
          "Data and infrastructure":
            "PostgreSQL, PostGIS, Redis, Docker, Docker Compose, AWS S3, MinIO, Flyway, Nginx",
          "Testing and tools":
            "JUnit 5, Mockito, Testcontainers, Vitest, Maven, Git, GitHub, Swagger/OpenAPI, VS Code",
        }).map(([k, v]) => (
          <div key={k} className="row">
            <strong>{k}</strong>
            <div>{v}</div>
          </div>
        ))}
      </section>
    </>
  );
}
export function Education() {
  return (
    <section>
      <h2>Education & recognition</h2>
      <div className="row">
        <small>2021–2024 · Maharashtra, India</small>
        <div>
          <strong>
            Bachelor of Engineering in Computer Science and Engineering
          </strong>
          <p>
            Prof. Ram Meghe Institute of Technology and Research · CGPA 8.7/10
          </p>
        </div>
      </div>
      <div className="row">
        <small>October 2022</small>Design Maestro 2022 · Second runner-up in the
        college web development hackathon
      </div>
      <div className="row">
        <small>December 2021</small>National Engineering Olympiad 5.0 ·
        Qualified Round 1
      </div>
      <div className="row">
        <small>Certifications</small>ReactJS — Namaste React · JavaScript —
        Codedamn
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section>
      <h2>Let’s build something meaningful.</h2>
      <p className="max-w-xl">
        I’m always interested in discussing software engineering, technology,
        independent projects and meaningful collaborations.
      </p>
      <div className="flex flex-wrap items-center gap-1">
        <a href={"mailto:" + p.email}>
          <Mail />
          {p.email}
        </a>
        <CopyValue value={p.email} label="email" />
      </div>
      <a href={"tel:" + p.phone.replaceAll(" ", "")}>
        <Phone />
        {p.phone}
      </a>
      <Social />
    </section>
  );
}
