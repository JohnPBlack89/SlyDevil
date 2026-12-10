## Learn more

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.
- ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)

// ESLint for linting ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run `npx eas-cli@latest <command>`
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

```bash
Start Docker Desktop
docker login
docker buildx build -t sly-devil:local .                            # Docker build locally
docker run --rm -p 127.0.0.1:3000:3000 sly-devil:local              # Docker run locally
.\scripts\publish.ps1 -DockerUsername johnpblack89 -Push`           # Docker local update
$env:RENDER_DEPLOY_HOOK_URL = <Deploy Hook>                         # Render Deploy Hook URL can be found under Settings:Deploy Hook
.\scripts\publish.ps1 -DockerUsername johnpblack89 -Push -Deploy`   # Update Render
Manual Deploy > Deploy latest reference                             # deploy Docker updates via render

npx expo install <package>  # install Expo dependencies
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions

npm ci                      # install dev tools
npm start                   # run app locally (port:3000) THIS REGENERATES THE ROUTES!!!
npm test
npm run typecheck           # check types without generating files
npm run build
npm run watch               # in one terminal continuous compilation
node dist/server.js         # in another
Refresh the browser after editing client code;
Restart the server after editing `server.ts`.

```
