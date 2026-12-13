"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChatMessage, fetchChat, sendChatMessage } from "@/lib/api";
import { useNavigation } from "@/store/NavigationContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  itemId: string;
  mode?: "chat" | "detection";
};

export default function SideModule({ itemId, mode = "chat" }: Props) {
  const [input, setInput] = useState("");
  const queryClient = useQueryClient();
  const { isResponding, setIsResponding } = useNavigation();

  const { data: messages = [] } = useQuery({
    queryKey: ["chat", itemId],
    queryFn: () => fetchChat(itemId),
    enabled: Boolean(itemId) && mode === "chat",
  });

  if (mode === "detection") {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Object detection / custom module slot for item <code>{itemId}</code>.
      </div>
    );
  }

  const handleSend = async () => {
    const question = input.trim();
    if (!question || isResponding) return;
    setInput("");

    queryClient.setQueryData<ChatMessage[]>(["chat", itemId], (old = []) => [
      ...old,
      { role: "user", content: question },
    ]);

    setIsResponding(true);
    try {
      await sendChatMessage(itemId, question);
      await queryClient.invalidateQueries({ queryKey: ["chat", itemId] });
    } finally {
      setIsResponding(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background/60">
      <div className="px-4 py-3 border-b bg-muted/30 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-tight">Chat</span>
        <span className="text-[11px] text-muted-foreground font-mono truncate max-w-[140px]">
          {itemId}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scroll-smooth">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center px-4">
            <p className="text-sm text-muted-foreground text-center border border-dashed rounded-xl px-4 py-6 bg-muted/20">
              Ask a question about this image or prediction.
            </p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id ?? idx}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-xs whitespace-pre-wrap break-words ${
                    isUser
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-muted text-foreground border border-border/60 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            );
          })
        )}

        {isResponding && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs text-muted-foreground bg-muted/70 border border-border/50 animate-pulse">
              Thinking...
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t bg-muted/20 flex items-center gap-2">
        <Input
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="h-9 bg-background rounded-lg focus-visible:ring-1"
        />
        <Button
          onClick={handleSend}
          disabled={isResponding}
          size="sm"
          className="h-9 px-4 rounded-lg shrink-0"
        >
          Send
        </Button>
      </div>
    </div>
  );
}