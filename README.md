In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Learn more

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.
- ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)

// ESLint for linting ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)

// Docker Local
Start Docker Desktop

// Docker Login
`docker login`

// Docker Build Locally
`docker buildx build -t sly-devil:local .`

// Docker Run Locally
`docker run --rm -p 127.0.0.1:3000:3000 sly-devil:local`

// Docker Local Update
`.\scripts\publish.ps1 -DockerUsername johnpblack89 -Push`

// Update Render
`$env:RENDER_DEPLOY_HOOK_URL = <Render Deploy Hook URL can be found under Settings:Deploy Hook>`
`.\scripts\publish.ps1 -DockerUsername johnpblack89 -Push -Deploy`

// Deploy Docker updates via render
Manual Deploy > Deploy latest reference

// install dev tools
`npm ci`

// install Expo dependencies
`npx expo start`

// Run app locally (port:3000)
`npm start`

// Run tests
`npm test`

// check types without generating files
`npm run typecheck`

// build project
`npm run build`

// continuous compilation
run `npm run watch` in one terminal
`node dist/server.js` in another
Refresh the browser after editing client code;
Restart the server after editing `server.ts`.
