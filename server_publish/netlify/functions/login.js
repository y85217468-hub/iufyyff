const { getUsers } = require('./_github');

exports.handler = async function(event, context) {
  try {
    if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
    const body = JSON.parse(event.body || '{}');
    const username = (body.username || '').trim();
    const password = body.password || '';
    if (!username || !password) return { statusCode: 400, body: JSON.stringify({ error: 'missing username or password' }) };

    const { users } = await getUsers(process.env);
    const acc = users[username];
    if (!acc) return { statusCode: 401, body: JSON.stringify({ error: 'invalid credentials' }) };
    if (acc.password && acc.password === password) return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    return { statusCode: 401, body: JSON.stringify({ error: 'invalid credentials' }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
