export interface Country {
  code: string;
  name: string;
}

export interface Weekend {
  id: string;
  startDate: string;
  endDate: string;
  days: number;
  holidayName: string;
  isLongWeekend: boolean;
}

export interface PublicHoliday {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
  fixed: boolean;
  global: boolean;
  counties: string[] | null;
  launchYear: number | null;
  types: string[];
}

export interface CountryInfo {
  commonName: string;
  officialName: string;
  countryCode: string;
  region: string;
  borders: string[];
}