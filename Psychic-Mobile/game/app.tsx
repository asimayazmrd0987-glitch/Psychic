import { Knight, Pursuit } from "./Pursuit";
import { emptyTrail, validTrail } from "./boards";
import { Stages } from "./Stages";
import { QuestionBox } from "./QuestionBox";
import { trustOf, type Turn } from "./dialogue.ts";
import { Guide } from "./Guide";
import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  cases,
  claims,
  valid,
  Answer,
  Claim,
  Case,
  skills,
  ranks,
  ladder,
  hh,
  visits,
} from "./cases";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Volume2,
  VolumeX,
  Settings,
  Clock3,
  Users,
  FolderOpen,
  Fingerprint,
  ScanSearch,
  MessageSquareText,
  FolderSearch,
  Network,
  Scale,
  Lightbulb,
  X,
  Check,
  Plus,
  Minus,
  Search,
  Lock,
  Mic,
  Pin,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Calendar,
  Brain,
  Hourglass,
  FileText,
  MapPin,
  Star,
  Link,
  HelpCircle,
  AudioLines,
  ShieldCheck,
  Notebook,
  Save,
  Timer,
  FileCheck,
} from "lucide-react";
import { quicks, gym, daily, drills, variants } from "./extra";
declare const art: Record<string, string>;
const root = createRoot(document.getElementById("root")!),
  key = "psychic.1";
const blank = () => ({
  tab: 0,
  person: 0,
  found: [] as string[],
  chats: {} as Record<number, Turn[]>,
  talk: {} as Record<number, number[]>,
  answers: {} as Record<number, Answer>,
  notes: "",
  pairs: [] as string[][],
  pos: {} as Record<string, number[]>,
  hints: 0,
  fails: 0,
  alt: 5,
  rescue: false,
  done: false,
  score: 0,
  step: 0,
  last: "Case opened",
  secs: 0,
  timer: false,
  read: [] as string[],
  linked: false,
  marked: false,
  checkpoints: {} as Record<string, boolean>,
});
type Run = ReturnType<typeof blank>;
const initial = () => ({
  v: 1,
  trail: emptyTrail(),
  active: -1,
  runs: {} as Record<number, Run>,
  best: {} as Record<number, number>,
  finished: {} as Record<string, boolean>,
  stats: {} as Record<string, number[]>,
  sound: true,
  volume: 32,
  sfx: 40,
  voice: 0,
  large: false,
  contrast: false,
  reduce: false,
  story: false,
  letters: {} as Record<number, string>,
  logs: {} as Record<string, string>,
  day: "",
});
type SaveData = ReturnType<typeof initial>;
function parse(raw: string): SaveData {
  let d = JSON.parse(raw);
  if (d.v !== 1) throw Error();
  function check(a: any, b: any) {
    if (
      a === null ||
      typeof a !== typeof b ||
      Array.isArray(a) !== Array.isArray(b)
    )
      throw Error();
    if (typeof b === "object" && !Array.isArray(b))
      for (let k in b) check(a[k], b[k]);
  }
  d.trail ??= emptyTrail();
  if (!validTrail(d.trail)) throw Error();
  check(d, initial());
  for (let [id, r] of Object.entries<any>(d.runs)) {
    r.chats ??= {};
    check(r, blank());
    for (const [index, turns] of Object.entries<any>(r.chats)) {
      if (
        !Array.isArray(turns) ||
        turns.length > 120 ||
        !cases[Math.min(2, +id)]?.people[+index] ||
        turns.some(
          (t) =>
            !t ||
            typeof t.question !== "string" ||
            t.question.length > 320 ||
            typeof t.reply !== "string" ||
            t.reply.length > 550 ||
            typeof t.evidence !== "string" ||
            typeof t.topic !== "string" ||
            !["Guided", "AI", "AI · case line", "Offline"].includes(t.mode),
        )
      )
        throw Error();
    }
    if (
      !["0", "1", "2", "3"].includes(id) ||
      !cases[Math.min(2, +id)].people[r.person] ||
      ![5, 6].includes(r.alt) ||
      r.tab < 0 ||
      r.tab > 4
    )
      throw Error();
    if (
      r.step < 0 ||
      r.step >= cases[Math.min(+id, 2)].beats.length ||
      !Number.isInteger(r.step) ||
      !Number.isInteger(r.tab) ||
      r.hints < 0 ||
      r.hints > 3
    )
      throw Error();
    if (
      !r.found.every((x: string) =>
        cases[Math.min(2, +id)].items.some((c) => c[0] === x),
      )
    )
      throw Error();
    for (let a of Object.values<any>(r.answers))
      if (
        !Array.isArray(a.proof) ||
        a.proof.some((x: string) => !r.found.includes(x))
      )
        throw Error();
    for (let a of Object.values<any>(r.talk))
      if (
        !Array.isArray(a) ||
        a.some((x) => !Number.isInteger(x) || x < 0 || x > 6)
      )
        throw Error();
    let nodes = [
      ...r.found,
      ...cases[Math.min(2, +id)].people.map((_, n) => "@" + n),
    ];
    if (
      r.pairs.some(
        (x: any) =>
          !Array.isArray(x) || !nodes.includes(x[0]) || !nodes.includes(x[1]),
      )
    )
      throw Error();
    if (
      r.pairs.some(
        (x: string[]) =>
          !Array.isArray(x) || x.some((y) => typeof y !== "string"),
      )
    )
      throw Error();
  }
  if (
    ![d.sfx, d.volume, d.voice].every(
      (x) => Number.isFinite(x) && x >= 0 && x <= 100,
    )
  )
    throw Error();
  if (d.active !== -1 && !d.runs[d.active]) throw Error();
  return d;
}
let warning = "",
  data = initial();
try {
  let raw = localStorage.getItem(key);
  if (raw) data = parse(raw);
} catch {
  try {
    data = parse(localStorage.getItem(key + ".bak")!);
    warning = "Recovered the last good save.";
  } catch {
    warning = "Save unavailable. Check storage or export progress in Settings.";
  }
}
let page = "Office",
  modal = "",
  i = -1,
  r: Run,
  c: Case,
  selected = "",
  msg = "",
  msgId: any,
  playing = false,
  focusBefore: any,
  activity = "",
  act: any = {},
  running = false;
let music = new Audio(art.score);
music.loop = true;
let ctx: AudioContext;
function sound() {
  music.volume = data.volume / 100;
  if (!data.sound) {
    music.pause();
    window.speechSynthesis?.cancel();
    return;
  }
  music.play().catch(() => {});
  try {
    ctx ??= new AudioContext();
    let o = ctx.createOscillator(),
      g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.value = 340;
    o.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.06);
    g.gain.value = (0.075 * data.sfx) / 100;
    g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.07);
    o.start();
    o.stop(ctx.currentTime + 0.07);
  } catch {}
}
function save() {
  try {
    let raw = localStorage.getItem(key);
    if (raw && !warning) localStorage.setItem(key + ".bak", raw);
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    warning = "Storage full or unavailable. Export progress in Settings.";
  }
}
const xp = () =>
  Object.keys(data.trail.best).length * 10 +
  Object.entries(data.best).reduce(
    (v, [k, n]) => v + n + ([25, 50, 100, 0][+k] || 0),
    0,
  ) +
  Object.keys(data.finished).reduce(
    (v, k) =>
      v +
      (k.startsWith("daily")
        ? 5
        : k.startsWith("quick") || k.startsWith("stage")
          ? 10
          : 0),
    0,
  );
const rank = () => ladder.reduce((a: number, n, i) => (xp() >= n ? i : a), 0);
function draw() {
  document.body.className =
    (data.large ? "large " : "") +
    (data.contrast ? "contrast " : "") +
    (data.reduce ? "reduce" : "");
  root.render(<App />);
}
function update() {
  save();
  draw();
}
function toast(t: string) {
  msg = t;
  clearTimeout(msgId);
  msgId = setTimeout(() => {
    msg = "";
    draw();
  }, 4400);
  draw();
}
function pop(m = "") {
  if (m && !modal) focusBefore = document.activeElement;
  modal = m;
  playing = false;
  msg = "";
  draw();
  if (!m) {
    let before = focusBefore;
    focusBefore = null;
    setTimeout(() => before?.focus({ preventScroll: true }), 40);
  }
}
function go(p: string) {
  page = p;
  activity = "";
  pop();
  window.scrollTo(0, 0);
  update();
}
function start(n: number, story = false, restart = false) {
  if (restart || !data.runs[n]) data.runs[n] = blank();
  data.story = story;
  data.active = i = n;
  r = data.runs[n];
  c = cases[Math.min(2, n)];
  go("Investigation");
  if (r.done) pop("Reconstruction");
}
let viewState = new WeakMap<
  Run,
  { zoom: number; top: number[]; scroll: number; query: string }
>();
function view() {
  if (!viewState.has(r))
    viewState.set(r, { zoom: 1, top: [], scroll: 0, query: "" });
  return viewState.get(r)!;
}
function tab(t: number) {
  if (!modal) view().top[r.tab] = window.scrollY;
  r.tab = t;
  pop();
  update();
  requestAnimationFrame(() => window.scrollTo(0, view().top[t] || 0));
}
function metric(k: string, skill: number, ok: boolean) {
  if (!data.stats[k]) data.stats[k] = [skill, +ok];
  save();
}
function collect(id: string) {
  if (!r.found.includes(id)) {
    r.found.push(id);
    r.last = "Recorded " + item(id)[1];
    toast(r.last);
  }
  update();
}
const item = (id: string) => c.items.find((x) => x[0] === id)!;
const known = (id: string) => r.found.includes(id);
const inspect = (id: string) => {
  selected = id;
  pop("Exhibit");
};
const solved = () => cases.filter((_, n) => data.best[n] != null).length;
const levels = ["Easy", "Medium", "Hard"];
const num = (n: number) => "0" + (n + 1);
const tabs = ["Scene", "Interviews", "Evidence", "Mind Palace", "Deduction"];
const icons = [ScanSearch, MessageSquareText, FolderSearch, Network, Scale];
const day = (offset = 0) =>
  new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
const eye = (
  <svg
    className="logo"
    viewBox="0 0 82 54"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M3 27Q41 -5 79 27Q41 59 3 27ZM9 19Q41 -6 73 19M9 35Q41 60 73 35" />
    {[14, 10.5, 7, 3].map((v) => (
      <circle
        key={v}
        cx="41"
        cy="27"
        r={v}
        fill={v === 3 ? "currentColor" : "none"}
      />
    ))}
    <path d="M41 0v6m0 42v6M30 2l2 5m18 0 2-5M30 52l2-5m18 0 2 5" />
  </svg>
);
function Header() {
  return (
    <header>
      <div className="wrap row">
        <button className="brand" onClick={() => go("Office")}>
          {eye}PSYCHIC
        </button>
        <nav>
          {["Office", "Case Files", "Stages", "Challenges", "Archives"].map(
            (n) => (
              <button
                className={page === n ? "active" : ""}
                key={n}
                onClick={() => go(n)}
              >
                {n}
              </button>
            ),
          )}
        </nav>
        <div className="tools row">
          <button
            className="icon"
            aria-label={data.sound ? "Mute sound" : "Enable sound"}
            onClick={() => {
              data.sound = !data.sound;
              sound();
              update();
            }}
          >
            {data.sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            className="icon"
            aria-label="Settings"
            onClick={() => pop("Settings")}
          >
            <Settings />
          </button>
          <button
            className="profile"
            aria-label="Detective profile"
            onClick={() => pop("Detective profile")}
          >
            <Fingerprint />
            <span>
              {ranks[rank()]}
              <small>{xp()} XP</small>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
function Cards() {
  return (
    <div className="cards">
      {cases.map((x, n) => (
        <button
          key={n}
          className="case"
          onClick={() => {
            i = n;
            c = x;
            pop("Case file");
          }}
        >
          <img src={art["c" + n]} alt="" />
          <div className="row between">
            <small>Case {num(n)}</small>
            <span className={"level l" + n}>
              <b /> {x.level}
            </span>
          </div>
          <div className="cardbottom">
            <h3>{x.title}</h3>
            <div className="meta row">
              <Clock3 />
              {x.time} min <em />
              <Users />
              {x.people.length} suspects
            </div>
          </div>
          <span className="round">
            <ArrowUpRight />
          </span>
          {data.runs[n] && (
            <div
              className="progress"
              style={{
                width:
                  (data.runs[n].done
                    ? 100
                    : Math.max(
                        5,
                        (90 * data.runs[n].found.length) / x.items.length,
                      )) + "%",
              }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
function Office() {
  let last = data.active,
    run = data.runs[last],
    resume = run && !run.done,
    next = cases.findIndex((_, n) => data.best[n] == null);
  return (
    <>
      <div
        className="backdrop"
        style={{ backgroundImage: "url(" + art.office + ")" }}
      />
      <main className="wrap home">
        <div className="hero">
          <div className="kicker">Greyhaven detective office</div>
          <h1>PSYCHIC</h1>
          <p>Everyone leaves a clue. Even when they lie.</p>
          <div className="row actions">
            <button
              className="primary"
              onClick={() =>
                resume
                  ? start(last, data.story)
                  : next < 0
                    ? go("Challenges")
                    : start(next, true)
              }
            >
              {resume
                ? "Continue investigation"
                : next < 0
                  ? "Explore challenges"
                  : "Start investigation"}
              <ArrowRight />
            </button>
            <button className="bare" onClick={() => pop("How to play")}>
              <BookOpen /> How to play
            </button>
          </div>
          {resume && (
            <small className="resume">
              Case {num(Math.min(last, 2))} · {cases[Math.min(2, last)].title} ·{" "}
              {run.found.length} clues
            </small>
          )}
        </div>
        <button className="pursuitCard" onClick={() => go("Pursuit")}>
          <Knight />
          <span>
            Night pursuit
            <small>
              Chess puzzles · {Object.keys(data.trail.best).length} / 36 solved
            </small>
          </span>
          <ArrowRight />
        </button>
        <button className="line trail" onClick={() => go("Stages")}>
          <span>24 short mysteries</span>
          <span className="row">
            {
              Object.keys(data.finished).filter((k) => k.startsWith("stage"))
                .length
            }{" "}
            / 24 <ArrowRight />
          </span>
        </button>{" "}
        <div className="row section">
          <FolderOpen />
          <h2>Case Files</h2>
          <hr />
          <small>{solved()} / 3 solved</small>
        </div>
        <Cards />
      </main>
    </>
  );
}
function Library() {
  let archive = page === "Archives";
  return (
    <main className="wrap inside">
      <div className="kicker">Greyhaven · Major crimes</div>
      <h2>{page}</h2>
      <p>
        {archive
          ? "Review field notes and replay closed investigations."
          : "Investigate in any order or follow Detective Hale through three linked cases."}
      </p>
      {!archive && (
        <>
          <button
            className="primary"
            onClick={() =>
              start(
                Math.max(
                  0,
                  cases.findIndex((_, j) => data.best[j] == null),
                ),
                true,
              )
            }
          >
            <Play /> Story mode
          </button>
          <p className="muted">
            Contains non-graphic homicide and confinement.
          </p>
          <Cards />
        </>
      )}
      {archive && Object.keys(data.runs).length === 0 && (
        <button className="primary" onClick={() => go("Case Files")}>
          Open first case <ArrowRight />
        </button>
      )}
      {Object.entries(data.runs).map(([id, x]) => (
        <div className="box" key={id}>
          <div className="row between flow">
            <h3>
              {id === "3" ? "Impossible · " : ""}
              {cases[Math.min(+id, 2)].title}
            </h3>
            <small>
              {x.done ? "Closed" : "Open"} · {x.found.length} clues · {x.fails}{" "}
              errors · {x.hints} hints · Best {data.best[+id] ?? "—"}
            </small>
          </div>
          <p>{x.last}</p>
          {archive && <p className="note">{x.notes}</p>}
          <div className="row flow">
            <button onClick={() => start(+id)}>
              {x.done ? "Replay reconstruction" : "Resume"}
              <ArrowRight />
            </button>
            {x.done && (
              <button
                onClick={() => {
                  start(+id);
                  pop();
                }}
              >
                Review file
              </button>
            )}
            <button
              onClick={() => {
                if (
                  confirm(
                    "Replace this investigation and its notes? Best scores are retained.",
                  )
                )
                  start(+id, false, true);
              }}
            >
              <RotateCcw />
              Restart
            </button>
          </div>
        </div>
      ))}
      {solved() === 3 && (
        <button onClick={() => launch("mirror")}>
          Open final envelope · The Mirror
        </button>
      )}
    </main>
  );
}
function App() {
  return (
    <div
      onClickCapture={(e) => {
        if ((e.target as Element).closest("button")) sound();
      }}
    >
      {page !== "Pursuit" && <Header />}
      {warning && <div className="warning">{warning}</div>}
      {page === "Office" ? (
        <Office />
      ) : page === "Pursuit" ? (
        <Pursuit
          t={data.trail}
          save={update}
          exit={() => go("Office")}
          art={[art.c0, art.c1, art.c2]}
        />
      ) : page === "Stages" ? (
        <Stages
          images={[art.c0, art.c1, art.c2]}
          done={data.finished}
          finish={(id) => {
            if (!data.finished[id]) toast("Stage solved · +10 XP");
            data.finished[id] = true;
            update();
          }}
          exit={() => go("Office")}
        />
      ) : page === "Investigation" ? (
        <Game />
      ) : page === "Challenges" ? (
        <Challenges />
      ) : (
        <Library />
      )}
      {modal ? (
        <Modal key={modal} />
      ) : (
        msg && (
          <div role="status" className="toast">
            {msg}
          </div>
        )
      )}
    </div>
  );
}
function Game() {
  const View = [Scene, Interview, Evidence, Board, Report][r.tab];
  return (
    <main className="wrap work">
      <div className="row between flow">
        <button className="bare" onClick={() => go("Office")}>
          <ArrowLeft /> Office
        </button>
        <small>
          {i === 3 ? "Impossible" : c.level} · {r.found.length}/{c.items.length}{" "}
          clues {r.timer && <span id="timer" />}
        </small>
        <div className="row">
          <button className="bare" onClick={() => pop("Field notes")}>
            <Notebook /> Notes
          </button>
          {i !== 3 && (
            <button className="bare" onClick={() => pop("Hints")}>
              <Lightbulb />
              Hints
            </button>
          )}
        </div>
      </div>
      <h2>{c.title}</h2>
      <div className="tabs">
        {tabs.map((t, j) => {
          let Icon = icons[j];
          return (
            <button
              className={j === r.tab ? "active" : ""}
              key={j}
              onClick={() => tab(j)}
            >
              <Icon />
              {t}
            </button>
          );
        })}
      </div>
      {r.done && (
        <button className="gold" onClick={() => pop("Reconstruction")}>
          Case closed · Review outcome <ArrowRight />
        </button>
      )}
      {!r.done && (
        <details className="help">
          <summary>What should I do next?</summary>
          <p>
            {
              [
                "Inspect the numbered objects, then choose Record evidence. The scene index lists any locked leads. Next, interview each person.",
                "Ask where they were and what they were worried about. Follow up or attach a collected record. Check Evidence for any missing accounts.",
                "Open a missing record to find its source. Take two related records to Mind Palace.",
                "Select two cards, choose a relationship and test the link. Revisit Scene for new leads or open Deduction.",
                "Choose an answer and citations for each claim. Check draft is free. File your report when the evidence supports every claim.",
              ][r.tab]
            }
          </p>
          <button
            onClick={() => (r.tab === 4 ? pop("How to play") : tab(r.tab + 1))}
          >
            {tabs[r.tab + 1] || "Open guide"}
            <ArrowRight />
          </button>
        </details>
      )}
      <View key={i + "-" + r.tab} />
    </main>
  );
}
function available(id: string) {
  const p = item(id)[4];
  return known(id) || !p || known(p) || (p === "link" && r.linked);
}
function Scene() {
  let [zoom, changeZoom] = useState(view().zoom);
  function z(n: number) {
    changeZoom(n);
    view().zoom = n;
  }
  useEffect(() => {
    let p = document.querySelector(".pan")!;
    p.scrollLeft = view().scroll;
  }, []);
  let dots = [
    [
      [53, 74],
      [23, 70],
      [73, 76],
      [90, 32],
      [10, 53],
      [40, 60],
      [65, 55],
      [32, 83],
    ],
    [
      [56, 78],
      [11, 46],
      [87, 30],
      [26, 64],
      [45, 35],
      [80, 68],
      [67, 83],
      [39, 68],
    ],
    [
      [7, 50],
      [27, 36],
      [91, 41],
      [62, 46],
      [75, 62],
      [43, 34],
      [55, 71],
      [30, 75],
    ],
  ][Math.min(i, 2)];
  return (
    <div className="split">
      <div>
        <div className="scene">
          <div
            className="pan"
            onScroll={(e) => (view().scroll = e.currentTarget.scrollLeft)}
          >
            <div className="photo" style={{ width: zoom * 100 + "%" }}>
              <img src={art["c" + Math.min(i, 2)]} alt={c.site} />
              {c.items
                .filter((x) => x[4] !== "talk")
                .map(([id, name], j) => (
                  <button
                    key={id}
                    aria-label={"Inspect " + name}
                    title={name}
                    style={{ left: dots[j][0] + "%", top: dots[j][1] + "%" }}
                    className={
                      "dot " +
                      (known(id) ? "got" : !available(id) ? "locked" : "")
                    }
                    onClick={() => inspect(id)}
                  >
                    {known(id) ? <Check /> : !available(id) ? <Lock /> : j + 1}
                  </button>
                ))}
            </div>
          </div>
          <div className="row between strip">
            <small>
              <MapPin /> {c.site}
            </small>
            <div className="row">
              <button
                aria-label="Zoom out"
                onClick={() => z(Math.max(1, zoom - 0.5))}
              >
                <Minus />
              </button>
              <button
                aria-label="Zoom in"
                onClick={() => z(Math.min(3, zoom + 0.5))}
              >
                <Plus />
              </button>
            </div>
          </div>
        </div>
        <div className="box">
          <small>Briefing · Det. Ren Hale</small>
          <p>{c.brief}</p>
          {i === 0 && (
            <button
              className="quote"
              onClick={() => {
                r.person = 0;
                tab(1);
              }}
            >
              <img src={art.p0} alt="" />
              “I heard him toast the bride at quarter past. Ask anyone.”
              <ChevronRight />
            </button>
          )}
          {i === 0 && !known("A1") && (
            <p className="muted">
              Hale sets down a cracked watch. Try marker 1, check the glass or
              ask Ada what she heard.
            </p>
          )}
          {i === 1 && (
            <button onClick={() => tab(4)}>
              {r.rescue ? "Lena is safe" : "Dispatch help"} <ArrowRight />
            </button>
          )}
          {i >= 2 && (
            <button onClick={() => tab(4)}>
              Align clocks <Clock3 />
            </button>
          )}
        </div>
      </div>
      <div className="box list">
        <small>Scene index</small>
        {c.items
          .filter((x) => x[4] !== "talk")
          .map(([id, name], j) => (
            <button className="line" key={id} onClick={() => inspect(id)}>
              <span>
                {known(id) ? <Check /> : available(id) ? num(j) : <Lock />}
              </span>
              {name}
              <ChevronRight />
            </button>
          ))}
        <button className="gold" onClick={() => tab(1)}>
          Interview suspects
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}

function Exhibit() {
  let [step, set] = useState(0),
    [deadbolt, d] = useState(false),
    [shut, s] = useState(false);
  const [id, name, action, fact, p] = item(selected);
  const show = known(id) || step > 0;
  return (
    <>
      <small>
        {p === "talk" ? "Reported" : "Observed"} · {c.site}
      </small>
      <h2>{name}</h2>
      {id === "A1" && <Watch flip={show} />}
      {id === "C3" && (
        <div className="box">
          <p>
            Latch {shut ? "engaged" : "open"} · Deadbolt{" "}
            {deadbolt ? "on" : "off"}
          </p>
          <div className="row flow">
            <button onClick={() => !deadbolt && s(!shut)}>
              {shut ? "Use key" : "Pull shut"}
            </button>
            <button
              onClick={() => {
                s(true);
                d(!deadbolt);
              }}
            >
              Toggle deadbolt inside
            </button>
          </div>
        </div>
      )}
      {show && <p className="paper">{fact}</p>}
      {show && id === "B7" && <SoundMap />}
      {show && id === "C6" && (
        <>
          <p>20:40 & 22:15 · Frame {step + 1}</p>
          {["Rehearsal", "Broadcast"].map((n) => (
            <div className="line" key={n}>
              {n} ·{" "}
              {
                [
                  "I would never—",
                  "Pen slips",
                  "First bounce",
                  "Second bounce",
                ][step % 4]
              }
            </div>
          ))}
          <button onClick={() => set(step + 1)}>Next paired frame</button>
        </>
      )}
      {!available(id) ? (
        <p>
          {p === "link"
            ? "Test the source of Mara’s message in Mind Palace against another account or a travel record."
            : p === "talk"
              ? action
              : "First examine " + item(p!)[1] + "."}
        </p>
      ) : !show ? (
        <button
          className="primary"
          onClick={() => {
            set(1);
            if (!r.read.includes(id)) r.read.push(id);
            update();
          }}
        >
          <Search />
          {action}
        </button>
      ) : !known(id) ? (
        <button
          className="primary"
          onClick={() => {
            pop();
            collect(id);
          }}
        >
          <Pin /> Record evidence
        </button>
      ) : (
        <button onClick={() => tab(3)}>
          Compare in Mind Palace <Network />
        </button>
      )}
    </>
  );
}
function Interview() {
  const j = r.person,
    w = c.people[j],
    hist = r.talk[j] || [],
    trust = trustOf(hist);

  const [proof, set] = useState("");
  let qs = [
    "Walk me through your evening.",
    w[5],
    "… Wait in silence.",
    w[8],
    "We have a witness who contradicts you.",
    "I’m sorry. Let’s start again.",
    "Tell me more about that.",
  ];
  let replies = [
    w[4],
    w[6],
    "… " + w[6],
    w[9],
    "Then speak to them. I’m done here.",
    "All right. Ask me something specific.",
    w[9],
  ];
  let turns: Turn[] =
    r.chats[j] ??
    hist.map((k) => ({
      question: qs[k],
      reply: replies[k],
      evidence: k === 3 ? w[7] : "",
      mode: "Guided",
      topic: [
        "timeline",
        "private",
        "private",
        "record",
        "bluff",
        "apology",
        "followup",
      ][k],
    }));
  function ask(k: number) {
    if (k === 3 && proof !== w[7]) {
      metric("talk" + i + "-" + j, 4, false);
      toast(
        "“What does that have to do with me?” Try a record tied to this account.",
      );
      return;
    }
    finish(
      {
        question: qs[k],
        reply: replies[k],
        evidence: k === 3 ? proof : "",
        mode: "Guided",
        topic: [
          "timeline",
          "private",
          "private",
          "record",
          "bluff",
          "apology",
          "followup",
        ][k],
      },
      k,
    );
    set("");
  }
  function finish(turn: Turn, k: number) {
    const before = turns;
    if (k === 3 && !hist.includes(0) && w[10] === "A8")
      turn = { ...turn, reply: w[4] + " " + turn.reply };
    r.chats[j] = [...before, turn].slice(-120);
    if (k >= 0)
      r.talk[j] = Array.from(new Set([...hist, ...(k === 3 ? [0] : []), k]));
    r.last = "Interviewed " + w[0];
    if (w[10] && (k === 3 || k === 6 || (w[10] === "A8" && k === 0)))
      collect(w[10]);
    if (k === 3 || k === 6) {
      r.checkpoints[j] = true;
      metric("talk" + i + "-" + j, 4, true);
    }
    if (data.sound && data.voice && "speechSynthesis" in window) {
      speechSynthesis.cancel();
      let u = new SpeechSynthesisUtterance(turn.reply);
      u.volume = data.voice / 100;
      speechSynthesis.speak(u);
    }
    update();
  }
  return (
    <div className="split reverse">
      <div className="box list">
        <small>People of interest</small>
        {c.people.map((person, n) => (
          <button
            key={n}
            className={"line " + (j === n ? "chosen" : "")}
            onClick={() => {
              r.person = n;

              set("");
              update();
            }}
          >
            <img className="avatar" src={art["p" + person[2]]} alt="" />
            <span>
              {person[0]}
              <small>{person[1]}</small>
            </span>
            {r.checkpoints[n] ? <Check /> : <ChevronRight />}
          </button>
        ))}
      </div>
      <div className="box">
        <div className="row">
          <img className="portrait" alt="" src={art["p" + w[2]]} />
          <div>
            <small>
              {w[1]} ·{" "}
              {trust < 0 ? "Guarded" : trust ? "Receptive" : "Reserved"}
            </small>
            <h3>{w[0]}</h3>
            <p className="speech">“{w[3]}”</p>
          </div>
        </div>
        <QuestionBox
          key={j}
          person={j}
          caseId={Math.min(i, 2)}
          found={r.found}
          history={hist}
          turns={turns}
          proof={proof}
          setProof={set}
          labels={r.found.map((id) => item(id)[1])}
          onReply={finish}

          guide={() => pop("How to play")}
          challenge={trust >= 0 ? () => ask(3) : undefined}
        />
        <small>Guided questions</small>
        <div className="choices">
          {(trust < 0 ? [5] : [0, 1, 2, 6, 4])
            .filter(
              (k) =>
                !hist.includes(k) &&
                (k !== 6 ||
                  (hist.includes(0) && trust > 0 && !hist.includes(3))) &&
                (k !== 4 || !r.checkpoints[j]),
            )
            .map((k) => (
              <button key={k} onClick={() => ask(k)}>
                {k === 4 ? "Bluff · " : ""}
                {qs[k]}
                <ChevronRight />
              </button>
            ))}
        </div>
        {r.checkpoints[j] && <small>Follow-up recorded</small>}
      </div>
    </div>
  );
}
function Evidence() {
  let [query, set] = useState(view().query);
  return (
    <>
      <div className="row flow between">
        <input
          aria-label="Search evidence"
          placeholder="Search evidence…"
          value={query}
          onChange={(e) => {
            set(e.target.value);
            view().query = e.target.value;
          }}
        />
        <button onClick={() => tab(3)}>
          Build connections <Network />
        </button>
      </div>
      <div className="grid">
        {c.items
          .filter((x) =>
            (x[1] + (known(x[0]) ? x[3] : ""))
              .toLowerCase()
              .includes(query.toLowerCase()),
          )
          .map(([id, name, action, fact, p]) => (
            <button
              className="box exhibit"
              key={id}
              onClick={() =>
                known(id)
                  ? inspect(id)
                  : p === "talk"
                    ? ((r.person = c.people.findIndex((w) => w[10] === id)),
                      tab(1))
                    : inspect(id)
              }
            >
              <small>
                {known(id)
                  ? p === "talk"
                    ? "Reported"
                    : "Observed"
                  : "Uncollected"}
              </small>
              <h3>{name}</h3>
              {known(id) ? fact : p === "talk" ? action : "Examine in scene"}
              <ChevronRight />
            </button>
          ))}
      </div>
    </>
  );
}
function Notes() {
  return (
    <textarea
      aria-label="Field notes"
      placeholder="What else could explain it? Write a theory…"
      defaultValue={r.notes}
      onChange={(e) => {
        r.notes = e.target.value;
        save();
      }}
    />
  );
}
function Board() {
  let [a, A] = useState(""),
    [b, B] = useState(""),
    [rel, R] = useState("Compare"),
    [why, W] = useState(""),
    [zoom, Z] = useState(1);
  let drag = useRef<any>(null),
    [undo, U] = useState<string[][] | null>(null);
  let nodes = [...r.found, ...c.people.map((w, n) => "@" + n)];
  let label = (id: string) =>
    id.startsWith("@") ? c.people[+id.slice(1)][0] : item(id)[1];
  let pos = (id: string) =>
    r.pos[id] || [
      20 + (nodes.indexOf(id) % 4) * 178,
      20 + Math.floor(nodes.indexOf(id) / 4) * 108,
    ];
  function choose(id: string) {
    if (!a || b) {
      A(id);
      B("");
    } else if (a !== id) B(id);
  }
  function test() {
    let pair = [a, b].sort().join(" "),
      is = (x: string) => pair === x.split(" ").sort().join(" ");
    let ok = c.links.some(is);
    if ((is("B1 B2") || is("B1 B3")) && !r.linked) {
      r.linked = true;
      toast("Request approved. Desk dictation is now available in Scene.");
    } else
      toast(
        ok
          ? "These records can be checked against each other. Your interpretation is saved."
          : "Hypothesis saved. No independent check established.",
      );
    metric("link" + i + pair, 3, ok);
    if (ok) r.marked = true;
    U(r.pairs);
    r.pairs = [...r.pairs, [a, b, rel, why]];
    W("");
    update();
  }
  return (
    <>
      <div className="row between flow">
        <p>Select two cards to compare. Drag to arrange.</p>
        <div className="row">
          <button
            aria-label="Zoom out"
            onClick={() => Z(Math.max(0.5, zoom - 0.25))}
          >
            <Minus />
          </button>
          <button
            aria-label="Zoom in"
            onClick={() => Z(Math.min(2, zoom + 0.25))}
          >
            <Plus />
          </button>
        </div>
      </div>
      <div className="canvas">
        <div
          style={{
            width: 760 * zoom,
            height:
              Math.max(280, Math.ceil(nodes.length / 4) * 108 + 60) * zoom,
          }}
        >
          <div className="pins" style={{ transform: "scale(" + zoom + ")" }}>
            <svg width="760" height="630">
              {r.pairs.map(([x, y], n) => (
                <line
                  key={n}
                  stroke={["#dfab67", "#d76255", "#7bb4ba"][n % 3]}
                  strokeWidth="2"
                  x1={pos(x)[0] + 76}
                  x2={pos(y)[0] + 76}
                  y1={pos(x)[1] + 36}
                  y2={pos(y)[1] + 36}
                />
              ))}
            </svg>
            {nodes.map((id) => (
              <button
                className={"pin " + ([a, b].includes(id) ? "sel" : "")}
                key={id}
                style={{ left: pos(id)[0], top: pos(id)[1] }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drag.current = [e.clientX, e.clientY, ...pos(id)];
                }}
                onPointerMove={(e) => {
                  let v = drag.current;
                  if (!v || !e.currentTarget.hasPointerCapture(e.pointerId))
                    return;
                  let dx = (e.clientX - v[0]) / zoom,
                    dy = (e.clientY - v[1]) / zoom;
                  if (Math.abs(dx) + Math.abs(dy) > 4) {
                    v[4] = 1;
                    r.pos[id] = [
                      Math.max(0, Math.min(595, v[2] + dx)),
                      Math.max(
                        0,
                        Math.min(
                          Math.ceil(nodes.length / 4) * 108 - 30,
                          v[3] + dy,
                        ),
                      ),
                    ];
                    draw();
                  }
                }}
                onPointerUp={() => save()}
                onClick={(e) => {
                  if (!e.detail || !drag.current?.[4]) choose(id);
                  drag.current = null;
                }}
              >
                {id[0] === "@" ? (
                  <img
                    className="avatar"
                    src={art["p" + c.people[+id[1]][2]]}
                    alt=""
                  />
                ) : (
                  <Pin />
                )}
                {label(id)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="box">
        <small>Compare sources</small>
        <div className="pair">
          {[a, b].map((id, n) => (
            <div key={n}>
              <select
                aria-label={"Source " + (n + 1)}
                value={id}
                onChange={(e) => (n ? B : A)(e.target.value)}
              >
                <option value="">Choose a card</option>
                {nodes.map((x) => (
                  <option key={x} value={x}>
                    {label(x)}
                  </option>
                ))}
              </select>
              <p>{id && (id[0] === "@" ? c.people[+id[1]][3] : item(id)[3])}</p>
            </div>
          ))}
        </div>
        <div className="row flow">
          <select
            aria-label="Relationship"
            value={rel}
            onChange={(e) => R(e.target.value)}
          >
            {[
              "Compare",
              "Supports",
              "Contradicts",
              "Same source",
              "Before",
              "After",
              "Unrelated",
            ].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <input
            placeholder="Reason (optional)"
            value={why}
            onChange={(e) => W(e.target.value)}
          />
          <button
            className="primary"
            disabled={!a || !b || a === b}
            onClick={test}
          >
            Test link
          </button>
        </div>
        {r.pairs.map(([x, y, t, w], n) => (
          <div className="row between line" key={n}>
            <span>
              {label(x)} · {t} · {label(y)} {w && "— " + w}
            </span>
            <button
              aria-label="Delete link"
              onClick={() => {
                U(r.pairs);
                r.pairs = r.pairs.filter((_, j) => n !== j);
                update();
              }}
            >
              <Trash2 />
            </button>
          </div>
        ))}
        {undo && (
          <button
            onClick={() => {
              r.pairs = undo;
              U(null);
              update();
            }}
          >
            Undo
          </button>
        )}
      </div>
      <Notes />
    </>
  );
}

function Watch({ flip }: { flip: boolean }) {
  return (
    <div
      className={"watch " + (flip ? "turned" : "")}
      aria-label={flip ? "Repair ticket 441" : "Watch stopped at 21:17"}
    >
      {flip ? (
        <div>№ 441</div>
      ) : (
        <svg viewBox="0 0 150 150" aria-hidden="true" width="100%">
          {Array.from({ length: 60 }, (_, n) => (
            <path
              key={n}
              d={"M75 5v" + (n % 5 ? 3 : 7)}
              stroke="#473a23"
              transform={"rotate(" + n * 6 + " 75 75)"}
            />
          ))}
          {Array.from({ length: 12 }, (_, n) => (
            <text
              key={n}
              fontFamily="Georgia"
              fontSize="14"
              fill="#38301d"
              textAnchor="middle"
              x={75 + 51 * Math.sin((n * Math.PI) / 6)}
              y={80 - 51 * Math.cos((n * Math.PI) / 6)}
            >
              {n || 12}
            </text>
          ))}
          <path
            d="M75 80V40"
            stroke="#36240e"
            strokeWidth="5"
            transform="rotate(278.5 75 75)"
          />
          <path
            d="M75 83V23"
            stroke="#2d2119"
            strokeWidth="3"
            transform="rotate(102 75 75)"
          />
          <circle cx="75" cy="75" r="5" fill="#6d4830" />
          <path
            d="M53 1l19 35-1 20 14 22 -5 15 16 23-3 29M71 55l-12 3-22-17-23 7"
            stroke="#594a3390"
            fill="none"
          />
        </svg>
      )}
    </div>
  );
}
function SoundMap() {
  let [bell, B] = useState(false),
    [lift, L] = useState(false);
  return (
    <div className="box">
      <small>Annex · Sound ranges</small>
      <p>Toggle the two sound sources. Where could Lena hear them both?</p>
      <div className="row flow">
        <button
          aria-pressed={bell}
          className={bell ? "sel" : ""}
          onClick={() => B(!bell)}
        >
          Double bell
        </button>
        <button
          aria-pressed={lift}
          className={lift ? "sel" : ""}
          onClick={() => L(!lift)}
        >
          Freight lift
        </button>
      </div>
      <div className="rooms">
        {[1, 2, 3, 4].map((n) => (
          <div key={n}>
            Room {n}
            <div className="row flow">
              {bell && n % 2 === 0 && <small>Bell</small>}
              {lift && [1, 4].includes(n) && <small>Lift</small>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function ClockLab() {
  let [minute, M] = useState(1315);
  let offset = [-12, 12, 0][r.answers[0]?.choice ?? -1];
  if (!known("C2"))
    return <p>Record the corridor film to load the dual timeline.</p>;
  return (
    <div className="box">
      <small>Corridor · Camera → city</small>
      <p>
        Choose a correction in claim 01, then drag the city clock to compare the
        visits.
      </p>
      <div className="row between">
        <small>City {hh(minute)}</small>
        <small>Film {offset == null ? "—" : hh(minute - offset)}</small>
      </div>
      <input
        type="range"
        aria-label="City time"
        value={minute}
        min={1300}
        max={1350}
        onChange={(e) => M(+e.target.value)}
        style={{ width: "100%" }}
      />
      {visits.map(([name, a, b]) => (
        <div className="timeband" key={name}>
          <div className="row between">
            {name}
            <span>
              {hh(a)}–{hh(b)} →{" "}
              {offset != null ? hh(a + offset) + "–" + hh(b + offset) : "—"}
            </span>
          </div>
          <div className="track">
            <i style={{ left: (minute - 1300) * 2 + "%" }} />
            {offset != null && (
              <b
                style={{
                  left: (a + offset - 1300) * 2 + "%",
                  width: (b - a) * 2 + "%",
                  background:
                    minute >= a + offset && minute < b + offset
                      ? "var(--gold)"
                      : "#6a949d",
                }}
              />
            )}
          </div>
        </div>
      ))}
      {known("C5") && <button onClick={() => M(1315)}>Jump to impact</button>}
    </div>
  );
}

function Report() {
  const [bad, F] = useState(-1),
    [open, O] = useState(0);
  const qs = claims(i, r.alt);
  const stamp = (j: number) => "verified" + j + "-" + (j === 6 ? r.alt : 0);
  const count = () =>
    Object.keys(r.checkpoints).filter((k) => !k.startsWith("verified")).length;
  function evaluate(n: number, submit = false) {
    let j =
      n < 0 ? qs.findIndex((q, k) => !valid(q, r.answers[k], r.found)) : n;
    if (j >= 0) {
      let ok = valid(qs[j], r.answers[j], r.found);
      metric(
        "case" + i + "q" + j + "a" + r.alt,
        [2, 3, 0, 6, 4, 7, 5][j % 7],
        ok,
      );
      if (!ok) {
        if (submit) r.fails++;
        F(j);
        O(j);
        update();
        setTimeout(
          () =>
            document
              .getElementById("q" + j)
              ?.scrollIntoView({ block: "center" }),
          40,
        );
        return;
      }
      r.checkpoints[stamp(j)] = true;
      if (i === 1 && j === 0) {
        r.rescue = true;
        toast("Lena is safe. The rescue team confirms her location.");
        O(1);
      } else toast("Claim supported.");
      F(-1);
      update();
      return;
    }
    if (i === 1 && !r.rescue) {
      F(0);
      O(0);
      toast("Send a rescue team first.");
      return;
    }
    qs.forEach((q, k) => {
      r.checkpoints[stamp(k)] = true;
      metric(
        "case" + i + "q" + k + "a" + r.alt,
        [2, 3, 0, 6, 4, 7, 5][k % 7],
        true,
      );
    });
    update();
    if (!submit) {
      toast("All claims supported. Ready to file.");
      return;
    }
    if (r.done) return;
    r.done = true;
    r.step = 0;
    r.score =
      40 +
      Math.round((20 * r.found.length) / c.items.length) +
      5 * (1 + Number(r.marked) + Number(count() > 0)) +
      5 * Math.min(2, count()) +
      Math.max(0, 10 - 2 * r.hints) +
      Math.max(0, 5 - r.fails);
    data.best[i] = Math.max(data.best[i] || 0, r.score);
    data.letters[i] = r.fails
      ? "When you changed your answer, what did you finally notice?"
      : r.hints
        ? "What would you have tried without that hint?"
        : r.marked
          ? "Which connection made you abandon your first theory?"
          : "How could you have tested the opposite conclusion?";
    r.last = "Case closed · " + r.score + " points";
    update();
    pop("Reconstruction");
  }
  return (
    <div className="report">
      <p>
        Choose an explanation and cite the requested number of records. Draft
        checks are free. Only an unsupported formal submission costs a point.
      </p>
      {i === 1 && known("B7") && <SoundMap />}
      {i >= 2 && (
        <div>
          <ClockLab />
          <button
            onClick={() => {
              r.timer = !r.timer;
              update();
            }}
          >
            <Timer />
            {r.timer ? "Hide" : "Start"} stopwatch
          </button>
        </div>
      )}
      {qs.map((q, j) => {
        let a = r.answers[j] || { proof: [] },
          limit = q[3].split("|")[0].split(" ").length,
          locked = r.done || (i === 1 && j === 0 && r.rescue);
        function change() {
          delete r.checkpoints[stamp(j)];
          r.answers[j] = a;
          F(-1);
          update();
        }
        return (
          <div
            id={"q" + j}
            key={j}
            className={"box claim " + (bad === j ? "wrong" : "")}
          >
            {i === 2 && j === 6 && !r.done && (
              <select
                aria-label="Alternative theory"
                value={r.alt}
                onChange={(e) => {
                  r.alt = +e.target.value;
                  delete r.answers[6];
                  delete r.checkpoints[stamp(6)];
                  F(-1);
                  update();
                }}
              >
                <option value={5}>Test Felix</option>
                <option value={6}>Test Oren</option>
              </select>
            )}
            <button
              className="bare between line"
              onClick={() => O(j === open ? -1 : j)}
            >
              <span>
                {num(j)}　{q[0]}
              </span>
              <span className="row">
                {locked || r.checkpoints[stamp(j)] ? (
                  <Check className="verified" />
                ) : (
                  a.proof.length + " / " + limit
                )}
                <ChevronDown />
              </span>
            </button>
            {j === open && (
              <>
                <div className="row flow">
                  {q[1].split("/").map((x, n) => (
                    <button
                      key={n}
                      disabled={locked}
                      className={a.choice === n ? "sel" : ""}
                      onClick={() => {
                        a.choice = n;
                        change();
                      }}
                    >
                      {x}
                    </button>
                  ))}
                </div>
                <p>
                  Cite {limit} {limit === 1 ? "record" : "records"}
                </p>
                <div className="row flow">
                  {r.found.map((id) => (
                    <button
                      className={"chip " + (a.proof.includes(id) ? "sel" : "")}
                      disabled={locked}
                      key={id}
                      onClick={() => {
                        if (a.proof.includes(id))
                          a.proof = a.proof.filter((x) => x !== id);
                        else if (a.proof.length < limit) a.proof.push(id);
                        else {
                          toast("Deselect a citation to replace it.");
                          return;
                        }
                        change();
                      }}
                    >
                      {item(id)[1]}
                    </button>
                  ))}
                  {!r.found.length && (
                    <button onClick={() => tab(0)}>
                      Collect scene evidence
                    </button>
                  )}
                </div>
                {a.proof.map((id) => (
                  <div className="preview" key={id}>
                    <b>{item(id)[1]}</b>
                    <br />
                    {item(id)[3]}
                  </div>
                ))}
                {bad === j && (
                  <p role="alert" className="error">
                    {i === 1 && j === 0 && valid(q, a, r.found)
                      ? "Dispatch help to complete the rescue."
                      : a.choice == null || a.proof.length < limit
                        ? "Complete your choice and citations. "
                        : a.choice !== q[2]
                          ? "Reconsider your conclusion. "
                          : "Recheck your citations. "}
                    {q[4]}
                  </p>
                )}
                {!locked ? (
                  <button className="gold" onClick={() => evaluate(j)}>
                    {i === 1 && j === 0 ? "Dispatch team" : "Check claim"}{" "}
                    <ArrowRight />
                  </button>
                ) : (
                  <p>
                    {i === 1 && j === 0 ? "Rescued · Lena is safe" : "Verified"}
                  </p>
                )}
              </>
            )}
          </div>
        );
      })}
      <Notes />
      {!r.done && (
        <div className="row flow">
          <button onClick={() => evaluate(-1)}>Check draft</button>
          <button className="primary" onClick={() => evaluate(-1, true)}>
            File final report <Scale />
          </button>
        </div>
      )}
    </div>
  );
}
function Profile() {
  let points = xp(),
    j = rank(),
    stats = skills.map((s, k) =>
      Object.values(data.stats).filter((x) => x[0] === k),
    );
  let vertices = (val: (n: number) => number) =>
    stats
      .map((_, k) =>
        [
          110 + Math.sin((k * Math.PI) / 4) * val(k),
          110 - Math.cos((k * Math.PI) / 4) * val(k),
        ].join(","),
      )
      .join(" ");
  return (
    <>
      <h2>{ranks[j]}</h2>
      <p>
        {points} XP{" "}
        {j < 9 && " · " + (ladder[j + 1] - points) + " to " + ranks[j + 1]}
      </p>
      <svg width="100%" height="200" viewBox="0 0 220 220">
        {[25, 50, 75, 100].map((v) => (
          <polygon
            key={v}
            points={vertices(() => v)}
            fill="none"
            stroke="#445050"
          />
        ))}
        <polygon
          points={vertices((k) =>
            stats[k].length < 3
              ? 0
              : (100 * stats[k].filter((x) => x[1]).length) / stats[k].length,
          )}
          fill="#cea66055"
          stroke="#e3be7b"
        />
        {skills.map((s, k) => (
          <text
            x={110 + 105 * Math.sin((k * Math.PI) / 4)}
            y={114 - 105 * Math.cos((k * Math.PI) / 4)}
            key={s}
            textAnchor="middle"
            fill="white"
            fontSize="10"
          >
            {k + 1}
          </text>
        ))}
      </svg>
      {stats.map((v, k) => (
        <div className="line between row" key={k}>
          {k + 1}. {skills[k]}
          <span>
            {v.length < 3
              ? "Not enough data"
              : Math.round((100 * v.filter((x) => x[1]).length) / v.length) +
                "%"}{" "}
            ({v.length})
          </span>
        </div>
      ))}
      <p>
        First attempts in this game only.{" "}
        {stats.some((v) => v.some((x) => !x[1]))
          ? "Practice " +
            skills[stats.findIndex((v) => v.some((x) => !x[1]))].toLowerCase() +
            " in Mind Gym."
          : "Try Mind Gym to build your profile."}
      </p>
    </>
  );
}
function SettingsPanel() {
  const [code, change] = useState("");
  const [info, notice] = useState("");
  const native =
    location.protocol === "capacitor:" ||
    location.hostname === "psychic.invalid";

  function download() {
    let a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(data)], { type: "application/json" }),
    );
    a.download = "psychic-save.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  return (
    <>
      {(["sound", "large", "contrast", "reduce"] as const).map((k, n) => (
        <label className="row line between" key={k}>
          {["Sound", "Larger text", "High contrast", "Reduce motion"][n]}
          <input
            type="checkbox"
            checked={data[k]}
            onChange={() => {
              data[k] = !data[k];
              sound();
              update();
            }}
          />
        </label>
      ))}
      {(["volume", "sfx", "voice"] as const)
        .filter((k) => k !== "voice" || "speechSynthesis" in window)
        .map((k, n) => (
          <label className="row line between" key={k}>
            {["Music", "Effects", "Read replies aloud"][n]} · {data[k]}
            <input
              type="range"
              value={data[k]}
              onChange={(e) => {
                data[k] = +e.target.value;
                sound();
                update();
              }}
            />
          </label>
        ))}
      <p className="muted">
        Local autosave · Voice uses your browser’s available speech service.
        Cases contain non-graphic homicide and confinement.
      </p>
      <div className="row flow">
        {!native && <button onClick={download}>Export save</button>}
        {!native && (
          <label className="button filebtn">
            Import save
            <input
              type="file"
              accept=".json"
              onChange={async (e) => {
                try {
                  let d = parse(await e.target.files![0].text());
                  if (confirm("Replace your current progress?")) {
                    data = d;
                    go("Office");
                  }
                } catch {
                  toast("Invalid save. Progress unchanged.");
                }
              }}
            />
          </label>
        )}
        <button
          onClick={() => {
            if (
              confirm("Erase your progress? Export a copy first if needed.")
            ) {
              data = initial();
              go("Office");
            }
          }}
        >
          Reset
        </button>
      </div>
      <details>
        <summary>Credits and licenses</summary>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            fontSize: 12,
          }}
        >
          {art.notices}
        </pre>
      </details>
      <details>
        <summary>Transfer progress</summary>
        <p>
          Tap Show save, select all the text and copy it to a private note. To
          restore it, paste the entire text below and tap Load save.
        </p>
        <textarea
          aria-label="Save text"
          rows={3}
          value={code}
          onChange={(e) => change(e.target.value)}
          onFocus={(e) => e.target.select()}
        />
        <div className="row">
          <button
            onClick={() => {
              change(JSON.stringify(data));
              notice("Select and copy all the text above.");
            }}
          >
            Show save
          </button>
          <button
            disabled={!code}
            onClick={() => {
              try {
                const d = parse(code);
                if (confirm("Replace your current progress?")) {
                  data = d;
                  go("Office");
                }
              } catch {
                notice("Invalid save. Progress unchanged.");
              }
            }}
          >
            Load save
          </button>
        </div>
        <p role="status">{info}</p>
      </details>
    </>
  );
}
function Reconstruction() {
  let end = r.step >= c.beats.length - 1;
  useEffect(() => {
    if (playing && !end) {
      let t = setTimeout(() => {
        r.step++;
        update();
      }, 6500);
      return () => clearTimeout(t);
    }
  });
  return (
    <>
      <h2>{c.title}</h2>
      <small>
        Case closed · {r.score}/100 · {r.fails} incorrect reports
      </small>
      <img className="banner" src={art["c" + Math.min(i, 2)]} alt="" />
      <p className="speech">{c.beats[r.step]}</p>
      <div className="row flow">
        <button
          onClick={() => {
            playing = !playing;
            if (end) r.step = 0;
            update();
          }}
        >
          {playing && !end ? <Pause /> : <Play />}
          {end ? "Replay" : playing ? "Pause" : "Play"}
        </button>
        {!end && (
          <>
            <button
              onClick={() => {
                r.step++;
                update();
              }}
            >
              Next
            </button>
            <button
              onClick={() => {
                r.step = c.beats.length - 1;
                update();
              }}
            >
              Skip
            </button>
          </>
        )}
      </div>
      <details>
        <summary>Full reconstruction and proof</summary>
        {c.beats.map((x) => (
          <p key={x}>{x}</p>
        ))}
        {claims(i, r.alt).map((q, j) => (
          <p key={j}>
            <b>{q[1].split("/")[q[2]]}</b> ·{" "}
            {r.answers[j]?.proof.map((x) => item(x)[1]).join(", ")}
          </p>
        ))}
      </details>
      {end && (
        <div className="paper">
          <small>Unsigned envelope</small>
          {data.letters[i]}
        </div>
      )}
      <button
        className="primary"
        onClick={() =>
          solved() === 3
            ? launch("mirror")
            : start(
                cases.findIndex((x, n) => data.best[n] == null),
                true,
              )
        }
      >
        {solved() === 3 ? "The Mirror" : "Next open case"}
        <ArrowRight />
      </button>
    </>
  );
}
function Modal() {
  let ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  let t = modal,
    run = data.runs[i];
  return (
    <dialog
      ref={ref}
      aria-label={t}
      onCancel={() => pop()}
      onClick={(e) => {
        if (e.target === ref.current) pop();
      }}
    >
      <div className="dialog">
        <div className="row between">
          <small>{t}</small>
          <button className="icon" aria-label="Close" onClick={() => pop()}>
            <X />
          </button>
        </div>
        {t === "Case file" ? (
          <>
            <img className="banner" src={art["c" + i]} alt="" />
            <small>
              Case {num(i)} · {c.level} · {c.time} minutes
            </small>
            <h2>{c.title}</h2>
            <p>{c.brief}</p>
            <div className="row flow">
              {c.people.map((w) => (
                <img
                  key={w[0]}
                  className="avatar"
                  src={art["p" + w[2]]}
                  alt={w[0]}
                />
              ))}
            </div>
            <p>{run?.last}</p>
            <button className="primary" onClick={() => start(i)}>
              {run?.done
                ? "Review reconstruction"
                : run
                  ? "Resume investigation"
                  : "Start investigation"}
              <ArrowRight />
            </button>
          </>
        ) : t === "Exhibit" ? (
          <Exhibit />
        ) : t === "Settings" ? (
          <SettingsPanel />
        ) : t === "Detective profile" ? (
          <Profile />
        ) : t === "Reconstruction" ? (
          <Reconstruction />
        ) : t === "Field notes" ? (
          <Notes />
        ) : t === "Hints" ? (
          <>
            {c.hints.slice(0, r.hints).map((h) => (
              <p key={h}>{h}</p>
            ))}
            {r.hints < c.hints.length ? (
              <button
                onClick={() => {
                  r.hints++;
                  update();
                }}
              >
                Reveal hint · −2 points
              </button>
            ) : (
              <p>All hints revealed.</p>
            )}
          </>
        ) : (
          <>
            <Guide />
          </>
        )}
        {msg && (
          <div role="status" className="toast">
            {msg}
          </div>
        )}
      </div>
    </dialog>
  );
}

function launch(name: string, k = 0) {
  activity = name;
  act = { k, day: day(), seen: [], slots: [], pass: false, turn: 0 };
  page = "Challenges";
  pop();
  update();
  window.scrollTo(0, 0);
}
function Challenges() {
  let streak = 0,
    offset = data.finished["daily" + day()] ? 0 : -1;
  while (data.finished["daily" + day(offset - streak)]) streak++;
  if (activity)
    return (
      <main className="wrap inside report">
        <button className="bare" onClick={() => go("Challenges")}>
          <ArrowLeft /> Challenges
        </button>
        <Activity />
      </main>
    );
  let entries: [string, string, string, any][] = [
    [
      "daily",
      "Daily Mystery",
      "Four appointments · " + streak + " day streak",
      Calendar,
    ],
    ["quick", "Quick Cases", "Three short investigations", Hourglass],
    ["gym", "Mind Gym", "Ten reasoning exercises", Brain],
    [
      "drill",
      "Interrogation Room",
      "Two witness interviews",
      MessageSquareText,
    ],
    [
      "hard",
      "Impossible Cases",
      "Hard replay · No hints · Two rebuttals",
      Lock,
    ],
    ["mirror", "The Mirror", "Story epilogue · Three sealed letters", FileText],
  ];
  return (
    <main className="wrap inside">
      <div className="kicker">Training room</div>
      <h2>Challenges</h2>
      <div className="grid">
        {entries.map(([id, title, sub, Icon]) => {
          let lock =
            (id === "hard" && data.best[2] == null) ||
            (id === "mirror" && solved() < 3);
          return (
            <button
              key={id}
              className="box exhibit"
              disabled={lock}
              onClick={() => (id === "hard" ? start(3) : launch(id))}
            >
              <small>
                {lock
                  ? "Locked"
                  : id === "daily"
                    ? day() + " UTC"
                    : "Greyhaven"}
              </small>
              <Icon />
              <h3>{title}</h3>
              {lock
                ? id === "hard"
                  ? "Close The Perfect Alibi to unlock."
                  : "Close all three cases to unlock."
                : sub}
            </button>
          );
        })}
      </div>
      {data.runs[3]?.done && (
        <button onClick={() => start(3, false, true)}>
          New impossible run
        </button>
      )}
    </main>
  );
}
function Activity() {
  let k = act.k,
    id = activity + (activity === "daily" ? act.day : k),
    a = act;
  const repeat = (name: string) => {
    a[name] = true;
    draw();
  };
  let done = (ok: boolean, skill: number, explain: string) => {
    metric(id + (a.variant ? "variant" : ""), skill, ok);
    if (ok) {
      a.pass = true;
      if (!(activity === "daily" && a.day !== day())) data.finished[id] = true;
      a.feedback = explain;
    } else
      a.feedback =
        "That conclusion leaves a conflict. Revisit the records and try again.";
    update();
  };
  const answers = (
    list: string[],
    ans: number,
    skill: number,
    explain: string,
  ) => (
    <div className="choices">
      {list.map((s, n) => (
        <button
          key={n}
          disabled={a.pass}
          className={a.pass && ans === n ? "sel" : ""}
          onClick={() => done(n === ans, skill, explain)}
        >
          {s}
        </button>
      ))}
    </div>
  );
  let body: React.ReactNode,
    list: any[] = [];
  if (activity === "daily") {
    let puzzle = daily(a.day);
    body = (
      <>
        <small>
          {a.day} UTC ·{" "}
          {data.finished[id] || a.day !== day() ? "Practice" : "Daily Mystery"}
        </small>
        <h2>The appointment book</h2>
        <p>
          Four visitors, one per slot. Arrange them from earliest to latest.
        </p>
        {puzzle.clues.map(([x]) => (
          <div className="line" key={x}>
            {x}
          </div>
        ))}
        {puzzle.order.map((x, j) => (
          <label key={j} className="line">
            Slot {j + 1}
            <select
              disabled={a.pass}
              value={a.slots[j] || ""}
              onChange={(e) => {
                a.slots[j] = e.target.value;
                draw();
              }}
            >
              <option value="">Choose…</option>
              {puzzle.names.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        ))}
        {!a.pass && (
          <button
            className="primary"
            onClick={() => {
              let bad = puzzle.clues.find((x) => !x[1](a.slots));
              done(
                puzzle.order.every((n, j) => a.slots[j] === n),
                2,
                "Only " +
                  puzzle.order.join(" → ") +
                  " satisfies all the clues across 24 possible orders.",
              );
              if (!a.pass) {
                a.feedback =
                  "Use four distinct visitors. " +
                  (bad ? "Check this clue again — " + bad[0] : "");
                draw();
              }
            }}
          >
            Check order
          </button>
        )}
        <p>
          <button
            onClick={() => {
              launch("daily");
              act.day = day(-1);
              draw();
            }}
          >
            Yesterday’s puzzle
          </button>
        </p>
      </>
    );
  } else if (activity === "mirror") {
    body = (
      <>
        <h2>The Mirror</h2>
        <p className="speech">
          “Before you ever entered the room, I knew what you would do.”
        </p>
        <div className="paper">{data.letters[0]}</div>
        <p>
          Print log · 07:00. Three versions printed before your visit. Only one
          was mailed after you closed the case.
        </p>
        {[
          "The detective needed a hint.",
          "The detective filed an incorrect report.",
          "The detective solved it unaided on the first report.",
        ].map((x) => (
          <div className="line" key={x}>
            {x}
          </div>
        ))}
        <h3>How did the writer appear to predict you?</h3>
        {answers(
          [
            "Read my mind",
            "Selected a matching letter afterward",
            "Changed the print time",
          ],
          1,
          3,
          "Selective reporting. You saw only the success. Hale turns the envelope over. The postmark is Greyhaven, two streets away. End of season one.",
        )}
      </>
    );
  } else if (activity === "quick") {
    list = [...quicks];
    let [title, premise, clues, opts, ans, why] = quicks[k];
    body = (
      <>
        <h2>{title}</h2>
        <p>{premise}</p>
        {clues.map((x, j) => (
          <button className="line" key={j} onClick={() => repeat("seen" + j)}>
            {a["seen" + j] ? x : "Inspect record " + (j + 1)}
            <Search />
          </button>
        ))}
        {clues.every((_, j) => a["seen" + j]) &&
          answers([...opts], ans, 3, why)}
      </>
    );
  } else if (activity === "gym") {
    list = [...gym];
    let [title, skill, desc, info, q, opts, ans, why] = a.variant
      ? variants[k]
      : gym[k];
    body = (
      <>
        <h2>{title}</h2>
        <p>{desc}</p>
        {(!a.cover || k !== 0) && <div className="paper">{info}</div>}
        {k === 0 && !a.cover ? (
          <button onClick={() => repeat("cover")}>Cover scene</button>
        ) : (
          <>
            <h3>{q}</h3>
            {answers(opts.split("/"), ans, skill, why)}
          </>
        )}
      </>
    );
  } else {
    list = [...drills];
    let [title, line, soft, record, firm, opts, ans, why] = drills[k];
    body = (
      <>
        <h2>{title}</h2>
        <p className="speech">“{line}”</p>
        <div className="paper">{record}</div>
        <QuestionBox
          key={k}
          person={k}
          caseId={4}
          found={[]}
          history={[]}
          turns={a.chats ?? []}
          guide={() => pop("How to play")}
          onReply={(t, step) => {
            a.chats = [...(a.chats ?? []), t].slice(-120);
            if (step > 0) a.turn = step;
            draw();
          }}
        />
        {a.turn ? (
          <>
            <p>{a.turn === 1 ? soft : firm}</p>
            <button
              onClick={() => {
                a.turn = a.turn === 1 ? 2 : 1;
                draw();
              }}
            >
              {a.turn === 1 ? "Present record" : "Ask in private"}
            </button>
            <h3>What can you establish?</h3>
            {answers(opts.split("/"), ans, 4, why)}
          </>
        ) : (
          <div className="choices">
            <button
              onClick={() => {
                a.turn = 1;
                draw();
              }}
            >
              We can speak in private.
            </button>
            <button
              onClick={() => {
                a.turn = 2;
                draw();
              }}
            >
              How do you explain this record?
            </button>
          </div>
        )}
      </>
    );
  }
  return (
    <div className="box">
      {list.length > 0 && (
        <select
          aria-label="Select activity"
          value={k}
          onChange={(e) => launch(activity, +e.target.value)}
        >
          {list.map((x, j) => (
            <option key={j} value={j}>
              {data.finished[activity + j] ? "✓ " : ""}
              {x[0]}
            </option>
          ))}
        </select>
      )}
      {body}
      {a.feedback && (
        <p className="paper" role="status">
          {a.feedback}
        </p>
      )}
      {activity === "gym" && (
        <button
          onClick={() => {
            launch("gym", k);
            act.variant = !a.variant;
            draw();
          }}
        >
          Switch exercise
        </button>
      )}{" "}
      {a.pass && (
        <button
          className="primary"
          onClick={() =>
            k + 1 < list.length ? launch(activity, k + 1) : go("Challenges")
          }
        >
          {k + 1 < list.length ? "Next challenge" : "Back to challenges"}{" "}
          <ArrowRight />
        </button>
      )}
    </div>
  );
}
setInterval(() => {
  if (page === "Investigation" && r.timer && !r.done && !document.hidden) {
    r.secs++;
    let el = document.getElementById("timer");
    if (el)
      el.textContent =
        " · " +
        Math.floor(r.secs / 60) +
        ":" +
        String(r.secs % 60).padStart(2, "0");
    if (r.secs % 10 === 0) save();
  }
}, 1000);
draw();

Object.assign(window, {
  psychicBack: () => {
    if (modal) {
      pop();
      return true;
    }
    if (page === "Office") return false;
    if (page === "Pursuit" && document.querySelector(".map")) {
      document.querySelector<HTMLButtonElement>(".map .bare")?.click();
      return true;
    }
    go("Office");
    return true;
  },
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    music.pause();
    window.speechSynthesis?.cancel();
    save();
  } else if (data.sound && music.currentTime > 0) music.play().catch(() => {});
});
document.addEventListener("psychicPause", () => {
  music.pause();
  save();
});
