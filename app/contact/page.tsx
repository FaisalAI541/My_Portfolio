import { Contact } from "../sections";
import { meta } from "../server";
export const metadata = meta(
  "Contact Faisal Ahmad",
  "Reach Faisal by phone, email or social profiles for engineering collaborations.",
  "/contact",
);
export default function Page() {
  return (
    <>
      <h1 className="sr-only">Contact Faisal Ahmad</h1>
      <Contact />
    </>
  );
}
