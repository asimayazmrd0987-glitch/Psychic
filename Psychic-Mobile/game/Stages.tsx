import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lightbulb,
  FolderOpen,
} from "lucide-react";
type Stage = [string, string, string[], string[], number, string, string];
export const stages: Stage[] = [
  [
    "The red umbrella",
    "Who actually saw the stranger?",
    [
      "Lily heard the gate and called Theo.",
      "Theo saw a red umbrella passing his window, but no person beneath it.",
      "Mae watched the stranger fold the umbrella and enter the shop.",
    ],
    ["Lily", "Theo", "Mae"],
    2,
    "An object and its owner are different observations.",
    "Mae alone reports seeing the person. The other two can support the timing.",
  ],
  [
    "A quiet platform",
    "Which sound did the passenger hear at noon?",
    [
      "The passenger heard two long notes.",
      "The signal tower always sounds one long note.",
      "The ferry sounds two long notes. The train sounds two short ones. No other signals operate here.",
    ],
    ["The tower", "The ferry", "The train"],
    1,
    "Count both the notes and their length.",
    "Only the ferry matches both features. Standing at a station may make a train seem more likely.",
  ],
  [
    "The broken vase",
    "Which claim goes beyond the evidence?",
    [
      "The cat crossed the hall at noon.",
      "At 12:03 the vase lay in pieces.",
      "Nobody saw the vase fall.",
    ],
    [
      "The cat knocked it down",
      "The vase was broken by 12:03",
      "The cat crossed the hall",
    ],
    0,
    "Sequence alone cannot establish a cause.",
    "The cat is a possible explanation. The observations cannot establish who broke the vase.",
  ],
  [
    "Two newspapers",
    "How many original witnesses are behind these stories?",
    [
      "The Gazette quotes a cab driver named Pat.",
      "The Beacon cites the Gazette and a radio interview.",
      "The radio guest is Pat, the very same driver.",
    ],
    ["Three", "Two", "One"],
    2,
    "Trace each branch back to a person.",
    "All three publications ultimately rely on Pat.",
  ],
  [
    "The empty lift",
    "Which floor did the visitor exit on?",
    [
      "She entered alone on floor 1.",
      "The only stops afterward were 3 and 6.",
      "The lift was empty immediately after the doors closed at 3.",
    ],
    ["3", "6", "1"],
    0,
    "When was the first empty check?",
    "She was gone before the trip to 6. Floor 3 was her only opportunity.",
  ],
  [
    "The anxious clerk",
    "Which question best tests the clerk’s memory?",
    [
      "An interviewer suggested a green coat.",
      "The clerk repeated green only after that suggestion.",
      "A separate witness has not been interviewed yet.",
    ],
    [
      "Was it dark green?",
      "Ask the new witness to describe the clothes freely",
      "Tell both witnesses the coat was green",
    ],
    1,
    "Avoid supplying a color.",
    "An independent free description reduces the chance of repeating the interviewer’s suggestion.",
  ],
  [
    "The last cup",
    "Which cup was taken last?",
    [
      "Three guests each took one cup.",
      "Blue went before white.",
      "Red went after white.",
    ],
    ["Blue", "Red", "White"],
    1,
    "Place white between the others.",
    "Blue, white, red. The last cup was red.",
  ],
  [
    "Left at the door",
    "Which parcel belongs to Ren?",
    [
      "Ren ordered a book in a plain box.",
      "Box A is plain and contains shoes. Box B holds a book in gift wrap.",
      "Box C is plain and contains a book. These are the only deliveries.",
    ],
    ["A", "B", "C"],
    2,
    "Apply both conditions.",
    "A matches the packaging and B the contents. Only C matches both.",
  ],
  [
    "The missing minute",
    "When did the courier arrive in city time?",
    [
      "At city noon the depot clock read 12:07.",
      "The desk clock ran three minutes behind the depot clock.",
      "The courier signed at 12:24 on the desk clock. Both offsets stayed fixed.",
    ],
    ["12:20", "12:28", "12:14"],
    0,
    "Convert the desk reading to depot time first.",
    "12:24 at the desk means 12:27 at the depot. Subtract seven minutes.",
  ],
  [
    "The second key",
    "Which guard held the silver key?",
    [
      "Mina, Jules and Kit each held one key, brass, silver or iron.",
      "Mina held neither silver nor iron.",
      "Kit did not hold iron.",
    ],
    ["Jules", "Kit", "Mina"],
    1,
    "Determine Mina’s key first.",
    "Mina had brass. Of the two keys left, Kit could only hold silver.",
  ],
  [
    "The late portrait",
    "Which image could be genuine?",
    [
      "The picture shows the clock tower intact and the bridge completed.",
      "The tower was demolished on June 12.",
      "The bridge opened fully completed on June 8. On June 6 it still lacked its span.",
    ],
    ["June 6", "June 14", "June 10"],
    2,
    "Look for overlap between the structures.",
    "Only June 10 falls after completion and before demolition.",
  ],
  [
    "The silent alarm",
    "Which account conflicts with the logs?",
    [
      "A sealed door records every crossing. It opened only at 20:01 and 20:14.",
      "Exactly one person crossed each time, first entering and then leaving.",
      "The room was empty before 20:01 and has no other access.",
    ],
    [
      "I stayed inside for thirteen minutes",
      "I walked in at 20:05",
      "I left at 20:14",
    ],
    1,
    "Treat opening times as the only possible crossing times.",
    "An entry at 20:05 requires an unrecorded crossing.",
  ],
  [
    "The wrong shadow",
    "Which inference is safest?",
    [
      "A witness saw a tall silhouette behind frosted glass.",
      "An experiment reproduced the same silhouette with a short person close to a lamp.",
      "No one recorded the distance from the lamp.",
    ],
    [
      "Height remains uncertain",
      "The visitor was tall",
      "The visitor was short",
    ],
    0,
    "A demonstration establishes possibility.",
    "Two different heights can explain the same image. Neither is proved.",
  ],
  [
    "The duplicate receipt",
    "What did the customer actually pay?",
    [
      "A £48 transaction appears on two slips with the same unique transaction ID.",
      "The bank confirms one completed debit under that ID.",
      "A separate £12 refund settled later. There were no other charges.",
    ],
    ["£84", "£48", "£36"],
    2,
    "Count transactions, then refunds.",
    "The two slips represent one payment of £48. The refund reduces the net cost to £36.",
  ],
  [
    "A witness in fog",
    "How many people independently heard the bell?",
    [
      "Ari heard it and told Bea. Bea called Chen.",
      "Dia heard the same bell from the pier without speaking to anyone.",
      "Chen told Emil. Nobody else heard it directly.",
    ],
    ["Two", "Three", "Five"],
    0,
    "Count original perceptions.",
    "Ari and Dia heard it. The rest form a chain of retellings.",
  ],
  [
    "The north stair",
    "Which route fits the messenger’s journey?",
    [
      "Departure 09:02. Arrival 09:11. No stops.",
      "The north stair takes 7 minutes, the courtyard 9 and the tunnel 11 at the recorded pace.",
      "The courtyard was closed only until 09:00.",
    ],
    ["North stair", "Courtyard", "Tunnel"],
    1,
    "Check whether the closure still applied.",
    "Nine minutes fits the courtyard. It reopened two minutes before departure.",
  ],
  [
    "The sealed envelopes",
    "Only one inscription is true. Which envelope holds the will?",
    [
      "Exactly one of A, B and C holds the will.",
      "A says ‘The will is in B.’ B says ‘The will is not in B.’",
      "C says ‘The will is not in A.’",
    ],
    ["C", "A", "B"],
    1,
    "Two inscriptions are exact opposites.",
    "A and B already contribute one truth. C must be false, placing the will in A.",
  ],
  [
    "The night crossing",
    "At what city time did the boat arrive?",
    [
      "The quay clock was 8 minutes slow when it showed departure at 23:47.",
      "The crossing took 19 minutes without delay.",
      "The destination clock ran 5 minutes fast. The report asks for city time.",
    ],
    ["00:19", "00:06", "00:14"],
    2,
    "Convert departure first. Ignore the destination clock.",
    "City departure was 23:55. Add 19 minutes and cross midnight to 00:14.",
  ],
  [
    "The four callers",
    "Who called third?",
    [
      "Each of Ana, Bea, Cal and Dev called once.",
      "Cal called immediately after Ana. Dev called before Ana.",
      "Bea called after Cal.",
    ],
    ["Cal", "Ana", "Bea"],
    0,
    "Treat Ana and Cal as one adjacent block.",
    "The only order is Dev, Ana, Cal, Bea.",
  ],
  [
    "The rare badge",
    "Among people flagged, what fraction carried a forged badge?",
    [
      "There were 1,000 visitors, including exactly 10 with forgeries.",
      "The reader correctly flagged 9 of those 10.",
      "It also flagged 99 genuine badges.",
    ],
    ["90%", "1 in 12", "1 in 100"],
    1,
    "Count all flags, including mistakes.",
    "Nine of the 108 flags were real forgeries. This is 1 in 12.",
  ],
  [
    "The mirror ledger",
    "How much money is missing?",
    [
      "The till opened with £140 and closed with £219.",
      "Cash sales totaled £126. A £17 cash refund was issued separately.",
      "A £20 cash deposit left the till for the safe. Card sales never entered it.",
    ],
    ["£30", "£27", "£10"],
    2,
    "Compare the expected close with the actual close.",
    "£140 + £126 − £17 − £20 = £229 expected. The till is £10 short.",
  ],
  [
    "The only visitor",
    "Who could physically reach the archive at 16:20?",
    [
      "All left the plaza at 16:09. They could wait at the archive.",
      "Ada took a 7-minute path with a compulsory 5-minute check.",
      "Bo took an 11-minute path. Cleo took a 9-minute path with a compulsory 3-minute check.",
    ],
    ["Bo", "Ada", "Cleo"],
    0,
    "Add mandatory checks to the travel times.",
    "Ada and Cleo need 12 minutes each. Bo needs exactly 11. Opportunity alone does not establish guilt.",
  ],
  [
    "The interview effect",
    "Which conclusion is supported by this experiment?",
    [
      "Witnesses were assigned at random to two groups after watching the same film.",
      "One group was asked about a crash, the other about contact. The crash group reported higher speeds on average.",
      "No actual speed measurement was available.",
    ],
    [
      "The crash group was more accurate",
      "Question wording may shift speed estimates",
      "The contact group lied",
    ],
    1,
    "Separate the reported estimate from the true speed.",
    "The responses differ by wording. Without ground truth there is no way to rank accuracy or infer deceit.",
  ],
  [
    "The final statement",
    "Exactly two of four statements are true. Who took the painting?",
    [
      "One of Ava, Ben or Cy took it. Ava says ‘Ben took it.’",
      "Ben says ‘Cy took it.’ Cy says ‘Ben did not take it.’",
      "A guard says ‘Ava did not take it.’",
    ],
    ["Cy", "Ava", "Ben"],
    2,
    "Ava and Cy disagree directly. Count the truths left over.",
    "Ava and Cy contribute one truth. If Ava took it both other claims are false. If Cy took it both are true. Only Ben gives exactly two.",
  ],
];
export function Stages({
  done,
  finish,
  exit,
  images,
}: {
  done: Record<string, boolean>;
  finish: (k: string) => void;
  exit: () => void;
  images: string[];
}) {
  const [index, I] = useState(-1),
    [band, B] = useState(0),
    [read, R] = useState(0),
    [answer, A] = useState(-1),
    [hint, H] = useState(false);
  let cleared = (i: number) => done["stage" + i],
    count = stages.filter((_, i) => cleared(i)).length;
  function open(j: number) {
    I(j);
    R(0);
    A(-1);
    H(false);
    if (j >= 0) B(Math.floor(j / 8));
    scrollTo(0, 0);
  }
  let next = stages.findIndex((_, i) => !cleared(i));
  if (index < 0)
    return (
      <main className="wrap inside report">
        <button className="bare" onClick={exit}>
          <ArrowLeft />
          Office
        </button>
        <h2>Detective trail</h2>
        <p>
          24 short mysteries · {count} solved · Earn 10 XP for each first solve.
        </p>
        <progress max={24} value={count} />
        <div className="row flow">
          {["Easy", "Medium", "Hard"].map((t, i) => (
            <button
              key={t}
              className={band === i ? "sel" : ""}
              onClick={() => B(i)}
            >
              {t}
            </button>
          ))}
          {next >= 0 && (
            <button className="primary" onClick={() => open(next)}>
              Continue · {next + 1}
              <ArrowRight />
            </button>
          )}
        </div>
        <div className="box list">
          {stages.map(
            ([t], i) =>
              Math.floor(i / 8) === band && (
                <button key={t} className="line" onClick={() => open(i)}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {t}
                  {cleared(i) ? <Check /> : <ArrowRight />}
                </button>
              ),
          )}
        </div>
      </main>
    );
  let [title, q, clues, answers, right, h, why] = stages[index],
    win = answer === right;
  return (
    <main className="wrap inside report">
      <div className="row between">
        <button className="bare" onClick={() => open(-1)}>
          <ArrowLeft />
          All stages
        </button>
        <small>Stage {index + 1} / 24</small>
      </div>
      <div className="box">
        <img
          className="banner"
          style={{ maxHeight: 130, objectFit: "cover" }}
          src={images[band]}
          alt=""
        />
        <small>{["Easy", "Medium", "Hard"][band]} · Detective trail</small>
        <h2>{title}</h2>
        <h3>{q}</h3>
        {clues.slice(0, read + 1).map((v, i) => (
          <p className="preview" key={i}>
            {v}
          </p>
        ))}
        {read < 2 ? (
          <button className="primary" onClick={() => R(read + 1)}>
            <FolderOpen />
            Reveal clue {read + 2} of 3
          </button>
        ) : (
          <>
            <div className="choices">
              {answers.map((v, i) => (
                <button
                  key={v}
                  disabled={win}
                  className={answer === i ? "sel" : ""}
                  onClick={() => {
                    A(i);
                    if (i === right) finish("stage" + index);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
            {win ? (
              <>
                <p className="result" role="status">
                  Solved · {why}
                </p>
                <button
                  className="primary"
                  onClick={() => open(index === 23 ? -1 : index + 1)}
                >
                  {index === 23 ? "Stage list" : "Next stage"}
                  <ArrowRight />
                </button>
              </>
            ) : (
              <>
                {answer >= 0 && (
                  <p className="error" role="status">
                    Try another explanation. {h}
                  </p>
                )}
                {hint ? (
                  <p>{h}</p>
                ) : (
                  <button onClick={() => H(true)}>
                    <Lightbulb />
                    Hint
                  </button>
                )}
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}
