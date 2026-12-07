"use client";

interface PackerMascotProps {
  size?: number;
  className?: string;
  framed?: boolean;
}

export default function PackerMascot({
  size = 40,
  className = "",
  framed = true,
}: PackerMascotProps) {
  return (
    <img
      src="/images/packer.jpg"
      alt="Packer — Trust Your Local"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 select-none object-cover ${
        framed
          ? "rounded-full bg-white ring-2 ring-[#F56A00]/30 shadow-xs"
          : "mix-blend-multiply"
      } ${className}`}
    />
  );
}
