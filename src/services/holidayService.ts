import { Country, Weekend, CalendarificCountry, CalendarificHoliday, CalendarificApiResponse, CalendarificCountriesResponse, CalendarificHolidaysResponse, CalendarificLanguagesResponse, CalendarificLanguage } from '../types';
import { CALENDARIFIC_API_KEY, CALENDARIFIC_BASE_URL } from '../config/api';
import { getCurrentAPILanguageSync } from '../utils/languageUtils';

// Get supported languages from Calendarific API
export const getSupportedLanguages = async (): Promise<CalendarificLanguage[]> => {
  try {
    const response = await fetch(`${CALENDARIFIC_BASE_URL}/languages?api_key=${CALENDARIFIC_API_KEY}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: CalendarificApiResponse<CalendarificLanguagesResponse> = await response.json();

    if (data.meta.code !== 200) {
      throw new Error(`API error! code: ${data.meta.code}`);
    }

    return data.response.languages;
  } catch (error) {
    console.error('Error fetching supported languages:', error);
    // Return fallback languages if API fails
    return [
      { 'iso-639': 'en', name: 'English' },
      { 'iso-639': 'ru', name: 'Russian' },
      { 'iso-639': 'es', name: 'Spanish' },
      { 'iso-639': 'de', name: 'German' },
      { 'iso-639': 'fr', name: 'French' },
      { 'iso-639': 'pt', name: 'Portuguese' },
      { 'iso-639': 'ja', name: 'Japanese' },
      { 'iso-639': 'zh', name: 'Chinese' },
      { 'iso-639': 'ko', name: 'Korean' },
      { 'iso-639': 'uk', name: 'Ukrainian' },
    ];
  }
};

// Get available countries
export const getCountries = async (language?: string): Promise<Country[]> => {
  try {
    const apiLanguage = language || getCurrentAPILanguageSync();
    
    // Try with language parameter first (requires Professional plan)
    let url = `${CALENDARIFIC_BASE_URL}/countries?api_key=${CALENDARIFIC_API_KEY}&language=${apiLanguage}`;
    let response = await fetch(url);
    
    // If language parameter fails (free plan), fall back to English
    if (!response.ok || response.status === 422) {
      console.log('Language parameter not supported, falling back to English');
      url = `${CALENDARIFIC_BASE_URL}/countries?api_key=${CALENDARIFIC_API_KEY}`;
      response = await fetch(url);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: CalendarificApiResponse<CalendarificCountriesResponse> = await response.json();

    if (data.meta.code !== 200) {
      throw new Error(`API error! code: ${data.meta.code}`);
    }

    // Transform Calendarific response to our Country format
    return data.response.countries.map((country: CalendarificCountry) => ({
      code: country['iso-3166'],
      name: country.country_name,
    }));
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

// Calculate long weekends from holiday data
const calculateLongWeekends = (holidays: CalendarificHoliday[], _year: number, countryCode: string): Weekend[] => {
  const longWeekends: Weekend[] = [];

  holidays.forEach((holiday) => {
    const holidayDate = new Date(holiday.date.iso);
    const dayOfWeek = holidayDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

    // Check if this holiday creates a long weekend
    // Long weekends typically occur when:
    // 1. Holiday is on Friday (extends to Saturday-Sunday)
    // 2. Holiday is on Monday (Saturday-Sunday + Monday)
    // 3. Holiday is on Thursday (if Friday is also holiday)
    // 4. Multiple consecutive holidays

    let startDate: Date;
    let endDate: Date;
    let days: number;

    if (dayOfWeek === 5) { // Friday
      // Friday holiday + weekend = 3 days
      startDate = new Date(holidayDate);
      endDate = new Date(holidayDate);
      endDate.setDate(endDate.getDate() + 2); // + Saturday + Sunday
      days = 3;
    } else if (dayOfWeek === 1) { // Monday
      // Weekend + Monday holiday = 3 days
      startDate = new Date(holidayDate);
      startDate.setDate(startDate.getDate() - 2); // - Saturday - Sunday
      endDate = new Date(holidayDate);
      days = 3;
    } else {
      // Check for consecutive holidays (e.g., Thursday-Friday, or multiple days)
      const prevDay = new Date(holidayDate);
      prevDay.setDate(prevDay.getDate() - 1);
      const nextDay = new Date(holidayDate);
      nextDay.setDate(nextDay.getDate() + 1);

      const hasPrevHoliday = holidays.some(h =>
        new Date(h.date.iso).toDateString() === prevDay.toDateString()
      );
      const hasNextHoliday = holidays.some(h =>
        new Date(h.date.iso).toDateString() === nextDay.toDateString()
      );

      if (hasPrevHoliday || hasNextHoliday) {
        // Find the full range of consecutive holidays
        let rangeStart = new Date(holidayDate);
        let rangeEnd = new Date(holidayDate);

        // Extend backwards
        let checkDate = new Date(holidayDate);
        while (true) {
          checkDate.setDate(checkDate.getDate() - 1);
          const hasHoliday = holidays.some(h =>
            new Date(h.date.iso).toDateString() === checkDate.toDateString()
          );
          if (hasHoliday) {
            rangeStart = new Date(checkDate);
          } else {
            break;
          }
        }

        // Extend forwards
        checkDate = new Date(holidayDate);
        while (true) {
          checkDate.setDate(checkDate.getDate() + 1);
          const hasHoliday = holidays.some(h =>
            new Date(h.date.iso).toDateString() === checkDate.toDateString()
          );
          if (hasHoliday) {
            rangeEnd = new Date(checkDate);
          } else {
            break;
          }
        }

        startDate = rangeStart;
        endDate = rangeEnd;
        days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

        // Include weekend days if they extend the range
        const startDayOfWeek = startDate.getDay();
        const endDayOfWeek = endDate.getDay();

        // If starts mid-week, check if previous weekend extends it
        if (startDayOfWeek > 1) { // Not Monday
          const prevWeekendEnd = new Date(startDate);
          if (startDayOfWeek === 6) { // Saturday
            prevWeekendEnd.setDate(prevWeekendEnd.getDate() + 1); // Include Sunday
          } else if (startDayOfWeek === 0) { // Sunday
            // Already at weekend end
          } else {
            // Check if Friday before is a holiday
            const fridayBefore = new Date(startDate);
            fridayBefore.setDate(fridayBefore.getDate() - (startDayOfWeek - 5));
            const hasFridayHoliday = holidays.some(h =>
              new Date(h.date.iso).toDateString() === fridayBefore.toDateString()
            );
            if (hasFridayHoliday) {
              startDate = fridayBefore;
              days += startDayOfWeek - 5;
            }
          }
        }

        // If ends mid-week, check if next weekend extends it
        if (endDayOfWeek < 5) { // Not Friday
          if (endDayOfWeek === 0) { // Sunday
            // Already includes weekend
          } else {
            // Check if Monday after is a holiday
            const mondayAfter = new Date(endDate);
            mondayAfter.setDate(mondayAfter.getDate() + (1 - endDayOfWeek));
            const hasMondayHoliday = holidays.some(h =>
              new Date(h.date.iso).toDateString() === mondayAfter.toDateString()
            );
            if (hasMondayHoliday) {
              endDate = mondayAfter;
              days += 1 - endDayOfWeek;
            }
          }
        }
      } else {
        return; // Not a long weekend
      }
    }

    // Only include weekends with 3+ days
    if (days >= 3) {
      longWeekends.push({
        id: `${countryCode}-${holiday.date.iso}`,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        days,
        holidayName: holiday.name,
        isLongWeekend: true,
      });
    }
  });

  // Remove duplicates and sort by start date
  const uniqueWeekends = longWeekends.filter((weekend, index, self) =>
    index === self.findIndex(w => w.startDate === weekend.startDate && w.endDate === weekend.endDate)
  );

  return uniqueWeekends.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
};

// Get long weekends for a specific country and year
export const getLongWeekends = async (countryCode: string, year: number, language?: string): Promise<Weekend[]> => {
  try {
    // First get all holidays for the year
    const apiLanguage = language || getCurrentAPILanguageSync();
    
    // Try with language parameter first (requires Professional plan)
    let url = `${CALENDARIFIC_BASE_URL}/holidays?api_key=${CALENDARIFIC_API_KEY}&country=${countryCode}&year=${year}&language=${apiLanguage}`;
    let response = await fetch(url);
    
    // If language parameter fails (free plan), fall back to English
    if (!response.ok || response.status === 422) {
      console.log('Language parameter not supported, falling back to English');
      url = `${CALENDARIFIC_BASE_URL}/holidays?api_key=${CALENDARIFIC_API_KEY}&country=${countryCode}&year=${year}`;
      response = await fetch(url);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: CalendarificApiResponse<CalendarificHolidaysResponse> = await response.json();

    if (data.meta.code !== 200) {
      throw new Error(`API error! code: ${data.meta.code}`);
    }

    // Calculate long weekends from holiday data
    return calculateLongWeekends(data.response.holidays, year, countryCode);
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
export const getPublicHolidays = async (countryCode: string, year: number, language?: string): Promise<CalendarificHoliday[]> => {
  try {
    const apiLanguage = language || getCurrentAPILanguageSync();
    
    // Try with language parameter first (requires Professional plan)
    let url = `${CALENDARIFIC_BASE_URL}/holidays?api_key=${CALENDARIFIC_API_KEY}&country=${countryCode}&year=${year}&language=${apiLanguage}`;
    let response = await fetch(url);
    
    // If language parameter fails (free plan), fall back to English
    if (!response.ok || response.status === 422) {
      console.log('Language parameter not supported, falling back to English');
      url = `${CALENDARIFIC_BASE_URL}/holidays?api_key=${CALENDARIFIC_API_KEY}&country=${countryCode}&year=${year}`;
      response = await fetch(url);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: CalendarificApiResponse<CalendarificHolidaysResponse> = await response.json();

    if (data.meta.code !== 200) {
      throw new Error(`API error! code: ${data.meta.code}`);
    }

    return data.response.holidays;
  } catch (error) {
    console.error('Error fetching public holidays:', error);
    return [];
  }
};

// Get country info (not available in Calendarific API)
export const getCountryInfo = async (_countryCode: string) => {
  // Calendarific API doesn't provide detailed country info
  // This function is kept for backward compatibility but returns null
  console.warn('getCountryInfo is not supported by Calendarific API');
  return null;
};