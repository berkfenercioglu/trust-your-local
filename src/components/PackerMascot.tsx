"use client";

interface PackerMascotProps {
  size?: number;
  className?: string;
}

export default function PackerMascot({
  size = 28,
  className = "",
}: PackerMascotProps) {
  return (
    <img
      src="/images/packer-mascot.svg"
      alt="Packer — Trust Your Local"
      width={size}
      height={size}
      className={`inline-block shrink-0 select-none ${className}`}
    />
  );
}
