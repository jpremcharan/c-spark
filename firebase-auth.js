import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  createUserWithEmailAndPassword,
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';

const app = initializeApp(window.CSPARK_FIREBASE_CONFIG);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const $ = selector => document.querySelector(selector);
const status = $('#auth-status');
let mode = 'signin';

function showStatus(message, isError = false) {
  status.textContent = message;
  status.style.color = isError ? 'var(--violet)' : 'var(--mint)';
}

function readableError(error) {
  const messages = {
    'auth/invalid-email': 'Check the email address and try again.',
    'auth/missing-password': 'Enter your password to continue.',
    'auth/weak-password': 'Choose a password with at least 6 characters.',
    'auth/email-already-in-use': 'This email already has an account. Sign in instead.',
    'auth/invalid-credential': 'That email or password did not match. Try again.',
    'auth/user-not-found': 'No account was found for that email. Create one first.',
    'auth/wrong-password': 'That password did not match. Try again.',
    'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
    'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
    'auth/unauthorized-domain': 'This website address is not allowed yet. Add its domain in Firebase Authentication settings.',
    'auth/network-request-failed': 'No connection to Firebase. Check your internet and try again.'
  };
  return messages[error.code] || 'Sign-in could not finish. Check the Firebase setup and try again.';
}

function setAccountMode(nextMode) {
  mode = nextMode;
  const creating = mode === 'create';
  $('#auth-heading').textContent = creating ? 'Create your C-Spark account.' : 'Sign in to C-Spark.';
  $('#email-continue').innerHTML = creating ? 'Create account <span>→</span>' : 'Sign in with email <span>→</span>';
  $('#email-mode-toggle').textContent = creating ? 'Already have an account? Sign in' : 'New here? Create an account';
  $('#name-label').hidden = !creating;
  $('#name-input').hidden = !creating;
  $('#name-input').required = creating;
  $('#password-input').autocomplete = creating ? 'new-password' : 'current-password';
  $('#reset-password').hidden = creating;
  showStatus(creating ? 'Create an account with your email and a password.' : 'Choose Google or sign in with your email.');
}

$('#google-signin').addEventListener('click', async () => {
  showStatus('Opening Google sign-in…');
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    if (error.code === 'auth/popup-blocked') {
      try { await signInWithRedirect(auth, googleProvider); return; }
      catch (redirectError) { error = redirectError; }
    }
    showStatus(readableError(error), true);
  }
});

getRedirectResult(auth).catch(error => showStatus(readableError(error), true));

$('#email-auth-form').addEventListener('submit', async event => {
  event.preventDefault();
  const email = $('#email-input').value.trim();
  const password = $('#password-input').value;
  showStatus(mode === 'create' ? 'Creating your account…' : 'Signing in…');
  try {
    if (mode === 'create') {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const displayName = $('#name-input').value.trim();
      if (displayName) await updateProfile(credential.user, { displayName });
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
  } catch (error) {
    showStatus(readableError(error), true);
  }
});

$('#email-mode-toggle').addEventListener('click', () => setAccountMode(mode === 'signin' ? 'create' : 'signin'));

$('#reset-password').addEventListener('click', async () => {
  const email = $('#email-input').value.trim();
  if (!email) { showStatus('Enter your email address first, then choose Forgot password.', true); $('#email-input').focus(); return; }
  try {
    await sendPasswordResetEmail(auth, email);
    showStatus('If an account uses that email, Firebase has sent a password reset message.');
  } catch (error) {
    showStatus(readableError(error), true);
  }
});

$('#auth-signout').addEventListener('click', async () => {
  try { await signOut(auth); showStatus('You are signed out.'); }
  catch (error) { showStatus(readableError(error), true); }
});

onAuthStateChanged(auth, user => {
  const signedIn = Boolean(user);
  $('#auth-form-panel').hidden = signedIn;
  $('#auth-signed-in').hidden = !signedIn;
  if (signedIn) {
    const label = user.displayName || user.email || 'C-Spark learner';
    const initial = label.trim().charAt(0).toUpperCase() || 'C';
    $('#auth-heading').textContent = 'You’re signed in.';
    $('#auth-description').textContent = 'Your account is connected. Course progress is still saved in this browser.';
    $('#auth-welcome').textContent = `Signed in as ${label}`;
    $('#auth-status').textContent = 'Your sign-in is managed securely by Firebase.';
    $('#profile-name').textContent = user.displayName || (user.email || 'learner').split('@')[0];
    $('#profile-status').textContent = 'Signed in';
    $('#profile-avatar').textContent = initial;
    $('#top-signin').textContent = initial;
    $('#top-signin').setAttribute('aria-label', `Signed in as ${label}`);
  } else {
    setAccountMode('signin');
    $('#profile-name').textContent = 'Guest learner';
    $('#profile-status').textContent = 'Sign in to your profile';
    $('#profile-avatar').textContent = '?';
    $('#top-signin').textContent = '?';
    $('#top-signin').setAttribute('aria-label', 'Sign in');
  }
});

$('#signin-modal').addEventListener('close', () => {
  if (!auth.currentUser) setAccountMode('signin');
});
