import { origin } from "./server";
import { projects } from "./data";
import { articles } from "./journal/posts";
export default function sitemap() {
  return [
    "/",
    "/about",
    "/contact",
    "/resume",
    "/work",
    ...projects.map((p) => "/work/" + p.slug),
    ...(articles.length
      ? ["/journal", ...articles.map((a) => "/journal/" + a.slug)]
      : []),
  ].map((path) => ({ url: new URL(path, origin).href }));
}
