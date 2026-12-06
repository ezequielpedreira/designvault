"use client";
import { useSyncExternalStore } from "react";

/**
 * Favoritos da V1: ficam só neste navegador (localStorage). A V4 troca esta
 * implementação pela do Supabase mantendo a mesma interface.
 */
const KEY = "dv-favorites";
const listeners = new Set<() => void>();
let cache: string[] | null = null;
const EMPTY: string[] = [];

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useFavorites() {
  const favs = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = (slug: string) =>
    write(
      favs.includes(slug) ? favs.filter((s) => s !== slug) : [...favs, slug],
    );
  return { favs, toggle, isFav: (slug: string) => favs.includes(slug) };
}
