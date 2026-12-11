import { useEffect, useState } from 'react';

/** 65000 → "1:05", 3725000 → "1:02:05". Negative values are shown as 0. */
export const formatDuration = (ms: number): string => {
  const totalSeconds = Math.floor(Math.max(0, ms) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const hoursAndMinutes = hours ? `${hours}:${String(minutes).padStart(2, '0')}` : String(minutes);
  return `${hoursAndMinutes}:${String(seconds).padStart(2, '0')}`;
};

/**
 * Current time that re-renders the component every `intervalMs`.
 * Use it only inside small components (timer, clock) so the whole screen doesn't re-render.
 */
export const useNow = (intervalMs = 500): number => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
};

/** Keeps the screen on while `active` is true (re-requests after the tab becomes visible again). */
export const useWakeLock = (active: boolean): void => {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const request = async () => {
      try {
        lock = await navigator.wakeLock.request('screen');
      } catch {
        lock = null; // e.g. battery saver; the app still works
      }
      if (cancelled && lock) void lock.release();
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') void request();
    };
    void request();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      if (lock) void lock.release();
    };
  }, [active]);
};

/** Timestamp → "19:05" (hours and minutes, in the phone's time zone). */
export const formatTimeOfDay = (ms: number): string => new Date(ms).toTimeString().slice(0, 5);

/**
 * "19:05" from a time field → the timestamp of 19:05 closest to `now`,
 * so 23:50 typed at 00:10 means yesterday. Returns null for an empty or invalid value.
 */
export const parseTimeOfDay = (value: string, now: number): number | null => {
  const match = /^(\d{1,2}):(\d{2})/.exec(value);
  if (!match) return null;
  const date = new Date(now);
  date.setHours(Number(match[1]), Number(match[2]), 0, 0);
  const HALF_DAY_MS = 12 * 3_600_000;
  const DAY_MS = 24 * 3_600_000;
  let at = date.getTime();
  if (at - now > HALF_DAY_MS) at -= DAY_MS;
  else if (now - at > HALF_DAY_MS) at += DAY_MS;
  return at;
};
