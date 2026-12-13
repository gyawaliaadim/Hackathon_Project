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
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b text-sm font-semibold">Chat</div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center mt-10">
            Ask a question about this image or prediction.
          </p>
        ) : (
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id ?? idx}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2 text-sm whitespace-pre-wrap ${
                    isUser
                      ? "bg-blue-600 text-white"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            );
          })
        )}

        {isResponding && (
          <div className="text-xs text-muted-foreground animate-pulse">
            Thinking...
          </div>
        )}
      </div>

      <div className="p-3 border-t flex gap-2">
        <Input
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button onClick={handleSend} disabled={isResponding}>
          Send
        </Button>
      </div>
    </div>
  );
}