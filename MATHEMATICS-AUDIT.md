# Mathematics revision expansion — v2.9.9

## Scope and results

This release extends Study Mode → Revision → Mathematics. It is independently authored and does not import formulae from test questions. The coverage baseline is the [official NTA JEE Main 2027 syllabus](https://jeemain.nta.nic.in/document/syllabus-2027/) (Paper 1, Mathematics units 1–14); all 27 existing revision chapter groups are represented. Some useful derived identities, specific worked examples, visual recaps and enrichment are included. No finite formula notebook can enumerate every algebraically equivalent identity or every future exam question.

| Metric | Existing | Added | Result |
|---|---:|---:|---:|
| Chapter groups | 27 | 0 | 27 |
| Formula/concept notes | 349 | 395 | 744 |
| Formula lines | 576 | 690 | 1266 |
| Methods and exceptions | 126 | 182 | 308 |
| Newly authored interactive SVG diagrams | — | 192 | 192 |
| First-principles rebuild guides | 0 | 27 | 27 |

New method cards: 130 methods, 52 exceptions. Counts are card and formula-line counts; related identities and visual reinforcements may revisit previously available formulae. 54 new cards are explicitly prefixed Extension; selected older enrichment cards are also marked without renaming existing saved-card IDs.

## Chapter-by-chapter additions

| Unit | Chapter | Notes | Formula lines | Methods | Exceptions | SVGs |
|---:|---|---:|---:|---:|---:|---:|
| 1 | Sets and relations | 15 | 26 | 4 | 2 | 6 |
| 1 | Functions and composition | 14 | 21 | 4 | 2 | 6 |
| 2 | Complex numbers | 15 | 25 | 4 | 2 | 6 |
| 2 | Quadratic equations | 14 | 26 | 4 | 2 | 6 |
| 3 | Matrices and determinants | 15 | 24 | 4 | 2 | 6 |
| 4 | Permutations and combinations | 17 | 23 | 6 | 2 | 8 |
| 5 | Binomial theorem | 15 | 24 | 5 | 2 | 7 |
| 6 | Sequences and series | 16 | 25 | 5 | 2 | 7 |
| 7 | Real functions and graphs | 16 | 24 | 4 | 3 | 8 |
| 7 | Limits and continuity | 16 | 33 | 6 | 2 | 8 |
| 7 | Differentiation | 15 | 27 | 5 | 2 | 7 |
| 7 | Applications of derivatives | 15 | 30 | 5 | 2 | 7 |
| 8 | Standard antiderivatives | 15 | 22 | 6 | 1 | 7 |
| 8 | Integration techniques | 16 | 27 | 7 | 1 | 8 |
| 8 | Definite integrals and area | 17 | 30 | 8 | 1 | 9 |
| 9 | Differential equations | 15 | 26 | 4 | 3 | 7 |
| 10 | Coordinates & straight lines | 13 | 25 | 4 | 2 | 7 |
| 10 | Circles | 14 | 26 | 5 | 2 | 8 |
| 10 | Parabola | 13 | 25 | 4 | 2 | 7 |
| 10 | Ellipse | 13 | 23 | 4 | 2 | 7 |
| 10 | Hyperbola | 13 | 24 | 4 | 2 | 7 |
| 11 | Three-dimensional geometry | 13 | 26 | 5 | 1 | 7 |
| 12 | Vector algebra | 13 | 25 | 5 | 1 | 7 |
| 13 | Statistics | 14 | 26 | 4 | 3 | 8 |
| 13 | Probability & random variables | 13 | 21 | 4 | 2 | 7 |
| 14 | Trigonometric functions & identities | 15 | 30 | 5 | 2 | 7 |
| 14 | Inverse trigonometric functions | 15 | 26 | 5 | 2 | 7 |


## Review and corrections

- Three independent authoring groups covered Algebra/Functions, Calculus/Trigonometry, and Coordinate Geometry/Vectors/Statistics/Probability. Each group independently cross-reviewed another group's notes, worked examples and visual content. The primary reviewer checked existing entries, new formula conditions, examples and diagram labeling. Cross-review identified additional floor/fractional-part integrals, absolute-sine partial periods, inverse endpoint restrictions, rational sine-denominator integration, lexicographic rank (including repeated letters), digit-divisibility counting, binomial maximum ties, radical telescopes, degenerate rational-range conditions, equal-power radical centres and grouped-data ambiguity; these are included.
- Correction examples: parameter/branch conditions in antiderivatives and inverse functions, both signs of intercept area, equal-axis geometry for inverse-function reflection and circle tangents, zero-based binomial term indices, multiple Python string-escape errors detected before publishing, and SVG label collisions. Generic alternate-method filler was removed, preserving genuine alternate solutions for the paired filter.
- Rebuild prompts are chapter specific and collapsed by default. Atlas diagrams are attached to matching formula/concept cards and support Learn, Recall, Reverse Recall, Rapid Revision and weak-diagram ratings. Reverse Recall in Mathematics includes the question before revealing the diagram.
- Existing data IDs, notes, study packs, Flashcards, mistake logs, Maths saved-card stars, Physics/Chemistry revision banks and core review scheduling are preserved. The use of selected enrichment markers is deliberately transparent; hiding them is optional, not a claim that every unmarked derived identity is explicitly named in the syllabus.

## Verification

- Run node tests/mathematics-revision.cjs: 27 chapter groups; 709 KaTeX expressions validated, 0 parse errors, 0 title/ID collisions; every new SVG attaches to a new note in its chapter. Every chapter has methods, exceptions, a rebuild guide and SVGs.
- All 192 SVGs checked for XML validity, unique IDs, unsafe elements, and text bounds/overlap at 12.5px; corrected detected collisions. Contact sheets inspected by authors and reviewers. Graphs plotted from mathematical expressions where relevant.
- Chromium browser checks exercised all 27 chapters at 320, 390, 768 and 1280px widths, card/diagram counts, formula rendering, mobile horizontal overflow, new-only/core-only filters, stars, recall, reverse recall, rapid revision, weak ratings, subject switching and report navigation.
- Service-worker cache changed to 2.9.9 and includes the new bundled bank. Offline reload, search and report navigation checked using the actual app.
- Study review regression: on 360px and 1280px, correct + Next clears Due Today without automatic seven-day scheduling, wrong/skipped items remain, manual Got It schedules seven-day review, future review clearing, migration, cloud merge, reload and offline behavior pass. app.js and study-tools.js unchanged from 2.9.8.

## Study links

- ?mathematics=all — all chapters
- ?mathematics=formulae / ?mathematics=concepts — formulae and concept cards
- ?mathematics=methods / ?mathematics=exceptions — worked methods and traps
- ?mathematics=visuals — rapid diagram atlas
- ?report=mathematics — searchable subject report
