"use client";

import { useEffect, useRef, useState } from "react";
import { icon, placeGroups, places, site, sitePin, type PlaceGroup } from "@/lib/site";

// Real Google Map (embed, no API key). Centred on the Laadli Group site; Google shows
// the nearby temples, roads and stations itself, in its normal colours.
const siteSrc = `https://maps.google.com/maps?q=${sitePin.lat},${sitePin.lng}&z=13&hl=en&output=embed`;
// Route from the site to a landmark (also keyless), shown while that landmark is hovered.
const routeSrc = (pin: [number, number]) =>
  `https://maps.google.com/maps?saddr=${sitePin.lat},${sitePin.lng}&daddr=${pin[0]},${pin[1]}&hl=en&output=embed`;

export default function Connectivity() {
  const [group, setGroup] = useState<PlaceGroup>("spiritual");
  const shown = places.filter((p) => p.groups.includes(group));
  const [active, setActive] = useState<string | null>(null);
  const [src, setSrc] = useState(siteSrc);
  const timer = useRef(0);

  // Small delay so sweeping the mouse across the list doesn't reload the map for every row.
  const focusPlace = (name: string | null) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const pin = places.find((p) => p.name === name)?.pin;
      setActive(pin ? name : null);
      setSrc(pin ? routeSrc(pin) : siteSrc);
    }, name ? 250 : 600);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <section className="connect" id="connectivity">
      <div className="wrap connect__grid">
        <div className="map map--real" data-reveal>
          <iframe
            className="map__canvas"
            src={src}
            title="Google Map showing the Laadli Group site on Chandrodaya Temple Road, Vrindavan"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="connect__copy">
          <p className="label" data-reveal><span>09</span>Location &amp; connectivity</p>
          <h2 className="h2 h2--caps h2--teal" data-reveal>Well connected,<br /><em>beautifully placed</em>.</h2>

          <div className="pills" role="tablist" aria-label="Nearby places" data-reveal>
            {placeGroups.map((g) => (
              <button key={g.key} type="button" role="tab" aria-selected={g.key === group} onClick={() => setGroup(g.key)}>{g.label}</button>
            ))}
          </div>

          <ul className="places" data-reveal onMouseLeave={() => focusPlace(null)}>
            {shown.map((p) => (
              <li key={p.name} className={active === p.name ? "is-active" : undefined} onMouseEnter={() => focusPlace(p.name)} onFocus={() => focusPlace(p.name)}>
                {p.pin ? (
                  <a className="places__name" href={`https://www.google.com/maps/dir/?api=1&origin=${sitePin.lat},${sitePin.lng}&destination=${p.pin[0]},${p.pin[1]}`} target="_blank" rel="noopener">{p.name}</a>
                ) : <span className="places__name">{p.name}</span>}
                <span className="places__dist"><b>{p.km}</b> km approx.</span>
              </li>
            ))}
            {!shown.length && <li className="places__empty">Distances to schools, hospitals and markets will be listed here.</li>}
          </ul>

          <a className="link link--sm link--icon" href={site.map} target="_blank" rel="noopener" data-reveal>
            Get directions <img src={icon("arrow-directions")} width={20} height={20} alt="" />
          </a>
        </div>
      </div>
    </section>
  );
}
