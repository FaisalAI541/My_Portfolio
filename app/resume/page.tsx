import { pdf } from "../data";
import { meta } from "../server";
export const metadata = meta(
  "Résumé | Faisal Ahmad",
  "View or download Faisal Ahmad’s original engineering résumé.",
  "/resume",
);
export default function Page() {
  return (
    <section>
      <h1>Résumé</h1>
      <div className="actions my-6">
        <a className="btn primary" download href={pdf}>
          Download résumé
        </a>
        <a className="btn" href={pdf}>
          Open PDF
        </a>
      </div>
      <iframe
        title="Faisal Ahmad’s résumé"
        src={pdf}
        className="w-full h-[80vh]"
      />
    </section>
  );
}
