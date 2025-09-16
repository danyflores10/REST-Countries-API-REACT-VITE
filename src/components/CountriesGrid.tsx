import type { Country } from "../types/country";
import CountryCard from "./CountryCard";

export default function CountriesGrid({ items }: { items: Country[] }) {
  if (!items.length) return <p className="muted">Sin resultados.</p>;
  return (
    <div className="grid">
      {items.map((c) => (
        <CountryCard key={c.cca3 || c.cca2} c={c} />
      ))}
    </div>
  );
}
