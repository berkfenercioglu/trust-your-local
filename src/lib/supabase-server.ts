// Server-only Supabase REST & Storage client (never import from client components)
if (typeof window !== "undefined") {
  throw new Error("supabase-server.ts cannot be imported in the browser.");
}

export function getSupabaseUrl(): string | null {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
  return url ? url.replace(/\/+$/, "") : null;
}

export function getSupabaseReadKey(): string | null {
  return (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    null
  );
}

export function getSupabaseWriteKey(): string | null {
  return (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    null
  );
}

export function isSupabaseReadConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseReadKey());
}

export function isSupabaseWriteConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseWriteKey());
}

interface RestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  prefer?: string;
  useWriteKey?: boolean;
}

export async function supabaseRest<T>(
  restPath: string,
  options: RestOptions = {}
): Promise<T> {
  const baseUrl = getSupabaseUrl();
  const key = options.useWriteKey ? getSupabaseWriteKey() : getSupabaseReadKey();

  if (!baseUrl || !key) {
    throw new Error("Supabase yapılandırması eksik.");
  }

  const headers: Record<string, string> = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (options.prefer) {
    headers["Prefer"] = options.prefer;
  }

  const res = await fetch(`${baseUrl}/rest/v1/${restPath}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Supabase REST ${res.status}: ${errText}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  if (!text) return undefined as T;
  return JSON.parse(text) as T;
}

export async function supabaseUploadMedia(
  objectPath: string,
  bytes: Buffer,
  contentType: string
): Promise<string> {
  const baseUrl = getSupabaseUrl();
  const key = getSupabaseWriteKey();

  if (!baseUrl || !key) {
    throw new Error("Supabase Storage yazma anahtarı eksik.");
  }

  const cleanPath = objectPath.replace(/^\/+/, "");
  const res = await fetch(`${baseUrl}/storage/v1/object/media/${cleanPath}`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": contentType || "image/jpeg",
      "x-upsert": "true",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
    body: new Uint8Array(bytes),
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Supabase Storage ${res.status}: ${errText}`);
  }

  return `${baseUrl}/storage/v1/object/public/media/${cleanPath}`;
}
