/**
 * Refreshes api/src/lib/disposable-domains.txt from the open-source (CC0) list at
 * github.com/disposable-email-domains/disposable-email-domains.
 * Runs before every build on GitHub (npm "prebuild"), so each deploy has the latest list. Local builds skip it;
 * `npm run update:disposable` refreshes the committed copy. If the download fails or looks wrong, that copy stays in use.
 */
import { writeFile } from 'node:fs/promises';

const deployOnly = process.argv.includes('--deploy-only');
if (deployOnly && !process.env.CI) process.exit(0);
// A deploy never fails because of this list.
if (deployOnly) process.on('uncaughtException', (err) => { console.warn(`Keeping the committed list: ${err.message}`); process.exit(0); });

const SOURCE = 'https://raw.githubusercontent.com/disposable-email-domains/disposable-email-domains/main/disposable_email_blocklist.conf';
const TARGET = new URL('../api/src/lib/disposable-domains.txt', import.meta.url);
/** Ordinary providers: if one of these is ever listed, the list is not safe to use. */
const NEVER = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'icloud.com', 'gmx.de', 'gmx.at', 'web.de', 't-online.de'];

const res = await fetch(SOURCE, { signal: AbortSignal.timeout(20_000) });
if (!res.ok) throw new Error(`Download failed: ${res.status}`);
const domains = (await res.text()).split(/\r?\n/).map((l) => l.trim().toLowerCase()).filter((l) => l && !l.startsWith('#'));
const set = new Set(domains);
if (set.size < 5000 || !set.has('mailinator.com')) throw new Error(`List looks incomplete (${set.size} domains)`);
if (domains.some((d) => !/^[a-z0-9.-]+\.[a-z0-9-]+$/.test(d))) throw new Error('List has lines that are not domains');
const bad = NEVER.filter((d) => set.has(d));
if (bad.length) throw new Error(`List contains ordinary providers: ${bad.join(', ')}`);
await writeFile(TARGET, [...set].join('\n') + '\n');
console.log(`Saved ${set.size} disposable email domains.`);
