import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// AsyncStorage import with fallback
let AsyncStorage: any = null;
try {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  // Fallback for when AsyncStorage is not available (e.g., during development)
  AsyncStorage = {
    getItem: async () => null,
    setItem: async () => null,
    removeItem: async () => null,
  };
}

// Define the types for our store
interface Country {
  code: string;
  name: string;
}

interface Weekend {
  id: string;
  startDate: string;
  endDate: string;
  days: number;
  holidayName: string;
  isLongWeekend: boolean;
}

interface AppState {
  selectedCountry: Country | null;
  weekends: Weekend[];
  theme: 'light' | 'dark' | 'solar' | 'mono';
  language: 'en' | 'ru' | 'sp' | 'de' | 'fr' | 'por' | 'jp' | 'ch' | 'ko' | 'ua';
  notificationsEnabled: boolean;
  hapticsEnabled: boolean;
  // Actions
  setSelectedCountry: (country: Country | null) => void;
  setWeekends: (weekends: Weekend[]) => void;
  setTheme: (theme: 'light' | 'dark' | 'solar' | 'mono') => void;
  setLanguage: (language: 'en' | 'ru' | 'sp' | 'de' | 'fr' | 'por' | 'jp' | 'ch' | 'ko' | 'ua') => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
}

// Create the store with persistence
const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      selectedCountry: null,
      weekends: [],
      theme: 'light',
      language: 'en',
      notificationsEnabled: true,
      hapticsEnabled: true,

      // Actions
      setSelectedCountry: (country) => set({ selectedCountry: country }),
      setWeekends: (weekends) => set({ weekends }),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      setHapticsEnabled: (enabled) => set({ hapticsEnabled: enabled }),
    }),
    {
      name: 'theweekendcalendar-storage', // unique name for the storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        notificationsEnabled: state.notificationsEnabled,
        hapticsEnabled: state.hapticsEnabled
      }), // only persist specific parts of the state
      onRehydrateStorage: () => (state) => {
        // Optional: Add logging or error handling for rehydration
        console.log('Store rehydrated with state:', state);
      },
    }
  )
);

export default useAppStore;