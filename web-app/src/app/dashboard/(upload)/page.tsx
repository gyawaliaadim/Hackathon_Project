"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import ReactCrop, { centerCrop, makeAspectCrop, type Crop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, FileImage, X } from "lucide-react";
import { uploadItem } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigation } from "@/store/NavigationContext";

// Converts the percentage-based crop into a square in the original image's pixels
function getSourceSquare(image: HTMLImageElement, crop: Crop) {
  const { naturalWidth, naturalHeight } = image;
  const x = Math.round((crop.x / 100) * naturalWidth);
  const y = Math.round((crop.y / 100) * naturalHeight);
  const size = Math.min(
    Math.round((crop.width / 100) * naturalWidth),
    naturalWidth - x,
    naturalHeight - y
  );
  return { x, y, size };
}

async function cropToFile(image: HTMLImageElement, crop: Crop, original: File) {
  const { x, y, size } = getSourceSquare(image, crop);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not crop the image");
  ctx.drawImage(image, x, y, size, size, 0, 0, size, size);

  const type = original.type === "image/jpeg" ? "image/jpeg" : "image/png";
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, 0.95)
  );
  if (!blob) throw new Error("Could not crop the image");

  const baseName = original.name.replace(/\.[^.]+$/, "");
  const extension = type === "image/jpeg" ? "jpg" : "png";
  return new File([blob], `${baseName}-cropped.${extension}`, { type });
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [crop, setCrop] = useState<Crop>();
  const [error, setError] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const queryClient = useQueryClient();
  const { setIsUploading, isUploading, navigate } = useNavigation();

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const selectFile = (next: File | null) => {
    setError(null);
    setCrop(undefined);
    setFile(next);
  };

  // Start with a large, centered square
  const handleImageLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    const square = makeAspectCrop({ unit: "%", width: 90 }, 1, width, height);
    setCrop(centerCrop(square, width, height));
  };

  const handleUpload = async () => {
    if (!file || !crop?.width || !imageRef.current) return;
    setIsUploading(true);
    setError(null);

    try {
      const cropped = await cropToFile(imageRef.current, crop, file);
      const created = await uploadItem(cropped);
      await queryClient.invalidateQueries({ queryKey: ["items"] });
      selectFile(null);
      navigate(`/dashboard/${created.item_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const cropSize =
    imageRef.current && crop?.width
      ? getSourceSquare(imageRef.current, crop).size
      : null;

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
          {!file && (
            <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer hover:bg-muted transition">
              <UploadCloud className="w-10 h-10 text-muted-foreground" />
              <span className="text-sm text-muted-foreground mt-2">
                Click to select an image
              </span>
              <Input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => selectFile(e.target.files?.[0] ?? null)}
              />
            </label>
          )}

          {file && previewUrl && (
            <div className="flex flex-col items-center gap-2">
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                aspect={1}
                minWidth={32}
                minHeight={32}
                keepSelection
                disabled={isUploading}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={imageRef}
                  src={previewUrl}
                  alt="Image to crop"
                  onLoad={handleImageLoad}
                  onError={() => setError("This image could not be opened. Choose another file.")}
                  className="max-h-[60vh] max-w-full"
                />
              </ReactCrop>
              <p className="text-xs text-muted-foreground">
                Drag to move, pull the handles to resize
                {cropSize ? ` (${cropSize} × ${cropSize} px)` : ""}
              </p>
            </div>
          )}

          {file && (
            <div className="flex items-center justify-between bg-muted px-3 py-2 rounded-lg">
              <div className="flex items-center gap-2 min-w-0">
                <FileImage className="w-4 h-4 shrink-0" />
                <span className="text-sm truncate">{file.name}</span>
              </div>
              <button
                type="button"
                onClick={() => selectFile(null)}
                disabled={isUploading}
                aria-label="Remove image"
                className="p-1 rounded hover:bg-background disabled:opacity-50"
              >
                <X className="w-4 h-4 text-red-500" />
              </button>
            </div>
          )}

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button
            className="w-full"
            onClick={handleUpload}
            disabled={!file || !crop?.width || isUploading}
          >
            {isUploading ? "Running Inference..." : "Crop & Process"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
