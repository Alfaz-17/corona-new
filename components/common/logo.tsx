import Image from "next/image"

interface LogoProps {
  className?: string
  variant?: "light" | "dark" | "white"
  size?: "sm" | "md" | "lg"
  scrolled?: boolean
}

export function Logo({ className = "", variant = "dark", size = "md", scrolled = false }: LogoProps) {
  const heightClasses = {
    sm: scrolled ? "h-10 sm:h-11" : "h-12 sm:h-14",
    md: scrolled ? "h-11 sm:h-12 md:h-13" : "h-14 sm:h-16 md:h-[68px]",
    lg: "h-16 sm:h-20",
  }

  return (
    <div className={`flex items-center shrink-0 ${className}`}>
      <div className={`relative flex items-center ${heightClasses[size]} w-auto transition-all duration-300`}>
        <Image
          src="/logo.png"
          alt="Corona Marine Parts Logo"
          width={180}
          height={68}
          priority
          className={`h-full w-auto object-contain transition-all duration-300 ${
            variant === "white" ? "rounded-lg bg-white/95 p-1 shadow-sm" : ""
          }`}
        />
      </div>
    </div>
  )
}
