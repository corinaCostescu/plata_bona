import { TimeSpentForm } from "./TimeSpentForm.jsx";
import { TimeSpentReport } from "./TimeSpentReport.jsx";

import "./index.css";

export default function App() {
  return (
    <main
      style={{
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif",
        lineHeight: 1.5,
        padding: 24,
      }}
    >
      <TimeSpentForm />
      <TimeSpentReport />
    </main>
  );
}
