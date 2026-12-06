# C-Spark

A beginner-friendly C foundation course built with HTML, CSS, and JavaScript. The embedded real compiler loads its WebAssembly toolchain from Derle on first use.

## Open it

For the local site, run `node server.js` from this folder and open `http://localhost:4173`. This gives Google authentication a local web origin; opening `index.html` directly does not support real sign-in.

## Publish with GitHub Pages

The included GitHub Actions workflow deploys the site whenever a commit is pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. After the first successful deployment, GitHub shows the live site URL in the Pages settings and in the workflow run summary.

GitHub Pages serves only the static learning experience. Google and email sign-in still need a Firebase web app configuration and the published domain added to Firebase Authentication's authorized domains. See [AUTH_SETUP.md](AUTH_SETUP.md).

## Course experience

- 147 short modules, organized as three micro-lessons for each of 49 C topics. The final topics are Structures, Unions, and File Handling.
- Every micro-lesson has concise slides: the main idea, a useful example, a clear explanation of each line, and a short recap. Explanations use simple Telugu-English. A speaker button reads lesson slides and quiz pages at 1.5× speed, preferring an available female English-India voice and grouping narration into longer phrases for smoother reading.
- Every micro-lesson ends with two full C practice examples before its five-question quiz. Learners can copy an example into the real compiler, run it, then answer questions with immediate feedback.
- A course review quiz selects ten questions from course topics.
- An embedded Clang 18 compiler that compiles standard C to WebAssembly and runs programs in the browser, with stdin, compiler diagnostics, and a 10-second run limit. The toolchain downloads on first use (~23 MB); learner code stays in the browser. OS-specific Windows/Linux APIs are not available. See [Derle](https://github.com/senolgulgonul/derle) for compiler attribution and toolchain details.
- Three playable games: Output Orbit, Code Order, and Bug Finder.
- A searchable module directory, progress tracking, and a C-bot with guided topic answers.
- The lesson flow is text and slide based. It has no video player or narration.
- Real Google and email/password sign-in uses Firebase Authentication after setup. User credentials are handled by Firebase; learning progress remains stored in this browser. Follow [AUTH_SETUP.md](AUTH_SETUP.md) to configure the Firebase web app.

The C-bot uses local example answers and does not connect to a generative AI service.
