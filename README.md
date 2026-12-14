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

## Upload to TestFlight
The manual **Upload iOS build to TestFlight** workflow builds the production iOS app with EAS and submits it to App Store Connect. Before running it:

1. Link the app to an EAS project and add its UUID as the `EAS_PROJECT_ID` repository Actions variable.
2. Add an Expo access token as the `EXPO_TOKEN` repository Actions secret.
3. Configure iOS signing and App Store Connect API credentials for the EAS project.
4. Run the workflow with the numeric App Store Connect app ID for `com.haarya.reactnativeapp`.

The workflow uploads to TestFlight only; it does not submit the app for App Store review or release it publicly.

## Project structure
```
app/                 App screens and navigation
components/          Reusable UI components
constants/           Colours, spacing, radii, shadow tokens
assets/              Add images, icons and fonts here
hooks/               Add reusable React hooks here
services/            Add API and backend integrations here
app.json             Expo configuration
app.config.js        EAS project linkage
package.json         Dependencies and scripts
tsconfig.json        TypeScript configuration
```

## Important
Authentication, remote API integration, persistent storage, push notifications, and production-grade security are listed as next integration points. This starter does not claim those backend services are already configured. Never store secrets in the mobile app; use a secure backend and platform-appropriate credential storage.
