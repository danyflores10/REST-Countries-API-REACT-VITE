export interface CountryName {
  common: string;
  official: string;
}

export interface CountryFlag {
  svg: string;
  png: string;
  alt?: string;
}

export interface CountryMaps {
  googleMaps: string;
  openStreetMaps: string;
}

export interface CurrencyInfo {
  name: string;
  symbol: string;
}

export interface Country {
  cca2: string;
  cca3: string;
  name: CountryName;
  flags: CountryFlag;
  capital?: string[];
  region: string;
  population: number;
  maps?: CountryMaps;
  currencies?: Record<string, CurrencyInfo>;
  latlng?: [number, number];
}
