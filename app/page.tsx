import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Gallery from "@/components/Gallery";
import Connectivity from "@/components/Connectivity";
import VisitForm from "@/components/VisitForm";
import Footer from "@/components/Footer";
import Braj from "@/components/Braj";
import { advantages, amenities, ethos, icon, img, moreAmenities, photo, site, stats, stories, testimonials, values } from "@/lib/site";

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#story">Skip to content</a>
      <Header />

      <main id="top">
        {/* 01 Hero: type-as-window intro, then the film */}
        <Hero />

        <div className="band" aria-hidden="true">
          <div className="band__track">
            {[0, 1].map((k) => (
              <p key={k}>
                {["Where dreams come home", "Radhe Radhe", "Homes in Vrindavan", "Jai Shri Krishna", "Rooted in Braj", "Shri Radhe"].map((t) => <span key={t}>{t}<i /></span>)}
              </p>
            ))}
          </div>
        </div>

        {/* 02 Story */}
        <section className="story" id="story">
          <div className="wrap">
            <div className="story__statement">
              <p className="label" data-reveal><span>01</span>The story</p>
              <p className="statement" data-split>
                In Vrindavan, every lane hums with a story. We build homes that let you become part of it, where devotion, nature and modern living <em>flow together</em> like the Yamuna through Braj.
              </p>
            </div>

            <div className="story__grid">
              <div className="story__media" data-reveal="zoom">
                <img className="story__img" src={img("jaali-feather")} width={1024} height={1280} loading="lazy" alt="Sunlight falling through a carved stone jaali, with a peacock feather resting on the sill" />
                <img className="story__img-small" src={img("boulevard")} width={1536} height={1024} loading="lazy" alt="A tree-lined arrival boulevard at sunrise" />
              </div>
              <div className="story__copy">
                <p className="body body--lg" data-reveal>
                  At Laadli Group, we create more than real estate. We create meaningful spaces where devotion, comfort and modern living come together, with thoughtfully planned developments in Vrindavan that offer peace, connectivity, quality and long-term value.
                </p>
                <p className="pull" data-reveal>A home is not just a place to live. It is a place to belong.</p>
                <dl className="stats" data-reveal>
                  {stats.map((s) => (
                    <div key={s.label}>
                      <dd><span data-count={s.value} suppressHydrationWarning>{s.value.toLocaleString("en-IN")}</span>+</dd>
                      <dt>{s.label}</dt>
                    </div>
                  ))}
                </dl>
                <a className="link" href="#ethos" data-reveal>Discover our story</a>
              </div>
            </div>
          </div>
        </section>

        {/* 02b Who we are, vision, philosophy */}
        <section className="ethos" id="ethos">
          <div className="wrap">
            {ethos.map((e, i) => (
              <article key={e.eyebrow} className={`split${i % 2 ? " split--flip" : ""}${i === 2 ? " split--arch" : ""}`}>
                <figure className="split__media">
                  <div className="split__frame" data-reveal="clip"><img src={photo(e.image)} loading="lazy" alt={e.alt} data-parallax="0.08" /></div>
                  <figcaption data-reveal="fade">{e.note}</figcaption>
                </figure>
                <div className="split__text">
                  <p className="kicker kicker--teal" data-reveal>{e.eyebrow.toUpperCase()}</p>
                  <h2 className="h2 h2--teal" data-split>{e.title} <em>{e.em}</em></h2>
                  <p className="split__lead" data-reveal>{e.lead}</p>
                  <p className="body--lg" data-reveal>{e.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 Location advantage */}
        <section className="advantage" id="location">
          <div className="wrap">
            <div className="head head--dark">
              <div className="head__main head__main--wide">
                <p className="label label--dark" data-reveal><span>02</span>The location</p>
                <h2 className="h2" data-split>At the <em>heart of Braj</em>, close to everything that matters.</h2>
              </div>
              <p className="head__aside" data-reveal>
                Vrindavan and Mathura sit at the centre of Krishna’s Braj, a region where centuries of heritage now meet expressways, airports and a fast-growing city.
              </p>
            </div>

            <ol className="advantages">
              {advantages.map((a, i) => (
                <li key={a.title} data-reveal>
                  <span className="advantages__num">{num(i)}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ol>

            <figure className="advantage__image" data-reveal="clip">
              <img src={img("aerial-masterplan")} width={1536} height={1024} loading="lazy" data-parallax="0.1" alt="Aerial view of the township masterplan at golden hour" />
              <figcaption><img src={icon("dot-gold")} width={8} height={8} alt="" />{"Vrindavan, Uttar Pradesh  ·  27.58° N  77.70° E"}</figcaption>
            </figure>
          </div>
        </section>

        {/* 04 Project highlights */}
        <Projects />

        {/* 05 Amenities */}
        <section className="amenities" id="amenities">
          <div className="wrap">
            <div className="head">
              <div className="head__main head__main--mid">
                <p className="label" data-reveal><span>04</span>Amenities</p>
                <h2 className="h2 h2--caps h2--teal" data-split>Leisure, wellness and devotion, <em>within the gates.</em></h2>
              </div>
              <div className="head__aside head__aside--light" data-reveal>
                <p>Every Laadli community is planned around the things that make a day feel complete, from a morning swim to an evening of quiet reflection.</p>
                <ul className="chips">{moreAmenities.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            </div>
          </div>

          <div className="amenity-cards">
            {amenities.map((a, i) => (
              <article key={a.title} className={`amenity${i % 3 === 1 ? " amenity--drop" : ""}`} data-reveal="clip">
                <img src={photo(a.image)} loading="lazy" alt={`${a.title} at a Laadli community`} />
                <span className="amenity__num">{num(i)}</span>
                <span className="amenity__plus"><img src={icon("plus")} width={16} height={16} alt="" /></span>
                <div className="amenity__text"><h3>{a.title}</h3><p>{a.text}</p></div>
              </article>
            ))}
          </div>
        </section>

        {/* 06 Lifestyle */}
        <section className="lifestyle" id="lifestyle">
          <div className="wrap">
            <div className="head head--dark">
              <div className="head__main">
                <p className="label label--dark" data-reveal><span>05</span>Life at Laadli, inspired by Krishna Leela</p>
                <h2 className="h2" data-split>Leela, <em>every day.</em></h2>
              </div>
              <p className="head__aside head__aside--400" data-reveal>
                Krishna’s Vrindavan was a place of music, play and togetherness. We design for those same everyday moments, reimagined for contemporary living.
              </p>
            </div>

            <div className="collage">
              <figure className="collage__a" data-reveal="clip">
                <img src={img("leela-flute")} width={1024} height={1280} loading="lazy" alt="A man playing the bansuri on a riverside deck at dusk" />
                <figcaption>
                  <span className="roman">i<i /></span>
                  <h3>Bansuri evenings</h3>
                  <p>Riverside decks and quiet terraces made for music, conversation and long Braj sunsets.</p>
                </figcaption>
              </figure>
              <div className="collage__b">
                <img className="collage__raas" src={img("leela-raas")} width={1536} height={1024} loading="lazy" alt="Neighbours gathered in a lit courtyard for an evening celebration" data-reveal />
                <div className="collage__row">
                  <div className="collage__cap" data-reveal>
                    <span className="roman">ii<i /></span>
                    <h3>Raas nights</h3>
                    <p>Courtyards and celebration lawns that bring neighbours together for every festival.</p>
                  </div>
                  <figure className="collage__c" data-reveal>
                    <img src={img("leela-kids")} width={1536} height={1024} loading="lazy" alt="Children running across a green lawn in the morning" />
                    <figcaption>
                      <span className="roman">iii<i /></span>
                      <h3>Makhan mornings</h3>
                      <p>Safe green lawns where children can play freely, the way childhood in Vrindavan always felt.</p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06b Why Vrindavan + places of Braj */}
        <Braj />

        {/* 07 Gallery */}
        <Gallery />

        {/* 08 Testimonials */}
        <section className="voices" id="voices">
          <div className="wrap">
            <div className="head">
              <div className="head__main head__main--mid">
                <p className="label" data-reveal><span>08</span>Families of Laadli</p>
                <h2 className="h2 h2--teal" data-split>In the words of those who <em>came home.</em></h2>
              </div>
            </div>
          </div>
          <div className="voices__rail" data-reveal="fade">
            <div className="voices__track">
              {[0, 1].map((k) => (
                <ul key={k} aria-hidden={k === 1 || undefined}>
                  {testimonials.map((t) => (
                    <li key={t.name}>
                      <blockquote>
                        <span className="voices__mark" aria-hidden="true">“</span>
                        <p>{t.quote}</p>
                        <footer><b>{t.name}</b><span>{t.project}</span></footer>
                      </blockquote>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* 08b Values */}
        <section className="core" id="values">
          <div className="wrap">
            <div className="head head--dark">
              <div className="head__main">
                <p className="label label--dark" data-reveal><span>C·O·R·E</span>What we stand for</p>
                <h2 className="h2" data-split>Values at our <em>core.</em></h2>
              </div>
              <p className="head__aside head__aside--400" data-reveal>Four commitments guide how we work with every family, partner and colleague.</p>
            </div>
            <ol className="core__grid">
              {values.map((v) => (
                <li key={v.letter} data-reveal>
                  <span className="core__letter" aria-hidden="true">{v.letter}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 08 Location map & connectivity */}
        <Connectivity />

        {/* 09b Stories */}
        <section className="stories" id="stories">
          <div className="wrap">
            <div className="head">
              <div className="head__main">
                <p className="label" data-reveal><span>10</span>News &amp; stories</p>
                <h2 className="h2 h2--teal" data-split>More from <em>Laadli.</em></h2>
              </div>
            </div>
            <div className="stories__grid">
              {stories.map((s) => (
                <a key={s.title} className="story-card" href={s.href} target="_blank" rel="noopener" data-reveal>
                  <span className="story-card__img"><img src={photo(s.image)} loading="lazy" alt="" /></span>
                  <span className="kicker kicker--teal">{s.tag.toUpperCase()}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="textlink">Read more <img src={icon("arrow-right-teal")} width={16} height={16} alt="" /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 09 Site visit */}
        <section className="visit" id="visit">
          <img className="visit__art" src={icon("peacock-linework")} width={900} height={1200} alt="" />
          <div className="wrap visit__grid">
            <div className="visit__copy">
              <p className="label label--dark" data-reveal><span>11</span>Visit us</p>
              <h2 className="h2" data-split>Experience Laadli<br /><em>in person.</em></h2>
              <p className="visit__lead" data-reveal>
                Walk the boulevards, step inside a show home and feel the calm of Vrindavan for yourself. Our team will plan the visit around your time.
              </p>
              <div className="receive" data-reveal>
                <p className="kicker">YOU WILL RECEIVE</p>
                <ul>
                  {["Project brochure and floor plans", "A guided site visit at your preferred time", "Pricing and payment plan details"].map((t) => (
                    <li key={t}><img src={icon("check-gold")} width={18} height={18} alt="" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="contacts" data-reveal>
                <div><p className="kicker">CALL</p><a href={site.phone.href}>{site.phone.display}</a></div>
                <div><p className="kicker">EMAIL</p><a href={`mailto:${site.email.sales}`}>{site.email.sales}</a></div>
                <div><p className="kicker">HOURS</p><span>{site.hours}</span></div>
              </div>
            </div>

            <VisitForm />
          </div>
        </section>
      </main>

      {/* 10 Footer */}
      <Footer />

    </>
  );
}
