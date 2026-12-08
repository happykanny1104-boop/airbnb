import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./IconButton.css";

export type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Variant */
  variant?: IconButtonVariant;
  /** Figma: Size */
  size?: IconButtonSize;
  /** Figma: Icon — if not given, `children` is used as the icon. */
  icon?: ReactNode;
  /**
   * What the button does. The button has no visible text, so this becomes its accessible name (aria-label) and its tooltip (title).
   * If you leave it out, a screen reader only says "button".
   */
  label: string;
  children?: ReactNode;
}

/**
 * Figma "Icon button" 393:9507 — the person-in-circle glyph (asset f867f5199e…, 19×19 artwork).
 * Both `d` values are copied verbatim from the Figma export and must not be re-authored or rounded.
 * The 19-unit artwork sits 0.5 units inside the 20-unit box, so the translate is part of the source
 * geometry (Figma's own 20×20 focus assets carry the same +0.5), not an optical nudge.
 */
function ProfileGlyph() {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(0.5 0.5)">
        <path
          d="M18.25 9.5C18.25 14.3325 14.3325 18.25 9.5 18.25C4.66751 18.25 0.75 14.3325 0.75 9.5C0.75 4.66751 4.66751 0.75 9.5 0.75C14.3325 0.75 18.25 4.66751 18.25 9.5Z"
          stroke="currentColor"
          strokeWidth={1.5}
        />
        <path
          d="M16.0375 15.5125C15.05 13.7563 13.375 12.45 11.375 11.9312V11.4813C12.4937 10.8313 13.25 9.63125 13.25 8.25C13.25 6.18125 11.5687 4.5 9.5 4.5C7.43125 4.5 5.75 6.18125 5.75 8.25C5.75 9.6375 6.50625 10.8375 7.625 11.4813V11.9312C5.65 12.4437 3.98125 13.725 2.9875 15.4563"
          stroke="currentColor"
          strokeWidth={1.5}
        />
      </g>
    </svg>
  );
}

/** A button that shows only an icon. It is square, and `label` is its accessible name. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "primary", size = "md", icon, label, className, children, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-iconbutton", `ds-iconbutton--${variant}`, `ds-iconbutton--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-iconbutton" aria-label={label} title={label} {...rest}>
      <span className="ds-iconbutton__icon" aria-hidden>
        {icon ?? children ?? <ProfileGlyph />}
      </span>
    </button>
  );
});
