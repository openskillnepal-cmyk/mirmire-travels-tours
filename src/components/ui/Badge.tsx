import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "gold" | "navy" | "ivory" | "muted";
export type BadgeSize = "sm" | "md";

const baseClasses =
  "inline-flex items-center font-sans font-medium tracking-wide rounded-sm whitespace-nowrap";

const variantClasses: Record<BadgeVariant, string> = {
  gold: "bg-gold text-navy",
  navy: "bg-navy text-ivory",
  ivory: "bg-ivory text-charcoal border border-black/10",
  muted: "bg-muted text-white",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "h-5 px-2 text-[11px] uppercase",
  md: "h-6 px-2.5 text-xs",
};

export type BadgeProps = {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, "children" | "className">;

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(props, ref) {
    const {
      variant = "navy",
      size = "sm",
      className,
      children,
      ...rest
    } = props;

    return (
      <span
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...rest}
      >
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";
