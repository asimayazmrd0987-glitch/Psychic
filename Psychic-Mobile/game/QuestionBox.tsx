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

  guide,
  challenge,
}: Props) {
  const [text, T] = useState("");
  const last = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (last.current) last.current.scrollTop = last.current.scrollHeight;
  }, [turns.length]);
  function submit() {
    if (!text.trim()) return;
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
        <small className="indicator offline">
          <AudioLines />
          Offline interview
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
          <button type="submit" className="primary" disabled={!text.trim()}>
            <SendHorizontal />
            Ask
          </button>{" "}
        </div>
      </form>
      {setProof && labels && (
        <div className="row exhibits">
          <select
            aria-label="Select evidence"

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
            <button disabled={!proof} onClick={challenge}>
              Challenge
            </button>
          )}
        </div>
      )}
      <div className="notice">
        Ask about the timeline or show evidence. Replies use the case
        script.{" "}
      </div>
    </section>
  );
}
