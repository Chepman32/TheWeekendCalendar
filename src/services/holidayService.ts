import { Country, Weekend } from '../types';

const API_BASE_URL = 'https://date.nager.at/api/v3';

// Get available countries
export const getCountries = async (): Promise<Country[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/AvailableCountries`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching countries:', error);
    // Return a default list if API fails
    return [
      { code: 'US', name: 'United States' },
      { code: 'GB', name: 'United Kingdom' },
      { code: 'DE', name: 'Germany' },
      { code: 'FR', name: 'France' },
      { code: 'JP', name: 'Japan' },
      { code: 'AU', name: 'Australia' },
      { code: 'CA', name: 'Canada' },
      { code: 'BR', name: 'Brazil' },
      { code: 'IN', name: 'India' },
      { code: 'CN', name: 'China' },
    ];
  }
};

// Get long weekends for a specific country and year
export const getLongWeekends = async (countryCode: string, year: number): Promise<Weekend[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/LongWeekend/${year}/${countryCode}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    
    // Transform the API response to our Weekend type
    return data.map((weekend: any) => ({
      id: `${countryCode}-${weekend.startDate}`,
      startDate: weekend.startDate,
      endDate: weekend.endDate,
      days: weekend.dayCount,
      holidayName: weekend.name,
      isLongWeekend: true,
    }));
  } catch (error) {
    console.error('Error fetching long weekends:', error);
    // Return sample data if API fails
    return [
      {
        id: '1',
        startDate: '2025-10-10',
        endDate: '2025-10-13',
        days: 4,
        holidayName: 'Indigenous People\'s Day',
        isLongWeekend: true,
      },
      {
        id: '2',
        startDate: '2025-11-27',
        endDate: '2025-11-30',
        days: 4,
        holidayName: 'Thanksgiving',
        isLongWeekend: true,
      },
      {
        id: '3',
        startDate: '2025-12-24',
        endDate: '2025-12-26',
        days: 3,
        holidayName: 'Christmas',
        isLongWeekend: true,
      },
    ];
  }
};

// Get public holidays for a specific country and year
export const getPublicHolidays = async (countryCode: string, year: number) => {
  try {
    const response = await fetch(`${API_BASE_URL}/PublicHolidays/${year}/${countryCode}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching public holidays:', error);
    return [];
  }
};

// Get country info
export const getCountryInfo = async (countryCode: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/CountryInfo/${countryCode}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching country info:', error);
    return null;
  }
};