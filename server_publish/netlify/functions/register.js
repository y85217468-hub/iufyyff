const { getUsers, saveUsers } = require('./_github');

exports.handler = async function(event, context) {
  try {
    if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
    const body = JSON.parse(event.body || '{}');
    const username = (body.username || '').trim();
    const password = body.password || '';
    if (!username || !password) return { statusCode: 400, body: JSON.stringify({ error: 'missing username or password' }) };

    const { users, sha } = await getUsers(process.env);
    if (users[username]) return { statusCode: 409, body: JSON.stringify({ error: 'user exists' }) };
    users[username] = { password };
    await saveUsers(process.env, users, sha);
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
