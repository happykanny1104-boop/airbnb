import { Children, forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "surface" | "plain" | "highlight" | "muted";
export type CardLayout = "column" | "row";
export type CardBodyDirection = "column" | "row";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** surface is the bordered white card; plain is a transparent stack for media-led cards. */
  variant?: CardVariant;
  /** row puts the media placeholder at the left as a fixed thumbnail. */
  layout?: CardLayout;
  /** Renders the gray media box. */
  media?: "placeholder";
  /** With media set, consumes the first child as the media box's top-right action slot. */
  mediaAction?: boolean;
  /** Number of pagination dots at the bottom-center of the media box. */
  mediaDots?: number;
  /** The first two body children share one space-between row (title left, rating right). */
  headRow?: boolean;
  /** Direction of the body container; row keeps fields like a search bar on one line. */
  bodyDirection?: CardBodyDirection;
  /** Hairline between body children from the second child on (summary rows, payment options). */
  divided?: boolean;
  /** Row body: Card children share the row in equal columns (search bar slots). */
  bodyEqual?: boolean;
}

/** Surface container. Card revision 10: muted gray banner with a top hairline (Detail translation notice). */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    className,
    children,
    variant = "surface",
    layout = "column",
    media,
    mediaAction = false,
    mediaDots = 0,
    headRow = false,
    bodyDirection = "column",
    divided = false,
    bodyEqual = false,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    `ds-card--${layout}`,
    divided && "ds-card--divided",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const kids = Children.toArray(children);
  const consumesAction = Boolean(media) && mediaAction;
  const action = consumesAction ? kids[0] : undefined;
  const body = consumesAction ? kids.slice(1) : kids;
  const head = headRow && body.length >= 2 ? body.slice(0, 2) : [];
  const tail = headRow && body.length >= 2 ? body.slice(2) : body;

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {media ? (
        <div className="ds-card__media" data-testid="ds-card-media">
          {action}
          {mediaDots > 0 ? (
            <span className="ds-card__dots" data-testid="ds-card-dots">
              {Array.from({ length: mediaDots }, (_, index) => (
                <span key={index} className={index === 0 ? "ds-card__dot ds-card__dot--active" : "ds-card__dot"} />
              ))}
            </span>
          ) : null}
        </div>
      ) : null}
      {layout === "row" ? (
        <div
          className={
            bodyDirection === "row"
              ? `ds-card__body ds-card__body--row${bodyEqual ? " ds-card__body--equal" : ""}`
              : "ds-card__body"
          }
          data-testid="ds-card-body"
        >
          {head.length > 0 ? (
            <div className="ds-card__head" data-testid="ds-card-head">
              {head}
            </div>
          ) : null}
          {tail}
        </div>
      ) : (
        <>
          {head.length > 0 ? (
            <div className="ds-card__head" data-testid="ds-card-head">
              {head}
            </div>
          ) : null}
          {tail}
        </>
      )}
    </div>
  );
});
