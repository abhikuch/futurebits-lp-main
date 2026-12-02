import Image from "next/image";

import {
  MotionFadeIn,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/shared/MotionReveal";
import { TESTIMONIALS } from "@/components/shared/testimonialsData";
import { getHomeQuotes, HOME_PROOF } from "@/content/home";

export default function HomeProof() {
  const items = getHomeQuotes(TESTIMONIALS);
  return (
    <section className="fb-home-neutral fb-home-proof">
      <div className="fb-editorial-shell">
        <MotionFadeIn className="fb-home-section-head">
          <p>{HOME_PROOF.kicker}</p>
          <div><h2>{HOME_PROOF.title}</h2></div>
        </MotionFadeIn>
        <MotionStagger as="ul" aria-label="Client testimonials" className="fb-quote-bento">
          {items.map((item, index) => (
            <MotionStaggerItem as="li" key={item.id} className={index === 0 ? "is-lead" : undefined}>
              <figure>
                <blockquote><p>{item.content}</p></blockquote>
                <figcaption>
                  <Image src={item.avatar} alt="" width={44} height={44} className="fb-quote-avatar" />
                  <span><strong>{item.author}</strong><small>{item.position}</small></span>
                </figcaption>
              </figure>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
