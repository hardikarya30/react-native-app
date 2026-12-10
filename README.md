# My Custom iPhone App

An Expo + React Native + TypeScript starter for iPhone 15 and iPhone 15 Pro.

## Features in this starter

- Responsive React Native layout using flexible sizing rather than fixed device dimensions.
- Safe-area handling for the Dynamic Island and home indicator.
- Home, Explore and Profile tabs with working local navigation.
- Reusable TypeScript components, screen modules, shared theme colours and tab types.
- A modular `src/` folder structure so new app features can be added cleanly.
- Dark interface with an indigo accent palette.
- iOS-only app configuration (supportsTablet is false).

## Requirements

- Node.js LTS
- Expo Go on your iPhone, or an iOS Simulator on a Mac

## Run the app

    npm install
    npx expo start

Open Expo Go on your iPhone and scan the QR code shown by Expo. Your iPhone and development computer/browser session should be on a network that can reach the Expo development server. If the QR code does not connect, try:

    npx expo start --tunnel

## Type-check

    npm run typecheck

## Source code structure

- `App.tsx` — app entry point, safe-area provider and tab navigation.
- `src/screens/` — Home, Explore and Profile screens.
- `src/components/` — reusable UI components such as FeatureCard.
- `src/theme/` — shared app colours and design tokens.
- `src/types/` — shared TypeScript types for app navigation.

## Device layout

The interface uses safe-area insets and responsive flex layouts. iPhone 15 and iPhone 15 Pro both use a 393 × 852 point logical display size, so the same adaptive layout supports both. No fixed 393 × 852 canvas is required.

## Next development steps

1. Confirm the app name and visual identity.
2. Add the screens and features you want.
3. Add navigation and authentication.
4. Connect a backend if the app needs accounts, synced data or chat.
5. Test on physical iPhones and prepare an iOS build with EAS Build.

## Build an iOS app with EAS

EAS Build runs the iOS build in Expo's cloud build service, so you do not need a Mac just to start a cloud build.

1. Install dependencies:

       npm install

2. Install or use the EAS CLI:

       npx eas-cli login

3. Configure the project with your Expo account if prompted:

       npx eas-cli build:configure

4. Start an iPhone device build:

       npx eas-cli build --platform ios --profile preview

5. For an App Store/TestFlight release, use:

       npx eas-cli build --platform ios --profile production

An iOS device build and App Store distribution require the appropriate Apple Developer account/signing setup. Do not add Apple credentials or EAS tokens to source files. Use EAS's secure prompts and secret management.

For local iOS Simulator builds, a Mac with Xcode is required. The simulator profile is included in eas.json.
