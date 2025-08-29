import { useSelector } from 'react-redux';

import './TimeSpentReport.css';

export const TimeSpentReport = () => {
    const timeEntries = useSelector((state) => state.timeEntries.entries);

    if (!timeEntries.length) return <div>No work time recorded yet.</div>;


    const HOURLY_RATE = 21;

    const calculatePayment = (hours, minutes) => {
        const h = Number(hours) || 0;
        const m = Number(minutes) || 0;
        const totalHours = h + m / 60;
        return (totalHours * HOURLY_RATE).toFixed(2); // round to 2 decimals
    };

      // Calculate totals
    const totals = timeEntries.reduce(
        (acc, entry) => {
            const h = Number(entry.timeSpan.hours) || 0;
            const m = Number(entry.timeSpan.minutes) || 0;
            acc.timeSpan.hours += h;
            acc.timeSpan.minutes += m;
            acc.payment += Number(calculatePayment(h, m));

            if (acc.timeSpan.minutes >= 60) {
                acc.timeSpan.hours += Math.floor(acc.timeSpan.minutes / 60);
                acc.timeSpan.minutes = acc.timeSpan.minutes % 60;
              }
            return acc;
        },
        { timeSpan: {
                hours: 0, 
                minutes: 0
            }, 
            payment: 0 
        }
    );

    return (
        <div className="report-container">
        <h2>Rezumat timp lucrat</h2>
        <table className="report-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Ore</th>
              <th>Minute</th>
              <th>Plata (lei) </th> 
            </tr>
          </thead>
          <tbody>
            {timeEntries.map((entry, index) => (
              <tr key={index}>
                <td>{entry.date}</td>
                <td>{entry.timeSpan?.hours}</td>
                <td>{entry.timeSpan?.minutes}</td>
                <td>{calculatePayment(entry.timeSpan?.hours, entry.timeSpan?.minutes)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
          <tr className="total-row">
            <td>Total</td>
            <td>{totals.timeSpan?.hours}</td>
            <td>{totals.timeSpan?.minutes}</td>
            <td>{totals.payment.toFixed(2)}</td>
          </tr>
          </tfoot>
        </table>
      </div>
    );
}