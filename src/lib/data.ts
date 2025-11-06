export async function loadJson<T = unknown>(path: string): Promise<T> {
  const mod = await import(/* @vite-ignore */ path);
  return (mod.default ?? mod) as T;
}
