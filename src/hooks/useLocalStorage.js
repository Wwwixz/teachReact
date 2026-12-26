import { useEffect, useState } from "react";

export default function useLocalStorage(
  key,
  fallback,
  sanitize = (value) => value,
) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? fallback : sanitize(JSON.parse(saved));
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Storage can be unavailable; the session remains usable. */
    }
  }, [key, value]);
  return [value, setValue];
}
