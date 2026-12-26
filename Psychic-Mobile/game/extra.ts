export const quicks = [
  [
    "The switched portrait",
    "Three photographs hang in Bay Gallery. At closing, the curator notices two labels have traded places. Which pair?",
    [
      "Left frame · A lighthouse. Label reads “The Crossing”.",
      "Middle frame · A ferry. Label reads “After Rain”.",
      "Right frame · A wet street. Label reads “North Light”.",
      "Catalogue · North Light shows a rainy street. The Crossing shows a ferry.",
    ],
    ["Left and right", "Left and middle", "Middle and right"],
    1,
    "North Light belongs to the street. Move The Crossing to the ferry and After Rain to the lighthouse.",
  ],
  [
    "The missing crown",
    "The stage crown vanished between acts. Where is it now?",
    [
      "Inventory · It had to leave the stage in one of three sealed prop cases.",
      "Scale · The crown weighs 600 g. Empty cases weigh 1 kg each.",
      "Manifest · A contains only a 600 g sandbag. B weighs 1 kg. C weighs 1.6 kg.",
      "Security · The cases have remained sealed since the weigh-in.",
    ],
    ["Case A", "Case B", "Case C"],
    2,
    "A contains the decoy weight. B is empty. C alone can hold the missing 600 g.",
  ],
  [
    "The last announcement",
    "A passenger says the last northbound train left before 20:00. Which service did she hear?",
    [
      "Her words · “Platform six, express, departing now.”",
      "Recorder · Platform six at 19:58. Platform two at 20:03.",
      "Board · The local uses two. The southbound express uses six.",
      "Dispatch · The northbound express was cancelled at 19:42.",
    ],
    ["Southbound express", "Northbound express", "Local"],
    0,
    "The direction was inferred. Only the southbound express matches both platform and time.",
  ],
] as const;
export const gym = [
  [
    "Scene recall",
    1,
    "Memorize the items, then cover the scene.",
    "Brass key · torn ticket · silver cufflink",
    "Which item was silver?",
    "Key/Ticket/Cufflink",
    2,
    "The cufflink was silver.",
  ],
  [
    "Spot the change",
    0,
    "Compare the inventories.",
    "Before · blue book, two pens, tin cup. After · blue book, one pen, tin cup.",
    "What changed?",
    "Pen count/Book color/Cup material",
    0,
    "One pen is missing.",
  ],
  [
    "Pattern recognition",
    5,
    "Find the repeating signal.",
    "Short, long, long, short, long, long, short…",
    "Next two?",
    "Short, long/Long, long/Short, short",
    1,
    "Each short signal is followed by two long ones.",
  ],
  [
    "Timeline",
    2,
    "Place the events in order.",
    "The call preceded dinner. The bell followed the call but preceded dinner.",
    "Second event?",
    "Dinner/Call/Bell",
    2,
    "Call, bell, dinner.",
  ],
  [
    "Decode a note",
    7,
    "Read the first letter of each word.",
    "Rain On Old Frames",
    "Where should you look?",
    "Room/Roof/Road",
    1,
    "R O O F.",
  ],
  [
    "Source tracing",
    3,
    "Trace the rumor.",
    "Bo heard it from Liv. Liv read it in a paper quoting Bo.",
    "Who independently confirmed it?",
    "Nobody/Bo/Liv",
    0,
    "The chain is circular.",
  ],
  [
    "Observation or assumption",
    0,
    "Stay close to the record.",
    "A light switched on behind a curtain.",
    "What is established?",
    "A tenant returned/Someone woke up/The room became brighter",
    2,
    "The change in light has multiple possible causes.",
  ],
  [
    "Hidden concern",
    4,
    "Test an explanation without assuming guilt.",
    "A witness stops speaking when her boss walks in.",
    "Best way to test whether privacy matters?",
    "Accuse her/Offer a private interview/Repeat louder",
    1,
    "Changing the setting tests the effect of the audience.",
  ],
  [
    "Edited recording",
    7,
    "Check frame continuity.",
    "The embedded source counter reads 31, 32, 46, 47.",
    "What can you establish?",
    "A deliberate forgery/Missing frame numbers/A slow clock",
    1,
    "A gap alone does not establish intent.",
  ],
  [
    "Predict a choice",
    6,
    "Use the stated priority.",
    "Ada chooses the cheapest train arriving before noon. A is $9 at noon. B is $12 at 11. C is $15 at 10.",
    "Which train?",
    "A/B/C",
    1,
    "Noon misses the deadline. B costs less than C.",
  ],
] as const;
export const drills = [
  [
    "The reluctant usher",
    "I never saw anyone come in. Please don’t tell the manager.",
    "I’d stepped out. I was afraid of losing my job.",
    "Break log · 20:00–20:10, approved.",
    "I was on my break. I couldn’t see the entrance.",
    "No one entered/The entrance was unobserved/The usher stole the keys",
    1,
    "Fear did not make the account false. Nobody watching is different from nobody entering.",
  ],
  [
    "The polished collector",
    "I bought that vase myself in March. I keep meticulous records.",
    "The invoice is in my partner’s name, if that matters.",
    "Invoice · Purchased in May by a partner.",
    "I signed for delivery in May. It was my partner’s purchase.",
    "The collector bought it in March/The vase is fake/The partner bought it in May",
    2,
    "A dated invoice resolves the contradiction. Confidence alone told you little.",
  ],
] as const;
export function perm(xs: string[]): string[][] {
  return xs.length
    ? xs.flatMap((x) => perm(xs.filter((y) => x !== y)).map((z) => [x, ...z]))
    : [[]];
}
export function daily(date: string) {
  let seed = Math.floor(Date.parse(date) / 86400000),
    rand = (n: number) => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed % n;
    };
  let names = [
    "Eli",
    "Rose",
    "Vik",
    "Sam",
    "Otto",
    "Kit",
    "Ash",
    "Wes",
    "Leo",
    "Alma",
    "Finn",
    "Mei",
  ]
    .map((n) => [n, rand(99999)] as const)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 4)
    .map((a) => a[0]);
  let all = perm(names),
    order = all[rand(24)],
    pool: [string, (p: string[]) => boolean][] = [];
  order.forEach((n, i) =>
    order.forEach((m, j) => {
      if (i !== j)
        pool.push([n + " was not in slot " + (j + 1), (p) => p[j] !== n]);
      if (i < j)
        pool.push([
          n + " arrived before " + m,
          (p) => p.indexOf(n) < p.indexOf(m),
        ]);
      if (j === i + 1)
        pool.push([
          m + " arrived immediately after " + n,
          (p) => p.indexOf(m) === p.indexOf(n) + 1,
        ]);
    }),
  );
  let clues: typeof pool = [];
  while (all.length > 1) {
    let [rule] = pool.splice(rand(pool.length), 1);
    let fewer = all.filter(rule[1]);
    if (fewer.length < all.length) {
      clues.push(rule);
      all = fewer;
    }
  }
  for (let j = clues.length - 1; j >= 0; j--) {
    let rest = clues.filter((_, k) => j !== k);
    if (perm(names).filter((p) => rest.every((x) => x[1](p))).length === 1)
      clues = rest;
  }
  return { names, order, clues };
}
export const variants = [
  [
    "Scene recall",
    1,
    "Look once, then cover the list.",
    "Four candles · one glass · three matches",
    "How many matches?",
    "One/Two/Three",
    2,
    "The match count was three.",
  ],
  [
    "Spot the change",
    0,
    "Check the witness copies.",
    "First · Gray car, westbound, 17:35. Second · Gray car, eastbound, 17:35.",
    "What differs?",
    "Direction/Color/Time",
    0,
    "West became east.",
  ],
  [
    "Pattern recognition",
    5,
    "How do the intervals grow?",
    "1, 3, 6, 10, 15",
    "Next number?",
    "20/21/22",
    1,
    "The differences increase from two to six.",
  ],
  [
    "Timeline",
    2,
    "Find the earliest time.",
    "Clock A is 5 minutes fast and reads 20:10. B reads 20:04 accurately. C is 4 minutes slow and reads 20:05.",
    "Earliest?",
    "A/B/C",
    1,
    "The actual times are 20:05, 20:04 and 20:09.",
  ],
  [
    "Decode a note",
    7,
    "Read the last letters.",
    "Road radio taxi",
    "What initials emerge?",
    "DOI/RRT/DOT",
    0,
    "The final letters are d, o and i.",
  ],
  [
    "Source tracing",
    3,
    "Count firsthand sources.",
    "Two guards saw it independently. Four newspapers quote the guards.",
    "How many independent accounts?",
    "Four/Six/Two",
    2,
    "The articles add no independent observations.",
  ],
  [
    "Observation or assumption",
    0,
    "Separate event from cause.",
    "The recording becomes silent at nine.",
    "What follows?",
    "An empty room/A silent recording/A broken microphone",
    1,
    "A recording alone does not establish the state of the room.",
  ],
  [
    "Hidden concern",
    4,
    "Choose a neutral prompt.",
    "A witness used the word frightened only after the interviewer did.",
    "Best next question?",
    "How frightened were you?/What did you feel?/You were terrified, right?",
    1,
    "An open question avoids suggesting an answer.",
  ],
  [
    "Edited recording",
    7,
    "Follow the timestamps.",
    "18:06, 18:07, 18:05, 18:09",
    "What is certain?",
    "The sequence goes backward/The file is forged/The clock stopped",
    0,
    "The sequence reverses, but the reason is unknown.",
  ],
  [
    "Predict a choice",
    6,
    "Honor both constraints.",
    "Ben wants the shortest walk under $8. Bus costs $5 with ten minutes walking. Tram costs $7 with five minutes walking. Taxi costs $8 with no walking.",
    "Which route?",
    "Tram/Taxi/Bus",
    0,
    "The taxi misses the strict price limit.",
  ],
] as const;
