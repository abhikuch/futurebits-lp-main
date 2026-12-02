import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { BANNED_PHRASES } from "../src/content/content-voice.js";
import { getHomeQuotes, HOME_BELIEFS, HOME_CAL, HOME_CLOSE, HOME_FAQ, HOME_FIT, HOME_HERO, HOME_OFFERS, HOME_PROOF, HOME_TRACKS, HOME_TRACKS_INTRO, HOME_WORK } from "../src/content/home.js";
import { buildRouteMetadata, COMPANY, ROUTES } from "../src/config/site.js";
import { getMarkdownForPath } from "../src/lib/agent-markdown.js";

function source(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

function collectCopy(value, bag = []) {
  if (typeof value === "string") bag.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectCopy(item, bag));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectCopy(item, bag));
  return bag;
}

describe("home editorial landing", () => {
  it("leads with getting AI into production", () => {
    assert.match(HOME_HERO.kicker, /AI in production/);
    assert.deepEqual(HOME_HERO.title, ["Get your AI", "out of the pilot", "and into production."]);
    assert.equal(HOME_HERO.primaryCta, "Book a call");
    assert.equal(HOME_HERO.secondaryCta, "See fixed-scope offers");
    assert.deepEqual(HOME_HERO.proof.map((item) => item.value), ["20+", "30+", "12+", "2023"]);
  });

  it("sells fixed-scope offers with a timeline and deliverables", () => {
    assert.deepEqual(HOME_OFFERS.items.map((offer) => offer.name), ["AI Workflow Sprint", "Pilot to Production Review", "UX Audit"]);
    for (const offer of HOME_OFFERS.items) {
      assert.ok(offer.duration, `${offer.name} needs a timeline`);
      assert.ok(offer.receives.length >= 3, `${offer.name} needs deliverables`);
      const url = new URL(offer.cta);
      assert.equal(url.searchParams.get("utm_campaign"), "home-offer");
      assert.equal(url.searchParams.get("utm_content"), offer.id);
    }
    assert.equal(HOME_OFFERS.marketsNote.href, "/markets");
  });

  it("lists real shipped products with live links", () => {
    assert.deepEqual(HOME_WORK.items.map((item) => new URL(item.href).hostname), ["raspond.com", "knowyourpms.com", "mynella.app", "iamclearmind.com", "secondstreet.fund"]);
    const result = getMarkdownForPath("/");
    for (const item of HOME_WORK.items) assert.ok(result.body.includes(item.summary), item.name);
  });

  it("shows client proof on the homepage", () => {
    const quotes = getHomeQuotes();
    assert.equal(quotes.length, HOME_PROOF.authors.length);
    assert.ok(quotes.length >= 3);
    quotes.forEach((quote) => assert.ok(quote.content.length > 60));
  });

  it("routes buyers through the three vertical-first areas, AI first", () => {
    assert.deepEqual(HOME_TRACKS.map((track) => track.href), ["/ai", "/design", "/markets"]);
  });

  it("keeps calls focused at the opening and close", () => {
    assert.equal(new URL(HOME_CAL.hero).searchParams.get("utm_campaign"), "home-hero");
    assert.equal(new URL(HOME_CAL.close).searchParams.get("utm_campaign"), "home-close");
    assert.deepEqual(Object.keys(HOME_CAL), ["hero", "close"]);
    assert.doesNotMatch(source("src/components/home/HomeTrackChapter.jsx"), /Book a call/);
  });

  it("follows the site voice", () => {
    const text = collectCopy({ HOME_HERO, HOME_OFFERS, HOME_WORK, HOME_PROOF, HOME_TRACKS_INTRO, HOME_TRACKS, HOME_BELIEFS, HOME_FIT, HOME_CLOSE }).join("\n");
    for (const pattern of BANNED_PHRASES) {
      pattern.lastIndex = 0;
      assert.equal(pattern.test(text), false, `banned voice matched ${pattern}`);
      pattern.lastIndex = 0;
    }
    assert.doesNotMatch(text, /Your next release needs more than a convincing demo/i);
    assert.doesNotMatch(text, /stuck workflows, fragile trading systems, and unclear product journeys/i);
    assert.doesNotMatch(text, /Build the thing your team can actually run/i);
    assert.doesNotMatch(text, /systems behind it|repeat work worth automating/i);
    assert.doesNotMatch(text, /Three kinds of work|Interface\. System\. Repeat work\./i);
    assert.doesNotMatch(text, /Design practice|Specialized systems practice|First gate/i);
    assert.doesNotMatch(text, /Fewer handoffs\. More proof\.|No black-box handoff/i);
    assert.doesNotMatch(text, /\bwe (?:will )?not\b|\bwe won't\b/i);
    assert.doesNotMatch(text, /buyer diagnostic|delivery evidence/i);
  });

  it("is server-rendered and contains no home WebGL path", () => {
    const files = ["src/app/page.jsx", "src/components/home/HomeHero.jsx", "src/components/home/HomeOffers.jsx", "src/components/home/HomeWork.jsx", "src/components/home/HomeProof.jsx", "src/components/home/HomeTracks.jsx", "src/components/home/HomeTrackChapter.jsx", "src/components/home/HomeBeliefs.jsx", "src/components/home/HomeClose.jsx"];
    for (const file of files) {
      const text = source(file);
      assert.doesNotMatch(text, /"use client"|WebGL|<canvas|from\s+["']three/i);
    }
    ["src/components/home/HomeHeroStage.jsx", "src/components/home/HomeHeroWebGLCanvas.jsx", "src/components/home/home-hero-webgl.js", "src/lib/home-hero-stage.js"].forEach((file) => {
      assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), false);
    });
    assert.equal(JSON.parse(source("package.json")).dependencies.three, undefined);
  });

  it("keeps the atom decorative, visibility-aware, and static for reduced motion", () => {
    const atom = source("src/components/home/HomeHeroAtom.jsx");
    const styles = source("src/app/home-editorial.css");

    assert.match(atom, /aria-hidden="true"/);
    assert.match(atom, /IntersectionObserver/);
    assert.match(atom, /document\.hidden/);
    assert.doesNotMatch(atom, /<canvas|WebGL|from\s+["']three/i);
    assert.match(styles, /\.fb-home-atom\s*\{[\s\S]*?pointer-events:\s*none/);
    assert.match(styles, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.fb-home-atom-rotor[\s\S]*?animation:\s*none/);
  });

  it("keeps SSR content, metadata, and markdown aligned", () => {
    const result = getMarkdownForPath("/");
    const metadata = buildRouteMetadata("home");
    assert.match(result.body, /AI in production/);
    assert.match(result.body, /Get your AI out of the pilot and into production/);
    assert.ok(result.body.includes(ROUTES.home.description));
    assert.equal(metadata.description, ROUTES.home.description);
    assert.equal(metadata.openGraph.description, ROUTES.home.description);
    assert.equal(metadata.twitter.description, ROUTES.home.description);

    const syncedSections = [
      HOME_HERO.lede,
      HOME_OFFERS.title,
      HOME_OFFERS.lede,
      ...HOME_OFFERS.items.flatMap((offer) => [offer.name, offer.summary, offer.examples, ...offer.receives]),
      HOME_PROOF.title,
      ...getHomeQuotes().map((quote) => quote.author),
      ...HOME_TRACKS.flatMap((track) => [
        track.title,
        track.lede,
        track.painfulState,
        track.scopeNote,
        track.milestone,
        ...track.artifacts,
      ]),
      HOME_BELIEFS.title,
      HOME_BELIEFS.lede,
      ...HOME_BELIEFS.items.flatMap((item) => [item.title, item.body]),
      ...HOME_FIT.fit.items,
      ...HOME_FIT.notFit.items,
      HOME_CLOSE.title,
      HOME_CLOSE.lede,
    ];
    for (const copy of syncedSections) {
      assert.ok(result.body.includes(copy), `markdown missing: ${copy}`);
    }

    assert.match(source("src/app/page.jsx"), /description: ROUTES\.home\.description/);
    assert.match(result.body, /\/services\/build/);
    assert.match(result.body, /\/ai/);
    assert.match(result.body, /\/markets/);
    assert.match(result.body, /\/design/);
    assert.ok(result.body.split(/\s+/).length > 300);
  });

  it("keeps the llms home description concrete", () => {
    const llms = source("public/llms.txt");
    assert.match(llms, /AI pilots and manual workflows into production/);
    assert.match(llms, /AI Workflow Sprint/);
    assert.match(llms, /interfaces, software, and workflow automation/i);
    assert.match(llms, /written scope to code running in production/i);
    assert.doesNotMatch(llms, /repeat work worth automating|delivery evidence|specialized systems practice/i);
  });

  it("answers buyer questions in a homepage FAQ without publishing prices", () => {
    assert.ok(HOME_FAQ.items.length >= 6);
    const copy = HOME_FAQ.items.map((item) => `${item.q} ${item.a}`).join(" ");
    assert.match(copy, /fixed fee/i);
    assert.match(copy, /PDPL/);
    assert.doesNotMatch(copy, /\$|AED|USD|per hour/);
    for (const phrase of BANNED_PHRASES) {
      phrase.lastIndex = 0;
      assert.ok(!phrase.test(copy), String(phrase));
    }
    assert.match(source("src/app/page.jsx"), /<HomeFaq \/>/);
    assert.match(source("src/components/home/HomeFaq.jsx"), /faqJsonLd\(items, ROUTES\.home\.path\)/);
    const md = getMarkdownForPath("/").body;
    for (const item of HOME_FAQ.items) assert.ok(md.includes(item.q), item.q);
  });

  it("uses one company sentence and names the founder", () => {
    assert.equal(COMPANY.tagline, "Futurebits gets AI pilots and manual workflows into production for UAE and Gulf teams.");
    assert.equal(COMPANY.founderName, "Abhimanyu Kucheria");
    assert.match(source("src/components/seo/JsonLd.jsx"), /founder: founderPersonJsonLd\(\)/);
    assert.match(getMarkdownForPath("/about").body, /Abhimanyu Kucheria/);
    const llms = source("public/llms.txt");
    assert.ok(llms.includes(COMPANY.tagline));
    assert.match(llms, /Abhimanyu Kucheria/);
  });

  it("lists only indexed UAE service pages in llms.txt", () => {
    const llms = source("public/llms.txt");
    const uae = llms.match(/\/uae\/services\/[a-z-]+\/[a-z-]+/g) ?? [];
    assert.equal(new Set(uae).size, 12);
    assert.doesNotMatch(llms, /90 (catalog|geo|dedicated)/i);
  });
});
