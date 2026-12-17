import { projects, person } from "../../data";
import { meta } from "../../server";
import { Preview } from "../../sections";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function find({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return meta(p.title + " | Faisal Ahmad", p.summary, "/work/" + p.slug);
}
const request = {
  title: "Java meetup",
  description: "An evening of talks",
  venue: "Hall A",
  eventDate: "2030-08-01T18:00:00",
  totalSeats: 80,
  price: 200,
};
export default async function Study(props: Props) {
  const p = await find(props),
    url = person.github + "/" + p.repo;
  return (
    <section className="read">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: p.title,
          description: p.summary,
          codeRepository: url,
          programmingLanguage: "Java",
        })}
      </script>
      <Link href="/work">← All work</Link>
      <div className="label mt-10">Independent project · {p.field}</div>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      <small>{p.tech}</small>
      <a href={url} className="btn my-7">
        View on GitHub ↗
      </a>
      <Preview book={p.slug === "bookit"} />
      {p.slug === "urbanfix" && (
        <small>Local frontend capture without a running API</small>
      )}
      {p.sections.map(([title, text], i) => (
        <div key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
          {title.includes("architecture") || title === "Backend and API" ? (
            <figure>
              <figcaption>Architecture illustration · Request path</figcaption>
              <ol>
                {p.flow.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </figure>
          ) : null}
          {p.slug === "bookit" && i === 2 && (
            <pre>
              POST /api/events
              {"\n" +
                JSON.stringify(request, null, 2) +
                "\n\n201 Created\n" +
                JSON.stringify(
                  {
                    id: 1,
                    ...request,
                    availableSeats: 80,
                    createdAt: "2029-01-01T12:00:00",
                  },
                  null,
                  2,
                )}
            </pre>
          )}
        </div>
      ))}
    </section>
  );
}
