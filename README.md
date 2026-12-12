# HA React Native

Expo + React Native + TypeScript starter for iPhone, including a reusable UI component library and cross-platform shadow tokens.

## Included
- Home dashboard, profile, interactive local chat composer, and settings screens
- Reusable `Screen`, `Card`, `Heading`, `BodyText`, `PrimaryButton`, `Field`, and `SectionTitle` components
- Central theme tokens for colour, spacing, radius, and shadows
- Platform-aware shadows: iOS shadow properties and Android elevation
- Expo Router entry point and TypeScript configuration

## Run locally
```bash
npm install
npx expo start
```
Scan the QR code with Expo Go on your iPhone, or press `i` in the Expo terminal when using a supported iOS simulator.

## Project structure
```
app/                 App screens and navigation
components/          Reusable UI components
constants/           Colours, spacing, radii, shadow tokens
assets/              Add images, icons and fonts here
hooks/               Add reusable React hooks here
services/            Add API and backend integrations here
app.json             Expo configuration
package.json         Dependencies and scripts
tsconfig.json        TypeScript configuration
```

## Important
Authentication, remote API integration, persistent storage, push notifications, and production-grade security are listed as next integration points. This starter does not claim those backend services are already configured. Never store secrets in the mobile app; use a secure backend and platform-appropriate credential storage.
