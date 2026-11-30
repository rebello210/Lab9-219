/*
  COSC 219 — Lab 9 · app.js
  Async helper functions for loading trails. No DOM code here.
*/

import { fetchTrail, delay } from "./api.js";


// 1 — Wait for one trail and return its name
export async function getTrailName(id) {
  const trail = await fetchTrail(id);
  return trail.name;
}


// 2 — Fetch all trails at the same time using map + Promise.all
export async function getTrailNames(ids) {
  const trails = await Promise.all(ids.map((id) => fetchTrail(id)));
  return trails.map((trail) => trail.name);
}


// 3 — Fetch one trail, or return null if the id fails
export async function getTrailSafe(id) {
  try {
    return await fetchTrail(id);
  } catch {
    return null;
  }
}


// 4 — Fetch many trails and keep the ones that worked even if some fail
export async function loadSome(ids) {
  const results = await Promise.allSettled(ids.map((id) => fetchTrail(id)));
  const loaded = [];
  let failed = 0;

  for (const result of results) {
    if (result.status === "fulfilled") {
      loaded.push(result.value.name);
    } else {
      failed += 1;
    }
  }

  return { loaded, failed };
}


// 5 — Stop waiting if a promise takes longer than ms
export async function withTimeout(promise, ms) {
  const timer = delay(ms).then(() => {
    throw new Error("Timed out");
  });
  return Promise.race([promise, timer]);
}


// 6 — Decide which of the four UI states should show right now
export function uiState({ loading, error, items } = {}) {
  if (loading) return "loading";
  if (error) return "error";
  if (!items || items.length === 0) return "empty";
  return "loaded";
}
