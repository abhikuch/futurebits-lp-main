import Link from "next/link";

import {
  MotionFadeIn,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/shared/MotionReveal";
import { HOME_OFFERS } from "@/content/home";

export default function HomeOffers() {
  return (
    <section id="offers" className="fb-home-neutral fb-home-offers">
      <div className="fb-editorial-shell">
        <MotionFadeIn className="fb-home-section-head">
          <p>{HOME_OFFERS.kicker}</p>
          <div><h2>{HOME_OFFERS.title}</h2><p>{HOME_OFFERS.lede}</p></div>
        </MotionFadeIn>
        <MotionStagger as="ul" aria-label="Fixed-scope offers" className="fb-offer-grid">
          {HOME_OFFERS.items.map((offer) => (
            <MotionStaggerItem as="li" key={offer.id} className={`fb-offer is-${offer.id}`}>
              <p className="fb-offer-tag">{offer.tag}</p>
              <h3>{offer.name}</h3>
              <p className="fb-offer-duration"><span aria-hidden="true">◷</span>{offer.duration}</p>
              <p className="fb-offer-summary">{offer.summary}</p>
              <p className="fb-offer-examples">{offer.examples}</p>
              <p className="fb-offer-label">What you receive</p>
              <ul>{offer.receives.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="fb-offer-foot">
                <small>{HOME_OFFERS.priceNote}</small>
                <Link href={offer.cta} target="_blank" rel="noopener noreferrer" data-home-cta={`offer-${offer.id}`}>
                  Book a call<span aria-hidden="true">↗</span>
                </Link>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
        <p className="fb-offer-aside">
          {HOME_OFFERS.marketsNote.text}{" "}
          <Link href={HOME_OFFERS.marketsNote.href}>{HOME_OFFERS.marketsNote.label}<span aria-hidden="true">→</span></Link>
        </p>
      </div>
    </section>
  );
}
