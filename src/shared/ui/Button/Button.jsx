import "./Button.scss";
import clsx from "clsx";

export function Button(props) {
  const {
    className,
    type = "button",
    href,
    target,
    mode = "primary",
    label,
    isLabelHidden = false,
    disabled,
    children,
    ...restProps
  } = props;

  const isLink = href !== undefined;
  const Component = isLink ? "a" : "button";

  const linkAttributes = {
    href,
    target,
    rel: target === "_blank" ? "noopener noreferrer" : undefined,
  };

  const buttonAttributes = { type, disabled };
  const currentTagAttributes = isLink ? linkAttributes : buttonAttributes;
  const title = isLabelHidden ? label : undefined;

  return (
    <Component
      className={clsx(className, "button", `button--${mode}`)}
      title={title}
      aria-label={title}
      {...currentTagAttributes}
      {...restProps}
    >
      {children || (label && <span className="button__label">{label}</span>)}
    </Component>
  );
}
