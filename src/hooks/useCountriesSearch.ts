import { useEffect, useState } from "react";
import { searchCountries } from "../services/countriesService";
import type { Country } from "../types/country";

export function useCountriesSearch() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!query.trim()) {
      setItems([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    searchCountries(query)
      .then((res) => !cancelled && setItems(res))
      .catch((e: Error) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [query]);

  return { query, setQuery, items, loading, error };
}
