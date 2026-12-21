import Link from "next/link";
import { icon, photo, projectTiles } from "@/lib/site";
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

        <ol className="pj-list">
          {projects.map((p, i) => (
            <li key={p.slug} className={`pj${i % 2 ? " pj--flip" : ""}`}>
              <Link className="pj__media" href={`/projects/${p.slug}/`} data-reveal="clip" aria-label={`View ${p.name}`}>
                <img src={photo(p.image)} loading="lazy" alt={`${p.name}, ${p.location}`} data-parallax="0.08" />
                <span className="pj__status">{p.status ?? p.detail?.keyFacts.find((f) => f.label === "Status")?.value ?? p.category}</span>
              </Link>
              <div className="pj__body">
                <span className="pj__num" data-reveal>{num(i)}<i /></span>
                {p.devanagari && <p className="pj__hi" lang="hi" data-reveal>{p.devanagari}</p>}
                <h3 className="pj__name" data-split>{p.name}</h3>
                <p className="pj__meta" data-reveal>{p.category}{"  ·  "}{p.location}</p>
                <p className="pj__sum" data-reveal>{p.summary}</p>
                <ul className="chips" data-reveal>{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link className="link link--sm" href={`/projects/${p.slug}/`} data-reveal>
                  {p.status === "Coming Soon" ? "Register interest" : "View project"} <img src={icon("arrow-right-teal")} width={16} height={16} alt="" />
                </Link>
              </div>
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
