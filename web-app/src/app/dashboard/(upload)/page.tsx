"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, FileImage, X } from "lucide-react";
import { uploadItem } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigation } from "@/store/NavigationContext";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { setIsUploading, isUploading, navigate } = useNavigation();

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError(null);

    try {
      const created = await uploadItem(file);
      await queryClient.invalidateQueries({ queryKey: ["items"] });
      setFile(null);
      navigate(`/dashboard/${created.item_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-full bg-muted/30 p-6">
      <Card className="w-full max-w-lg border-dashed border-2">
        <CardHeader>
          <CardTitle className="text-center text-xl flex items-center justify-center gap-2">
            <UploadCloud className="w-5 h-5" />
            Upload &amp; Analyze Image
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer hover:bg-muted transition">
            <UploadCloud className="w-10 h-10 text-muted-foreground" />
            <span className="text-sm text-muted-foreground mt-2">
              Click to select an image
            </span>
            <Input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                setError(null);
                setFile(e.target.files?.[0] ?? null);
              }}
            />
          </label>

          {file && (
            <div className="flex items-center justify-between bg-muted px-3 py-2 rounded-lg">
              <div className="flex items-center gap-2 min-w-0">
                <FileImage className="w-4 h-4 shrink-0" />
                <span className="text-sm truncate">{file.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="p-1 rounded hover:bg-background"
              >
                <X className="w-4 h-4 text-red-500" />
              </button>
            </div>
          )}

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button
            className="w-full"
            onClick={handleUpload}
            disabled={!file || isUploading}
          >
            {isUploading ? "Running Inference..." : "Upload & Process"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}