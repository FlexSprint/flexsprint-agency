import { createFileRoute } from "@tanstack/react-router";

import { privacy, site, siteUrl } from "@/lib/site-content";

const title = `${privacy.title} | ${site.name}`;
const description = `What personal details ${site.name} collects, why, and how to have them removed.`;

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/privacy/` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/privacy/` }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="legal">
      <a className="lback" href="/">
        ← {site.name}
      </a>
      <h1>{privacy.title}</h1>
      <p className="lmeta">Last updated {privacy.updated}</p>
      <p>{privacy.intro}</p>
      {privacy.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <ul>
            {s.body.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}
      <section>
        <h2>{privacy.contactLabel}</h2>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>
    </main>
  );
}
