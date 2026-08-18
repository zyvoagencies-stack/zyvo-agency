const rows = [
  { feature: 'Static posts', start: '12', grow: '12', scale: '16' },
  { feature: 'Reels', start: '4', grow: '8', scale: '12' },
  { feature: 'Content strategy', start: 'Basic', grow: '✓', scale: '✓' },
  { feature: 'Full management', start: '—', grow: '✓', scale: '✓' },
  { feature: 'Analytics', start: 'Basic', grow: 'Advanced', scale: 'Advanced' },
  { feature: 'Ads management', start: '—', grow: '—', scale: '✓' },
  { feature: 'Strategy call', start: '—', grow: '—', scale: 'Monthly' },
];

export default function Comparison() {
  return (
    <section className="comparison section">
      <div className="container-x">
        <div className="center-heading">
          <small>06 / QUICK COMPARISON</small>
          <h2>
            Find your <em>fit.</em>
          </h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>START</th>
                <th>GROW</th>
                <th>SCALE</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature}>
                  <td>{r.feature}</td>
                  <td>{r.start}</td>
                  <td>{r.grow}</td>
                  <td>{r.scale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
