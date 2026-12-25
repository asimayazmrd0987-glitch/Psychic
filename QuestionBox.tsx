import { useEffect, useRef, useState } from "react";
import {
  SendHorizontal,
  AudioLines,
  X,
  BookOpen,
  MessageSquareText,
} from "lucide-react";
import { plan, type Turn, type Inquiry, type Reply } from "./dialogue.ts";
type Props = {
  person: number;
  caseId: number;
  found: string[];
  history: number[];
  turns: Turn[];
  proof?: string;
  setProof?: (s: string) => void;
  labels?: string[];
  onReply: (t: Turn, k: number) => void;
  onWait?: (b: boolean) => void;
  guide: () => void;
  challenge?: () => void;
};
export function QuestionBox({
  person,
  caseId,
  found,
  history,
  turns,
  proof = "",
  setProof,
  labels,
  onReply,
  onWait,
  guide,
  challenge,
}: Props) {
  const [text, T] = useState(""),
    [waiting, W] = useState(false),
    [state, S] = useState("checking"),
    [error, E] = useState("");
  const running = useRef<AbortController | null>(null),
    last = useRef<HTMLDivElement>(null);
  const hosted = location.protocol.startsWith("http");
  useEffect(() => {
    let alive = true;
    if (hosted)
      fetch("/api/status", { signal: AbortSignal.timeout(5000) })
        .then((r) => r.json())
        .then((d) => {
          if (alive) S(d.state);
        })
        .catch(() => {
          if (alive) S("offline");
        });
    else S("offline");
    return () => {
      alive = false;
      running.current?.abort();
      running.current = null;
    };
  }, []);
  useEffect(() => {
    if (last.current) last.current.scrollTop = last.current.scrollHeight;
  }, [turns.length, waiting]);
  function cancel() {
    running.current?.abort();
    running.current = null;
    W(false);
    onWait?.(false);
  }
  async function submit() {
    if (!text.trim() || running.current) return;
    const abort = new AbortController();
    running.current = abort;
    W(true);
    onWait?.(true);
    E("");
    const x: Inquiry = {
      question: text.trim(),
      person,
      caseId,
      evidence: proof,
      found,
      history,
      recent: turns.slice(-2).map((t) => ({ ...t, reply: "", evidence: "" })),
    };
    const local = plan(x);
    let answer = local.fallback,
      mode: Turn["mode"] = "Offline";
    const timer = setTimeout(() => abort.abort(), 24000);
    try {
      if (!hosted) throw Error();
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: abort.signal,
        body: JSON.stringify(x),
      });
      if (!res.ok) throw Error();
      const a = await res.json();
      if (
        !Object.hasOwn(local.allowed, a.topic) ||
        typeof a.reply !== "string" ||
        !a.reply ||
        a.reply.length > 320
      )
        throw Error();
      answer = { ...local.allowed[a.topic], reply: a.reply };
      mode = local.guard ? "Guided" : a.generated ? "AI" : "AI · case line";
      S("ready");
    } catch {
      if (hosted && running.current === abort)
        E("AI unavailable or busy. Using the built-in response for this turn.");
    } finally {
      clearTimeout(timer);
    }
    if (running.current !== abort) return;
    running.current = null;
    W(false);
    onWait?.(false);
    T("");
    onReply(
      {
        question: x.question,
        reply: answer.reply,
        evidence: proof,
        mode,
        topic: answer.topic,
      },
      answer.step,
    );
    setProof?.("");
  }
  return (
    <section className="qbox">
      <div className="between row">
        <small className={"indicator " + state}>
          <AudioLines />
          {state === "ready"
            ? "AI interview"
            : state === "offline"
              ? "Offline interview"
              : state === "checking"
                ? "Connecting…"
                : "Model warming up"}
        </small>
        <button className="bare" onClick={guide}>
          <BookOpen /> Guide
        </button>
      </div>
      {turns.length > 0 && (
        <details>
          <summary>
            Transcript · {turns.length}{" "}
            {turns.length === 1 ? "exchange" : "exchanges"}
          </summary>
          <div className="transcript">
            {turns.map((v, k) => (
              <div key={k}>
                <b>{v.question}</b>
                {v.evidence && labels && (
                  <small>Shown · {labels[found.indexOf(v.evidence)]}</small>
                )}
                <p>{v.reply}</p>
              </div>
            ))}
          </div>
        </details>
      )}
      <div ref={last} aria-live="polite" className="recent">
        {turns.slice(-1).map((v, k) => (
          <div key={k}>
            <div className="asked">{v.question}</div>
            <div className="spoken">
              <small>
                {v.mode}
                {v.evidence && labels
                  ? " · " + labels[found.indexOf(v.evidence)]
                  : ""}
              </small>
              “{v.reply}”
            </div>
          </div>
        ))}
        {waiting && (
          <p role="status" className="waiting">
            Considering your question…
          </p>
        )}
      </div>
      <form
        className="ask"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <textarea
          maxLength={320}
          rows={2}
          aria-label="Ask a question"
          disabled={waiting}
          placeholder={
            turns.length
              ? "Ask a follow-up…"
              : "Ask a question in your own words…"
          }
          value={text}
          onChange={(e) => T(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <div className="row between">
          <span>{text.length} / 320</span>
          {waiting ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                cancel();
              }}
            >
              <X />
              Cancel
            </button>
          ) : (
            <button type="submit" className="primary" disabled={!text.trim()}>
              <SendHorizontal /> Ask
            </button>
          )}
        </div>
      </form>
      {setProof && labels && (
        <div className="row exhibits">
          <select
            aria-label="Select evidence"
            disabled={waiting}
            value={proof}
            onChange={(e) => setProof(e.target.value)}
          >
            <option value="">
              {found.length ? "Attach evidence…" : "No evidence yet"}
            </option>
            {found.map((id, k) => (
              <option value={id} key={id}>
                {labels[k]}
              </option>
            ))}
          </select>
          {challenge && (
            <button disabled={!proof || waiting} onClick={challenge}>
              Challenge
            </button>
          )}
        </div>
      )}
      <div className="notice">
        {error ||
          (!hosted || state === "offline"
            ? "Built-in replies available. Launch the AI server for model responses."
            : "Ask sends your question and recent interview context to this game server. Keep personal details out.")}
      </div>
    </section>
  );
}
