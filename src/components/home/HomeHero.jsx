import Link from "next/link";

import HomeHeroAtom from "@/components/home/HomeHeroAtom";
import { HOME_CAL, HOME_HERO } from "@/content/home";

export default function HomeHero() {
  return (
    <section className="fb-editorial-hero">
      <div className="fb-home-hero-glow" aria-hidden="true" />
      <HomeHeroAtom />
      <div className="fb-editorial-shell fb-home-hero-inner">
        <div className="fb-editorial-title-wrap">
          <p className="fb-kicker fb-home-kicker">{HOME_HERO.kicker}</p>
          <h1 className="fb-editorial-title">
            {HOME_HERO.title.map((line, index) => (
              <span key={line} className={`fb-editorial-title-line is-${index + 1}`}>
                {line}
              </span>
            ))}
          </h1>
        </div>
        <div className="fb-editorial-hero-foot">
          <p className="fb-editorial-lede">{HOME_HERO.lede}</p>
          <div className="fb-editorial-actions">
            <Link href={HOME_CAL.hero} target="_blank" rel="noopener noreferrer" data-home-cta="hero" className="fb-editorial-primary">
              {HOME_HERO.primaryCta}<span aria-hidden="true">↗</span>
            </Link>
            <Link href="#offers" className="fb-editorial-secondary">
              {HOME_HERO.secondaryCta}<span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
        <dl aria-label="Futurebits track record" className="fb-home-proof-strip">
          {HOME_HERO.proof.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
