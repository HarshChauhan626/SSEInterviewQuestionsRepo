// Sets the one username and password that login.html accepts:
//   node scripts/set-login.mjs <username>      then type the password and press Enter
// Only a salted hash is written. This is a front door, not security: the site is static and public,
// so never protect anything private with it, and use a password that you use nowhere else.
import fs from 'node:fs';
import path from 'node:path';
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const name = process.argv[2];
if (!name) { console.error('Usage: node scripts/set-login.mjs <username>'); process.exit(1); }
const rl = createInterface({ input: process.stdin, output: process.stderr });
const password = await rl.question('Password: '); rl.close();
if (!password) { console.error('The password is empty.'); process.exit(1); }
const salt = randomBytes(16), rounds = 600000;
const hash = pbkdf2Sync(name.trim().toLowerCase() + '\n' + password, salt, rounds, 32, 'sha256').toString('hex');
fs.writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets/login.js'), `// Written by scripts/set-login.mjs\nwindow.LOGIN = ${JSON.stringify({ salt: salt.toString('hex'), rounds, hash })};\n`);
console.log('Saved to assets/login.js');
