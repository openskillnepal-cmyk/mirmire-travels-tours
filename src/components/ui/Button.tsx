import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "accent";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center font-sans font-medium tracking-wide transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white border border-transparent hover:bg-brand-deep",
  secondary:
    "border border-slate bg-transparent text-slate hover:bg-brand hover:border-brand hover:text-white",
  ghost:
    "bg-transparent text-slate underline underline-offset-4 decoration-brand hover:text-brand",
  accent:
    "bg-red text-white border border-transparent hover:bg-navy hover:text-ivory",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm rounded-sm",
  md: "h-11 px-6 text-sm rounded-md",
  lg: "h-13 px-8 text-base rounded-md",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonAsProps = BaseProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "href"
  >;

type AnchorAsProps = BaseProps & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  > & { type?: undefined };

export type ButtonProps = ButtonAsProps | AnchorAsProps;

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(props, ref) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    children,
    ...rest
  } = props;

  const combined = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorAsProps;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={combined}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as ButtonAsProps;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={combined}
      {...buttonRest}
    >
      {children}
    </button>
  );
});
Button.displayName = "Button";
