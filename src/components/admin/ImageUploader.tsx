"use client";

import { useRef, useState } from "react";
import { Upload, X, Star, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  images: string[];
  onChange: (images: string[]) => void;
}

// Uploads files straight to the "car-images" Supabase Storage bucket and
// keeps a simple ordered list of public URLs. The first image is the
// primary/cover photo shown on cards and in search results.
export default function ImageUploader({ images, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const compressImage = (file: File): Promise<File> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let { width, height } = img;
          const MAX_SIZE = 1600;

          if (width > height && width > MAX_SIZE) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          } else if (height > width && height > MAX_SIZE) {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) return resolve(file);

          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(
            (blob) => {
              if (!blob) return resolve(file);
              const newFile = new File([blob], file.name.replace(/\.[^/.]+$/, ".jpg"), {
                type: "image/jpeg",
              });
              resolve(newFile);
            },
            "image/jpeg",
            0.7 // 70% quality compression
          );
        };
        img.onerror = () => resolve(file); // fallback on error
      };
      reader.onerror = () => resolve(file); // fallback on error
    });
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError("");
    const uploaded: string[] = [];
    try {
      for (const rawFile of Array.from(files)) {
        // Compress the image before uploading
        const file = await compressImage(rawFile);
        
        const path = `${crypto.randomUUID()}.jpg`;
        const { error: uploadError } = await supabase.storage.from("car-images").upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: "image/jpeg",
        });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from("car-images").getPublicUrl(path);
        uploaded.push(data.publicUrl);
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const remove = (url: string) => onChange(images.filter((i) => i !== url));
  const makePrimary = (url: string) => onChange([url, ...images.filter((i) => i !== url)]);
  const move = (index: number, dir: -1 | 1) => {
    const next = [...images];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wide text-[#5B6672]">Photos</label>

      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2">
          {images.map((url, i) => (
            <div key={url} className={`relative rounded-xl overflow-hidden border-2 group ${i === 0 ? "col-span-2 row-span-2 border-amber shadow-sm" : "border-paperDark"}`}>
              <img src={url} alt="" className={`w-full object-cover ${i === 0 ? "h-44" : "h-20"}`} />
              
              {/* Cover Image Badge */}
              {i === 0 && (
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-amber text-ink text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-sm">
                  <Star size={12} className="fill-ink text-ink" /> Cover
                </div>
              )}

              {/* Hover Actions */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {i !== 0 && (
                  <button type="button" onClick={() => makePrimary(url)} title="Set as cover" className="px-2 py-1.5 rounded-lg bg-white/90 text-[10px] font-bold uppercase tracking-wider text-ink hover:bg-amber transition-colors">
                    Set Cover
                  </button>
                )}
                {i !== 0 && (
                  <button type="button" onClick={() => move(i, -1)} title="Move left" className="p-1.5 rounded-lg bg-white/90 text-ink hover:bg-paperDark transition-colors">←</button>
                )}
                {i !== images.length - 1 && (
                  <button type="button" onClick={() => move(i, 1)} title="Move right" className="p-1.5 rounded-lg bg-white/90 text-ink hover:bg-paperDark transition-colors">→</button>
                )}
                <button type="button" onClick={() => remove(url)} title="Remove" className="p-1.5 rounded-lg bg-brake/90 text-white hover:bg-brake transition-colors">
                  <X size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-paper text-ink disabled:opacity-60"
        >
          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          {uploading ? "Uploading…" : "Upload photos"}
        </button>
        {error && <p className="text-xs text-brake mt-1">{error}</p>}
        <p className="text-[11px] text-[#5B6672] mt-1">
          First photo is the cover image. Hover a photo to reorder, set as cover, or remove it.
        </p>
      </div>
    </div>
  );
}
