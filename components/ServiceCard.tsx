import type { Service } from "@/data/services";

type Props = {
  service: Service;
};

export function ServiceCard({ service }: Props) {
  return (
    <article className="card">
      <div>
        <h3>{service.name}</h3>
        <div className="meta">
          <span className="badge" aria-label="Average review score">
            <span aria-hidden>★</span>
            {service.rating.score}
          </span>
          <span>
            {service.rating.source}
            {service.rating.sampleSize ? ` · ${service.rating.sampleSize}` : ""}
          </span>
        </div>
      </div>
      <p>{service.description}</p>
      <div className="price">{service.priceRange}</div>
      <div>
        <h4>What&apos;s included</h4>
        <ul className="highlights">
          {service.inclusions.map((inclusion) => (
            <li key={inclusion}>{inclusion}</li>
          ))}
        </ul>
      </div>
      {service.notes ? <p>{service.notes}</p> : null}
      <a href={service.website} target="_blank" rel="noreferrer">
        Visit website →
      </a>
      <a
        href={service.rating.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Read external reviews for ${service.name}`}
      >
        Read recent reviews
      </a>
    </article>
  );
}
