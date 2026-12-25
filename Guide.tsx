import { manual } from "./manual";
export function Guide() {
  return (
    <div className="manual">
      <h2>Player guide</h2>
      <small>Greyhaven · Spoiler free</small>
      {manual.map(([title, sub, img, rows, tip], i) => (
        <details key={i} open={i === 0}>
          <summary>
            0{i + 1}　{title}
          </summary>
          <p>{sub}</p>
          {rows.map(([key, body]) => (
            <div key={key}>
              <b>{key}</b>
              <p>{body}</p>
            </div>
          ))}
          <div className="paper">{tip}</div>
        </details>
      ))}
    </div>
  );
}
