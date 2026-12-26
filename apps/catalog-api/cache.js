const { createClient } = require('redis');

let client = null;

async function connectCache() {
  if (!process.env.REDIS_URL) return null;
  client = createClient({ url: process.env.REDIS_URL });
  client.on('error', (e) => console.error('redis error:', e.message));
  await client.connect();
  return client;
}

function getCache() {
  return client;
}

module.exports = { connectCache, getCache };
