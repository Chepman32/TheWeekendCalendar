# 📅 The Weekend Calendar

Plan Your Long Weekends Like a Pro

This is a React Native mobile application that helps users discover upcoming public holidays and plan their long weekends around the world.

## 🎯 Features

- View long weekends for any country
- Beautiful animated splash screen with Reanimated v3
- Multi-language support (10 languages)
- Multiple themes (Light, Dark, Solar, Mono)
- State management with Zustand + AsyncStorage
- Navigation with React Navigation v6
- UI components with React Native Paper
- Haptics and sound feedback
- Data from Nager.Date API

## 🛠️ Tech Stack

- **Platform**: iOS (React Native)
- **Animations**: React Native Reanimated v3+
- **Localization**: 10 Languages (en, ru, sp, de, fr, por, jp, ch, ko, ua)
- **Themes**: Light, Dark, Solar, Mono
- **API**: https://date.nager.at/api/v3 (No API Key Required)
- **State Management**: Zustand + AsyncStorage for persistence
- **Navigation**: React Navigation v6 (Native Stack + Tab)
- **UI Toolkit**: React Native Paper + Custom Components
- **Splash Screen**: Animated with Lottie + Reanimated
- **Haptics & Sound**: react-native-haptics + react-native-sound

## 📁 Project Structure

```
src/
├── assets/          # Images, fonts, and Lottie animations
├── components/      # Reusable UI components
├── hooks/           # Custom React hooks
├── localization/    # Multi-language support
├── navigation/      # App navigation setup
├── screens/         # App screens
├── services/        # API services
├── store/           # Zustand store
├── theme/           # Theme configuration
├── types/           # TypeScript types
└── utils/           # Utility functions
```

## 🚀 Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Step 1: Install Dependencies

```bash
# Using npm
npm install

# OR using Yarn
yarn install
```

### Step 2: Install iOS Pods (iOS only)

```bash
cd ios && pod install && cd ..
```

### Step 3: Start Metro

```bash
# Using npm
npm start

# OR using Yarn
yarn start
```

### Step 4: Build and run your app

#### Android

```bash
# Using npm
npm run android

# OR using Yarn
yarn android
```

#### iOS

```bash
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

## 🎨 Screens

1. `AnimatedSplashScreen` - Animated splash screen with Lottie confetti
2. `HomeScreen` - Welcome screen with call to action
3. `CountrySelectorScreen` - Select a country to view holidays
4. `WeekendListScreen` - List of long weekends for selected country
5. `HolidayDetailScreen` - Detailed view of a specific holiday
6. `SettingsScreen` - App settings and preferences
7. `AboutScreen` - Information about the app and data source

## 📦 Dependencies

- `react-native-reanimated` - For smooth animations
- `@react-navigation` - For app navigation
- `zustand` - For state management
- `lottie-react-native` - For Lottie animations
- `react-native-haptic-feedback` - For haptic feedback
- `react-native-sound` - For sound effects

## 🌐 API

This app uses the [Nager.Date API](https://date.nager.at) to fetch public holiday data for countries around the world.

## 📱 Supported Languages

- English (en)
- Russian (ru)
- Spanish (sp)
- German (de)
- French (fr)
- Portuguese (por)
- Japanese (jp)
- Chinese (ch)
- Korean (ko)
- Ukrainian (ua)

## 🎨 Themes

- Light
- Dark
- Solar
- Mono

## 📤 Monetization

This is a paid app with no in-app purchases.

---

This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.