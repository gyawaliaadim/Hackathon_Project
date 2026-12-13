"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, FileImage, X } from "lucide-react";
import { Scan, uploadItem } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigation } from "@/store/NavigationContext";
import ScanSection from "@/components/home/ScanSection";
import AssistantSection from "@/components/home/AssistantSection";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { setIsUploading, isUploading, navigate } = useNavigation();
  const [scan, setScan] = useState<Scan | null>(null);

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
    <div>
      <ScanSection onResult={setScan} />
      <AssistantSection scan={scan} />
    </div>
  );
}
