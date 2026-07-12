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

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError("");
    const uploaded: string[] = [];
    try {
      for (const file of Array.from(files)) {
        const ext = file.name.split(".").pop();
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage.from("car-images").upload(path, file, {
          cacheControl: "3600",
          upsert: false,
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
            <div key={url} className="relative rounded-lg overflow-hidden border border-paperDark group">
              <img src={url} alt="" className="w-full h-20 object-cover" />
              {i === 0 && (
                <span className="absolute top-1 left-1 rounded-full p-1 bg-amber">
                  <Star size={10} className="text-ink fill-ink" />
                </span>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                {i !== 0 && (
                  <button type="button" onClick={() => makePrimary(url)} title="Make cover photo" className="p-1 rounded bg-white/90">
                    <Star size={12} className="text-ink" />
                  </button>
                )}
                <button type="button" onClick={() => move(i, -1)} title="Move left" className="p-1 rounded bg-white/90 text-xs">←</button>
                <button type="button" onClick={() => move(i, 1)} title="Move right" className="p-1 rounded bg-white/90 text-xs">→</button>
                <button type="button" onClick={() => remove(url)} title="Remove" className="p-1 rounded bg-white/90">
                  <X size={12} className="text-brake" />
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
