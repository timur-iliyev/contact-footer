import "./SegmentedControl.scss";
import clsx from "clsx";

export function SegmentedControl(props) {
  const { className, label, items = [], value, onChange, name } = props;

  return (
    <fieldset className={clsx(className, "segmented-control")}>
      {label && <legend className="segmented-control__legend">{label}</legend>}
      <div className="segmented-control__list">
        {items.map((item) => (
          <label
            key={item.value}
            className={clsx(
              "segmented-control__item",
              value === item.value && "is-active",
            )}
          >
            <input
              className="segmented-control__input"
              type="radio"
              name={name}
              value={item.value}
              checked={value === item.value}
              onChange={onChange}
            />
            <span className="segmented-control__label">{item.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
