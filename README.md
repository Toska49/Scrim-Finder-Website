# ScrimFinder site

Files: index.html (whole site), logo.jpg, banner.webm, banner-social.jpg, data/state.json (teams/players snapshot).

Upload everything in this folder to a GitHub repo (Add file > Upload files).

Note: the team registration, Scrim Finder, chat, support and admin saving
features run on Claude's runtime. On your own hosting they need a backend
(Firebase or Supabase) before they work. The static pages (teams, players,
rankings, bio) display from data/state.json. Team logos are stored on Claude
(/_blob/...) and must be re-uploaded as normal files when migrating.
