import { AUTH_API_URL } from "@/lib/auth/spring-auth";
import type { NewsArticle } from "@/lib/newspaper-data";
import type { Expense } from "@/store/quantum-store";

async function apiRequest<T>(
  path: string,
  token: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${AUTH_API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.message || `API request failed (${res.status})`);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}

export function fetchBackendExpenses(token: string): Promise<Expense[]> {
  return apiRequest<Expense[]>("/api/expenses", token);
}

export function createBackendExpense(
  token: string,
  expense: Omit<Expense, "id">
): Promise<Expense> {
  return apiRequest<Expense>("/api/expenses", token, {
    method: "POST",
    body: JSON.stringify(expense),
  });
}

export function deleteBackendExpense(token: string, id: string): Promise<void> {
  return apiRequest<void>(`/api/expenses/${id}`, token, { method: "DELETE" });
}

export function fetchBackendArticles(token: string): Promise<NewsArticle[]> {
  return apiRequest<NewsArticle[]>("/api/articles", token);
}

export function createBackendArticle(
  token: string,
  article: Omit<NewsArticle, "id">
): Promise<NewsArticle> {
  return apiRequest<NewsArticle>("/api/articles", token, {
    method: "POST",
    body: JSON.stringify(article),
  });
}

export function deleteBackendArticle(token: string, id: string): Promise<void> {
  return apiRequest<void>(`/api/articles/${id}`, token, { method: "DELETE" });
}
