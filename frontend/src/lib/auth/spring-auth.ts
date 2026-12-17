export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string | null;
  provider: "LOCAL" | "GOOGLE" | "GITHUB";
  role: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export const AUTH_API_URL =
  process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:8080";

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || `Authentication failed (${res.status})`);
  }
  return data as T;
}

export async function loginWithEmail(
  email: string,
  password: string
): Promise<AuthResponse> {
  const res = await fetch(`${AUTH_API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function registerWithEmail(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const res = await fetch(`${AUTH_API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function fetchCurrentUser(token: string): Promise<AuthUser> {
  const res = await fetch(`${AUTH_API_URL}/api/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return parseJsonOrThrow<AuthUser>(res);
}

export function getOAuthAuthorizationUrl(provider: "google" | "github"): string {
  return `${AUTH_API_URL}/oauth2/authorization/${provider}`;
}
