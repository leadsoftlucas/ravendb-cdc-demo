// The control strip between the SQL Server and RavenDB panels. Lets the
// presenter push the split either way to focus one side full-screen, without
// ever losing the way back — the same two buttons toggle their own state off.
function LayoutDivider({ layout, onChange }) {
  const { t } = useI18n();

  return (
    <div className="layout-divider" role="group" aria-label={t("layout.backToSplit")}>
      <button
        type="button"
        className={`layout-divider-btn layout-divider-btn-sql ${layout === "sql" ? "is-active" : ""}`}
        title={t("layout.sqlOnly")}
        aria-label={t("layout.sqlOnly")}
        onClick={() => onChange(layout === "sql" ? "split" : "sql")}
      >
        ‹‹
      </button>
      <button
        type="button"
        className={`layout-divider-btn layout-divider-btn-raven ${layout === "raven" ? "is-active" : ""}`}
        title={t("layout.ravenOnly")}
        aria-label={t("layout.ravenOnly")}
        onClick={() => onChange(layout === "raven" ? "split" : "raven")}
      >
        ››
      </button>
    </div>
  );
}
