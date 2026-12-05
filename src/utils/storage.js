// Lightweight localStorage persistence for progress & custom user photos
const KEYS = {
  VISITED_SECTIONS: 'khadeeja_universe_visited_v1',
  OPENED_REASONS: 'khadeeja_universe_reasons_v1',
  REVEALED_WISHES: 'khadeeja_universe_wishes_v1',
  OPENED_FILES: 'khadeeja_universe_files_v1',
  GIFT_OPENED: 'khadeeja_universe_gift_v1',
  CUSTOM_PHOTOS: 'khadeeja_universe_custom_photos_v1',
};

function safeGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const storage = {
  getVisitedSections: () => safeGet(KEYS.VISITED_SECTIONS, []),
  setVisitedSections: (arr) => safeSet(KEYS.VISITED_SECTIONS, arr),

  getOpenedReasons: () => safeGet(KEYS.OPENED_REASONS, []),
  setOpenedReasons: (arr) => safeSet(KEYS.OPENED_REASONS, arr),

  getRevealedWishes: () => safeGet(KEYS.REVEALED_WISHES, []),
  setRevealedWishes: (arr) => safeSet(KEYS.REVEALED_WISHES, arr),

  getOpenedFiles: () => safeGet(KEYS.OPENED_FILES, []),
  setOpenedFiles: (arr) => safeSet(KEYS.OPENED_FILES, arr),

  getGiftOpened: () => safeGet(KEYS.GIFT_OPENED, false),
  setGiftOpened: (val) => safeSet(KEYS.GIFT_OPENED, Boolean(val)),

  getCustomPhotos: () => safeGet(KEYS.CUSTOM_PHOTOS, {}),
  setCustomPhotos: (obj) => safeSet(KEYS.CUSTOM_PHOTOS, obj),
};
