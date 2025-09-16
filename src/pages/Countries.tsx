import { useState } from "react";
import { useCountriesSearch } from "../hooks/useCountriesSearch";
import SearchBar from "../components/SearchBar";
import CountriesGrid from "../components/CountriesGrid";
import Spinner from "../components/Spinner";
import ErrorBanner from "../components/ErrorBanner";

export default function Countries() {
  // Quitamos "query" para evitar la advertencia/TS error
  const { setQuery, items, loading, error } = useCountriesSearch();
  const [typed, setTyped] = useState("");

  const doSearch = () => setQuery(typed.trim());
  const clearSearch = () => {
    setTyped("");
    setQuery("");
  };

  return (
    <main className="container">
      <section className="hero">
        <h2>Explora Países</h2>
        <p className="muted">
          Busca por nombre y descubre su bandera, capital, población y más.
        </p>

        <SearchBar
          value={typed}
          onChange={setTyped}
          onSubmit={doSearch}
          onClear={clearSearch}
        />
      </section>

      {error && <ErrorBanner message={error} />}
      {loading ? <Spinner /> : <CountriesGrid items={items} />}
    </main>
  );
}
