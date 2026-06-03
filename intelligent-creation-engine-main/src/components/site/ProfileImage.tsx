import { motion } from "framer-motion";
import profileImage from "../../../sanjay-profile.png";

type Size = "sm" | "md" | "lg" | "xl";

const sizeMap: Record<Size, string> = {
  sm: "size-10",
  md: "size-16",
  lg: "size-28",
  xl: "size-40",
};

export function ProfileImage({
  size = "md",
  className = "",
  alt = "S.M. Sanjay",
}: {
  size?: Size;
  className?: string;
  alt?: string;
}) {
  return (
    <span
      className={`relative inline-block overflow-hidden rounded-full border hairline bg-surface shadow-soft ${sizeMap[size]} ${className}`}
    >
      <img
        src={profileImage}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-top scale-[1.15]"
      />
    </span>
  );
}

export function HeroProfile() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-[420px]"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(34,34,34,0.10),transparent_70%)] blur-2xl"
      />

      {/* Decorative ring */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full border hairline"
        style={{ transform: "scale(1.06)" }}
      />

      <div className="relative aspect-square overflow-hidden rounded-full border hairline bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]">
        <img
          src={profileImage}
          alt="S.M. Sanjay — AI & Data Science student"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-top scale-[1.08]"
        />
        {/* Soft inner vignette to blend into light theme */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            boxShadow: "inset 0 -40px 80px -40px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(0,0,0,0.04)",
          }}
        />
      </div>

      {/* Floating status chip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border hairline bg-background/90 backdrop-blur px-3 py-1.5 text-xs text-muted-foreground shadow-soft"
      >
        <span className="size-1.5 rounded-full bg-foreground animate-pulse" />
        S.M. Sanjay
      </motion.div>
    </motion.div>
  );
}
