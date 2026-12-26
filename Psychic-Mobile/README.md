# Psychic • First steps

**Start on Android with Psychic.apk.** You can try the game without a developer account. Google Play publication comes later. The APK is signed with a test key. Never use that key for the store.

## Install on Android

1. On your Android phone, download **Psychic.apk** from the chat. Use Android 8 or later with an up-to-date Android System WebView or Chrome. Some older or managed devices may block installations.
2. Open **Files → Downloads → Psychic.apk**. If prompted, go to Settings and allow installation from that specific file manager or browser only if you trust the download. Return and tap **Install → Open**. Turn that permission off again afterward. Keep Play Protect enabled.
3. Choose **Night pursuit** on the Office screen. No login or model download is required. If the screen stays blank, update Android System WebView and Chrome in Google Play and reopen the game.
4. Before switching to a differently signed build, use **Settings → Transfer progress → Show save**. Select and copy the entire text to a private note. The store version may require uninstalling the test build first, which erases local data. Restore via **Transfer progress → Load save**. Loading replaces current progress.

## Win the first board

<div class="screens"><img src="home390.jpg" alt="Office with the Night pursuit button below Start investigation"><img src="board390.jpg" alt="First print board with the knight at bottom left, a fingerprint near the center, and a locked eye toward the top right"></div>

On **First print**, tap the turquoise fingerprint, then tap the gold eye. That is a two-move win. The knight is always selected. It moves two squares in one direction and one sideways. Outlined squares are legal destinations. Jump over crosses. Collect all prints in any order to unlock the eye.

- **Undo** goes back one move. **Redo** goes forward. A different move replaces the branch you undid.
- **Hint** marks a shortest next step from your position. **Restart** clears this attempt. A star means you matched the shortest possible route from the start.
- **Boards** lets you choose 12 Easy, 12 Medium or 12 Hard layouts. Changing boards discards the unfinished route. Completed scores stay saved. Return to Office and open Night pursuit again to resume the current board.
- **Stages** offers 24 short deduction mysteries. Read three clues, choose an explanation and check why it works. Each new board or mystery you solve earns 10 XP. There is no countdown.
- **Start investigation** opens a longer case. Inspect a numbered marker, record evidence, then select Interviews. Ask a question like “Where were you before the toast?” Show a record to challenge testimony. Use Mind Palace to connect records and Deduction to file your report. See **How to play** for detailed help.
- Typed questions use built-in dialogue rules and case-specific written replies. The desktop generative model is excluded. Saves are local to each installation. Keep personal details out of questions and notes.

## Test before you publish

Install on at least one real phone. Start in airplane mode, finish the first board, undo and redo, rotate the phone, close and reopen, then test a typed question using the keyboard. Check the back gesture, sounds, muted mode, large text, a hard board and the save transfer. Repeat on a smaller screen. Use the Play pre-launch report for more devices.

## Make your own signed Google Play file

**APK** installs directly. **AAB** is the Android App Bundle that Google Play uses to deliver optimized APKs. The supplied Psychic-unsigned.aab is for inspection. Build your own signed bundle below.

1. Download and fully extract **Psychic-Mobile-Source.zip**. Install [Android Studio](https://developer.android.com/studio) on your computer. Use **Open** and select the **Psychic-Mobile/android** folder. Keep its sibling **game** folder in place. The compiled game is included. No Node.js is needed for this step.
2. Accept the Gradle sync prompt. Install Android SDK Platform 36 and any build tools Android Studio requests in SDK Manager. Use the bundled JDK. For local testing choose a connected phone with USB debugging or a virtual device and press **Run**. Back up saves before replacing another build.
3. Before your first upload, check **android/app/build.gradle**. I used the provisional application ID **com.asimayaz.psychic**, versionCode **1** and versionName **1.0.0**. Pick a unique permanent applicationId that you control. Changing only applicationId leaves the existing Java namespace intact. After publication keep the ID and increase versionCode for every update.
4. Choose **Build → Generate Signed Bundle / APK → Android App Bundle**. Choose the app module. Select **Create new** for your upload key. Save the .jks outside the source folder. Choose strong passwords, an alias such as psychic-upload and a validity of at least 25 years. Back up the key and credentials securely in separate places. Never post them or include them in a ZIP or GitHub repository.
5. Select **release**, choose an output directory and finish. Use the IDE's Locate link to find **app-release.aab**. See [Android signing instructions](https://developer.android.com/studio/publish/app-signing) for current menu names.

## Publish through Google Play

1. Register and verify a developer account in [Play Console](https://play.google.com/console/). Review the registration fee, device checks and identity requirements there. Create a game named Psychic, choose its language and decide whether it is free or paid.
2. Prepare the listing. A possible short description is “Solve quick knight puzzles, question witnesses and crack three mysteries.” Include real phone screenshots, a 512 × 512 icon and 1024 × 500 feature graphic. The web folder includes a 512 px icon. Confirm you hold rights to the artwork, music and other content.
3. Supply a working support email and public privacy policy URL. Complete Data safety, content rating, ads, app access and target audience declarations based on the final build. Include the fictional homicide and confinement themes. The Android build requests no internet permission, uses no ad or analytics SDK, and stores progress and interview text locally. Optional read-aloud depends on device support and the selected speech service. Verify your final configuration before submitting declarations.
4. Under **Testing → Internal testing**, create a release, enroll in Play App Signing, upload your signed AAB, add testers and share the opt-in link after rollout. Test that build from Google Play.
5. Follow the Console's current closed-test and production access requirements. New personal accounts can be required to run a closed test with at least 12 opted-in testers for 14 continuous days. Internal testing alone does not meet that requirement. Check [Google's current rules](https://support.google.com/googleplay/android-developer/answer/14151465) and [target API requirements](https://support.google.com/googleplay/android-developer/answer/11926878).
6. Resolve any review issues, request production access if required, create the production release and submit for review. Google decides approval and timing. None of these downloads is a public store listing.

## iPhone, web and Linux

**iPhone without Xcode.** Extract Psychic-Web.zip. Upload the files together to an HTTPS static host such as GitHub Pages. For a public Pages site use a dedicated repository containing only the extracted web files at its root. Under Settings → Pages, deploy from the main branch and root folder. Open the published URL in Safari, load the Office screen, then use **Share → Add to Home Screen**. If offered, select Open as Web App. Launch once online and check offline use before relying on it. Clearing website data can remove saves. No hosting has been set up for you.

**Native iPhone app.** Google Play serves Android. Apple uses TestFlight and the App Store. On a Mac with current Xcode and Node.js 22 or later, open Terminal in Psychic-Mobile/ios-app. Run the following commands one at a time.

    npm ci
    npx cap sync ios
    npx cap open ios

In Xcode select the App target, then Signing & Capabilities. Choose a team and unique bundle ID, connect your iPhone, select it, and press Run. For distribution, join the Apple Developer Program, create a matching App Store Connect record, use Product → Archive → Distribute App and test through TestFlight. Complete Apple's privacy, content and review requirements. The project uses Capacitor with Swift Package Manager. No signed IPA is included.

**Linux.** On Ubuntu or Debian install a modern graphical browser, download Psychic-Linux.deb, then open a terminal in Downloads and run the following command.

    sudo apt install ./Psychic-Linux.deb

Launch Psychic from Games or run the command **psychic**. This package launches the local game in a browser. For other distributions open Psychic-Mobile.html directly in a modern browser. Local file saves can vary by browser. Use the same browser and file path each time.

## Edit the game later

Use Node.js 22.18+ or 24. Inside **game**, edit boards.ts for layouts and rules, Pursuit.tsx for board controls, Stages.tsx for mysteries, cases.ts for long stories, dialogue.ts for interviews and style.css for layout. Build with the following commands.

    npm ci
    npm test
    npm run build

Android reads game/dist/index.html automatically on the next build. For iPhone copy that file into ios-app/www and run npx cap sync ios inside ios-app. From the project root use node web.mjs to refresh the web edition, or bash linux/build.sh on Debian to make a new package. The optional Python tests in game use Playwright and /usr/bin/chromium on Linux.

The source was adapted from the editable Psychic project available in the workspace. The separate Psychic.rar attachment could not be inspected for differences. This is a test release. Verify on real devices before distribution.
