import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "../Icon";
import type { IconName } from "../Icon";
import { ServiceTabArtwork } from "./ServiceTabArtwork";
import "./ServiceTab.css";

/** Revision 3: Home2.png의 라벨별 기본 아트웍. 매핑에 없는 라벨은 기존 ServiceTabArtwork. */
const labelArtwork: Record<string, IconName> = {
  All: "typeall",
  Homes: "typehomes",
  Hotels: "typehotels",
  Experiences: "typeexperiences",
  Services: "typeservices",
};

export interface ServiceTabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The visible label under the icon tile. It is also the button's accessible name. */
  label: string;
  /**
   * Selection, owned by the parent. Published as `aria-pressed` and as the
   * `ds-service-tab--selected` modifier, which carries Figma's Status=Selected (418:3149)
   * look (plan §5, §8; Q-07, Q-09).
   */
  selected?: boolean;
  /** Replaces the built-in artwork in the 48×48 icon slot. This is Figma's own `icon` slot. */
  icon?: ReactNode;
}

/**
 * One selectable item of a service row: an icon tile with its label below it.
 * Figma "Service tab" 418:3150, 60×93 — Status=Default (418:3148), Hover (418:3147)
 * and Selected (418:3149). Hover is a pseudo-class; Selected is the `selected` prop.
 * The whole part is one real button, so Tab, Enter, Space and `disabled` are native.
 */
export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  { label, selected = false, icon, disabled, className, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-service-tab", selected && "ds-service-tab--selected", className].filter(Boolean).join(" ");
  const mapped = Object.hasOwn(labelArtwork, label) ? labelArtwork[label] : undefined;

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-service-tab"
      aria-pressed={selected}
      disabled={disabled}
      {...rest}
    >
      <span className="ds-service-tab__tile">
        <span className="ds-service-tab__icon" aria-hidden>
          {icon ?? (mapped ? <Icon name={mapped} decorative /> : <ServiceTabArtwork />)}
        </span>
      </span>
      <span className="ds-service-tab__label">{label}</span>
    </button>
  );
});
