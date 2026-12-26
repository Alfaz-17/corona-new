import Image from "next/image"

interface LogoProps {
  className?: string
  variant?: "light" | "dark" | "white"
  size?: "sm" | "md" | "lg"
  scrolled?: boolean
}

export function Logo({ className = "", variant = "dark", size = "md", scrolled = false }: LogoProps) {
  const boxClasses = {
    sm: scrolled ? "w-[56px] h-[56px] sm:w-[64px] sm:h-[64px]" : "w-[64px] h-[64px] sm:w-[72px] sm:h-[72px]",
    md: scrolled ? "w-[80px] h-[80px] sm:w-[86px] sm:h-[86px]" : "w-[96px] h-[96px] sm:w-[108px] sm:h-[108px]",
    lg: "w-[112px] h-[112px] sm:w-[128px] sm:h-[128px]",
  }

  return (
    <div className={`flex items-center shrink-0 ${className}`}>
      <div
        className={`relative flex items-center justify-center overflow-hidden ${boxClasses[size]} transition-all duration-300`}
      >
        <Image
          src="/logo.png"
          alt="Corona Marine Parts Logo"
          width={500}
          height={500}
          priority
          className="w-full h-full object-contain scale-[1.45] translate-y-[6%] transition-all duration-300"
        />
      </div>
    </div>
  )
}
