import { person } from "./data";
export const origin = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
);
if (
  origin.protocol !== "https:" &&
  !(origin.hostname === "localhost" && origin.protocol === "http:")
)
  throw new Error("SITE_URL must be HTTPS or local HTTP");
export function meta(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: ["/share"] },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: ["/share"],
    },
  };
}
export async function repository(name: string) {
  const url = person.github + "/" + name;
  try {
    const r = await fetch("https://api.github.com/repos/FaisalAI541/" + name, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(3500),
    });
    if (r.ok) {
      const data = await r.json();
      if (data.html_url === url && !data.private)
        return {
          url,
          date: new Date(data.pushed_at).toISOString().slice(0, 10),
          language: String(data.language || ""),
        };
    }
  } catch {}
  return { url, date: "", language: "" };
}
