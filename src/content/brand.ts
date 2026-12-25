/**
 * Real product logos that replace our icons wherever that integration is shown (diagram, stages, home
 * integrations, use case "What it connects to", workflows steps).
 * A logo is used only when its file exists in public/, checked at build time, so the icon stays as a fallback.
 * Chat apps (key 'teams'): one icon that slides through the chat apps employees can request from (ChatApps.astro):
 * Microsoft Teams, Slack, Stackfield and WhatsApp, each used once its SVG is in public/images/logos/.
 */
import { existsSync, readdirSync } from 'node:fs';
import { PHOTO_SET } from './flags';
import { join } from 'node:path';

const files: Record<string, string> = {
  teams: '/images/logos/microsoft-teams.svg',
};

export function brandLogo(key: string | undefined): string | undefined {
  const f = key ? files[key] : undefined;
  return f && existsSync(join(process.cwd(), 'public', f)) ? f : undefined;
}

const chatFiles = [
  '/images/logos/microsoft-teams.svg',
  '/images/logos/slack.svg',
  '/images/logos/stackfield.png',
  '/images/logos/whatsapp.svg',
];
/** The integration key that stands for chat apps: shown as the sliding ChatApps icon, not a single logo. */
export const CHAT_KEY = 'teams';
/** Chat app logos that exist in public/, in slide order. */
export function chatLogos(): string[] {
  return chatFiles.filter((f) => existsSync(join(process.cwd(), 'public', f)));
}

/** Integrations partner key -> its name in the photo set (see setPhoto). */
const partnerSetNames: Record<string, string> = {
  service: 'field-service', partner: 'service-provider', logistics: 'courier', supplier: 'supplier', repair: 'repair', filling: 'own-it-team',
};

/** Partner photos for the Integrations page: public/images/partners/<key>.jpg, used once the file exists. */
export function partnerPhoto(key: string): string | undefined {
  return photoIf(`/images/partners/${key}.jpg`, `integrations-partners-${partnerSetNames[key] ?? key}`);
}

/**
 * Partner key -> object-position for photos whose person stands near the edge: from 960px the slot is portrait and
 * would cut them off. Others stay centred. Check these when a photo is replaced.
 */
export const partnerPhotoFocus: Record<string, string> = { partner: '100% 50%', logistics: '10% 50%', repair: '10% 50%' };

const SET_EXT = /\.(jpe?g|png|webp)$/i;
/**
 * The photo set being tried out (flags.ts, PHOTO_SET): public path of public/images/<set>/<name>.<jpg|jpeg|png|webp>,
 * matched without case, or undefined when the set is off, the folder is missing or it has no such file.
 * Read on every call, so in dev a pasted file shows on the next reload.
 */
export function setPhoto(name: string): string | undefined {
  if (!PHOTO_SET || !name) return undefined;
  const dir = join(process.cwd(), 'public', 'images', PHOTO_SET);
  if (!existsSync(dir)) return undefined;
  const hit = readdirSync(dir).find((f) => SET_EXT.test(f) && f.replace(SET_EXT, '').toLowerCase() === name.toLowerCase());
  return hit ? `/images/${PHOTO_SET}/${hit}` : undefined;
}

/**
 * Any photo slot: the photo-set file named `set` when there is one (setPhoto), else the public path (e.g.
 * /images/locker/screen.jpg) when that file exists, else undefined (placeholder).
 */
export function photoIf(path: string, set?: string): string | undefined {
  return (set && setPhoto(set)) || (existsSync(join(process.cwd(), 'public', path)) ? path : undefined);
}
