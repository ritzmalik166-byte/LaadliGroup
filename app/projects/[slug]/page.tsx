import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitForm from "@/components/VisitForm";
import { icon, photo, site } from "@/lib/site";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} | ${site.name}`, description: p.summary } : {};
}

const num = (i: number) => String(i + 1).padStart(2, "0");

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const d = p.detail;
  const next = projects[(index + 1) % projects.length];
  let n = 0;
  const label = (text: string, dark = false) => (
    <p className={`label${dark ? " label--dark" : ""}`} data-reveal><span>{num(n++)}</span>{text}</p>
  );

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Header />

      <main id="top" className="pp">
        {/* Opening */}
        <section className="pp-hero">
          <div className="pp-hero__media"><img src={photo(d?.hero ?? p.image)} alt={`${p.name}, ${p.location}`} data-parallax="0.12" /></div>
          <div className="wrap pp-hero__content">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><i /><Link href="/#projects">Projects</Link><i /><span aria-current="page">{p.name}</span>
            </nav>
            {p.devanagari && <p className="pp-hero__hi" lang="hi">{p.devanagari}</p>}
            <h1 className="pp-hero__title">{p.name}</h1>
            <p className="pp-hero__line">{d?.headline ?? p.summary}</p>
            <div className="pp-hero__ctas">
              <a className="btn btn--gold btn--lg" href="#enquire">{p.status === "Coming Soon" ? "Register your interest" : "Book a site visit"} <img src={icon("arrow-right-dark")} width={18} height={18} alt="" /></a>
              <span className="pp-hero__status">{p.status ?? p.category}</span>
            </div>
          </div>
          <dl className="facts">
            {(d?.keyFacts ?? [{ label: "Location", value: p.location }, { label: "Project Type", value: p.category }, ...(p.status ? [{ label: "Status", value: p.status }] : []), { label: "Developer", value: "Laadli Group" }]).map((f) => (
              <div className="fact" key={f.label}><dt>{f.label.toUpperCase()}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </section>

        {!d && (
          <section className="pp-sec" id="about">
            <div className="wrap pp-narrow">
              {label("About the project")}
              <p className="statement" data-split>{p.summary}</p>
              <ul className="chips" data-reveal>{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </section>
        )}

        {d && (
          <>
            {/* About */}
            <section className="pp-sec" id="about">
              <div className="wrap pp-about">
                <div>
                  {label("About the project")}
                  <h2 className="h2 h2--teal" data-split>{d.aboutTitle}</h2>
                </div>
                <div className="pp-about__text">
                  {d.about.map((t, i) => <p key={i} className={i ? "body--lg" : "split__lead"} data-reveal>{t}</p>)}
                  <ul className="pp-near" data-reveal>
                    {d.nearby.map((x) => <li key={x.place}><b>{x.time}</b><span>{x.place}</span></li>)}
                  </ul>
                </div>
              </div>
            </section>

            {/* Why this place */}
            <section className="pp-sec pp-sec--dark">
              <div className="wrap">
                <div className="head head--dark">
                  <div className="head__main head__main--wide">
                    {label(d.whyPlace.eyebrow, true)}
                    <h2 className="h2" data-split>{d.whyPlace.title}</h2>
                  </div>
                  <p className="head__aside" data-reveal>{d.whyPlace.intro}</p>
                </div>
                <figure className="pp-wide" data-reveal="clip"><img src={photo(d.whyPlace.image)} loading="lazy" alt="" data-parallax="0.1" /></figure>
                <ol className="pp-why">
                  {d.whyPlace.items.map((x, i) => (
                    <li key={x.title} data-reveal>
                      {x.image && <span className="pp-why__img"><img src={photo(x.image)} loading="lazy" alt="" /></span>}
                      <span className="advantages__num">{num(i)}</span>
                      <h3>{x.title}</h3>
                      <p>{x.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Highlights */}
            <section className="pp-sec">
              <div className="wrap">
                <div className="head"><div className="head__main">{label("Project highlights")}<h2 className="h2 h2--teal" data-split>{d.highlights.title}</h2></div></div>
                <div className="tiles tiles--3">
                  {d.highlights.items.map((x, i) => (
                    <article className="tile" key={x.title} data-reveal>
                      <span className="tile__num">{num(i)}</span><i /><h3>{x.title}</h3><p>{x.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Story */}
            <section className="pp-sec pp-sec--tint">
              <div className="wrap">
                <article className="split">
                  <figure className="split__media">
                    <div className="split__frame" data-reveal="clip"><img src={photo(d.story.image)} loading="lazy" alt="" data-parallax="0.08" /></div>
                    <figcaption data-reveal="fade">{d.story.caption}</figcaption>
                  </figure>
                  <div className="split__text">
                    <p className="kicker kicker--teal" data-reveal>{d.story.eyebrow.toUpperCase()}</p>
                    <h2 className="h2 h2--teal" data-split>{d.story.title}</h2>
                    {d.story.text.map((t, i) => <p key={i} className="body--lg" data-reveal>{t}</p>)}
                  </div>
                </article>
              </div>
            </section>

            {/* Faith */}
            {d.faith && (
              <section className="pp-sec pp-sec--dark">
                <div className="wrap">
                  <div className="head head--dark"><div className="head__main">{label("Sacred surroundings", true)}<h2 className="h2" data-split>{d.faith.title}</h2></div></div>
                  <ol className="advantages advantages--wrap">
                    {d.faith.items.map((x, i) => (
                      <li key={x.title} data-reveal><span className="advantages__num">{num(i)}</span><h3>{x.title}</h3><p>{x.text}</p></li>
                    ))}
                  </ol>
                </div>
              </section>
            )}

            {/* Amenities */}
            <section className="pp-sec">
              <div className="wrap">
                <div className="head">
                  <div className="head__main head__main--mid">{label("Amenities")}<h2 className="h2 h2--teal" data-split>{d.amenities.title}</h2></div>
                  <p className="head__aside head__aside--light" data-reveal>{d.amenities.intro}</p>
                </div>
                {d.amenities.items.some((a) => a.image) ? (
                  <div className="pp-am">
                    {d.amenities.items.map((a) => (
                      <figure key={a.name} data-reveal="clip">{a.image && <img src={photo(a.image)} loading="lazy" alt="" />}<figcaption>{a.name}</figcaption></figure>
                    ))}
                  </div>
                ) : (
                  <ul className="pp-amlist">
                    {d.amenities.items.map((a, i) => <li key={a.name} data-reveal><span>{num(i)}</span>{a.name}</li>)}
                  </ul>
                )}
              </div>
            </section>

            {/* Master plan */}
            <section className="pp-sec pp-sec--tint">
              <div className="wrap">
                <div className="head">
                  <div className="head__main head__main--mid">{label("Master plan")}<h2 className="h2 h2--teal" data-split>{d.plan.title}</h2></div>
                  <p className="head__aside head__aside--light" data-reveal>{d.plan.text}</p>
                </div>
                <figure className="pp-plan" data-reveal="zoom"><img src={photo(d.plan.image)} alt={`${p.name} layout plan`} /></figure>
              </div>
            </section>

            {/* Named places inside the township */}
            {d.places && (
              <section className="pp-sec">
                <div className="wrap">
                  <div className="head"><div className="head__main">{label("Inside the township")}<h2 className="h2 h2--teal" data-split>Gardens, avenues and <em>gathering places.</em></h2></div></div>
                  <div className="pp-zones">
                    {d.places.map((z) => (
                      <figure key={z.name} data-reveal="clip"><img src={photo(z.image)} loading="lazy" alt={z.name} /><figcaption>{z.name}</figcaption></figure>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Connectivity */}
            <section className="pp-sec pp-sec--dark">
              <div className="wrap pp-conn">
                <figure className="pp-conn__map" data-reveal="clip"><img src={photo(d.map)} alt={`Location map of ${p.name}`} /></figure>
                <div>
                  {label("Location & connectivity", true)}
                  <h2 className="h2" data-split>Everything close, <em>nothing crowded.</em></h2>
                  <p className="pp-conn__addr" data-reveal>{d.address}</p>
                  <ul className="pp-dist">
                    {d.connectivity.map((x) => <li key={x.place} data-reveal><span>{x.place}</span><b>{x.time}</b></li>)}
                  </ul>
                </div>
              </div>
            </section>

            {/* Nature */}
            {d.nature && (
              <section className="pp-sec">
                <div className="wrap">
                  <article className="split split--flip">
                    <figure className="split__media"><div className="split__frame" data-reveal="clip"><img src={photo(d.nature.image)} loading="lazy" alt="" data-parallax="0.08" /></div></figure>
                    <div className="split__text">
                      <p className="kicker kicker--teal" data-reveal>LIVING WITH NATURE</p>
                      <h2 className="h2 h2--teal" data-split>{d.nature.title}</h2>
                      {d.nature.text.map((t, i) => <p key={i} className="body--lg" data-reveal>{t}</p>)}
                    </div>
                  </article>
                </div>
              </section>
            )}

            {/* Growth */}
            {d.growth && (
              <section className="pp-sec pp-sec--tint">
                <div className="wrap">
                  <div className="head">
                    <div className="head__main head__main--mid">{label("Growth")}<h2 className="h2 h2--teal" data-split>{d.growth.title}</h2></div>
                    <p className="head__aside head__aside--light" data-reveal>{d.growth.intro}</p>
                  </div>
                  <dl className="pp-stats">
                    {d.growth.stats.map((s) => <div key={s.label} data-reveal><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
                  </dl>
                  <div className="tiles tiles--3">
                    {d.growth.items.map((x, i) => (
                      <article className="tile" key={x.title} data-reveal><span className="tile__num">{num(i)}</span><i /><h3>{x.title}</h3><p>{x.text}</p></article>
                    ))}
                  </div>
                  <p className="pp-note" data-reveal>{d.growth.note}</p>
                </div>
              </section>
            )}

            {/* Gallery */}
            <section className="pp-sec">
              <div className="wrap">
                <div className="head"><div className="head__main">{label("Gallery")}<h2 className="h2 h2--teal" data-split>Glimpses of <em>{p.name}.</em></h2></div></div>
                <div className="pp-gallery">
                  {d.gallery.map((g) => (
                    <figure key={g.label} data-reveal="clip"><img src={photo(g.image)} loading="lazy" alt={g.label} /><figcaption>{g.label}</figcaption></figure>
                  ))}
                </div>
              </div>
            </section>

            {/* Promise */}
            <section className="pp-sec pp-sec--dark pp-promise">
              <div className="wrap pp-narrow">
                <p className="kicker" data-reveal>OUR PROMISE</p>
                <h2 className="h2" data-split>{d.promise.title}</h2>
                <p className="why__lead" data-reveal>{d.promise.text}</p>
              </div>
            </section>

            {/* FAQs */}
            <section className="pp-sec">
              <div className="wrap pp-about">
                <div>{label("Questions")}<h2 className="h2 h2--teal" data-split>Frequently asked <em>questions.</em></h2></div>
                <div className="faq">
                  {d.faqs.map((f, i) => (
                    <details key={f.q} name="faq" open={i === 0} data-reveal>
                      <summary>{f.q}<i /></summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Enquiry */}
        <section className="visit" id="enquire">
          <img className="visit__art" src={icon("peacock-linework")} width={900} height={1200} alt="" />
          <div className="wrap visit__grid">
            <div className="visit__copy">
              <p className="label label--dark" data-reveal><span>{num(n++)}</span>Enquire</p>
              <h2 className="h2" data-split>{d?.closing.title ?? `Ask us about ${p.name}.`}</h2>
              <p className="visit__lead" data-reveal>{d?.closing.text ?? "Share a few details and our team will send you configurations, availability and the latest updates."}</p>
              <div className="contacts" data-reveal>
                <div><p className="kicker">CALL</p><a href={site.phone.href}>{site.phone.display}</a></div>
                <div><p className="kicker">EMAIL</p><a href={`mailto:${site.email.sales}`}>{site.email.sales}</a></div>
              </div>
            </div>
            <VisitForm project={p.name} />
          </div>
        </section>

        {/* Next project */}
        <Link className="pp-next" href={`/projects/${next.slug}/`}>
          <img src={photo(next.detail?.hero ?? next.image)} loading="lazy" alt="" />
          <span className="kicker">NEXT PROJECT</span>
          <span className="pp-next__name">{next.name}</span>
          <span className="pp-next__meta">{next.category}{"  ·  "}{next.location}</span>
        </Link>
      </main>

      <Footer />
    </>
  );
}
