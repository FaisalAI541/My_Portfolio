import "./style.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import { Header, Support } from "./client";
import { CoffeeCup } from "./art";
import { Social } from "./sections";
import { origin } from "./server";
import { articles } from "./journal/posts";
import { person } from "./data";
import Link from "next/link";
export const metadata = { metadataBase: origin };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
      data-scroll-behavior="smooth"
    >
      <body id="top">
        <ThemeProvider
          attribute={["class", "data-theme"]}
          defaultTheme="light"
          enableSystem={false}
        >
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header journal={!!articles.length} />
          <main id="main" className="wrap">
            {children}
          </main>
          <aside
            id="coffee"
            className="wrap coffee-break"
            aria-labelledby="coffee-heading"
          >
            <div>
              <small>HTTP 418 · I’m a teapot</small>
              <h2 id="coffee-heading">
                Java is free.
                <br />
                <em>Coffee isn’t.</em>
              </h2>
              <p>
                I told the bug I’d sleep on it. Apparently we’re both staying
                up.
              </p>
              <Support />
            </div>
            <CoffeeCup />
          </aside>
          <footer>
            <div className="wrap flex flex-wrap items-center justify-between gap-7">
              <div>
                <Link className="logo" href="/">
                  Faisal<span>.</span>
                </Link>
                <p>Software engineer in Bengaluru, India.</p>
                <Social />
              </div>
              <small>
                © {new Date().getFullYear()} {person.name}
                <br />
                <a href="#top">Back to top ↑</a>
              </small>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
