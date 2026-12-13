const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export type ItemSummary = {
  item_id: string;
  filename: string;
  status?: string;
  message?: string;
};

export type ChatMessage = {
  id?: string | number;
  role: "user" | "assistant" | "ai";
  content: string;
};

async function parseError(res: Response, fallback: string): Promise<never> {
  const err = await res.json().catch(() => null);
  throw new Error(err?.detail || err?.message || fallback);
}

export async function fetchItems(): Promise<ItemSummary[]> {
  const res = await fetch(`${BASE_URL}/v1/items/`, { cache: "no-store" });
  if (!res.ok) await parseError(res, "Failed to fetch items");
  const data = await res.json();
  return Array.isArray(data) ? data : data.items ?? [];
}

export async function uploadItem(file: File): Promise<ItemSummary> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/v1/items/`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) await parseError(res, "Failed to upload item");
  return res.json();
}

export async function deleteItem(itemId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/v1/items/${itemId}`, {
    method: "DELETE",
  });
  if (!res.ok) await parseError(res, "Failed to delete item");
}
export type ItemAssetKind = "output" | "mask" | "original";

export function getItemDownloadUrl(
  itemId: string,
  kind: ItemAssetKind = "output"
): string {
  return `${BASE_URL}/v1/items/${itemId}/download?kind=${kind}`;
}

export async function fetchChat(itemId: string): Promise<ChatMessage[]> {
  const res = await fetch(`${BASE_URL}/v1/chat/${itemId}`, {
    cache: "no-store",
  });
  if (!res.ok) await parseError(res, "Failed to fetch chat history");
  const data = await res.json();
  return Array.isArray(data) ? data : data.messages ?? [];
}

export async function sendChatMessage(
  itemId: string,
  question: string
): Promise<{ status?: string; answer: string }> {
  const res = await fetch(`${BASE_URL}/v1/chat/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item_id: itemId, question }),
  });
  if (!res.ok) await parseError(res, "Failed to send message");
  return res.json();
}