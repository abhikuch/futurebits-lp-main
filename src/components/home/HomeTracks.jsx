import Link from "next/link";

import HomeTrackChapter from "@/components/home/HomeTrackChapter";
import { MotionFadeIn } from "@/components/shared/MotionReveal";
import { HOME_TRACKS, HOME_TRACKS_INTRO } from "@/content/home";

export default function HomeTracks() {
  return (
    <section id="tracks" aria-label="Futurebits areas of work" className="fb-practices">
      <div className="fb-home-neutral fb-tracks-intro">
        <MotionFadeIn className="fb-editorial-shell fb-home-section-head">
          <p>{HOME_TRACKS_INTRO.kicker}</p>
          <div>
            <h2>{HOME_TRACKS_INTRO.title}</h2>
            <p>{HOME_TRACKS_INTRO.lede}</p>
            <p className="fb-tracks-build">
              {HOME_TRACKS_INTRO.buildLink.text}{" "}
              <Link href={HOME_TRACKS_INTRO.buildLink.href}>{HOME_TRACKS_INTRO.buildLink.label}<span aria-hidden="true">→</span></Link>
            </p>
          </div>
        </MotionFadeIn>
      </div>
      {HOME_TRACKS.map((track) => <HomeTrackChapter key={track.id} track={track} />)}
    </section>
  );
}
