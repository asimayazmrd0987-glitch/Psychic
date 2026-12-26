import { manual } from "./manual";
export function Guide() {
  return (
    <div className="manual">
      <h2>Player guide</h2>
      <p>
        For a quick round, open Night pursuit. Jump like a chess knight to
        collect every fingerprint, then land on the eye. Undo and redo are free.
        A star means you found a shortest path. Your current board saves after
        each jump. Each first win adds 10 XP.
      </p>
      <p>
        {" "}
        Choose Stages for a short mystery. Reveal three clues and test an
        answer. Hints are free and each first solve earns 10 XP.
      </p>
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
