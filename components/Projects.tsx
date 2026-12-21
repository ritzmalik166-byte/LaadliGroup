import Link from "next/link";
import { photo, projectTiles } from "@/lib/site";
import { projects } from "@/lib/projects";

const num = (i: number) => String(i + 1).padStart(2, "0");

// All four Laadli projects, each linking to its own page.
export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <div className="head">
          <div className="head__main head__main--mid">
            <p className="label" data-reveal><span>03</span>Our projects</p>
            <h2 className="h2 h2--teal" data-split>Communities rooted in <em>sacred ground.</em></h2>
          </div>
          <p className="head__aside head__aside--light" data-reveal>
            From the VIP Road corridor of Vrindavan to the land of Khatu Shyam Ji, every Laadli community is planned with patience and built on trust.
          </p>
        </div>

        <ol className="pj-stack">
          {projects.map((p, i) => (
            <li key={p.slug} className="pj-card" style={{ "--n": i } as React.CSSProperties}>
              <Link className="pj-card__inner" href={`/projects/${p.slug}/`} aria-label={`View ${p.name}`}>
                <img className="pj-card__img" src={photo(p.image)} loading="lazy" alt={`${p.name}, ${p.location}`} />
                <span className="pj-card__shade" aria-hidden="true" />
                <span className="pj-card__top">
                  <span className="pj-card__num">{num(i)} <small>/ {num(projects.length - 1)}</small></span>
                  <span className="pj__status">{p.status ?? p.detail?.keyFacts.find((f) => f.label === "Status")?.value ?? p.category}</span>
                </span>
                <span className="pj-card__body">
                  {p.devanagari && <span className="pj-card__hi" lang="hi">{p.devanagari}</span>}
                  <span className="pj-card__name">{p.name}</span>
                  <span className="pj-card__meta">{p.category}{"  ·  "}{p.location}</span>
                  <span className="pj-card__sum">{p.summary}</span>
                  <span className="pj-card__row">
                    <ul className="pj-card__facts">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                    <span className="pj-card__cta">
                      {p.status === "Coming Soon" ? "Register interest" : "View project"} <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="tiles">
          {projectTiles.map((t, i) => (
            <article className="tile" key={t.title} data-reveal>
              <span className="tile__num">{num(i)}</span>
              <i />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
