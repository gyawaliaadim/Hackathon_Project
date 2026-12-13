"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteItem, fetchItems } from "@/lib/api";
import { useNavigation } from "@/store/NavigationContext";
import { Button } from "@/components/ui/button";
import { UploadCloud, Trash2, Loader2, FileImage, Sprout } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LeafMark from "./LeafMark";
import ToggleTheme from "./ToggleTheme";

export default function LeftPanel() {
  const { navigate } = useNavigation();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const { data: items = [], isLoading, isError } = useQuery({
    queryKey: ["items"],
    queryFn: fetchItems,
  });

  const handleDelete = async (itemId: string) => {
    setDeletingId(itemId);
    setDeleteError(null);
    try {
      await deleteItem(itemId);
      await queryClient.invalidateQueries({ queryKey: ["items"] });
      if (pathname === `/dashboard/${itemId}`) navigate("/dashboard");
    } catch {
      setDeleteError("Could not delete the item. Try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <aside className="h-full flex flex-col gap-4 border-r border-emerald-900/10 dark:border-emerald-400/15 bg-gradient-to-b from-emerald-50 to-background dark:from-emerald-950/40 p-3">
      <div className="flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <span className="grid place-items-center size-9 shrink-0 rounded-xl bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
            <LeafMark />
          </span>
          <span className="font-bold text-lg tracking-tight truncate text-emerald-950 dark:text-emerald-50">
            Kheti Lens
          </span>
        </Link>
        <ToggleTheme padding={1} width={15} />
      </div>

      <Button
        className="w-full gap-2 bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm"
        onClick={() => navigate("/dashboard")}
      >
        <UploadCloud className="w-4 h-4" />
        New upload
      </Button>

      <div className="flex items-center justify-between px-1 text-xs font-medium text-muted-foreground">
        <span>Processed items</span>
        <span className="rounded-full bg-emerald-600/10 px-2 py-0.5 tabular-nums text-emerald-800 dark:text-emerald-300">
          {items.length}
        </span>
      </div>

      {deleteError && <p className="px-1 text-xs text-red-500">{deleteError}</p>}

      <div className="flex-1 overflow-y-auto space-y-1.5">
        {isLoading && (
          <div className="flex justify-center py-6">
            <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
          </div>
        )}

        {isError && (
          <p className="px-1 text-sm text-red-500">Could not load your items.</p>
        )}

        {!isLoading && !isError && items.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-emerald-600/30 px-3 py-6 text-center">
            <Sprout className="w-6 h-6 text-emerald-600" />
            <p className="text-sm text-muted-foreground">
              Upload an image to see it here.
            </p>
          </div>
        )}

        {items.map((item) => {
          const active = pathname === `/dashboard/${item.item_id}`;
          return (
            <div
              key={item.item_id}
              className={`group flex items-center gap-1 rounded-lg border pr-1 text-sm transition-colors ${
                active
                  ? "border-emerald-600/50 bg-emerald-100/70 dark:bg-emerald-900/40"
                  : "border-transparent bg-background/70 hover:border-emerald-600/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
              }`}
            >
              <button
                type="button"
                onClick={() => navigate(`/dashboard/${item.item_id}`)}
                aria-current={active ? "page" : undefined}
                className="flex flex-1 min-w-0 items-center gap-2 rounded-lg px-2.5 py-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600"
              >
                <FileImage
                  className={`w-4 h-4 shrink-0 ${
                    active ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"
                  }`}
                />
                <span className="truncate">{item.filename}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.item_id)}
                disabled={deletingId === item.item_id}
                aria-label={`Delete ${item.filename}`}
                className="rounded-md p-1.5 opacity-60 cursor-pointer hover:opacity-100 hover:bg-red-500/10 hover:text-red-500 focus-visible:opacity-100"
              >
                {deletingId === item.item_id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
