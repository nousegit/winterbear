import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

type Variant = "primary" | "secondary" | "lavender" | "ghost";
type Size = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[#292722] text-[#F8F7F4] border border-[#292722] hover:bg-[#3A3730]",
  secondary:
    "bg-[#F8F7F4] text-[#292722] border border-[#292722] hover:bg-[#E8E1EE]",
  lavender:
    "bg-[#E8E1EE] text-[#292722] border border-[#9380A7]/40 hover:bg-[#DDD3E6]",
  ghost:
    "bg-transparent text-[#292722] border border-[#DED8CE] hover:border-[#292722] hover:bg-[#EFECE6]",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "min-h-[38px] px-4 py-2 text-[11px] tracking-[0.14em]",
  md: "min-h-[46px] px-6 py-3 text-[11px] tracking-[0.15em]",
  lg: "min-h-[50px] px-7 py-3.5 text-xs tracking-[0.16em]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2.5 font-semibold uppercase transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends LinkProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <Link
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
