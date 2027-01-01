JEE Main CBT 2.9.0 | GitHub Pages

Back up your current library first. Extract the archive and commit ALL its contents into the existing Pages publishing directory, keeping index.html at the same level as before. Keep app.js, config.js, sw.js, manifest.json, vendor/, licenses/ and icons/ together. No build step needed.

Use the same browser, profile and site address to retain local data. Close old tabs and reopen online once to let the service worker install. Offline use covers the app, math fonts and built-in renderers. External images and GitHub sync require connectivity. For future deployments change the version in sw.js when changing cached files.

Study Mode opens first. Use Mock to open the test launcher. Each retake creates a new attempt. Timed attempts run through tab switches and page closure. Expired attempts are graded on return. Use Save & Next or Save & Mark before leaving a question. Practice mode has no deadline.

Backup includes mock attempts, study packs and study metadata. Cloud credentials, daily goals and unfinished study deck positions are device-local. Import only trusted papers and backups. A browser-only mock test is for personal practice.
If an older launcher still appears, finish any exam, then open update.html online once. This updates the app cache without clearing saved data.


Study tools (2.9.0)
Mistakes combines incorrect Study answers and missed questions from completed mocks. Pick a cause after answering or in the log. Practice a filtered set to clear mistakes. Mock scores stay unchanged.
Formula Recall uses keyFormula from study packs and completed mocks. Add custom cards with a cue and an answer. Use $...$ for inline math. Again returns the card for another round. Ratings and personal cards use Study metadata, like classifications.
Photos are saved on this browser in IndexedDB. Use Photo Log > Export photos to keep a separate backup before clearing site data or switching devices. Restore photos imports that backup without overwriting existing photos. Photos are excluded from Cloud Sync and the regular library backup.

Revision tab (2.9.0)
revision-data.js is an independently authored chapter bank for JEE Main Paper 1, separate from study packs, mock questions and Formula Recall. Keep revision.js, revision-data.js, revision-methods.js, revision-additions.js, revision-physics.js, revision-organic.js, revision-physical.js and revision.css alongside index.html. Stars and your last chapter are local to this browser. The scope reference is https://jeemain.nta.nic.in/document/syllabus-2027/

Use Methods for worked shortcuts (tick the two-solution filter to compare approaches) and Exceptions for conditions and counterexamples. Switch on Recall to see a prompt before revealing the reasoning. Search and Saved work with all five views. The example bank in revision-methods.js ships offline and does not read question data.

Subject report lists the full set of methods and exceptions per subject. Search within a report, select New only to see the latest additions for that subject, or open an item to read the worked example in its chapter. Open ?report=physics, ?report=chemistry or ?report=mathematics for direct access. The report is generated from the bundled revision cards.

Physics revision (2.9.0)
Use New in Physics to isolate the new formula and method cards. Direct links use ?physics=formulae and ?physics=methods. In Formulae, expand When to use to check conditions on new cards. The Physics subject report lists methods and exceptions, with New only showing this release’s methods.

Visual Physics Atlas (2.9.16)
All 29 Physics chapters include an expanded Visual Physics Atlas with 541 static SVG diagrams, tailored self-test recall prompts, and inline diagram rendering on matching formula and concept cards.
Open ?physics=visuals for the chapter gallery. Open ?physics=solve for 145 worked constructions with hidden explanations. Load physics-solvers.js before revision.js.

Physical Chemistry revision (Units 1–8 and relevant practical work): choose Chemistry → Physical + practical. Use Hide marked extensions for a more exam-focused pass, New updates only for additions, and Learn/Recall/Reverse Recall/Rapid Revision for the linked SVG atlas. Cards prefixed Extension cover enrichment beyond explicitly listed JEE Main 2027 topics. The generated bank is original, independent of imported tests, and available offline.

Mathematics revision (2.9.17)
The Mathematics Atlas includes 300 static diagrams across 27 chapters. Load math-visuals.js after revision-mathematics.js for the 108 additional linked cards.
Choose Study Mode → Revision → Mathematics. New in Mathematics isolates the new chapter cards. Hide marked extensions removes topics that are not explicitly listed in the Main syllabus (including marked legacy topics). Expand the chapter's “Formula bhool gaye? Rebuild it” for a first-principles approach. Original SVGs are linked to formula/concept cards and available in the chapter atlas in Learn, Recall, Reverse Recall and Rapid Revision modes; rate diagrams Forgot, Partial or Remembered to revisit weak diagrams. The bank ships offline and does not depend on imported question packs.
Deep links: ?mathematics=all, ?mathematics=formulae, ?mathematics=concepts, ?mathematics=methods, ?mathematics=exceptions, ?mathematics=visuals and ?report=mathematics.

Dark Mode hotfix (2.9.10)
KaTeX inline SVG math glyphs (stretchy delimiters, radicals, braces and arrows) no longer receive standalone diagram card styling. Math inherits the surrounding text color; the light paper treatment remains for actual diagrams.


Physics Solve by diagram (2.9.21)
Added 290 worked constructions, 10 per chapter across all 29 Physics chapters, for 435 worked cards total. Existing cards and ratings are preserved. Open ?physics=solve or Study Mode → Revision → Physics → Solve by diagram. Questions and labelled static diagrams appear before the expandable solving step. Chapter counts in this mode show the number of worked diagrams. All cards are bundled offline.
