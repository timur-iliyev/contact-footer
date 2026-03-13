import "./Checkbox.scss";
import { useId } from "react";
import clsx from "clsx";

export function Checkbox(props) {
  const generatedId = useId();
  const {
    className,
    id = generatedId,
    label,
    name,
    value,
    checked = false,
    onChange,
    isRequired = false,
    disabled = false,
    error,
    ...restProps
  } = props;

  return (
    <div className={clsx(className, "checkbox", { "checkbox--error": error })}>
      <label className="checkbox__label" htmlFor={id}>
        <input
          className="checkbox__input"
          id={id}
          name={name}
          type="checkbox"
          value={value}
          checked={checked}
          onChange={onChange}
          required={isRequired}
          disabled={disabled}
          aria-invalid={!!error}
          {...restProps}
        />
        <span className="checkbox__text">{label}</span>
      </label>
      {error && <span className="checkbox__error">{error}</span>}
    </div>
  );
}
