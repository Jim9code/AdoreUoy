import Image from "next/image";

interface AdoreLogoMarkProps {
  variant?: "bordeaux" | "gold" | "cream";
  size?: number;
  className?: string;
  priority?: boolean;
}

export default function AdoreLogoMark({
  variant = "bordeaux",
  size = 32,
  className = "",
  priority = false,
}: AdoreLogoMarkProps) {
  const src =
    variant === "gold"
      ? "/brand/adore-heart-gold.png"
      : variant === "cream"
      ? "/brand/adore-heart-cream.png"
      : "/brand/adore-heart-bordeaux.png";

  return (
    <span
      className={`inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt="AdoreUoy Brand Emblem — A living heart entwined in branches"
        width={size}
        height={size}
        priority={priority}
        className="w-full h-full object-contain pointer-events-none drop-shadow-sm"
      />
    </span>
  );
}
