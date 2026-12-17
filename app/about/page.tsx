import { Bio, Education, Background } from "../sections";
import { meta } from "../server";
export const metadata = meta(
  "About Faisal Ahmad",
  "Experience, education and engineering interests of Faisal Ahmad at Wipro.",
  "/about",
);
export default function About() {
  return (
    <>
      <h1 className="sr-only">About Faisal Ahmad</h1>
      <Bio />
      <Background />
      <Education />
    </>
  );
}
