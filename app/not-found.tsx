import Link from "next/link";
export default function Missing() {
  return (
    <section>
      <small>404</small>
      <h1>Page not found.</h1>
      <Link className="btn mt-6" href="/">
        Back home
      </Link>
    </section>
  );
}
