// "split" (50/50, the default), "sql" (SQL Server takes over, RavenDB
// collapses to an edge rail) or "raven" (the reverse). Persisted so a reload
// mid-demo doesn't snap back to split.
function App() {
  const [layout, setLayout] = React.useState(() => {
    try {
      return localStorage.getItem("cdcDemo.layout") || "split";
    } catch {
      return "split";
    }
  });

  const changeLayout = (value) => {
    setLayout(value);
    try {
      localStorage.setItem("cdcDemo.layout", value);
    } catch {
      // localStorage unavailable (private mode, etc.) — layout just won't persist.
    }
  };

  return (
    <I18nProvider>
      <div className="app-shell">
        <Header />
        <main className={`split-screen layout-${layout}`}>
          <SqlPanel collapsed={layout === "raven"} onRestore={() => changeLayout("split")} />
          <LayoutDivider layout={layout} onChange={changeLayout} />
          <RavenPanel collapsed={layout === "sql"} onRestore={() => changeLayout("split")} />
        </main>
        <Footer />
      </div>
    </I18nProvider>
  );
}
