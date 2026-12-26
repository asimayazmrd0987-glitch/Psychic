import { useState } from "react";
import {
  Fingerprint,
  Eye,
  Undo2,
  Redo2,
  RotateCcw,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  Check,
  LockKeyhole,
  Star,
  X,
} from "lucide-react";
import { boards, jumps, route, position, type Trail } from "./boards";
const names = [
  "First print",
  "Broken seal",
  "The courier",
  "Open window",
  "Quiet steps",
  "The decoy",
  "Ember street",
  "Dead letter",
  "The lodger",
  "Wax imprint",
  "Black carriage",
  "Last call",
  "Torn ticket",
  "False lead",
  "The witness",
  "Double take",
  "Night porter",
  "The forgery",
  "Cold comfort",
  "Missing hour",
  "Smoke trail",
  "Mirror room",
  "Twin alibis",
  "Second sight",
  "Crossfire",
  "The lookout",
  "The collector",
  "Blind alley",
  "The exchange",
  "Paper trail",
  "Red herring",
  "The informant",
  "Last ferry",
  "Cipher key",
  "The man inside",
  "Checkmate",
];
const bands = ["Easy", "Medium", "Hard"];
export function Knight() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
    >
      <path d="M8 43h32l-2-5H10zm4-8h24C40 17 31 8 21 6L15 2l1 9-11 14 6 5 11-7c-1 7-9 6-10 12ZM25 4q19 6 15 30 9-22-15-30Z" />
      <circle cx="18" cy="16" r="2" fill="#142129" />
    </svg>
  );
}
export function Pursuit({
  t,
  save,
  exit,
  art,
}: {
  t: Trail;
  save: () => void;
  exit: () => void;
  art: string[];
}) {
  const [list, L] = useState(false),
    [hint, H] = useState(-1),
    [note, N] = useState("");
  const { b, pos, mask } = position(t),
    i = t.level,
    band = Math.floor(i / 12),
    win = pos === b.goal,
    legal = win ? [] : jumps(b, pos, mask);
  const count = Object.keys(t.best).length,
    left = b.prints.filter((_, j) => !(mask & (1 << j))).length;
  const coord = (k: number) => "ABCDEFG"[k % b.n] + (b.n - Math.floor(k / b.n));
  function refresh() {
    H(-1);
    N("");
    if (position(t).pos === boards[t.level].goal)
      t.best[t.level] = Math.min(t.best[t.level] || Infinity, t.cursor);
    save();
  }
  function open(k: number) {
    if (k !== i || win) {
      t.level = k;
      t.path = [];
      t.cursor = 0;
    }
    L(false);
    refresh();
    window.scrollTo(0, 0);
  }
  function play(k: number) {
    if (win) return;
    if (!legal.includes(k)) {
      N(
        b.blocks.includes(k)
          ? "Blocked square. Jump over it."
          : k === b.goal && left
            ? "Collect every print before entering the eye."
            : "Move two squares straight and one sideways. Tap a marked square.",
      );
      return;
    }
    t.path = t.path.slice(0, t.cursor).concat(k);
    t.cursor++;
    refresh();
  }
  if (list)
    return (
      <main className="hunt map">
        <button className="bare" onClick={() => L(false)}>
          <ArrowLeft />
          Back to board
        </button>
        <h2>Night pursuit</h2>
        <small>{count} / 36 solved · ★ shortest path</small>
        {bands.map((s, j) => (
          <section key={s}>
            <h3>
              {s} · {5 + j} × {5 + j}
            </h3>
            <div className="levels">
              {boards.map(
                (v, k) =>
                  Math.floor(k / 12) === j && (
                    <button
                      className={k === i ? "sel" : ""}
                      key={k}
                      onClick={() => open(k)}
                    >
                      {k + 1}
                      {t.best[k] &&
                        (t.best[k] === v.par ? (
                          <Star fill="currentColor" />
                        ) : (
                          <Check />
                        ))}
                    </button>
                  ),
              )}
            </div>
          </section>
        ))}
      </main>
    );
  return (
    <main className="hunt">
      <div className="row between">
        <button className="bare" onClick={exit}>
          <ArrowLeft />
          Office
        </button>
        <button className="bare" onClick={() => L(true)}>
          <LayoutGrid />
          Boards · {count}/36
        </button>
      </div>
      <div
        className="huntTitle"
        style={{
          backgroundImage:
            "linear-gradient(90deg,#0d171ef7,#0d171ed1 38%,#0d171e30),url(" +
            art[band] +
            ")",
        }}
      >
        <small>
          {bands[band]}　/　Board {String(i + 1).padStart(2, "0")}
        </small>
        <h2>{names[i]}</h2>
      </div>
      <div className="metrics">
        <span>
          <Fingerprint />
          {b.prints.length - left}/{b.prints.length}
        </span>
        <span>
          Moves <strong>{t.cursor}</strong>
        </span>
        <span>
          <Star />
          Par {b.par}
        </span>
        {t.best[i] && <span>Best {t.best[i]}</span>}
      </div>
      <div className="gridFrame">
        <div
          className="huntGrid"
          style={{ gridTemplateColumns: "repeat(" + b.n + ",1fr)" }}
        >
          {Array.from({ length: b.n * b.n }, (_, k) => {
            const block = b.blocks.includes(k),
              print =
                b.prints.includes(k) && !(mask & (1 << b.prints.indexOf(k))),
              ok = legal.includes(k),
              goal = k === b.goal;
            const label =
              k === pos
                ? "Knight"
                : block
                  ? "Blocked"
                  : print
                    ? "Fingerprint"
                    : goal
                      ? left
                        ? "Locked eye"
                        : "Open eye"
                      : "Empty";
            return (
              <button
                key={k}
                data-square={k}
                aria-label={
                  coord(k) + " " + label + (ok ? " · legal move" : "")
                }
                onClick={() => play(k)}
                className={[
                  (Math.floor(k / b.n) + (k % b.n)) % 2 ? "dim" : "lit",
                  ok ? "legal" : "",
                  k === hint ? "hinted" : "",
                  block ? "blocked" : "",
                  k === pos
                    ? "knight"
                    : print
                      ? "print"
                      : goal
                        ? "eyeCell"
                        : "",
                ].join(" ")}
              >
                {k === pos ? (
                  <Knight />
                ) : block ? (
                  <X />
                ) : print ? (
                  <Fingerprint />
                ) : goal ? (
                  <>
                    <Eye />
                    {!!left && <LockKeyhole className="locked" />}
                  </>
                ) : ok ? (
                  <i />
                ) : t.path.slice(0, t.cursor).includes(k) ? (
                  <span>·</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
      {win ? (
        <div className="victory" role="status">
          <strong>
            {t.cursor === b.par ? "★ Perfect route" : "Trail solved"} ·{" "}
            {t.cursor} moves
          </strong>
          <button
            className="primary"
            onClick={() => {
              if (i < 35) open(i + 1);
              else if (count === 36) L(true);
              else open(boards.findIndex((_, k) => !t.best[k]));
            }}
          >
            {i < 35
              ? "Next board"
              : count === 36
                ? "All boards"
                : "Next unsolved"}{" "}
            <ArrowRight />
          </button>
        </div>
      ) : (
        <div role="status" className="mission">
          {note ||
            (hint >= 0
              ? "Hint · Jump to " + coord(hint)
              : left
                ? "Collect " +
                  (left === 1
                    ? "the fingerprint"
                    : left + " fingerprints in any order") +
                  ", then reach the eye."
                : "The eye is open. Land on it to finish.")}
        </div>
      )}
      <div className="moves">
        <button
          disabled={!t.cursor}
          onClick={() => {
            t.cursor--;
            refresh();
          }}
        >
          <Undo2 />
          Undo
        </button>
        <button
          disabled={t.cursor === t.path.length}
          onClick={() => {
            t.cursor++;
            refresh();
          }}
        >
          <Redo2 />
          Redo
        </button>
        <button
          disabled={win}
          onClick={() => {
            N("");
            H(route(b, pos, mask)[0]);
          }}
        >
          <Lightbulb />
          Hint
        </button>
        <button
          disabled={!t.path.length}
          onClick={() => {
            t.path = [];
            t.cursor = 0;
            refresh();
          }}
        >
          <RotateCcw />
          Restart
        </button>
      </div>
      <p className="teach">
        <Knight />
        Tap a marked square to jump in an L shape, two squares in one direction
        and one across. Jump over crosses. Match par to earn a star.
      </p>
    </main>
  );
}
