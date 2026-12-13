"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteItem, fetchItems } from "@/lib/api";
import { useNavigation } from "@/store/NavigationContext";
import { Button } from "@/components/ui/button";
import { UploadCloud, Trash2 } from "lucide-react";

export default function LeftPanel() {
  const { navigate } = useNavigation();
  const queryClient = useQueryClient();

  const { data: items = [] } = useQuery({
    queryKey: ["items"],
    queryFn: fetchItems,
  });

  const handleDelete = async (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    await deleteItem(itemId);
    queryClient.invalidateQueries({ queryKey: ["items"] });
  };

  return (
    <aside className="h-full flex flex-col border-r bg-muted/30 p-3 gap-3">
      <div className="font-bold text-lg px-1">Hackathon Studio</div>

      <Button
        variant="outline"
        className="w-full justify-start gap-2"
        onClick={() => navigate("/dashboard")}
      >
        <UploadCloud className="w-4 h-4" />
        New Upload
      </Button>

      <div className="text-xs font-medium text-muted-foreground px-1">
        Processed Items
      </div>

      <div className="flex-1 overflow-y-auto space-y-1.5">
        {items.map((item) => (
          <div
            key={item.item_id}
            onClick={() => navigate(`/dashboard/${item.item_id}`)}
            className="group flex items-center justify-between gap-2 px-2.5 py-2 rounded-md border bg-background hover:border-blue-500 cursor-pointer text-sm"
          >
            <span className="truncate">{item.filename}</span>
            <button
              type="button"
              onClick={(e) => handleDelete(e, item.item_id)}
              className="opacity-60 hover:opacity-100 hover:text-red-500 p-1"
              aria-label={`Delete ${item.filename}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}