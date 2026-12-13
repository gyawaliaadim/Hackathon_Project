"use client";

import { getItemDownloadUrl } from "@/lib/api";

type Props = {
  itemId: string;
};

export default function MediaModule({ itemId }: Props) {
  const imageUrl = getItemDownloadUrl(itemId, "original");

  return (
    <div className="border rounded-lg p-3 bg-muted/30">
      <img
        src={imageUrl}
        alt={`Leaf image for item ${itemId}`}
        className="w-full max-h-[520px] object-contain rounded bg-background"
      />
    </div>
  );
}