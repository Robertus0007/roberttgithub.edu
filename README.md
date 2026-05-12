# ArenaHub

Static rebuild of the original `level-uu.base44.app` site as a GitHub-friendly project.

## What is included

- `index.html` for the app shell
- `styles.css` for the visual design
- `app.js` for page rendering and demo interactions
- `assets/logo.png` copied from the live site for matching branding

## Pages

- Home
- Games
- Sessions
- Leaderboard
- School Chat
- AI Assistant

## Run locally

Because this version is fully static, you can open `index.html` directly in a browser.

If you want to serve it locally:

1. In this folder, run `python3 -m http.server 8000`
2. Open `http://localhost:8000`

## Deploy to GitHub Pages

1. Create a new GitHub repository
2. Push these files to the default branch
3. In GitHub, open `Settings` -> `Pages`
4. Set the source to `Deploy from a branch`
5. Choose your branch and the root folder

## Notes

- The original Base44 app used a live backend. This rebuild uses local mock data so it works as a standalone GitHub project.
- If you want, the next step can be wiring this to a real backend like Supabase, Firebase, or OpenAI.
