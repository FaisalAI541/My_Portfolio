import { Gallery } from "../client";
import { Card } from "../sections";
import { projects } from "../data";
import { meta } from "../server";
export const metadata = meta(
  "Work | Faisal Ahmad",
  "Independent Java backend, full-stack and frontend projects.",
  "/work",
);
export default function Work() {
  const items = [
    ...projects,
    {
      slug: "",
      title: "GetYourFood",
      repo: "GetYourFood",
      category: "Frontend",
      field: "Food ordering",
      summary:
        "A restaurant browser with menu categories and a Redux shopping cart.",
      tech: "React · Redux Toolkit · JavaScript",
      flow: [],
      sections: [],
    },
    {
      slug: "",
      title: "Weather App",
      repo: "weatherApp",
      category: "Frontend",
      field: "Weather",
      summary:
        "Search by city to see current conditions and weather icons from OpenWeather data.",
      tech: "React · Vite · JavaScript",
      flow: [],
      sections: [],
    },
  ];
  return (
    <section>
      <h1>Work</h1>
      <Gallery categories={items.map((item) => item.category)}>
        {items.map((item) => (
          <Card key={item.repo} item={item} />
        ))}
      </Gallery>
    </section>
  );
}
