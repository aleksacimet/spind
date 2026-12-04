/**
 * Site-wide switches for parts that are built but not shown yet.
 *
 * SHOW_VIDEO: the SPIND film overlay (VideoModal) and every link that opens it: the home hero's secondary
 * button ("See how it works") and the Product menu's "See SPIND in action" card. Off for the MVP (Dec 2026);
 * set to true to bring all of them back unchanged.
 */
export const SHOW_VIDEO = false;

/**
 * PHOTO_SET: a second set of photos to try out, in public/images/<PHOTO_SET>/ (now public/images/set-b/).
 * A file there wins over the current photo in the same place, matched by its name without the extension
 * (.jpg, .jpeg, .png or .webp, any case), e.g. locker-steps-open.png. Slots with no file there keep the current photo.
 * The names per section are listed in docs/image-prompts.md. Set to '' to show only the current photos again.
 */
export const PHOTO_SET: string = 'set-b';
