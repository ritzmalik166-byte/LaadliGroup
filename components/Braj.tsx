import { braj, photo } from "@/lib/site";

// "Why Vrindavan" band, then the places of Braj on a pinned sideways track
// (see [data-hscroll] in components/Motion.tsx; it scrolls natively on touch).
export default function Braj() {
  return (
    <>
      <section className="why" id="braj">
        <div className="why__media"><img src={photo("vishram-ghat")} loading="lazy" alt="Vishram Ghat on the Yamuna in Mathura at blue hour" data-parallax="0.14" /></div>
        <div className="wrap why__content">
          <p className="label label--dark" data-reveal><span>06</span>Why Vrindavan</p>
          <h2 className="h2 why__title" data-split>A connection to <em>something greater.</em></h2>
          <p className="why__lead" data-reveal>Vrindavan holds a special place in the hearts of millions — a land woven into the story of Shri Krishna and a destination of enduring devotion. Owning a home here is both a personal milestone and a connection to something greater.</p>
          <p className="why__lead" data-reveal>We are proud to develop in this sacred geography, creating homes that let residents live close to the culture, faith, and serenity that define it.</p>
          <p className="why__credit">Vishram Ghat, Mathura. Photograph: Umang108 / Wikimedia Commons, CC BY-SA 4.0</p>
        </div>
      </section>

      <section className="hs" data-hscroll aria-label="Places of Braj">
        <div className="hs__sticky">
          <div className="hs__track" data-hscroll-track>
            <div className="hs__intro">
              <p className="kicker">THE LAND OF BRAJ</p>
              <h2 className="h2">Sacred places, <em>minutes from home.</em></h2>
              <p>Temples, ghats and groves that have drawn devotees for centuries.</p>
              <span className="hs__hint">Scroll <i /></span>
            </div>
            {braj.map((b, i) => (
              <figure className="hs__card" key={b.name}>
                <div className="hs__img"><img src={photo(b.image)} loading="lazy" alt={`${b.name}, ${b.where}`} /></div>
                <figcaption>
                  <span className="hs__num">{String(i + 1).padStart(2, "0")}<i />{b.where}</span>
                  <h3>{b.name}</h3>
                  <p>{b.text}</p>
                  <small>Photograph: {b.credit}</small>
                </figcaption>
              </figure>
            ))}
          </div>
          <span className="hs__progress"><i /></span>
        </div>
      </section>
    </>
  );
}
