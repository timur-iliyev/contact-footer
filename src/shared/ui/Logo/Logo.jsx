import "./Logo.scss";
import clsx from "clsx";

export function Logo(props) {
  const { className, loading = "lazy" } = props;
  const title = "Home";

  return (
    <a
      href="/"
      className={clsx(className, "logo")}
      title={title}
      aria-label={title}
    >
      <img
        src="/logo.png"
        alt="Logo"
        className="logo__image"
        width={542}
        height={169}
        loading={loading}
        onError={(e) => {
          e.target.style.visibility = "hidden";
        }}
      />
    </a>
  );
}
