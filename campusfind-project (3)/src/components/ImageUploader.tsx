import { useCallback, useId, useRef, useState } from "react";

export type UploadedImage = {
  id: string;
  file: File;
  url: string;
};

const MAX_MB = 8;

/**
 * ImageUploader — frontend-only image picker with local object-URL previews.
 *
 * Backend note: `images[].file` holds the raw File objects. To connect a REST
 * API later (Spring Boot + Cloudinary), build FormData from
 * `images.map(i => i.file)` and POST it — no UI changes required.
 */
export function ImageUploader({
  images,
  onChange,
  max = 5,
}: {
  images: UploadedImage[];
  onChange: (next: UploadedImage[]) => void;
  max?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFiles = useCallback(
    (list: FileList | null) => {
      if (!list || list.length === 0) return;
      const incoming = Array.from(list);
      const rejected = incoming.filter((f) => !f.type.startsWith("image/"));
      const tooBig = incoming.filter((f) => f.size > MAX_MB * 1024 * 1024);
      const valid = incoming.filter(
        (f) => f.type.startsWith("image/") && f.size <= MAX_MB * 1024 * 1024,
      );

      if (rejected.length) setError("Images only — JPG, PNG or WEBP.");
      else if (tooBig.length) setError(`Each image must be under ${MAX_MB} MB.`);
      else setError(null);

      const room = Math.max(0, max - images.length);
      if (valid.length > room) setError(`You can attach up to ${max} images.`);

      const next = valid.slice(0, room).map((file) => ({
        id: `${file.name}-${file.size}-${crypto.randomUUID()}`,
        file,
        url: URL.createObjectURL(file),
      }));
      if (next.length) onChange([...images, ...next]);
    },
    [images, max, onChange],
  );

  const remove = (id: string) => {
    const target = images.find((i) => i.id === id);
    if (target) URL.revokeObjectURL(target.url);
    onChange(images.filter((i) => i.id !== id));
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        aria-describedby={error ? errorId : undefined}
        className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-9 text-center transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
          dragging
            ? "border-primary bg-primary/5"
            : "border-border-strong bg-surface hover:border-primary/40"
        }`}
      >
        <span
          aria-hidden
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-primary"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4" />
            <path d="m7 9 5-5 5 5" />
            <path d="M5 20h14" />
          </svg>
        </span>
        <span className="mt-4 text-[15px] font-medium">
          Drag and drop photos, or <span className="text-primary">click to upload</span>
        </span>
        <span className="mt-1.5 text-[13px] text-muted-foreground">
          JPG, PNG or WEBP · up to {MAX_MB} MB each · max {max} images
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        tabIndex={-1}
        aria-hidden
        className="hidden"
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {error && (
        <p id={errorId} className="mt-2 text-[13px] text-amber-scout" role="alert">
          {error}
        </p>
      )}

      {images.length > 0 && (
        <>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((img) => (
              <li
                key={img.id}
                className="group relative overflow-hidden rounded-xl border border-border bg-card"
              >
                <img
                  src={img.url}
                  alt={img.file.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => remove(img.id)}
                  aria-label={`Remove ${img.file.name}`}
                  className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-foreground backdrop-blur-md transition-colors duration-200 hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
                <p className="truncate px-3 py-2 text-[11px] text-muted-foreground">
                  {img.file.name}
                </p>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-3 rounded text-[13px] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            Add more photos
          </button>
        </>
      )}
    </div>
  );
}
