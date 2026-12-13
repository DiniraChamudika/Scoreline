# Scoreline – Sports Discovery App

**Course:** IN3210 – Mobile Applications Development  
**Assignment:** Assignment 2 – Build Your Own Discovery App  
**Student Index:** 234039N  
**Assigned Domain:** Sports  
**Mandatory Twist:** Share & Deep Link (`scoreline://`)

## Overview
Scoreline is a cross-platform React Native (Expo) mobile application built with TypeScript that lets users sign in, discover sports teams, leagues, and players from TheSportsDB, save favourites persistently, and share or open deep links directly to any item's Details screen.

## Features
- **Authentication:** Login and simulated registration via DummyJSON, validated with React Hook Form + Zod.
- **Sports Discovery:** Browse and search Teams, Leagues, and Players from TheSportsDB V1 API using RTK Query.
- **Details Screen:** Fetches item details by `id` and `type`, displays metadata, overview, favourite toggle, and native Share button.
- **Persistent Favourites:** Managed with Redux Toolkit and persisted to `AsyncStorage` across app restarts.
- **Share & Deep Link:** Custom URL scheme `scoreline://` (`scoreline://item/team/133604`, `scoreline://item/league/4328`, `scoreline://item/player/<id>`). Unauthenticated deep links are queued and opened automatically after login.

## Technologies
- React Native & Expo (`~58.1.2`)
- TypeScript (`strict: true`)
- React Navigation (Native Stack & Bottom Tabs)
- Redux Toolkit & RTK Query
- React Hook Form & Zod
- Expo SecureStore (Android/iOS) & AsyncStorage
- Feather Icons (`@expo/vector-icons`)
- Jest

## Installation & Running

```powershell
npm install
```

### Web Development
```powershell
npx expo start --web --clear
```

### Native Development (Android / iOS)
```powershell
npx expo run:android
# or
npx expo start --dev-client --clear
```
See [NATIVE_TEST_GUIDE.md](NATIVE_TEST_GUIDE.md) for full Android setup and deep-link testing steps.

## Demo Credentials & Registration Limitation
- **Demo Username:** `emilys`
- **Demo Password:** `emilyspass`
- **Simulated Registration:** `RegisterScreen` calls `POST https://dummyjson.com/users/add`. DummyJSON registration is simulated and does not permanently store new users in a database, so newly registered accounts cannot be used to log in afterwards.

## API Information
- **Sports Data:** TheSportsDB V1 Public API (`https://www.thesportsdb.com/api/v1/json/123/`)
- **Authentication:** DummyJSON (`https://dummyjson.com/auth/login` and `https://dummyjson.com/users/add`)

## Architecture & Folder Structure
```text
Scoreline/
├── app/config/appConfig.ts
├── docs/screenshots/
├── src/
│   ├── api/            # RTK Query baseApi, sportsApi, authApi
│   ├── components/     # Reusable UI (SportCard, SearchBar, LoadingView, ErrorView, EmptyView)
│   ├── features/       # auth, home, details, favourites, sharing
│   ├── hooks/          # Typed Redux hooks
│   ├── navigation/     # RootNavigator, AuthNavigator, MainTabNavigator, HomeStackNavigator, linking
│   ├── services/       # secureStorage.ts, favouriteStorage.ts
│   ├── store/          # Redux store
│   ├── theme/          # colors, spacing, typography
│   ├── types/          # TypeScript interfaces
│   └── utils/          # Zod validation schemas
└── __tests__/          # Jest unit tests
```

## State Management & Storage
- **Redux Toolkit & RTK Query:** Manages `auth` state (session, user, `pendingDeepLink`), `favourites` state (add, remove, toggle, duplicate prevention), and TheSportsDB API caching.
- **Expo SecureStore (Android & iOS):** Stores the authentication token and user profile securely on native devices (never stored in AsyncStorage).
- **Web In-Memory Session:** Because `expo-secure-store` is not supported in web browsers, web development uses a temporary in-memory session; refreshing the browser clears the session and requires logging in again.
- **AsyncStorage:** Stores the user's saved favourites list across app restarts.

## Testing & Quality Commands
```powershell
npx tsc --noEmit
npx expo lint
npm test -- --runInBand
```

## Deep-Link Testing
```powershell
npx uri-scheme open "scoreline://item/team/133604" --android
```

## Known Limitations
- Web authentication uses an in-memory session (lost on browser refresh).
- DummyJSON registration is simulated and does not persist new users.
- Custom URL scheme (`scoreline://`) requires a native development build rather than Expo Go.

## Screenshots
- **Login:** ![Login Screen](docs/screenshots/login.png)
- **Home:** ![Home Screen](docs/screenshots/home.png)
- **Details:** ![Details Screen](docs/screenshots/details.png)
- **Favourites:** ![Favourites Screen](docs/screenshots/favourites.png)
- **Share & Deep Link:** ![Share & Deep Link](docs/screenshots/share-deep-link.png)

## Key Architectural Decisions
1. **Passing only `id` and `type` to Details:** Instead of passing full objects through navigation params, `DetailsScreen` receives `{ id, type }` and fetches fresh data via RTK Query. This keeps navigation params serializable and ensures deep links work identically to in-app taps.
2. **Separating SecureStore and AsyncStorage:** Authentication tokens are sensitive credentials, so they are stored exclusively in `expo-secure-store` on native (with an in-memory fallback on web), while non-sensitive favourites are stored in `AsyncStorage`.
3. **Pending Deep Link Queue:** If a user opens a `scoreline://item/...` link while logged out, `RootNavigator` saves it in Redux (`pendingDeepLink`), shows the login flow, and navigates to the requested `Details` screen immediately after login.
