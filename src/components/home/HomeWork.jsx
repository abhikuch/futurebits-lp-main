import {
  MotionFadeIn,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/shared/MotionReveal";
import { HOME_WORK } from "@/content/home";

export default function HomeWork() {
  return (
    <section id="work" className="fb-home-neutral fb-home-work">
      <div className="fb-editorial-shell">
        <MotionFadeIn className="fb-home-section-head">
          <p>{HOME_WORK.kicker}</p>
          <div><h2>{HOME_WORK.title}</h2><p>{HOME_WORK.lede}</p></div>
        </MotionFadeIn>
        <MotionStagger as="ul" aria-label="Selected work" className="fb-work-grid">
          {HOME_WORK.items.map((item) => (
            <MotionStaggerItem as="li" key={item.id} className="fb-work-card">
              <a href={item.href} target="_blank" rel="noopener noreferrer" data-home-work={item.id}>
                <p className="fb-work-area">{item.area}</p>
                <h3>{item.name}<span aria-hidden="true">↗</span></h3>
                <p className="fb-work-summary">{item.summary}</p>
                <p className="fb-work-host">{new URL(item.href).hostname}</p>
              </a>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
