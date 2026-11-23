import Link from "next/link";
import { offerings, formatPrice } from "../_data/offerings";

const groups = [
  { name: "Lymphatic massage", categories: ["Lymphatic massage"], note: "Hands-on body care, with 60- and 90-minute appointments." },
  { name: "Facial care", categories: ["Facial treatments"], note: "Explore facial massage, cupping and Signature Qi appointments." },
  { name: "Studio sessions", categories: ["Wellness machines"], note: "Sauna, body rollers, red light, recovery boots and movement sessions." },
  { name: "Post-operative care", categories: ["Post-operative care"], note: "Please speak with our team about timing and suitability before booking." },
  { name: "More ways to care", categories: ["EMS body sculpting", "Acupuncture", "Cupping & ear seeds", "Naturopathy & nutrition"], note: "Explore EMS, acupuncture, cupping and naturopathy appointments." },
];

export function HomeTreatmentMenu() {
  return (
    <section className="lw-section lw-home-menu" id="treatment-menu" aria-labelledby="home-menu-heading" data-suppress-sticky="true">
      <div className="lw-section-heading">
        <div>
          <p className="lw-overline">Treatments & prices</p>
          <h2 id="home-menu-heading">Your care.<br /><em>Simply laid out.</em></h2>
        </div>
        <p>Explore the menu, find your appointment and choose a time. Prices in AUD.</p>
      </div>
      <div className="lw-home-menu-list">
        {groups.map((group) => {
          const items = offerings.filter((item) => item.kind === "service" && group.categories.includes(item.category));
          const available = items.filter((item) => item.available);
          const from = available.length ? Math.min(...available.map((item) => item.price)) : null;
          return (
            <details className="lw-menu-group" key={group.name}>
              <summary>
                <h3>{group.name}</h3>
                <span className="lw-menu-from">{from !== null ? `From ${formatPrice(from)}` : "Enquire"}</span>
                <span className="lw-menu-plus" aria-hidden="true" />
              </summary>
              <div className="lw-menu-group-body">
                <p>{group.note}</p>
                {group.name === "Post-operative care" && <Link className="lw-text-link" href="/post-op">Read our recovery guidance</Link>}
                <ul>
                  {items.map((item) => (
                    <li key={item.code}>
                      <div><h4>{item.name}</h4><span>{item.minutes} min · {formatPrice(item.price)}</span></div>
                      <a href={item.available ? item.url : "/contact"} data-booking-cta={item.available ? "true" : undefined}>
                        {item.available ? "Choose a time" : "Enquire"}<span className="sr-only"> — {item.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          );
        })}
      </div>
      <div className="lw-home-menu-footer">
        <p>A single visit, or a little time to return.</p>
        <Link className="lw-text-link" href="/services#service-prices">View the full treatment menu</Link>
        <Link className="lw-text-link" href="/packages">Explore experiences & packs</Link>
      </div>
    </section>
  );
}
