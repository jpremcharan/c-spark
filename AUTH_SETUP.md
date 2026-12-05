# Enable real sign-in

C-Spark now uses Firebase Authentication for Google sign-in and email/password accounts. Firebase handles the credentials; this website does not save passwords. Course progress is still stored in the current browser.

## One-time Firebase setup

1. In a Firebase project, add a **Web app** and copy its Firebase configuration.
2. In **Authentication → Sign-in method**, enable **Google** and **Email/Password**.
3. In **Authentication → Settings → Authorized domains**, add `localhost` if it is not already listed. Add the real website domain when the site is hosted.
4. Paste the web app’s `apiKey`, `authDomain`, `projectId`, and `appId` into `auth-config.js`. These are Firebase web app settings, not your Google password or a private service key. Never put a password or service-account private key in this project.

## Run C-Spark locally

Open a terminal in this folder and run:

```text
node server.js
```

Then open `http://localhost:4173`. Google sign-in cannot run from a `file://` page. The Firebase JavaScript SDK is loaded from Google's CDN, so the browser needs an internet connection.

The setup steps follow Firebase's [web app setup](https://firebase.google.com/docs/web/setup) and [Google sign-in guide](https://firebase.google.com/docs/auth/web/google-signin).
