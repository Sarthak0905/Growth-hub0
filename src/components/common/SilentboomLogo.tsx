import React from "react";
import Image from "next/image";

interface SilentboomLogoProps {
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showBadge?: boolean;
  className?: string;
}

export function SilentboomLogo({
  theme = "dark",
  size = "md",
  showBadge = true,
  className = "",
}: SilentboomLogoProps) {
  const isDark = theme === "dark";

  const sizeConfig = {
    sm: {
      imgSize: 22,
      textSize: "text-base",
      badgeSize: "text-[9px] px-1.5 py-0.5",
      gap: "gap-2",
    },
    md: {
      imgSize: 28,
      textSize: "text-xl",
      badgeSize: "text-[10px] px-2 py-0.5",
      gap: "gap-2.5",
    },
    lg: {
      imgSize: 36,
      textSize: "text-2xl sm:text-3xl",
      badgeSize: "text-[10px] sm:text-xs px-2.5 py-1",
      gap: "gap-3",
    },
  };

  const currentSize = sizeConfig[size];

  return (
    <div className={`flex items-center ${currentSize.gap} ${className}`}>
      {/* Real SilentBoom Logo Image */}
      <div className="relative flex-shrink-0 rounded-lg overflow-hidden flex items-center justify-center">
        <Image
          src="/silentboom-logo.png"
          alt="SilentBoom Logo"
          width={currentSize.imgSize}
          height={currentSize.imgSize}
          className="object-contain drop-shadow-xs"
          priority
        />
      </div>

      {/* Brand Text */}
      <span
        className={`font-bold tracking-tight ${currentSize.textSize} ${
          isDark ? "text-white" : "text-slate-900"
        }`}
      >
        silentboom
      </span>

      {/* Growth Hub Badge */}
      {showBadge && (
        <span
          className={`font-extrabold uppercase tracking-wider rounded-md bg-[#2563EB] text-white shadow-xs ${currentSize.badgeSize}`}
        >
          Growth Hub
        </span>
      )}
    </div>
  );
}
