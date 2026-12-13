export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type TopPrediction = { label: string; confidence: number };

export type Scan = {
  scan_id: string;
  filename: string;
  plant: string | null;
  disease: string;
  confidence: number;
  is_healthy: boolean;
  low_confidence: boolean;
  top_predictions: TopPrediction[];
  created_at: string;
};

async function request(path: string, init?: RequestInit): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, init);
  } catch {
    throw new Error(
      "Can’t reach the KhetiLens server. Is the backend running?",
    );
  }
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (typeof body.detail === "string") message = body.detail;
      else if (Array.isArray(body.detail))
        message = body.detail.map((d: { msg: string }) => d.msg).join(", ");
    } catch {}
    throw new Error(message);
  }
  return res;
}

export async function uploadScan(file: File): Promise<Scan> {
  const body = new FormData();
  body.append("file", file);
  const res = await request("/v1/items/", { method: "POST", body });
  return res.json();
}

export async function askAssistant(
  scanId: string,
  question: string,
): Promise<string> {
  const res = await request("/v1/chat/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scan_id: scanId, question }),
  });
  const data = await res.json();
  return data.answer as string;
}

// ---------------------------------------------------------------
// Compatibility layer for the old template dashboard
// (LeftPanel, MediaModule, SideModule, dashboard/(upload)/page.tsx).
// Maps the old item/chat API onto the new KhetiLens backend.
// ---------------------------------------------------------------

export type Item = Scan & { item_id: string };

export type ItemAssetKind = "original" | "output" | "mask";

export type ChatMessage = {
  id: number;
  item_id: string;
  scan_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

const toItem = (s: Scan): Item => ({ ...s, item_id: s.scan_id });

export async function fetchItems(): Promise<Item[]> {
  const res = await request("/v1/items/");
  const scans: Scan[] = await res.json();
  return scans.map(toItem);
}

export async function deleteItem(id: string): Promise<void> {
  await request(`/v1/items/${id}`, { method: "DELETE" });
}

export async function uploadItem(
  file: File,
): Promise<Item & { status: string; message: string }> {
  const scan = await uploadScan(file);
  return {
    ...toItem(scan),
    status: "success",
    message: "Image analysed successfully",
  };
}

// KhetiLens stores only the original image, so every kind resolves to it.
export function getItemDownloadUrl(
  id: string,
  _kind: ItemAssetKind = "original",
): string {
  return `${API_BASE}/v1/items/${id}/image`;
}

export async function fetchChat(itemId: string): Promise<ChatMessage[]> {
  const res = await request(`/v1/chat/${itemId}`);
  const rows: Omit<ChatMessage, "item_id">[] = await res.json();
  return rows.map((r) => ({ ...r, item_id: r.scan_id }));
}

export async function sendChatMessage(
  itemId: string,
  question: string,
): Promise<{ status: string; answer: string }> {
  const res = await request("/v1/chat/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scan_id: itemId, question }),
  });
  return res.json();
}
