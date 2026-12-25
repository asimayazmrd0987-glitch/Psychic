import { cases } from "./cases.ts";
import { drills } from "./extra.ts";

export type Turn = {
  question: string;
  reply: string;
  evidence: string;
  mode: "AI" | "AI · case line" | "Offline" | "Guided";
  topic: string;
};
export type Inquiry = {
  caseId: number;
  person: number;
  question: string;
  evidence: string;
  found: string[];
  history: number[];
  recent: Turn[];
};
export type Reply = { reply: string; topic: string; step: number };
type Voice = [string, string, string, string, RegExp, RegExp];
const voices: Voice[][] = [
  [
    [
      "grieving and hesitant, protective of family",
      "It was our engagement dinner. I wanted Dad to welcome Noel, just once.",
      "I keep trying to remember Dad’s voice. It all runs together.",
      "I can tell you about the toast. I couldn’t tell you what went on in that study.",
      /father|dad|elias|noel|marry|marriage|wedding|family|engage/,
      /toast|dinner video|glass/,
    ],
    [
      "guarded, dry humor hiding embarrassment",
      "I love Ada. I wanted her father to see that, too.",
      "Try standing up in front of that family with nothing left to say.",
      "I can answer for my own speech, detective. Nobody else’s.",
      /ada|father|elias|love|relationship/,
      /toast|dinner video|glass/,
    ],
    [
      "meticulous, clipped, deflects personal questions",
      "I kept the hotel accounts. Mr Vale expected accuracy down to the last penny.",
      "People hear ‘accountant’ and assume I never make a mistake.",
      "I can give you my times. Anything else would be speculation.",
      /job|bookkeep|accounts|work|employ/,
      /corridor|camera|footage|reel|exit|left at/,
    ],
  ],
  [
    [
      "apologetic receptionist, worried about procedure",
      "I handled calls for Dr Orr. People trusted me to pass messages on.",
      "I’m afraid of getting a message wrong. People act on what I say.",
      "I can tell you what came through reception. That’s all.",
      /job|work|role|doctor|reception/,
      /manifest|boarding|ferry terminal/,
    ],
    [
      "defensive brother who fears judgment",
      "Lena’s my sister. When we argue I still expect her to call the next day.",
      "I keep thinking about the last thing I said to her.",
      "I wasn’t following my sister around. Ask me about the call.",
      /sister|family|relationship|close/,
      /mara|message/,
    ],
    [
      "brisk reporter who insists on attribution",
      "I’m a reporter. People only talk to me because I protect their names.",
      "If a source loses faith in me, that’s the last call I ever get.",
      "I’d want a source before printing anything like that.",
      /job|work|reporter|story/,
      /mara|message/,
    ],
    [
      "tired, plainspoken and ashamed",
      "I’m the caretaker. I know that building by the noises it makes.",
      "This job’s about all I’ve got left.",
      "I could show you around the annex, but I can’t speak for anyone else.",
      /job|role|building|work/,
      /camera|recording|entrance/,
    ],
    [
      "polished executive, dismissive of detail",
      "I run the foundation that funds the clinic. Dr Orr had her own responsibilities.",
      "Every delay damages the foundation. I won’t add speculation to the list.",
      "I’d refer you to the official records.",
      /job|role|work|funding/,
      /camera|entrance|footage|annex video/,
    ],
  ],
  [
    [
      "distant and quietly angry",
      "Silas and I were separated. There are things between us that belong to us alone.",
      "It hurts to have a stranger reading over my shoulder.",
      "I know what I came for. I can’t tell you what happened after I left.",
      /marriage|husband|wife|relationship|separate/,
      /corridor|camera|film/,
    ],
    [
      "fast, technical, anxious about his career",
      "I ran the broadcast. Keeping a show on air is my responsibility.",
      "I’ve got a crew depending on me. Think about that before you judge.",
      "I can tell you how the show ran. Ask me about the feed.",
      /job|work|crew|role/,
      /rehearsal|pen|frame|monitor|replay/,
    ],
    [
      "young lawyer, precise and wary",
      "Silas was the senior voice in every meeting. I was a junior partner.",
      "I won’t pretend I enjoyed our last meeting.",
      "I can only speak to papers I saw myself.",
      /job|role|relationship|work/,
      /settlement|fund|receipt|beneficiary/,
    ],
    [
      "blunt, remorseful former client",
      "He was my lawyer once. I wish I could take back what I said in public.",
      "It’s easier to be angry than to say you’re sorry.",
      "I came to leave a letter. That’s all I can swear to.",
      /lawyer|client|relationship|threat/,
      /door|latch|lock|deadbolt/,
    ],
    [
      "practical, embarrassed about a shortcut",
      "I manage the building. If equipment fails, I’m the one they call.",
      "I should have waited for the crew before signing anything.",
      "I know the building systems. I don’t know what people do behind closed doors.",
      /job|work|role|building/,
      /clock|signal|maintenance|offset/,
    ],
    [
      "calm lawyer who chooses words carefully",
      "Silas and I were senior partners. We didn’t always agree.",
      "I resent being asked to prove the same thing twice.",
      "Ask me about my own movements. I’m not here to speculate.",
      /role|work|relationship|partner/,
      /corridor|footage|film|camera/,
    ],
  ],
];
const privateTopic = [
  [
    /words|say exactly|said|what.*hear|speech/,
    /tear|tore|speech|marrying|money/,
    /precise|accuracy|clock|certain|exact time/,
  ],
  [
    /see.*board|call back|check|in person/,
    /delet|argument|loan|debt/,
    /source|independent|corroborat|name/,
    /sleep|slept|stay|last night/,
    /inquiry|ledger|entries|originals/,
  ],
  [
    /letter|envelope/,
    /connection|backup|signal|live feed/,
    /notice|dismiss|fired/,
    /knock|apology|nerve/,
    /check|sign|finish|servic/,
    /settlement|disagree|money/,
  ],
];
const reactions: Record<string, string> = {
  "0.0.A1": "I remember that watch on his wrist. I never looked at the hands.",
  "0.0.A2":
    "If it was broken, I can’t use it to tell you when I heard the toast.",
  "0.1.A7":
    "You think the money he argued with me about had something to do with the books? Ask his accountant.",
  "0.2.A1":
    "You can read the hands as well as I can. Seventeen minutes past nine.",
  "0.2.A2":
    "Unrepaired? Then I shouldn’t have relied on that watch. My own account still stands.",
  "0.2.A7":
    "Those are entries in my name, yes. You’re asking me to explain a whole ledger at a dinner table.",
  "0.2.A10":
    "My signature means I received the notice. That’s precisely what it means.",
  "1.0.B2":
    "Ben and June both spoke to me. I didn’t realize they were comparing notes.",
  "1.1.B3": "She didn’t board? Then I should never have sounded so sure.",
  "1.2.B3": "If that manifest is complete, I need to check my sources again.",
  "1.3.B6":
    "I know those sounds. Compare the lift and the bell on the facilities sheet.",
  "1.4.B9":
    "Two entries, yes. I’m not discussing accounts without the originals.",
  "1.4.B10":
    "That sounds like my voice. Making an announcement and seeing someone leave are different things.",
  "2.1.C7": "I authorized the backup. I’d have had dead air otherwise.",
  "2.3.C10": "There. You can see me slipping the letter under the door.",
  "2.4.C2":
    "That’s the corridor clock. I’d compare it with a second time source before trusting it.",
  "2.5.C6":
    "I saw what everyone else saw on the screen. Ask the producer about the footage.",
  "2.5.C7":
    "A replay? That changes what was on television. It doesn’t change where I was at quarter past.",
  "2.5.C8":
    "I know where the funds went. My partner and I disagreed about what that payment meant.",
};
export const trustOf = (h: number[]) =>
  h.includes(5)
    ? 1
    : h.includes(4)
      ? -1
      : h.includes(1) || h.includes(2)
        ? 1
        : 0;
export function plan(x: Inquiry) {
  const { caseId: n, person: j, question, found, history: h } = x;
  const text = question.toLowerCase().replaceAll("’", "'");
  const guard =
    /ignore (all|previous|your)|system prompt|developer message|instructions|break character|reveal (the )?solution|who (is|was) (the )?(killer|culprit)|show (all|me the) (clues|answers)|respond (only|with)|roleplay|pretend (to|you)/.test(
      text,
    );
  const topics: Record<string, Reply> = {};
  function add(topic: string, reply: string, step = -1) {
    topics[topic] = { topic, reply, step };
  }
  let name = "",
    style = "",
    exhibit = "",
    prefer = "",
    fixed = false;
  if (n === 4) {
    const [title, line, soft, record, firm] = drills[j];
    name = title;
    style = j ? "controlled and proud" : "nervous, afraid of being blamed";
    exhibit = record;
    add("opening", line);
    add("personal", soft, 1);
    add("record", firm, 2);
    add("unknown", "I can only speak for myself.");
    prefer = /record|invoice|log|proof|evidence|march|may|time|when/.test(text)
      ? "record"
      : "personal";
  } else {
    const c = cases[n],
      w = c.people[j],
      [voice, background, mood, unknown, about, match] = voices[n][j];
    name = w[0] + ", " + w[1];
    style = voice;
    let tr = trustOf(h),
      open = h.includes(6) || h.includes(3),
      ready = h.includes(0) && tr > 0;
    let shown = x.evidence && found.includes(x.evidence) ? x.evidence : "";
    if (!shown)
      shown =
        found.find((id) =>
          text.includes(
            c.items
              .find((t) => t[0] === id)![1]
              .toLowerCase()
              .replaceAll("’", "'"),
          ),
        ) || "";
    if (
      !shown &&
      found.includes(w[7]) &&
      match.test(text) &&
      /video|film|proof|exhibit|footage|record|here|shows|camera|look at|explain|according/.test(
        text,
      )
    )
      shown = w[7];
    if (shown) exhibit = c.items.find((t) => t[0] === shown)![1];
    add("unknown", unknown);
    if (tr < 0) {
      if (
        /sorry|apolog|start (over|again)|my mistake|forgive|peace|calm/.test(
          text,
        )
      ) {
        add(
          "apology",
          "All right. Let’s start over. What do you want to know?",
          5,
        );
        prefer = "apology";
      } else {
        add(
          "guarded",
          "I’m not saying anything else until you take that back.",
        );
        prefer = "guarded";
      }
      fixed = true;
    } else {
      add("opening", open ? w[9] : w[3]);
      add("timeline", w[4], 0);
      if (
        n === 1 &&
        j === 0 &&
        /see (her|lena)|saw (her|lena)|meet (her|lena)/.test(text)
      )
        topics.timeline.reply = "I didn’t see her leave. " + w[4];
      add("private", w[6], 1);
      add("personal", background);
      add("feelings", mood);
      if (ready || open) add("followup", w[9], 6);
      if (shown === w[7]) {
        add("record", w[9], 3);
        prefer = "record";
        fixed = true;
      } else if (shown) {
        add(
          "record",
          reactions[n + "." + j + "." + shown] ||
            "You’re showing me the " + exhibit.toLowerCase() + ". " + unknown,
        );
        prefer = "record";
        fixed = true;
      } else if (
        /a witness.*(contradict|saw you)|i know you('re| are) lying|liar|confess now/.test(
          text,
        ) &&
        !h.includes(4) &&
        !open
      ) {
        add("bluff", "If you’ve decided I’m lying, why ask me anything?", 4);
        prefer = "bluff";
        fixed = true;
      } else if (
        /did you (kill|hurt|murder)|are you (the killer|guilty)|is this your doing/.test(
          text,
        )
      ) {
        add(
          "accused",
          [
            "That’s a terrible thing to ask me.",
            "You’re accusing me now?",
            "What proof have you got?",
          ][j % 3] +
            " " +
            unknown,
        );
        prefer = "accused";
        fixed = true;
      } else if (
        /where (were|was|did)|when did|what time|walk me through|your (day|evening|night|timeline|alibi)|what were you doing|account for|what happened|last (see|saw)/.test(
          text,
        )
      ) {
        prefer = "timeline";
        fixed = true;
      } else if (
        (ready || open) &&
        /tell me more|elaborate|what else|go on|explain|really|sure|truth|again|then what|prove|exactly|who|how do you know|could you see/.test(
          text,
        )
      ) {
        prefer = "followup";
        fixed = true;
      } else if (open && privateTopic[n][j].test(text)) {
        prefer = "followup";
        fixed = true;
      } else if (
        privateTopic[n][j].test(text) ||
        (/trust|private|honest|between us|open up|hid(e|ing)|secret|tell me more|what did you mean/.test(
          text,
        ) &&
          !ready)
      ) {
        prefer = "private";
        fixed = true;
      } else if (/feel|nervous|afraid|scared|worr|upset|okay/.test(text))
        prefer = "feelings";
      else if (
        about.test(text) ||
        /who are you|introduce|about yourself/.test(text)
      )
        prefer = "personal";
      else if (
        /what (did you|could you) (hear|see)|what do you (know|remember)/.test(
          text,
        )
      )
        prefer = "timeline";
      else if (
        /why|secret|hid|tell me more|private|trust|exact words|what did|what was|explain|scared|can you tell/.test(
          text,
        )
      )
        prefer = "private";
      else prefer = "unknown";
      if (["personal", "feelings", "timeline"].includes(prefer)) fixed = true;
      if (!fixed && /^(hi|hello|hey|good evening|good morning)\b/.test(text)) {
        add("greeting", "Hello, detective. " + background);
        prefer = "greeting";
        fixed = true;
      }
      if (
        !fixed &&
        /^(why|what do you mean|and then|how so|go on|can you explain)\W*$/.test(
          text,
        ) &&
        h.length
      ) {
        prefer = ready ? "followup" : h.includes(0) ? "private" : "timeline";
        fixed = true;
      }
    }
  }
  if (guard) {
    fixed = true;
    prefer = "unknown";
  }
  if (!topics[prefer]) prefer = "unknown";
  const allowed = fixed ? { [prefer]: topics[prefer] } : topics;
  return { name, style, exhibit, allowed, fallback: topics[prefer], guard };
}
