"use client";

import { useState } from "react";
import { getItemDownloadUrl, ItemAssetKind } from "@/lib/api";

type Props = {
  itemId: string;
  mode?: "segmentation" | "pdf";
};

const VIEW_TABS: { key: ItemAssetKind; label: string }[] = [
  { key: "output", label: "1×3 Comparison Plot" },
  { key: "original", label: "Satellite Image" },
  { key: "mask", label: "Predicted Mask" },
];

export default function MediaModule({ itemId, mode = "segmentation" }: Props) {
  const [activeKind, setActiveKind] = useState<ItemAssetKind>("output");

  if (mode === "pdf") {
    return (
      <div className="p-4 border rounded-lg text-sm text-muted-foreground">
        PDF module slot for item <code>{itemId}</code>.
      </div>
    );
  }

  const activeUrl = getItemDownloadUrl(itemId, activeKind);
  const outputDownloadUrl = getItemDownloadUrl(itemId, "output");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold">Lake Segmentation Result</h2>
          <p className="text-xs text-muted-foreground font-mono">{itemId}</p>
        </div>

        <a
          href={outputDownloadUrl}
          download={`${itemId}-comparison.png`}
          className="text-xs font-medium underline text-blue-500 hover:text-blue-400"
        >
          Download 1×3 Plot
        </a>
      </div>

      <div className="flex flex-wrap gap-2">
        {VIEW_TABS.map((tab) => {
          const isSelected = activeKind === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveKind(tab.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition cursor-pointer ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-background hover:bg-muted text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="border rounded-lg p-3 bg-muted/30">
        <img
          src={activeUrl}
          alt={`${activeKind} view for item ${itemId}`}
          className="w-full max-h-[520px] object-contain rounded bg-background"
        />
      </div>
    </div>
  );
}