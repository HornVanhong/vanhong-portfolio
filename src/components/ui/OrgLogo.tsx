import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Always beside the organization's name, so the image itself is decorative. White keeps brand colors true.
 * `className` replaces the default size, corner radius, padding and glow (cn() does not merge conflicting classes).
 */
export function OrgLogo({ src, className = "size-20 rounded-lg p-1.5 shadow-[0_0_18px_rgba(0,255,136,.15)]" }: { src: string; className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center overflow-hidden border border-neon/40 bg-white", className)}>
      <Image src={src} alt="" width={160} height={160} sizes="80px" className="size-full object-contain" />
    </span>
  );
}
