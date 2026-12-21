export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function api(path: string, opts: RequestInit = {}, token?: string) {
  const h = new Headers(opts.headers);
  if (opts.body) h.set("Content-Type", "application/json");
  if (token) h.set("Authorization", `Bearer ${token}`);
  let r: Response;

try {
  r = await fetch(API + path, {
    ...opts,
    headers: h,
    cache: "no-store",
  });
} catch {
  throw new Error("Unable to connect to the server. Please try again.");
}

const d = await r.json().catch(() => ({
  message: "Invalid server response",
}));
  if (!r.ok) throw new Error(d.message || "Request failed");
  return d;
}

let cache: { token: string; exp: number } | null = null;
export function clearToken() {
  cache = null;
}
// short-lived JWT for the Express API (issued by /api/token from the BetterAuth session)
export async function getToken() {
  if (cache && Date.now() < cache.exp) return cache.token;
  const r = await fetch("/api/token", { cache: "no-store" });
  if (!r.ok) throw new Error("Please sign in");
  const data = await r.json();

if (typeof data.token !== "string" || !data.token) {
  throw new Error("Invalid authentication token");
}

cache = { token: data.token, exp: Date.now() + 30 * 60 * 1000 };
return data.token;
}

// authenticated call: gets the token, then calls the API
export async function call(path: string, opts: RequestInit = {}) {
  return api(path, opts, await getToken());
}

export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image must be under 5MB");
  const base64: string = await new Promise((ok, fail) => {
    const fr = new FileReader();
    fr.onload = () => ok(String(fr.result).split(",")[1]);
    fr.onerror = () => fail(new Error("Could not read the image"));
    fr.readAsDataURL(file);
  });
  const d = await call("/uploads/imgbb", { method: "POST", body: JSON.stringify({ image: base64 }) });
  return d.url as string;
}
