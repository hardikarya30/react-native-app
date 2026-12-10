# My Custom iPhone App

An Expo + React Native + TypeScript starter for iPhone 15 and iPhone 15 Pro.

## Features in this starter

- Responsive React Native layout using flexible sizing rather than fixed device dimensions.
- Safe-area handling for the Dynamic Island and home indicator.
- Home, Explore and Profile tabs with working local navigation.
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

## Device layout

The interface uses safe-area insets and responsive flex layouts. iPhone 15 and iPhone 15 Pro both use a 393 × 852 point logical display size, so the same adaptive layout supports both. No fixed 393 × 852 canvas is required.

## Next development steps

1. Confirm the app name and visual identity.
2. Add the screens and features you want.
3. Add navigation and authentication.
4. Connect a backend if the app needs accounts, synced data or chat.
5. Test on physical iPhones and prepare an iOS build with EAS Build.
