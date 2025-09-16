import axios from "axios";
import type { Country } from "../types/country";

const countriesAPI = axios.create({
  baseURL: "https://restcountries.com/v3.1",
  timeout: 12000,
});

export async function searchCountries(query: string): Promise<Country[]> {
  const { data } = await countriesAPI.get<Country[]>(
    `/name/${encodeURIComponent(query)}`,
    {
      params: {
        fields:
          "name,flags,capital,region,population,cca2,cca3,currencies,maps,latlng",
      },
    }
  );
  return data;
}
