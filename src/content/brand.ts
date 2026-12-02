/**
 * Real product logos that replace our icons wherever that integration is shown (diagram, stages, home
 * integrations, use case "What it connects to", workflows steps).
 * A logo is used only when its file exists in public/, checked at build time, so the icon stays as a fallback.
 * Chat apps (key 'teams'): one icon that slides through the chat apps employees can request from (ChatApps.astro):
 * Microsoft Teams, Slack, Stackfield and WhatsApp, each used once its SVG is in public/images/logos/.
 */
import { existsSync } from 'node:fs';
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

/** Partner photos for the Integrations page: public/images/partners/<key>.jpg, used once the file exists. */
export function partnerPhoto(key: string): string | undefined {
  const f = `/images/partners/${key}.jpg`;
  return existsSync(join(process.cwd(), 'public', f)) ? f : undefined;
}

/** Any photo slot: the public path (e.g. /images/locker/screen.jpg) when that file exists, else undefined (placeholder). */
export function photoIf(path: string): string | undefined {
  return existsSync(join(process.cwd(), 'public', path)) ? path : undefined;
}
