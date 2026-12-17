import { notFound } from "next/navigation";
import { articles } from "./posts";
import Link from "next/link";
import { meta } from "../server";
export const metadata = meta(
  "Engineering journal | Faisal Ahmad",
  "Engineering articles by Faisal Ahmad.",
  "/journal",
);
export default function Journal() {
  if (!articles.length) notFound();
  return (
    <section>
      <h1>Engineering journal</h1>
      {articles.map((a) => (
        <div key={a.slug}>
          <Link href={"/journal/" + a.slug}>{a.title}</Link>
          <p>{a.description}</p>
        </div>
      ))}
    </section>
  );
}
