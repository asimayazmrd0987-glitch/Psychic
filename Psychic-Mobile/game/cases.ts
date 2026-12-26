export type Witness = [
  string,
  string,
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string?,
];
// name, role, portrait, greeting, timeline, private question, response, exhibit, follow-up, disclosure, unlocked clue
export type Clue = [string, string, string, string, string?]; // id, label, action, fact, prerequisite or interview
export type Claim = [string, string, number, string, string]; // alternatives separated by /, accepted sets by |
export type Case = {
  title: string;
  level: string;
  time: string;
  site: string;
  brief: string;
  people: Witness[];
  items: Clue[];
  questions: Claim[];
  hints: string[];
  beats: string[];
  links: string[];
};
export const cases: Case[] = [
  {
    title: "The Silent Dinner",
    level: "Easy",
    time: "5–10",
    site: "Vale House",
    brief:
      "At his daughter’s engagement dinner, hotelier Elias Vale was found dead in his study at 21:20. A guest heard him toast the bride just five minutes earlier. Establish when he was last alive and who could have reached him.",
    people: [
      [
        "Ada Vale",
        "Daughter",
        0,
        "I heard him toast the bride at quarter past. Ask anyone.",
        "I was icing the cake in the kitchen. I heard the glasses ring through the door.",
        "What were his exact words?",
        "I … I can’t remember the words. Everyone stood up. It was supposed to be the happiest night of my life.",
        "A6",
        "Could you see who raised the first glass?",
        "No. All I heard was glass against glass. I suppose I supplied the rest myself.",
        "A9",
      ],
      [
        "Noel Hart",
        "Fiancé",
        1,
        "It’s all a bit of a blur. I’d rather Ada didn’t hear this.",
        "I was at the head of the table at quarter past. I had just torn up my speech.",
        "Why tear up the speech?",
        "Elias said I was marrying for money. I couldn’t thank him in front of everyone.",
        "A6",
        "Whose voice is this?",
        "Mine. I led the toast. Just three words, ‘To my Ada.’ She was still out in the kitchen.",
      ],
      [
        "Iris Bell",
        "Accountant",
        2,
        "Everything was in order when I left.",
        "I left him signing the books at nine sixteen. That watch stopped when he fell.",
        "Why so precise?",
        "I live by the minute, detective. That’s what he paid me for.",
        "A4",
        "Is this you in the corridor?",
        "That’s my coat. If the film says nine past then perhaps your clock runs slow. Have you checked his watch?",
        "A8",
      ],
    ],
    items: [
      [
        "A1",
        "Cracked watch",
        "Turn it over",
        "The hands read 21:17. A tag on the back bears yesterday’s date and repair number 441.",
      ],
      [
        "A2",
        "Repair envelope",
        "Match ticket 441",
        "Yesterday’s intake photo shows this very crack, the hands at 21:17. Ticket 441 reads ‘Movement seized. Returned unrepaired.’",
        "A1",
      ],
      [
        "A3",
        "Table tablet",
        "Play final call",
        "Verified live feed · 21:04. Elias turns the camera around his empty study. ‘I’ll join you once I’ve finished the books.’ He disconnects.",
      ],
      [
        "A4",
        "Corridor reel",
        "Review the uncut film",
        "21:04–21:20 · Verified house time. The plan marks one entrance to the study. Iris Bell enters at 21:06 and leaves at 21:09. No other crossing before discovery at 21:20.",
      ],
      [
        "A5",
        "Marble bookend",
        "Read examiner’s report",
        "A chip matches the impact. One direct blow from this marble bookend, delivered by another person, incapacitated Elias immediately. No delayed mechanism.",
      ],
      [
        "A6",
        "Full wineglass",
        "Check the dinner video",
        "21:15 · Noel raises his glass. ‘To my Ada.’ Everyone rises around an empty chair. The wine at Elias’s place remains untouched.",
      ],
      [
        "A7",
        "Leather ledger",
        "Trace the payments",
        "The bank confirms three payments from the hotel to the personal account of Iris Bell. The audit marks all three unauthorized.",
      ],
      [
        "A10",
        "Folded notice",
        "Unfold the carbon copy",
        "‘Iris, I’m sending this audit to the police at 22:00 tonight.’ Signed Elias Vale. Acknowledged in Iris’s hand at 19:50.",
        "A7",
      ],
      [
        "A8",
        "Iris’s account",
        "Interview Iris",
        "Iris places her departure at 21:16 and says the watch stopped when Elias fell.",
        "talk",
      ],
      [
        "A9",
        "Ada’s correction",
        "Interview Ada",
        "Ada first reported her father’s toast. From the kitchen, she heard glasses but neither saw nor identified the speaker.",
        "talk",
      ],
    ],
    questions: [
      [
        "Who struck Elias?",
        "Noel Hart/Iris Bell/Ada Vale",
        1,
        "A3 A4 A5",
        "Establish who was alone, who entered and whether the attacker had to be present.",
      ],
      [
        "When was the blow delivered?",
        "21:15–21:17/21:04–21:06/21:06–21:09",
        2,
        "A3 A4 A5",
        "Bound the window with the live call, access and the examiner’s findings.",
      ],
      [
        "What caused his death?",
        "A direct blow with a bookend/A delayed injury/Poison in the wine",
        0,
        "A5",
        "Check the object matched by the examiner.",
      ],
      [
        "Why act tonight?",
        "Stop the wedding/Prevent an imminent fraud report/Settle an inheritance dispute",
        1,
        "A7 A10",
        "Connect a financial beneficiary to a deadline.",
      ],
      [
        "What undermines the departure claim?",
        "The toast was late/The call was recorded/The exit appears earlier on film",
        2,
        "A4 A8",
        "Pair the exact statement with an independent record of movement.",
      ],
      [
        "What explains 21:17?",
        "An earlier mechanical failure/The moment of impact/Someone wound the watch back",
        0,
        "A1 A2",
        "Match the number on the object with its service history.",
      ],
      [
        "Could the toast establish Elias was alive?",
        "Yes, Ada saw him/No, Ada misidentified the speaker/No, everyone invented the toast",
        1,
        "A6 A9",
        "Compare Ada’s firsthand experience to the dining room video.",
      ],
    ],
    links: ["A1 A2", "A4 A8", "A6 A9", "A7 A10", "A3 A4"],
    hints: [
      "Which time did a person actually witness?",
      "Turn the watch over and follow the number.",
      "Compare the repair receipt and the corridor film with Iris’s exact words.",
    ],
    beats: [
      "19:50 · Iris signs for a notice. By ten, her theft will be reported.",
      "21:04 · Elias ends a call alone. Two minutes later, Iris enters. The bookend strikes before she leaves at 21:09.",
      "21:15 · ‘To my Ada.’ Noel lifts his glass. Ada hears the chime from the kitchen and imagines her father standing.",
      "21:17 · A time that never mattered. Iris used a watch broken since yesterday to support a false departure. The corridor film rules out both dinner guests.",
      "Source memory · You can remember a sound perfectly and still be wrong about who made it.",
    ],
  },
  {
    title: "The Woman Who Knew Too Much",
    level: "Medium",
    time: "15–25",
    site: "Orr Clinic",
    brief:
      "Psychologist Lena Orr has disappeared. Three witnesses put her on the last ferry. Her office lamp is still burning. Find her and dispatch help before you file your report.",
    people: [
      [
        "Mara Quinn",
        "Receptionist",
        4,
        "Everyone knows she left. I told her brother myself.",
        "A message came through at 18:18. I was locking the front desk.",
        "Did you see her board?",
        "No. I was afraid to admit I hadn’t called back.",
        "B3",
        "Who actually left you that message?",
        "The foundation desk. Here, the original is still on my phone.",
        "B1",
      ],
      [
        "Ben Orr",
        "Brother",
        5,
        "Lena needed space. We’d fought.",
        "Mara called me. I passed it on to June at 18:23.",
        "What did you delete?",
        "A quarrel about a loan. I still owe her half the money.",
        "B1",
        "Did you add anything to Mara’s story?",
        "I said I was certain. I only meant I trusted Mara.",
      ],
      [
        "June Park",
        "Reporter",
        6,
        "Two sources. That’s more than I usually get.",
        "I spoke to Ben after the call from reception.",
        "Can you protect a source without naming them?",
        "I’ll show the order of the calls if you keep the numbers private.",
        "B1",
        "Were your sources independent?",
        "Mara and Ben. Wait … did Ben hear it from Mara too? Take my notes.",
        "B2",
      ],
      [
        "Sol Reed",
        "Caretaker",
        7,
        "I haven’t been near that annex.",
        "I finished my rounds before six. After that I was on the street.",
        "Where did you sleep last night?",
        "In the annex. I’d lose my job if they knew.",
        "B5",
        "What did they call those rooms before the renovation?",
        "Four was Blue. Here’s the old plan. It shows where you can hear the machinery.",
        "B7",
      ],
      [
        "Victor Shaw",
        "Foundation director",
        8,
        "The inquiry can wait. Finding Lena is what matters.",
        "I spent the evening alone in my office. Look at the ferry times.",
        "What was she bringing to the inquiry?",
        "Originals. An unnecessary fuss about a few duplicated entries.",
        "B5",
        "You’re on the annex recording. Why deny it?",
        "A minute at the door hardly counts as a meeting. I suggest you find that boat.",
      ],
    ],
    items: [
      [
        "B4",
        "Handwritten invitation",
        "Compare the calendar",
        "‘Bring the original grant ledger to the annex at 18:00.’ Lena’s diary reads ‘Accepted. Annex, six.’",
      ],
      [
        "B3",
        "Ferry terminal",
        "Request boarding records",
        "The only evening ferry sailed at 18:25. Complete boarding video and manifest show no Lena Orr.",
      ],
      [
        "B5",
        "Annex camera",
        "Scrub the entrance feed",
        "One entrance. Sol leaves the empty annex at 17:55. Lena and Victor enter together at 17:59. Victor leaves alone at 18:12. No other traffic through 18:30.",
      ],
      [
        "B6",
        "Emergency tape",
        "Transcribe the call",
        "18:09 · Lena whispers, ‘He locked me in from outside. I can hear the rehearsal bell twice, then the freight lift.’ The connection breaks.",
      ],
      [
        "B7",
        "Facilities plan",
        "Overlay acoustic surveys",
        "The double bell reaches rooms 2 and 4 only. The freight lift reaches rooms 1 and 4 only. Room 4 was the Blue Room.",
        "B6",
      ],
      [
        "B8",
        "Latch monitor",
        "Read the service log",
        "Room 4 was manually latched at 18:08. Still locked at 18:30. This latch can only be closed from outside.",
        "B6",
      ],
      [
        "B9",
        "Grant ledger",
        "Compare inquiry draft",
        "Signed entries show Victor Shaw billed the same sessions twice. Lena’s draft calls for an inquiry with original records tomorrow morning.",
        "B4",
      ],
      [
        "B1",
        "Mara’s message",
        "Interview Mara",
        "18:18 · Foundation desk to Mara. ‘Dr. Orr took the ferry.’ Mara saw no departure herself.",
        "talk",
      ],
      [
        "B2",
        "June’s source notes",
        "Interview June",
        "June’s two confirmations come from Mara and Ben. Ben’s forwarded message identifies his source as Mara.",
        "talk",
      ],
      [
        "B10",
        "Desk dictation",
        "Request the recording",
        "18:17 · An authenticated office recording captures Victor composing the false ferry message word for word.",
        "link",
      ],
    ],
    questions: [
      [
        "Who confined Lena?",
        "Sol Reed/Mara Quinn/Victor Shaw/Ben Orr/June Park",
        2,
        "B5 B6 B8",
        "Combine occupancy with the call and the latch.",
      ],
      [
        "How and when?",
        "External latch at 18:08/Voluntary seclusion at 17:55/Locked in at 18:18",
        0,
        "B5 B6 B8",
        "Look for a mechanical event corroborated by a call and a visit.",
      ],
      [
        "What was at stake?",
        "A family loan/Exposure of double billing/A reporter’s source",
        1,
        "B4 B9",
        "Connect the request for originals to the upcoming inquiry.",
      ],
      [
        "How was the trail diverted?",
        "A forged ticket/An anonymous article/A false message about a ferry",
        2,
        "B1 B3 B10",
        "Trace the words from their author to the recipient and check them independently.",
      ],
      [
        "How many independent eyewitnesses saw her board?",
        "Two/None/Three",
        1,
        "B1 B2",
        "Trace both of June’s branches to their first source.",
      ],
      [
        "Why exclude the caretaker?",
        "He left before the latch closed/He had no key/He slept elsewhere",
        0,
        "B5 B8",
        "Compare Sol’s exit to the lock time.",
      ],
    ],
    links: ["B1 B2", "B1 B3", "B5 B8", "B6 B7", "B4 B9"],
    hints: [
      "How many people actually saw the ferry?",
      "In Mind Palace, compare Mara’s message with either June’s notes or the boarding record.",
      "Which room belongs to both sound ranges?",
    ],
    beats: [
      "17:55 · Sol leaves. His lie concealed where he slept. Four minutes later Victor walks in with Lena.",
      "18:08 · Faced with a billing inquiry, Victor locks Lena in room 4. A minute later a call carries the sound of a bell and a lift.",
      "18:17 · Back at his desk, Victor dictates a false departure. Mara tells Ben. Both speak to June.",
      "18:30 · Your dispatch reaches the Blue Room. Lena steps into the corridor holding the original ledger.",
      "Corroboration · Three voices can echo one source. Count independent observations.",
    ],
  },

  {
    title: "The Perfect Alibi",
    level: "Hard",
    time: "30–60",
    site: "Wren Penthouse",
    brief:
      "Attorney Silas Wren was found dead at 22:30 inside his locked office. Six people can prove where they were during his last live interview at 22:15. Check the clocks before you trust an alibi.",
    people: [
      [
        "Tess Wren",
        "Estranged spouse",
        9,
        "I had no reason to see him.",
        "I came early, before the junior partner.",
        "Why did you go upstairs?",
        "A private letter. It should never have been in his files.",
        "C2",
        "Why are you carrying an envelope?",
        "It was addressed to me. I kept the envelope. His dismissal memo to Nia was lying beside it.",
      ],
      [
        "Oren Pike",
        "Producer",
        10,
        "The show went out on time. That’s my job.",
        "I never left the control booth. Check the studio feed.",
        "What if a guest loses connection?",
        "You make a choice. Dead air or a backup. Either can cost you your job.",
        "C6",
        "Why does the pen fall exactly the same way?",
        "We lost the line. I aired the entire rehearsal as live. Here are the playout and fault logs.",
        "C7",
      ],
      [
        "Nia Cole",
        "Junior partner",
        11,
        "I liked him better when he was angry. That night he was quiet.",
        "I was the second appointment. I’d cleared out by ten to ten.",
        "What did he hand you?",
        "My notice. I’d already accepted a job across town.",
        "C8",
        "Did you see this letter?",
        "I delivered it. The receipt is attached to the settlement.",
      ],
      [
        "Felix Dane",
        "Former client",
        12,
        "I said some ugly things. I didn’t touch him.",
        "I came after the partner and stayed in the vestibule.",
        "Why didn’t you knock?",
        "I lost my nerve. I pushed an apology under the door.",
        "C3",
        "Was the inner door open?",
        "Shut. Check the delivery camera. It’ll show the letter going under.",
      ],
      [
        "Leah Moss",
        "Manager",
        13,
        "Every camera was serviced this week.",
        "I was downstairs watching the lobby feed. I could see the elevator display.",
        "Did you check every clock?",
        "I signed too soon. The crew hadn’t finished.",
        "C1",
        "Is there another clock on camera?",
        "The elevator runs on city time. Look at the reflection in the glass.",
        "C11",
      ],
      [
        "Cal Rook",
        "Senior partner",
        14,
        "He walked me to the door. You saw him live at quarter past.",
        "I was upstairs right before Felix. There’s a group photo of me downstairs at 22:15.",
        "Did your partner mention a settlement?",
        "We had differences. I have a receipt for every payment.",
        "C2",
        "What proves he was alive when you left?",
        "You have the broadcast. And here’s the original lobby photo. You can check the timestamp yourself.",
        "C9",
      ],
    ],
    items: [
      [
        "C1",
        "Maintenance sheet",
        "Align two city signals",
        "City 21:40 appears at 21:52 on film. City 22:20 appears at 22:32. The engineer confirms a constant offset and no reset between signals.",
      ],
      [
        "C2",
        "Corridor film",
        "Read camera timestamps",
        "Complete camera log · Tess 21:53–21:56, Nia 21:57–22:01, Cal 22:03–22:09, Felix 22:10–22:14. Oren and Leah remain outside. No other visitors.",
      ],
      [
        "C3",
        "Office door",
        "Examine both locks",
        "Only one entrance. Scheduled visitors can access the vestibule until 22:05. Pulling the office door shut automatically latches it. The internal deadbolt was off at discovery. Staff used a master key.",
      ],
      [
        "C4",
        "Courthouse screen",
        "Verify the live call",
        "21:50 city time · Silas answers with a newly issued docket number. A sweep of the room shows he is alive and alone.",
      ],
      [
        "C5",
        "Bronze award",
        "Compare monitor and report",
        "The synchronized medical monitor records an immediately fatal impact at 21:55 city time. Examiner confirms a direct blow from the bronze award delivered by another person in the room.",
      ],
      [
        "C6",
        "Broadcast monitor",
        "Compare rehearsal reel",
        "20:40 rehearsal and 22:15 broadcast · ‘I would never—’ The same pen falls and bounces twice in precisely the same frames.",
      ],
      [
        "C8",
        "Settlement file",
        "Follow the money",
        "Two signed copies differ. Diverted funds went to Cal Rook. Silas’s delivered letter to Cal states he will report the diversion at 23:00.",
      ],
      [
        "C10",
        "Delivery camera",
        "Check the vestibule",
        "Felix slips a letter under a shut office door. Tess retrieves an envelope earlier. Nia leaves with a dismissal memo.",
      ],
      [
        "C7",
        "Playout logs",
        "Interview Oren",
        "Full rehearsal replay at 22:15. The link failed seconds earlier. Oren’s standing instruction was to run a backup on failure.",
        "talk",
      ],
      [
        "C9",
        "Lobby photograph",
        "Interview Cal",
        "Cal claims Silas saw him out and appeared live at 22:15. The verified group photo really does place Cal in the lobby then.",
        "talk",
      ],
      [
        "C11",
        "Elevator reflection",
        "Interview Leah",
        "The independent city clock in the elevator shows 21:55 at corridor time 22:07. The service file confirms a constant offset.",
        "talk",
      ],
    ],
    questions: [
      [
        "Who was inside at the fatal moment?",
        "Tess Wren/Oren Pike/Nia Cole/Felix Dane/Leah Moss/Cal Rook",
        5,
        "C2 C3 C4 C5",
        "Use the corrected visits, room access, last live call and direct impact.",
      ],
      [
        "What anchors the time and method?",
        "Bronze award at 21:55/An earlier fall at 21:50/Bronze award at 22:15",
        0,
        "C4 C5",
        "Verify the last independent response and the monitor.",
      ],
      [
        "What prompted the crime?",
        "A dismissal/A settlement fraud report/A failed broadcast",
        1,
        "C8",
        "Find the beneficiary and the deadline.",
      ],
      [
        "How was the room locked?",
        "Deadbolt from inside/Manager with master key/Automatic latch on exit",
        2,
        "C3",
        "Distinguish the two locks.",
      ],
      [
        "Why is the lobby alibi misleading?",
        "The photo was altered/The program was a replay/City time was wrong",
        1,
        "C6 C7 C9",
        "Check both recordings, the playout decision and the original alibi.",
      ],
      [
        "Why exclude Felix?",
        "He arrived after the blow/He never entered the building/He was in the group photo",
        0,
        "C2 C5",
        "Use the corrected entrance and impact times.",
      ],
      [
        "Why exclude Oren?",
        "Silas was live/Oren wasn’t present and hid a technical fault/Oren was in the elevator",
        1,
        "C2 C7",
        "Account for his location and his independent deception.",
      ],
    ],
    links: ["C1 C2", "C6 C7", "C6 C9", "C2 C5", "C5 C4", "C1 C11"],
    hints: [
      "Find an event observed by two clocks.",
      "The interview contains a small accident. Look for it elsewhere.",
    ],
    beats: [
      "21:50 · Tess and Nia are gone. Silas reads a fresh docket number to the court.",
      "21:51 · Cal enters. The letter on the desk gives him until 23:00 before the diversion becomes public.",
      "21:55 · One strike with the bronze award. The corridor clock is twelve minutes fast. Cal leaves at 21:57, pulling the door to.",
      "21:58 · Felix slides his apology under an already locked door. He is too late.",
      "22:15 · The photo is real. The interview is a replay. Oren concealed a failed link and gave Cal a convenient story.",
      "Anchoring · An alibi can be perfectly true for the wrong minute.",
    ],
  },
];
export const rescue: Claim = [
  "Dispatch help to…",
  "Room 1/Room 2/Room 3/Room 4 · Blue",
  3,
  "B6 B7",
  "Intersect the sounds on the tape with the facilities plan.",
];
export const clock: Claim = [
  "Camera → city time",
  "Subtract 12 minutes/Add 12 minutes/No change",
  0,
  "C1|C11",
  "Check the direction against a shared event.",
];
export function claims(i: number, alt = 5) {
  let q = cases[Math.min(2, i)].questions;
  return i === 1
    ? [rescue, ...q]
    : i >= 2
      ? [clock, ...q.slice(0, 5), ...(i === 3 ? q.slice(5) : [q[alt]])]
      : q;
}
export const visits = [
  ["Tess", 1313, 1316],
  ["Nia", 1317, 1321],
  ["Cal", 1323, 1329],
  ["Felix", 1330, 1334],
] as const;
export const hh = (m: number) =>
  Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
export type Answer = { choice?: number; proof: string[] };
export function valid(q: Claim, a: Answer, found: string[]) {
  return (
    !!a &&
    a.choice === q[2] &&
    q[3]
      .split("|")
      .some(
        (set) =>
          set.split(" ").length === a.proof.length &&
          set
            .split(" ")
            .every((id) => found.includes(id) && a.proof.includes(id)),
      )
  );
}
export const skills = [
  "Observation",
  "Memory",
  "Logic",
  "Deduction",
  "Emotional reasoning",
  "Pattern recognition",
  "Strategy",
  "Attention to detail",
];
export const ladder = [0, 40, 90, 150, 220, 300, 380, 450, 500, 550];
export const ranks = [
  "Rookie",
  "Observer",
  "Investigator",
  "Analyst",
  "Detective",
  "Profiler",
  "Mastermind",
  "Mentalist",
  "Genius",
  "Psychic",
];
