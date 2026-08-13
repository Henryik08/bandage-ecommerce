/*
 Small, typed wrapper around localStorage so slices don't repeat
 try/catch and JSON parsing logic everywhere.
 */
export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    // Storage may be unavailable (private mode) or the stored value may
    // be corrupted/invalid JSON. Don't throw — fall back to the default
    // so the app keeps working — but log it so it's visible in devtools
    // instead of failing invisibly.
    console.warn("Failed to read from localStorage:", key, error);
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage may be unavailable (private mode, quota exceeded, etc.)
    // Don't throw — persistence failing shouldn't crash the app — but
    // log it so it's visible in devtools rather than failing invisibly.
    console.warn("Failed to persist to localStorage:", key, error);
  }
}