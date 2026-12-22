export function assetUrl(path) {
  return globalThis.__PICS?.[path] ?? path;
}

export function screenImageUrl(screen) {
  return assetUrl(`/images/screens/${screen.id}.webp`);
}
