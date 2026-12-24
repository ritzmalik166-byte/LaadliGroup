import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import { offices, site } from "@/lib/site";
import { projects } from "@/lib/projects";

const live = (path: string) => `${site.url}${path}`;

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="footer__top">
          <p className="footer__line" data-split>Where dreams <em>come home.</em></p>
          <Newsletter />
        </div>

        <div className="footer__cols">
          <div className="footer__brand" data-reveal>
            <Link className="logo logo--footer" href="/" aria-label="Laadli Group — home">
              <img src="/assets/brand/logo.png" width={900} height={461} loading="lazy" alt="Laadli Group — Where Dreams Come Home" />
            </Link>
            <p>Building sanctuaries in the land of Shri Krishna, where contemporary craftsmanship meets timeless devotion.</p>
            <p>{site.hours}</p>
          </div>
          <div className="footer__col footer__col--office" data-reveal>
            {offices.map((o) => (
              <div key={o.title}>
                <p className="kicker">{o.title.toUpperCase()}</p>
                {o.lines.map((l) => <p key={l}>{l}</p>)}
                <a href={o.map} target="_blank" rel="noopener">Get directions</a>
              </div>
            ))}
          </div>
          <div className="footer__col" data-reveal>
            <p className="kicker">GET IN TOUCH</p>
            <a href={site.phone.href}>{site.phone.display}</a>
            <a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
            <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>
            <a href={`mailto:${site.email.info}`}>{site.email.info}</a>
            <a href={`mailto:${site.email.careers}`}>{site.email.careers}</a>
          </div>
          <div className="footer__col" data-reveal>
            <p className="kicker">PROJECTS</p>
            {projects.map((p) => <Link key={p.slug} href={`/projects/${p.slug}/`}>{p.name}</Link>)}
          </div>
          <div className="footer__col" data-reveal>
            <p className="kicker">COMPANY</p>
            <a href="/#story">Our Story</a>
            <a href={live("/leadership/")}>Leadership</a>
            <a href={live("/investors/")}>Investors</a>
            <a href={live("/careers/")}>Careers</a>
            <a href={live("/news-media/")}>News &amp; Media</a>
            <a href="/#visit">Contact</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 {site.legalName}. All rights reserved.<span className="footer__credit">Developed by <a href="https://ritzmediaworld.com" target="_blank" rel="noopener">Ritz Media World</a></span></p>
          <div className="footer__social">
            <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener">Facebook</a>
            <a href={site.social.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </div>
          <p className="footer__legal">
            <a href={live("/privacy-policy/")}>Privacy Policy</a><a href={live("/terms-of-use/")}>Terms of Use</a><a href={live("/disclaimer/")}>Disclaimer</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
