import { useState, type ImgHTMLAttributes } from "react";
import { assetUrl } from "../../utils/format";

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: string;
  alt: string;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  priority = false,
  className = "",
  ...rest
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#E8E1EE] text-[#6E5B82] select-none ${className}`}
      >
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
          WINTERBEAR
        </span>
      </div>
    );
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
