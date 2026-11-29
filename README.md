# ScrimFinder

Static site (index.html) + Firebase (Google sign-in, Firestore).

- Admin emails: `ADMIN_EMAILS` in index.html and `isAdmin()` in firestore.rules (must match).
- Rules: paste firestore.rules into Firebase Console > Firestore > Rules > Publish.
- Hosting: GitHub Pages (Settings > Pages > Deploy from branch `main`, folder `/ (root)`).
- After deploy, add the site domain (e.g. toska49.github.io) in Firebase Console > Authentication > Settings > Authorized domains.
- First run: sign in as an admin, open Admin and press "Import starter data".
