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

// Calendarific API specific types
export interface CalendarificCountry {
  'iso-3166': string;
  country_name: string;
  total_holidays?: number;
  supported_languages?: number;
  uuid?: string;
}

export interface CalendarificHolidayDate {
  iso: string;
  datetime: {
    year: number;
    month: number;
    day: number;
  };
}

export interface CalendarificHoliday {
  name: string;
  description?: string;
  country: {
    id: string;
    name: string;
  };
  date: CalendarificHolidayDate;
  type: string[];
  locations?: string;
  states?: string;
}

export interface CalendarificApiResponse<T> {
  meta: {
    code: number;
  };
  response: T;
}

export interface CalendarificCountriesResponse {
  countries: CalendarificCountry[];
}

export interface CalendarificLanguagesResponse {
  languages: CalendarificLanguage[];
}

export interface CalendarificLanguage {
  'iso-639': string;
  name: string;
}

export interface CalendarificHolidaysResponse {
  holidays: CalendarificHoliday[];
}