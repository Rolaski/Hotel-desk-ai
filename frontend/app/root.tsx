import type { ReactNode } from "react";
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import latin from "@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url";
import latinExt from "@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-ext-wght-normal.woff2?url";
import type { Route } from "./+types/root";
import "./styles/tokens.css";
import "./styles/base.css";

export const links: Route.LinksFunction = () => [
  ...[latin, latinExt].map((href) => ({
    rel: "preload",
    href,
    as: "font" as const,
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  })),
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#000814" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="on-dark" style={{ minHeight: "100svh", padding: "var(--gutter)", color: "var(--white)", display: "grid", alignContent: "center", justifyItems: "start", gap: "1.5rem" }}>
      <h1 style={{ fontSize: "var(--text-title)" }}>{missing ? "Nie ma takiej strony" : "Strona się nie wczytała"}</h1>
      <p style={{ color: "var(--on-dark-soft)", fontSize: "var(--text-lead)" }}>
        {missing ? "Sprawdź adres albo wróć na początek." : "Odśwież stronę. Jeśli to nie pomoże, wróć na początek."}
      </p>
      <Link className="button" to="/">
        Wróć na stronę główną
      </Link>
    </main>
  );
}
