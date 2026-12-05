(function () {
  const config = window.CSPARK_FIREBASE_CONFIG || {};
  const status = document.querySelector('#auth-status');
  const googleButton = document.querySelector('#google-signin');
  const emailForm = document.querySelector('#email-auth-form');
  const configured = ['apiKey', 'authDomain', 'projectId', 'appId'].every(key =>
    typeof config[key] === 'string' && config[key].trim() && !/YOUR_|PASTE_|PLACEHOLDER/i.test(config[key])
  );

  function explainSetup() {
    if (location.protocol === 'file:') {
      status.textContent = 'Real sign-in needs the local web address. Start C-Spark with node server.js, then open http://localhost:4173.';
    } else if (!configured) {
      status.textContent = 'Google account picker needs Firebase setup first. Your browser may suggest saved emails when you focus the email field; websites cannot read device emails directly. See AUTH_SETUP.md.';
    } else {
      status.textContent = 'Firebase could not load. Check your internet connection and try again.';
    }
  }

  if (location.protocol === 'file:' || !configured) {
    explainSetup();
    googleButton.addEventListener('click', explainSetup);
    emailForm.addEventListener('submit', event => { event.preventDefault(); explainSetup(); });
    document.querySelector('#email-mode-toggle').addEventListener('click', explainSetup);
    document.querySelector('#reset-password').addEventListener('click', explainSetup);
    return;
  }

  import('./firebase-auth.js').catch(error => {
    console.error('C-Spark authentication could not start:', error);
    explainSetup();
  });
})();
