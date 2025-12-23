import { useEffect, useState } from "react";
import rawLogo from "@/assets/transteg-logo.png";

type BrandLogoProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  alt?: string;
};

function removeLightBackgroundToTransparent(img: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  if (!w || !h) return null;

  canvas.width = w;
  canvas.height = h;
  ctx.drawImage(img, 0, 0, w, h);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // Remove near-white and near-neutral gray (e.g., baked checkerboard) backgrounds.
  // Keep colored pixels and text intact.
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    if (a === 0) continue;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;

    const isNearNeutral = diff < 14;
    const isVeryLight = r > 238 && g > 238 && b > 238;
    const isLightNeutral = isNearNeutral && max > 210;

    if (isVeryLight || isLightNeutral) {
      data[i + 3] = 0;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

export default function BrandLogo({ alt = "TRANSTEG LIFECYCLE PVT. LTD", className, ...props }: BrandLogoProps) {
  const [src, setSrc] = useState<string>(rawLogo);

  useEffect(() => {
    const img = new Image();
    img.src = rawLogo;
    img.onload = () => {
      const cleaned = removeLightBackgroundToTransparent(img);
      if (cleaned) setSrc(cleaned);
    };
  }, []);

  return <img src={src} alt={alt} className={className} {...props} />;
}
