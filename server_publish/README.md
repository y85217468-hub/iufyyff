# RRT Netlify Server (publish-ready)

This folder is ready to be pushed to GitHub and deployed on Netlify. It includes a static UI (`index.html`) and Netlify Functions under `netlify/functions` for `register`, `login`, and `health`.

Deployment steps (summary):

1. Push this folder to a GitHub repository (root should be this folder).

2. On Netlify -> New site -> Import from GitHub -> select this repository.

3. In Netlify site settings -> Build & deploy -> Environment variables, set:
   - `GITHUB_TOKEN` = a GitHub personal access token with `repo` scope (read/write)
   - `GITHUB_REPO` = `owner/repo` (e.g., `yourname/rrt`)
   - (optional) `USERS_PATH` = path to `users.json` inside repo (defaults to `users.json`)

4. Deploy. After a successful deploy, the UI will be at `https://<your-site>.netlify.app/` and functions at `/.netlify/functions/register`, `/.netlify/functions/login`, `/.netlify/functions/health`.

Security note: keep `GITHUB_TOKEN` secret in Netlify environment variables.
