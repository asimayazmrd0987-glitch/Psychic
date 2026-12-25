// Non-factual beats available to the performer when a disclosure must keep its wording.
const reactions = [
  [
    [
      "Let me think back a second.",
      "Please, I’m trying to get this right.",
      "It’s easier to talk when you ask like that.",
    ],
    [
      "All right. I’ll put it plainly.",
      "Don’t put words in my mouth.",
      "Between us, then.",
    ],
    [
      "Let’s be precise.",
      "You’re making quite a leap.",
      "I appreciate a straightforward question.",
    ],
  ],
  [
    [
      "I keep going over that.",
      "I know how this sounds.",
      "Thank you for letting me explain.",
    ],
    [
      "I’ll tell you what I can.",
      "Don’t drag my family through this.",
      "Okay. Just between us.",
    ],
    [
      "Let me separate what I know from what I think.",
      "I won’t be pushed into guessing.",
      "Off the record, then.",
    ],
    [
      "Hang on, let me think.",
      "I’ve got enough trouble as it is.",
      "You’ll keep this quiet, won’t you?",
    ],
    [
      "For the record, detective.",
      "Careful with that accusation.",
      "I appreciate your discretion.",
    ],
  ],
  [
    [
      "That’s a difficult question.",
      "I’d prefer you kept this civil.",
      "I appreciate you asking quietly.",
    ],
    [
      "Let me walk you through it.",
      "Easy. Give me a second.",
      "All right, I can explain.",
    ],
    [
      "I’ll stick to what I know.",
      "That’s quite an assumption.",
      "I think I can answer that.",
    ],
    [
      "Look, I’ll be straight with you.",
      "Judge me if you like.",
      "Thanks for hearing me out.",
    ],
    [
      "I need to get this right.",
      "Let me finish before you decide.",
      "It’s a relief to say this.",
    ],
    [
      "Let’s stick to the facts.",
      "That’s an allegation, detective.",
      "Thank you for asking directly.",
    ],
  ],
  [],
  [
    ["I’ll try to explain.", "Please don’t shout.", "Can we keep this quiet?"],
    [
      "Let’s go through that carefully.",
      "I take exception to that.",
      "Since you ask so politely.",
    ],
  ],
];
export function respond(x, base, tone) {
  const phrases = reactions[x.caseId][x.person];
  if (["guarded", "apology", "bluff", "greeting"].includes(base.topic))
    return base.reply;
  if (x.recent.at(-1)?.topic === base.topic)
    return "That’s still my answer. " + base.reply;
  if (x.recent.length % 2 === 1 || base.topic === "followup") return base.reply;
  if (tone === "pressed") return phrases[1] + " " + base.reply;
  if (tone === "relieved") return phrases[2] + " " + base.reply;
  if (tone === "reflecting" || x.recent.length === 0)
    return phrases[0] + " " + base.reply;
  return base.reply;
}
