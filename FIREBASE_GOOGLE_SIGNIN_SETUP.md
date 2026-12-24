# Vidyunnati: Google Account sign-in setup

This project uses the Firebase JavaScript modular SDK directly. Angular components depend on `AuthService`; Firebase-specific code is isolated in `src/app/core/firebase/`.

## What is implemented

- Google Account sign-in using Firebase Authentication.
- Firebase local persistence with a seven-day application session. Notifications can open a new tab without requiring an immediate sign-in. Explicit logout ends the session sooner.
- Auth-state restoration before protected routes are evaluated.
- User profile mapping from the Firebase identity (display name, email and Firebase UID).
- Default role is `Learner`.
- `Admin` and `Advisor` roles are read from Firebase Authentication custom claims. They are not selected by the browser or inferred from an email address.
- The old hardcoded demo users and passwords have been removed from the application source.
- The existing application-facing `AuthService` API is retained so course, dashboard and layout components do not depend directly on Firebase.

## 1. Confirm the existing Firebase project and enable Google

1. Open https://console.firebase.google.com/ and select the existing project with project ID `vidyunnati`.
2. Under Project settings → General → Your apps, confirm the Web App whose app ID matches the configuration in `firebase.config.ts`. A separate Firebase Hosting deployment is not required; GitHub Pages continues hosting the Angular app.
3. Open Build → Authentication → Get started.
4. In Sign-in method / Sign-in providers, enable **Google** and choose a support email.

Google sign-in automatically creates a Firebase Authentication account the first time a Google identity signs in. Decide whether Vidyunnati should be open to all Google accounts or invite-only before announcing the login publicly. The current implementation is open to Google accounts by default; an invite-only policy requires a trusted server-side admission check. Decide whether this is appropriate before sharing the public login URL.

## 2. Authorise Vidyunnati domains

In Firebase Console → Authentication → Settings → Authorized domains, add:

- `vidyunnati.in`
- `www.vidyunnati.in` (add this too if the hostname can host the login page rather than redirecting to the apex domain)
- `localhost` only if you intentionally test this production Firebase project from a local development server. Prefer a separate staging Firebase project for development; do not leave unnecessary development origins authorised in production.

Keep the Firebase-provided `authDomain` from the Web App config, normally `<project-id>.firebaseapp.com`. Do not replace it with `vidyunnati.in`: this app is hosted on GitHub Pages, not Firebase Hosting. The integration uses popup sign-in to avoid the redirect-domain/third-party-storage complications of a redirect flow on a non-Firebase host.

## 3. Web App configuration

The supplied Firebase Web App configuration for project `vidyunnati` has now been entered in:

`src/app/core/firebase/firebase.config.ts`

The configuration includes the project API key, Auth domain, project ID, storage bucket, sender ID, app ID and optional Analytics measurement ID. The Analytics SDK is not initialised by this authentication integration; including `measurementId` in the config alone does not add Analytics event collection. Use the exact values shown in Firebase Console if you ever recreate or replace this Web App configuration. Some projects may show a different storage bucket hostname.

Firebase Web API keys are public project identifiers, not server secrets. Apply appropriate API restrictions and use Firebase Authentication, Security Rules and App Check to protect backend resources. **Never place a service-account JSON file, private key or Firebase Admin SDK credential in `src/`, `public/` or any browser bundle.**

## 4. Install and verify locally

The lockfile includes Firebase 13.5.1. Run the following from the Angular project root.

```powershell
npm ci
npm start
```

Then open `http://localhost:4200`, navigate to Login and test Google sign-in. Add `localhost` to Authorized domains first. There is no demo login fallback; the Google button remains disabled until a valid Firebase Web App configuration has been added. If the browser blocks the popup, allow pop-ups for the local site and retry.

Before committing, include both `package.json` and the regenerated `package-lock.json`:

```powershell
git add package.json package-lock.json src angular.json tools .gitignore FIREBASE_GOOGLE_SIGNIN_SETUP.md README.md
git commit -m "Add Firebase Google sign-in"
git push origin main
```

The existing GitHub Actions workflow uses `npm ci` when a lockfile exists. Do not deploy until the lockfile has been regenerated and committed.

## 5. Give the initial administrator a trusted role

All Google sign-ins receive the `Learner` role by default. The client never grants itself `Admin` or `Advisor`.

1. Sign in once with the intended administrator Google account so that the account exists in Firebase Authentication.
2. In Firebase Console → Project settings → Service accounts, create or select a service account with the minimum required Firebase Authentication administration permission (`Firebase Authentication Admin`).
3. Download its JSON credential to a secure location outside this repository.
4. In PowerShell, run the following from the repository root:

```powershell
cd tools/firebase-admin
npm install
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\secure\vidyunnati-firebase-admin.json"
npm run set-role -- adminatlandd2023@gmail.com Admin
```

For an advisor account, use:

```powershell
npm run set-role -- advisor@example.com Advisor
```

The script preserves unrelated existing custom claims and changes only the `role` and `admin` claims. After a role change, the user must sign out and sign in again to refresh the ID token. Keep the service-account file outside the repository and never email, upload or commit it.

## 6. Production checklist

- [ ] Firebase Google provider enabled.
- [ ] `vidyunnati.in` present in Authorized domains.
- [x] Supplied Web App config copied into `firebase.config.ts`.
- [ ] `npm install` completed and `package-lock.json` committed.
- [ ] Production build tested with `npm run build`.
- [ ] Google sign-in tested on `https://vidyunnati.in`.
- [ ] Confirmed no hardcoded demo usernames or passwords remain in the application bundle.
- [ ] Initial Admin role assigned with the Admin SDK utility.
- [ ] Confirmed a normal Google account receives only the `Learner` role.
- [ ] Firebase API key restrictions and project budget alerts reviewed.

## Security boundary and current scope

This change integrates identity only. It does not yet add a user profile database, Firestore, messaging, advisor assignment, push notifications or server-side user directory. Course content currently shipped as static assets with GitHub Pages remains publicly retrievable by URL; client-side route guards do not make those files private or implement paid-content protection. The Admin user-list page no longer presents hardcoded demo users. A secure user directory and messaging workflows require trusted backend functions and Firebase Security Rules in a later, separately isolated feature module.
