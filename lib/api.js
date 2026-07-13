// Small client helper so every page fetches the same way.
// All these hit our own proxy API routes which currently return dummy data.
export async function fetchJson(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
}

// Simulates network latency so loaders are visible during development.
export function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
