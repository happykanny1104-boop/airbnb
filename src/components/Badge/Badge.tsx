import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Badge.css";

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger";
export type BadgeVariant = "fill" | "quiet";

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Tone */
  tone?: BadgeTone;
  /** fill is the colored pill; quiet is status text with no surface. */
  variant?: BadgeVariant;
  children?: ReactNode;
}

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(function Badge(
  { tone = "neutral", variant = "fill", className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-badge",
    `ds-badge--${tone}`,
    `ds-badge--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-badge" {...rest}>
      {children}
    </div>
  );
});
