Run lint and typecheck before declaring any task done.

## 1. Build the account system

### Configure Supabase and Google

- [x] Create the Supabase project.
- [x] Create a Google Cloud OAuth client.
- [x] Apply the [engine migration](supabase/migrations/20261230000000_engine.sql) in Supabase and verify the tables and row-level security policies.
- [x] Confirm Google Auth Platform branding, support email and external audience. Add test users while in testing mode.
- [x] Confirm the OAuth client is a Web application and add the Expo web origin (usually `http://localhost:8081`) to Authorized JavaScript origins.
- [x] Copy the callback URL from Supabase Authentication → Providers → Google into Google's Authorized redirect URIs.
- [x] Enable Google in Supabase, enter the client ID and secret, and save. Keep the secret out of Expo and Git.
- [x] Configure the Supabase Site URL and allow the web and mobile return URLs used by the app (e.g. `slydevil://auth/callback`).

### Connect Expo to Supabase Auth

- [x] Install the Supabase client and configure Expo with the project URL and publishable key.
- [ ] Implement browser-based Google sign-in, handle the redirect on web and mobile, and support sign-out.
- [ ] On first sign-in, collect a display name and create an `accounts` row using the Supabase user ID. Reuse it on subsequent sign-ins.
- [ ] Keep users signed in across app restarts.
- [ ] Let users view their account details.
- [ ] Let users edit their account details.
- [ ] Test first sign-in, returning users, cancellation, sign-out and session restoration on web, Android and iOS.

## 2. Build the lobby system

- [ ] Let players create a room.
- [ ] Generate a unique room code.
- [ ] Let players join a room by code.
- [ ] Let players leave a room.
- [ ] Let the host manage room settings.
- [ ] Let players mark themselves as ready.
- [ ] Let the host start the game.

## 3. Build the game system

- [ ] Assign roles to players.
- [ ] Resolve player abilities.
- [ ] Collect and count votes.
- [ ] Manage transitions between game phases.
- [ ] Determine the winners.
- [ ] Add private role, night action, voting, and results screens.

## 4. Create the multiplayer backend

- [ ] Move authoritative game state and rule execution onto the Node server.
- [ ] Add room creation and joining with room codes.
- [ ] Give each player a private session.
- [ ] Send each player only the information they are allowed to see.
- [ ] Validate actions and votes on the server.
- [ ] Synchronize lobby changes and game turns across devices.
- [ ] Support disconnects and reconnects.

## 5. Connect the backend to Supabase PostgreSQL

- [ ] Configure server-only Supabase credentials for the Node backend.
- [ ] Verify Supabase access tokens and authorize room actions using the authenticated user ID.
- [ ] Save and load rooms and game state.
- [ ] Verify that games can resume after a server restart.

## 6. Deploy to Render

- [ ] Update the Dockerfile to install dependencies and build the necessary files.
- [ ] Test the container locally.
- [ ] Deploy the backend as a Render Web Service.
- [ ] Configure server environment variables.
- [ ] Add the deployed web origin in Google and update the Supabase Site URL and redirect allowlist.
- [ ] Publish the Google OAuth app for external users and complete any required verification.
- [ ] Configure the frontend to call the deployed API.
- [ ] Choose Render or Expo EAS Hosting for the web frontend and deploy it.

## 7. Test online

- [ ] Play a complete game using multiple devices.
- [ ] Verify that roles and ballots stay private.
- [ ] Test invalid actions, duplicate submissions, and room access.
- [ ] Test refreshing, disconnecting, and rejoining.
- [ ] Check server logs and database persistence.

## First multiplayer milestone

- [ ] Two players on separate devices can join the same room and see the lobby update.

Get this working before implementing the full multiplayer game. It depends on
the frontend lobby, backend room/session handling, and synchronized updates.

## 8. Build and release mobile apps

- [ ] Configure Expo EAS Build.
- [ ] Create Android and iOS testing builds.
- [ ] Test both platforms on real devices.
- [ ] Set up Apple and Google developer accounts.
- [ ] Prepare store descriptions, screenshots, and privacy information.
- [ ] Use EAS Submit to upload builds.
- [ ] Complete store review and release.

# Accessibility review

Target: WCAG 2.2 Level AA. This is a source review with calculated color contrast, not a completed conformance audit.

## Improvements made

- Native buttons retain keyboard activation and have a 44px minimum height.
- A skip link lets keyboard users move directly to the game.
- After a screen change, focus moves to its main prompt. The initial page does not steal focus.
- Player-name instructions and validation errors are associated with the labeled input. Invalid input is marked and focused; editing clears the error.
- Decorative role icons and button arrows are hidden from assistive technology.
- Dead-player text stays readable; the explicit word “Dead” conveys state without relying on color.
- Input and secondary-button borders have stronger contrast. Placeholder and focus colors are explicit.
- Headers, tags, panel titles, and footers wrap; long names can wrap; ballot targets use one column on small screens.
- Game screens use headings rather than an automatically announced live region containing secret identities. Screen-reader users should use headphones during private turns.

## Verified

- JavaScript syntax check.
- Calculated WCAG contrast ratios for body text, muted/dead text, red labels, primary buttons and hover, private instructions, control borders, placeholders, keyboard focus, and selected text.
- Source inspection of labels, native controls, focus transitions, headings, and decorative content.

## Still required before claiming conformance

- Complete a game using only keyboard input, including invalid setup, all night abilities, ballots, canceling End game, and replay.
- Test with NVDA and a browser, and VoiceOver/Safari where available. Confirm every screen change is understandable, secret content is accessible only on the intended turn, and errors are announced without confusing repetition.
- Check actual rendered pages at a 320 CSS-pixel viewport and 400% zoom, with increased text spacing and long player names. Confirm no horizontal scrolling or clipped controls.
- Run an automated browser accessibility scan on setup and every game phase; resolve findings and review anything automation cannot determine.
- Check operating-system high-contrast/forced-color modes.

The current prototype relies on in-person discussion and one shared device. A source audit does not establish the accessibility of that social experience or compliance with jurisdiction-specific laws.

Reference: [W3C WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/).

## Decisions and notes

- Planned frontend: Expo with React Native and TypeScript, targeting web and mobile.
- Planned backend: Node.js on Render, deployed with Docker.
- Planned database and authentication: Supabase PostgreSQL and Supabase Auth with Google sign-in.
- Source history: Git, with a remote repository on GitHub.
- Web hosting choice: pending (Render or Expo EAS Hosting).
- Current prototype: shared-device browser game; game state lives in browser memory.
- Existing resources: [README](README.md), [Docker deployment guide](DOCKER.md),
  and [accessibility notes](ACCESSIBILITY.md).

## 11. Add player progression

- [ ] Show match history.
- [ ] Track player statistics.
- [ ] Add achievements.
- [ ] Let players add friends.
