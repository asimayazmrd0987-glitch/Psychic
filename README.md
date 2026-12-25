# PSYCHIC

A single-player mystery game set in Greyhaven. Investigate three cases, present evidence and reconstruct the events. Contains implied homicide and confinement. The AI edition runs a local language model. No paid key or player account is required.

## AI edition

Use Node.js 24, npm, Python 3.10+ and curl on a machine with a supported CPU binary for node-llama-cpp. Tested on x86-64 Linux. Extract the archive, open a terminal inside the psychic directory and run these commands.

    npm ci --ignore-scripts
    python3 setup_model.py
    npm run build
    npm start

Wait for “Interview model ready” and open http://localhost:3000. Open a case and choose Interviews. The AI edition runs entirely on the game host after setup. The game and model are separate. No weights, private credentials, player saves or API tokens are included in the ZIP.

The setup script downloads the [Qwen2.5-1.5B-Instruct Q4_K_M GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF) distribution (about 1.12 GB, Apache 2.0) and checks its SHA-256 digest. Leave several GB free for setup. Downloads resume by chunk. If your network does not support range requests, download qwen2.5-1.5b-instruct-q4_k_m.gguf from that repository as models/qwen.gguf and run the script again for verification. The package uses the CPU prebuilt native module. If it is unavailable, check architecture, Node version and installation of optional npm dependencies. Native source compilation is disabled. The model can take several seconds to warm up or to reply.

GET /api/status shows model health. POST /api/interview handles one question. One request can wait briefly while another finishes. More requests, timeouts or invalid model output can trigger built-in fallback. The server serves the HTML and these endpoints only. It binds to 0.0.0.0 on PORT (default 3000). Use a trusted network and restrict access. Add authentication, TLS, rate limits and concurrency planning before public deployment. Do not expose the project directory. The host receives the current question, witness index, case index, exhibit IDs, question stage IDs and up to two previous questions and topic labels. Browser narration may use a separate speech service. The game server does not store interviews in a database.

In a main case, up to 120 recent exchanges per witness persist in the browser save. Older saved games migrate from the guided history. The two training drills start fresh each time. AI · case line indicates model direction with protected authored wording. AI indicates a checked model paraphrase. Treat suspect statements as fallible. Generated text cannot run commands, change formal verdicts or add arbitrary items. The client accepts progression only through a permitted topic in dialogue.ts. Guided buttons remain available for every necessary item.

## Offline edition

Open the standalone Psychic.html file in a current desktop browser that permits local JavaScript, or serve the included dist directory. From the source folder run `python3 -m http.server 3000 -d dist` and visit http://localhost:3000. The game, illustrations, fonts and music are embedded in one file.

Start investigation follows story order. Each office card opens a different difficulty directly. Use How to play for controls. An active game resumes from the office. Archives also provides access to earlier cases, notes, replay and restart. Your progress is stored in the current browser and origin. Local-file storage varies by browser. To move between browsers, preview and standalone file, use Settings → Export save and then Import save on the destination. Private browsing may discard saves. Narration is optional and depends on the browser’s speech service.

## Build and verify

Use Node.js 24, npm and Python 3. In this directory run the following.

    npm ci --ignore-scripts
    python3 setup_model.py
    npm run build
    npm test
    npm start

The server listens on port 3000. Stop it with Ctrl+C. The build bundles React and TypeScript with esbuild. The production entry point is dist/index.html. No framework server is required.

For the browser suite install Python Playwright with `python3 -m pip install playwright`. The test runner expects Chromium at /usr/bin/chromium. Adjust the executable path in the test scripts for other systems. With the server running, run `python3 playtest.py` , `python3 check.py` and `python3 interview_test.py` (requires a ready model). Tests use fresh browser contexts. The mobile run disconnects the browser network after each load.

- dialogue.ts restricts disclosures. performance.mjs handles voice-specific reactions. server.mjs runs inference. QuestionBox.tsx implements typed conversation.
- manual.ts contains both guides. guides.py creates PDFs with ReportLab, Pillow, pypdf and DejaVu fonts.
- cases.ts contains dialogue, scene exhibits, proof rules and scoring thresholds.
- app.tsx implements the interface, local state, persistence and game flow.
- extra.ts includes short activities and the deterministic daily logic generator.
- test.mjs checks proof references and solutions and enumerates a decade of daily puzzles.
- SPOILERS.md contains the full solutions. Keep it away from players who want to solve the game unaided.

## Extending the story

To add a fourth case, first assign it a new permanent run ID. Slot 3 already holds the Impossible replay. Split the current numeric mapping in app.tsx into an explicit run-to-case map, preserving old saves and the replay. Add a Case record in cases.ts and a new panoramic asset with numbered portrait files under assets. Add marker coordinates in Scene. Use unique exhibit IDs. A clue can be collected directly, depend on another clue, come from a witness or require a link. Match IDs to the speaker and to the scene. Give each witness a timeline, private question, matching exhibit and disclosure. The correct answer index in each Claim starts at zero. A space joins required IDs and a vertical bar separates alternative sets. Add special actions such as a dispatch to Report and claims(). Update case totals, story unlocks, XP, save validation and layouts. Test each allowed path and a plausible alternate suspect. The local bundle contains solutions and is intended for personal play.

## Credits

Original game, dialogue, art direction and mystery adaptation based on the supplied Psychic master prompt. Office, locations and character art were generated for this game using OpenAI image generation. The instrumental score was created with Sound for this game. Click effects use Web Audio. The portraits are fictional. Manrope, Cormorant Garamond, Cinzel and IBM Plex Mono are bundled via Fontsource. Lucide supplies interface icons. Third-party notices are in licenses.

The game uses AI-directed and guided interviews with illustrated text reconstructions. Audio evidence is presented as transcripts. The score measures game actions and has no diagnostic meaning.
