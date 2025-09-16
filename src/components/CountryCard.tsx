import type { Country } from "../types/country";
import { ExternalLink, MapPin } from "lucide-react";

export default function CountryCard({ c }: { c: Country }) {
  const flagSrc = c.flags?.svg || c.flags?.png;
  const alt = c.flags?.alt || `Bandera de ${c.name?.common}`;
  const capital = c.capital?.[0] ?? "—";
  const population = c.population?.toLocaleString() ?? "—";
  const region = c.region ?? "—";
  const mapUrl = c.maps?.googleMaps || c.maps?.openStreetMaps || "#";

  // Primer código de moneda si existe
  const currencyCode = c.currencies ? Object.keys(c.currencies)[0] : undefined;
  const currency =
    currencyCode ? `${currencyCode} (${c.currencies![currencyCode].symbol ?? ""})` : "—";

  return (
    <article className="card fade-up">
      <div className="thumb-wrap">
        <img src={flagSrc} alt={alt} loading="lazy" />
        <div className="thumb-gradient" />
      </div>

      <div className="card-body">
        <h3 title={c.name?.official}>{c.name?.common}</h3>
        <p className="muted">Capital: {capital}</p>

        <div className="chips">
          <span className="chip">Región: {region}</span>
          <span className="chip">Población: {population}</span>
          <span className="chip">Moneda: {currency}</span>
        </div>

        <div className="card-actions">
          <a className="btn btn-primary btn-sm" href={mapUrl} target="_blank" rel="noreferrer">
            <MapPin size={16} />
            Ver en mapa
          </a>

          <a
            className="btn btn-outline btn-sm"
            href={`https://en.wikipedia.org/wiki/${encodeURIComponent(c.name?.common)}`}
            target="_blank"
            rel="noreferrer"
            title="Wikipedia"
          >
            <ExternalLink size={16} />
            Wikipedia
          </a>
        </div>
      </div>
    </article>
  );
}
