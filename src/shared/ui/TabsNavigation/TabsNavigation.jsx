import "./TabsNavigation.scss";
import clsx from "clsx";

export function TabsNavigation(props) {
  const { className, label, items = [], value, onChange, name } = props;

  return (
    <fieldset className={clsx(className, "tabs-navigation")}>
      {label && <legend className="tabs-navigation__legend">{label}</legend>}
      <div className="tabs-navigation__list">
        {items.map((item) => (
          <label
            key={item.value}
            className={clsx(
              "tabs-navigation__item",
              value === item.value && "is-active",
            )}
          >
            <input
              className="tabs-navigation__input"
              type="radio"
              name={name}
              value={item.value}
              checked={value === item.value}
              onChange={onChange}
            />
            <span className="tabs-navigation__label">{item.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
