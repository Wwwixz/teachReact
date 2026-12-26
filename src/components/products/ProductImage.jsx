import { useState } from "react";
import { ImageOff } from "lucide-react";

export default function ProductImage({ src, alt, loading = "lazy", ...props }) {
  const [failedSource, setFailedSource] = useState(null);

  if (!src || failedSource === src) {
    return (
      <span
        className="image-fallback"
        role="img"
        aria-label={`Фото недоступно: ${alt}`}
      >
        <ImageOff size={32} strokeWidth={1.2} aria-hidden="true" />
        <span>Фото скоро появится</span>
      </span>
    );
  }

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailedSource(src)}
    />
  );
}
