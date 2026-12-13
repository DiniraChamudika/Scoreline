# AI Usage Declaration

## How AI Tools Were Used
ChatGPT and Google Antigravity were used as development assistants to structure the project architecture, scaffold TypeScript interfaces, implement Redux Toolkit / RTK Query slices, write Jest unit tests, and audit assignment compliance.

## AI-Assisted Parts
- **Project Structure & Theme:** `app/config/appConfig.ts`, `src/theme/*`
- **API & State:** `src/api/sportsApi.ts`, `src/api/authApi.ts`, `src/features/auth/authSlice.ts`, `src/features/favourites/favouritesSlice.ts`
- **Navigation & Deep Linking:** `src/navigation/RootNavigator.tsx`, `src/features/sharing/shareService.ts`
- **Unit Tests & Documentation:** `__tests__/*.test.ts`, `README.md`, `DEMO_VIDEO_SCRIPT.md`

## Examples of Reviewed & Corrected Output
1. **Expo Router vs. React Navigation Conflict:** The initial template used `expo-router/entry` and `"web": { "output": "server" }` in `app.json`, which caused a React hydration mismatch against `RootNavigator.tsx`. After reviewing the error, `app.json` was updated to `"output": "single"` and unused `src/app/` template files were removed.
2. **Platform-Aware SecureStore:** `secureStorage.ts` originally called `expo-secure-store` unconditionally, which is unsupported on Expo Web. It was updated to use a temporary in-memory session on `Platform.OS === 'web'` while preserving `SecureStore` on Android and iOS.
3. **Form Submit TypeScript Fix:** `LoginScreen.tsx` and `RegisterScreen.tsx` had a TypeScript mismatch on `onPress={handleSubmit(onSubmit)}`, which was corrected to `onPress={() => handleSubmit(onSubmit)()}`.

*(Student Confirmation Required: Please review this declaration to confirm it accurately reflects your personal review and corrections.)*
