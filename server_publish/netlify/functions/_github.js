const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args));
const btoa = (str) => Buffer.from(str).toString('base64');
const atob = (b64) => Buffer.from(b64, 'base64').toString('utf8');

async function getUsers(env) {
  const token = env.GITHUB_TOKEN;
  const repo = env.GITHUB_REPO; // owner/repo
  const path = env.USERS_PATH || 'users.json';
  if (!token || !repo) throw new Error('Missing GITHUB_TOKEN or GITHUB_REPO env var');
  const url = `https://api.github.com/repos/${repo}/contents/${path}`;
  const res = await fetch(url, { headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json' } });
  if (res.status === 404) return { users: {}, sha: null };
  if (!res.ok) throw new Error(`GitHub GET failed: ${res.status}`);
  const data = await res.json();
  const content = data.content ? JSON.parse(atob(data.content)) : {};
  return { users: content, sha: data.sha };
}

async function saveUsers(env, users, sha) {
  const token = env.GITHUB_TOKEN;
  const repo = env.GITHUB_REPO;
  const path = env.USERS_PATH || 'users.json';
  const url = `https://api.github.com/repos/${repo}/contents/${path}`;
  const body = {
    message: 'Update users.json via Netlify Function',
    content: btoa(JSON.stringify(users, null, 2)),
  };
  if (sha) body.sha = sha;
  const res = await fetch(url, { method: 'PUT', headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json', 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`GitHub PUT failed: ${res.status} ${t}`);
  }
  return await res.json();
}

module.exports = { getUsers, saveUsers };
