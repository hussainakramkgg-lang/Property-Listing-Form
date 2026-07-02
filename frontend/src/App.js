import { useEffect } from "react";

function App() {
  useEffect(() => {
    // Redirect root to the standalone Vue 2 + Vuetify 2 property listing app.
    window.location.replace("/property.html");
  }, []);

  return (
    <div
      data-testid="app-redirect"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        color: "#64748b",
        background: "#f4f6fb",
      }}
    >
      Loading Property Listing Studio…
    </div>
  );
}

export default App;
