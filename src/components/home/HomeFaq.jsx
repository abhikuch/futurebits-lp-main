import JsonLd, { faqJsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/config/site";
import { HOME_FAQ } from "@/content/home";

// Plain <details> so every answer is in the HTML and readable without JS.
export default function HomeFaq() {
  const items = HOME_FAQ.items;
  return (
    <section id="faq" className="fb-home-neutral fb-home-faq" aria-labelledby="home-faq-title">
      <JsonLd data={faqJsonLd(items, ROUTES.home.path)} />
      <div className="fb-editorial-shell">
        <div className="fb-home-section-head">
          <p>{HOME_FAQ.kicker}</p>
          <div>
            <h2 id="home-faq-title">{HOME_FAQ.title}</h2>
            <div className="fb-home-faq-list">
              {items.map((item) => (
                <details key={item.q}>
                  <summary><span>{item.q}</span><span aria-hidden="true">+</span></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
