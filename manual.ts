export const manual = [
  [
    "Your first investigation",
    "Start a case, find your first record and follow it into an interview.",
    "office",
    [
      [
        "01   Choose your file",
        "Select Start investigation for the next open story case. To choose a difficulty, open an Office card or visit Case Files. Easy introduces three witnesses, Medium has five and Hard has six. You can move between cases without erasing the others.",
      ],
      [
        "02   Inspect and record",
        "In Scene, use a numbered marker or the matching entry in Scene index. Perform the inspection action and choose Record evidence. A check mark means you kept it. A lock explains which lead to follow first.",
      ],
      [
        "03   Make a first comparison",
        "Open Interviews. Choose a portrait, ask where the person was and ask what they actually saw or heard. Open Evidence to check their account against the record. Save your theory in Notes.",
      ],
      [
        "04   Build a case",
        "In Mind Palace, select two cards and test a relationship. In Deduction, support every claim with the required citations. Use Check draft before filing. You can leave and return at any stage.",
      ],
    ],
    "Try The Silent Dinner first. Examine the watch, follow the service record and ask a guest what words they remember. The cases involve non-graphic homicide and confinement.",
  ],
  [
    "Interview a suspect",
    "A good first question gives the witness room to tell their version.",
    "p0",
    [
      [
        "Ask in your own words",
        "Select a portrait in Interviews. Type up to 320 characters in English and choose Ask or press Enter. Shift+Enter adds a line. Ask one thing at a time. Wait a few seconds for a reply. Cancel keeps your draft. Changing witnesses cancels an unfinished turn.",
      ],
      [
        "Put the story in order",
        "Try “Where were you that evening?” Then ask a personal question such as “What were you worried about?” or “What were you afraid to tell me?” For a deeper answer, try “What else can you tell me?” Follow-ups work best after a timeline and a personal disclosure.",
      ],
      [
        "Present a record",
        "Choose an item under Attach evidence before asking “How does this fit your account?” The attachment is shown for that turn. Challenge offers the direct scripted confrontation. An unrelated exhibit might get a refusal. A useful disclosure can add evidence automatically.",
      ],
      [
        "Watch for a correction",
        "Reopen Transcript to compare the exact questions and replies. Reserved, Receptive and Guarded describe cooperation. A harsh bluff can close the conversation. Try “I’m sorry. Can we start again?” or choose the apology. A nervous person may be honest.",
      ],
    ],
    "The AI can misunderstand you. Verify every statement against collected records. If you get stuck, the guided questions reach the same essential disclosures.",
  ],
  [
    "Put the evidence to work",
    "Separate firsthand observations, secondhand accounts and your own theory.",
    "c1",
    [
      [
        "Evidence and Notes",
        "Search the Evidence tab for an item or phrase. A missing item tells you where to look. Reopen a collected item for its exact wording. Field notes stay with the case. Keep two columns in your notes for what you know and what you suspect.",
      ],
      [
        "Mind Palace",
        "Drag cards to arrange them or use Source 1 and Source 2. Select a relationship, add an optional reason and press Test link. A saved hypothesis can still be wrong. Compare the two text excerpts. Delete mistaken links or use Undo for the last link edit.",
      ],
      [
        "Easy and Medium",
        "In Easy, ask whether a sound identifies a speaker. In Medium, trace who heard a message firsthand. Compare a message with another account or travel record to request more evidence. In Deduction, toggle both sound ranges, choose a room and cite two sources. Dispatch team before filing.",
      ],
      [
        "Hard and Impossible",
        "Record the corridor film, then choose a clock correction in claim 01. Scrub city time to compare it with camera time. Jump to impact appears after its source is recorded. Check whether the intervals actually overlap. Test one alternative in Hard and both in Impossible.",
      ],
    ],
    "A record can be accurate and still answer the wrong question. Before trusting a timestamp, identify which clock produced it.",
  ],
  [
    "File a report and progress",
    "A name alone will never close the case.",
    "c2",
    [
      [
        "Cite the proof",
        "Open each numbered claim in Deduction. Select one explanation and exactly the requested number of collected items. Select a citation again to remove it. The same item may support multiple claims. Read the citation previews before committing.",
      ],
      [
        "Check, file and replay",
        "Check claim and Check draft cost no points. A failed formal report reopens the weak claim and costs one precision point, up to five. Revise and resubmit. On success use Play, Next, Skip or the text reconstruction. Archives keeps scores and lets you restart a case.",
      ],
      [
        "Score out of 100",
        "Earn 40 for a supported verdict, up to 20 for discovery, 15 for testing theories and corroborating accounts, and 10 for following up with two people. Start with 10 independence points and 5 precision points. Each distinct hint costs 2 independence points. Speed does not affect the score.",
      ],
      [
        "XP and challenges",
        "A better score adds the increase to your XP. First case clears award 25, 50 and 100 bonus XP. Quick Cases and the current UTC Daily Mystery give 10 and 5 XP on first clear. Practice in Mind Gym or Interrogation Room. Close Hard for Impossible and all three for The Mirror.",
      ],
    ],
    "Open the fingerprint profile to see rank and first-attempt statistics. A skill needs three samples. These numbers describe in-game activity and have no diagnostic meaning.",
  ],
  [
    "Keep your case files safe",
    "Use Settings to adjust the game, move saves or recover from a problem.",
    "c0",
    [
      [
        "Local saves",
        "Continue investigation resumes the active case. Reopen other files from Archives. Progress is stored by browser, device and address. Clearing site data or leaving private browsing may erase it. A downloaded copy and an online game can have separate saves.",
      ],
      [
        "Move to another device",
        "Use Settings > Export save and keep the JSON private. Open the game on the other device, export any progress you want to keep and use Import save. Confirm replacement. Imports do not merge. Reset erases current progress. Restart replaces just the selected run.",
      ],
      [
        "Sound and accessibility",
        "Choose larger text, increased contrast or reduced motion. Use the scene list and board selectors without dragging. Music, effects and optional spoken replies have separate levels. Your browser or system may use a network service to read replies aloud.",
      ],
      [
        "AI, guided and offline replies",
        "AI means the server model rephrased a reply. AI · case line means the model selected a topic or tone while the game kept authored testimony. Guided choices work without the model. Offline uses built-in replies when the server is busy or absent, including in the single HTML file.",
      ],
    ],
    "The game server receives typed questions, two recent questions and topic labels, witness state and evidence IDs. Main transcripts are saved locally and included in exports. Keep personal information out of the game.",
  ],
] as const;
export const owner = [
  [
    "Run the AI edition",
    "The hosted game works without a player API key. Use these steps for your own copy.",
    "office",
    [
      [
        "Choose the right version",
        "The Cloud preview is private to the workspace owner. The single HTML download runs the game with offline interviews. To give other players generative replies, run the source package on their machine or on a server under your control.",
      ],
      [
        "Prepare a machine",
        "Use Node.js 24, npm, Python 3.10 or newer and curl. The tested system is 64-bit Linux with four CPU cores available. Allow at least 4 GB of available memory and several GB of disk space. The separate model download is about 1.12 GB.",
      ],
      [
        "Install and run",
        "Extract the ZIP. In a terminal inside the psychic project folder, run each command below in order. The download script verifies the model. Wait for Interview model ready. Open http://localhost:3000 and select Interviews inside a case.",
      ],
      [
        "Commands",
        "npm ci --ignore-scripts\npython3 setup_model.py\nnpm run build\nnpm start",
      ],
    ],
    "Use Ctrl+C to stop the local server. After installation, npm start is enough. If the native library cannot load, check the platform notes in README.md. No API key is required.",
  ],
  [
    "Operate and verify",
    "Keep the model separate from your case decisions and your player data.",
    "c1",
    [
      [
        "The response path",
        "The server runs Qwen2.5 1.5B Instruct through node-llama-cpp. Role, cooperation, recent topics and shown evidence constrain the available testimony. The model picks a topic and phrases a reply. Checks can substitute the original line. The client validates the topic and applies authored clue rules.",
      ],
      [
        "Health and verification",
        "Open /api/status on the game server. Ready means the model is loaded. Starting means it is warming up. Offline means the native runtime or model could not load. Test a typed question, attach a clue, switch people and refresh to confirm that the right transcript returns.",
      ],
      [
        "Privacy and capacity",
        "This edition runs one generation at a time. Concurrent requests or a timeout use the built-in path. The server keeps no player database. Questions and selected game context travel to the server. Avoid request-body logging. Treat exported JSON as private.",
      ],
      [
        "Before sharing publicly",
        "The Node process listens on all network interfaces. Keep it on a trusted network. Add TLS, authentication, request limits, monitoring and capacity planning before public use. Do not expose model files or the source directory. Public distribution also requires checking licenses.",
      ],
    ],
    "Never promise that every sentence is accurate. Reports, evidence and scoring follow the authored case rules even if a generated witness reply is unreliable.",
  ],
  [
    "Maintain the game",
    "How to update a character, test a release and preserve saves.",
    "c2",
    [
      [
        "Change a witness",
        "Edit cases.ts for the statement, timeline, private answer, matching exhibit and disclosure. In dialogue.ts update the voice, concerns, evidence reactions and topic patterns at the same case and witness indices. Keep exhibit IDs stable. Leave undisclosed facts out of general replies.",
      ],
      [
        "Update the interface",
        "QuestionBox.tsx handles typed questions, cancellation and transcripts. app.tsx handles case progress and guided dialogue. server.mjs runs inference. manual.ts supplies the player guide. Rebuild and restart the server after changes because it loads the page at startup.",
      ],
      [
        "Regression checks",
        "Run npm test and npm run build. Start the server and run python3 playtest.py, python3 check.py and python3 interview_test.py in another terminal. See README.md for Playwright and Chromium setup. Test the offline path too. Never edit a player’s live save to test.",
      ],
      [
        "Backups and troubleshooting",
        "Export a save before upgrading. Keep the previous build and model digest. If the AI stays offline, verify models/qwen.gguf with setup_model.py, check server logs and restart. If a player is blocked, use a guided timeline, a private question and a follow-up.",
      ],
    ],
    "Keep SPOILERS.md for support. It contains the evidence combinations and endings. Share only the Player Guide with people who want to solve cases themselves.",
  ],
] as const;
