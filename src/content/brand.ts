/**
 * Real product logos that replace our line icons wherever that integration is shown (diagram, stages, home
 * integrations, use case "What it connects to", workflows steps).
 * A logo is used only when its file exists in public/, checked at build time, so the line icon stays as a fallback.
 * Microsoft Teams: drop the official SVG at public/images/logos/microsoft-teams.svg.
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

/** Partner photos for the Integrations page: public/images/partners/<key>.jpg, used once the file exists. */
export function partnerPhoto(key: string): string | undefined {
  const f = `/images/partners/${key}.jpg`;
  return existsSync(join(process.cwd(), 'public', f)) ? f : undefined;
}

/** Any photo slot: the public path (e.g. /images/locker/screen.jpg) when that file exists, else undefined (placeholder). */
export function photoIf(path: string): string | undefined {
  return existsSync(join(process.cwd(), 'public', path)) ? path : undefined;
}
