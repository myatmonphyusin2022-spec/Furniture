import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  price: number | string,
  opts: Intl.NumberFormatOptions = {},
) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: opts.currency ?? "USD",
    notation: opts.notation ?? "standard",
  }).format(Number(price));
}

const baseUrl = (import.meta.env.VITE_IMG_URL || "").replace(/\/+$/, "");

export function resolveImageUrl(image: unknown): string {
  const raw =
    typeof image === "string"
      ? image
      : image && typeof image === "object" && "path" in image
        ? String((image as { path?: unknown }).path ?? "")
        : "";

  if (!raw) return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw;
  }

  const normalized = raw.replace(/^\/+/, "");

  // Frontend public images live at http://localhost:5173/images/...
  if (
    normalized.startsWith("images/") ||
    normalized.startsWith("src/data/images/")
  ) {
    const fileName = normalized.split("/").pop();
    return `/images/${fileName}`;
  }

  // Backend uploaded/optimized images live at VITE_IMG_URL (http://localhost:3000/...)
  return `${baseUrl}/${normalized}`;
}
