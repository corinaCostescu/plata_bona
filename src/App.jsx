import { useState } from 'react';
import { TimeSpentForm } from './TimeSpentForm.jsx';
import { TimeSpentReport } from './TimeSpentReport.jsx';

import './index.css';

export default function App() {
  const [timeEntries, setTimeEntries] = useState([]);

  const handleAddEntry = (entry) => {
    setTimeEntries((prev) => [...prev, entry]); // append new entry
  };
 
  return (
    <main style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif', lineHeight: 1.5, padding: 24 }}>
     <TimeSpentForm />
     <TimeSpentReport />
    </main>
  )
}
