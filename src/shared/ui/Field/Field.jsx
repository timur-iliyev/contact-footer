import "./Field.scss";
import { useId } from "react";
import clsx from "clsx";
import { useInputMask } from "@/shared/lib";

export function Field(props) {
  const generatedId = useId();
  const errorId = useId();
  const {
    className,
    id = generatedId,
    label,
    type,
    placeholder,
    isRequired = false,
    autocomplete = "on",
    inputMode,
    mask,
    error,
    name,
    value,
    onChange,
    disabled,
  } = props;

  const Component = type === "textarea" ? "textarea" : "input";
  const maskRef = useInputMask(mask && type !== "textarea" ? mask : null);

  return (
    <div className={clsx(className, "field", { "field--error": error })}>
      <header className="field__header">
        <label htmlFor={id} className="field__label">
          {label}{" "}
          {isRequired && (
            <span className="field__required-star" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {error && (
          <span className="field__error" id={errorId}>
            {error}
          </span>
        )}
      </header>
      <div className="field__body">
        <Component
          ref={maskRef}
          className="field__control"
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          required={isRequired}
          autoComplete={autocomplete}
          inputMode={inputMode}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
      </div>
    </div>
  );
}
