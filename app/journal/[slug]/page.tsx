import { articles } from "../posts";
import { notFound } from "next/navigation";
import { meta } from "../../server";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import highlight from "rehype-highlight";
import slugify from "rehype-slug";
import { readFile } from "node:fs/promises";
type Props = { params: Promise<{ slug: string }> };
async function find({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await find(props);
  return meta(a.title, a.description, "/journal/" + a.slug);
}
export default async function Post(props: Props) {
  const a = await find(props);
  const source = await readFile(
    process.cwd() + "/journal/" + a.slug + ".mdx",
    "utf8",
  );
  const headings: { id: string; title: string }[] = [];
  const { default: Body } = await evaluate(source, {
    ...runtime,
    rehypePlugins: [
      slugify,
      highlight,
      () => (tree) => {
        for (const h of tree.children)
          if (h.type === "element" && h.tagName === "h2")
            headings.push({
              id: String(h.properties.id),
              title: h.children
                .map((c: { type: string; value?: string }) =>
                  c.type === "text" ? c.value : "",
                )
                .join(""),
            });
      },
    ],
  });
  return (
    <section className="read">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          datePublished: a.date,
        }).replaceAll("<", "\\u003c")}
      </script>
      <h1>{a.title}</h1>
      <small>
        {a.date} · {Math.ceil(source.split(/\s+/).length / 210)} min read
      </small>
      {headings.map((h) => (
        <div key={h.id}>
          <a href={"#" + h.id}>{h.title}</a>
        </div>
      ))}
      <Body />
    </section>
  );
}
