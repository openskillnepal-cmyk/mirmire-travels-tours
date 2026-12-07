import {
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type CardTone = "surface" | "raised" | "inverse" | "ghost";

const toneClasses: Record<CardTone, string> = {
  surface: "bg-white border border-black/5",
  raised: "bg-white border border-black/10 shadow-sm",
  inverse: "bg-navy text-ivory border border-navy",
  ghost: "bg-transparent border border-black/10",
};

const baseClasses = "rounded-lg overflow-hidden transition-shadow duration-200";

type CommonProps = {
  tone?: CardTone;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
};

type DivCardProps = CommonProps & {
  as?: "div" | "article" | "section" | "li";
  href?: undefined;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className">;

type AnchorCardProps = CommonProps & {
  href: string;
  as?: never;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className">;

export type CardProps = DivCardProps | AnchorCardProps;

export function Card(props: CardProps) {
  const {
    tone = "surface",
    interactive = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    baseClasses,
    toneClasses[tone],
    interactive &&
      "hover:shadow-md hover:-translate-y-0.5 focus-visible:-translate-y-0.5 cursor-pointer",
    className
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorRest } = rest as AnchorCardProps;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const { as: AsTag = "div", ...divRest } = rest as DivCardProps;
  return (
    <AsTag className={classes} {...divRest}>
      {children}
    </AsTag>
  );
}
