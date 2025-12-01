import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";

export default function HomePage() {
  return (
    <main className="page-container">
      <section className="intro">
        <h1>Fast-Track Immigration Services at SGN</h1>
        <p>
          Reliable fast-track meet-and-greet providers at Tan Son Nhat International Airport (Ho Chi
          Minh City). Pricing is for one adult arriving traveler unless noted—double check at
          booking because rates vary with flight schedule, visa handling, and party size.
        </p>
        <p>
          The four firms below consistently stand out in traveler forums, OTA platforms, and
          third-party concierge networks for responsive communication, transparent prices, and
          punctual airport staff.
        </p>
      </section>

      <section className="grid" aria-label="Top airport fast-track services">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} />
        ))}
      </section>

      <section className="context-card">
        <h2>How pricing compares</h2>
        <p>
          Local specialists (Vietnam Fast Track, IET, Fasttrack.vn) generally charge between USD 35
          and 65 per guest, with supplements for midnight arrivals, visa-on-arrival stamping, or
          large aircraft. Premium multinational concierge networks (Meet &amp; Assist) bundle
          guaranteed porter service, lounge access, and disruption support, which doubles the price
          but appeals to business travelers needing SLAs.
        </p>
        <h3>Booking pointers</h3>
        <ul>
          <li>
            Provide flight number, passport info, and visa status at least 24 hours in advance to
            secure airport-side approvals.
          </li>
          <li>Share driver details so the concierge can coordinate curbside pick-up timing.</li>
          <li>
            Confirm whether fast-track covers visa-on-arrival stamping or only the immigration
            queue.
          </li>
          <li>
            Scan receipts or chat transcripts—immigration officers occasionally request proof of
            booking for third-party escorts.
          </li>
        </ul>
        <p className="disclaimer">
          Always verify the latest inclusions and pricing directly with the provider. Data compiled
          from operator websites, Tripadvisor, Google, Trustpilot, and Klook as of Q1&nbsp;2024.
        </p>
      </section>
    </main>
  );
}
