// One-time local setup. Reads a Google Desktop OAuth client JSON outside this repo,
// receives the loopback callback, and pipes the resulting config into Secret Manager.
import { readFile, readdir, stat } from 'node:fs/promises';
import { createHash, randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { OAuth2Client } from 'google-auth-library';

const sender = 'adminatlandd2023@gmail.com';
const clientPath = process.argv[2];
if (!clientPath) throw new Error('Usage: node functions/tools/authorize-gmail.mjs <downloaded Desktop OAuth JSON path>');
const clientFile = JSON.parse(await readFile(clientPath, 'utf8'));
const client = clientFile.installed;
if (!client?.client_id || !client?.client_secret) throw new Error('Choose a Desktop OAuth client JSON file from the Vidyunnati Google Cloud project.');

const verifier = randomBytes(32).toString('base64url');
const challenge = createHash('sha256').update(verifier).digest('base64url');
const state = randomBytes(24).toString('hex');
let resolveCode;
let rejectCode;
const codePromise = new Promise((resolve, reject) => { resolveCode = resolve; rejectCode = reject; });
const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1');
  if (url.pathname !== '/oauth2callback' || url.searchParams.get('state') !== state) {
    response.writeHead(400).end('Invalid OAuth callback.'); return;
  }
  const code = url.searchParams.get('code');
  if (!code) {
    response.writeHead(400).end('Gmail access was not granted.');
    rejectCode(new Error(url.searchParams.get('error') || 'Gmail access was not granted.'));
    return;
  }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end('<h1>Gmail authorization received</h1><p>You may close this tab.</p>');
  resolveCode(code);
});
server.listen(0, '127.0.0.1');
await new Promise(resolve => server.once('listening', resolve));
const port = server.address().port;
const redirectUri = `http://127.0.0.1:${port}/oauth2callback`;
const oauth = new OAuth2Client(client.client_id, client.client_secret, redirectUri);
const url = oauth.generateAuthUrl({ access_type: 'offline', prompt: 'consent', state,
  scope: ['openid', 'email', 'https://www.googleapis.com/auth/gmail.send'],
  login_hint: sender, code_challenge: challenge, code_challenge_method: 'S256' });
console.log('Open this Google consent URL in your own browser and approve send-only Gmail access:');
console.log(url);
const timeout = setTimeout(() => rejectCode(new Error('Authorization timed out after 10 minutes.')), 600000);
try {
  const code = await codePromise;
  const { tokens } = await oauth.getToken({ code, codeVerifier: verifier, redirect_uri: redirectUri });
  if (!tokens.refresh_token) throw new Error('Google did not return a refresh token. Revoke the old grant and run this setup again.');
  oauth.setCredentials(tokens);
  const profile = await oauth.request({ url: 'https://openidconnect.googleapis.com/v1/userinfo' });
  if (profile.data?.email?.toLowerCase() !== sender) throw new Error('The authorized Google account does not match the configured sender.');
  const cli = await findFirebaseCli();
  await saveSecret(cli, JSON.stringify({ sender, clientId: client.client_id, clientSecret: client.client_secret, refreshToken: tokens.refresh_token }));
  console.log('Gmail OAuth configuration saved in Firebase Secret Manager. No token was written to the repository.');
} finally {
  clearTimeout(timeout);
  server.close();
}

async function findFirebaseCli() {
  if (process.env.FIREBASE_CLI) return process.env.FIREBASE_CLI;
  const cache = path.join(process.env.LOCALAPPDATA || path.join(homedir(), 'AppData', 'Local'), 'npm-cache', '_npx');
  const candidates = [];
  for (const entry of await readdir(cache)) {
    const candidate = path.join(cache, entry, 'node_modules', '.bin', process.platform === 'win32' ? 'firebase.cmd' : 'firebase');
    try { candidates.push({ candidate, date: (await stat(candidate)).mtimeMs }); } catch { /* Different npx package. */ }
  }
  candidates.sort((a, b) => b.date - a.date);
  if (!candidates.length) throw new Error('Firebase CLI not found. Install firebase-tools or set FIREBASE_CLI.');
  return candidates[0].candidate;
}

function saveSecret(cli, data) {
  return new Promise((resolve, reject) => {
    const child = spawn(cli, ['functions:secrets:set', 'GMAIL_OAUTH_CONFIG', '--project', 'vidyunnati', '--format', 'json', '--data-file', '-'],
      { shell: process.platform === 'win32', stdio: ['pipe', 'inherit', 'inherit'] });
    child.on('error', reject);
    child.on('exit', code => code === 0 ? resolve() : reject(new Error('Secret Manager update failed.')));
    child.stdin.end(data);
  });
}
