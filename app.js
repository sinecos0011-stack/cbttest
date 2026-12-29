
    /*************************************************************************
     * 1. UPDATED V2 AI PDF-TO-JSON PROMPT & SCHEMA
     *************************************************************************/
    const AI_CONVERSION_PROMPT = `Convert all questions, answer keys, and step-by-step solutions from the attached JEE Mock Test PDF into a single valid JSON object compatible with my "NTA JEE (Main) CBT Engine v2.0".

STRICT FORMATTING & ACCURACY RULES:
1. Output ONLY raw valid JSON (no intro/outro prose). Double-escape ALL LaTeX backslashes in JSON strings (e.g., "\\\\frac{1}{2}", "\\\\ce{H2SO4}", "\\\\Delta", "\\\\sin\\\\theta").
2. Wrap inline math/chemistry in $...$ and display equations in $$...$$.
   - Use KaTeX mhchem ($\\\\ce{...}$) for ALL chemical formulas, ions, isotopes, equilibrium ($\\\\ce{<=>}$), resonance ($\\\\ce{<->}$), and inline reaction arrows with conditions (e.g., "$\\\\ce{R-OH ->[SOCl2][Pyridine] R-Cl}$").

3. ORGANIC CHEMISTRY ACCURACY RULES (CRITICAL — NEVER USE BROKEN ASCII ART OR CRUDE SVGs FOR 2D MOLECULES):
   - For 2D organic molecules, aromatic rings, functional groups, and stereoisomers, ALWAYS use valid, canonical **isomeric SMILES** (rendered accurately by SmilesDrawer):
     * Preserve stereochemistry explicitly: use \`@\` / \`@@\` for chiral centers (e.g., \`C[C@H](O)C(=O)O\`) and \`/\` / \`\\\\\` for E/Z alkenes (e.g., \`C/C=C/C\` for trans-2-butene, \`C/C=C\\\\C\` for cis-2-butene).
     * Write explicit formal charges in brackets: \`[O-]\`, \`[NH3+]\`, \`[N+]#N\`, \`[C+]\`, \`[AlCl4-]\`, \`[Fe(CN)6]4-\`.
     * Verify every atom's valency before outputting (C=4, N=3 or 4+, O=2 or 1-, halogens=1).
   - For multi-step organic reactions / conversions in the question stem, use \`"reactionScheme"\`:
     * \`steps\` array supports:
       - \`{ "type": "mol", "smiles": "Cc1ccccc1", "label": "Toluene", "sublabel": "(A)" }\`
       - \`{ "type": "arrow", "above": "$\\\\ce{CrO2Cl2 / CS2}$", "below": "$\\\\ce{H3O+}$", "kind": "right" }\` (\`kind\`: \`"right"\` | \`"eq"\` | \`"res"\` | \`"retrosyn"\`)
       - \`{ "type": "box", "label": "Major Product (P)" }\` (for unknown product boxes)
       - \`{ "type": "plus" }\` and \`{ "type": "text", "text": "$\\\\ce{HBr}$" }\`
   - For a single standalone organic structure in the stem, use \`"smiles": "..."\` or \`"molecules": [{ "smiles": "...", "label": "..." }]\`.
   - For inline structures inside prose or Match List-I / List-II \`tableHtml\` cells, use \`[smiles:CC(=O)O]\`.
   - Use inline \`"svg"\` in Chemistry ONLY for 3D projections & diagrams SMILES cannot represent: Newman projections, Sawhorse projections, Chair/Boat cyclohexane conformations (axial/equatorial bonds), Fischer crosses, MO diagrams, Energy-Profile curves ($E_a$, $\\\\Delta H$), and curved-arrow mechanisms.

4. OPTION-LEVEL STRUCTURES & DIAGRAMS (CRITICAL FOR ORGANIC & PHYSICS MCQs):
   - Plain text/LaTeX options can remain strings: \`"options": ["$FR$", "$2FR$", ...]\`.
   - Whenever MCQ options in the PDF are **organic structures, graphs, circuits, or diagrams**, use **rich option objects** (rendered automatically in a 2x2 visual card grid):
     * \`{ "smiles": "O=Cc1ccccc1", "text": "Benzaldehyde" }\` (omit \`"text"\` if the PDF shows only the unlabeled structure!)
     * \`{ "svg": "<svg viewBox=\\"0 0 220 140\\">...</svg>", "text": "Optional caption" }\`
     * \`{ "image": "data:image/png;base64,..." }\` (if using cropped images)

5. PHYSICS / MATHS / GENERAL DIAGRAM ACCURACY RULES (\`"svg"\`):
   - Every inline \`svg\` MUST include an explicit \`viewBox="0 0 W H"\`, clean white/transparent background, high-contrast strokes (\`#0f172a\`, \`#1e3a8a\`, \`#dc2626\`), readable font sizes (\`font-size="12"\` to \`14\`), and ZERO overlapping text labels.
   - Keep all coordinates strictly inside the \`viewBox\` with >= 14px padding.
   - Use \`<defs><marker ...>\` for vector/ray/force/current arrowheads (give each marker a unique \`id\` like \`arr-q12\` so multiple SVGs on the same page never collide!).
   - For graphs: draw labeled axes with arrows, origin, tick marks/key intercepts, and asymptotes. For circuits: use standard resistor zigzags, capacitor parallel plates, battery long/short lines, and clear node labels.
   - Add \`"diagramCaption"\` when helpful. For solutions that benefit from a diagram or mechanism pathway, populate \`"solutionSvg"\` or \`"solutionReactionScheme"\`.

6. METADATA & FINAL SELF-CHECK:
   - For every question populate \`"topic"\` (specific JEE chapter), \`"difficulty"\` (\`"Easy"\` | \`"Medium"\` | \`"Hard"\`), \`"idealTimeSec"\`, and \`"keyFormula"\` (1-line core formula/reagent/shortcut in LaTeX/mhchem).
   - MCQs: \`"type": "mcq"\`, 4 options, \`"answer": 1..4\` (1-based integer). Numericals: \`"type": "numerical"\`, \`"answer": <number>\`.
   - Before outputting, verify: (a) JSON parses cleanly, (b) every SMILES has valid valency & stereo, (c) every SVG fits inside its \`viewBox\` with unique marker IDs, and (d) \`"answer"\` matches \`"solution"\`.

EXACT V2.0 JSON SCHEMA:
{
  "meta": {
    "id": "jee-mock-paper-1",
    "title": "JEE (Main) Mock Test Paper",
    "durationMinutes": 180,
    "totalMarks": 300,
    "sectionBAttemptLimit": 5,
    "markingScheme": {
      "A": { "correct": 4, "incorrect": -1, "unattempted": 0 },
      "B": { "correct": 4, "incorrect": -1, "unattempted": 0 }
    },
    "tolerance": 0.02
  },
  "questions": [
    {
      "id": 1,
      "subject": "Chemistry",
      "section": "A",
      "type": "mcq",
      "topic": "Aldehydes, Ketones & Carboxylic Acids",
      "difficulty": "Medium",
      "idealTimeSec": 65,
      "question": "Identify the major product $\\\\mathbf{P}$ in the following reaction sequence:",
      "reactionScheme": {
        "caption": "Etard oxidation followed by Cannizzaro reaction",
        "steps": [
          { "type": "mol", "smiles": "Cc1ccccc1", "label": "Toluene" },
          { "type": "arrow", "above": "$\\\\ce{1. CrO2Cl2 / CS2}$", "below": "$\\\\ce{2. H3O+}$", "kind": "right" },
          { "type": "box", "label": "A" },
          { "type": "arrow", "above": "$\\\\ce{conc. NaOH, \\\\Delta}$", "below": "$\\\\ce{H3O+}$", "kind": "right" },
          { "type": "box", "label": "P + Q" }
        ]
      },
      "smiles": "",
      "molecules": [],
      "svg": "",
      "image": "",
      "tableHtml": "",
      "diagramCaption": "",
      "options": [
        { "smiles": "OCc1ccccc1", "text": "Benzyl alcohol" },
        { "smiles": "O=C(O)c1ccccc1", "text": "Benzoic acid" },
        { "smiles": "O=Cc1ccccc1", "text": "Benzaldehyde" },
        { "smiles": "Oc1ccccc1", "text": "Phenol" }
      ],
      "answer": 1,
      "keyFormula": "$\\\\ce{Ar-CH3 ->[CrO2Cl2] Ar-CHO}$; aldehydes without $\\\\alpha$-H undergo Cannizzaro disproportionation.",
      "solution": "Step-by-step $LaTeX$ / $\\\\ce{mhchem}$ explanation...",
      "solutionSvg": "",
      "solutionReactionScheme": null
    }
  ]
}`;

    const SCHEMA_SNIPPET = `{
  "meta": {
    "id": "unique-slug",
    "title": "JEE (Main) Mock Test Paper",
    "durationMinutes": 180,
    "totalMarks": 300,
    "sectionBAttemptLimit": 5,
    "markingScheme": {
      "A": { "correct": 4, "incorrect": -1, "unattempted": 0 },
      "B": { "correct": 4, "incorrect": -1, "unattempted": 0 }
    },
    "tolerance": 0.02
  },
  "questions": [
    {
      "id": 1,
      "subject": "Physics | Chemistry | Mathematics",
      "section": "A | B",
      "type": "mcq | numerical",
      "topic": "Specific JEE Chapter",
      "difficulty": "Easy | Medium | Hard",
      "idealTimeSec": 90,
      "question": "Supports $LaTeX$, $\\\\ce{mhchem}$, HTML, and [smiles:CC(=O)O]",
      "reactionScheme": { "caption": "...", "steps": [ { "type": "mol|arrow|box|plus|text", "...": "..." } ] },
      "smiles": "Optional single SMILES string",
      "molecules": [ { "smiles": "...", "label": "...", "sublabel": "..." } ],
      "svg": "<svg viewBox=\\"0 0 280 180\\">...</svg> (optional)",
      "image": "data:image/png;base64,... (optional)",
      "tableHtml": "<table>...</table> (optional)",
      "diagramCaption": "Optional figure caption",
      "options": [
        "Plain string option OR rich object:",
        { "smiles": "O=Cc1ccccc1", "text": "Optional caption" },
        { "svg": "<svg>...</svg>", "text": "Optional caption" },
        { "text": "Supports $LaTeX$ and $\\\\ce{...}$" }
      ],
      "answer": 1,
      "keyFormula": "1-line formula / reagent / shortcut in $LaTeX$",
      "solution": "Step-by-step explanation",
      "solutionSvg": "Optional solution diagram SVG",
      "solutionReactionScheme": "Optional solution reactionScheme object"
    }
  ]
}`;

    const MISTAKE_TAGS = [
      'Conceptual Gap',
      'Formula Forgot',
      'Calculation Error',
      'Silly Mistake',
      'Silly / Calc Error',
      'Misread Q',
      'Time Pressure',
      'Guesswork'
    ];

    /*************************************************************************
     * 3. GLOBAL ENGINE STATE & STORAGE
     *************************************************************************/
    const SAVED_TESTS_KEY = 'nta_universal_cbt_v2_store';

    let loadedFullTest = null;
    let activeTest = null;
    let session = null;
    let timerInterval = null;
    let draftResponse = null;
    let showLiveQTimer = true;
    let lastEvaluation = null;

    // Subject Slicer & Custom Timer State (v2.1)
    let selectedSubjects = [];
    let customDurationMinutes = 180;
    let isDurationManuallyEdited = false;

    // Post-Exam Analytics UI Filters
    let activeAnalyticsTab = 'overview';
    let timeSubFilter = 'ALL';
    let timeQuadFilter = 'ALL';
    let chapSubFilter = 'ALL';
    let chapSortMode = 'MARKS_LOST';
    let mistakeSubFilter = 'ALL';
    let mistakeStatusFilter = 'MISTAKES_UNATTEMPTED';
    let mistakeTagFilter = 'ALL';

    /*************************************************************************
     * 4. UTILITY HELPERS
     *************************************************************************/
    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      const colors = {
        success: 'bg-emerald-700 text-white',
        error: 'bg-red-700 text-white',
        info: 'bg-[#003366] text-white'
      };
      el.className = `pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs sm:text-sm font-semibold ${colors[type] || colors.info} transition-opacity duration-300`;
      el.textContent = message;
      container.replaceChildren(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 320);
      }, 2800);
    }

    function copyTextToClipboard(text, successMsg = 'Copied to clipboard!') {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) {
          showToast(successMsg, 'success');
          return;
        }
      } catch (e) {}
      showToast('Copy failed — please select and copy manually from the Schema modal.', 'error');
    }

    function downloadFile(content, filename, mimeType = 'application/json') {
      if (window.AndroidBridge && typeof window.AndroidBridge.saveFile === 'function') {
        try {
          window.AndroidBridge.saveFile(filename, content, mimeType);
          return;
        } catch (e) {}
      }
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    /*************************************************************************
     * 4B. ORGANIC CHEMISTRY (SMILES + REACTION SCHEMES) & DIAGRAM ZOOM ENGINE
     *************************************************************************/
    const CHEM_THEME = {
      C: '#0f172a',
      O: '#dc2626',
      N: '#2563eb',
      F: '#16a34a',
      CL: '#16a34a',
      BR: '#9a3412',
      I: '#7e22ce',
      P: '#ea580c',
      S: '#ca8a04',
      B: '#d97706',
      SI: '#475569',
      H: '#334155',
      BACKGROUND: 'transparent'
    };
    const CHEM_THEME_DARK = {
      C: '#e2e8f0',
      O: '#f87171',
      N: '#60a5fa',
      F: '#4ade80',
      CL: '#4ade80',
      BR: '#fb923c',
      I: '#c084fc',
      P: '#fb923c',
      S: '#facc15',
      B: '#fbbf24',
      SI: '#94a3b8',
      H: '#cbd5e1',
      BACKGROUND: 'transparent'
    };

    function preprocessInlineSmiles(rawHtml) {
      if (!rawHtml || typeof rawHtml !== 'string') return '';
      return rawHtml.replace(/\[smiles:([^\]]+)\]/gi, (_, smi) => {
        const clean = smi.trim();
        return `<span class="chem-inline-mol" data-smiles="${escapeHtml(clean)}" data-mol-w="145" data-mol-h="92"></span>`;
      });
    }

    function buildArrowSvg(kind = 'right') {
      if (kind === 'eq') {
        return `<svg viewBox="0 0 76 18" class="w-16 h-4" xmlns="http://www.w3.org/2000/svg">
          <line x1="4" y1="6" x2="70" y2="6" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="62,2 70,6 62,8" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="72" y1="12" x2="6" y2="12" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="14,10 6,12 14,16" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      }
      if (kind === 'res') {
        return `<svg viewBox="0 0 76 18" class="w-16 h-4" xmlns="http://www.w3.org/2000/svg">
          <line x1="8" y1="9" x2="68" y2="9" stroke="#0f172a" stroke-width="1.7"/>
          <polyline points="14,5 7,9 14,13" fill="none" stroke="#0f172a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="62,5 69,9 62,13" fill="none" stroke="#0f172a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      }
      if (kind === 'retrosyn') {
        return `<svg viewBox="0 0 76 18" class="w-16 h-4" xmlns="http://www.w3.org/2000/svg">
          <line x1="4" y1="6.5" x2="64" y2="6.5" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="4" y1="11.5" x2="64" y2="11.5" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="59,3 70,9 59,15" fill="none" stroke="#0f172a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 76 18" class="w-16 h-4" xmlns="http://www.w3.org/2000/svg">
        <line x1="4" y1="9" x2="68" y2="9" stroke="#0f172a" stroke-width="1.8"/>
        <polyline points="61,4 70,9 61,14" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }

    function buildMoleculeCardHtml(mol, compact = false) {
      const smi = typeof mol === 'string' ? mol : String(mol?.smiles || '').trim();
      if (!smi) return '';
      const label = typeof mol === 'object' ? String(mol.label || '').trim() : '';
      const sublabel = typeof mol === 'object' ? String(mol.sublabel || '').trim() : '';
      const showCarbons = typeof mol === 'object' && mol.showCarbons ? String(mol.showCarbons) : '';
      const w = compact ? 130 : 175;
      const h = compact ? 88 : 122;
      return `
        <div class="chem-mol-card">
          <div class="chem-mol-svg-wrap" data-smiles="${escapeHtml(smi)}" data-mol-w="${w}" data-mol-h="${h}" ${showCarbons ? `data-show-carbons="${escapeHtml(showCarbons)}"` : ''}></div>
          ${label ? `<div class="chem-mol-label">${preprocessInlineSmiles(label)}</div>` : ''}
          ${sublabel ? `<div class="chem-mol-sublabel">${preprocessInlineSmiles(sublabel)}</div>` : ''}
        </div>`;
    }

    function buildReactionSchemeHtml(scheme, compact = false) {
      if (!scheme) return '';
      const steps = Array.isArray(scheme) ? scheme : (Array.isArray(scheme.steps) ? scheme.steps : []);
      if (steps.length === 0) return '';
      const caption = !Array.isArray(scheme) && scheme.caption ? String(scheme.caption).trim() : '';

      const stepsHtml = steps.map(step => {
        if (!step || typeof step !== 'object') return '';
        const t = String(step.type || 'mol').toLowerCase();
        if (t === 'mol' || t === 'molecule') {
          return buildMoleculeCardHtml(step, compact);
        }
        if (t === 'arrow') {
          const above = step.above ? `<div class="chem-arrow-cond">${preprocessInlineSmiles(String(step.above))}</div>` : '<div class="chem-arrow-cond">&nbsp;</div>';
          const below = step.below ? `<div class="chem-arrow-cond">${preprocessInlineSmiles(String(step.below))}</div>` : '<div class="chem-arrow-cond">&nbsp;</div>';
          return `
            <div class="chem-arrow-wrap">
              ${above}
              <div class="chem-arrow-line">${buildArrowSvg(step.kind || 'right')}</div>
              ${below}
            </div>`;
        }
        if (t === 'box' || t === 'unknown') {
          return `<div class="chem-box">${preprocessInlineSmiles(String(step.label || step.text || '?'))}</div>`;
        }
        if (t === 'plus') {
          return `<span class="chem-plus">+</span>`;
        }
        if (t === 'text') {
          return `<div class="px-2 py-1 text-xs sm:text-sm font-semibold text-slate-800">${preprocessInlineSmiles(String(step.text || step.label || ''))}</div>`;
        }
        return '';
      }).join('');

      return `
        <div class="diagram-zoom-wrap w-full">
          ${!compact ? `<button type="button" class="diagram-zoom-btn" data-zoom-title="${escapeHtml(caption || 'Reaction Scheme')}">&#128269; Zoom</button>` : ''}
          <div class="chem-scheme" data-zoom-content="1">${stepsHtml}</div>
          ${caption ? `<div class="text-[11px] font-semibold text-slate-500 mt-1 text-center">${preprocessInlineSmiles(caption)}</div>` : ''}
        </div>`;
    }

    function hasQuestionVisuals(q) {
      return Boolean(
        q.reactionScheme ||
        q.smiles ||
        (Array.isArray(q.molecules) && q.molecules.length > 0) ||
        q.svg ||
        q.image ||
        q.tableHtml
      );
    }

    function buildQuestionVisualsHtml(q, compact = false) {
      if (!hasQuestionVisuals(q)) return '';
      const parts = [];

      if (q.reactionScheme) {
        parts.push(buildReactionSchemeHtml(q.reactionScheme, compact));
      }

      const molList = [];
      if (q.smiles) molList.push({ smiles: q.smiles, label: '' });
      if (Array.isArray(q.molecules)) {
        q.molecules.forEach(m => { if (m && (typeof m === 'string' || m.smiles)) molList.push(m); });
      }
      if (molList.length > 0) {
        parts.push(`
          <div class="diagram-zoom-wrap w-full">
            ${!compact ? `<button type="button" class="diagram-zoom-btn" data-zoom-title="Molecular Structure${molList.length > 1 ? 's' : ''}">&#128269; Zoom</button>` : ''}
            <div class="flex flex-wrap items-center justify-center gap-3 w-full" data-zoom-content="1">
              ${molList.map(m => buildMoleculeCardHtml(m, compact)).join('')}
            </div>
          </div>`);
      }

      if (q.svg) {
        parts.push(`
          <div class="diagram-zoom-wrap">
            ${!compact ? `<button type="button" class="diagram-zoom-btn" data-zoom-title="${escapeHtml(q.diagramCaption || 'Question Diagram')}">&#128269; Zoom</button>` : ''}
            <div class="w-full flex justify-center" data-zoom-content="1">${q.svg}</div>
          </div>`);
      }

      if (q.image) {
        parts.push(`
          <div class="diagram-zoom-wrap">
            ${!compact ? `<button type="button" class="diagram-zoom-btn" data-zoom-title="${escapeHtml(q.diagramCaption || 'Question Figure')}">&#128269; Zoom</button>` : ''}
            <div class="w-full flex justify-center" data-zoom-content="1">
              <img src="${escapeHtml(q.image)}" alt="${escapeHtml(q.diagramCaption || 'Question diagram')}" class="max-w-full max-h-80 h-auto rounded-lg border border-slate-200 bg-white" />
            </div>
          </div>`);
      }

      if (q.tableHtml) {
        parts.push(`<div class="w-full flex justify-center overflow-x-auto">${preprocessInlineSmiles(q.tableHtml)}</div>`);
      }

      if (q.diagramCaption) {
        parts.push(`<div class="text-[11px] font-semibold text-slate-500 text-center">${preprocessInlineSmiles(q.diagramCaption)}</div>`);
      }

      return parts.join('');
    }

    function optionHasVisual(opt) {
      return Boolean(opt && typeof opt === 'object' && (opt.smiles || opt.svg || opt.image));
    }

    function optionToPlainText(opt) {
      if (typeof opt === 'string') return opt.replace(/<[^>]+>/g, ' ').trim();
      if (!opt || typeof opt !== 'object') return '';
      const bits = [];
      if (opt.text) bits.push(String(opt.text).replace(/<[^>]+>/g, ' ').trim());
      if (opt.smiles) bits.push(`[SMILES: ${opt.smiles}]`);
      if (opt.svg) bits.push('[Diagram]');
      if (opt.image) bits.push('[Image]');
      return bits.join(' ');
    }

    function buildOptionContentHtml(opt, optNum, compact = false) {
      if (typeof opt === 'string') {
        return `<span class="text-sm sm:text-base text-slate-800 leading-snug flex-1">${preprocessInlineSmiles(opt)}</span>`;
      }
      const w = compact ? 125 : 175;
      const h = compact ? 82 : 118;
      const caption = opt.text ? `<div class="text-xs sm:text-sm text-slate-800 font-medium text-center mt-1">${preprocessInlineSmiles(String(opt.text))}</div>` : '';

      if (opt.smiles || opt.svg || opt.image) {
        let visualInner = '';
        if (opt.smiles) {
          visualInner = `<div class="chem-mol-svg-wrap" data-smiles="${escapeHtml(opt.smiles)}" data-mol-w="${w}" data-mol-h="${h}"></div>`;
        } else if (opt.svg) {
          visualInner = `<div class="w-full flex justify-center">${opt.svg}</div>`;
        } else if (opt.image) {
          visualInner = `<img src="${escapeHtml(opt.image)}" alt="Option ${optNum}" class="max-w-full h-auto rounded" />`;
        }
        return `
          <div class="flex-1 flex flex-col items-center min-w-0">
            <div class="opt-visual-box diagram-zoom-wrap">
              ${!compact ? `<button type="button" class="diagram-zoom-btn" data-zoom-title="Option (${optNum})${opt.text ? ' — ' + escapeHtml(String(opt.text).replace(/<[^>]+>/g, '')) : ''}">&#128269;</button>` : ''}
              <div class="w-full flex justify-center" data-zoom-content="1">${visualInner}</div>
            </div>
            ${caption}
          </div>`;
      }
      return `<span class="text-sm sm:text-base text-slate-800 leading-snug flex-1">${preprocessInlineSmiles(String(opt.text || ''))}</span>`;
    }

    function renderSmilesInElement(rootEl) {
      if (!rootEl) return;
      const targets = rootEl.querySelectorAll('[data-smiles]');
      if (targets.length === 0) return;

      const hasDrawer = typeof window.SmilesDrawer !== 'undefined' && typeof window.SmilesDrawer.parse === 'function';
      const activeThemeName = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
      targets.forEach(el => {
        if (el.dataset.smilesRendered === '1' && el.dataset.smilesTheme === activeThemeName) return;
        const smi = (el.dataset.smiles || '').trim();
        if (!smi) return;

        if (!hasDrawer) {
          el.innerHTML = `<span class="chem-fallback" title="Loading chemical renderer...">${escapeHtml(smi)}</span>`;
          return;
        }

        const w = Number(el.dataset.molW) || 175;
        const h = Number(el.dataset.molH) || 118;
        const showCarbons = el.dataset.showCarbons || 'default';

        try {
          const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          svgEl.setAttribute('width', String(w));
          svgEl.setAttribute('height', String(h));
          svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
          svgEl.style.maxWidth = '100%';
          svgEl.style.height = 'auto';

          const opts = {
            width: w,
            height: h,
            bondThickness: 1.5,
            bondLength: 20,
            shortBondLength: 0.82,
            bondSpacing: 3.6,
            fontSizeLarge: 11,
            fontSizeSmall: 7,
            padding: 14,
            compactDrawing: true,
            isomeric: true,
            explicitHydrogens: false,
            showCarbons,
            themes: { light: CHEM_THEME, dark: CHEM_THEME_DARK }
          };

          const DrawerClass = window.SmilesDrawer.SvgDrawer || window.SmilesDrawer.Drawer;
          const drawer = new DrawerClass(opts);
          svgEl.classList.add('smiles-svg');

          window.SmilesDrawer.parse(
            smi,
            (tree) => {
              el.innerHTML = '';
              el.appendChild(svgEl);
              drawer.draw(tree, svgEl, activeThemeName, false);
              el.dataset.smilesRendered = '1';
              el.dataset.smilesTheme = activeThemeName;
            },
            (err) => {
              console.warn('SmilesDrawer parse warning for', smi, err);
              el.innerHTML = `<span class="chem-fallback" title="Invalid SMILES syntax">${escapeHtml(smi)}</span>`;
              el.dataset.smilesRendered = '1';
            }
          );
        } catch (err) {
          console.warn('SmilesDrawer render error:', err);
          el.innerHTML = `<span class="chem-fallback">${escapeHtml(smi)}</span>`;
          el.dataset.smilesRendered = '1';
        }
      });
    }

    // Lightbox Zoom Modal State & Handlers
    const zoomModalEl = document.getElementById('diagram-zoom-modal');
    const zoomStageEl = document.getElementById('zoom-modal-stage');
    const zoomTitleEl = document.getElementById('zoom-modal-title');
    const zoomScaleLabel = document.getElementById('zoom-scale-label');
    let currentZoomScale = 1.25;

    function applyZoomScale() {
      zoomStageEl.style.transform = `scale(${currentZoomScale})`;
      zoomScaleLabel.textContent = `${Math.round(currentZoomScale * 100)}%`;
    }

    function openDiagramZoomModal(sourceWrap, titleText) {
      const contentNode = sourceWrap.querySelector('[data-zoom-content]') || sourceWrap;
      zoomTitleEl.textContent = titleText || 'Diagram / Structure Inspector';
      zoomStageEl.innerHTML = contentNode.innerHTML;
      currentZoomScale = 1.25;
      applyZoomScale();
      zoomModalEl.classList.remove('hidden');
      renderMath(zoomStageEl);
    }

    function closeDiagramZoomModal() {
      zoomModalEl.classList.add('hidden');
      zoomStageEl.innerHTML = '';
    }

    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      currentZoomScale = Math.min(2.6, +(currentZoomScale + 0.25).toFixed(2));
      applyZoomScale();
    });
    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      currentZoomScale = Math.max(0.6, +(currentZoomScale - 0.25).toFixed(2));
      applyZoomScale();
    });
    document.getElementById('btn-zoom-reset').addEventListener('click', () => {
      currentZoomScale = 1.0;
      applyZoomScale();
    });
    document.getElementById('btn-close-zoom').addEventListener('click', closeDiagramZoomModal);
    zoomModalEl.addEventListener('click', (e) => { if (e.target === zoomModalEl) closeDiagramZoomModal(); });

    function bindDiagramZoomButtons(rootEl) {
      if (!rootEl) return;
      rootEl.querySelectorAll('.diagram-zoom-btn').forEach(btn => {
        if (btn.dataset.zoomBound === '1') return;
        btn.dataset.zoomBound = '1';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const wrap = btn.closest('.diagram-zoom-wrap');
          if (wrap) openDiagramZoomModal(wrap, btn.dataset.zoomTitle);
        });
      });
    }

    function renderMath(el) {
      if (!el) return;
      if (typeof renderMathInElement === 'function') {
        try {
          renderMathInElement(el, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '\\[', right: '\\]', display: true },
              { left: '$', right: '$', display: false },
              { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false
          });
        } catch (e) {
          console.warn('KaTeX warning:', e);
        }
      }
      renderSmilesInElement(el);
      bindDiagramZoomButtons(el);
    }

    function formatTime(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const h = String(Math.floor(s / 3600)).padStart(2, '0');
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      return `${h}:${m}:${ss}`;
    }

    function formatShortTime(sec) {
      const s = Math.max(0, Math.round(sec || 0));
      if (s < 60) return `${s}s`;
      const m = Math.floor(s / 60);
      const rem = s % 60;
      return rem === 0 ? `${m}m` : `${m}m ${rem}s`;
    }

    function formatDelta(deltaSec) {
      const d = Math.round(deltaSec);
      if (d === 0) return '0s';
      const sign = d > 0 ? '+' : '-';
      return `${sign}${formatShortTime(Math.abs(d))}`;
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function switchView(viewId) {
      ['view-launcher', 'view-instructions', 'view-exam', 'view-result', 'view-study-hub', 'view-study-runner'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', id !== viewId);
      });
      const isStudy = viewId === 'view-study-hub' || viewId === 'view-study-runner';
      document.documentElement.dataset.mode = isStudy ? 'study' : 'mock';
      document.body.dataset.mode = isStudy ? 'study' : 'mock';
      if (typeof syncThemeColorMeta === 'function') syncThemeColorMeta();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Custom Modal
    const modalEl = document.getElementById('custom-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalFooter = document.getElementById('modal-footer');

    function closeModal() { modalEl.classList.add('hidden'); }
    function showModal({ title, html, buttons = [{ label: 'OK', className: 'bg-[#003366] text-white', onClick: closeModal }] }) {
      modalTitle.textContent = title;
      modalBody.innerHTML = html;
      modalFooter.innerHTML = '';
      buttons.forEach(b => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = b.label;
        btn.className = `px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${b.className}`;
        btn.addEventListener('click', () => { if (b.onClick) b.onClick(); });
        modalFooter.appendChild(btn);
      });
      modalEl.classList.remove('hidden');
      renderMath(modalBody);
    }

    document.getElementById('modal-close-x').addEventListener('click', closeModal);
    modalEl.addEventListener('click', (e) => { if (e.target === modalEl) closeModal(); });

    /*************************************************************************
     * 5. FORGIVING JSON PARSER WITH V1 & V2 BACKWARD COMPATIBILITY
     *************************************************************************/
    function stripMarkdownFences(rawText) {
      let txt = rawText.trim();
      const fenceMatch = txt.match(/^```(?:json|JSON)?\s*([\s\S]*?)\s*```$/);
      if (fenceMatch) txt = fenceMatch[1].trim();
      if (!txt.startsWith('{')) {
        const firstBrace = txt.indexOf('{');
        const lastBrace = txt.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
          txt = txt.slice(firstBrace, lastBrace + 1);
        }
      }
      return txt;
    }

    function defaultIdealTimeForSubject(subject) {
      const s = String(subject || '').toLowerCase();
      if (s.includes('chem')) return 60;
      if (s.includes('phys')) return 110;
      if (s.includes('math')) return 140;
      return 90;
    }

    function normalizeDifficulty(diff) {
      const d = String(diff || '').trim().toLowerCase();
      if (d === 'easy') return 'Easy';
      if (d === 'hard' || d === 'tough' || d === 'difficult') return 'Hard';
      return 'Medium';
    }

    function normalizeMcqAnswer(ans) {
      if (typeof ans === 'number' && Number.isInteger(ans) && ans >= 1 && ans <= 4) return ans;
      const s = String(ans ?? '').trim().toUpperCase();
      if (['1', '2', '3', '4'].includes(s)) return Number(s);
      const map = { A: 1, B: 2, C: 3, D: 4 };
      return map[s] || null;
    }

    function parseAndValidateTest(rawInput) {
      let data = rawInput;
      if (typeof rawInput === 'string') {
        const cleaned = stripMarkdownFences(rawInput);
        if (!cleaned) throw new Error('JSON input is empty.');
        try {
          data = JSON.parse(cleaned);
        } catch (err) {
          throw new Error(`JSON syntax error: ${err.message}. Ensure LaTeX backslashes are double-escaped (e.g., "\\\\frac") and there are no trailing commas.`);
        }
      }

      if (!data || typeof data !== 'object' || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error('JSON must be an object with a non-empty "questions" array.');
      }

      const rawMeta = data.meta && typeof data.meta === 'object' ? data.meta : {};
      const title = String(rawMeta.title || 'NTA JEE (Main) Mock Test').trim();
      const durationMinutes = Number(rawMeta.durationMinutes) > 0 ? Number(rawMeta.durationMinutes) : 180;
      const tolerance = Number(rawMeta.tolerance) >= 0 ? Number(rawMeta.tolerance) : 0.02;
      const rawLimit = rawMeta.sectionBAttemptLimit ?? rawMeta.sectionBMaxAttempt;
      const hasExplicitLimit = rawLimit !== undefined && rawLimit !== null && rawLimit !== '';
      const parsedLimit = Number(rawLimit);
      let sectionBAttemptLimit = hasExplicitLimit
        ? (parsedLimit > 0 ? parsedLimit : 9999)
        : 5;

      const ms = rawMeta.markingScheme || {};
      const markingScheme = {
        A: {
          correct: ms.A?.correct !== undefined ? Number(ms.A.correct) : 4,
          incorrect: ms.A?.incorrect !== undefined ? Number(ms.A.incorrect) : -1,
          unattempted: ms.A?.unattempted !== undefined ? Number(ms.A.unattempted) : 0
        },
        B: {
          correct: ms.B?.correct !== undefined ? Number(ms.B.correct) : 4,
          incorrect: ms.B?.incorrect !== undefined ? Number(ms.B.incorrect) : 0,
          unattempted: ms.B?.unattempted !== undefined ? Number(ms.B.unattempted) : 0
        }
      };

      const subjects = [];
      const numberLike = v => ['number','string'].includes(typeof v) && String(v).trim() && Number.isFinite(Number(v));
      if (hasExplicitLimit && (!numberLike(rawLimit) || !Number.isSafeInteger(parsedLimit) || parsedLimit < 0)) throw Error('Invalid Section B limit.');
      for (const key of ['durationMinutes','tolerance']) if (rawMeta[key] != null && (!numberLike(rawMeta[key]) || Number(rawMeta[key]) < 0 || (key==='durationMinutes' && !Number(rawMeta[key])))) throw Error('Invalid '+key);
      for (const section of ['A','B']) {
        const m = markingScheme[section];
        if (Object.keys(m).some(k=>ms[section]?.[k]!==undefined && !numberLike(ms[section][k])) || m.correct<=0 || m.incorrect>0) throw Error('Invalid marking scheme for section '+section);
      }
      const seenIds = new Set();
      const questions = data.questions.map((q, idx) => {
        if (!q || typeof q !== 'object') throw new Error(`Question at index ${idx} is not a valid object.`);
        const id = q.id === undefined ? idx+1 : Number(q.id);
        if (!Number.isSafeInteger(id) || id<1 || seenIds.has(id) || typeof q.id==='boolean') throw Error('Question '+(idx+1)+': expected a unique positive integer ID.');
        seenIds.add(id);
        const validRange = Array.isArray(q.range) && q.range.length===2 && q.range.every(numberLike) && +q.range[0]<=+q.range[1];
        if (q.range!=null && !validRange) throw Error('Invalid range for question '+id);
        const rawType = String(q.type || '').trim().toLowerCase();
        if (rawType==='mcq' && !q.options?.length) throw Error('Missing MCQ options for question '+id);
        const isNum = ['numerical', 'numeric', 'integer', 'int'].includes(rawType) || (!Array.isArray(q.options) || q.options.length === 0);
        const type = isNum ? 'numerical' : 'mcq';

        let section = String(q.section || '').trim().toUpperCase();
        if (section !== 'A' && section !== 'B') section = type === 'mcq' ? 'A' : 'B';

        const subject = String(q.subject || 'General').trim();
        if (!subject || subject in Object.prototype) throw Error('Invalid subject name.');
        if (!subjects.includes(subject)) subjects.push(subject);

        const qText = q.question ?? q.text ?? '';
        if (!String(qText).trim()) throw new Error(`Question #${q.id ?? idx + 1} is missing "question" text.`);

        let options = [];
        let answer;
        if (type === 'mcq') {
          options = Array.isArray(q.options) ? q.options.map(o => {
            if (o && typeof o === 'object') {
              return {
                text: String(o.text ?? o.label ?? '').trim(),
                smiles: String(o.smiles || '').trim(),
                svg: String(o.svg || '').trim(),
                image: String(o.image || '').trim()
              };
            }
            return String(o);
          }) : [];
          if (options.length < 2) throw new Error(`MCQ Question #${q.id ?? idx + 1} must have at least 2 options.`);
          answer = normalizeMcqAnswer(q.answer);
          if (!answer || answer>options.length || options.length>4 || Array.isArray(q.answer)) throw Error('Invalid MCQ answer or option count for question '+id);
        } else {
          answer = Number(q.answer);
          if (!numberLike(q.answer)) throw new Error(`Numerical Question #${q.id ?? idx + 1} has invalid numeric answer "${q.answer}".`);
        }

        const idealTimeSec = Number(q.idealTimeSec) > 0 ? Math.round(Number(q.idealTimeSec)) : defaultIdealTimeForSubject(subject);

        return {
          id: q.id !== undefined ? Number(q.id) : idx + 1,
          subject,
          section,
          type,
          topic: String(q.topic || 'General').trim() || 'General',
          difficulty: normalizeDifficulty(q.difficulty),
          idealTimeSec,
          tolerance: numberLike(q.tolerance) && +q.tolerance>=0 ? +q.tolerance : tolerance,
          question: String(qText),
          smiles: String(q.smiles || '').trim(),
          molecules: Array.isArray(q.molecules) ? q.molecules : [],
          reactionScheme: q.reactionScheme && typeof q.reactionScheme === 'object' ? q.reactionScheme : null,
          svg: String(q.svg || q.diagramSvg || ''),
          image: String(q.image || '').trim(),
          tableHtml: String(q.tableHtml || q.diagramHtml || ''),
          diagramCaption: String(q.diagramCaption || '').trim(),
          options,
          answer,
          range: Array.isArray(q.range) && q.range.length === 2 ? [Number(q.range[0]), Number(q.range[1])] : null,
          keyFormula: String(q.keyFormula || '').trim(),
          solution: String(q.solution || 'No step-by-step solution provided.'),
          solutionSvg: String(q.solutionSvg || ''),
          solutionReactionScheme: q.solutionReactionScheme && typeof q.solutionReactionScheme === 'object' ? q.solutionReactionScheme : null
        };
      });

      if (!hasExplicitLimit) {
        const maxSecBInAnySub = Math.max(0, ...subjects.map(sub => questions.filter(q => q.subject === sub && q.section === 'B').length));
        if (maxSecBInAnySub > 10) sectionBAttemptLimit = 9999;
      }

      let computedTotalMarks = 0;
      let totalAttemptable = 0;
      subjects.forEach(sub => {
        const subQs = questions.filter(q => q.subject === sub);
        const cntA = subQs.filter(q => q.section === 'A').length;
        const cntB = Math.min(subQs.filter(q => q.section === 'B').length, sectionBAttemptLimit);
        totalAttemptable += cntA + cntB;
        computedTotalMarks += (cntA * markingScheme.A.correct) + (cntB * markingScheme.B.correct);
      });

      const totalMarks = computedTotalMarks;
      const id = String(rawMeta.id || `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${questions.length}q`);

      return {
        meta: { id: id in Object.prototype ? 'test-'+id : id, title, durationMinutes, totalMarks, totalAttemptable, sectionBAttemptLimit, markingScheme, tolerance },
        subjects,
        questions
      };
    }

    /*************************************************************************
     * 6. MULTI-TEST LOCAL STORAGE LIBRARY
     *************************************************************************/
    function getSavedStore() {
      try {
        const raw = localStorage.getItem(SAVED_TESTS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (e) { return {}; }
    }

    const DELETED_TESTS_KEY = 'nta_cbt_deleted_tombstones_v1';

    function getDeletedTombstones() {
      try {
        const raw = localStorage.getItem(DELETED_TESTS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (e) { return {}; }
    }

    function writeDeletedTombstones(map) {
      try { localStorage.setItem(DELETED_TESTS_KEY, JSON.stringify(map || {})); } catch (e) {}
    }

    function writeSavedStore(store) {
      try { localStorage.setItem(SAVED_TESTS_KEY, JSON.stringify(store)); } catch (e) {
        showToast('Save failed. Check browser storage and export your results before leaving.', 'error');
        return false;
      }
    }

    function persistCurrentSession() {
      if (!activeTest || !session) return;
      session.updatedAt = Date.now();
      const store = getSavedStore();
      store[activeTest.meta.id] = { fullTest: loadedFullTest || activeTest, test: activeTest, session };
      if (writeSavedStore(store)===false) return false;
      const deleted = getDeletedTombstones();
      if (deleted[activeTest.meta.id]) {
        delete deleted[activeTest.meta.id];
        writeDeletedTombstones(deleted);
      }
    }

    function deleteSavedTest(testId) {
      const store = getSavedStore();
      delete store[testId];
      if (writeSavedStore(store)===false) return false;
      const deleted = getDeletedTombstones();
      deleted[testId] = Date.now();
      writeDeletedTombstones(deleted);
      renderSavedTestsList();
      showToast('Test removed from library.', 'info');
      if (typeof scheduleAutoCloudSync === 'function') scheduleAutoCloudSync();
    }

    function renderSavedTestsList() {
      const store = getSavedStore();
      const entries = Object.values(store).sort((a, b) => (b.session?.updatedAt || 0) - (a.session?.updatedAt || 0));
      const container = document.getElementById('saved-tests-list');
      document.getElementById('saved-count-badge').textContent = `${entries.length} Saved`;

      if (entries.length === 0) {
        container.innerHTML = `<div class="text-center py-8 text-slate-400 text-xs space-y-1">
          <p class="font-semibold text-slate-500">No saved tests yet</p>
          <p>Your attempts will appear here as soon as you start a test.</p>
        </div>`;
        return;
      }

      container.innerHTML = entries.map(({ test, session: sess }) => {
        const answered = Object.values(sess.qState || {}).filter(s => s.status === 'answered' || s.status === 'answered_marked').length;
        const isDone = sess.phase === 'result';
        const scopePill = test.meta.isSliced && test.meta.scopeLabel
          ? `<span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">${escapeHtml(test.meta.scopeLabel)}</span>`
          : '';
        const badge = isDone
          ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">Completed</span>`
          : `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">In Progress</span>`;
        const meta = isDone
          ? `Score: <strong>${sess.finalScore ?? '—'} / ${test.meta.totalMarks}</strong> &bull; ${test.questions.length} Qs`
          : `${answered}/${test.questions.length} Answered &bull; ${sess.practiceMode ? 'Practice Mode' : 'Left: ' + formatTime(sess.deadline?Math.max(0,Math.ceil((sess.deadline-Date.now())/1000)):sess.timeLeft)}`;

        return `
          <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 transition space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs sm:text-sm font-bold text-slate-900 truncate">${escapeHtml(test.meta.title)}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">${meta}</div>
              </div>
              <div class="flex items-center gap-1 shrink-0">${scopePill}${badge}</div>
            </div>
            <div class="flex items-center gap-2">
              <button data-action="${isDone ? 'view-result' : 'resume'}" data-id="${escapeHtml(test.meta.id)}" class="saved-btn flex-1 py-1.5 px-3 rounded-lg bg-[#003366] hover:bg-[#1e3a8a] text-white text-xs font-bold transition">
                ${isDone ? 'View Analytics' : 'Resume Exam'}
              </button>
              <button data-action="retake" data-id="${escapeHtml(test.meta.id)}" class="saved-btn py-1.5 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold transition">Reconfigure</button>
              <button data-action="delete" data-id="${escapeHtml(test.meta.id)}" class="saved-btn py-1.5 px-2.5 rounded-lg bg-white hover:bg-red-50 border border-slate-300 hover:border-red-300 text-red-600 text-xs font-semibold transition">Delete</button>
            </div>
          </div>`;
      }).join('');

      container.querySelectorAll('.saved-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const entry = getSavedStore()[btn.dataset.id];
          if (!entry) return;
          const act = btn.dataset.action;
          if (act === 'delete') deleteSavedTest(btn.dataset.id);
          else if (act === 'resume') {
            loadedFullTest = entry.fullTest || entry.test;
            activeTest = entry.test;
            session = ensureSessionV2Fields(entry.session, activeTest);
            enterExamView();
          } else if (act === 'view-result') {
            loadedFullTest = entry.fullTest || entry.test;
            activeTest = entry.test;
            session = ensureSessionV2Fields(entry.session, activeTest);
            openResultDashboard();
          } else if (act === 'retake') {
            loadedFullTest = entry.fullTest || entry.test;
            activeTest = loadedFullTest;
            openInstructionsView(loadedFullTest);
          }
        });
      });
    }

    function ensureSessionV2Fields(sess, test) {
      if (!sess.timeSpentSec) sess.timeSpentSec = {};
      if (!sess.visitCount) sess.visitCount = {};
      if (!sess.mistakeTags) sess.mistakeTags = {};
      if (!sess.mistakeNotes) sess.mistakeNotes = {};
      if (!sess.starred || typeof sess.starred !== 'object') sess.starred = {};
      if (!sess.studyChecked || typeof sess.studyChecked !== 'object') sess.studyChecked = {};
      if (typeof sess.studyMode !== 'boolean') sess.studyMode = false;
      test.questions.forEach(q => {
        if (sess.timeSpentSec[q.id] === undefined) sess.timeSpentSec[q.id] = 0;
        if (sess.visitCount[q.id] === undefined) sess.visitCount[q.id] = 0;
        if (!Array.isArray(sess.mistakeTags[q.id])) sess.mistakeTags[q.id] = [];
        if (typeof sess.mistakeNotes[q.id] !== 'string') sess.mistakeNotes[q.id] = '';
        if (typeof sess.starred[q.id] !== 'boolean') sess.starred[q.id] = false;
      });
      return sess;
    }

    /*************************************************************************
     * 7. LAUNCHER HANDLERS
     *************************************************************************/
    const errorBox = document.getElementById('loader-error-box');
    const errorMsg = document.getElementById('loader-error-msg');
    function showLoaderError(msg) { errorMsg.textContent = msg; errorBox.classList.remove('hidden'); }
    function clearLoaderError() { errorBox.classList.add('hidden'); }

    function handleLoadTest(rawInput) {
      clearLoaderError();
      try {
        loadedFullTest = parseAndValidateTest(rawInput);
        activeTest = loadedFullTest;
        openInstructionsView(loadedFullTest);
      } catch (err) {
        showLoaderError(err.message);
      }
    }

    const tabUpload = document.getElementById('tab-upload-json');
    const tabPaste = document.getElementById('tab-paste-json');
    const panelUpload = document.getElementById('panel-upload-json');
    const panelPaste = document.getElementById('panel-paste-json');

    function setLoaderTab(mode) {
      const isUp = mode === 'upload';
      panelUpload.classList.toggle('hidden', !isUp);
      panelPaste.classList.toggle('hidden', isUp);
      tabUpload.className = isUp
        ? 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold bg-white text-[#003366] border border-b-0 border-slate-200 -mb-px'
        : 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900';
      tabPaste.className = !isUp
        ? 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold bg-white text-[#003366] border border-b-0 border-slate-200 -mb-px'
        : 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900';
    }
    tabUpload.addEventListener('click', () => setLoaderTab('upload'));
    tabPaste.addEventListener('click', () => setLoaderTab('paste'));

    const dropzone = document.getElementById('json-dropzone');
    const fileInput = document.getElementById('json-file-input');

    function readJsonFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => handleLoadTest(e.target.result);
      reader.onerror = () => showLoaderError('Failed to read the selected file.');
      reader.readAsText(file);
    }

    dropzone.tabIndex=0;
    dropzone.setAttribute('role','button');
    dropzone.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();fileInput.click();}});
    dropzone.addEventListener('click', e => {if(e.target!==fileInput) fileInput.click();});
    fileInput.addEventListener('change', (e) => { if (e.target.files[0]) readJsonFile(e.target.files[0]); fileInput.value = ''; });
    dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dropzone-active'); });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dropzone-active'));
    dropzone.addEventListener('drop', (e) => { e.preventDefault(); dropzone.classList.remove('dropzone-active'); if (e.dataTransfer.files[0]) readJsonFile(e.dataTransfer.files[0]); });

    document.getElementById('btn-load-pasted').addEventListener('click', () => handleLoadTest(document.getElementById('json-paste-textarea').value));
    document.getElementById('btn-clear-paste').addEventListener('click', () => { document.getElementById('json-paste-textarea').value = ''; clearLoaderError(); });

    const STUDY_PACK_PROMPT = `Generate a JEE (Main) Study Mode Revision Pack JSON (v2.0) for the requested chapter/topic.
Return ONLY valid JSON with:
{
  "meta": { "id": "study-topic-slug", "title": "Chapter Revision Pack (N Qs)", "durationMinutes": 45, "sectionBAttemptLimit": 999, "markingScheme": { "A": {"correct":4,"incorrect":-1,"unattempted":0}, "B": {"correct":4,"incorrect":-1,"unattempted":0} }, "tolerance": 0.02 },
  "questions": [
    {
      "id": 1, "subject": "Chemistry", "section": "A", "type": "MCQ", "topic": "Aldehydes & Ketones",
      "question": "Clear question text using KaTeX $...$ and \\ce{...}",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "answer": "1",
      "keyFormula": "Core formula / reagent rule / named reaction shortcut (used for Study Hints & Flashcards)",
      "solution": "Step 1: Identify functional group...\n\nStep 2: Apply reagent mechanism...\n\nStep 3: Final product & common trap.",
      "smiles": "optional_isomeric_smiles_for_organic",
      "reactionScheme": { "steps": [{ "type": "mol", "smiles": "CC=O", "label": "Acetaldehyde" }, { "type": "arrow", "above": "dil. NaOH", "below": "Δ" }, { "type": "mol", "smiles": "CC=CC=O", "label": "Crotonaldehyde" }] }
    }
  ]
}
RULES: Always include a crisp keyFormula and multi-step solution separated by blank lines (\n\n) so Progressive 3-Stage Reveal and Auto Flashcards work smoothly.`;


    const schemaModal = document.getElementById('schema-modal');
    document.getElementById('ai-prompt-preview').textContent = AI_CONVERSION_PROMPT;
    document.getElementById('study-prompt-preview').textContent = STUDY_PACK_PROMPT;
    document.getElementById('json-schema-preview').textContent = SCHEMA_SNIPPET;

    function switchPromptTab(tab) {
      const tabs = { mock: 'prompt-tab-mock', study: 'prompt-tab-study', schema: 'prompt-tab-schema' };
      const panels = { mock: 'prompt-panel-mock', study: 'prompt-panel-study', schema: 'prompt-panel-schema' };
      Object.keys(tabs).forEach(k => {
        const active = k === tab;
        const btn = document.getElementById(tabs[k]);
        const pan = document.getElementById(panels[k]);
        if (pan) pan.classList.toggle('hidden', !active);
        if (btn) {
          btn.className = active
            ? 'px-3.5 py-2 rounded-t-xl text-xs font-extrabold bg-white text-[#003366] border border-b-0 border-slate-200 -mb-px'
            : 'px-3.5 py-2 rounded-t-xl text-xs font-bold text-slate-600 hover:text-slate-900';
        }
      });
    }
    document.getElementById('prompt-tab-mock').addEventListener('click', () => switchPromptTab('mock'));
    document.getElementById('prompt-tab-study').addEventListener('click', () => switchPromptTab('study'));
    document.getElementById('prompt-tab-schema').addEventListener('click', () => switchPromptTab('schema'));

    document.getElementById('btn-open-schema-modal').addEventListener('click', () => { switchPromptTab('mock'); schemaModal.classList.remove('hidden'); });
    document.getElementById('btn-close-schema').addEventListener('click', () => schemaModal.classList.add('hidden'));
    schemaModal.addEventListener('click', (e) => { if (e.target === schemaModal) schemaModal.classList.add('hidden'); });
    document.getElementById('btn-modal-copy-prompt').addEventListener('click', () => copyTextToClipboard(AI_CONVERSION_PROMPT, 'v2.0 Mock Test Prompt copied!'));
    document.getElementById('btn-modal-copy-study-prompt').addEventListener('click', () => copyTextToClipboard(STUDY_PACK_PROMPT, 'v2.0 Study Pack Prompt copied!'));

    /*************************************************************************
     * 8. PRE-EXAM INSTRUCTIONS VIEW & SUBJECT SLICER (v2.1)
     *************************************************************************/
    const declCheckbox = document.getElementById('declaration-checkbox');
    const startBtn = document.getElementById('btn-start-exam');
    const nameInput = document.getElementById('candidate-name-input');
    const optStudyMode = document.getElementById('opt-study-mode');
    const optPractice = document.getElementById('opt-practice-mode');
    const optSecBNeg = document.getElementById('opt-secb-neg');
    optStudyMode.addEventListener('change', () => {
      if (optStudyMode.checked) optPractice.checked = true;
    });
    const slicerDurationInput = document.getElementById('slicer-duration-input');

    function updateStartBtn() {
      const ok = declCheckbox.checked && selectedSubjects.length > 0;
      startBtn.disabled = !ok;
      startBtn.className = ok
        ? 'px-8 py-3 rounded-xl font-extrabold text-sm tracking-wide transition shadow-md bg-[#16a34a] hover:bg-green-700 text-white cursor-pointer'
        : 'px-8 py-3 rounded-xl font-extrabold text-sm tracking-wide transition shadow-sm bg-slate-300 text-slate-500 cursor-not-allowed';
    }
    optSecBNeg.addEventListener('change',refreshInstructionsPreview);
    declCheckbox.addEventListener('change', updateStartBtn);

    function computeScopeLabel(fullTest, selSubs) {
      if (selSubs.length === fullTest.subjects.length) {
        return fullTest.subjects.length === 1 ? `${selSubs[0]} Only` : `Full Test (${selSubs.length} Subjects)`;
      }
      if (selSubs.length === 1) return `${selSubs[0]} Only`;
      return selSubs.join(' + ');
    }

    function computeAutoScaledDuration(fullTest, selSubs) {
      const totalQs = fullTest.questions.length;
      if (selSubs.length === fullTest.subjects.length || totalQs === 0) {
        return fullTest.meta.durationMinutes;
      }
      const selQs = fullTest.questions.filter(q => selSubs.includes(q.subject)).length;
      return Math.max(5, Math.round(fullTest.meta.durationMinutes * (selQs / totalQs)));
    }

    function buildSlicedTest(fullTest, selSubs, durationMins) {
      const isSliced = selSubs.length < fullTest.subjects.length;
      const scopeLabel = computeScopeLabel(fullTest, selSubs);
      const filteredQs = fullTest.questions.filter(q => selSubs.includes(q.subject));
      const ms = fullTest.meta.markingScheme;
      const cap = fullTest.meta.sectionBAttemptLimit;

      let totalMarks = 0;
      let totalAttemptable = 0;
      selSubs.forEach(sub => {
        const subQs = filteredQs.filter(q => q.subject === sub);
        const cntA = subQs.filter(q => q.section === 'A').length;
        const cntB = Math.min(subQs.filter(q => q.section === 'B').length, cap);
        totalAttemptable += cntA + cntB;
        totalMarks += (cntA * ms.A.correct) + (cntB * ms.B.correct);
      });

      const sliceSuffix = isSliced
        ? '__' + selSubs.map(s => s.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 4)).join('-')
        : '';

      return {
        meta: {
          ...fullTest.meta,
          id: `${fullTest.meta.id}${sliceSuffix}`,
          durationMinutes: Math.max(5, Number(durationMins) || fullTest.meta.durationMinutes),
          totalMarks: isSliced ? totalMarks : (fullTest.meta.totalMarks || totalMarks),
          totalAttemptable,
          isSliced,
          scopeLabel
        },
        subjects: [...selSubs],
        questions: filteredQs
      };
    }

    function renderSubjectSlicerUI() {
      if (!loadedFullTest) return;
      const grid = document.getElementById('slicer-subjects-grid');
      const multipleSubs = loadedFullTest.subjects.length > 1;

      grid.innerHTML = loadedFullTest.subjects.map(sub => {
        const subQs = loadedFullTest.questions.filter(q => q.subject === sub);
        const cntA = subQs.filter(q => q.section === 'A').length;
        const cntB = subQs.filter(q => q.section === 'B').length;
        const isChecked = selectedSubjects.includes(sub);

        return `
          <div class="rounded-xl border-2 p-3 transition flex flex-col justify-between gap-2 ${
            isChecked ? 'border-[#003366] bg-white shadow-xs' : 'border-slate-200 bg-slate-100/70 opacity-75'
          }">
            <label class="flex items-start gap-2.5 cursor-pointer select-none">
              <input type="checkbox" data-slicer-sub="${escapeHtml(sub)}" ${isChecked ? 'checked' : ''} class="slicer-sub-cb mt-0.5 w-4 h-4 accent-[#003366] rounded cursor-pointer shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="font-extrabold text-xs sm:text-sm text-slate-900 truncate">${escapeHtml(sub)}</div>
                <div class="text-[11px] text-slate-500">${subQs.length} Qs (Sec A: ${cntA}${cntB > 0 ? `, Sec B: ${cntB}` : ''})</div>
              </div>
            </label>
            ${multipleSubs ? `
              <div class="flex justify-end">
                <button type="button" data-solo-sub="${escapeHtml(sub)}" class="slicer-solo-btn px-2 py-0.5 rounded-md text-[10px] font-bold border transition ${
                  (isChecked && selectedSubjects.length === 1)
                    ? 'bg-[#003366] text-white border-[#003366]'
                    : 'bg-blue-50 hover:bg-blue-100 text-[#003366] border-blue-200'
                }">
                  ${(isChecked && selectedSubjects.length === 1) ? 'Solo Active' : 'Solo Only'}
                </button>
              </div>` : ''}
          </div>`;
      }).join('');

      grid.querySelectorAll('.slicer-sub-cb').forEach(cb => {
        cb.addEventListener('change', () => {
          const sub = cb.dataset.slicerSub;
          if (cb.checked) {
            if (!selectedSubjects.includes(sub)) {
              selectedSubjects = loadedFullTest.subjects.filter(s => selectedSubjects.includes(s) || s === sub);
            }
          } else {
            if (selectedSubjects.length <= 1) {
              cb.checked = true;
              showToast('At least 1 subject must be selected.', 'error');
              return;
            }
            selectedSubjects = selectedSubjects.filter(s => s !== sub);
          }
          if (!isDurationManuallyEdited) {
            customDurationMinutes = computeAutoScaledDuration(loadedFullTest, selectedSubjects);
          }
          renderSubjectSlicerUI();
          refreshInstructionsPreview();
        });
      });

      grid.querySelectorAll('.slicer-solo-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedSubjects = [btn.dataset.soloSub];
          isDurationManuallyEdited = false;
          customDurationMinutes = computeAutoScaledDuration(loadedFullTest, selectedSubjects);
          renderSubjectSlicerUI();
          refreshInstructionsPreview();
        });
      });

      document.getElementById('btn-slicer-select-all').classList.toggle('hidden', !multipleSubs);
    }

    function refreshInstructionsPreview() {
      if (!loadedFullTest) return;
      const previewTest = buildSlicedTest(loadedFullTest, selectedSubjects, customDurationMinutes);
      const { meta, subjects, questions } = previewTest;

      document.getElementById('slicer-scope-badge').textContent = meta.scopeLabel;
      document.getElementById('slicer-sel-qs').textContent = questions.length;
      document.getElementById('slicer-max-att').textContent = meta.totalAttemptable;
      document.getElementById('slicer-max-marks').textContent = meta.totalMarks;
      slicerDurationInput.value = meta.durationMinutes;

      document.getElementById('inst-header-title').textContent = meta.title;
      document.getElementById('inst-header-sub').textContent = `${subjects.join(' • ')} (${questions.length} Questions${meta.isSliced ? ' — Sliced' : ''})`;
      document.getElementById('inst-header-meta').innerHTML = `
        <span><strong>Duration:</strong> ${meta.durationMinutes} Mins</span>
        <span class="opacity-40">|</span>
        <span><strong>Max Marks:</strong> ${meta.totalMarks}</span>`;

      const hasCap = subjects.some(sub => questions.filter(q => q.subject === sub && q.section === 'B').length > meta.sectionBAttemptLimit);
      document.getElementById('inst-pattern-badge').textContent = hasCap
        ? `${questions.length}-Q Pattern (Sec B: Any ${meta.sectionBAttemptLimit})`
        : `${questions.length}-Q Pattern (All Compulsory)`;

      const tbody = document.getElementById('inst-structure-tbody');
      let totalA = 0, totalB = 0, totalCapB = 0;
      tbody.innerHTML = subjects.map((sub, i) => {
        const subQs = questions.filter(q => q.subject === sub);
        const cntA = subQs.filter(q => q.section === 'A').length;
        const cntB = subQs.filter(q => q.section === 'B').length;
        const capB = Math.min(cntB, meta.sectionBAttemptLimit);
        const subMax = cntA * meta.markingScheme.A.correct + capB * meta.markingScheme.B.correct;
        totalA += cntA; totalB += cntB; totalCapB += capB;

        const secBText = cntB === 0 ? '—' : (cntB > meta.sectionBAttemptLimit
          ? `${cntB} Qs — Attempt any ${meta.sectionBAttemptLimit} (+${meta.markingScheme.B.correct} / ${meta.markingScheme.B.incorrect})`
          : `${cntB} Qs (+${meta.markingScheme.B.correct} / ${meta.markingScheme.B.incorrect})`);

        return `
          <tr class="${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}">
            <td class="px-4 py-2.5 font-bold text-slate-900">${escapeHtml(sub)}</td>
            <td class="px-4 py-2.5">${cntA > 0 ? `${cntA} Qs (+${meta.markingScheme.A.correct} / ${meta.markingScheme.A.incorrect})` : '—'}</td>
            <td class="px-4 py-2.5">${secBText}</td>
            <td class="px-4 py-2.5 text-right font-bold">${subMax}</td>
          </tr>`;
      }).join('') + `
        <tr class="bg-blue-50 font-extrabold text-[#003366]">
          <td class="px-4 py-2.5">Total (${escapeHtml(meta.scopeLabel)})</td>
          <td class="px-4 py-2.5">${totalA > 0 ? `${totalA} MCQs` : '—'}</td>
          <td class="px-4 py-2.5">${totalB === 0 ? '—' : (totalCapB < totalB ? `${totalB} Numerical (Attempt any ${totalCapB})` : `${totalB} Numerical`)}</td>
          <td class="px-4 py-2.5 text-right">${meta.totalMarks}</td>
        </tr>`;

      document.getElementById('inst-rules-list').innerHTML = `
        <li>Total allotted duration is <strong>${meta.durationMinutes} minutes</strong> (unless Practice Mode is enabled).</li>
        <li><strong>Precision Time Tracking:</strong> Time spent on every question is automatically tracked (and paused when modals or other browser tabs are open) to power your post-exam Time &amp; Efficiency Analytics.</li>
        <li><strong>Section A:</strong> +${meta.markingScheme.A.correct} for correct, ${meta.markingScheme.A.incorrect} for incorrect. <strong>Section B:</strong> +${meta.markingScheme.B.correct} for correct, ${optSecBNeg.checked ? (meta.markingScheme.B.incorrect || -1) : 0} for incorrect.</li>
        <li>Use Save &amp; Next or Save &amp; Mark to record answers. The exam countdown continues while away, including after closing the page. Practice mode has no deadline.</li>`;

      updateStartBtn();
    }

    document.getElementById('btn-slicer-select-all').addEventListener('click', () => {
      if (!loadedFullTest) return;
      selectedSubjects = [...loadedFullTest.subjects];
      isDurationManuallyEdited = false;
      customDurationMinutes = computeAutoScaledDuration(loadedFullTest, selectedSubjects);
      renderSubjectSlicerUI();
      refreshInstructionsPreview();
    });

    slicerDurationInput.addEventListener('input', () => {
      const val = Number(slicerDurationInput.value);
      if (!isNaN(val) && val >= 5 && val <= 600) {
        customDurationMinutes = Math.round(val);
        isDurationManuallyEdited = true;
        refreshInstructionsPreview();
      }
    });

    document.getElementById('btn-slicer-autoscale').addEventListener('click', () => {
      if (!loadedFullTest) return;
      isDurationManuallyEdited = false;
      customDurationMinutes = computeAutoScaledDuration(loadedFullTest, selectedSubjects);
      refreshInstructionsPreview();
      showToast(`Duration auto-scaled to ${customDurationMinutes} mins.`, 'info');
    });

    function openInstructionsView(test) {
      loadedFullTest = test;
      selectedSubjects = [...test.subjects];
      isDurationManuallyEdited = false;
      customDurationMinutes = test.meta.durationMinutes;

      declCheckbox.checked = false;
      optStudyMode.checked = false;
      optPractice.checked = false;
      optSecBNeg.checked = test.meta.markingScheme.B.incorrect < 0;

      renderSubjectSlicerUI();
      refreshInstructionsPreview();
      switchView('view-instructions');
    }

    document.getElementById('btn-inst-back-home').addEventListener('click', () => {
      pendingCleanup=null;
      renderSavedTestsList();
      switchView('view-launcher');
    });

    startBtn.addEventListener('click', () => {
      if (!declCheckbox.checked || !loadedFullTest || selectedSubjects.length === 0) return;
      const finalMins = Math.max(5, Math.min(600, Number(slicerDurationInput.value) || customDurationMinutes));
      activeTest = buildSlicedTest(loadedFullTest, selectedSubjects, Math.round(finalMins));
      if (Object.hasOwn(getSavedStore(),activeTest.meta.id)) activeTest.meta.id += '-attempt-'+Date.now();

      const qState = {}, timeSpentSec = {}, visitCount = {}, mistakeTags = {}, mistakeNotes = {}, starred = {}, studyChecked = {};
      activeTest.questions.forEach(q => {
        qState[q.id] = { status: 'not_visited', response: null };
        timeSpentSec[q.id] = 0;
        visitCount[q.id] = 0;
        mistakeTags[q.id] = [];
        mistakeNotes[q.id] = '';
        starred[q.id] = false;
      });
      const firstId = activeTest.questions[0].id;
      qState[firstId].status = 'not_answered';
      visitCount[firstId] = 1;

      const isStudy = optStudyMode.checked;
      session = {
        testId: activeTest.meta.id,
        selectedSubjects: [...activeTest.subjects],
        customDurationMinutes: activeTest.meta.durationMinutes,
        phase: 'exam',
        candidateName: nameInput.value.trim() || 'JEE Candidate',
        currentIndex: 0,
        timeLeft: activeTest.meta.durationMinutes * 60,
        timeSpent: 0,
        practiceMode: optPractice.checked || isStudy,
        studyMode: isStudy,
        secBNegative: optSecBNeg.checked,
        qState,
        timeSpentSec,
        visitCount,
        mistakeTags,
        mistakeNotes,
        starred,
        studyChecked,
        updatedAt: Date.now()
      };
      if(persistCurrentSession()!==false && pendingCleanup){
        cleanupOriginalLibraryTestsIfChecked(pendingCleanup);
        scheduleAutoCloudSync();
      }
      pendingCleanup=null;
      enterExamView();
    });

    /*************************************************************************
     * 9. LIVE NTA CBT EXAM INTERFACE + PRECISION PER-QUESTION TIME TRACKER
     *************************************************************************/
    function getEffectiveMarking(section) {
      const base = activeTest.meta.markingScheme[section] || { correct: 4, incorrect: -1, unattempted: 0 };
      if (section === 'B' && session) {
        return { ...base, incorrect: session.secBNegative ? (base.incorrect || -1) : 0 };
      }
      return base;
    }

    function isAnyExamModalOpen() {
      return !modalEl.classList.contains('hidden') ||
        !document.getElementById('qpaper-modal').classList.contains('hidden') ||
        !zoomModalEl.classList.contains('hidden') ||
        !document.getElementById('master-analytics-modal').classList.contains('hidden') ||
        !document.getElementById('flashcards-modal').classList.contains('hidden');
    }

    function updateLiveQTimerUI() {
      const el = document.getElementById('live-q-timer-text');
      if (!showLiveQTimer) {
        el.textContent = 'Hidden';
        return;
      }
      const q = activeTest?.questions[session?.currentIndex];
      const sec = q ? (session.timeSpentSec[q.id] || 0) : 0;
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      el.textContent = `${m}:${s}`;
    }

    document.getElementById('btn-toggle-qtimer').addEventListener('click', () => {
      showLiveQTimer = !showLiveQTimer;
      updateLiveQTimerUI();
    });

    function enterExamView() {
      document.getElementById('exam-header-title').textContent = activeTest.meta.title;
      const scopeEl = document.getElementById('exam-scope-badge');
      if (activeTest.meta.isSliced && activeTest.meta.scopeLabel) {
        scopeEl.textContent = activeTest.meta.scopeLabel;
        scopeEl.classList.remove('hidden');
      } else {
        scopeEl.classList.add('hidden');
      }
      document.getElementById('exam-study-badge').classList.toggle('hidden', !session.studyMode);
      document.getElementById('exam-candidate-name').textContent = session.candidateName;
      document.getElementById('palette-candidate-name').textContent = session.candidateName;
      document.getElementById('palette-test-subtitle').textContent = activeTest.meta.isSliced
        ? `${activeTest.meta.scopeLabel} • ${activeTest.meta.title}`
        : activeTest.meta.title;
      const initials = session.candidateName.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'JC';
      document.getElementById('palette-avatar').textContent = initials;

      switchView('view-exam');
      renderCurrentQuestion();
      startTimer();
    }

    function updateTimerUI() {
      const display = document.getElementById('timer-display');
      const box = document.getElementById('timer-box');
      box.classList.remove('bg-slate-900/40', 'bg-amber-500', 'text-slate-950', 'bg-red-600', 'animate-pulse', 'timer-normal', 'timer-warning', 'timer-critical');

      if (session.practiceMode) {
        display.textContent = formatTime(session.timeSpent);
        box.classList.add('timer-normal');
        return;
      }
      display.textContent = formatTime(session.timeLeft);
      if (session.timeLeft <= 300) box.classList.add('timer-critical');
      else if (session.timeLeft <= 900) box.classList.add('timer-warning');
      else box.classList.add('timer-normal');
    }

    function startTimer() {
      stopTimer();
      if (!session.practiceMode && !session.deadline) {
        session.deadline = Date.now()+session.timeLeft*1000;
        persistCurrentSession();
      }
      let last = Date.now(), lastSave = last;
      function tick(){
        if(session?.phase!=='exam') return stopTimer();
        const now=Date.now();
        const elapsed=Math.floor((now-last)/1000);
        if(elapsed>0){
          last+=elapsed*1000;
          if(!document.hidden && !isAnyExamModalOpen()){
            const q=activeTest.questions[session.currentIndex];
            const delta=Math.min(elapsed,2);
            session.timeSpentSec[q.id]=(session.timeSpentSec[q.id]||0)+delta;
            if(session.practiceMode) session.timeSpent+=delta;
          }
        }
        if(!session.practiceMode){
          const remaining=Math.max(0,Math.min(session.timeLeft,Math.ceil((session.deadline-now)/1000)));
          session.timeSpent+=session.timeLeft-remaining;
          session.timeLeft=remaining;
          if(!remaining) return submitExam(true);
        }
        updateTimerUI();
        updateLiveQTimerUI();
        if(now-lastSave>=5000){lastSave=now;persistCurrentSession();}
      }
      timerInterval=setInterval(tick,500);
      tick();
    }
    window.addEventListener('pagehide',()=>{if(session?.phase==='exam')persistCurrentSession();});
    document.addEventListener('click',e=>{
      if(session?.phase==='exam' && !session.practiceMode && session.deadline && Date.now()>=session.deadline){
        e.stopImmediatePropagation();e.preventDefault();submitExam(true);
      }
    },true);

    function stopTimer() {
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    }

    function getSectionBAnsweredList(subject) {
      return activeTest.questions.filter(q =>
        q.subject === subject &&
        q.section === 'B' &&
        (session.qState[q.id].status === 'answered' || session.qState[q.id].status === 'answered_marked')
      );
    }

    function getSubjectAnsweredCount(subject) {
      return activeTest.questions.filter(q =>
        q.subject === subject &&
        (session.qState[q.id].status === 'answered' || session.qState[q.id].status === 'answered_marked')
      ).length;
    }

    function canSaveSectionB(q) {
      if (q.section !== 'B') return true;
      const totalSecB = activeTest.questions.filter(x => x.subject === q.subject && x.section === 'B').length;
      const maxCap = activeTest.meta.sectionBAttemptLimit;
      if (totalSecB <= maxCap) return true;

      const st = session.qState[q.id];
      if (st.status === 'answered' || st.status === 'answered_marked') return true;

      const used = getSectionBAnsweredList(q.subject);
      if (used.length >= maxCap) {
        const links = used.map(item =>
          `<button type="button" data-jump-qid="${item.id}" class="cap-jump-btn px-2.5 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-900 font-bold text-xs">Q.${item.id}</button>`
        ).join(' ');
        showModal({
          title: `Section B Attempt Limit Reached (${maxCap} / ${maxCap})`,
          html: `<div class="space-y-3">
            <p class="font-bold text-red-700">Maximum ${maxCap} questions allowed in ${escapeHtml(q.subject)} Section B.</p>
            <p class="text-xs sm:text-sm">Click one of your answered Section B questions below and press <strong>Clear Response</strong> before answering <strong>Q.${q.id}</strong>:</p>
            <div class="flex flex-wrap gap-2">${links}</div>
          </div>`,
          buttons: [{ label: 'Understood', className: 'bg-[#003366] text-white', onClick: closeModal }]
        });
        modalBody.querySelectorAll('.cap-jump-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = activeTest.questions.findIndex(item => item.id === Number(btn.dataset.jumpQid));
            closeModal();
            if (idx !== -1) navigateToQuestion(idx);
          });
        });
        return false;
      }
      return true;
    }

    function renderSubjectTabs() {
      const currentQ = activeTest.questions[session.currentIndex];
      const container = document.getElementById('subject-tabs-container');
      container.innerHTML = '';

      activeTest.subjects.forEach(sub => {
        const subQs = activeTest.questions.filter(q => q.subject === sub);
        const ansCnt = getSubjectAnsweredCount(sub);
        const isCurrent = sub === currentQ.subject;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isCurrent
          ? 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition whitespace-nowrap bg-white text-[#003366] shadow-sm'
          : 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition whitespace-nowrap bg-white/10 text-blue-100 hover:bg-white/20';
        btn.setAttribute("aria-pressed",String(isCurrent));
        btn.innerHTML = `${escapeHtml(sub)} <span class="ml-1 text-[11px] opacity-80">(${ansCnt}/${subQs.length})</span>`;
        btn.addEventListener('click', () => {
          const idx = activeTest.questions.findIndex(q => q.subject === sub);
          if (idx !== -1) navigateToQuestion(idx);
        });
        container.appendChild(btn);
      });

      const selectedTab=container.querySelector('[aria-pressed=true]');
      if(selectedTab && container.scrollWidth>container.clientWidth){
        container.scrollLeft+=selectedTab.getBoundingClientRect().left-container.getBoundingClientRect().left+(selectedTab.offsetWidth-container.clientWidth)/2;
      }
      const ms = getEffectiveMarking(currentQ.section);
      document.getElementById('section-indicator').textContent = `Section ${currentQ.section}: ${currentQ.type.toUpperCase()} (+${ms.correct}, ${ms.incorrect})`;

      const totalSecB = activeTest.questions.filter(q => q.subject === currentQ.subject && q.section === 'B').length;
      const maxCap = activeTest.meta.sectionBAttemptLimit;
      const tracker = document.getElementById('secb-tracker-badge');
      const palBadge = document.getElementById('palette-secb-badge');
      if (totalSecB > maxCap) {
        const used = getSectionBAnsweredList(currentQ.subject).length;
        tracker.textContent = `Sec B: ${used} / ${maxCap}`;
        tracker.classList.remove('hidden');
        palBadge.textContent = `Sec B: ${used}/${maxCap}`;
        palBadge.classList.remove('hidden');
      } else {
        tracker.classList.add('hidden');
        palBadge.classList.add('hidden');
      }
    }

    function getStatusClass(status) {
      switch (status) {
        case 'answered': return 'nta-answered';
        case 'not_answered': return 'nta-not-answered';
        case 'marked': return 'nta-marked';
        case 'answered_marked': return 'nta-answered-marked';
        default: return 'nta-not-visited';
      }
    }

    function renderPalette() {
      const currentQ = activeTest.questions[session.currentIndex];
      const sub = currentQ.subject;
      document.getElementById('palette-subject-title').textContent = `${sub} — Palette`;

      const subQs = activeTest.questions.filter(q => q.subject === sub);
      const counts = { not_visited: 0, not_answered: 0, answered: 0, marked: 0, answered_marked: 0 };
      subQs.forEach(q => counts[session.qState[q.id].status]++);

      document.getElementById('cnt-not-visited').textContent = counts.not_visited;
      document.getElementById('cnt-not-answered').textContent = counts.not_answered;
      document.getElementById('cnt-answered').textContent = counts.answered;
      document.getElementById('cnt-marked').textContent = counts.marked;
      document.getElementById('cnt-answered-marked').textContent = counts.answered_marked;

      const gridsContainer = document.getElementById('palette-grids-container');
      gridsContainer.innerHTML = '';

      ['A', 'B'].forEach(sec => {
        const secQs = subQs.filter(q => q.section === sec);
        if (secQs.length === 0) return;

        const block = document.createElement('div');
        const label = sec === 'A'
          ? `Section A — MCQs (${secQs.length})`
          : (secQs.length > activeTest.meta.sectionBAttemptLimit
              ? `Section B — Numerical (Any ${activeTest.meta.sectionBAttemptLimit} of ${secQs.length})`
              : `Section B — Numerical (${secQs.length})`);
        block.innerHTML = `<div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">${label}</div>`;

        const isCompact = subQs.length > 45;
        const grid = document.createElement('div');
        grid.className = isCompact ? 'grid grid-cols-6 gap-1.5' : 'grid grid-cols-5 gap-2';
        secQs.forEach(q => {
          const st = session.qState[q.id];
          const globalIdx = activeTest.questions.findIndex(item => item.id === q.id);
          const isActive = q.id === currentQ.id;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = q.id;
          const isStarred = Boolean(session.starred && session.starred[q.id]);
          btn.className = `nta-badge ${getStatusClass(st.status)} ${isCompact ? 'h-8 text-[11px]' : 'h-9 text-xs'} w-full cursor-pointer ${isActive ? 'nta-active-ring' : ''} ${isStarred ? 'nta-starred-dot' : ''}`;
          btn.addEventListener('click', () => { navigateToQuestion(globalIdx); closeMobilePalette(); });
          grid.appendChild(btn);
        });
        block.appendChild(grid);
        gridsContainer.appendChild(block);
      });

      const activeBtn = gridsContainer.querySelector('.nta-active-ring');
      if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
        activeBtn.scrollIntoView({ block: 'nearest' });
      }
    }

    function renderCurrentQuestion() {
      const q = activeTest.questions[session.currentIndex];
      const st = session.qState[q.id];
      if (st.status === 'not_visited') st.status = 'not_answered';
      draftResponse = st.response;

      const ms = getEffectiveMarking(q.section);
      document.getElementById('q-number-heading').textContent = `Question No. ${q.id}`;
      document.getElementById('q-section-badge').textContent = `${q.subject} • Section ${q.section}`;
      document.getElementById('q-type-badge').textContent = q.type === 'mcq' ? 'Single Choice MCQ' : 'Numerical Value';
      document.getElementById('q-marking-badge').textContent = `Marks: +${ms.correct}, ${ms.incorrect}`;
      updateExamStarButtonUI(q.id);
      updateLiveQTimerUI();

      document.getElementById('q-text').innerHTML = preprocessInlineSmiles(q.question);

      const diagEl = document.getElementById('q-diagram');
      if (hasQuestionVisuals(q)) {
        diagEl.innerHTML = buildQuestionVisualsHtml(q, false);
        diagEl.classList.remove('hidden');
      } else {
        diagEl.innerHTML = '';
        diagEl.classList.add('hidden');
      }

      const mcqEl = document.getElementById('mcq-options-container');
      const numEl = document.getElementById('numerical-container');
      const numInput = document.getElementById('num-answer-input');

      if (q.type === 'mcq') {
        const hasVisualOpts = q.options.some(optionHasVisual);
        mcqEl.className = hasVisualOpts
          ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1'
          : 'space-y-3 pt-1';
        mcqEl.classList.remove('hidden');
        numEl.classList.add('hidden');
        mcqEl.innerHTML = '';
        q.options.forEach((optItem, idx) => {
          const optNum = idx + 1;
          const isSel = draftResponse === optNum;
          const card = document.createElement('label');
          card.className = `flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition select-none ${
            isSel ? 'border-[#003366] bg-blue-50/80 shadow-xs' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
          }`;
          card.innerHTML = `
            <input type="radio" name="mcq-option" value="${optNum}" ${isSel ? 'checked' : ''} class="mt-1 w-4 h-4 accent-[#003366] shrink-0 cursor-pointer" />
            <span class="font-bold text-[#003366] text-sm shrink-0">(${optNum})</span>
            ${buildOptionContentHtml(optItem, optNum, false)}`;
          card.addEventListener('click', (e) => {
            if (e.target.closest('.diagram-zoom-btn')) return;
            draftResponse = optNum;
            mcqEl.querySelectorAll('label').forEach((lbl, i) => {
              const sel = (i + 1) === optNum;
              lbl.classList.toggle('border-[#003366]', sel);
              lbl.classList.toggle('bg-blue-50/80', sel);
              lbl.classList.toggle('border-slate-200', !sel);
              lbl.querySelector('input').checked = sel;
            });
          });
          mcqEl.appendChild(card);
        });
      } else {
        mcqEl.classList.add('hidden');
        numEl.classList.remove('hidden');
        const totalSecB = activeTest.questions.filter(x => x.subject === q.subject && x.section === 'B').length;
        const cap = activeTest.meta.sectionBAttemptLimit;
        document.getElementById('num-instruction-box').innerHTML = totalSecB > cap
          ? `<strong>Numerical Value Type:</strong> Attempt any <strong>${cap}</strong> out of ${totalSecB} Section B questions in ${escapeHtml(q.subject)}.`
          : `<strong>Numerical Value Type:</strong> Enter your exact numerical answer using your keyboard or the virtual keypad.`;
        numInput.value = draftResponse !== null ? String(draftResponse) : '';
      }

      renderStudyModeForQuestion(q);
      renderMath(document.getElementById('question-scroll-area'));

      document.getElementById('btn-prev-q').disabled = session.currentIndex === 0;
      document.getElementById('btn-prev-q').classList.toggle('opacity-40', session.currentIndex === 0);
      document.getElementById('btn-next-q').disabled = session.currentIndex === activeTest.questions.length - 1;
      document.getElementById('btn-next-q').classList.toggle('opacity-40', session.currentIndex === activeTest.questions.length - 1);

      renderSubjectTabs();
      renderPalette();
      document.getElementById('question-scroll-area').scrollTop = 0;
    }

    function updateExamStarButtonUI(qid) {
      const btn = document.getElementById('btn-star-q');
      const icon = document.getElementById('btn-star-q-icon');
      const lbl = document.getElementById('btn-star-q-label');
      const isStar = Boolean(session?.starred?.[qid]);
      icon.innerHTML = isStar ? '&#9733;' : '&#9734;';
      lbl.textContent = isStar ? 'Starred' : 'Star';
      btn.className = isStar
        ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-amber-400 bg-amber-100 text-amber-900 text-xs font-extrabold transition'
        : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-amber-50 text-slate-600 text-xs font-bold transition';
    }

    document.getElementById('btn-star-q').addEventListener('click', () => {
      if (!activeTest || !session) return;
      const q = activeTest.questions[session.currentIndex];
      if (!session.starred) session.starred = {};
      session.starred[q.id] = !session.starred[q.id];
      persistCurrentSession();
      updateExamStarButtonUI(q.id);
      renderPalette();
      showToast(session.starred[q.id] ? `★ Starred Q.${q.id} for revision` : `Removed star from Q.${q.id}`, 'info');
    });

    function renderStudyModeForQuestion(q) {
      const panel = document.getElementById('study-mode-panel');
      const fbBox = document.getElementById('study-feedback-box');
      const hintBox = document.getElementById('study-hint-box');
      const solBox = document.getElementById('study-solution-box');
      const hintBtn = document.getElementById('btn-study-hint');
      const solBtn = document.getElementById('btn-study-solution');

      if (!session?.studyMode) {
        panel.classList.add('hidden');
        return;
      }
      panel.classList.remove('hidden');
      fbBox.classList.add('hidden');
      hintBox.classList.add('hidden');
      solBox.classList.add('hidden');
      hintBtn.classList.toggle('hidden', !q.keyFormula);
      solBtn.textContent = 'Show Solution';

      hintBox.innerHTML = q.keyFormula ? `<strong>&#128161; Formula / Shortcut Hint:</strong> ${preprocessInlineSmiles(q.keyFormula)}` : '';
      solBox.innerHTML = `
        <div class="font-extrabold text-[#003366]">Step-by-Step Solution</div>
        <div class="leading-relaxed">${preprocessInlineSmiles(q.solution)}</div>
        ${q.solutionReactionScheme ? `<div class="pt-1">${buildReactionSchemeHtml(q.solutionReactionScheme, false)}</div>` : ''}
        ${q.solutionSvg ? `<div class="pt-1 flex justify-center">${q.solutionSvg}</div>` : ''}`;

      if (session.studyChecked && session.studyChecked[q.id]) {
        applyStudyCheckFeedback(q, session.qState[q.id]?.response, true);
      }
    }

    function applyStudyCheckFeedback(q, resp, alreadySaved = false) {
      const fbBox = document.getElementById('study-feedback-box');
      const solBox = document.getElementById('study-solution-box');
      const solBtn = document.getElementById('btn-study-solution');
      const ok = isAnswerCorrect(q, resp);

      if (!alreadySaved && resp !== null) {
        if (!canSaveSectionB(q)) return;
        session.qState[q.id].response = resp;
        session.qState[q.id].status = 'answered';
        if (!session.studyChecked) session.studyChecked = {};
        session.studyChecked[q.id] = true;
        persistCurrentSession();
        renderSubjectTabs();
        renderPalette();
      }

      if (q.type === 'mcq') {
        const labels = document.getElementById('mcq-options-container').querySelectorAll('label');
        labels.forEach((lbl, idx) => {
          const num = idx + 1;
          lbl.classList.remove('border-emerald-500', 'bg-emerald-50', 'border-red-500', 'bg-red-50');
          if (num === q.answer) {
            lbl.classList.add('border-emerald-500', 'bg-emerald-50');
          } else if (Number(resp) === num && num !== q.answer) {
            lbl.classList.add('border-red-500', 'bg-red-50');
          }
        });
      }

      const corrLabel = q.type === 'mcq' ? `Option (${q.answer})` : String(q.answer);
      fbBox.className = ok
        ? 'p-3.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 text-xs sm:text-sm font-bold'
        : 'p-3.5 rounded-xl border border-red-300 bg-red-50 text-red-900 text-xs sm:text-sm font-bold';
      fbBox.innerHTML = ok
        ? `&#10003; Correct! Answer is <strong>${corrLabel}</strong>.${q.keyFormula ? `<div class="mt-1 font-normal text-emerald-950"><strong>Key Formula:</strong> ${preprocessInlineSmiles(q.keyFormula)}</div>` : ''}`
        : `&#10007; Incorrect — Correct answer is <strong>${corrLabel}</strong>.${q.keyFormula ? `<div class="mt-1 font-normal text-red-950"><strong>Key Formula:</strong> ${preprocessInlineSmiles(q.keyFormula)}</div>` : ''}`;
      fbBox.classList.remove('hidden');

      solBox.classList.remove('hidden');
      solBtn.textContent = 'Hide Solution';
      renderMath(document.getElementById('study-mode-panel'));
    }

    document.getElementById('btn-study-check').addEventListener('click', () => {
      if (!activeTest || !session) return;
      const q = activeTest.questions[session.currentIndex];
      const val = getNormalizedDraft(q);
      if (val === null) {
        showToast('Select an option or enter a numerical value first.', 'info');
        return;
      }
      applyStudyCheckFeedback(q, val, false);
    });

    document.getElementById('btn-study-hint').addEventListener('click', () => {
      const hintBox = document.getElementById('study-hint-box');
      hintBox.classList.toggle('hidden');
      if (!hintBox.classList.contains('hidden')) renderMath(hintBox);
    });

    document.getElementById('btn-study-solution').addEventListener('click', () => {
      const solBox = document.getElementById('study-solution-box');
      const solBtn = document.getElementById('btn-study-solution');
      solBox.classList.toggle('hidden');
      solBtn.textContent = solBox.classList.contains('hidden') ? 'Show Solution' : 'Hide Solution';
      if (!solBox.classList.contains('hidden')) renderMath(solBox);
    });

    function navigateToQuestion(newIdx) {
      if (!activeTest || newIdx < 0 || newIdx >= activeTest.questions.length) return;
      if (newIdx !== session.currentIndex) {
        const targetQ = activeTest.questions[newIdx];
        session.visitCount[targetQ.id] = (session.visitCount[targetQ.id] || 0) + 1;
      }
      session.currentIndex = newIdx;
      persistCurrentSession();
      renderCurrentQuestion();
    }

    function getNormalizedDraft(q) {
      if (q.type === 'mcq') return draftResponse !== null ? Number(draftResponse) : null;
      const raw = document.getElementById('num-answer-input').value.trim();
      if (raw === '' || raw === '-' || raw === '.' || raw === '-.' || isNaN(Number(raw))) return null;
      return raw;
    }

    // Action Bar
    document.getElementById('btn-save-next').addEventListener('click', () => {
      const q = activeTest.questions[session.currentIndex];
      const val = getNormalizedDraft(q);
      if(q.type==='numerical' && val===null && numInputEl.value.trim())return showToast('Enter a complete number or clear the field.','error');
      if (val !== null) {
        if (!canSaveSectionB(q)) return;
        session.qState[q.id].response = val;
        session.qState[q.id].status = 'answered';
      } else {
        session.qState[q.id].response = null;
        session.qState[q.id].status = 'not_answered';
      }
      persistCurrentSession();
      if (session.currentIndex < activeTest.questions.length - 1) navigateToQuestion(session.currentIndex + 1);
      else renderCurrentQuestion();
    });

    document.getElementById('btn-clear-resp').addEventListener('click', () => {
      const q = activeTest.questions[session.currentIndex];
      draftResponse = null;
      session.qState[q.id].response = null;
      session.qState[q.id].status = 'not_answered';
      if (q.type === 'numerical') document.getElementById('num-answer-input').value = '';
      persistCurrentSession();
      renderCurrentQuestion();
    });

    document.getElementById('btn-save-mark').addEventListener('click', () => {
      const q = activeTest.questions[session.currentIndex];
      const val = getNormalizedDraft(q);
      if(q.type==='numerical' && val===null && numInputEl.value.trim())return showToast('Enter a complete number or clear the field.','error');
      if (val !== null) {
        if (!canSaveSectionB(q)) return;
        session.qState[q.id].response = val;
        session.qState[q.id].status = 'answered_marked';
      } else {
        session.qState[q.id].response = null;
        session.qState[q.id].status = 'marked';
      }
      persistCurrentSession();
      if (session.currentIndex < activeTest.questions.length - 1) navigateToQuestion(session.currentIndex + 1);
      else renderCurrentQuestion();
    });

    document.getElementById('btn-mark-next').addEventListener('click', () => {
      const q = activeTest.questions[session.currentIndex];
      session.qState[q.id].status = session.qState[q.id].response !== null ? 'answered_marked' : 'marked';
      persistCurrentSession();
      if (session.currentIndex < activeTest.questions.length - 1) navigateToQuestion(session.currentIndex + 1);
      else renderCurrentQuestion();
    });

    document.getElementById('btn-prev-q').addEventListener('click', () => navigateToQuestion(session.currentIndex - 1));
    document.getElementById('btn-next-q').addEventListener('click', () => navigateToQuestion(session.currentIndex + 1));

    // Numerical Keypad
    const numInputEl = document.getElementById('num-answer-input');
    numInputEl.addEventListener('input', () => {
      let v = numInputEl.value.replace(/[^0-9.-]/g, '');
      v = (v.startsWith('-')?'-':'') + v.replace(/-/g,'');
      const parts = v.split('.');
      if (parts.length > 2) v = parts[0] + '.' + parts.slice(1).join('');
      numInputEl.value = v;
      draftResponse = v;
    });

    document.querySelectorAll('.vkey').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        let cur = numInputEl.value;
        if (key === 'CLEAR') cur = '';
        else if (key === 'BACKSPACE') cur = cur.slice(0, -1);
        else if (key === '-') cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur;
        else if (key === '.') { if (!cur.includes('.')) cur = (cur === '' || cur === '-') ? cur + '0.' : cur + '.'; }
        else if (cur.length < 14) cur += key;
        numInputEl.value = cur;
        draftResponse = cur;
      });
    });

    // Mobile Palette & Fullscreen
    const paletteSidebar = document.getElementById('palette-sidebar');
    const paletteBackdrop = document.getElementById('palette-backdrop');
    function openMobilePalette() { paletteSidebar.classList.remove('translate-x-full'); paletteBackdrop.classList.remove('hidden'); }
    function closeMobilePalette() { paletteSidebar.classList.add('translate-x-full'); paletteBackdrop.classList.add('hidden'); }
    document.getElementById('btn-mobile-palette').addEventListener('click', openMobilePalette);
    document.getElementById('btn-close-palette').addEventListener('click', closeMobilePalette);
    paletteBackdrop.addEventListener('click', closeMobilePalette);



    const qpModal = document.getElementById('qpaper-modal');
    const qpContent = document.getElementById('qpaper-content');

    function renderQuestionPaperModal(subject) {
      document.getElementById('qpaper-modal-title').textContent = `Question Paper — ${activeTest.meta.title}`;
      const tabsEl = document.getElementById('qpaper-sub-tabs');
      tabsEl.innerHTML = activeTest.subjects.map(sub => `
        <button data-qp-sub="${escapeHtml(sub)}" class="qp-sub-btn px-3 py-1 rounded-lg text-xs font-bold ${sub === subject ? 'bg-[#003366] text-white' : 'bg-white text-slate-700 border border-slate-300'}">${escapeHtml(sub)}</button>
      `).join('');
      tabsEl.querySelectorAll('.qp-sub-btn').forEach(btn => btn.addEventListener('click', () => renderQuestionPaperModal(btn.dataset.qpSub)));

      const list = activeTest.questions.filter(q => q.subject === subject);
      qpContent.innerHTML = list.map(q => {
        const gIdx = activeTest.questions.findIndex(item => item.id === q.id);
        return `
          <div data-jump-idx="${gIdx}" class="p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition bg-slate-50/50 cursor-pointer">
            <div class="flex items-center justify-between mb-1.5">
              <span class="font-extrabold text-[#003366] text-sm">Q.${q.id} (Sec ${q.section} • ${q.type.toUpperCase()})</span>
              <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">Jump &rarr;</span>
            </div>
            <div class="text-xs sm:text-sm text-slate-800">${preprocessInlineSmiles(q.question)}</div>
            ${hasQuestionVisuals(q) ? `<div class="my-2 p-2.5 bg-white border border-slate-200 rounded-xl flex flex-col items-center gap-2 overflow-x-auto">${buildQuestionVisualsHtml(q, true)}</div>` : ''}
            ${q.type === 'mcq' ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-xs text-slate-600">${q.options.map((o, i) => `<div class="flex items-start gap-1.5 p-1.5 rounded-lg bg-white border border-slate-200"><strong class="shrink-0">(${i+1})</strong> ${buildOptionContentHtml(o, i + 1, true)}</div>`).join('')}</div>` : ''}
          </div>`;
      }).join('');
      qpContent.querySelectorAll('[data-jump-idx]').forEach(el => el.addEventListener('click', () => { qpModal.classList.add('hidden'); navigateToQuestion(Number(el.dataset.jumpIdx)); }));
      renderMath(qpContent);
    }

    document.getElementById('btn-open-qpaper').addEventListener('click', () => { renderQuestionPaperModal(activeTest.questions[session.currentIndex].subject); qpModal.classList.remove('hidden'); });
    document.getElementById('btn-mobile-qpaper').addEventListener('click', () => { closeMobilePalette(); renderQuestionPaperModal(activeTest.questions[session.currentIndex].subject); qpModal.classList.remove('hidden'); });
    document.getElementById('btn-close-qpaper').addEventListener('click', () => qpModal.classList.add('hidden'));

    // Submit Confirmation
    document.getElementById('btn-submit-exam').addEventListener('click', () => {
      const current=activeTest.questions[session.currentIndex];
      const dirty=String(getNormalizedDraft(current)??'')!==String(session.qState[current.id].response??'');
      const rows = activeTest.subjects.map(sub => {
        const qs = activeTest.questions.filter(q => q.subject === sub);
        const ans = qs.filter(q => session.qState[q.id].status === 'answered' || session.qState[q.id].status === 'answered_marked').length;
        const notAns = qs.filter(q => session.qState[q.id].status === 'not_answered').length;
        const marked = qs.filter(q => session.qState[q.id].status === 'marked' || session.qState[q.id].status === 'answered_marked').length;
        const notVis = qs.filter(q => session.qState[q.id].status === 'not_visited').length;
        return `<tr class="border-t border-slate-200">
          <td class="py-2 px-2.5 font-bold">${escapeHtml(sub)}</td>
          <td class="py-2 px-2.5 text-center font-bold text-green-700">${ans}</td>
          <td class="py-2 px-2.5 text-center font-bold text-red-600">${notAns}</td>
          <td class="py-2 px-2.5 text-center font-bold text-purple-700">${marked}</td>
          <td class="py-2 px-2.5 text-center text-slate-600">${notVis}</td>
        </tr>`;
      }).join('');

      showModal({
        title: 'Confirm Test Submission',
        html: `<p class="mb-3">${dirty?'<strong>Unsaved change on this question. Cancel and use Save &amp; Next to include it.</strong>':'Only saved answers count. Answered questions marked for review are included.'}</p>
          <div class="overflow-x-auto rounded-xl border border-slate-200 mb-3">
            <table class="w-full text-xs">
              <thead class="bg-slate-100"><tr><th class="py-2 px-2.5 text-left">Subject</th><th class="py-2 px-2.5 text-center">Answered</th><th class="py-2 px-2.5 text-center">Not Ans.</th><th class="py-2 px-2.5 text-center">Marked</th><th class="py-2 px-2.5 text-center">Not Visited</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`,
        buttons: [
          { label: 'Cancel', className: 'bg-slate-200 hover:bg-slate-300 text-slate-800', onClick: closeModal },
          { label: 'Yes, Submit Test', className: 'bg-[#16a34a] hover:bg-green-700 text-white', onClick: () => { closeModal(); submitExam(false); } }
        ]
      });
    });

    /*************************************************************************
     * 10. PRO ANALYTICS EVALUATION ENGINE
     *************************************************************************/
    function isAnswerCorrect(q, userResp) {
      return isResponseCorrect(q,userResp,activeTest?.meta?.tolerance ?? 0.02);
    }

    function estimateJeePercentile(score, maxMarks) {
      if (maxMarks <= 0) return '—';
      const pct = Math.max(0, Math.min(100, (score / maxMarks) * 100));
      // Smooth piecewise approximation modeled on historical JEE Main marks-vs-percentile curves
      const pts = [
        [0, 12.0], [10, 42.0], [20, 68.0], [30, 83.5], [40, 91.2],
        [50, 95.8], [60, 98.1], [70, 99.2], [80, 99.72], [90, 99.93], [100, 99.99]
      ];
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[i + 1];
        if (pct >= x0 && pct <= x1) {
          const t = (pct - x0) / (x1 - x0);
          return `${(y0 + t * (y1 - y0)).toFixed(2)}%ile`;
        }
      }
      return '99.99%ile';
    }

    function classifyQuadrant(result, timeSpent, idealTime) {
      if (result === 'CORRECT') {
        return timeSpent <= idealTime
          ? { key: 'SWEET_SPOT', label: 'Optimal', pillClass: 'bg-emerald-100 text-emerald-800' }
          : { key: 'OVERTIME_CORRECT', label: 'Needs Speed', pillClass: 'bg-amber-100 text-amber-800' };
      }
      if (result === 'INCORRECT') {
        if (timeSpent <= idealTime * 0.65) {
          return { key: 'HASTY_ERROR', label: 'Rushed', pillClass: 'bg-orange-100 text-orange-800' };
        }
        if (timeSpent > idealTime) {
          return { key: 'TIME_TRAP', label: 'Time Trap', pillClass: 'bg-red-100 text-red-800' };
        }
        return { key: 'NORMAL_ERROR', label: 'Wrong (On-Pace)', pillClass: 'bg-rose-100 text-rose-800' };
      }
      if (timeSpent >= 30) {
        return { key: 'SUNK_COST', label: 'Sunk Cost', pillClass: 'bg-purple-100 text-purple-800' };
      }
      return { key: 'SKIPPED', label: 'Skipped', pillClass: 'bg-slate-200 text-slate-700' };
    }

    function evaluateExam() {
      let totalScore = 0, totalCorrect = 0, totalIncorrect = 0, totalUnattempted = 0;
      let posMarks = 0, negMarks = 0;

      const bySubject = {};
      activeTest.subjects.forEach(sub => {
        const subQs = activeTest.questions.filter(q => q.subject === sub);
        const cntA = subQs.filter(q => q.section === 'A').length;
        const cntB = Math.min(subQs.filter(q => q.section === 'B').length, activeTest.meta.sectionBAttemptLimit);
        const maxMarks = cntA * getEffectiveMarking('A').correct + cntB * getEffectiveMarking('B').correct;
        bySubject[sub] = {
          secAC: 0, secAW: 0, secAScore: 0,
          secBC: 0, secBW: 0, secBScore: 0,
          score: 0, maxMarks, negLost: 0,
          attempted: 0, correct: 0, totalQs: subQs.length,
          totalTime: 0, totalIdealTime: 0
        };
      });

      const byDifficulty = {
        Easy: { total: 0, attempted: 0, correct: 0, wrong: 0, marks: 0, time: 0, ideal: 0 },
        Medium: { total: 0, attempted: 0, correct: 0, wrong: 0, marks: 0, time: 0, ideal: 0 },
        Hard: { total: 0, attempted: 0, correct: 0, wrong: 0, marks: 0, time: 0, ideal: 0 }
      };

      const quadrants = { SWEET_SPOT: 0, OVERTIME_CORRECT: 0, HASTY_ERROR: 0, TIME_TRAP: 0, SUNK_COST: 0 };
      const chapterMap = {};

      const details = activeTest.questions.map(q => {
        const st = session.qState[q.id] || { status: 'not_visited', response: null };
        const isAttempted = (st.status === 'answered' || st.status === 'answered_marked') && st.response !== null;
        const isMarked = (st.status === 'marked' || st.status === 'answered_marked');
        const ms = getEffectiveMarking(q.section);
        const timeSec = session.timeSpentSec[q.id] || 0;
        const visits = session.visitCount[q.id] || 0;
        const idealSec = q.idealTimeSec;
        const deltaSec = timeSec - idealSec;

        let result = 'UNATTEMPTED';
        let marks = ms.unattempted || 0;

        if (isAttempted) {
          bySubject[q.subject].attempted++;
          byDifficulty[q.difficulty].attempted++;
          if (isAnswerCorrect(q, st.response)) {
            result = 'CORRECT';
            marks = ms.correct;
            totalCorrect++;
            posMarks += marks;
            bySubject[q.subject].correct++;
            byDifficulty[q.difficulty].correct++;
            if (q.section === 'A') { bySubject[q.subject].secAC++; bySubject[q.subject].secAScore += marks; }
            else { bySubject[q.subject].secBC++; bySubject[q.subject].secBScore += marks; }
          } else {
            result = 'INCORRECT';
            marks = ms.incorrect;
            totalIncorrect++;
            negMarks += marks;
            bySubject[q.subject].negLost += Math.abs(marks);
            byDifficulty[q.difficulty].wrong++;
            if (q.section === 'A') { bySubject[q.subject].secAW++; bySubject[q.subject].secAScore += marks; }
            else { bySubject[q.subject].secBW++; bySubject[q.subject].secBScore += marks; }
          }
          totalScore += marks;
          bySubject[q.subject].score += marks;
          byDifficulty[q.difficulty].marks += marks;
        } else {
          totalUnattempted++;
        }

        bySubject[q.subject].totalTime += timeSec;
        bySubject[q.subject].totalIdealTime += idealSec;
        byDifficulty[q.difficulty].total++;
        byDifficulty[q.difficulty].time += timeSec;
        byDifficulty[q.difficulty].ideal += idealSec;

        const quad = classifyQuadrant(result, timeSec, idealSec);
        if (quadrants[quad.key] !== undefined) quadrants[quad.key]++;

        // Chapter Aggregation
        const chKey = `${q.subject}|||${q.topic}`;
        if (!chapterMap[chKey]) {
          chapterMap[chKey] = {
            subject: q.subject, topic: q.topic,
            total: 0, attempted: 0, correct: 0, wrong: 0,
            score: 0, maxMarks: 0, marksLost: 0,
            totalTime: 0, totalIdeal: 0
          };
        }
        const ch = chapterMap[chKey];
        ch.total++;
        ch.maxMarks += ms.correct;
        ch.score += marks;
        ch.marksLost += (ms.correct - marks);
        ch.totalTime += timeSec;
        ch.totalIdeal += idealSec;
        if (isAttempted) {
          ch.attempted++;
          if (result === 'CORRECT') ch.correct++;
          else ch.wrong++;
        }

        return { q, userResp: isAttempted ? st.response : null, result, marks, isMarked, timeSec, idealSec, deltaSec, visits, quad };
      });

      const chapters = Object.values(chapterMap).map(ch => {
        const accuracy = ch.attempted > 0 ? (ch.correct / ch.attempted) * 100 : null;
        const avgTime = ch.total > 0 ? ch.totalTime / ch.total : 0;
        const avgIdeal = ch.total > 0 ? ch.totalIdeal / ch.total : 1;
        const speedRatio = avgTime / avgIdeal;

        let diagnosis = { label: 'Moderate', cls: 'bg-blue-100 text-blue-800' };
        if (ch.attempted === 0) diagnosis = { label: 'Untested', cls: 'bg-slate-200 text-slate-700' };
        else if (accuracy < 50 || (ch.wrong >= 2 && accuracy < 65)) diagnosis = { label: 'Weak — Revise', cls: 'bg-red-100 text-red-800' };
        else if (accuracy >= 75 && speedRatio > 1.25) diagnosis = { label: 'Needs Speed', cls: 'bg-amber-100 text-amber-800' };
        else if (accuracy >= 75) diagnosis = { label: 'Strong', cls: 'bg-emerald-100 text-emerald-800' };

        return { ...ch, accuracy, avgTime, avgIdeal, speedRatio, diagnosis };
      });

      return {
        totalScore, totalCorrect, totalIncorrect, totalUnattempted,
        posMarks, negMarks, bySubject, byDifficulty, quadrants, chapters, details
      };
    }

    function submitExam(auto = false) {
      if(session?.phase!=='exam')return;
      closeMobilePalette();
      if(auto){
        session.timeSpent+=session.timeLeft;
        session.timeLeft=0;
        closeDiagramZoomModal();
        document.getElementById('qpaper-modal').classList.add('hidden');
      }
      stopTimer();
      session.phase = 'result';
      session.submittedAt = new Date().toISOString();
      lastEvaluation = evaluateExam();
      session.finalScore = lastEvaluation.totalScore;
      persistCurrentSession();
      scheduleAutoCloudSync();
      openResultDashboard();

      if (auto) {
        showModal({
          title: 'Time Up — Exam Auto-Submitted',
          html: '<p>Your exam timer reached 00:00:00. All saved responses have been evaluated.</p>',
          buttons: [{ label: 'View Pro Analytics', className: 'bg-[#003366] text-white', onClick: closeModal }]
        });
      }
    }

    /*************************************************************************
     * 11. RENDER 4-TAB PRO ANALYTICS DASHBOARD
     *************************************************************************/
    function openResultDashboard() {
      lastEvaluation = evaluateExam();
      activeAnalyticsTab = 'overview';
      timeSubFilter = 'ALL';
      timeQuadFilter = 'ALL';
      chapSubFilter = 'ALL';
      chapSortMode = 'MARKS_LOST';
      mistakeSubFilter = 'ALL';
      mistakeStatusFilter = 'MISTAKES_UNATTEMPTED';
      mistakeTagFilter = 'ALL';

      // Populate dynamic subject selects across tabs
      const subOptionsHtml = `<option value="ALL">All Subjects</option>` +
        activeTest.subjects.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
      document.getElementById('time-sub-filter').innerHTML = subOptionsHtml;
      document.getElementById('chap-sub-filter').innerHTML = subOptionsHtml;
      document.getElementById('rev-subject-filter').innerHTML = subOptionsHtml;
      document.getElementById('time-quad-filter').value = 'ALL';
      document.getElementById('chap-sort-select').value = 'MARKS_LOST';
      document.getElementById('rev-tag-filter').value = 'ALL';

      // Header Info
      document.getElementById('res-test-title').textContent = `${activeTest.meta.title} — Pro Analytics`;
      const resScopeEl = document.getElementById('res-scope-badge');
      if (activeTest.meta.isSliced && activeTest.meta.scopeLabel) {
        resScopeEl.textContent = activeTest.meta.scopeLabel;
        resScopeEl.classList.remove('hidden');
      } else {
        resScopeEl.classList.add('hidden');
      }
      document.getElementById('res-candidate-name').textContent = session.candidateName;
      document.getElementById('res-submitted-date').textContent = session.submittedAt
        ? new Date(session.submittedAt).toLocaleString()
        : 'Just now';

      renderOverviewTab(lastEvaluation);
      renderTimeEfficiencyTab(lastEvaluation);
      renderChapterWeaknessTab(lastEvaluation);
      renderMistakeSheetTab(lastEvaluation);
      setAnalyticsTab('overview');
      switchView('view-result');
    }

    function setAnalyticsTab(tabKey) {
      activeAnalyticsTab = tabKey;
      ['overview', 'time', 'chapters', 'mistakes'].forEach(k => {
        document.getElementById(`analytics-tab-${k}`).classList.toggle('hidden', k !== tabKey);
      });
      document.querySelectorAll('.atab-btn').forEach(btn => {
        const active = btn.dataset.atab === tabKey;
        btn.className = active
          ? 'atab-btn px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold whitespace-nowrap transition bg-slate-100 text-[#003366]'
          : 'atab-btn px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition text-blue-100 hover:bg-white/10';
      });
      renderMath(document.getElementById(`analytics-tab-${tabKey}`));
    }

    document.querySelectorAll('.atab-btn').forEach(btn => {
      btn.addEventListener('click', () => setAnalyticsTab(btn.dataset.atab));
    });

    // --- TAB 1: OVERVIEW ---
    function renderOverviewTab(ev) {
      const { meta, subjects } = activeTest;
      const attempted = ev.totalCorrect + ev.totalIncorrect;
      const acc = attempted > 0 ? ((ev.totalCorrect / attempted) * 100).toFixed(1) : '0.0';
      const pct = meta.totalMarks > 0 ? ((ev.totalScore / meta.totalMarks) * 100).toFixed(1) : '0.0';

      document.getElementById('kpi-score').textContent = ev.totalScore;
      document.getElementById('kpi-max').textContent = `/ ${meta.totalMarks}`;
      document.getElementById('kpi-pct').textContent = `${pct}% Overall`;
      document.getElementById('kpi-accuracy').textContent = `${acc}%`;
      document.getElementById('kpi-cw-sub').textContent = `${ev.totalCorrect} Correct • ${ev.totalIncorrect} Wrong`;
      document.getElementById('kpi-attempted').textContent = `${attempted} / ${meta.totalAttemptable}`;
      document.getElementById('kpi-unattempted').textContent = `${ev.totalUnattempted} Unattempted`;
      document.getElementById('kpi-time').textContent = formatTime(session.timeSpent);
      document.getElementById('kpi-time-allotted').textContent = session.practiceMode
        ? 'Practice Mode (Untimed)'
        : `Allotted: ${formatTime(meta.durationMinutes * 60)}`;
      document.getElementById('kpi-percentile').textContent = estimateJeePercentile(ev.totalScore, meta.totalMarks);

      // Subject-Wise & Section-Wise Breakdown Table
      const tbody = document.getElementById('overview-subject-tbody');
      tbody.innerHTML = subjects.map(sub => {
        const s = ev.bySubject[sub];
        const sAcc = s.attempted > 0 ? `${((s.correct / s.attempted) * 100).toFixed(0)}%` : '—';
        const avgY = s.totalQs > 0 ? s.totalTime / s.totalQs : 0;
        const avgI = s.totalQs > 0 ? s.totalIdealTime / s.totalQs : 0;
        const slower = avgY > avgI;
        return `
          <tr>
            <td class="px-4 py-3 font-bold text-slate-900">${escapeHtml(sub)}</td>
            <td class="px-3 py-3"><span class="text-green-700 font-bold">${s.secAC}</span> / <span class="text-red-600 font-bold">${s.secAW}</span> <span class="text-slate-500">(${s.secAScore >= 0 ? '+' : ''}${s.secAScore})</span></td>
            <td class="px-3 py-3"><span class="text-green-700 font-bold">${s.secBC}</span> / <span class="text-red-600 font-bold">${s.secBW}</span> <span class="text-slate-500">(${s.secBScore >= 0 ? '+' : ''}${s.secBScore})</span></td>
            <td class="px-3 py-3 font-extrabold text-[#003366]">${s.score} / ${s.maxMarks}</td>
            <td class="px-3 py-3 font-semibold">${sAcc}</td>
            <td class="px-3 py-3 font-mono text-slate-700">${formatShortTime(s.totalTime)}</td>
            <td class="px-4 py-3 text-right font-mono text-xs">
              <span class="font-bold ${slower ? 'text-red-600' : 'text-emerald-700'}">${formatShortTime(avgY)}</span>
              <span class="text-slate-400"> / ${formatShortTime(avgI)}</span>
            </td>
          </tr>`;
      }).join('');

      // Inline SVG Chart 1: Subject Score Comparison
      const chartW = 480, rowH = 52, padL = 95, padR = 56, barAreaW = chartW - padL - padR;
      const chartH = Math.max(120, subjects.length * rowH + 20);
      const scoreRows = subjects.map((sub, i) => {
        const s = ev.bySubject[sub];
        const y = 14 + i * rowH;
        const maxM = Math.max(1, s.maxMarks);
        const scoredW = Math.max(0, Math.min(barAreaW, (Math.max(0, s.score) / maxM) * barAreaW));
        const negW = Math.max(0, Math.min(barAreaW, (s.negLost / maxM) * barAreaW));
        return `
          <text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" font-weight="700" class="ch-txt">${escapeHtml(sub)}</text>
          <rect x="${padL}" y="${y + 3}" width="${barAreaW}" height="15" rx="4" class="ch-track"/>
          <rect x="${padL}" y="${y + 3}" width="${scoredW}" height="15" rx="4" class="ch-score"/>
          <text x="${padL + barAreaW + 8}" y="${y + 15}" font-size="12" font-weight="700" class="ch-val">${s.score}/${s.maxMarks}</text>
          <rect x="${padL}" y="${y + 22}" width="${negW}" height="8" rx="3" class="ch-negbar"/>
          <text x="${padL + negW + 6}" y="${y + 31}" font-size="11" font-weight="600" class="ch-neg">${s.negLost > 0 ? '-' + s.negLost + ' neg' : '0 neg'}</text>`;
      }).join('');
      document.getElementById('svg-score-chart').innerHTML = `<svg viewBox="0 0 ${chartW} ${chartH}" class="w-full h-auto">${scoreRows}</svg>`;

      // Inline SVG Chart 2: Subject Time Allocation (Your Time vs Ideal Time)
      const maxT = Math.max(60, ...subjects.map(sub => Math.max(ev.bySubject[sub].totalTime, ev.bySubject[sub].totalIdealTime)));
      const timeRows = subjects.map((sub, i) => {
        const s = ev.bySubject[sub];
        const y = 14 + i * rowH;
        const yW = Math.max(2, (s.totalTime / maxT) * barAreaW);
        const iW = Math.max(2, (s.totalIdealTime / maxT) * barAreaW);
        return `
          <text x="${padL - 10}" y="${y + 20}" text-anchor="end" font-size="12" font-weight="700" class="ch-txt">${escapeHtml(sub)}</text>
          <rect x="${padL}" y="${y + 4}" width="${yW}" height="12" rx="4" class="ch-time"/>
          <text x="${padL + yW + 6}" y="${y + 14}" font-size="11" font-weight="700" class="ch-time-txt">${formatShortTime(s.totalTime)}</text>
          <rect x="${padL}" y="${y + 20}" width="${iW}" height="12" rx="4" class="ch-ideal"/>
          <text x="${padL + iW + 6}" y="${y + 31}" font-size="11" font-weight="700" class="ch-ideal-txt">${formatShortTime(s.totalIdealTime)}</text>`;
      }).join('');
      document.getElementById('svg-time-chart').innerHTML = `<svg viewBox="0 0 ${chartW} ${chartH}" class="w-full h-auto">${timeRows}</svg>`;
    }

    // --- TAB 2: TIME & EFFICIENCY ---
    function renderTimeEfficiencyTab(ev) {
      const quadMeta = [
        { key: 'SWEET_SPOT', title: 'Sweet Spot', sub: 'Fast & Correct', desc: 'Correct within ideal time', bg: 'bg-emerald-50 border-emerald-200', txt: 'text-emerald-800', num: ev.quadrants.SWEET_SPOT },
        { key: 'OVERTIME_CORRECT', title: 'Overtime Correct', sub: 'Needs Speed', desc: 'Correct but > ideal time', bg: 'bg-amber-50 border-amber-200', txt: 'text-amber-800', num: ev.quadrants.OVERTIME_CORRECT },
        { key: 'HASTY_ERROR', title: 'Hasty / Silly Error', sub: 'Rushed (<65% time)', desc: 'Wrong too quickly', bg: 'bg-orange-50 border-orange-200', txt: 'text-orange-800', num: ev.quadrants.HASTY_ERROR },
        { key: 'TIME_TRAP', title: 'Time Trap', sub: 'Slow & Wrong', desc: 'Wrong & > ideal time', bg: 'bg-red-50 border-red-200', txt: 'text-red-800', num: ev.quadrants.TIME_TRAP },
        { key: 'SUNK_COST', title: 'Sunk Cost', sub: 'Unattempted Waste', desc: 'Skipped after >= 30s', bg: 'bg-purple-50 border-purple-200', txt: 'text-purple-800', num: ev.quadrants.SUNK_COST }
      ];

      const grid = document.getElementById('quadrant-cards-grid');
      grid.innerHTML = quadMeta.map(c => {
        const activeRing = timeQuadFilter === c.key ? 'ring-2 ring-[#003366] shadow-md' : '';
        return `
          <button type="button" data-qcard="${c.key}" class="quad-card text-left p-3.5 rounded-2xl border ${c.bg} ${activeRing} hover:shadow-sm transition">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold ${c.txt}">${c.title}</span>
              <span class="text-xl font-extrabold ${c.txt}">${c.num}</span>
            </div>
            <div class="text-[11px] font-bold text-slate-700 mt-1">${c.sub}</div>
            <div class="text-[10px] text-slate-500">${c.desc}</div>
          </button>`;
      }).join('');

      grid.querySelectorAll('.quad-card').forEach(btn => {
        btn.addEventListener('click', () => {
          timeQuadFilter = (timeQuadFilter === btn.dataset.qcard) ? 'ALL' : btn.dataset.qcard;
          document.getElementById('time-quad-filter').value = timeQuadFilter;
          renderTimeEfficiencyTab(lastEvaluation);
        });
      });

      // Difficulty Table
      const diffTbody = document.getElementById('difficulty-tbody');
      diffTbody.innerHTML = ['Easy', 'Medium', 'Hard'].map(d => {
        const row = ev.byDifficulty[d];
        const acc = row.attempted > 0 ? `${((row.correct / row.attempted) * 100).toFixed(0)}%` : '—';
        const avgY = row.total > 0 ? row.time / row.total : 0;
        const avgI = row.total > 0 ? row.ideal / row.total : 0;
        const pill = d === 'Easy' ? 'bg-emerald-100 text-emerald-800' : d === 'Hard' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800';
        return `
          <tr>
            <td class="px-4 py-2.5"><span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${pill}">${d}</span></td>
            <td class="px-3 py-2.5 font-semibold">${row.total}</td>
            <td class="px-3 py-2.5">${row.attempted}</td>
            <td class="px-3 py-2.5"><span class="text-green-700 font-bold">${row.correct}</span> / <span class="text-red-600 font-bold">${row.wrong}</span></td>
            <td class="px-3 py-2.5 font-semibold">${acc}</td>
            <td class="px-3 py-2.5 font-extrabold text-[#003366]">${row.marks}</td>
            <td class="px-4 py-2.5 text-right font-mono text-xs">
              <span class="font-bold ${avgY > avgI ? 'text-red-600' : 'text-emerald-700'}">${formatShortTime(avgY)}</span>
              <span class="text-slate-400"> / ${formatShortTime(avgI)}</span>
            </td>
          </tr>`;
      }).join('');

      // Question-by-Question Time Table
      const filtered = ev.details.filter(item => {
        if (timeSubFilter !== 'ALL' && item.q.subject !== timeSubFilter) return false;
        if (timeQuadFilter !== 'ALL' && item.quad.key !== timeQuadFilter) return false;
        return true;
      });

      const tbody = document.getElementById('time-detail-tbody');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" class="py-8 text-center text-slate-400">No questions match this filter.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(d => {
        const maxBar = Math.max(d.timeSec, d.idealSec, 1);
        const yPct = Math.round((d.timeSec / maxBar) * 100);
        const iPct = Math.round((d.idealSec / maxBar) * 100);
        const statusCls = d.result === 'CORRECT' ? 'text-emerald-700 font-bold' : d.result === 'INCORRECT' ? 'text-red-600 font-bold' : 'text-slate-500';
        const deltaCls = d.deltaSec > 0 ? 'text-red-600 font-bold' : 'text-emerald-700 font-bold';
        return `
          <tr class="hover:bg-slate-50">
            <td class="px-3 py-2.5 font-extrabold text-[#003366]">Q.${d.q.id}</td>
            <td class="px-3 py-2.5 font-semibold">${escapeHtml(d.q.subject)}</td>
            <td class="px-3 py-2.5 text-slate-700">${escapeHtml(d.q.topic)}</td>
            <td class="px-2.5 py-2.5">${d.q.difficulty}</td>
            <td class="px-2.5 py-2.5 ${statusCls}">${d.result === 'UNATTEMPTED' ? 'Skipped' : d.result}</td>
            <td class="px-2.5 py-2.5 text-center font-mono">${d.visits}</td>
            <td class="px-2.5 py-2.5 font-mono font-semibold">${formatShortTime(d.timeSec)}</td>
            <td class="px-2.5 py-2.5 font-mono text-slate-500">${formatShortTime(d.idealSec)}</td>
            <td class="px-2.5 py-2.5 font-mono ${deltaCls}">${formatDelta(d.deltaSec)}</td>
            <td class="px-3 py-2.5">
              <div class="space-y-1">
                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="${d.deltaSec > 0 ? 'bg-red-500' : 'bg-blue-600'} h-full rounded-full" style="width:${yPct}%"></div></div>
                <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="bg-emerald-500 h-full rounded-full" style="width:${iPct}%"></div></div>
              </div>
            </td>
            <td class="px-3 py-2.5 text-right"><span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${d.quad.pillClass}">${d.quad.label}</span></td>
          </tr>`;
      }).join('');
    }

    document.getElementById('btn-reset-quadrant').addEventListener('click', () => {
      timeQuadFilter = 'ALL';
      document.getElementById('time-quad-filter').value = 'ALL';
      renderTimeEfficiencyTab(lastEvaluation);
    });
    document.getElementById('time-sub-filter').addEventListener('change', (e) => { timeSubFilter = e.target.value; renderTimeEfficiencyTab(lastEvaluation); });
    document.getElementById('time-quad-filter').addEventListener('change', (e) => { timeQuadFilter = e.target.value; renderTimeEfficiencyTab(lastEvaluation); });

    // --- TAB 3: CHAPTER WEAKNESS MAP ---
    function renderChapterWeaknessTab(ev) {
      // Priority Focus Banner: Top 3 Weakest Chapters & Top 3 Biggest Time-Drain Qs
      const weakest3 = [...ev.chapters]
        .filter(c => c.marksLost > 0)
        .sort((a, b) => b.marksLost - a.marksLost || (a.accuracy ?? 0) - (b.accuracy ?? 0))
        .slice(0, 3);

      const timeDrains3 = [...ev.details]
        .filter(d => d.deltaSec > 0 || (d.result !== 'CORRECT' && d.timeSec >= 20))
        .sort((a, b) => b.deltaSec - a.deltaSec || b.timeSec - a.timeSec)
        .slice(0, 3);

      document.getElementById('priority-focus-banner').innerHTML = `
        <div class="bg-red-50/80 border border-red-200 rounded-2xl p-4 space-y-2.5">
          <div class="text-xs font-extrabold uppercase tracking-wider text-red-800">&#127919; Top 3 Priority Chapters to Revise</div>
          ${weakest3.length === 0
            ? '<p class="text-xs text-emerald-700 font-semibold">Great job! No chapters lost marks in this attempt.</p>'
            : weakest3.map((c, idx) => `
              <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-red-100 text-xs">
                <div><strong>${idx + 1}. ${escapeHtml(c.topic)}</strong> <span class="text-slate-500">(${escapeHtml(c.subject)})</span></div>
                <div class="font-bold text-red-700">-${c.marksLost} pts lost &bull; ${c.accuracy !== null ? c.accuracy.toFixed(0) + '% acc' : 'Untested'}</div>
              </div>`).join('')}
        </div>

        <div class="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-2.5">
          <div class="text-xs font-extrabold uppercase tracking-wider text-amber-900">&#9201; Top 3 Biggest Time-Drain Questions</div>
          ${timeDrains3.length === 0
            ? '<p class="text-xs text-emerald-700 font-semibold">Excellent pacing! No major overtime questions detected.</p>'
            : timeDrains3.map((d, idx) => `
              <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-amber-100 text-xs">
                <div><strong>${idx + 1}. Q.${d.q.id}</strong> <span class="text-slate-600">(${escapeHtml(d.q.topic)})</span></div>
                <div class="font-mono font-bold text-amber-800">${formatShortTime(d.timeSec)} vs ${formatShortTime(d.idealSec)} (${formatDelta(d.deltaSec)})</div>
              </div>`).join('')}
        </div>`;

      // Chapter Matrix Table
      let list = ev.chapters.filter(c => chapSubFilter === 'ALL' || c.subject === chapSubFilter);
      if (chapSortMode === 'MARKS_LOST') list.sort((a, b) => b.marksLost - a.marksLost);
      else if (chapSortMode === 'ACCURACY') list.sort((a, b) => (a.accuracy ?? -1) - (b.accuracy ?? -1));
      else if (chapSortMode === 'SLOWEST') list.sort((a, b) => b.speedRatio - a.speedRatio);
      else list.sort((a, b) => a.subject.localeCompare(b.subject) || a.topic.localeCompare(b.topic));

      const tbody = document.getElementById('chapter-matrix-tbody');
      tbody.innerHTML = list.map(c => `
        <tr class="hover:bg-slate-50">
          <td class="px-4 py-2.5 font-bold text-slate-900">${escapeHtml(c.topic)}</td>
          <td class="px-3 py-2.5 text-slate-600 font-semibold">${escapeHtml(c.subject)}</td>
          <td class="px-2.5 py-2.5 text-center">${c.total}</td>
          <td class="px-2.5 py-2.5 text-center">${c.attempted}</td>
          <td class="px-2.5 py-2.5 text-center"><span class="text-green-700 font-bold">${c.correct}</span> / <span class="text-red-600 font-bold">${c.wrong}</span></td>
          <td class="px-3 py-2.5 font-semibold">${c.accuracy !== null ? c.accuracy.toFixed(0) + '%' : '—'}</td>
          <td class="px-3 py-2.5 font-bold text-[#003366]">${c.score} / ${c.maxMarks}</td>
          <td class="px-3 py-2.5 font-bold ${c.marksLost > 0 ? 'text-red-600' : 'text-emerald-700'}">${c.marksLost > 0 ? '-' + c.marksLost : '0'}</td>
          <td class="px-3 py-2.5 font-mono text-xs">
            <span class="font-bold ${c.avgTime > c.avgIdeal ? 'text-red-600' : 'text-emerald-700'}">${formatShortTime(c.avgTime)}</span>
            <span class="text-slate-400"> / ${formatShortTime(c.avgIdeal)}</span>
          </td>
          <td class="px-4 py-2.5 text-right"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${c.diagnosis.cls}">${c.diagnosis.label}</span></td>
        </tr>`).join('');
    }

    document.getElementById('chap-sub-filter').addEventListener('change', (e) => { chapSubFilter = e.target.value; renderChapterWeaknessTab(lastEvaluation); });
    document.getElementById('chap-sort-select').addEventListener('change', (e) => { chapSortMode = e.target.value; renderChapterWeaknessTab(lastEvaluation); });

    // --- TAB 4: MISTAKE SHEET & SOLUTIONS ---
    function renderMistakeSheetTab(ev) {
      const container = document.getElementById('review-list');
      const filtered = ev.details.filter(d => {
        if (mistakeSubFilter !== 'ALL' && d.q.subject !== mistakeSubFilter) return false;
        const tags = session.mistakeTags[d.q.id] || [];
        if (mistakeTagFilter !== 'ALL' && !tags.includes(mistakeTagFilter)) return false;

        const isStarred = Boolean(session.starred && session.starred[d.q.id]);
        if (mistakeStatusFilter === 'MISTAKES_UNATTEMPTED') return d.result !== 'CORRECT' || isStarred;
        if (mistakeStatusFilter === 'INCORRECT') return d.result === 'INCORRECT';
        if (mistakeStatusFilter === 'TIME_TRAPS') return d.quad.key === 'TIME_TRAP';
        if (mistakeStatusFilter === 'OVERTIME_CORRECT') return d.quad.key === 'OVERTIME_CORRECT';
        if (mistakeStatusFilter === 'UNATTEMPTED') return d.result === 'UNATTEMPTED';
        if (mistakeStatusFilter === 'STARRED') return isStarred;
        if (mistakeStatusFilter === 'TAGGED') return tags.length > 0 || (session.mistakeNotes[d.q.id] || '').trim().length > 0;
        if (mistakeStatusFilter === 'CORRECT') return d.result === 'CORRECT';
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = `<div class="py-10 text-center text-slate-500 text-sm">No questions match the selected Mistake Sheet filters. Try switching to <strong>All Questions</strong>.</div>`;
        return;
      }

      container.innerHTML = filtered.map(d => {
        const { q, userResp, result, marks, timeSec, idealSec, deltaSec, quad } = d;
        const marksStr = marks > 0 ? `+${marks}` : `${marks}`;
        const statusBadge =
          result === 'CORRECT' ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">Correct (${marksStr})</span>` :
          result === 'INCORRECT' ? `<span class="px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 font-bold text-xs">Incorrect (${marksStr})</span>` :
          `<span class="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold text-xs">Unattempted (0)</span>`;

        const diffPill = q.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : q.difficulty === 'Hard' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200';
        const timeDeltaCls = deltaSec > 0 ? 'text-red-700 bg-red-50 border-red-200' : 'text-emerald-800 bg-emerald-50 border-emerald-200';

        let answerBlock = '';
        if (q.type === 'mcq') {
          answerBlock = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 my-3">` +
            q.options.map((opt, idx) => {
              const num = idx + 1;
              const isCorr = num === q.answer;
              const isUser = Number(userResp) === num;
              let cls = 'border-slate-200 bg-white';
              if (isCorr) cls = 'border-emerald-500 bg-emerald-50';
              else if (isUser && !isCorr) cls = 'border-red-500 bg-red-50';
              return `
                <div class="p-2.5 rounded-xl border ${cls} text-xs sm:text-sm flex items-start gap-2">
                  <span class="font-bold shrink-0">(${num})</span>
                  ${buildOptionContentHtml(opt, num, false)}
                  ${isCorr ? '<span class="text-emerald-700 font-bold text-xs shrink-0">&#10003; Correct</span>' : ''}
                  ${isUser && !isCorr ? '<span class="text-red-600 font-bold text-xs shrink-0">&#10007; Yours</span>' : ''}
                </div>`;
            }).join('') + `</div>`;
        } else {
          answerBlock = `
            <div class="flex flex-wrap gap-3 my-3 text-xs sm:text-sm">
              <div class="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <strong>Your Answer:</strong>
                <span class="font-mono font-bold ${result === 'CORRECT' ? 'text-emerald-700' : result === 'INCORRECT' ? 'text-red-600' : 'text-slate-500'}">${userResp !== null ? escapeHtml(userResp) : 'Not Attempted'}</span>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300">
                <strong>Correct Answer:</strong> <span class="font-mono font-bold text-emerald-800">${q.answer}</span>
              </div>
            </div>`;
        }

        const activeTags = session.mistakeTags[q.id] || [];
        const noteText = session.mistakeNotes[q.id] || '';

        const tagButtonsHtml = MISTAKE_TAGS.filter(t => t !== 'Silly / Calc Error' || activeTags.includes(t)).map(tag => {
          const isOn = activeTags.includes(tag);
          return `<button type="button" data-qid="${q.id}" data-tag="${escapeHtml(tag)}" class="mistake-tag-btn px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
            isOn ? 'bg-red-600 text-white border-red-600' : 'bg-white text-slate-600 border-slate-300 hover:border-red-400'
          }">${escapeHtml(tag)}</button>`;
        }).join('');

        return `
          <article class="print-card pt-5 first:pt-0 space-y-3">
            <!-- Header Row -->
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-extrabold text-[#003366] text-sm">Q.${q.id}</span>
                <span class="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800">${escapeHtml(q.subject)} &bull; Sec ${q.section}</span>
                <span class="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${escapeHtml(q.topic)}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded border ${diffPill}">${q.difficulty}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${quad.pillClass}">${quad.label}</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" data-rev-star-qid="${q.id}" class="rev-star-btn px-2 py-0.5 rounded-lg border text-[11px] font-bold transition ${
                  session.starred?.[q.id]
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-white border-slate-300 text-slate-600 hover:bg-amber-50'
                }">${session.starred?.[q.id] ? '&#9733; Starred' : '&#9734; Star'}</button>
                <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg border ${timeDeltaCls}">
                  Spent: ${formatShortTime(timeSec)} | Ideal: ${formatShortTime(idealSec)} (${formatDelta(deltaSec)})
                </span>
                ${statusBadge}
              </div>
            </div>

            <!-- Question & Diagram -->
            <div class="text-sm text-slate-900 font-medium leading-relaxed">${preprocessInlineSmiles(q.question)}</div>
            ${hasQuestionVisuals(q) ? `<div class="my-2 p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 overflow-x-auto">${buildQuestionVisualsHtml(q, false)}</div>` : ''}
            ${answerBlock}

            <!-- Key Formula / Shortcut Callout -->
            ${q.keyFormula ? `
              <div class="p-3 rounded-xl bg-amber-50/90 border border-amber-200 text-xs sm:text-sm text-amber-950">
                <strong class="text-amber-900">&#9889; Key Formula / Shortcut:</strong> ${preprocessInlineSmiles(q.keyFormula)}
              </div>` : ''}

            <!-- Interactive Mistake Tagging & Personal Takeaway -->
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">Error Cause:</span>
                ${tagButtonsHtml}
              </div>
              <div>
                <textarea
                  data-note-qid="${q.id}"
                  rows="2"
                  placeholder="My Mistake Note / Takeaway (e.g., Forgot sign convention in thermodynamics; revise NCERT table)..."
                  class="mistake-note-input w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#003366] outline-none text-xs bg-white leading-relaxed"
                >${escapeHtml(noteText)}</textarea>
              </div>
            </div>

            <!-- Step-by-Step Solution -->
            <details open class="solution-details rounded-xl bg-blue-50/60 border border-blue-200 p-3.5 text-xs sm:text-sm text-slate-800">
              <summary class="cursor-pointer font-extrabold text-[#003366] select-none">Step-by-Step Solution</summary>
              <div class="mt-2 leading-relaxed">${preprocessInlineSmiles(q.solution)}</div>
              ${q.solutionReactionScheme ? `<div class="mt-2.5">${buildReactionSchemeHtml(q.solutionReactionScheme, false)}</div>` : ''}
              ${q.solutionSvg ? `<div class="mt-2.5 flex justify-center">${q.solutionSvg}</div>` : ''}
            </details>
          </article>`;
      }).join('');

      // Attach interactive star, tag & note persistence listeners
      container.querySelectorAll('.rev-star-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = Number(btn.dataset.revStarQid);
          if (!session.starred) session.starred = {};
          session.starred[qid] = !session.starred[qid];
          persistCurrentSession();
          scheduleAutoCloudSync();
          const on = session.starred[qid];
          btn.innerHTML = on ? '&#9733; Starred' : '&#9734; Star';
          btn.className = `rev-star-btn px-2 py-0.5 rounded-lg border text-[11px] font-bold transition ${
            on ? 'bg-amber-100 border-amber-400 text-amber-900' : 'bg-white border-slate-300 text-slate-600 hover:bg-amber-50'
          }`;
        });
      });

      container.querySelectorAll('.mistake-tag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = Number(btn.dataset.qid);
          const tag = btn.dataset.tag;
          const arr = session.mistakeTags[qid] || [];
          const idx = arr.indexOf(tag);
          if (idx >= 0) arr.splice(idx, 1);
          else arr.push(tag);
          session.mistakeTags[qid] = arr;
          persistCurrentSession();

          const isOn = arr.includes(tag);
          btn.className = `mistake-tag-btn px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
            isOn ? 'bg-red-600 text-white border-red-600' : 'bg-white text-slate-600 border-slate-300 hover:border-red-400'
          }`;
        });
      });

      container.querySelectorAll('.mistake-note-input').forEach(ta => {
        ta.addEventListener('input', () => {
          const qid = Number(ta.dataset.noteQid);
          session.mistakeNotes[qid] = ta.value;
          persistCurrentSession();
        });
      });

      renderMath(container);
    }

    // Mistake Sheet Filter Listeners
    document.getElementById('rev-subject-filter').addEventListener('change', (e) => { mistakeSubFilter = e.target.value; renderMistakeSheetTab(lastEvaluation); });
    document.getElementById('rev-tag-filter').addEventListener('change', (e) => { mistakeTagFilter = e.target.value; renderMistakeSheetTab(lastEvaluation); });
    document.querySelectorAll('.mfilter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mistakeStatusFilter = btn.dataset.mfilter;
        document.querySelectorAll('.mfilter-btn').forEach(b => {
          const act = b.dataset.mfilter === mistakeStatusFilter;
          b.className = act
            ? 'mfilter-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#003366] text-white'
            : 'mfilter-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200/80 text-slate-700 hover:bg-slate-200';
        });
        renderMistakeSheetTab(lastEvaluation);
      });
    });

    /*************************************************************************
     * 12. COMPACT PDF REPORT BUILDER & EXPORTS (.md, PDF, .json)
     *************************************************************************/
    const pdfModal = document.getElementById('pdf-builder-modal');
    const pdfScopeEl = document.getElementById('pdf-q-scope');
    const pdfDensityEl = document.getElementById('pdf-layout-density');
    const pdfIncAnalyticsEl = document.getElementById('pdf-inc-analytics');
    const pdfIncTimeGridEl = document.getElementById('pdf-inc-timegrid');
    const pdfIncOptionsEl = document.getElementById('pdf-inc-options');
    const pdfIncSolutionsEl = document.getElementById('pdf-inc-solutions');
    const printContainer = document.getElementById('print-report-container');

    function getScopedQuestionsForPdf(ev, scope) {
      if (scope === 'NONE') return [];
      if (scope === 'ALL') return ev.details;
      if (scope === 'WRONG_ONLY') return ev.details.filter(d => d.result === 'INCORRECT');
      // MISTAKES_NOTED: Wrong + Unattempted + Tagged/Noted
      return ev.details.filter(d =>
        d.result !== 'CORRECT' ||
        Boolean(session.starred && session.starred[d.q.id]) ||
        (session.mistakeTags[d.q.id] || []).length > 0 ||
        (session.mistakeNotes[d.q.id] || '').trim().length > 0
      );
    }

    function updatePdfEstimate() {
      if (!lastEvaluation) return;
      const scope = pdfScopeEl.value;
      const density = pdfDensityEl.value;
      const incAnalytics = pdfIncAnalyticsEl.checked;
      const incTimeGrid = pdfIncTimeGridEl.checked;
      const incOptions = pdfIncOptionsEl.checked;
      const incSolutions = pdfIncSolutionsEl.checked;

      const qs = getScopedQuestionsForPdf(lastEvaluation, scope);
      const qCount = qs.length;

      let pages = 0;
      if (incAnalytics) {
        const chapCount = lastEvaluation.chapters.length;
        pages += chapCount > 18 ? 1.15 : 0.75;
      } else {
        pages += 0.12; // 1-line compact summary header
      }
      if (incTimeGrid) {
        pages += Math.max(0.2, Math.ceil(activeTest.questions.length / 3) * 0.015);
      }
      if (qCount > 0) {
        let perPage = density === '2col' ? 9.5 : 4.5;
        if (!incOptions) perPage *= 1.25;
        if (!incSolutions) perPage *= 1.4;
        pages += qCount / perPage;
      }

      const est = Math.max(1, Math.ceil(pages));
      document.getElementById('pdf-est-pages').textContent = `~${est}`;
      document.getElementById('pdf-est-breakdown').textContent =
        `${qCount} question${qCount === 1 ? '' : 's'} included • ${density === '2col' ? 'Ultra-Compact 2-Col (8pt)' : 'Compact 1-Col (9.5pt)'}` +
        `${incAnalytics ? ' • Full Analytics' : ' • Compact Header'}${incTimeGrid ? ' • 3-Col Time Grid' : ''}`;
    }

    function applyPdfPreset(presetKey) {
      document.querySelectorAll('.pdf-preset-btn').forEach(btn => {
        const isSel = btn.dataset.pdfPreset === presetKey;
        btn.className = isSel
          ? 'pdf-preset-btn text-left p-3 rounded-xl border-2 border-[#003366] bg-blue-50/70 transition'
          : 'pdf-preset-btn text-left p-3 rounded-xl border-2 border-slate-200 hover:border-blue-300 bg-white transition';
      });

      if (presetKey === 'complete') {
        pdfScopeEl.value = 'MISTAKES_NOTED';
        pdfDensityEl.value = '2col';
        pdfIncAnalyticsEl.checked = true;
        pdfIncTimeGridEl.checked = true;
        pdfIncOptionsEl.checked = true;
        pdfIncSolutionsEl.checked = true;
      } else if (presetKey === 'mistakes') {
        pdfScopeEl.value = 'MISTAKES_NOTED';
        pdfDensityEl.value = '2col';
        pdfIncAnalyticsEl.checked = false;
        pdfIncTimeGridEl.checked = false;
        pdfIncOptionsEl.checked = true;
        pdfIncSolutionsEl.checked = true;
      } else if (presetKey === 'executive') {
        pdfScopeEl.value = 'NONE';
        pdfDensityEl.value = '2col';
        pdfIncAnalyticsEl.checked = true;
        pdfIncTimeGridEl.checked = true;
        pdfIncOptionsEl.checked = false;
        pdfIncSolutionsEl.checked = false;
      }
      updatePdfEstimate();
    }

    function openPdfBuilderModal() {
      if (!activeTest || !lastEvaluation) return;
      updatePdfEstimate();
      pdfModal.classList.remove('hidden');
    }

    function buildCompactPrintReport() {
      const ev = lastEvaluation;
      const { meta, subjects } = activeTest;
      const scope = pdfScopeEl.value;
      const density = pdfDensityEl.value;
      const incAnalytics = pdfIncAnalyticsEl.checked;
      const incTimeGrid = pdfIncTimeGridEl.checked;
      const incOptions = pdfIncOptionsEl.checked;
      const incSolutions = pdfIncSolutionsEl.checked;

      const attempted = ev.totalCorrect + ev.totalIncorrect;
      const acc = attempted > 0 ? ((ev.totalCorrect / attempted) * 100).toFixed(1) : '0.0';
      const pct = meta.totalMarks > 0 ? ((ev.totalScore / meta.totalMarks) * 100).toFixed(1) : '0.0';
      const estPctile = estimateJeePercentile(ev.totalScore, meta.totalMarks);
      const dateStr = session.submittedAt ? new Date(session.submittedAt).toLocaleString() : new Date().toLocaleString();

      let html = '';

      // 1. Compact Header Strip (Always Included)
      const scopeNote = meta.scopeLabel ? ` &bull; Scope: <strong>${escapeHtml(meta.scopeLabel)}</strong>` : '';
      html += `
        <div class="pr-header">
          <div>
            <div class="pr-title">${escapeHtml(meta.title)}</div>
            <div class="pr-sub">Candidate: <strong>${escapeHtml(session.candidateName)}</strong>${scopeNote} &bull; Date: ${escapeHtml(dateStr)}</div>
          </div>
          <div style="text-align:right;font-size:7.4pt;font-weight:700;color:#003366;">
            Score: ${ev.totalScore}/${meta.totalMarks} (${pct}%) &bull; Acc: ${acc}% &bull; Time: ${formatTime(session.timeSpent)}
          </div>
        </div>`;

      // 2. Full Executive Analytics Block
      if (incAnalytics) {
        html += `
          <div class="pr-kpi-strip">
            <div class="pr-kpi-box primary"><div class="pr-kpi-lbl">Total Score</div><div class="pr-kpi-val">${ev.totalScore} / ${meta.totalMarks}</div></div>
            <div class="pr-kpi-box"><div class="pr-kpi-lbl">Accuracy</div><div class="pr-kpi-val">${acc}%</div></div>
            <div class="pr-kpi-box"><div class="pr-kpi-lbl">Correct / Wrong</div><div class="pr-kpi-val" style="color:#166534;">${ev.totalCorrect} <span style="color:#94a3b8;">/</span> <span style="color:#b91c1c;">${ev.totalIncorrect}</span></div></div>
            <div class="pr-kpi-box"><div class="pr-kpi-lbl">Attempt Rate</div><div class="pr-kpi-val">${attempted} / ${meta.totalAttemptable}</div></div>
            <div class="pr-kpi-box"><div class="pr-kpi-lbl">Time Taken</div><div class="pr-kpi-val">${formatTime(session.timeSpent)}</div></div>
            <div class="pr-kpi-box primary"><div class="pr-kpi-lbl">Est. Percentile*</div><div class="pr-kpi-val">${estPctile}</div></div>
          </div>`;

        // Left: Subject & Section Breakdown | Right: 5-Bucket Diagnostics + Difficulty Breakdown
        const subRows = subjects.map(sub => {
          const s = ev.bySubject[sub];
          const sAcc = s.attempted > 0 ? `${((s.correct / s.attempted) * 100).toFixed(0)}%` : '—';
          const avgY = s.totalQs > 0 ? s.totalTime / s.totalQs : 0;
          const avgI = s.totalQs > 0 ? s.totalIdealTime / s.totalQs : 0;
          return `<tr>
            <td><strong>${escapeHtml(sub)}</strong></td>
            <td>${s.secAC}/${s.secAW} (${s.secAScore >= 0 ? '+' : ''}${s.secAScore})</td>
            <td>${s.secBC}/${s.secBW} (${s.secBScore >= 0 ? '+' : ''}${s.secBScore})</td>
            <td><strong>${s.score}/${s.maxMarks}</strong></td>
            <td>${sAcc}</td>
            <td>${formatShortTime(avgY)} / ${formatShortTime(avgI)}</td>
          </tr>`;
        }).join('');

        const diffRows = ['Easy', 'Medium', 'Hard'].map(d => {
          const r = ev.byDifficulty[d];
          const dAcc = r.attempted > 0 ? `${((r.correct / r.attempted) * 100).toFixed(0)}%` : '—';
          const avgY = r.total > 0 ? r.time / r.total : 0;
          const avgI = r.total > 0 ? r.ideal / r.total : 0;
          return `<tr>
            <td><strong>${d}</strong></td>
            <td>${r.attempted}/${r.total}</td>
            <td>${r.correct}/${r.wrong}</td>
            <td>${dAcc}</td>
            <td><strong>${r.marks}</strong></td>
            <td>${formatShortTime(avgY)}/${formatShortTime(avgI)}</td>
          </tr>`;
        }).join('');

        html += `
          <div class="pr-grid-2">
            <div>
              <div class="pr-section-title">Subject &amp; Section Breakdown</div>
              <table class="pr-table">
                <thead><tr><th>Subject</th><th>Sec A (C/W)</th><th>Sec B (C/W)</th><th>Score</th><th>Acc</th><th>Avg/Ideal</th></tr></thead>
                <tbody>${subRows}</tbody>
              </table>
            </div>
            <div>
              <div class="pr-section-title">Time Quadrants &amp; Difficulty</div>
              <table class="pr-table" style="margin-bottom:4px;">
                <thead><tr><th>Sweet Spot</th><th>Overtime</th><th>Hasty Err</th><th>Time Trap</th><th>Sunk Cost</th></tr></thead>
                <tbody><tr>
                  <td style="font-weight:800;color:#166534;">${ev.quadrants.SWEET_SPOT}</td>
                  <td style="font-weight:800;color:#92400e;">${ev.quadrants.OVERTIME_CORRECT}</td>
                  <td style="font-weight:800;color:#c2410c;">${ev.quadrants.HASTY_ERROR}</td>
                  <td style="font-weight:800;color:#991b1b;">${ev.quadrants.TIME_TRAP}</td>
                  <td style="font-weight:800;color:#6b21a8;">${ev.quadrants.SUNK_COST}</td>
                </tr></tbody>
              </table>
              <table class="pr-table">
                <thead><tr><th>Diff.</th><th>Att</th><th>C/W</th><th>Acc</th><th>Pts</th><th>Avg/Ideal</th></tr></thead>
                <tbody>${diffRows}</tbody>
              </table>
            </div>
          </div>`;

        // Priority Focus Strip
        const weak3 = [...ev.chapters].filter(c => c.marksLost > 0).sort((a, b) => b.marksLost - a.marksLost).slice(0, 3);
        const drain3 = [...ev.details].filter(d => d.deltaSec > 0 || (d.result !== 'CORRECT' && d.timeSec >= 20)).sort((a, b) => b.deltaSec - a.deltaSec).slice(0, 3);

        html += `
          <div class="pr-priority-grid">
            <div class="pr-priority-box weak">
              <strong style="color:#991b1b;">Top 3 Weak Chapters to Revise:</strong>
              ${weak3.length ? weak3.map((c, i) => `<div>${i + 1}. <strong>${escapeHtml(c.topic)}</strong> (${escapeHtml(c.subject)}) — -${c.marksLost} pts, ${c.accuracy !== null ? c.accuracy.toFixed(0) + '% acc' : 'Untested'}</div>`).join('') : '<div>None — zero marks lost!</div>'}
            </div>
            <div class="pr-priority-box drain">
              <strong style="color:#92400e;">Top 3 Time-Drain Questions:</strong>
              ${drain3.length ? drain3.map((d, i) => `<div>${i + 1}. <strong>Q.${d.q.id}</strong> (${escapeHtml(d.q.topic)}) — ${formatShortTime(d.timeSec)} vs ${formatShortTime(d.idealSec)} (${formatDelta(d.deltaSec)})</div>`).join('') : '<div>Excellent pacing — no major overtime!</div>'}
            </div>
          </div>`;

        // Compact Chapter Performance Matrix (2-column split if > 10 chapters)
        const sortedChaps = [...ev.chapters].sort((a, b) => b.marksLost - a.marksLost || a.subject.localeCompare(b.subject));
        const chapRowsHtml = sortedChaps.map(c => `
          <tr>
            <td><strong>${escapeHtml(c.topic)}</strong> <span style="color:#64748b;">(${escapeHtml(c.subject.slice(0, 4))})</span></td>
            <td>${c.correct}/${c.wrong}/${c.total}</td>
            <td>${c.accuracy !== null ? c.accuracy.toFixed(0) + '%' : '—'}</td>
            <td>${c.score}/${c.maxMarks}</td>
            <td style="color:${c.marksLost > 0 ? '#b91c1c' : '#166534'};font-weight:700;">${c.marksLost > 0 ? '-' + c.marksLost : '0'}</td>
            <td>${formatShortTime(c.avgTime)}/${formatShortTime(c.avgIdeal)}</td>
            <td>${escapeHtml(c.diagnosis.label)}</td>
          </tr>`).join('');

        html += `
          <div style="margin-bottom:6px;">
            <div class="pr-section-title">Chapter Performance Matrix (${sortedChaps.length} Chapters)</div>
            <div class="pr-chap-wrap ${sortedChaps.length > 12 ? 'split-2' : ''}">
              <table class="pr-table">
                <thead><tr><th>Chapter</th><th>C/W/T</th><th>Acc</th><th>Score</th><th>Lost</th><th>Avg/Idl</th><th>Status</th></tr></thead>
                <tbody>${chapRowsHtml}</tbody>
              </table>
            </div>
          </div>`;
      }

      // 3. 3-Column Micro Q-by-Q Time Grid
      if (incTimeGrid) {
        const chunkSize = Math.ceil(ev.details.length / 3);
        const chunks = [
          ev.details.slice(0, chunkSize),
          ev.details.slice(chunkSize, chunkSize * 2),
          ev.details.slice(chunkSize * 2)
        ].filter(ch => ch.length > 0);

        const microCols = chunks.map(chunk => {
          const rows = chunk.map(d => {
            const stChar = d.result === 'CORRECT' ? '&#10003;' : d.result === 'INCORRECT' ? '&#10007;' : '&ndash;';
            const stClr = d.result === 'CORRECT' ? '#166534' : d.result === 'INCORRECT' ? '#b91c1c' : '#64748b';
            return `<tr>
              <td style="font-weight:700;">Q${d.q.id}</td>
              <td style="color:${stClr};font-weight:800;text-align:center;">${stChar}</td>
              <td style="text-align:center;">${d.marks >= 0 ? '+' + d.marks : d.marks}</td>
              <td style="font-family:monospace;">${formatShortTime(d.timeSec)}/${formatShortTime(d.idealSec)}</td>
              <td>${escapeHtml(d.quad.label)}</td>
            </tr>`;
          }).join('');
          return `<table class="pr-micro-table">
            <thead><tr><th>Q#</th><th>St</th><th>Pts</th><th>T / Ideal</th><th>Bucket</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>`;
        }).join('');

        html += `
          <div style="margin-bottom:6px;break-inside:avoid;">
            <div class="pr-section-title">Question-by-Question Micro Time &amp; Pace Grid (${ev.details.length} Questions)</div>
            <div class="pr-micro-grid">${microCols}</div>
          </div>`;
      }

      // 4. Dense 2-Column (or 1-Column) Question & Solution Cards
      const scopedQs = getScopedQuestionsForPdf(ev, scope);
      if (scopedQs.length > 0) {
        const scopeTitle =
          scope === 'ALL' ? `All Questions & Solutions (${scopedQs.length})` :
          scope === 'WRONG_ONLY' ? `Incorrect Questions Review (${scopedQs.length})` :
          `Mistake Sheet & Noted Questions (${scopedQs.length})`;

        const cardsHtml = scopedQs.map(d => {
          const { q, userResp, result, marks, timeSec, idealSec, quad } = d;
          const pillCls = result === 'CORRECT' ? 'pr-pill-ok' : result === 'INCORRECT' ? 'pr-pill-bad' : 'pr-pill-skip';
          const marksStr = marks > 0 ? `+${marks}` : `${marks}`;
          const ansSummary = q.type === 'mcq'
            ? `Ans: (${q.answer}) | Yours: ${userResp !== null ? '(' + userResp + ')' : '—'}`
            : `Ans: ${q.answer} | Yours: ${userResp !== null ? escapeHtml(userResp) : '—'}`;

          const tags = session.mistakeTags[q.id] || [];
          const note = (session.mistakeNotes[q.id] || '').trim();
          const isLong = (q.question.length + (incSolutions ? q.solution.length : 0)) > 900;

          let optsHtml = '';
          if (incOptions && q.type === 'mcq') {
            optsHtml = `<div class="pr-opts-grid">` + q.options.map((opt, idx) => {
              const num = idx + 1;
              const cls = num === q.answer ? 'opt-correct' : (Number(userResp) === num ? 'opt-wrong' : '');
              return `<div class="pr-opt ${cls}"><strong>(${num})</strong> ${buildOptionContentHtml(opt, num, true)}</div>`;
            }).join('') + `</div>`;
          }

          const diagHtml = hasQuestionVisuals(q)
            ? `<div class="pr-q-diagram">${buildQuestionVisualsHtml(q, true)}</div>`
            : '';

          const noteHtml = (tags.length > 0 || note)
            ? `<div class="pr-note-box">${tags.length > 0 ? `<strong>Tags:</strong> ${escapeHtml(tags.join(', '))}${note ? ' &bull; ' : ''}` : ''}${note ? `<strong>Note:</strong> ${escapeHtml(note)}` : ''}</div>`
            : '';

          const formulaHtml = (incSolutions && q.keyFormula)
            ? `<div class="pr-formula"><strong>Formula:</strong> ${preprocessInlineSmiles(q.keyFormula)}</div>`
            : '';

          const solVisualHtml = incSolutions && (q.solutionReactionScheme || q.solutionSvg)
            ? `<div class="pr-q-diagram">${q.solutionReactionScheme ? buildReactionSchemeHtml(q.solutionReactionScheme, true) : ''}${q.solutionSvg || ''}</div>`
            : '';

          const solHtml = incSolutions
            ? `<div class="pr-sol"><strong>Sol:</strong> ${preprocessInlineSmiles(q.solution)}${solVisualHtml}</div>`
            : '';

          return `
            <div class="pr-q-card ${isLong ? 'long-card' : ''}">
              <div class="pr-q-meta">
                <span><strong>Q.${q.id}</strong> &middot; ${escapeHtml(q.subject.slice(0, 4))} &middot; ${escapeHtml(q.topic)} &middot; ${q.difficulty[0]}</span>
                <span>
                  <span class="pr-pill pr-pill-info">${formatShortTime(timeSec)}/${formatShortTime(idealSec)}</span>
                  <span class="pr-pill ${pillCls}">${ansSummary} (${marksStr})</span>
                </span>
              </div>
              <div class="pr-q-stem">${preprocessInlineSmiles(q.question)}</div>
              ${diagHtml}
              ${optsHtml}
              ${noteHtml}
              ${formulaHtml}
              ${solHtml}
            </div>`;
        }).join('');

        html += `
          <div class="${incAnalytics && incTimeGrid ? 'pr-page-break' : ''}">
            <div class="pr-section-title">${scopeTitle}</div>
            <div class="pr-q-flow ${density === '2col' ? 'density-2col' : 'density-1col'}">
              ${cardsHtml}
            </div>
          </div>`;
      }

      printContainer.innerHTML = html;
      renderMath(printContainer);
    }

    // Wire PDF Builder Modal Controls
    document.getElementById('btn-print-mistakes').addEventListener('click', openPdfBuilderModal);
    document.getElementById('btn-close-pdf-builder').addEventListener('click', () => pdfModal.classList.add('hidden'));
    document.getElementById('btn-cancel-pdf-builder').addEventListener('click', () => pdfModal.classList.add('hidden'));
    pdfModal.addEventListener('click', (e) => { if (e.target === pdfModal) pdfModal.classList.add('hidden'); });

    document.querySelectorAll('.pdf-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => applyPdfPreset(btn.dataset.pdfPreset));
    });
    [pdfScopeEl, pdfDensityEl, pdfIncAnalyticsEl, pdfIncTimeGridEl, pdfIncOptionsEl, pdfIncSolutionsEl].forEach(el => {
      el.addEventListener('change', updatePdfEstimate);
    });

    document.getElementById('btn-execute-pdf-print').addEventListener('click', () => {
      buildCompactPrintReport();
      pdfModal.classList.add('hidden');
      // Brief delay so KaTeX finishes layout before browser print dialog captures the page
      setTimeout(() => {
        if (window.AndroidBridge && typeof window.AndroidBridge.printPage === 'function') {
          window.AndroidBridge.printPage();
        } else {
          window.print();
        }
      }, 300);
    });

    document.getElementById('btn-export-md').addEventListener('click', () => {
      if (!activeTest || !lastEvaluation) return;
      const ev = lastEvaluation;
      const lines = [
        `# Mistake Sheet — ${activeTest.meta.title}`,
        `- **Candidate:** ${session.candidateName}`,
        `- **Score:** ${ev.totalScore} / ${activeTest.meta.totalMarks} (${((ev.totalScore / activeTest.meta.totalMarks) * 100).toFixed(1)}%)`,
        `- **Accuracy:** ${(ev.totalCorrect + ev.totalIncorrect) > 0 ? ((ev.totalCorrect / (ev.totalCorrect + ev.totalIncorrect)) * 100).toFixed(1) : '0.0'}%`,
        `- **Time Taken:** ${formatTime(session.timeSpent)}`,
        '',
        '## Priority Weak Chapters',
        ...ev.chapters.filter(c => c.marksLost > 0).sort((a, b) => b.marksLost - a.marksLost).slice(0, 5)
          .map((c, i) => `${i + 1}. **${c.topic}** (${c.subject}) — Lost ${c.marksLost} marks | Accuracy: ${c.accuracy !== null ? c.accuracy.toFixed(0) + '%' : 'Untested'}`),
        '',
        '## Mistakes, Overtime & Tagged Questions',
        ''
      ];

      const targets = ev.details.filter(d =>
        d.result !== 'CORRECT' ||
        d.quad.key === 'OVERTIME_CORRECT' ||
        (session.mistakeTags[d.q.id] || []).length > 0 ||
        (session.mistakeNotes[d.q.id] || '').trim().length > 0
      );

      if (targets.length === 0) {
        lines.push('_No mistakes, overtime, or tagged questions in this attempt!_');
      } else {
        targets.forEach(d => {
          const tags = session.mistakeTags[d.q.id] || [];
          const note = (session.mistakeNotes[d.q.id] || '').trim();
          lines.push(`### Q.${d.q.id} — ${d.q.subject} | ${d.q.topic} (${d.q.difficulty})`);
          lines.push(`- **Status:** ${d.result} (${d.marks >= 0 ? '+' : ''}${d.marks} marks) | **Pace:** ${d.quad.label}`);
          lines.push(`- **Time:** ${formatShortTime(d.timeSec)} vs Ideal ${formatShortTime(d.idealSec)} (${formatDelta(d.deltaSec)})`);
          const userAnsLabel = d.userResp !== null
            ? (d.q.type === 'mcq' && d.q.options[Number(d.userResp) - 1] ? `(${d.userResp}) ${optionToPlainText(d.q.options[Number(d.userResp) - 1])}` : d.userResp)
            : 'Not Attempted';
          const corrAnsLabel = d.q.type === 'mcq' && d.q.options[d.q.answer - 1]
            ? `(${d.q.answer}) ${optionToPlainText(d.q.options[d.q.answer - 1])}`
            : d.q.answer;
          lines.push(`- **Your Answer:** ${userAnsLabel} | **Correct Answer:** ${corrAnsLabel}`);
          if (tags.length > 0) lines.push(`- **Error Tags:** ${tags.join(', ')}`);
          if (note) lines.push(`- **My Takeaway:** ${note}`);
          lines.push(`- **Question:** ${d.q.question.replace(/<[^>]+>/g, ' ').trim()}`);
          if (d.q.keyFormula) lines.push(`- **Key Formula:** ${d.q.keyFormula}`);
          lines.push(`- **Solution:** ${d.q.solution}`);
          lines.push('');
        });
      }

      downloadFile(lines.join('\n'), `${activeTest.meta.id}_mistake_sheet.md`, 'text/markdown;charset=utf-8');
      showToast('Mistake Sheet (.md) downloaded!', 'success');
    });

    document.getElementById('btn-download-result').addEventListener('click', () => {
      if (!activeTest || !lastEvaluation) return;
      const ev = lastEvaluation;
      const payload = {
        engineVersion: '2.0-Pro',
        testTitle: activeTest.meta.title,
        candidateName: session.candidateName,
        submittedAt: session.submittedAt || new Date().toISOString(),
        timeTakenSeconds: session.timeSpent,
        summary: {
          totalScore: ev.totalScore,
          maxMarks: activeTest.meta.totalMarks,
          correct: ev.totalCorrect,
          incorrect: ev.totalIncorrect,
          unattempted: ev.totalUnattempted,
          indicativePercentile: estimateJeePercentile(ev.totalScore, activeTest.meta.totalMarks)
        },
        quadrants: ev.quadrants,
        subjectBreakdown: ev.bySubject,
        difficultyBreakdown: ev.byDifficulty,
        chapterAnalysis: ev.chapters,
        questions: ev.details.map(d => ({
          id: d.q.id,
          subject: d.q.subject,
          topic: d.q.topic,
          difficulty: d.q.difficulty,
          userAnswer: d.userResp,
          correctAnswer: d.q.answer,
          result: d.result,
          marks: d.marks,
          timeSpentSec: d.timeSec,
          idealTimeSec: d.idealSec,
          visits: d.visits,
          quadrant: d.quad.key,
          mistakeTags: session.mistakeTags[d.q.id] || [],
          mistakeNote: session.mistakeNotes[d.q.id] || ''
        }))
      };
      downloadFile(JSON.stringify(payload, null, 2), `${activeTest.meta.id}_pro_result.json`, 'application/json');
      showToast('Full Pro Result JSON exported!', 'success');
    });

    document.getElementById('btn-retake-test').addEventListener('click', () => { if (loadedFullTest || activeTest) openInstructionsView(loadedFullTest || activeTest); });
    document.getElementById('btn-load-another').addEventListener('click', () => { stopTimer(); renderSavedTestsList(); switchView('view-launcher'); });

    /*************************************************************************
     * 11B. MERGE MULTIPLE TESTS ENGINE (LIBRARY REVISION + MULTI-JSON)
     *************************************************************************/
    const mergeModalEl = document.getElementById('merge-tests-modal');
    const mergeFilesInput = document.getElementById('merge-files-input');
    const mergeRevisionFilterEl = document.getElementById('merge-revision-filter');
    const mergeTitleInput = document.getElementById('merge-title-input');
    const mergeDurationInput = document.getElementById('merge-duration-input');
    const mergeSecBLimitEl = document.getElementById('merge-secb-limit');
    const mergeOrderModeEl = document.getElementById('merge-order-mode');
    const mergeShuffleCb = document.getElementById('merge-shuffle-cb');
    const mergeDeleteOriginalsCb = document.getElementById('merge-delete-originals-cb');

    let mergeUploadedTests = [];
    let mergeSelectedSavedIds = new Set();
    let mergeTitleManuallyEdited = false;
    let mergeDurationManuallyEdited = false;

    function isEntryQuestionCorrect(testObj, q, userResp) {
      return isResponseCorrect(q,userResp,testObj?.meta?.tolerance ?? 0.02);
    }

    function getEntryQuestionOutcome(entry, q) {
      const sess = entry?.session;
      if (!sess) {
        return { status: 'not_visited', response: null, result: 'UNATTEMPTED', timeSec: 0, visits: 0, tags: [], note: '', starred: false };
      }
      const st = sess.qState?.[q.id] || { status: 'not_visited', response: null };
      const isAttempted = (st.status === 'answered' || st.status === 'answered_marked') && st.response !== null;
      let result = 'UNATTEMPTED';
      if (isAttempted) {
        result = isEntryQuestionCorrect(entry.test, q, st.response) ? 'CORRECT' : 'INCORRECT';
      }
      return {
        status: st.status,
        response: st.response,
        result,
        timeSec: Number(sess.timeSpentSec?.[q.id] || 0),
        visits: Number(sess.visitCount?.[q.id] || 0),
        tags: Array.isArray(sess.mistakeTags?.[q.id]) ? [...sess.mistakeTags[q.id]] : [],
        note: typeof sess.mistakeNotes?.[q.id] === 'string' ? sess.mistakeNotes[q.id] : '',
        starred: Boolean(sess.starred?.[q.id])
      };
    }

    function passesRevisionFilter(filterMode, q, outcome) {
      if (filterMode === 'ALL') return true;
      if (filterMode === 'INCORRECT') return outcome.result === 'INCORRECT';
      if (filterMode === 'STARRED') return outcome.starred;
      if (filterMode === 'TAGGED') return outcome.tags.length > 0 || outcome.note.trim().length > 0;
      if (filterMode === 'OVERTIME') return outcome.timeSec > (q.idealTimeSec || 90);
      // MISTAKES_UNATTEMPTED (also includes starred)
      return outcome.result !== 'CORRECT' || outcome.starred || outcome.tags.length > 0 || outcome.note.trim().length > 0;
    }

    function getSelectedMergeEntries() {
      const store = getSavedStore();
      const entries = [];
      mergeSelectedSavedIds.forEach((id) => {
        const entry = store[id];
        if (entry) entries.push({ sourceType: 'saved', savedId: id, test: entry.test, fullTest: entry.fullTest || entry.test, session: entry.session });
      });
      mergeUploadedTests.forEach((item) => {
        entries.push({ sourceType: 'upload', savedId: null, test: item.test, fullTest: item.test, session: null });
      });
      return entries;
    }

    function shuffleInPlace(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function buildMergedBundle() {
      const entries = getSelectedMergeEntries();
      const filterMode = mergeRevisionFilterEl.value;
      const minRequired = (filterMode === 'ALL') ? 2 : 1;
      if (entries.length < minRequired) return null;

      const orderMode = mergeOrderModeEl.value;
      const doShuffle = mergeShuffleCb.checked;
      const secBLimit = mergeSecBLimitEl.value === '5' ? 5 : 9999;

      const items = [];
      entries.forEach((entry) => {
        const srcTest = entry.session ? entry.test : (entry.fullTest || entry.test);
        (srcTest.questions || []).forEach((q) => {
          const outcome = getEntryQuestionOutcome(entry, q);
          if (passesRevisionFilter(filterMode, q, outcome)) {
            items.push({ q: { ...q, tolerance:q.tolerance ?? srcTest.meta.tolerance }, outcome, sourceTitle: srcTest.meta.title });
          }
        });
      });

      if (items.length === 0) return { empty: true, entries, items: [] };

      let ordered = [];
      if (orderMode === 'GROUP_SUBJECT') {
        const subPriority = ['Physics', 'Chemistry', 'Mathematics'];
        const foundSubs = [];
        items.forEach(it => { if (!foundSubs.includes(it.q.subject)) foundSubs.push(it.q.subject); });
        foundSubs.sort((a, b) => {
          const ia = subPriority.indexOf(a);
          const ib = subPriority.indexOf(b);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return a.localeCompare(b);
        });
        foundSubs.forEach((sub) => {
          ['A', 'B'].forEach((sec) => {
            const bucket = items.filter(it => it.q.subject === sub && it.q.section === sec);
            if (doShuffle) shuffleInPlace(bucket);
            ordered.push(...bucket);
          });
        });
      } else {
        ordered = doShuffle ? shuffleInPlace([...items]) : items;
      }

      const renumberedQs = [];
      const qState = {}, timeSpentSec = {}, visitCount = {}, mistakeTags = {}, mistakeNotes = {}, starred = {};
      let totalTimeSpent = 0;

      ordered.forEach((it, idx) => {
        const newId = idx + 1;
        renumberedQs.push({ ...it.q, id: newId });
        qState[newId] = { status: it.outcome.status, response: it.outcome.response };
        timeSpentSec[newId] = it.outcome.timeSec;
        visitCount[newId] = it.outcome.visits;
        mistakeTags[newId] = it.outcome.tags;
        mistakeNotes[newId] = it.outcome.note;
        starred[newId] = Boolean(it.outcome.starred);
        totalTimeSpent += it.outcome.timeSec;
      });

      const baseMs = entries[0]?.test?.meta?.markingScheme || {
        A: { correct: 4, incorrect: -1, unattempted: 0 },
        B: { correct: 4, incorrect: -1, unattempted: 0 }
      };

      const filterLabelMap = {
        ALL: 'Merged Revision',
        MISTAKES_UNATTEMPTED: 'Mistakes & Unattempted Revision',
        INCORRECT: 'Incorrect Only Revision',
        STARRED: 'Starred Questions Revision',
        TAGGED: 'Tagged Mistakes Revision',
        OVERTIME: 'Time-Trap Revision'
      };
      const defaultTitle = `${filterLabelMap[filterMode] || 'Merged Test'} (${entries.length} Test${entries.length === 1 ? '' : 's'} • ${renumberedQs.length} Qs)`;
      const title = mergeTitleInput.value.trim() || defaultTitle;
      const durationMinutes = Math.max(5, Math.min(600, Number(mergeDurationInput.value) || 180));
      const slug = `merged-${Date.now().toString(36)}-${renumberedQs.length}q`;

      const rawTest = {
        meta: {
          id: slug,
          title,
          durationMinutes,
          sectionBAttemptLimit: secBLimit,
          markingScheme: baseMs,
          tolerance: entries[0]?.test?.meta?.tolerance ?? 0.02
        },
        questions: renumberedQs
      };

      const candidateName = entries.find(e => e.session?.candidateName)?.session?.candidateName || 'JEE Candidate';
      const secBNegative = entries.some(e => e.session?.secBNegative) || baseMs.B.incorrect < 0;
      const mergedSession = {
        testId: slug,
        phase: 'result',
        candidateName,
        currentIndex: 0,
        timeLeft: 0,
        timeSpent: totalTimeSpent,
        practiceMode: false,
        secBNegative,
        qState,
        timeSpentSec,
        visitCount,
        mistakeTags,
        mistakeNotes,
        starred,
        submittedAt: new Date().toISOString(),
        updatedAt: Date.now()
      };

      return { empty: false, entries, rawTest, mergedSession };
    }

    function renderMergeModalLists() {
      // 1. Saved Tests Checklist (Primary)
      const store = getSavedStore();
      const entries = Object.values(store).sort((a, b) => (b.session?.updatedAt || 0) - (a.session?.updatedAt || 0));
      const savedContainer = document.getElementById('merge-saved-list');
      if (entries.length === 0) {
        savedContainer.innerHTML = `<div class="text-[11px] text-slate-400 italic px-2.5 py-2 bg-slate-50 rounded-lg border border-slate-200">No saved tests in library yet. You can still merge external .json files below.</div>`;
      } else {
        savedContainer.innerHTML = entries.map((entry) => {
          const t = entry.test;
          const id = entry.test.meta.id;
          const checked = mergeSelectedSavedIds.has(id);
          const isDone = entry.session?.phase === 'result';
          let mistakeCnt = 0;
          t.questions.forEach(q => {
            const out = getEntryQuestionOutcome(entry, q);
            if (out.result !== 'CORRECT') mistakeCnt++;
          });
          const statusPill = isDone
            ? `<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">Score: ${entry.session.finalScore ?? '—'}/${t.meta.totalMarks}</span>`
            : `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0">In Progress</span>`;
          return `
            <label class="flex items-center gap-2.5 px-3 py-2 rounded-xl border cursor-pointer transition ${
              checked ? 'border-[#003366] bg-blue-50/60' : 'border-slate-200 bg-white hover:bg-slate-50'
            }">
              <input type="checkbox" data-merge-saved-id="${escapeHtml(id)}" ${checked ? 'checked' : ''} class="merge-saved-cb w-4 h-4 accent-[#003366] rounded cursor-pointer shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="font-bold text-slate-900 text-xs truncate">${escapeHtml(t.meta.title)}</div>
                <div class="text-[11px] text-slate-500">${t.questions.length} Qs &bull; ${mistakeCnt} Wrong/Skip &bull; ${escapeHtml(t.subjects.join(', '))}</div>
              </div>
              ${statusPill}
            </label>`;
        }).join('');
        savedContainer.querySelectorAll('.merge-saved-cb').forEach(cb => {
          cb.addEventListener('change', () => {
            const id = cb.dataset.mergeSavedId;
            if (cb.checked) mergeSelectedSavedIds.add(id);
            else mergeSelectedSavedIds.delete(id);
            renderMergeModalLists();
          });
        });
      }

      // 2. Uploaded Files List
      const upContainer = document.getElementById('merge-uploaded-list');
      if (mergeUploadedTests.length === 0) {
        upContainer.innerHTML = `<div class="text-[11px] text-slate-400 italic px-2.5 py-1.5 bg-slate-50 rounded-lg border border-dashed border-slate-200">Optional: click "+ Add .json Files" to include external mock tests.</div>`;
      } else {
        upContainer.innerHTML = mergeUploadedTests.map((item, idx) => `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-blue-50/70 border border-blue-200 text-xs">
            <div class="min-w-0">
              <div class="font-bold text-slate-900 truncate">${escapeHtml(item.test.meta.title)}</div>
              <div class="text-[11px] text-slate-500">${item.test.questions.length} Qs &bull; ${escapeHtml(item.test.subjects.join(', '))} &bull; ${item.test.meta.durationMinutes}m</div>
            </div>
            <button type="button" data-rm-up="${idx}" class="merge-rm-up px-2 py-1 rounded-lg bg-white hover:bg-red-50 border border-slate-300 hover:border-red-300 text-red-600 font-bold text-xs shrink-0">&times;</button>
          </div>`).join('');
        upContainer.querySelectorAll('.merge-rm-up').forEach(btn => {
          btn.addEventListener('click', () => {
            mergeUploadedTests.splice(Number(btn.dataset.rmUp), 1);
            renderMergeModalLists();
          });
        });
      }

      updateMergeSummaryUI();
    }

    function updateMergeSummaryUI() {
      const entries = getSelectedMergeEntries();
      const filterMode = mergeRevisionFilterEl.value;
      const minRequired = (filterMode === 'ALL') ? 2 : 1;
      const bundle = buildMergedBundle();

      const totalQs = bundle && !bundle.empty ? bundle.rawTest.questions.length : 0;
      const suggestedMins = Math.max(5, Math.min(600, Math.round(totalQs * 2.4) || entries.reduce((acc, e) => acc + (e.test.meta.durationMinutes || 60), 0)));

      if (!mergeTitleManuallyEdited && bundle && !bundle.empty) {
        mergeTitleInput.value = bundle.rawTest.meta.title;
      }
      if (!mergeDurationManuallyEdited && totalQs > 0) {
        mergeDurationInput.value = suggestedMins;
      }

      const subCounts = {};
      if (bundle && !bundle.empty) {
        bundle.rawTest.questions.forEach(q => { subCounts[q.subject] = (subCounts[q.subject] || 0) + 1; });
      }
      const breakdown = Object.entries(subCounts).map(([k, v]) => `${k}: ${v}`).join(' • ');

      const ready = Boolean(bundle && !bundle.empty && totalQs > 0);
      if (entries.length < minRequired) {
        document.getElementById('merge-summary-title').textContent = `Select at least ${minRequired} test${minRequired === 1 ? '' : 's'} (${entries.length} selected)`;
        document.getElementById('merge-summary-sub').textContent = 'Check tests from your Saved Library or add .json files above.';
      } else if (bundle && bundle.empty) {
        document.getElementById('merge-summary-title').textContent = '0 questions match this revision filter';
        document.getElementById('merge-summary-sub').textContent = 'Try switching the Revision Filter to "All Questions" or "Mistakes & Unattempted Only".';
      } else {
        document.getElementById('merge-summary-title').textContent = `Ready: ${entries.length} test${entries.length === 1 ? '' : 's'} → ${totalQs} questions`;
        document.getElementById('merge-summary-sub').textContent = breakdown;
      }
      document.getElementById('merge-summary-badge').textContent = `${totalQs} Qs`;

      const saveBtnEl = document.getElementById('btn-merge-save-library');
      const startBtnEl = document.getElementById('btn-merge-start');
      const dlBtnEl = document.getElementById('btn-merge-download-json');
      [saveBtnEl, startBtnEl, dlBtnEl].forEach(b => { b.disabled = !ready; });

      saveBtnEl.className = ready
        ? 'px-4 py-2 rounded-xl bg-[#003366] hover:bg-[#1e3a8a] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer transition'
        : 'px-4 py-2 rounded-xl bg-slate-200 text-slate-500 text-xs sm:text-sm font-extrabold cursor-not-allowed transition';
      startBtnEl.className = ready
        ? 'px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-green-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer transition'
        : 'px-4 py-2 rounded-xl bg-slate-300 text-slate-500 text-xs sm:text-sm font-extrabold cursor-not-allowed transition';
      dlBtnEl.className = ready
        ? 'px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer transition'
        : 'px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-400 text-xs font-bold cursor-not-allowed transition';
    }

    let pendingCleanup=null;
    function cleanupOriginalLibraryTestsIfChecked(ids) {
      if (!ids?.size) return;
      const store = getSavedStore();
      const deleted = getDeletedTombstones();
      const now = Date.now();
      ids.forEach((id) => {
        delete store[id];
        deleted[id] = now;
      });
      if(writeSavedStore(store)===false)return;
      writeDeletedTombstones(deleted);
    }

    function openMergeModal() {
      mergeUploadedTests = [];
      mergeSelectedSavedIds = new Set();
      mergeTitleManuallyEdited = false;
      mergeDurationManuallyEdited = false;
      mergeRevisionFilterEl.value = 'ALL';
      mergeTitleInput.value = '';
      mergeDurationInput.value = '180';
      mergeSecBLimitEl.value = 'ALL';
      mergeOrderModeEl.value = 'GROUP_SUBJECT';
      mergeShuffleCb.checked = false;
      mergeDeleteOriginalsCb.checked = false;
      renderMergeModalLists();
      mergeModalEl.classList.remove('hidden');
    }

    document.getElementById('btn-open-merge-modal').addEventListener('click', openMergeModal);
    document.getElementById('btn-launcher-merge').addEventListener('click', openMergeModal);
    document.getElementById('btn-close-merge-modal').addEventListener('click', () => mergeModalEl.classList.add('hidden'));
    mergeModalEl.addEventListener('click', (e) => { if (e.target === mergeModalEl) mergeModalEl.classList.add('hidden'); });

    mergeTitleInput.addEventListener('input', () => { mergeTitleManuallyEdited = mergeTitleInput.value.trim().length > 0; });
    mergeDurationInput.addEventListener('input', () => { mergeDurationManuallyEdited = true; });
    [mergeRevisionFilterEl, mergeSecBLimitEl, mergeOrderModeEl, mergeShuffleCb].forEach(el => {
      el.addEventListener('change', () => {
        if (el === mergeRevisionFilterEl) mergeTitleManuallyEdited = false;
        updateMergeSummaryUI();
      });
    });

    document.getElementById('btn-merge-add-files').addEventListener('click', () => mergeFilesInput.click());
    mergeFilesInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      let added = 0;
      for (const file of files) {
        try {
          const text = await file.text();
          const parsed = parseAndValidateTest(text);
          mergeUploadedTests.push({ filename: file.name, test: parsed });
          added++;
        } catch (err) {
          showToast(`Skipped "${file.name}": ${err.message}`, 'error');
        }
      }
      mergeFilesInput.value = '';
      if (added > 0) {
        renderMergeModalLists();
        showToast(`Added ${added} test file${added === 1 ? '' : 's'} to merge list.`, 'success');
      }
    });

    document.getElementById('btn-merge-select-all-saved').addEventListener('click', () => {
      const ids = Object.keys(getSavedStore());
      if (ids.length === 0) return;
      if (mergeSelectedSavedIds.size === ids.length) mergeSelectedSavedIds.clear();
      else ids.forEach(id => mergeSelectedSavedIds.add(id));
      renderMergeModalLists();
    });

    document.getElementById('btn-merge-select-completed').addEventListener('click', () => {
      const store = getSavedStore();
      mergeSelectedSavedIds.clear();
      Object.entries(store).forEach(([id, entry]) => {
        if (entry?.session?.phase === 'result') mergeSelectedSavedIds.add(id);
      });
      renderMergeModalLists();
    });

    document.getElementById('btn-merge-download-json').addEventListener('click', () => {
      const bundle = buildMergedBundle();
      if (!bundle || bundle.empty) return;
      const safeFile = bundle.rawTest.meta.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'merged_revision_test';
      downloadFile(JSON.stringify(bundle.rawTest, null, 2), `${safeFile}.json`, 'application/json');
      showToast('Merged test JSON downloaded!', 'success');
    });

    document.getElementById('btn-merge-save-library').addEventListener('click', () => {
      const bundle = buildMergedBundle();
      if (!bundle || bundle.empty) return;
      try {
        const validated = parseAndValidateTest(bundle.rawTest);
        loadedFullTest = validated;
        activeTest = validated;
        session = ensureSessionV2Fields(bundle.mergedSession, validated);
        lastEvaluation = evaluateExam();
        session.finalScore = lastEvaluation.totalScore;
        if(persistCurrentSession()===false)return;
        if(mergeDeleteOriginalsCb.checked)cleanupOriginalLibraryTestsIfChecked(mergeSelectedSavedIds);
        renderSavedTestsList();
        scheduleAutoCloudSync();
        mergeModalEl.classList.add('hidden');
        showToast(`Saved "${validated.meta.title}" to Library!`, 'success');
        openResultDashboard();
        setAnalyticsTab('mistakes');
      } catch (err) {
        showToast(`Merge failed: ${err.message}`, 'error');
      }
    });

    document.getElementById('btn-merge-start').addEventListener('click', () => {
      const bundle = buildMergedBundle();
      if (!bundle || bundle.empty) return;
      pendingCleanup=mergeDeleteOriginalsCb.checked ? new Set(mergeSelectedSavedIds) : null;
      mergeModalEl.classList.add('hidden');
      handleLoadTest(bundle.rawTest);
      if(!errorBox.classList.contains('hidden'))pendingCleanup=null;
    });

    /*************************************************************************
     * 11C. ALL-TIME CROSS-TEST ANALYTICS (MASTER WEAKNESS MAP)
     *************************************************************************/
    const masterModalEl = document.getElementById('master-analytics-modal');
    const masterSubFilterEl = document.getElementById('master-sub-filter');
    const masterSortSelectEl = document.getElementById('master-sort-select');
    let cachedMasterData = null;
    let selectedMasterTestIds = new Set();
    let allCompletedMasterTests = [];

    function getAllCompletedTestsSorted() {
      const store = getSavedStore();
      return Object.values(store)
        .filter(e => e && e.test && e.session && e.session.phase === 'result')
        .sort((a, b) => (a.session.updatedAt || 0) - (b.session.updatedAt || 0));
    }

    function computeAllTimeMasterAnalytics(selectedIdSet = null) {
      const allCompleted = getAllCompletedTestsSorted();
      const completed = selectedIdSet
        ? allCompleted.filter(e => selectedIdSet.has(e.test.meta.id))
        : allCompleted;

      let totalQsAttempted = 0, totalCorrect = 0, totalWrong = 0, totalTimeSec = 0, totalStarred = 0;
      const bySubject = {};
      const byChapter = {};
      const trendPoints = [];

      completed.forEach((entry) => {
        const test = entry.test;
        const sess = entry.session;
        const msA = test.meta?.markingScheme?.A || { correct: 4, incorrect: -1 };
        const msB = {
          correct: test.meta?.markingScheme?.B?.correct ?? 4,
          incorrect: sess.secBNegative ? (test.meta?.markingScheme?.B?.incorrect || -1) : 0
        };

        let tCorrect = 0, tAtt = 0, tScore = 0;
        const maxMarks = Math.max(1, Number(test.meta?.totalMarks) || (test.questions.length * 4));

        test.questions.forEach((q) => {
          const out = getEntryQuestionOutcome(entry, q);
          const ms = q.section === 'B' ? msB : msA;
          const idealSec = Number(q.idealTimeSec) || defaultIdealTimeForSubject(q.subject);
          if (out.starred) totalStarred++;
          totalTimeSec += out.timeSec;

          if (!bySubject[q.subject]) {
            bySubject[q.subject] = { subject: q.subject, total: 0, attempted: 0, correct: 0, wrong: 0, time: 0, ideal: 0 };
          }
          const subObj = bySubject[q.subject];
          subObj.total++;
          subObj.time += out.timeSec;
          subObj.ideal += idealSec;

          const chKey = `${q.subject}|||${q.topic || 'General'}`;
          if (!byChapter[chKey]) {
            byChapter[chKey] = {
              subject: q.subject, topic: q.topic || 'General',
              total: 0, attempted: 0, correct: 0, wrong: 0,
              marksLost: 0, time: 0, ideal: 0,
              weakQuestions: []
            };
          }
          const ch = byChapter[chKey];
          ch.total++;
          ch.time += out.timeSec;
          ch.ideal += idealSec;

          let qMarks = 0;
          if (out.result === 'CORRECT') {
            qMarks = ms.correct;
            totalQsAttempted++; totalCorrect++;
            tAtt++; tCorrect++;
            subObj.attempted++; subObj.correct++;
            ch.attempted++; ch.correct++;
          } else if (out.result === 'INCORRECT') {
            qMarks = ms.incorrect;
            totalQsAttempted++; totalWrong++;
            tAtt++;
            subObj.attempted++; subObj.wrong++;
            ch.attempted++; ch.wrong++;
          }
          tScore += qMarks;
          ch.marksLost += (ms.correct - qMarks);

          if (out.result !== 'CORRECT' || out.starred) {
            ch.weakQuestions.push({ ...q });
          }
        });

        const scorePct = Math.max(0, Math.min(100, (tScore / maxMarks) * 100));
        const accPct = tAtt > 0 ? (tCorrect / tAtt) * 100 : 0;
        trendPoints.push({
          title: test.meta.title,
          scorePct,
          accPct
        });
      });

      const chapters = Object.values(byChapter).map(ch => {
        const accuracy = ch.attempted > 0 ? (ch.correct / ch.attempted) * 100 : null;
        const avgTime = ch.total > 0 ? ch.time / ch.total : 0;
        const avgIdeal = ch.total > 0 ? ch.ideal / ch.total : 1;
        const speedRatio = avgTime / avgIdeal;
        let diagnosis = { label: 'Moderate', cls: 'bg-blue-100 text-blue-800' };
        if (ch.attempted === 0) diagnosis = { label: 'Untested', cls: 'bg-slate-200 text-slate-700' };
        else if (accuracy < 55 || (ch.wrong >= 2 && accuracy < 68)) diagnosis = { label: 'Weak — Revise', cls: 'bg-red-100 text-red-800' };
        else if (accuracy >= 75 && speedRatio > 1.25) diagnosis = { label: 'Needs Speed', cls: 'bg-amber-100 text-amber-800' };
        else if (accuracy >= 75) diagnosis = { label: 'Strong', cls: 'bg-emerald-100 text-emerald-800' };
        return { ...ch, accuracy, avgTime, avgIdeal, speedRatio, diagnosis };
      });

      const avgScorePct = trendPoints.length > 0
        ? trendPoints.reduce((s, p) => s + p.scorePct, 0) / trendPoints.length
        : 0;
      const overallAcc = totalQsAttempted > 0 ? (totalCorrect / totalQsAttempted) * 100 : 0;

      return {
        completedCount: completed.length,
        totalQsAttempted, totalCorrect, totalWrong,
        overallAcc, avgScorePct, totalTimeSec, totalStarred,
        subjects: Object.values(bySubject),
        chapters,
        trendPoints: trendPoints.slice(-12)
      };
    }

    function launchChapterStudyDrill(subject, topic) {
      if (!cachedMasterData) return;
      const ch = cachedMasterData.chapters.find(c => c.subject === subject && c.topic === topic);
      if (!ch || ch.weakQuestions.length === 0) {
        showToast('No missed or starred questions found for this chapter!', 'info');
        return;
      }
      const deduped = [];
      const seen = new Set();
      ch.weakQuestions.forEach(q => {
        const key = `${q.question.slice(0, 120)}|||${q.answer}`;
        if (!seen.has(key)) {
          seen.add(key);
          deduped.push({ ...q, id: deduped.length + 1 });
        }
      });

      const drillRaw = {
        meta: {
          id: `drill-${subject.toLowerCase().slice(0, 4)}-${Date.now().toString(36)}`,
          title: `Chapter Drill: ${topic} (${deduped.length} Qs)`,
          durationMinutes: Math.max(10, Math.round(deduped.length * 2.5)),
          sectionBAttemptLimit: 9999,
          markingScheme: {
            A: { correct: 4, incorrect: -1, unattempted: 0 },
            B: { correct: 4, incorrect: -1, unattempted: 0 }
          },
          tolerance: 0.02
        },
        questions: deduped
      };

      const parsed = parseAndValidateTest(drillRaw);
      loadedFullTest = parsed;
      activeTest = parsed;
      const qState = {}, timeSpentSec = {}, visitCount = {}, mistakeTags = {}, mistakeNotes = {}, starred = {}, studyChecked = {};
      parsed.questions.forEach(q => {
        qState[q.id] = { status: 'not_visited', response: null };
        timeSpentSec[q.id] = 0; visitCount[q.id] = 0;
        mistakeTags[q.id] = []; mistakeNotes[q.id] = ''; starred[q.id] = false;
      });
      qState[1].status = 'not_answered';
      visitCount[1] = 1;

      session = {
        testId: parsed.meta.id,
        selectedSubjects: [...parsed.subjects],
        customDurationMinutes: parsed.meta.durationMinutes,
        phase: 'exam',
        candidateName: nameInput.value.trim() || 'JEE Candidate',
        currentIndex: 0,
        timeLeft: parsed.meta.durationMinutes * 60,
        timeSpent: 0,
        practiceMode: true,
        studyMode: true,
        secBNegative: true,
        qState, timeSpentSec, visitCount, mistakeTags, mistakeNotes, starred, studyChecked,
        updatedAt: Date.now()
      };
      masterModalEl.classList.add('hidden');
      if (typeof startStudyRunnerDeck === 'function') {
        startStudyRunnerDeck({
          title: `Chapter Drill: ${topic}`,
          subtitle: `${subject} • Missed & Starred (${deduped.length} Qs)`,
          questions: deduped
        });
        showToast(`Opened "${topic}" drill (${deduped.length} Qs) in Study Mode!`, 'success');
      } else {
        persistCurrentSession();
        enterExamView();
      }
    }

    function renderMasterChapterTable() {
      if (!cachedMasterData) return;
      const subF = masterSubFilterEl.value;
      const sortM = masterSortSelectEl.value;
      let list = cachedMasterData.chapters.filter(c => subF === 'ALL' || c.subject === subF);
      if (sortM === 'MARKS_LOST') list.sort((a, b) => b.marksLost - a.marksLost);
      else if (sortM === 'ACCURACY') list.sort((a, b) => (a.accuracy ?? -1) - (b.accuracy ?? -1));
      else if (sortM === 'SLOWEST') list.sort((a, b) => b.speedRatio - a.speedRatio);
      else list.sort((a, b) => b.total - a.total);

      const tbody = document.getElementById('master-chap-tbody');
      if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="py-6 text-center text-slate-400">No chapters match this filter.</td></tr>`;
        return;
      }

      tbody.innerHTML = list.map(c => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-bold text-slate-900">${escapeHtml(c.topic)}</td>
          <td class="px-2.5 py-2 text-slate-600 font-semibold">${escapeHtml(c.subject)}</td>
          <td class="px-2 py-2 text-center">${c.total}</td>
          <td class="px-2 py-2 text-center"><span class="text-emerald-700 font-bold">${c.correct}</span> / <span class="text-red-600 font-bold">${c.wrong}</span></td>
          <td class="px-2.5 py-2 font-semibold">${c.accuracy !== null ? c.accuracy.toFixed(0) + '%' : '—'}</td>
          <td class="px-2.5 py-2 font-bold ${c.marksLost > 0 ? 'text-red-600' : 'text-emerald-700'}">${c.marksLost > 0 ? '-' + c.marksLost : '0'}</td>
          <td class="px-2.5 py-2 font-mono text-[11px]">${formatShortTime(c.avgTime)}/${formatShortTime(c.avgIdeal)}</td>
          <td class="px-2.5 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${c.diagnosis.cls}">${c.diagnosis.label}</span></td>
          <td class="px-3 py-2 text-right">
            ${c.weakQuestions.length > 0
              ? `<button type="button" data-drill-sub="${escapeHtml(c.subject)}" data-drill-topic="${escapeHtml(c.topic)}" class="master-drill-btn px-2.5 py-1 rounded-lg bg-[#003366] hover:bg-[#1e3a8a] text-white text-[11px] font-bold transition">Revise (${c.weakQuestions.length}) &rarr;</button>`
              : `<span class="text-[11px] text-emerald-700 font-bold">Mastered</span>`}
          </td>
        </tr>`).join('');

      tbody.querySelectorAll('.master-drill-btn').forEach(btn => {
        btn.addEventListener('click', () => launchChapterStudyDrill(btn.dataset.drillSub, btn.dataset.drillTopic));
      });
    }

    function renderMasterTestPills() {
      const pillsEl = document.getElementById('master-test-pills');
      const countBadge = document.getElementById('master-selected-count-badge');
      const total = allCompletedMasterTests.length;
      const selCount = allCompletedMasterTests.filter(e => selectedMasterTestIds.has(e.test.meta.id)).length;
      if (countBadge) countBadge.textContent = `${selCount} / ${total} selected`;
      if (!pillsEl) return;

      pillsEl.innerHTML = allCompletedMasterTests.slice().reverse().map(entry => {
        const id = entry.test.meta.id;
        const checked = selectedMasterTestIds.has(id);
        const title = entry.test.meta.title || id;
        return `
          <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold cursor-pointer transition ${
            checked ? 'bg-[#003366] text-white border-[#003366]' : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
          }">
            <input type="checkbox" class="master-test-cb accent-amber-400" value="${escapeHtml(id)}" ${checked ? 'checked' : ''} />
            <span class="truncate max-w-[200px]">${escapeHtml(title)}</span>
          </label>`;
      }).join('');

      pillsEl.querySelectorAll('.master-test-cb').forEach(cb => {
        cb.addEventListener('change', () => {
          if (cb.checked) selectedMasterTestIds.add(cb.value);
          else selectedMasterTestIds.delete(cb.value);
          renderMasterTestPills();
          renderMasterAnalyticsDashboard();
        });
      });
    }

    function openMasterAnalyticsModal() {
      allCompletedMasterTests = getAllCompletedTestsSorted();
      const emptyEl = document.getElementById('master-empty-state');
      const wrapEl = document.getElementById('master-content-wrap');

      if (allCompletedMasterTests.length === 0) {
        emptyEl.classList.remove('hidden');
        wrapEl.classList.add('hidden');
        masterModalEl.classList.remove('hidden');
        return;
      }

      emptyEl.classList.add('hidden');
      wrapEl.classList.remove('hidden');
      selectedMasterTestIds = new Set(allCompletedMasterTests.map(e => e.test.meta.id));
      renderMasterTestPills();
      renderMasterAnalyticsDashboard();
      masterModalEl.classList.remove('hidden');
    }

    function renderMasterAnalyticsDashboard() {
      cachedMasterData = computeAllTimeMasterAnalytics(selectedMasterTestIds);
      const noneMsg = document.getElementById('master-none-selected-msg');
      const metricsWrap = document.getElementById('master-metrics-wrap');
      if (cachedMasterData.completedCount === 0) {
        if (noneMsg) noneMsg.classList.remove('hidden');
        if (metricsWrap) metricsWrap.classList.add('hidden');
        return;
      }
      if (noneMsg) noneMsg.classList.add('hidden');
      if (metricsWrap) metricsWrap.classList.remove('hidden');

      const d = cachedMasterData;
      document.getElementById('master-kpi-grid').innerHTML = `
        <div class="bg-[#003366] text-white rounded-2xl p-3.5 shadow-xs">
          <div class="text-[10px] uppercase font-bold text-blue-200">Completed Tests</div>
          <div class="text-2xl font-extrabold mt-1">${d.completedCount}</div>
          <div class="text-[11px] text-blue-200">${d.chapters.length} Chapters Covered</div>
        </div>
        <div class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs">
          <div class="text-[10px] uppercase font-bold text-slate-500">All-Time Accuracy</div>
          <div class="text-2xl font-extrabold text-emerald-700 mt-1">${d.overallAcc.toFixed(1)}%</div>
          <div class="text-[11px] text-slate-500">${d.totalCorrect}C / ${d.totalWrong}W</div>
        </div>
        <div class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs">
          <div class="text-[10px] uppercase font-bold text-slate-500">Avg Score %</div>
          <div class="text-2xl font-extrabold text-[#003366] mt-1">${d.avgScorePct.toFixed(1)}%</div>
          <div class="text-[11px] text-slate-500">${d.totalQsAttempted} Qs Attempted</div>
        </div>
        <div class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs">
          <div class="text-[10px] uppercase font-bold text-slate-500">Total Practice Time</div>
          <div class="text-2xl font-extrabold text-slate-800 mt-1">${formatTime(d.totalTimeSec)}</div>
          <div class="text-[11px] text-slate-500">Across all tests</div>
        </div>
        <div class="bg-amber-50 rounded-2xl p-3.5 border border-amber-200 shadow-xs">
          <div class="text-[10px] uppercase font-bold text-amber-800">&#9733; Starred Qs</div>
          <div class="text-2xl font-extrabold text-amber-900 mt-1">${d.totalStarred}</div>
          <div class="text-[11px] text-amber-700">Saved for revision</div>
        </div>`;

      // SVG Trend Chart
      const pts = d.trendPoints;
      const W = 500, H = 175, padL = 36, padR = 18, padT = 16, padB = 28;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const stepX = pts.length > 1 ? plotW / (pts.length - 1) : 0;
      const getX = (i) => pts.length === 1 ? padL + plotW / 2 : padL + i * stepX;
      const getY = (val) => padT + plotH - (Math.max(0, Math.min(100, val)) / 100) * plotH;

      const gridLines = [0, 25, 50, 75, 100].map(v => {
        const y = getY(v);
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="ch-grid" stroke-width="1"/>
                <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" class="ch-muted">${v}%</text>`;
      }).join('');

      const scorePoly = pts.map((p, i) => `${getX(i)},${getY(p.scorePct)}`).join(' ');
      const accPoly = pts.map((p, i) => `${getX(i)},${getY(p.accPct)}`).join(' ');
      const dotsAndLabels = pts.map((p, i) => {
        const x = getX(i);
        return `
          <circle cx="${x}" cy="${getY(p.scorePct)}" r="4.2" class="ch-score"><title>${escapeHtml(p.title)}: Score ${p.scorePct.toFixed(1)}%</title></circle>
          <circle cx="${x}" cy="${getY(p.accPct)}" r="3.8" class="ch-ideal"><title>${escapeHtml(p.title)}: Acc ${p.accPct.toFixed(1)}%</title></circle>
          <text x="${x}" y="${H - 6}" text-anchor="middle" font-size="11" font-weight="600" class="ch-muted">T${i + 1}</text>`;
      }).join('');

      document.getElementById('master-trend-svg').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto">
          ${gridLines}
          ${pts.length > 1 ? `<polyline fill="none" class="ch-score-line" stroke-width="2.5" points="${scorePoly}"/>` : ''}
          ${pts.length > 1 ? `<polyline fill="none" class="ch-ideal-line" stroke-width="2.2" stroke-dasharray="4,3" points="${accPoly}"/>` : ''}
          ${dotsAndLabels}
        </svg>`;

      // Subject Aggregate Table
      document.getElementById('master-sub-tbody').innerHTML = d.subjects.map(s => {
        const acc = s.attempted > 0 ? `${((s.correct / s.attempted) * 100).toFixed(0)}%` : '—';
        const avgY = s.total > 0 ? s.time / s.total : 0;
        const avgI = s.total > 0 ? s.ideal / s.total : 0;
        return `
          <tr>
            <td class="px-2.5 py-2 font-bold text-slate-900">${escapeHtml(s.subject)}</td>
            <td class="px-2 py-2 text-center"><span class="text-emerald-700 font-bold">${s.correct}</span>/<span class="text-red-600 font-bold">${s.wrong}</span>/${s.total}</td>
            <td class="px-2 py-2 font-bold text-[#003366]">${acc}</td>
            <td class="px-2 py-2 text-right font-mono text-[11px]">${formatShortTime(avgY)}/${formatShortTime(avgI)}</td>
          </tr>`;
      }).join('');

      masterSubFilterEl.innerHTML = `<option value="ALL">All Subjects</option>` +
        d.subjects.map(s => `<option value="${escapeHtml(s.subject)}">${escapeHtml(s.subject)}</option>`).join('');
      masterSortSelectEl.value = 'MARKS_LOST';
      renderMasterChapterTable();
      masterModalEl.classList.remove('hidden');
    }

    document.getElementById('btn-open-master-analytics').addEventListener('click', openMasterAnalyticsModal);
    document.getElementById('btn-close-master-analytics').addEventListener('click', () => masterModalEl.classList.add('hidden'));
    masterModalEl.addEventListener('click', (e) => { if (e.target === masterModalEl) masterModalEl.classList.add('hidden'); });
    masterSubFilterEl.addEventListener('change', renderMasterChapterTable);
    masterSortSelectEl.addEventListener('change', renderMasterChapterTable);

    /*************************************************************************
     * 11D. AUTO FORMULA & REAGENT FLASHCARDS ENGINE
     *************************************************************************/
    const fcModalEl = document.getElementById('flashcards-modal');
    const fcSourceEl = document.getElementById('fc-source-filter');
    const fcSubjectEl = document.getElementById('fc-subject-filter');
    let fcDeck = [];
    let fcIndex = 0;
    let fcFlipped = false;
    let fcGotItCount = 0;

    function buildFlashcardPool() {
      const store = getSavedStore();
      const entries = Object.values(store).sort((a, b) => (b.session?.updatedAt || 0) - (a.session?.updatedAt || 0));
      const pool = [];


      const seen = new Set();
      entries.forEach(entry => {
        const t = entry.test;
        t.questions.forEach(q => {
          const dedupKey = `${q.subject}|||${q.question.slice(0, 100)}|||${q.answer}`;
          if (seen.has(dedupKey)) return;
          seen.add(dedupKey);
          const out = getEntryQuestionOutcome(entry, q);
          pool.push({
            q,
            testId: t.meta.id,
            sourceTitle: t.meta.title,
            result: out.result,
            starred: out.starred,
            note: out.note,
            tags: out.tags
          });
        });
      });
      return pool;
    }

    function rebuildFlashcardDeck() {
      const pool = buildFlashcardPool();
      const srcMode = fcSourceEl.value;
      const subMode = fcSubjectEl.value;

      // Refresh subject dropdown dynamically
      const subs = [...new Set(pool.map(c => c.q.subject))];
      const prevSub = subMode;
      fcSubjectEl.innerHTML = `<option value="ALL">All Subjects</option>` +
        subs.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
      if (subs.includes(prevSub)) fcSubjectEl.value = prevSub;

      fcDeck = pool.filter(card => {
        if (fcSubjectEl.value !== 'ALL' && card.q.subject !== fcSubjectEl.value) return false;
        if (srcMode === 'STARRED') return card.starred;
        if (srcMode === 'MISTAKES_STARRED') return card.result !== 'CORRECT' || card.starred || card.tags.length > 0 || card.note.trim().length > 0;
        if (srcMode === 'ORGANIC_REAGENTS') {
          const q = card.q;
          return q.subject.toLowerCase().includes('chem') && (
            Boolean(q.reactionScheme) || Boolean(q.smiles) ||
            (Array.isArray(q.molecules) && q.molecules.length > 0) ||
            String(q.question + ' ' + q.keyFormula).includes('\\ce{')
          );
        }
        if (srcMode === 'CURRENT_TEST') return activeTest && card.testId === activeTest.meta.id;
        return true;
      });

      fcIndex = 0;
      fcFlipped = false;
      fcGotItCount = 0;
      renderCurrentFlashcard();
    }

    function renderCurrentFlashcard() {
      const emptyBox = document.getElementById('fc-empty-box');
      const cardShell = document.getElementById('fc-card-shell');
      const progBadge = document.getElementById('fc-progress-badge');
      const gotBadge = document.getElementById('fc-mastered-badge');

      gotBadge.textContent = `${fcGotItCount} Got It`;

      if (fcDeck.length === 0) {
        progBadge.textContent = '0 / 0';
        emptyBox.classList.remove('hidden');
        cardShell.classList.add('hidden');
        return;
      }

      emptyBox.classList.add('hidden');
      cardShell.classList.remove('hidden');
      fcIndex = Math.max(0, Math.min(fcDeck.length - 1, fcIndex));
      const card = fcDeck[fcIndex];
      const q = card.q;

      progBadge.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
      document.getElementById('fc-card-sub').textContent = q.subject;
      document.getElementById('fc-card-topic').textContent = q.topic || 'General';
      const diffEl = document.getElementById('fc-card-diff');
      diffEl.textContent = q.difficulty;
      diffEl.className = q.difficulty === 'Easy'
        ? 'px-2 py-0.5 rounded border border-emerald-200 bg-emerald-50 text-emerald-700 font-bold text-[11px]'
        : q.difficulty === 'Hard'
          ? 'px-2 py-0.5 rounded border border-red-200 bg-red-50 text-red-700 font-bold text-[11px]'
          : 'px-2 py-0.5 rounded border border-amber-200 bg-amber-50 text-amber-700 font-bold text-[11px]';
      document.getElementById('fc-card-source').textContent = card.sourceTitle;

      const starBtn = document.getElementById('btn-fc-star');
      starBtn.innerHTML = card.starred ? '&#9733; Starred' : '&#9734; Star';
      starBtn.className = card.starred
        ? 'px-2 py-0.5 rounded-lg border border-amber-400 bg-amber-100 text-amber-900 text-xs font-extrabold transition'
        : 'px-2 py-0.5 rounded-lg border border-slate-300 bg-white hover:bg-amber-50 text-slate-600 text-xs font-bold transition';

      // Front Face
      document.getElementById('fc-front-q').innerHTML = preprocessInlineSmiles(q.question);
      const visEl = document.getElementById('fc-front-visual');
      if (hasQuestionVisuals(q)) {
        visEl.innerHTML = buildQuestionVisualsHtml(q, false);
        visEl.classList.remove('hidden');
      } else {
        visEl.innerHTML = '';
        visEl.classList.add('hidden');
      }

      const tagHintEl = document.getElementById('fc-front-note-hint');
      if (card.tags.length > 0) {
        tagHintEl.textContent = `Past Error Tags: ${card.tags.join(', ')}`;
        tagHintEl.classList.remove('hidden');
      } else {
        tagHintEl.classList.add('hidden');
      }

      // Back Face
      const formulaEl = document.getElementById('fc-back-formula');
      if (q.keyFormula) {
        formulaEl.innerHTML = `<strong>&#9889; Key Formula / Shortcut:</strong> ${preprocessInlineSmiles(q.keyFormula)}`;
        formulaEl.classList.remove('hidden');
      } else {
        formulaEl.classList.add('hidden');
      }

      const ansEl = document.getElementById('fc-back-answer');
      if (q.type === 'mcq' && q.options[q.answer - 1] !== undefined) {
        ansEl.innerHTML = `<div class="font-extrabold text-emerald-900 mb-1">Correct Answer: (${q.answer})</div><div class="flex items-start gap-2">${buildOptionContentHtml(q.options[q.answer - 1], q.answer, false)}</div>`;
      } else {
        ansEl.innerHTML = `<strong>Correct Answer:</strong> <span class="font-mono font-extrabold">${escapeHtml(q.answer)}</span>`;
      }

      const noteEl = document.getElementById('fc-back-note');
      if (card.note.trim()) {
        noteEl.innerHTML = `<strong>My Mistake Note:</strong> ${escapeHtml(card.note)}`;
        noteEl.classList.remove('hidden');
      } else {
        noteEl.classList.add('hidden');
      }

      document.getElementById('fc-back-solution').innerHTML = `
        <div><strong>Solution:</strong> ${preprocessInlineSmiles(q.solution)}</div>
        ${q.solutionReactionScheme ? `<div class="pt-1">${buildReactionSchemeHtml(q.solutionReactionScheme, false)}</div>` : ''}
        ${q.solutionSvg ? `<div class="pt-1 flex justify-center">${q.solutionSvg}</div>` : ''}`;

      document.getElementById('fc-back-face').classList.toggle('hidden', !fcFlipped);
      document.getElementById('btn-fc-flip').textContent = fcFlipped ? 'Hide Answer' : 'Flip / Show Formula';
      renderMath(cardShell);
    }

    function openFlashcardsModal(defaultSource = 'MISTAKES_STARRED') {
      fcSourceEl.value = defaultSource;
      fcSubjectEl.value = 'ALL';
      rebuildFlashcardDeck();
      if (fcDeck.length === 0 && defaultSource !== 'ALL_LIBRARY') {
        fcSourceEl.value = 'ALL_LIBRARY';
        rebuildFlashcardDeck();
      }
      fcModalEl.classList.remove('hidden');
    }

    document.getElementById('btn-res-flashcards').addEventListener('click', () => {
      if (typeof openStudyHub === 'function') openStudyHub('flashcards', 'CURRENT_TEST');
      else openFlashcardsModal('CURRENT_TEST');
    });
    document.getElementById('btn-close-flashcards').addEventListener('click', () => fcModalEl.classList.add('hidden'));
    fcModalEl.addEventListener('click', (e) => { if (e.target === fcModalEl) fcModalEl.classList.add('hidden'); });
    fcSourceEl.addEventListener('change', rebuildFlashcardDeck);
    fcSubjectEl.addEventListener('change', rebuildFlashcardDeck);

    document.getElementById('btn-fc-flip').addEventListener('click', () => {
      if (fcDeck.length === 0) return;
      fcFlipped = !fcFlipped;
      renderCurrentFlashcard();
    });
    document.getElementById('btn-fc-prev').addEventListener('click', () => {
      if (fcDeck.length === 0) return;
      fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
      fcFlipped = false;
      renderCurrentFlashcard();
    });
    document.getElementById('btn-fc-next').addEventListener('click', () => {
      if (fcDeck.length === 0) return;
      fcIndex = (fcIndex + 1) % fcDeck.length;
      fcFlipped = false;
      renderCurrentFlashcard();
    });
    document.getElementById('btn-fc-gotit').addEventListener('click', () => {
      if (fcDeck.length === 0) return;
      fcGotItCount++;
      fcDeck.splice(fcIndex, 1);
      if (fcIndex >= fcDeck.length) fcIndex = 0;
      fcFlipped = false;
      renderCurrentFlashcard();
    });
    document.getElementById('btn-fc-shuffle').addEventListener('click', () => {
      if (fcDeck.length < 2) return;
      shuffleInPlace(fcDeck);
      fcIndex = 0;
      fcFlipped = false;
      renderCurrentFlashcard();
      showToast('Flashcard deck shuffled!', 'info');
    });
    document.getElementById('btn-fc-star').addEventListener('click', () => {
      if (fcDeck.length === 0) return;
      const card = fcDeck[fcIndex];
      card.starred = !card.starred;
      if (card.testId) {
        const store = getSavedStore();
        if (store[card.testId]?.session) {
          if (!store[card.testId].session.starred) store[card.testId].session.starred = {};
          store[card.testId].session.starred[card.q.id] = card.starred;
          store[card.testId].session.updatedAt = Date.now();
          writeSavedStore(store);
          if (session && activeTest && activeTest.meta.id === card.testId) {
            if (!session.starred) session.starred = {};
            session.starred[card.q.id] = card.starred;
          }
          scheduleAutoCloudSync();
        }
      }
      renderCurrentFlashcard();
    });

    // Keyboard shortcuts while Flashcards modal is open
    window.addEventListener('keydown', (e) => {
      if (fcModalEl.classList.contains('hidden')) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        renderCurrentFlashcard();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (fcDeck.length > 0) { fcIndex = (fcIndex + 1) % fcDeck.length; fcFlipped = false; renderCurrentFlashcard(); }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (fcDeck.length > 0) { fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length; fcFlipped = false; renderCurrentFlashcard(); }
      }
    });

    /*************************************************************************
     * 12A. GITHUB GIST CLOUD SYNC & FULL LIBRARY BACKUP / RESTORE
     *************************************************************************/
    const CLOUD_CFG_KEY = 'nta_cbt_cloud_sync_cfg_v1';
    const GIST_FILENAME = 'nta_cbt_library_sync.json';
    const GIST_DESCRIPTION = 'NTA JEE (Main) CBT Engine — Private Saved Tests Library Sync';

    let cloudSyncInFlight = false;
    let cloudAutoSyncDebounce = null;

    const cloudModalEl = document.getElementById('cloud-sync-modal');
    const cloudTokenInput = document.getElementById('cloud-gh-token');
    const cloudGistIdInput = document.getElementById('cloud-gist-id');
    const cloudAutoSyncCb = document.getElementById('cloud-auto-sync');
    const libImportInput = document.getElementById('library-import-input');

    function getCloudConfig() {
      try {
        const raw = localStorage.getItem(CLOUD_CFG_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
          token: String(parsed.token || '').trim(),
          gistId: String(parsed.gistId || '').trim(),
          autoSync: parsed.autoSync !== false,
          lastSyncedAt: parsed.lastSyncedAt || null
        };
      } catch (e) {
        return { token: '', gistId: '', autoSync: true, lastSyncedAt: null };
      }
    }

    function saveCloudConfig(cfg) {
      try { localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cfg)); } catch (e) {}
    }

    function updateCloudSyncUI(statusText = '', isError = false) {
      const cfg = getCloudConfig();
      const connected = Boolean(cfg.token);
      const libStatus = document.getElementById('lib-cloud-status');
      const headerLabel = document.getElementById('btn-cloud-sync-label');
      const stateTitle = document.getElementById('cloud-sync-state-title');
      const stateSub = document.getElementById('cloud-sync-state-sub');
      const badge = document.getElementById('cloud-sync-badge');

      if (cloudSyncInFlight) {
        libStatus.textContent = 'Syncing...';
        libStatus.className = 'text-[10px] font-bold text-blue-700 truncate max-w-[165px]';
        headerLabel.textContent = 'Syncing...';
        stateTitle.textContent = 'Syncing with GitHub Gist...';
        stateSub.textContent = 'Merging local & cloud Saved Tests Library.';
        badge.textContent = 'Syncing';
        badge.className = 'shrink-0 px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold uppercase';
        return;
      }

      if (isError && statusText) {
        libStatus.textContent = 'Sync Error';
        libStatus.className = 'text-[10px] font-bold text-red-600 truncate max-w-[165px]';
        headerLabel.textContent = 'Cloud Sync';
        stateTitle.textContent = 'Sync Error';
        stateSub.textContent = statusText;
        badge.textContent = 'Error';
        badge.className = 'shrink-0 px-2.5 py-1 rounded-full bg-red-100 text-red-800 text-[10px] font-extrabold uppercase';
        return;
      }

      if (connected) {
        const lastStr = cfg.lastSyncedAt ? new Date(cfg.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Ready';
        libStatus.textContent = cfg.lastSyncedAt ? `Synced ${lastStr}` : 'Cloud Connected';
        libStatus.className = 'text-[10px] font-bold text-emerald-700 truncate max-w-[165px]';
        headerLabel.textContent = 'Cloud Sync ✓';
        stateTitle.textContent = 'Connected to Private GitHub Gist';
        stateSub.textContent = statusText || (cfg.gistId ? `Gist ID: ${cfg.gistId} • Last sync: ${lastStr}` : 'Ready — click Sync Now to auto-create/find your Gist.');
        badge.textContent = 'Synced';
        badge.className = 'shrink-0 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase';
      } else {
        libStatus.textContent = 'Local only';
        libStatus.className = 'text-[10px] font-semibold text-slate-500 truncate max-w-[165px]';
        headerLabel.textContent = 'Cloud Sync';
        stateTitle.textContent = 'Not Connected';
        stateSub.textContent = 'Add your GitHub token below to sync privately across devices.';
        badge.textContent = 'Local';
        badge.className = 'shrink-0 px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 text-[10px] font-extrabold uppercase';
      }
    }

    function smartMergeSavedStores(localStore, remoteStore, localDeleted = {}, remoteDeleted = {}) {
      const mergedDeleted = {};
      const delKeys = new Set([...Object.keys(localDeleted || {}), ...Object.keys(remoteDeleted || {})]);
      delKeys.forEach((id) => {
        const ts = Math.max(Number(localDeleted?.[id] || 0), Number(remoteDeleted?.[id] || 0));
        if (ts > 0) mergedDeleted[id] = ts;
      });

      const mergedStore = {};
      const keys = new Set([...Object.keys(localStore || {}), ...Object.keys(remoteStore || {})]);
      keys.forEach((id) => {
        const loc = localStore?.[id];
        const rem = remoteStore?.[id];
        let winner = null;
        if (loc && !rem) {
          winner = loc;
        } else if (!loc && rem) {
          winner = rem;
        } else if (loc && rem) {
          const locTs = Number(loc.session?.updatedAt || 0);
          const remTs = Number(rem.session?.updatedAt || 0);
          winner = remTs > locTs ? rem : loc;
        }
        if (!winner) return;

        const winnerTs = Number(winner.session?.updatedAt || 0);
        const delTs = Number(mergedDeleted[id] || 0);
        if (delTs > 0 && delTs >= winnerTs) {
          // Deleted more recently than last update -> keep deleted
          return;
        }
        mergedStore[id] = winner;
        if (delTs > 0 && winnerTs > delTs) {
          // Re-created or updated after deletion -> clear stale tombstone
          delete mergedDeleted[id];
        }
      });

      return { store: mergedStore, deletedTests: mergedDeleted };
    }

    function exportLibraryBackupFile() {
      const store = getSavedStore();
      const count = Object.keys(store).length;
      const payload = {
        format: 'nta-cbt-library-backup-v1',
        exportedAt: new Date().toISOString(),
        testCount: count,
        studyPacks:getStudyPacks(),studyMeta:getStudyMeta(),
        store
      };
      const dateStamp = localDay();
      downloadFile(JSON.stringify(payload, null, 2), `nta_cbt_library_backup_${dateStamp}.json`, 'application/json');
      showToast(`Exported ${count} saved test${count === 1 ? '' : 's'} to backup JSON!`, 'success');
    }

    function importLibraryBackupFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          const incomingStore = (parsed && parsed.format === 'nta-cbt-library-backup-v1' && parsed.store)
            ? parsed.store
            : (parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null);
          if (!incomingStore) throw new Error('Unrecognized backup JSON structure.');

          const validEntries = {};
          Object.entries(incomingStore).forEach(([k, v]) => {
            if (v && v.test && Array.isArray(v.test.questions) && v.session) {
              if(k in Object.prototype || k!==v.test.meta?.id || !v.session.qState)throw Error('Invalid test entry.');
              parseAndValidateTest(v.test);
              validEntries[k] = v;
            }
          });
          const importedCount = Object.keys(validEntries).length;
          const packs=parsed.format==='nta-cbt-library-backup-v1'?parsed.studyPacks||{}:{};
          for(const [id,pack] of Object.entries(packs)){
            if(!pack?.test || pack.id!==id || id in Object.prototype)throw Error('Invalid study pack');
            parseAndValidateTest(pack.test);
          }
          if (importedCount === 0 && !Object.keys(packs).length && !parsed.studyMeta) throw new Error('No valid saved tests found in this backup file.');

          const incomingDeleted = (parsed && parsed.deletedTests && typeof parsed.deletedTests === 'object') ? parsed.deletedTests : {};
          const mergedRes = smartMergeSavedStores(getSavedStore(), validEntries, getDeletedTombstones(), incomingDeleted);
          if(writeSavedStore(mergedRes.store)===false)return;
          if(Object.keys(packs).length){
            const merged=smartMergeStudyPacks(getStudyPacks(),packs,getStudyDeletedTombstones(),{});
            writeStudyPacks(merged.packs);
            writeStudyDeletedTombstones(merged.deleted);
          }
          if(parsed.studyMeta)writeStudyMeta(smartMergeStudyMeta(getStudyMeta(),parsed.studyMeta));
          writeDeletedTombstones(mergedRes.deletedTests);
          renderSavedTestsList();
          showToast(`Processed ${importedCount} tests and ${Object.keys(packs).length} study packs.`, 'success');
          scheduleAutoCloudSync();
        } catch (err) {
          showToast(`Import failed: ${err.message}`, 'error');
        }
      };
      reader.readAsText(file);
    }

    async function githubGistFetch(url, token, options = {}) {
      const res = await fetch(url, {
        ...options,
        headers: {
          'Accept': 'application/vnd.github+json',
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          ...(options.headers || {})
        }
      });
      if (!res.ok) {
        let msg = `GitHub API HTTP ${res.status}`;
        try {
          const errBody = await res.json();
          if (errBody?.message) msg = errBody.message;
        } catch (e) {}
        if (res.status === 401) msg = 'Invalid GitHub token (401 Unauthorized).';
        if (res.status === 403) msg = 'Token missing "gist" scope or rate-limited (403).';
        throw new Error(msg);
      }
      return res.json();
    }

    async function resolveSyncGistId(cfg) {
      if (cfg.gistId) return cfg.gistId;
      // Auto-discover existing sync Gist by filename
      const gists = await githubGistFetch('https://api.github.com/gists?per_page=50', cfg.token, { method: 'GET' });
      const found = Array.isArray(gists)
        ? gists.find(g => g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME))
        : null;
      if (found && found.id) {
        cfg.gistId = found.id;
        saveCloudConfig(cfg);
        cloudGistIdInput.value = found.id;
        return found.id;
      }
      return '';
    }

    async function fetchRemoteGistPayload(cfg, gistId) {
      const gist = await githubGistFetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, cfg.token, { method: 'GET' });
      const fileObj = gist.files?.[GIST_FILENAME];
      if (!fileObj) return { store: {}, deletedTests: {} };
      let rawText = fileObj.content || '';
      if (fileObj.truncated && fileObj.raw_url) {
        const rawRes = await fetch(fileObj.raw_url);
        if (rawRes.ok) rawText = await rawRes.text();
      }
      if (!rawText.trim()) return { store: {}, deletedTests: {} };
      const parsed = JSON.parse(rawText);
      return {
        store: (parsed && parsed.store && typeof parsed.store === 'object') ? parsed.store : {},
        deletedTests: (parsed && parsed.deletedTests && typeof parsed.deletedTests === 'object') ? parsed.deletedTests : {},
        studyPacks: (parsed && parsed.studyPacks && typeof parsed.studyPacks === 'object') ? parsed.studyPacks : {},
        deletedStudyPacks: (parsed && parsed.deletedStudyPacks && typeof parsed.deletedStudyPacks === 'object') ? parsed.deletedStudyPacks : {},
        studyMeta: (parsed && parsed.studyMeta && typeof parsed.studyMeta === 'object') ? parsed.studyMeta : null
      };
    }

    async function pushStoreToGist(cfg, store, deletedTests = {}, studyPacks = {}, deletedStudyPacks = {}, studyMeta = null) {
      const payloadStr = JSON.stringify({
        format: 'nta-cbt-library-backup-v2',
        updatedAt: new Date().toISOString(),
        store,
        deletedTests,
        studyPacks,
        deletedStudyPacks,
        studyMeta: studyMeta || (typeof getStudyMeta === 'function' ? getStudyMeta() : { stars: {}, notes: {}, leitner: {}, updatedAt: 0 })
      }, null, 2);

      const body = JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: { content: payloadStr }
        }
      });

      if (cfg.gistId) {
        const updated = await githubGistFetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, cfg.token, {
          method: 'PATCH',
          body
        });
        return updated.id || cfg.gistId;
      } else {
        const created = await githubGistFetch('https://api.github.com/gists', cfg.token, {
          method: 'POST',
          body
        });
        cfg.gistId = created.id;
        saveCloudConfig(cfg);
        cloudGistIdInput.value = created.id;
        return created.id;
      }
    }

    async function syncWithCloud({ mode = 'merge', silent = false } = {}) {
      if (cloudSyncInFlight) return;
      const cfg = getCloudConfig();
      if (!cfg.token) {
        if (!silent) {
          openCloudSyncModal();
          showToast('Add your GitHub token first to enable Cloud Sync.', 'info');
        }
        return;
      }
      if (!navigator.onLine) {
        if (!silent) showToast('You are offline. Connect to the internet to sync.', 'error');
        return;
      }

      cloudSyncInFlight = true;
      updateCloudSyncUI();
      try {
        const gistId = await resolveSyncGistId(cfg);
        let finalStore = getSavedStore();
        let finalDeleted = getDeletedTombstones();
        let finalStudyPacks = typeof getStudyPacks === 'function' ? getStudyPacks() : {};
        let finalStudyDeleted = typeof getStudyDeletedTombstones === 'function' ? getStudyDeletedTombstones() : {};
        let finalStudyMeta = typeof getStudyMeta === 'function' ? getStudyMeta() : { stars: {}, notes: {}, leitner: {}, updatedAt: 0 };

        if (mode === 'pull') {
          if (!gistId) {
            throw new Error('No cloud sync Gist found yet. Push from your first device first.');
          }
          const remote = await fetchRemoteGistPayload(cfg, gistId);
          const merged = smartMergeSavedStores(finalStore, remote.store, finalDeleted, remote.deletedTests);
          finalStore = merged.store;
          finalDeleted = merged.deletedTests;
          if(writeSavedStore(finalStore)===false)throw Error('Insufficient local storage.');
          writeDeletedTombstones(finalDeleted);
          if (typeof smartMergeStudyPacks === 'function') {
            const mStudy = smartMergeStudyPacks(getStudyPacks(), remote.studyPacks, getStudyDeletedTombstones(), remote.deletedStudyPacks);
            finalStudyPacks = mStudy.packs;
            finalStudyDeleted = mStudy.deleted;
            writeStudyPacks(finalStudyPacks);
            writeStudyDeletedTombstones(finalStudyDeleted);
          }
          if (typeof smartMergeStudyMeta === 'function' && remote.studyMeta) {
            finalStudyMeta = smartMergeStudyMeta(getStudyMeta(), remote.studyMeta);
            writeStudyMeta(finalStudyMeta);
          }
          renderSavedTestsList();
          if (typeof renderStudyHub === 'function') renderStudyHub();
        } else if (mode === 'push') {
          await pushStoreToGist(cfg, finalStore, finalDeleted, finalStudyPacks, finalStudyDeleted, finalStudyMeta);
        } else {
          if (gistId) {
            const remote = await fetchRemoteGistPayload(cfg, gistId);
            const merged = smartMergeSavedStores(finalStore, remote.store, finalDeleted, remote.deletedTests);
            finalStore = merged.store;
            finalDeleted = merged.deletedTests;
            if(writeSavedStore(finalStore)===false)throw Error('Insufficient local storage.');
            writeDeletedTombstones(finalDeleted);
            if (typeof smartMergeStudyPacks === 'function') {
              const mStudy = smartMergeStudyPacks(getStudyPacks(), remote.studyPacks, getStudyDeletedTombstones(), remote.deletedStudyPacks);
              finalStudyPacks = mStudy.packs;
              finalStudyDeleted = mStudy.deleted;
              writeStudyPacks(finalStudyPacks);
              writeStudyDeletedTombstones(finalStudyDeleted);
            }
            if (typeof smartMergeStudyMeta === 'function' && remote.studyMeta) {
              finalStudyMeta = smartMergeStudyMeta(getStudyMeta(), remote.studyMeta);
              writeStudyMeta(finalStudyMeta);
            }
            renderSavedTestsList();
            if (typeof renderStudyHub === 'function') renderStudyHub();
          }
          await pushStoreToGist(cfg, finalStore, finalDeleted, finalStudyPacks, finalStudyDeleted, finalStudyMeta);
        }

        cfg.lastSyncedAt = Date.now();
        saveCloudConfig(cfg);
        cloudSyncInFlight = false;
        const count = Object.keys(finalStore).length;
        const studyCount = Object.keys(finalStudyPacks).length;
        updateCloudSyncUI(`Synced ${count} mock & ${studyCount} study pack${studyCount === 1 ? '' : 's'} just now.`, false);
        const studySyncLbl = document.getElementById('study-cloud-sync-label');
        if (studySyncLbl) studySyncLbl.textContent = 'Synced ✓';
        if (!silent) showToast(`Cloud Sync complete (${count} mocks, ${studyCount} study packs)!`, 'success');
      } catch (err) {
        cloudSyncInFlight = false;
        updateCloudSyncUI(err.message || 'Cloud sync failed.', true);
        if (!silent) showToast(`Cloud Sync failed: ${err.message}`, 'error');
      }
    }

    function scheduleAutoCloudSync() {
      const cfg = getCloudConfig();
      if (!cfg.token || !cfg.autoSync || !navigator.onLine) return;
      if (cloudAutoSyncDebounce) clearTimeout(cloudAutoSyncDebounce);
      cloudAutoSyncDebounce = setTimeout(() => {
        syncWithCloud({ mode: 'merge', silent: true });
      }, 1500);
    }

    function openCloudSyncModal() {
      const cfg = getCloudConfig();
      cloudTokenInput.value = cfg.token;
      cloudGistIdInput.value = cfg.gistId;
      cloudAutoSyncCb.checked = cfg.autoSync;
      updateCloudSyncUI();
      cloudModalEl.classList.remove('hidden');
    }

    function readFormIntoCloudConfig() {
      const prev = getCloudConfig();
      const next = {
        token: cloudTokenInput.value.trim(),
        gistId: cloudGistIdInput.value.trim(),
        autoSync: cloudAutoSyncCb.checked,
        lastSyncedAt: prev.lastSyncedAt
      };
      saveCloudConfig(next);
      return next;
    }

    // Wire Cloud Sync & Backup UI Controls
    document.getElementById('btn-open-cloud-sync').addEventListener('click', openCloudSyncModal);
    document.getElementById('btn-close-cloud-modal').addEventListener('click', () => cloudModalEl.classList.add('hidden'));
    cloudModalEl.addEventListener('click', (e) => { if (e.target === cloudModalEl) cloudModalEl.classList.add('hidden'); });

    document.getElementById('btn-toggle-token-vis').addEventListener('click', (e) => {
      const isPwd = cloudTokenInput.type === 'password';
      cloudTokenInput.type = isPwd ? 'text' : 'password';
      e.target.textContent = isPwd ? 'Hide' : 'Show';
    });

    document.getElementById('btn-cloud-save-cfg').addEventListener('click', () => {
      const cfg = readFormIntoCloudConfig();
      updateCloudSyncUI();
      showToast(cfg.token ? 'Cloud Sync settings saved!' : 'Token cleared.', 'success');
    });

    document.getElementById('btn-cloud-disconnect').addEventListener('click', () => {
      cloudTokenInput.value = '';
      cloudGistIdInput.value = '';
      saveCloudConfig({ token: '', gistId: '', autoSync: true, lastSyncedAt: null });
      updateCloudSyncUI();
      showToast('Disconnected from GitHub Cloud Sync.', 'info');
    });

    document.getElementById('btn-cloud-smart-sync').addEventListener('click', () => {
      readFormIntoCloudConfig();
      syncWithCloud({ mode: 'merge', silent: false });
    });
    document.getElementById('btn-cloud-pull').addEventListener('click', () => {
      readFormIntoCloudConfig();
      syncWithCloud({ mode: 'pull', silent: false });
    });
    document.getElementById('btn-cloud-push').addEventListener('click', () => {
      readFormIntoCloudConfig();
      syncWithCloud({ mode: 'push', silent: false });
    });

    document.getElementById('btn-lib-sync-now').addEventListener('click', () => {
      const cfg = getCloudConfig();
      if (!cfg.token) openCloudSyncModal();
      else syncWithCloud({ mode: 'merge', silent: false });
    });
    document.getElementById('btn-lib-export-backup').addEventListener('click', exportLibraryBackupFile);
    document.getElementById('btn-modal-export-backup').addEventListener('click', exportLibraryBackupFile);
    document.getElementById('btn-lib-import-backup').addEventListener('click', () => libImportInput.click());
    document.getElementById('btn-modal-import-backup').addEventListener('click', () => libImportInput.click());
    libImportInput.addEventListener('change', (e) => {
      if (e.target.files[0]) importLibraryBackupFile(e.target.files[0]);
      libImportInput.value = '';
    });

    /*************************************************************************
     * 12B. SILENT BACKGROUND PWA MANIFEST & SERVICE WORKER SUPPORT
     *************************************************************************/
    function initSilentPwaSupport() {
      const isHttpsOrLocal = window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';
      if (isHttpsOrLocal && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: "none" }).catch(() => {});
      }
    }

    /*************************************************************************
     * 13. INITIALIZATION
     *************************************************************************/

    /*************************************************************************
     * 14. DARK MODE THEME CONTROLLER (PERSISTED)
     *************************************************************************/
    const THEME_STORAGE_KEY = 'nta_cbt_theme_v1';

    function syncThemeColorMeta() {
      const metaEl = document.getElementById('meta-theme-color') || document.querySelector('meta[name="theme-color"]');
      if (!metaEl) return;
      const isStudy = document.documentElement.dataset.mode === 'study';
      const isDark = document.documentElement.classList.contains('dark');
      const color = isStudy ? (isDark ? '#15231E' : '#2D4D42') : '#003366';
      metaEl.setAttribute('content', color);
    }

    function applyTheme(theme) {
      const isDark = theme === 'dark';
      document.documentElement.classList.toggle('dark', isDark);
      document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
        btn.innerHTML = isDark ? '&#9728;&#65039;' : '&#127769;';
        btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
      });
      try { localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) {}
      syncThemeColorMeta();
      if (typeof renderSmilesInElement === 'function') {
        renderSmilesInElement(document.body);
      }
    }

    function initTheme() {
      let saved = 'light';
      try { saved = localStorage.getItem(THEME_STORAGE_KEY) || 'light'; } catch (e) {}
      applyTheme(saved);
    }

    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(next);
      });
    });

    // Master Analytics Selector Quick Buttons
    document.getElementById('btn-master-sel-all').addEventListener('click', () => {
      selectedMasterTestIds = new Set(allCompletedMasterTests.map(e => e.test.meta.id));
      renderMasterTestPills();
      renderMasterAnalyticsDashboard();
    });
    document.getElementById('btn-master-sel-recent5').addEventListener('click', () => {
      selectedMasterTestIds = new Set(allCompletedMasterTests.slice(-5).map(e => e.test.meta.id));
      renderMasterTestPills();
      renderMasterAnalyticsDashboard();
    });
    document.getElementById('btn-master-sel-none').addEventListener('click', () => {
      selectedMasterTestIds = new Set();
      renderMasterTestPills();
      renderMasterAnalyticsDashboard();
    });

    /*************************************************************************
     * 15. DEDICATED STUDY MODE ENGINE (SEPARATE STORAGE, LEITNER, SCRATCHPAD,
     *     3-STAGE REVEAL, TRAP NOTES, MOCK MISTAKES HARVESTER & FLASHCARDS)
     *************************************************************************/
    const STUDY_PACKS_KEY = 'nta_cbt_study_packs_v1';
    const STUDY_DELETED_KEY = 'nta_cbt_study_deleted_v1';
    const STUDY_META_KEY = 'nta_cbt_study_meta_v1';

    function getStudyPacks() {
      try {
        const raw = localStorage.getItem(STUDY_PACKS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (e) { return {}; }
    }
    function writeStudyPacks(map) {
      try { localStorage.setItem(STUDY_PACKS_KEY, JSON.stringify(map || {})); } catch (e) { showToast('Study library could not be saved. Check browser storage.','error');throw e; }
    }
    function getStudyDeletedTombstones() {
      try {
        const raw = localStorage.getItem(STUDY_DELETED_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (e) { return {}; }
    }
    function writeStudyDeletedTombstones(map) {
      try { localStorage.setItem(STUDY_DELETED_KEY, JSON.stringify(map || {})); } catch (e) {}
    }
    function getStudyMeta() {
      try {
        const raw = localStorage.getItem(STUDY_META_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && typeof parsed === 'object') {
          return {
            stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
            notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
            leitner: parsed.leitner && typeof parsed.leitner === 'object' ? parsed.leitner : {},
            practiced: parsed.practiced && typeof parsed.practiced === 'object' ? parsed.practiced : {},
            causes: parsed.causes && typeof parsed.causes === 'object' ? parsed.causes : {},
            recallCards: parsed.recallCards && typeof parsed.recallCards === 'object' ? parsed.recallCards : {},
            recallRatings: parsed.recallRatings && typeof parsed.recallRatings === 'object' ? parsed.recallRatings : {},
            resolvedMistakes: parsed.resolvedMistakes && typeof parsed.resolvedMistakes === 'object' ? parsed.resolvedMistakes : {},
            updatedAt: Number(parsed.updatedAt || 0)
          };
        }
      } catch (e) {}
      return { stars: {}, notes: {}, leitner: {}, practiced: {}, resolvedMistakes: {}, causes: {}, recallCards: {}, recallRatings: {}, updatedAt: 0 };
    }
    function writeStudyMeta(meta) {
      meta.updatedAt = Date.now();
      try { localStorage.setItem(STUDY_META_KEY, JSON.stringify(meta)); return true; }
      catch { showToast('Could not save study progress. Check browser storage.', 'error'); return false; }
    }

    function smartMergeStudyPacks(localPacks, remotePacks, localDel = {}, remoteDel = {}) {
      const mergedDel = {};
      new Set([...Object.keys(localDel || {}), ...Object.keys(remoteDel || {})]).forEach(id => {
        const ts = Math.max(Number(localDel?.[id] || 0), Number(remoteDel?.[id] || 0));
        if (ts > 0) mergedDel[id] = ts;
      });
      const merged = {};
      new Set([...Object.keys(localPacks || {}), ...Object.keys(remotePacks || {})]).forEach(id => {
        const loc = localPacks?.[id];
        const rem = remotePacks?.[id];
        let winner = null;
        if (loc && !rem) winner = loc;
        else if (!loc && rem) winner = rem;
        else if (loc && rem) winner = Number(rem.updatedAt || 0) > Number(loc.updatedAt || 0) ? rem : loc;
        if (!winner) return;
        const wTs = Number(winner.updatedAt || 0);
        const dTs = Number(mergedDel[id] || 0);
        if (dTs > 0 && dTs >= wTs) return;
        merged[id] = winner;
        if (dTs > 0 && wTs > dTs) delete mergedDel[id];
      });
      return { packs: merged, deleted: mergedDel };
    }

    function smartMergeStudyMeta(localMeta, remoteMeta) {
      const loc = localMeta || { stars: {}, notes: {}, leitner: {}, practiced: {}, resolvedMistakes: {}, causes: {}, recallCards: {}, recallRatings: {}, updatedAt: 0 };
      const rem = remoteMeta || { stars: {}, notes: {}, leitner: {}, practiced: {}, resolvedMistakes: {}, causes: {}, recallCards: {}, recallRatings: {}, updatedAt: 0 };
      const out = {
        stars: { ...(loc.stars || {}) },
        notes: { ...(loc.notes || {}) },
        leitner: { ...(loc.leitner || {}) },
        practiced: { ...(loc.practiced || {}) },
        causes: { ...(loc.causes || {}) },
        recallCards: { ...(loc.recallCards || {}) },
        recallRatings: { ...(loc.recallRatings || {}) },
        resolvedMistakes: { ...(loc.resolvedMistakes || {}) },
        updatedAt: Math.max(loc.updatedAt || 0, rem.updatedAt || 0)
      };
      ['stars', 'notes', 'leitner', 'practiced', 'resolvedMistakes', 'causes', 'recallCards', 'recallRatings'].forEach(field => {
        Object.entries(rem[field] || {}).forEach(([k, v]) => {
          if (!out[field][k] || Number(v?.updatedAt || 0) > Number(out[field][k]?.updatedAt || 0)) out[field][k] = v;
        });
      });
      return out;
    }

    // Keep legacy keys for existing notes, reviews and photos. Split only
    // questions whose old 140-character key would join different problems.
    const studyKeyOwners = (() => {
      try { return JSON.parse(localStorage.getItem('nta_study_key_owners_v1') || '{}') || {}; }
      catch { return {}; }
    })();
    function legacyStudyKey(q) {
      return studyStringKey(`${q.subject || ''}|${(q.question || '').slice(0, 140)}|${String(q.answer ?? '')}`);
    }
    function studyVariant(q) {
      return studyStringKey(JSON.stringify([q.question, q.type, q.options, q.range, q.svg, q.image,
        q.tableHtml, q.smiles, q.molecules, q.reactionScheme]));
    }
    function registerStudyVariants(packs, mocks) {
      const seen = new Map();
      let changed = false;
      for (const entry of [...packs, ...mocks]) {
        for (const q of (entry.test?.questions || [])) {
          const key = legacyStudyKey(q);
          if (studyKeyOwners[key]) continue;
          if (!seen.has(key)) seen.set(key, q);
          else if (studyVariant(seen.get(key)) !== studyVariant(q)) {
            studyKeyOwners[key] = studyVariant(seen.get(key));
            changed = true;
          }
        }
      }
      if (changed) {
        try { localStorage.setItem('nta_study_key_owners_v1', JSON.stringify(studyKeyOwners)); }
        catch { showToast('Could not save question identities. Check storage.', 'error'); }
      }
    }
    function hashStudyQuestion(q) {
      const key = legacyStudyKey(q);
      if (!studyKeyOwners[key]) return key;
      const variant = studyVariant(q);
      return studyKeyOwners[key] === variant ? key : key + '_' + variant;
    }
    function studyStringKey(raw) {
      let h = 2166136261;
      for (let i = 0; i < raw.length; i++) {
        h ^= raw.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return 'q_' + (h >>> 0).toString(36);
    }

    function isStudyStarred(q) {
      const meta = getStudyMeta();
      const entry = meta.stars[hashStudyQuestion(q)];
      return Boolean(entry && entry.val);
    }
    function toggleStudyStar(q) {
      const meta = getStudyMeta();
      const h = hashStudyQuestion(q);
      const next = !(meta.stars[h] && meta.stars[h].val);
      meta.stars[h] = { val: next, updatedAt: Date.now() };
      writeStudyMeta(meta);
      scheduleAutoCloudSync();
      return next;
    }
    function getStudyTrapNote(q) {
      const meta = getStudyMeta();
      return meta.notes[hashStudyQuestion(q)]?.text || '';
    }
    function setStudyTrapNote(q, text) {
      const meta = getStudyMeta();
      meta.notes[hashStudyQuestion(q)] = { text: String(text || '').trim(), updatedAt: Date.now() };
      writeStudyMeta(meta);
      scheduleAutoCloudSync();
    }
    function isActiveStudyLeitner(entry) {
      return !!entry && !entry.cleared && [1, 2, 3].includes(Number(entry.box));
    }
    function getStudyLeitner(q) {
      const entry = getStudyMeta().leitner[hashStudyQuestion(q)];
      return isActiveStudyLeitner(entry) ? entry : null;
    }
    function isStudyReviewDue(entry, now) {
      return isActiveStudyLeitner(entry) && entry.nextDue != null
        && Number.isFinite(Number(entry.nextDue)) && Number(entry.nextDue) <= now;
    }
    function clearedStudyLeitnerEntry(reviewedAt) {
      // Keep a timestamped tombstone (no nextDue) so an older cloud backup
      // cannot resurrect a completed review.
      return { box: 0, cleared: true, updatedAt: reviewedAt };
    }
    function makeStudyLeitnerEntry(box, reviewedAt = Date.now()) {
      // 1 = Re-do now, 2 = Shaky (3 days), 3 = Got It (7 days).
      const offsetMs = box === 1 ? 0 : (box === 2 ? 3 : 7) * 24 * 60 * 60 * 1000;
      return { box, nextDue: reviewedAt + offsetMs, updatedAt: reviewedAt };
    }
    function rateStudyLeitner(q, box) {
      const meta = getStudyMeta();
      const hash = hashStudyQuestion(q);
      const entry = makeStudyLeitnerEntry(box);
      entry.updatedAt = Math.max(entry.updatedAt, Number(meta.leitner[hash]?.updatedAt || 0) + 1);
      meta.leitner[hash] = entry;
      writeStudyMeta(meta);
      scheduleAutoCloudSync();
    }

    // Repair reviews answered correctly before automatic scheduling was introduced.
    // Use the original answer time, and never override a later explicit rating.
    function reconcileStudyReviews(meta, now) {
      let changed = false;
      for (const [hash, entry] of Object.entries(meta.leitner)) {
        const practice = meta.practiced[hash];
        const reviewedAt = Number(practice?.updatedAt || 0);
        if (isActiveStudyLeitner(entry) && practice?.correct === true
            && reviewedAt > Number(entry?.updatedAt || 0) && reviewedAt <= now) {
          meta.leitner[hash] = clearedStudyLeitnerEntry(reviewedAt);
          changed = true;
        }
      }
      if (changed && writeStudyMeta(meta)) scheduleAutoCloudSync();
    }

    // Shared results are keyed by question. Pack snapshots use local positions.
    // An older pack may contain the only evidence of an incorrect attempt.
    function syncStudySnapshots(packs, mocks, meta, changedHash = null) {
      const sessions = getStudySessionsMap();
      const decks = packs.map(p => ['pack:' + p.id, p.test?.questions || []]);
      for (const entry of mocks) {
        const test = entry.fullTest || entry.test;
        if (test?.meta) decks.push(['mock:' + test.meta.id, test.questions || []]);
      }
      let recovered = false, dirty = false;
      if (!changedHash) {
        for (const [key, questions] of decks) {
          const saved = sessions[key];
          for (const [i, state] of Object.entries(saved?.checked || {})) {
            if (!questions[i] || state !== 'INCORRECT') continue;
            const h = hashStudyQuestion(questions[i]);
            const prior = meta.practiced[h];
            if (prior?.everWrong) continue;
            const resolved = meta.resolvedMistakes[h];
            meta.practiced[h] = prior ? {...prior, everWrong:true} :
              {correct:!!resolved?.resolved, everWrong:true, updatedAt:resolved?.updatedAt || 0};
            recovered = true;
          }
        }
        if (recovered && writeStudyMeta(meta)) scheduleAutoCloudSync();
      }
      for (const [key, questions] of decks) {
        let saved = sessions[key];
        if (!saved && (!changedHash || !key.startsWith('pack:'))) continue;
        questions.forEach((q,i) => {
          const h = hashStudyQuestion(q);
          if (changedHash ? h !== changedHash : !saved?.checked?.[i]) return;
          const result = meta.practiced[h];
          if (!result || typeof result.correct !== 'boolean') return;
          const state = result.correct ? 'CORRECT' : 'INCORRECT';
          if (!saved) saved = sessions[key] = {index:0, updatedAt:Date.now()};
          saved.checked ||= {};
          saved.responses ||= {};
          const changed = saved.checked[i] !== state;
          const response = result.response ?? (changed ? (result.correct ? q.answer : null) : saved.responses[i]);
          if (changed || saved.responses[i] !== response) {
            saved.checked[i] = state;
            saved.responses[i] = response;
            dirty = true;
          }
          if (saved.leitnerSession?.[i] && !isActiveStudyLeitner(meta.leitner[h])) {
            saved.leitnerSession[i] = 0;
            dirty = true;
          }
        });
      }
      if (dirty) {
        try { localStorage.setItem(STUDY_SESSIONS_KEY, JSON.stringify(sessions)); }
        catch { showToast('Could not update saved pack progress. Check storage.', 'error'); }
      }
    }

    // Collect Smart Deck Pools (Read-Only on Mock Tests)
    function collectAllStudyAndMockQuestions() {
      const studyPacks = Object.values(getStudyPacks()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      const mockEntries = Object.values(getSavedStore()).sort((a, b) => (b.session?.updatedAt || 0) - (a.session?.updatedAt || 0));
      const meta = getStudyMeta();
      const now = Date.now();
      registerStudyVariants([...studyPacks].reverse(), [...mockEntries].reverse());
      reconcileStudyReviews(meta, now);
      syncStudySnapshots(studyPacks, mockEntries, meta);

      const dueList = [];
      const starredList = [];
      const mockMistakesList = [];
      const missed = new Map();
      const recallSources = [];
      const allCombined = [];
      const seenCombined = new Set();

      studyPacks.forEach(pack => {
        (pack.test?.questions || []).forEach(q => {
          const h = hashStudyQuestion(q);
          if (q.keyFormula) recallSources.push({ q, source: pack.test.meta.title, packId: pack.id });
          if (seenCombined.has(h)) return;
          seenCombined.add(h);
          const item = { q, hash: h, sourceTitle: pack.test.meta.title, origin: 'study', packId: pack.id };
          allCombined.push(item);
          const lt = meta.leitner[h];
          if (isStudyReviewDue(lt, now)) dueList.push(item);
          if (meta.stars[h]?.val) starredList.push(item);
        });
      });

      mockEntries.forEach(entry => {
        const t = entry.test;
        if (!t || !Array.isArray(t.questions)) return;
        const isCompleted = entry.session?.phase === 'result';
        const submittedAt = Date.parse(entry.session?.submittedAt) || 0;
        t.questions.forEach(q => {
          const h = hashStudyQuestion(q);
          const out = getEntryQuestionOutcome(entry, q);
          if (isCompleted && q.keyFormula) recallSources.push({ q, source: t.meta.title });
          const item = { q, hash: h, sourceTitle: t.meta.title, origin: 'mock', tags: out.tags, testId: t.meta.id, result: out.result, mockStarred: out.starred, mockNote: out.note };
          if (!seenCombined.has(h)) {
            seenCombined.add(h);
            allCombined.push(item);
            const lt = meta.leitner[h];
            if (isStudyReviewDue(lt, now)) dueList.push(item);
            if (meta.stars[h]?.val || out.starred) starredList.push(item);
          } else if (out.starred && !starredList.some(x => x.hash === h)) {
            starredList.push(item);
          }
          if (isCompleted && out.result !== 'CORRECT' && (!missed.has(h) || submittedAt > missed.get(h).submittedAt)) {
            missed.set(h, { ...item, submittedAt });
          }
        });
      });

      const corrected = item => {
        const resolved = meta.resolvedMistakes[item.hash];
        const practice = meta.practiced[item.hash];
        if (practice && Number(practice.updatedAt || 0) >= Number(resolved?.updatedAt || 0))
          return practice.correct === true && Number(practice.updatedAt || 0) >= (item.submittedAt || 0);
        return !!resolved?.resolved && Number(resolved.updatedAt || 0) >= (item.submittedAt || 0);
      };
      for (const item of missed.values()) if (!corrected(item)) mockMistakesList.push(item);
      for (const item of allCombined) {
        const h = item.hash;
        if (!missed.has(h) && (meta.practiced[h]?.correct === false || meta.practiced[h]?.everWrong || meta.causes[h])) missed.set(h, item);
      }
      const mistakes = Array.from(missed.values()).map(item => ({
        ...item, resolved: corrected(item),
        causes: meta.causes[item.hash]?.tags ?? item.tags ?? []
      }));
      return { dueList, starredList, mockMistakesList, allCombined, mistakes, recallSources };
    }

    // Study Hub UI State
    let activeStudyTab = 'library';
    let studySubFilter = 'ALL';

    function switchStudyTab(tab) {
      activeStudyTab = tab;
      for (const name of ['library','revision','flashcards']) {
        const active = tab === name;
        document.getElementById('study-panel-'+name).classList.toggle('hidden', !active);
        const button = document.getElementById('study-tab-'+name);
        button.setAttribute('aria-pressed', active);
        button.className = active
          ? 'px-3 py-1 rounded-lg text-xs font-extrabold study-tab-active shadow-xs transition'
          : 'px-3 py-1 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition';
      }
      if (tab === 'library') {
        renderDailyGoalStrip();
        renderStudyHub();
      } else if (tab === 'revision') {
        revisionTab.open();
      } else {
        rebuildStudyFlashcards();
      }
    }

    function openStudyHub(tab = 'library', fcSource = null) {
      switchView('view-study-hub');
      if (fcSource) {
        const el = document.getElementById('sfc-source-filter');
        if (el) el.value = fcSource;
      }
      switchStudyTab(tab);
    }

    function renderStudyHub() {
      const pools = collectAllStudyAndMockQuestions();
      document.getElementById('smart-due-count').textContent = pools.dueList.length;
      document.getElementById('smart-due-sub').textContent = `${pools.dueList.length} question${pools.dueList.length === 1 ? '' : 's'} due`;
      document.getElementById('smart-starred-count').textContent = pools.starredList.length;
      document.getElementById('smart-mistakes-count').textContent = pools.mistakes.filter(m => !m.resolved).length;

      const packs = Object.values(getStudyPacks()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      const searchQ = (document.getElementById('study-search-input')?.value || '').trim().toLowerCase();
      const meta = getStudyMeta();

      const filtered = packs.filter(p => {
        const subs = p.test?.subjects || [];
        if (studySubFilter !== 'ALL' && !subs.some(s => s.toLowerCase().includes(studySubFilter.toLowerCase().slice(0, 4)))) return false;
        if (searchQ && !(p.test?.meta?.title || '').toLowerCase().includes(searchQ)) return false;
        return true;
      });

      document.getElementById('study-pack-count-badge').textContent = `${packs.length} Pack${packs.length === 1 ? '' : 's'}`;
      const grid = document.getElementById('study-packs-grid');

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full study-surface border border-dashed rounded-2xl p-8 text-center space-y-2.5">
            <div class="text-2xl">&#127807;</div>
            <div class="text-sm font-extrabold">${packs.length === 0 ? 'Your Study Library is ready' : 'No study packs match this filter'}</div>
            <p class="text-xs study-muted max-w-md mx-auto">Upload a separate Study JSON pack, or click <strong>Use Mock Test</strong> to practice any Mock Test here without affecting Mock scores.</p>
          </div>`;
        return;
      }

      const savedSessions = typeof getStudySessionsMap === 'function' ? getStudySessionsMap() : {};
      grid.innerHTML = filtered.map(pack => {
        const qs = pack.test.questions || [];
        const practicedCount = qs.filter(q => Boolean(meta.practiced[hashStudyQuestion(q)]?.correct)).length;
        const mastered = practicedCount;
        const pct = qs.length > 0 ? Math.round((mastered / qs.length) * 100) : 0;
        const subs = (pack.test.subjects || []).join(' • ');
        const sess = savedSessions['pack:' + pack.id];
        const hasResume = sess && (sess.index > 0 || Object.keys(sess.checked || {}).length > 0);
        const resumeNum = hasResume ? Math.min(qs.length, (sess.index || 0) + 1) : 1;
        const solvedInSess = hasResume ? Object.keys(sess.checked || {}).length : 0;
        return `
          <div class="study-surface border rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-xs">
            <div class="space-y-1.5">
              <div class="flex items-start justify-between gap-2">
                <h3 class="text-sm font-extrabold leading-snug [overflow-wrap:anywhere]">${escapeHtml(pack.test.meta.title)}</h3>
                <button type="button" data-del-pack="${escapeHtml(pack.id)}" title="Delete Study Pack" class="study-del-pack-btn text-xs study-muted hover:text-red-500 px-1.5 py-0.5 rounded">&times;</button>
              </div>
              <div class="text-[11px] study-muted font-semibold">${escapeHtml(subs)} &bull; ${qs.length} Qs${hasResume ? ` &bull; ${solvedInSess} done` : ''}</div>
              <div class="pt-1">
                <div class="flex items-center justify-between text-[10px] font-bold study-muted mb-1">
                  <span>Mastery</span>
                  <span>${mastered} / ${qs.length} (${pct}%)</span>
                </div>
                <div class="w-full h-1.5 rounded-full overflow-hidden" style="background:var(--study-surface-2)">
                  <div class="h-full rounded-full" style="width:${pct}%;background:var(--study-accent)"></div>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 pt-1">
              <button type="button" data-open-pack="${escapeHtml(pack.id)}" class="study-open-pack-btn flex-1 py-2 rounded-xl study-btn-primary text-xs font-extrabold transition">${hasResume ? `Resume Q${resumeNum} &rarr;` : 'Practice &rarr;'}</button>
              ${hasResume ? `<button type="button" data-reset-pack="${escapeHtml(pack.id)}" title="Restart from Q1" class="study-reset-pack-btn px-2.5 py-2 rounded-xl study-surface-2 border text-xs font-bold transition">&#8634;</button>` : ''}
              <button type="button" data-rename-pack="${escapeHtml(pack.id)}" aria-label="Rename ${escapeHtml(pack.test.meta.title)}" title="Rename" class="study-surface-2 border rounded-lg p-2 shrink-0"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/></svg></button>
              <button type="button" data-fc-pack="${escapeHtml(pack.id)}" title="Flashcards" class="study-fc-pack-btn px-3 py-2 rounded-xl study-surface-2 border text-xs font-bold transition">&#9889;</button>
            </div>
          </div>`;
      }).join('');

      grid.querySelectorAll('.study-open-pack-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = getStudyPacks()[btn.dataset.openPack];
          if (!p) return;
          startStudyRunnerDeck({
            deckKey: 'pack:' + p.id,
            title: p.test.meta.title,
            subtitle: `${(p.test.subjects || []).join(' • ')} • Study Pack (${p.test.questions.length} Qs)`,
            questions: p.test.questions
          });
        });
      });

      grid.querySelectorAll('.study-reset-pack-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          clearStudySessionProgress('pack:' + btn.dataset.resetPack);
          renderStudyHub();
          showToast('Pack progress reset to Q1.', 'info');
        });
      });

      grid.querySelectorAll('.study-fc-pack-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = getStudyPacks()[btn.dataset.fcPack];
          if (!p) return;
          sfcOverrideDeck = p.test.questions.map(q => ({ q, hash: hashStudyQuestion(q), sourceTitle: p.test.meta.title }));
          switchStudyTab('flashcards');
        });
      });

      grid.querySelectorAll('[data-rename-pack]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pack = getStudyPacks()[btn.dataset.renamePack];
          if (!pack) return renderStudyHub();
          renameDialog.dataset.packId = pack.id;
          renameInput.value = pack.test.meta.title;
          renameError.textContent = '';
          renameDialog.showModal();
          renameInput.select();
        });
      });

      grid.querySelectorAll('.study-del-pack-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.delPack;
          const map = getStudyPacks();
          delete map[id];
          writeStudyPacks(map);
          const del = getStudyDeletedTombstones();
          del[id] = Date.now();
          writeStudyDeletedTombstones(del);
          renderStudyHub();
          showToast('Study Pack removed.', 'info');
          scheduleAutoCloudSync();
        });
      });
    }

    const renameDialog = document.getElementById('study-rename-dialog');
    const renameInput = document.getElementById('study-rename-title');
    const renameError = document.getElementById('study-rename-error');
    renameInput.addEventListener('input', () => { renameError.textContent = ''; });
    document.getElementById('study-rename-cancel').addEventListener('click', () => renameDialog.close());
    document.getElementById('study-rename-form').addEventListener('submit', e => {
      e.preventDefault();
      const title = renameInput.value.trim();
      if (!title) {
        renameError.textContent = 'Enter a pack name.';
        renameInput.focus();
        return;
      }
      // Read again in case sync or another tab changed the library while editing.
      const packs = getStudyPacks();
      const id = renameDialog.dataset.packId;
      const pack = packs[id];
      if (!pack) {
        renameDialog.close();
        renderStudyHub();
        showToast('This study pack is no longer available.', 'error');
        return;
      }
      if (title === pack.test.meta.title) return renameDialog.close();
      pack.test.meta.title = title;
      pack.updatedAt = Date.now();
      try {
        writeStudyPacks(packs);
      } catch {
        renameError.textContent = 'Could not save the new name. Check browser storage and try again.';
        return;
      }
      renameDialog.close();
      const search = document.getElementById('study-search-input');
      if (!title.toLowerCase().includes(search.value.trim().toLowerCase())) search.value = '';
      renderStudyHub();
      const button = Array.from(document.querySelectorAll('[data-rename-pack]')).find(b => b.dataset.renamePack === id);
      button?.focus();
      showToast('Study pack renamed.', 'success');
      scheduleAutoCloudSync();
    });

    // Add Study JSON & Use Mock Test Modal
    const studyImportModal = document.getElementById('study-import-modal');
    function switchStudyImportTab(tab) {
      const isJson = tab === 'json';
      document.getElementById('study-imp-panel-json').classList.toggle('hidden', !isJson);
      document.getElementById('study-imp-panel-mock').classList.toggle('hidden', isJson);
      document.getElementById('study-imp-tab-json').className = isJson
        ? 'px-3.5 py-2 rounded-t-xl text-xs font-extrabold study-surface border border-b-0 -mb-px'
        : 'px-3.5 py-2 rounded-t-xl text-xs font-bold study-muted';
      document.getElementById('study-imp-tab-mock').className = !isJson
        ? 'px-3.5 py-2 rounded-t-xl text-xs font-extrabold study-surface border border-b-0 -mb-px'
        : 'px-3.5 py-2 rounded-t-xl text-xs font-bold study-muted';
      if (!isJson) renderStudyMockPicker();
    }

    function renderStudyMockPicker() {
      const list = document.getElementById('study-mock-picker-list');
      const mocks = Object.values(getSavedStore()).sort((a, b) => (b.session?.updatedAt || 0) - (a.session?.updatedAt || 0));
      if (mocks.length === 0) {
        list.innerHTML = `<div class="py-8 text-center text-xs study-muted">No saved Mock Tests found yet. Upload a Mock Test on the Mock Hub first.</div>`;
        return;
      }
      list.innerHTML = mocks.map(m => {
        const t = m.fullTest || m.test;
        return `
          <div class="study-surface border rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-extrabold truncate">${escapeHtml(t.meta.title)}</div>
              <div class="text-[11px] study-muted">${escapeHtml((t.subjects || []).join(' • '))} &bull; ${t.questions.length} Qs</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-practice-mock="${escapeHtml(m.test.meta.id)}" class="study-practice-mock-btn px-3 py-1.5 rounded-lg study-btn-primary text-[11px] font-extrabold transition">Practice Now</button>
              <button type="button" data-clone-mock="${escapeHtml(m.test.meta.id)}" class="study-clone-mock-btn px-3 py-1.5 rounded-lg study-surface-2 border text-[11px] font-bold transition">Copy to Study</button>
            </div>
          </div>`;
      }).join('');

      list.querySelectorAll('.study-practice-mock-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const entry = getSavedStore()[btn.dataset.practiceMock];
          if (!entry) return;
          const t = entry.fullTest || entry.test;
          studyImportModal.classList.add('hidden');
          startStudyRunnerDeck({
            deckKey: 'mock:' + t.meta.id,
            title: t.meta.title,
            subtitle: `Mock Test in Study Mode (Read-Only) • ${t.questions.length} Qs`,
            questions: t.questions
          });
        });
      });

      list.querySelectorAll('.study-clone-mock-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const entry = getSavedStore()[btn.dataset.cloneMock];
          if (!entry) return;
          const t = entry.fullTest || entry.test;
          const packId = 'study-' + t.meta.id + '-' + Date.now().toString(36).slice(-4);
          const cloned = JSON.parse(JSON.stringify(t));
          cloned.meta.id = packId;
          const packs = getStudyPacks();
          packs[packId] = { id: packId, test: cloned, updatedAt: Date.now() };
          writeStudyPacks(packs);
          studyImportModal.classList.add('hidden');
          renderStudyHub();
          showToast(`Copied "${t.meta.title}" to Study Library!`, 'success');
          scheduleAutoCloudSync();
        });
      });
    }

    function importStudyPackFromText(rawText) {
      try {
        const cleaned = stripMarkdownFences(rawText);
        const rawObj = JSON.parse(cleaned);
        const parsed = parseAndValidateTest(rawObj);
        let packId = parsed.meta.id.startsWith('study-') ? parsed.meta.id : ('study-' + parsed.meta.id);
        const packs = getStudyPacks();
        if(packs[packId])packId+='-'+Date.now();
        parsed.meta.id = packId;
        packs[packId] = { id: packId, test: parsed, updatedAt: Date.now() };
        writeStudyPacks(packs);
        const del = getStudyDeletedTombstones();
        if (del[packId]) { delete del[packId]; writeStudyDeletedTombstones(del); }
        studyImportModal.classList.add('hidden');
        document.getElementById('study-json-paste').value = '';
        renderStudyHub();
        showToast(`Saved "${parsed.meta.title}" (${parsed.questions.length} Qs) to Study Library!`, 'success');
        scheduleAutoCloudSync();
      } catch (err) {
        showToast(`Invalid Study JSON: ${err.message}`, 'error');
      }
    }

    // -----------------------------------------------------------------------
    // DAILY GOAL & STREAK TRACKER + STUDY FOCUS TIMER (POMODORO / STOPWATCH)
    // -----------------------------------------------------------------------
    const DAILY_GOAL_KEY = 'nta_cbt_daily_goal_v1';
    function localDay(offset=0){
      const d=new Date();
      d.setDate(d.getDate()+offset);
      return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
    }
    function getDailyGoalState() {
      const today = localDay();
      let s = { date: today, solved: 0, goal: 20, streak: 0, seen: [] };
      try {
        const raw = localStorage.getItem(DAILY_GOAL_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          if (p && typeof p === 'object') s = { ...s, ...p, seen: Array.isArray(p.seen) ? p.seen : [] };
        }
      } catch (e) {}
      if (s.date !== today) {
        const yesterday = localDay(-1);
        s.streak = (s.date === yesterday && s.solved >= (s.goal || 20)) ? (s.streak || 1) : 0;
        s.streakHitToday=false;
        s.date = today;
        s.solved = 0;
        s.seen = [];
        try { localStorage.setItem(DAILY_GOAL_KEY, JSON.stringify(s)); } catch (e) {}
      }
      return s;
    }

    function updateGoalStreak(s) {
      const reached = s.solved >= s.goal;
      if (reached !== Boolean(s.streakHitToday)) {
        s.streak = Math.max(0, Number(s.streak || 0) + (reached ? 1 : -1));
      }
      s.streakHitToday = reached;
    }

    function recordDailySolve(qHash) {
      const s = getDailyGoalState();
      if (!s.seen.includes(qHash)) {
        s.seen.push(qHash);
        s.solved = s.seen.length;
        updateGoalStreak(s);
        try { localStorage.setItem(DAILY_GOAL_KEY, JSON.stringify(s)); } catch (e) {}
      }
      renderDailyGoalStrip();
    }

    function renderDailyGoalStrip() {
      const s = getDailyGoalState();
      const streakEl = document.getElementById('daily-streak-badge');
      const solvedEl = document.getElementById('daily-solved-text');
      const barEl = document.getElementById('daily-goal-bar');
      if (streakEl) streakEl.innerHTML = `&#128293; ${s.streak || 0}d`;
      if (solvedEl) solvedEl.textContent = `${s.solved} / ${s.goal} Qs`;
      if (barEl) barEl.style.width = `${Math.min(100, Math.round((s.solved / Math.max(1, s.goal)) * 100))}%`;
    }

    // Study Hub Focus Timer (25m / 50m / Stopwatch)
    let studyTimerMode = '25'; // '25' | '50' | 'up'
    let studyTimerSec = 25 * 60;
    let studyTimerRunning = false;
    let studyTimerHandle = null;

    function formatMMSS(sec) {
      const s = Math.max(0, Math.floor(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function updateStudyTimerUI() {
      const str = formatMMSS(studyTimerSec);
      const pill = document.getElementById('study-timer-pill-text');
      const toggleBtn = document.getElementById('btn-study-timer-toggle');
      const big = document.getElementById('study-timer-big');
      const startBtn = document.getElementById('btn-study-timer-start');
      if (pill) pill.textContent = str;
      if (big) big.textContent = str;
      if (startBtn) startBtn.textContent = studyTimerRunning ? 'Pause' : 'Start';
      if (toggleBtn) {
        toggleBtn.classList.remove('timer-warning', 'timer-critical');
        if (studyTimerMode !== 'up' && studyTimerRunning) {
          if (studyTimerSec <= 60) toggleBtn.classList.add('timer-critical');
          else if (studyTimerSec <= 300) toggleBtn.classList.add('timer-warning');
        }
      }
      if (big) {
        big.classList.remove('text-amber-300', 'text-red-300');
        if (studyTimerMode !== 'up' && studyTimerRunning) {
          if (studyTimerSec <= 60) big.classList.add('text-red-300');
          else if (studyTimerSec <= 300) big.classList.add('text-amber-300');
        }
      }
    }

    function setStudyTimerMode(mode) {
      studyTimerMode = mode;
      if (studyTimerHandle) { clearInterval(studyTimerHandle); studyTimerHandle = null; }
      studyTimerRunning = false;
      studyTimerSec = mode === 'up' ? 0 : Number(mode) * 60;
      document.querySelectorAll('.study-tm-mode').forEach(b => {
        const active = b.dataset.timerMode === mode;
        b.className = active
          ? 'study-tm-mode px-2 py-1 rounded-md study-tab-active font-extrabold text-[11px]'
          : 'study-tm-mode px-2 py-1 rounded-md bg-white/10 text-white font-bold text-[11px]';
      });
      updateStudyTimerUI();
    }

    function toggleStudyTimerRun() {
      if (studyTimerRunning) {
        clearInterval(studyTimerHandle);
        studyTimerHandle = null;
        studyTimerRunning = false;
      } else {
        studyTimerRunning = true;
        studyTimerHandle = setInterval(() => {
          if (studyTimerMode === 'up') {
            studyTimerSec++;
          } else {
            if (studyTimerSec > 0) studyTimerSec--;
            if (studyTimerSec === 0) {
              clearInterval(studyTimerHandle);
              studyTimerHandle = null;
              studyTimerRunning = false;
              if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
              showToast('Focus session complete! Take a short break.', 'success');
            }
          }
          updateStudyTimerUI();
        }, 1000);
      }
      updateStudyTimerUI();
    }

    // -----------------------------------------------------------------------
    // FULL-FOCUS STUDY PRACTICE RUNNER (Instant Option Eval, Swipe, Text Pad)
    // -----------------------------------------------------------------------
    let srDeck = { title: '', subtitle: '', questions: [] };
    let srIndex = 0;
    let srResponses = {};
    let srChecked = {};
    let srTimes = {};
    let srLeitnerSession = {};
    let srPadNotes = {};
    let srRevealStage = 0;
    let srStepCursor = 0;
    let srPadOpen = false;
    let srPadMode = 'text'; // 'text' | 'draw'
    let srPadTool = 'pen';
    let srPadTranslucent = false;
    let srQTimerHandle = null;
    let srQElapsedSec = 0;
    let srQTimerFrozen = false;

    function splitSolutionSteps(solText) {
      const txt = String(solText || '').trim();
      if (!txt) return [];
      const parts = txt.split(/\n\s*\n|(?=Step\s*\d+[:.)])/i).map(s => s.trim()).filter(Boolean);
      return parts.length > 0 ? parts : [txt];
    }

    // Verified helper bridge for Study Mode (works even when activeTest is null)
    const STUDY_SESSIONS_KEY = 'nta_cbt_study_sessions_v1';
    function getStudySessionsMap() {
      try {
        const raw = localStorage.getItem(STUDY_SESSIONS_KEY);
        const p = raw ? JSON.parse(raw) : {};
        return p && typeof p === 'object' ? p : {};
      } catch (e) { return {}; }
    }
    function saveCurrentStudySessionProgress() {
      if (!srDeck || !srDeck.deckKey) return;
      const map = getStudySessionsMap();
      map[srDeck.deckKey] = {
        index: srIndex,
        responses: srResponses,
        checked: srChecked,
        times: srTimes,
        leitnerSession: srLeitnerSession,
        padNotes: srPadNotes,
        updatedAt: Date.now()
      };
      try { localStorage.setItem(STUDY_SESSIONS_KEY, JSON.stringify(map)); } catch (e) {}
    }
    function clearStudySessionProgress(deckKey) {
      if (!deckKey) return;
      const map = getStudySessionsMap();
      delete map[deckKey];
      try { localStorage.setItem(STUDY_SESSIONS_KEY, JSON.stringify(map)); } catch (e) {}
    }

    function formatRichText(s) {
      const txt = String(s ?? '').replace(/\*([A-Za-z0-9][A-Za-z0-9,\-\s]{0,30})\*/g, '<em>$1</em>');
      return preprocessInlineSmiles(txt);
    }
    function isResponseCorrect(q, userResp, tol = 0.02) {
      if (userResp === null || userResp === undefined || String(userResp).trim() === '') return false;
      if (String(q.type || '').toLowerCase() === 'mcq') {
        return Number(userResp) === Number(q.answer);
      }
      const val = Number(String(userResp).trim());
      if (Number.isNaN(val)) return false;
      if (Array.isArray(q.range) && q.range.length === 2) {
        return val >= Number(q.range[0]) && val <= Number(q.range[1]);
      }
      if (q.range && typeof q.range.min === 'number' && typeof q.range.max === 'number') {
        return val >= q.range.min && val <= q.range.max;
      }
      if(!Number.isFinite(val))return false;
      tol=q.tolerance ?? tol;
      const diff=Math.abs(val-Number(q.answer));
      return diff<=tol || (tol>0 && diff-tol<=Number.EPSILON*Math.max(1,Math.abs(val),Math.abs(q.answer)));
    }
    function renderStudyQuestionVisuals(q) {
      return typeof buildQuestionVisualsHtml === 'function' ? buildQuestionVisualsHtml(q, false) : '';
    }
    function renderStudyOptionHtml(opt, optNum) {
      if (typeof buildOptionContentHtml === 'function') return buildOptionContentHtml(opt, optNum, false);
      return formatRichText(typeof opt === 'string' ? opt : (opt?.text || ''));
    }
    function renderStudySolutionVisuals(q) {
      let out = '';
      if (q.solutionReactionScheme && typeof buildReactionSchemeHtml === 'function') {
        out += buildReactionSchemeHtml(q.solutionReactionScheme, false);
      }
      if (q.solutionSvg) {
        out += `<div class="pt-1 flex justify-center">${q.solutionSvg}</div>`;
      }
      return out;
    }

    function stopStudyQuestionTimer() {
      if (srQTimerHandle) { clearInterval(srQTimerHandle); srQTimerHandle = null; }
    }

    function updateSpeedPulseUI() {
      const el = document.getElementById('sr-speed-pulse');
      if (!el) return;
      el.textContent = formatMMSS(srQElapsedSec);
      el.className = srQElapsedSec <= 90
        ? 'px-2 py-1 rounded-lg text-[11px] font-mono font-extrabold speed-pill-fast'
        : srQElapsedSec <= 150
          ? 'px-2 py-1 rounded-lg text-[11px] font-mono font-extrabold speed-pill-mid'
          : 'px-2 py-1 rounded-lg text-[11px] font-mono font-extrabold speed-pill-slow';
    }

    function startStudyQuestionTimer() {
      stopStudyQuestionTimer();
      srQElapsedSec = srTimes[srIndex] || 0;
      srQTimerFrozen = Boolean(srChecked[srIndex]);
      updateSpeedPulseUI();
      if (srQTimerFrozen) return;
      srQTimerHandle = setInterval(() => {
        if (srQTimerFrozen) return;
        srQElapsedSec++;
        srTimes[srIndex] = srQElapsedSec;
        updateSpeedPulseUI();
      }, 1000);
    }

    function startStudyRunnerDeck({ deckKey = null, title, subtitle, questions, forceRestart = false }) {
      if (!questions || questions.length === 0) {
        showToast('No questions available in this deck yet.', 'info');
        return;
      }
      srDeck = { deckKey, title, subtitle, questions };
      const saved = (!forceRestart && deckKey) ? getStudySessionsMap()[deckKey] : null;
      if (saved && typeof saved === 'object') {
        srIndex = Math.max(0, Math.min(questions.length - 1, Number(saved.index) || 0));
        srResponses = saved.responses && typeof saved.responses === 'object' ? { ...saved.responses } : {};
        srChecked = saved.checked && typeof saved.checked === 'object' ? { ...saved.checked } : {};
        srTimes = saved.times && typeof saved.times === 'object' ? { ...saved.times } : {};
        srLeitnerSession = saved.leitnerSession && typeof saved.leitnerSession === 'object' ? { ...saved.leitnerSession } : {};
        srPadNotes = saved.padNotes && typeof saved.padNotes === 'object' ? { ...saved.padNotes } : {};
      } else {
        srIndex = 0;
        srResponses = {};
        srChecked = {};
        srTimes = {};
        srLeitnerSession = {};
        srPadNotes = {};
      }
      srRevealStage = 0;
      srStepCursor = 0;
      document.getElementById('sr-deck-title').textContent = title;
      document.getElementById('sr-deck-sub').textContent = subtitle || `${questions.length} Questions • Swipe ←/→`;
      srPadOpen = false;
      srPaletteOpen = window.innerWidth >= 1024;
      document.getElementById('study-debrief-modal').classList.add('hidden');
      switchView('view-study-runner');
      updateStudyRunnerLayout();
      renderStudyRunnerQuestion();
    }

    // Study runner only. Draft choices stay out of scoring and saved progress.
    const runnerKeys = (() => {
      const el = id => document.getElementById(id);
      const toggle = el('sr-key-toggle'), bar = el('sr-key-bar');
      const pref = 'nta_study_keyboard_v1';
      let enabled = false, draft = '', currentDeck, index;
      try { enabled = localStorage.getItem(pref) === 'on'; } catch {}
      const storageKey = 'nta_study_bindings_v1';
      const commands = [
        ['opt1','Option 1','1'],['opt2','Option 2','2'],['opt3','Option 3','3'],['opt4','Option 4','4'],
        ['check','Check / continue','Enter'],['clear','Clear selection','Escape'],
        ['next','Next / finish','n'],['nextAlt','Next (alternate)','ArrowRight'],
        ['prev','Previous','p'],['prevAlt','Previous (alternate)','ArrowLeft'],
        ['reveal','Reveal step','h'],['star','Star','s'],['jump','Question grid','j'],
        ['redo','Re-do now','r'],['shaky','Shaky · 3 days','y'],['gotit','Got It · 7 days','g'],
        ['back','Back to library','b'],['help','Show shortcuts','?'],['toggle','Keyboard on / off','k']
      ];
      const defaults = Object.fromEntries(commands.map(([id,,key])=>[id,key]));
      const labels = new Map([[' ','Space'],['Escape','Esc'],['ArrowUp','↑'],['ArrowDown','↓'],['ArrowLeft','←'],['ArrowRight','→']]);
      const name = key => labels.get(key) || (key.length===1 ? key.toUpperCase() : key);
      const normalize = key => key.length===1 ? key.toLowerCase() : key;
      const allowed = id => [
        ...(id.startsWith('opt') ? [...'1234567890'] : []),
        ...'abcdefghijklmnopqrstuvwxyz', 'Enter',' ','Escape','ArrowLeft','ArrowRight','ArrowUp','ArrowDown',
        ...'?,;/[]'
      ];
      function valid(map) {
        return commands.every(([id])=>allowed(id).includes(map?.[id])) &&
          new Set(commands.map(([id])=>map[id])).size===commands.length;
      }
      let keys = {...defaults};
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (valid(saved)) keys = saved;
      } catch {}
      const editor = el('sr-key-editor');
      const selects = new Map();
      function updateHelp() {
        toggle.title = 'Toggle keyboard mode ('+name(keys.toggle)+')';
        toggle.setAttribute('aria-keyshortcuts',keys.toggle===' '?'Space':name(keys.toggle).length===1 && keys.toggle.length===1 ? name(keys.toggle) : keys.toggle);
        el('sr-help-key').textContent = name(keys.help);
        el('sr-help-list').replaceChildren();
        for (const [id,label] of commands) {
          const row = document.createElement('div');
          const kbd = document.createElement('kbd');
          kbd.textContent = name(keys[id]);
          row.append(kbd,' '+label);
          el('sr-help-list').append(row);
        }
      }
      function validateEditor() {
        const used = new Map();
        for (const [id,label] of commands) {
          const value = selects.get(id).value;
          if (!used.has(value)) used.set(value,[]);
          used.get(value).push(label);
        }
        for (const select of selects.values())
          select.setAttribute('aria-invalid',String(used.get(select.value).length>1));
        const duplicate = [...used].find(([,items])=>items.length>1);
        el('sr-key-error').textContent = duplicate ? name(duplicate[0])+' is assigned to '+duplicate[1].join(' and ')+'. Choose different keys.' : '';
        el('sr-key-save').disabled = !!duplicate;
      }
      function fillEditor(map) {
        for (const [id,select] of selects) select.value = map[id];
        validateEditor();
      }
      el('sr-key-edit').onclick = () => {
        if (!selects.size) for (const [id,label] of commands) {
          const row = document.createElement('label');
          const select = document.createElement('select');
          select.id = 'binding-'+id;
          for (const key of allowed(id)) select.add(new Option(name(key),key));
          select.onchange = validateEditor;
          selects.set(id,select);
          row.append(label,select);
          el('sr-key-fields').append(row);
        }
        fillEditor(keys);
        editor.showModal();
        el('sr-key-fields').scrollTop=0;
      };
      el('sr-key-reset').onclick = () => fillEditor(defaults);
      el('sr-key-cancel').onclick = () => editor.close();
      el('sr-key-save').onclick = () => {
        const next = Object.fromEntries([...selects].map(([id,s])=>[id,s.value]));
        if (!valid(next)) return validateEditor();
        try { localStorage.setItem(storageKey, JSON.stringify(next)); }
        catch { el('sr-key-error').textContent='Could not save shortcuts. Check browser storage.'; return; }
        keys = next;
        updateHelp();
        paint();
        editor.close();
        showToast('Shortcuts saved','success');
      };
      editor.onclose = () => el('sr-key-edit').blur();
      updateHelp();
      function paint() {
        toggle.setAttribute('aria-pressed', String(enabled));
        toggle.textContent = enabled ? '⌨ Keyboard on' : '⌨ Keyboard off';
        bar.hidden = !enabled;
        if (!enabled) el('sr-key-help').open = false;
        const numeric = el('sr-num-input');
        const check = name(keys.check), choices = [1,2,3,4].map(i=>name(keys['opt'+i])).join(' ');
        el('sr-key-status').textContent = draft ? 'Option '+draft+' selected · '+check+' to check' :
          srChecked[srIndex] ? check+' to continue · '+name(keys.next)+' next · '+name(keys.prev)+' previous' :
          numeric ? 'Type a number · '+check+' to check' : choices+' select · '+check+' to check · '+name(keys.next)+' next';
        if (numeric) el('btn-sr-num-submit').textContent = enabled ? 'Verify · '+check : 'Verify ↵';
        for (const opt of el('sr-options-area').querySelectorAll('[data-sr-opt]')) {
          const picked = opt.dataset.srOpt === draft;
          opt.classList.toggle('sr-key-picked', picked);
          if (enabled) opt.setAttribute('aria-pressed', String(picked || (!draft && String(srResponses[srIndex])===opt.dataset.srOpt)));
          else opt.removeAttribute('aria-pressed');
        }
      }
      function refresh() {
        if (currentDeck !== srDeck || index !== srIndex) {
          draft = '';
          if (enabled) window.scrollTo({top:0,behavior:'instant'});
        }
        currentDeck = srDeck;
        index = srIndex;
        paint();
      }
      function changeMode() {
        enabled = !enabled;
        draft = '';
        try { localStorage.setItem(pref,enabled ? 'on':'off'); } catch {}
        paint();
        toggle.blur();
      }
      toggle.onclick = changeMode;
      document.addEventListener('keydown', e => {
        if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.isComposing ||
            el('view-study-runner').classList.contains('hidden') ||
            document.querySelector('dialog[open], div[id$="-modal"]:not(.hidden)')) return;
        const key = normalize(e.key);
        const command = commands.find(([id])=>keys[id]===key)?.[0];
        const target = e.target;
        if (target.isContentEditable || target.closest('input,textarea,select,[role="textbox"]')) {
          if (enabled && command==='clear' && target.id==='sr-num-input') target.blur();
          return;
        }
        if (e.shiftKey && key!=='?') return;
        if (command==='toggle') {
          e.preventDefault();
          if (!e.repeat) changeMode();
          return;
        }
        if (!enabled) return;
        const cell = target.closest('[data-sr-idx]');
        if (cell && (['ArrowLeft','ArrowRight'].includes(key) || command==='clear' || command==='jump')) {
          e.preventDefault();
          if (command==='clear' || command==='jump') {
            toggleStudyPalette(false);
            el('btn-sr-jump').focus();
          } else {
            const adjacent = key==='ArrowLeft' ? cell.previousElementSibling : cell.nextElementSibling;
            adjacent?.focus();
          }
          return;
        }
        if ((key==='Enter' || key===' ') && target.closest('button,summary,a,[role="button"]')) return;
        const num = el('sr-num-input');
        if (num && /^[0-9.+-]$/.test(key)) {
          e.preventDefault();
          num.focus();
          num.value = key;
          num.dispatchEvent(new Event('input'));
          return;
        }
        if (!command) return;
        const number = command.startsWith('opt') ? command.slice(3) : '';
        const choice = number && el('sr-options-area').querySelector('[data-sr-opt="'+number+'"]');
        if (number && !choice) return;
        e.preventDefault();
        if (e.repeat || ratingPending) return;
        if (target instanceof HTMLElement) target.blur();
        if (choice) {
          draft = number;
          paint();
          choice.scrollIntoView({block:'nearest'});
        } else if (command==='clear') {
          draft = '';
          el('sr-key-help').open = false;
          paint();
        } else if (command==='help') {
          el('sr-key-help').open = !el('sr-key-help').open;
          bar.scrollIntoView({block:'nearest'});
        } else if (command==='check') {
          if (draft) evaluateCurrentStudyQuestion(draft);
          else if (srChecked[srIndex]) el('btn-sr-next').click();
          else if (num) num.focus();
          else showToast('Select an option first.', 'info');
        } else {
          const action = command.replace(/Alt$/, '');
          if (action==='jump') toggleStudyPalette(true);
          else el('btn-sr-'+action).click();
          if (action==='reveal') el('btn-sr-reveal').scrollIntoView({block:'nearest'});
          if (action==='jump') el('sr-jump-grid').querySelector('[data-sr-idx="'+srIndex+'"]')?.focus();
        }
      });
      return {refresh, clear:()=>{draft='';}, active:()=>enabled, checkKey:key=>normalize(key)===(enabled?keys.check:'Enter')};
    })();

    function renderStudyJumpGrid() {
      const grid = document.getElementById('sr-jump-grid');
      let okCnt = 0, errCnt = 0;
      grid.innerHTML = srDeck.questions.map((q, i) => {
        const chk = srChecked[i];
        let bg = 'var(--study-surface-2)';
        let col = 'var(--study-text)';
        if (chk === 'CORRECT') { bg = 'var(--study-correct-bg)'; col = 'var(--study-correct)'; okCnt++; }
        else if (chk === 'INCORRECT') { bg = 'var(--study-wrong-bg)'; col = 'var(--study-wrong)'; errCnt++; }
        const ring = i === srIndex ? 'outline:2px solid var(--study-accent);outline-offset:1px;' : '';
        const starred = isStudyStarred(q);
        const starDot = starred ? '<span class="absolute -top-1 -right-1 text-[9px] text-amber-400 leading-none">&#9733;</span>' : '';
        return `<button type="button" data-sr-idx="${i}" class="sr-jump-btn relative h-9 w-full rounded-lg text-xs font-extrabold transition hover:opacity-90" style="background:${bg};color:${col};${ring}">${i + 1}${starDot}</button>`;
      }).join('');
      const leftCnt = Math.max(0, srDeck.questions.length - okCnt - errCnt);
      const okEl = document.getElementById('sr-stat-ok');
      const errEl = document.getElementById('sr-stat-err');
      const leftEl = document.getElementById('sr-stat-left');
      if (okEl) okEl.textContent = okCnt;
      if (errEl) errEl.textContent = errCnt;
      if (leftEl) leftEl.textContent = leftCnt;
      grid.querySelectorAll('.sr-jump-btn').forEach(b => {
        b.addEventListener('click', () => {
          srIndex = Number(b.dataset.srIdx);
          srRevealStage = 0;
          srStepCursor = 0;
          saveCurrentStudySessionProgress();
          renderStudyRunnerQuestion();
          if (window.innerWidth < 1024) toggleStudyPalette(false);
        });
      });
    }

    function evaluateCurrentStudyQuestion(resp) {
      const q = srDeck.questions[srIndex];
      if (!q) return;
      if (resp === null || resp === undefined || String(resp).trim() === '') return;
      if(q.type==='numerical'&&!Number.isFinite(Number(resp)))return showToast('Enter a complete number.','error');
      const ok = isResponseCorrect(q, resp, 0.02);
      runnerKeys.clear();
      srResponses[srIndex] = resp;
      srChecked[srIndex] = ok ? 'CORRECT' : 'INCORRECT';
      srQTimerFrozen = true;
      srTimes[srIndex] = srQElapsedSec;
      stopStudyQuestionTimer();
      const qh = hashStudyQuestion(q);
      const sMeta = getStudyMeta();
      const previous = sMeta.practiced[qh];
      const reviewedAt = Math.max(Date.now(), Number(previous?.updatedAt || 0) + 1);
      sMeta.practiced[qh] = {
        correct: ok, response: resp, everWrong: !ok || previous?.correct === false || !!previous?.everWrong, updatedAt: reviewedAt
      };
      // A correct answer completes the review without scheduling another one.
      // Only explicit Re-do / Shaky / Got It actions create future reviews.
      const review = sMeta.leitner[qh];
      if (ok && isActiveStudyLeitner(review)) {
        sMeta.leitner[qh] = clearedStudyLeitnerEntry(Math.max(reviewedAt, Number(review.updatedAt || 0) + 1));
        srLeitnerSession[srIndex] = 0;
      } else if (!ok && review?.cleared && srLeitnerSession[srIndex] === 0) {
        // If the answer is changed back to incorrect during this same review,
        // keep the question pending instead of incorrectly treating it as done.
        sMeta.leitner[qh] = makeStudyLeitnerEntry(1, reviewedAt);
        sMeta.leitner[qh].updatedAt = Math.max(reviewedAt, Number(review.updatedAt || 0) + 1);
        srLeitnerSession[srIndex] = 1;
      }
      if (ok) {
        const wasUnresolved = !sMeta.resolvedMistakes[qh]?.resolved;
        sMeta.resolvedMistakes[qh] = { resolved: true, updatedAt: reviewedAt };
        if (wasUnresolved && srDeck.deckKey === 'smart:mistakes') {
          showToast('Mistake corrected! Removed from Mistakes queue.', 'success');
        }
      } else if (sMeta.resolvedMistakes[qh]?.resolved) {
        sMeta.resolvedMistakes[qh] = { resolved: false, updatedAt: reviewedAt };
      }
      writeStudyMeta(sMeta);
      scheduleAutoCloudSync();
      recordDailySolve(qh);
      // Keep duplicate copies in a merged pack consistent before saving the cursor.
      if (srDeck.deckKey) srDeck.questions.forEach((other, i) => {
        if (i === srIndex || hashStudyQuestion(other) !== qh) return;
        srChecked[i] = srChecked[srIndex];
        srResponses[i] = resp;
        if (ok) srLeitnerSession[i] = 0;
      });
      saveCurrentStudySessionProgress();
      syncStudySnapshots(Object.values(getStudyPacks()), Object.values(getSavedStore()), sMeta, qh);
      if (navigator.vibrate) navigator.vibrate(ok ? 12 : [20, 30, 20]);
      renderStudyRunnerQuestion();
      if (runnerKeys.active()) document.getElementById('sr-check-feedback').scrollIntoView({block:'nearest'});
    }

    function renderStudyRunnerQuestion() {
      const q = srDeck.questions[srIndex];
      if (!q) return;
      const total = srDeck.questions.length;
      document.getElementById('sr-q-counter').textContent = `${srIndex + 1}/${total}`;
      document.getElementById('sr-progress-bar').style.width = `${Math.round(((srIndex + 1) / total) * 100)}%`;
      document.getElementById('sr-q-badge').textContent = `Q${srIndex + 1}`;
      document.getElementById('sr-q-subject').textContent = q.subject || 'JEE';
      document.getElementById('sr-q-topic').textContent = q.topic || 'General';
      document.getElementById('btn-sr-next').innerHTML = srIndex === total - 1 ? 'Finish &#10003;' : 'Next &rarr;';

      // Sync text rough-work pad for this question
      const padTa = document.getElementById('sr-pad-textarea');
      if (padTa) padTa.value = srPadNotes[srIndex] || '';

      // Star button
      const starred = isStudyStarred(q);
      const starBtn = document.getElementById('btn-sr-star');
      starBtn.innerHTML = starred ? '&#9733;' : '&#9734;';
      starBtn.style.background = starred ? '#f59e0b' : '';
      starBtn.style.color = starred ? '#0f172a' : '';

      // Leitner badge
      const lt = getStudyLeitner(q);
      const ltBadge = document.getElementById('sr-leitner-badge');
      if (lt) {
        ltBadge.classList.remove('hidden');
        if (lt.box === 1) { ltBadge.textContent = 'Re-do'; ltBadge.style.background = 'var(--study-wrong-bg)'; ltBadge.style.color = 'var(--study-wrong)'; }
        else if (lt.box === 2) { ltBadge.textContent = 'Shaky'; ltBadge.style.background = 'var(--study-warn-bg)'; ltBadge.style.color = 'var(--study-warn)'; }
        else { ltBadge.textContent = 'Mastered'; ltBadge.style.background = 'var(--study-correct-bg)'; ltBadge.style.color = 'var(--study-correct)'; }
      } else {
        ltBadge.classList.add('hidden');
      }

      // Trap note
      const note = getStudyTrapNote(q);
      document.getElementById('sr-trap-input').value = note;
      const trapBanner = document.getElementById('sr-trap-banner');
      if (note) {
        trapBanner.classList.remove('hidden');
        document.getElementById('sr-trap-banner-text').textContent = `Trap: ${note}`;
      } else {
        trapBanner.classList.add('hidden');
      }

      // Stem + visuals
      const stemEl = document.getElementById('sr-q-stem');
      let stemHtml = `<div class="whitespace-pre-line">${formatRichText(q.question)}</div>`;
      stemHtml += renderStudyQuestionVisuals(q);
      stemEl.innerHTML = stemHtml;

      // Options (Instant Evaluation on Tap!) or Numerical Input
      const optEl = document.getElementById('sr-options-area');
      const curVal = srResponses[srIndex] ?? null;
      const checkedState = srChecked[srIndex] || null;

      if (String(q.type || '').toLowerCase() === 'mcq' && Array.isArray(q.options)) {
        const hasVisualOpt = q.options.some(o => o && typeof o === 'object' && (o.smiles || o.svg || o.image));
        optEl.innerHTML = `<div class="${hasVisualOpt ? 'grid grid-cols-1 sm:grid-cols-2 gap-2' : 'space-y-2'}">` +
          q.options.map((opt, idx) => {
            const val = String(idx + 1);
            const isSelected = String(curVal) === val;
            const isTrueAns = Number(val) === Number(q.answer);
            let bg = 'var(--study-surface)';
            let bd = 'var(--study-border)';
            let badgeBg = 'var(--study-surface-2)';
            let badgeCol = 'var(--study-text)';
            let mark = String(idx + 1);

            if (checkedState) {
              if (isTrueAns) {
                bg = 'var(--study-correct-bg)'; bd = 'var(--study-correct)';
                badgeBg = 'var(--study-correct)'; badgeCol = '#ffffff'; mark = '✓';
              } else if (isSelected && !isTrueAns) {
                bg = 'var(--study-wrong-bg)'; bd = 'var(--study-wrong)';
                badgeBg = 'var(--study-wrong)'; badgeCol = '#ffffff'; mark = '✗';
              }
            } else if (isSelected) {
              bg = 'var(--study-accent-soft)'; bd = 'var(--study-accent)';
              badgeBg = 'var(--study-accent)'; badgeCol = '#ffffff';
            }

            const optHtml = renderStudyOptionHtml(opt, idx + 1);
            return `
              <div role="button" tabindex="0" data-sr-opt="${val}" class="sr-opt-btn cursor-pointer w-full text-left p-3 rounded-xl border transition flex items-start gap-2.5 hover:brightness-105" style="background:${bg};border-color:${bd}">
                <span class="w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5" style="background:${badgeBg};color:${badgeCol}">${mark}</span>
                <div class="flex-1 min-w-0 text-sm">${optHtml}</div>
              </div>`;
          }).join('') + `</div>`;

        optEl.querySelectorAll('.sr-opt-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            if (e.target.closest('.diagram-zoom-btn')) return;
            evaluateCurrentStudyQuestion(btn.dataset.srOpt);
          });
          btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              evaluateCurrentStudyQuestion(btn.dataset.srOpt);
            }
          });
        });
      } else {
        optEl.innerHTML = `
          <div class="flex items-center gap-2 max-w-sm">
            <input id="sr-num-input" type="text" inputmode="decimal" value="${escapeHtml(curVal ?? '')}" placeholder="Type numerical answer..." class="flex-1 px-3 py-2 rounded-xl border font-mono text-sm font-bold outline-none" style="background:var(--study-bg);border-color:var(--study-border);color:var(--study-text)" />
            <button id="btn-sr-num-submit" type="button" class="px-3.5 py-2 rounded-xl study-btn-primary text-xs font-extrabold shrink-0">Verify &crarr;</button>
          </div>`;
        const numIn = document.getElementById('sr-num-input');
        const subBtn = document.getElementById('btn-sr-num-submit');
        numIn.addEventListener('input', () => { srResponses[srIndex] = numIn.value.trim(); });
        numIn.addEventListener('keydown', (e) => { if (runnerKeys.checkKey(e.key) && !e.isComposing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); if (!e.repeat) evaluateCurrentStudyQuestion(numIn.value.trim()); } });
        subBtn.addEventListener('click', () => evaluateCurrentStudyQuestion(numIn.value.trim()));
      }

      // Instant Feedback Banner
      const fb = document.getElementById('sr-check-feedback');
      if (checkedState === 'CORRECT') {
        fb.classList.remove('hidden');
        fb.style.background = 'var(--study-correct-bg)';
        fb.style.color = 'var(--study-correct)';
        fb.style.borderColor = 'var(--study-correct)';
        fb.innerHTML = `&#10003; Correct! (${formatMMSS(srTimes[srIndex] || 0)}) &bull; Answer: ${escapeHtml(String(q.answer))}${srLeitnerSession[srIndex] === 0 && !lt ? ' &bull; Review cleared' : ''}`;
      } else if (checkedState === 'INCORRECT') {
        fb.classList.remove('hidden');
        fb.style.background = 'var(--study-wrong-bg)';
        fb.style.color = 'var(--study-wrong)';
        fb.style.borderColor = 'var(--study-wrong)';
        fb.innerHTML = `&#10007; Incorrect (Your ans: ${escapeHtml(String(curVal ?? "unavailable"))}) &bull; Correct: ${escapeHtml(String(q.answer))}`;
      } else {
        fb.classList.add('hidden');
      }

      runnerKeys.refresh();
      studyTools.showQuestion(q, checkedState);
      renderStudyRevealBox(q);
      renderStudyJumpGrid();
      startStudyQuestionTimer();

      renderMath(stemEl);
      renderMath(optEl);
      if (typeof renderSmilesInElement === 'function') {
        renderSmilesInElement(stemEl);
        renderSmilesInElement(optEl);
      }
    }

    function renderStudyRevealBox(q) {
      const box = document.getElementById('sr-reveal-box');
      const hintSec = document.getElementById('sr-hint-section');
      const stepSec = document.getElementById('sr-step-section');
      const revealBtn = document.getElementById('btn-sr-reveal');
      const steps = splitSolutionSteps(q.solution);

      if (srRevealStage === 0) {
        box.classList.add('hidden');
        hintSec.classList.add('hidden');
        stepSec.classList.add('hidden');
        revealBtn.innerHTML = '&#128161; Formula Hint';
        return;
      }

      box.classList.remove('hidden');
      hintSec.classList.remove('hidden');
      document.getElementById('sr-hint-content').innerHTML = q.keyFormula
        ? formatRichText(q.keyFormula)
        : '<span class="study-muted italic">No separate formula hint — tap again for Step 1.</span>';

      if (srRevealStage === 1) {
        stepSec.classList.add('hidden');
        revealBtn.innerHTML = steps.length > 1 ? '&#129692; Next Step' : '&#128214; Full Solution';
      } else if (srRevealStage === 2) {
        stepSec.classList.remove('hidden');
        const shown = steps.slice(0, srStepCursor);
        document.getElementById('sr-step-content').innerHTML = shown.map(s => `<div class="p-2.5 rounded-lg study-surface border">${formatRichText(s)}</div>`).join('');
        revealBtn.innerHTML = srStepCursor < steps.length ? `&#129692; Step ${srStepCursor}/${steps.length}` : '&#128214; Full Solution';
      } else {
        stepSec.classList.remove('hidden');
        let solHtml = steps.map(s => `<div class="p-2.5 rounded-lg study-surface border">${formatRichText(s)}</div>`).join('');
        solHtml += renderStudySolutionVisuals(q);
        document.getElementById('sr-step-content').innerHTML = solHtml || '<span class="study-muted">No solution provided.</span>';
        revealBtn.innerHTML = '&#128065; Hide Solution';
      }
      renderMath(box);
      if (typeof renderSmilesInElement === 'function') renderSmilesInElement(box);
    }

    function openStudyDebriefModal() {
      stopStudyQuestionTimer();
      const total = srDeck.questions.length;
      let correct = 0, attempted = 0, totalT = 0, slow = 0;
      let redo = 0, shaky = 0, gotit = 0;
      const retryQs = [];

      srDeck.questions.forEach((q, i) => {
        const st = srChecked[i];
        const t = srTimes[i] || 0;
        if (st) { attempted++; totalT += t; if (t > 150) slow++; }
        if (st === 'CORRECT') correct++;
        const lt = srLeitnerSession[i];
        if (lt === 1) redo++;
        else if (lt === 2) shaky++;
        else if (lt === 3) gotit++;
        if (st === 'INCORRECT' || lt === 1) retryQs.push(q);
      });

      const acc = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const avg = attempted > 0 ? Math.round(totalT / attempted) : 0;
      document.getElementById('debrief-subtitle').textContent = `${srDeck.title} (${attempted}/${total} attempted)`;
      document.getElementById('debrief-acc').textContent = `${acc}%`;
      document.getElementById('debrief-avg-time').textContent = `${avg}s`;
      document.getElementById('debrief-slow').textContent = String(slow);
      document.getElementById('debrief-leitner-row').textContent = `${redo} Re-do · ${shaky} Shaky · ${gotit} Got It`;

      const retryBtn = document.getElementById('btn-debrief-retry');
      if (retryQs.length > 0) {
        retryBtn.classList.remove('hidden');
        retryBtn.innerHTML = `&#128257; Retry ${retryQs.length} Missed / Re-do Now`;
        retryBtn.onclick = () => {
          document.getElementById('study-debrief-modal').classList.add('hidden');
          startStudyRunnerDeck({
          title: `Retry: ${srDeck.title}`,
          subtitle: `${retryQs.length} Missed / Re-do Questions`,
          questions: retryQs
          });
        };
      } else {
        retryBtn.classList.add('hidden');
      }
      document.getElementById('study-debrief-modal').classList.remove('hidden');
      if (runnerKeys.active()) document.getElementById('btn-debrief-hub').focus();
    }

    // Touch Swipe Gesture Support (Left/Right on Question Card & Flashcard)
    function attachHorizontalSwipe(el, onLeft, onRight) {
      if (!el) return;
      let sx = 0, sy = 0, tracking = false;
      el.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        if (e.target.closest('input, textarea, select, canvas')) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        tracking = true;
      }, { passive: true });
      el.addEventListener('touchend', (e) => {
        if (!tracking) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) onLeft();
          else onRight();
        }
      }, { passive: true });
    }

    // Rough-Work Pad (Text Mode + Draw Canvas Mode)
    function setPadMode(mode) {
      srPadMode = mode;
      const isText = mode === 'text';
      document.getElementById('sr-pad-text-wrap').classList.toggle('hidden', !isText);
      document.getElementById('sr-pad-draw-wrap').classList.toggle('hidden', isText);
      document.getElementById('pad-draw-tools').classList.toggle('hidden', isText);
      document.getElementById('btn-pad-mode-text').className = isText
        ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold study-btn-primary'
        : 'px-2.5 py-1 rounded-lg text-[11px] font-bold study-surface-2 border';
      document.getElementById('btn-pad-mode-draw').className = !isText
        ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold study-btn-primary'
        : 'px-2.5 py-1 rounded-lg text-[11px] font-bold study-surface-2 border';
      if (!isText && typeof window._resizeStudyPad === 'function') {
        setTimeout(() => window._resizeStudyPad(), 40);
      }
    }

    function initScratchpadCanvas() {
      const canvas = document.getElementById('sr-scratchpad-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let drawing = false;
      let lastX = 0, lastY = 0;

      function resizePad() {
        const rect = canvas.parentElement.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const img = canvas.width > 0 && canvas.height > 0 ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
        canvas.width = rect.width;
        canvas.height = rect.height;
        if (img) ctx.putImageData(img, 0, 0);
      }

      canvas.addEventListener('pointerdown', (e) => {
        if (canvas.width === 0) resizePad();
        drawing = true;
        canvas.setPointerCapture(e.pointerId);
        const r = canvas.getBoundingClientRect();
        lastX = e.clientX - r.left;
        lastY = e.clientY - r.top;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!drawing) return;
        const r = canvas.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        if (srPadTool === 'eraser') {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.lineWidth = 18;
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#e4ede8' : '#1b2a24';
          ctx.lineWidth = 2.2;
        }
        ctx.lineCap = 'round';
        ctx.stroke();
        lastX = x; lastY = y;
      });
      const stopDraw = () => { drawing = false; };
      canvas.addEventListener('pointerup', stopDraw);
      canvas.addEventListener('pointercancel', stopDraw);

      document.getElementById('btn-pad-mode-text').addEventListener('click', () => setPadMode('text'));
      document.getElementById('btn-pad-mode-draw').addEventListener('click', () => setPadMode('draw'));
      document.getElementById('btn-pad-pen').addEventListener('click', () => { srPadTool = 'pen'; });
      document.getElementById('btn-pad-eraser').addEventListener('click', () => { srPadTool = 'eraser'; });
      document.getElementById('btn-pad-clear').addEventListener('click', () => {
        if (srPadMode === 'text') {
          const ta = document.getElementById('sr-pad-textarea');
          ta.value = '';
          srPadNotes[srIndex] = '';
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      });
      document.getElementById('btn-pad-translucent').addEventListener('click', () => {
        srPadTranslucent = !srPadTranslucent;
        document.getElementById('sr-scratchpad-panel').classList.toggle('study-scratchpad-translucent', srPadTranslucent);
      });
      document.getElementById('btn-pad-close').addEventListener('click', () => toggleScratchpad(false));

      const padTa = document.getElementById('sr-pad-textarea');
      padTa.addEventListener('input', () => { srPadNotes[srIndex] = padTa.value; saveCurrentStudySessionProgress(); });
      document.querySelectorAll('.pad-sym-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sym = btn.textContent;
          const start = padTa.selectionStart ?? padTa.value.length;
          const end = padTa.selectionEnd ?? padTa.value.length;
          padTa.value = padTa.value.slice(0, start) + sym + padTa.value.slice(end);
          srPadNotes[srIndex] = padTa.value;
          padTa.focus();
          padTa.setSelectionRange(start + sym.length, start + sym.length);
        });
      });

      window._resizeStudyPad = resizePad;
    }

    let srPaletteOpen = false;

    function updateStudyRunnerLayout() {
      const palette = document.getElementById('sr-jump-drawer');
      const backdrop = document.getElementById('sr-jump-backdrop');
      const pad = document.getElementById('sr-scratchpad-panel');
      const mainCol = document.getElementById('sr-main-col');
      if (!palette || !pad || !mainCol) return;
      palette.classList.toggle('hidden', !srPaletteOpen);
      if (backdrop) backdrop.classList.toggle('hidden', !srPaletteOpen);
      pad.classList.toggle('hidden', !srPadOpen);
      mainCol.classList.remove('lg:col-span-12', 'lg:col-span-9', 'lg:col-span-7');
      if (srPadOpen) mainCol.classList.add('lg:col-span-7');
      else if (srPaletteOpen) mainCol.classList.add('lg:col-span-9');
      else mainCol.classList.add('lg:col-span-12');
    }

    function toggleStudyPalette(forceState = null) {
      srPaletteOpen = forceState !== null ? forceState : !srPaletteOpen;
      if (srPaletteOpen && srPadOpen) srPadOpen = false;
      updateStudyRunnerLayout();
    }

    function toggleScratchpad(forceState = null) {
      srPadOpen = forceState !== null ? forceState : !srPadOpen;
      if (srPadOpen && srPaletteOpen) srPaletteOpen = false;
      updateStudyRunnerLayout();
      if (srPadOpen && srPadMode === 'draw' && typeof window._resizeStudyPad === 'function') {
        setTimeout(() => window._resizeStudyPad(), 40);
      }
    }

    // -----------------------------------------------------------------------
    // TRAP & FORMULA RECALL SHEET (MULTI-CATEGORY + CHAPTER + SEARCH)
    // -----------------------------------------------------------------------
    let trapSheetSub = 'ALL';
    let trapSheetCat = 'ALL';

    function renderTrapsRecallSheet() {
      const listEl = document.getElementById('study-traps-list');
      const chapEl = document.getElementById('traps-chapter-select');
      const searchQ = (document.getElementById('traps-search-input')?.value || '').trim().toLowerCase();
      const pools = collectAllStudyAndMockQuestions();

      const baseItems = pools.allCombined.filter(item => {
        const q = item.q;
        const trap = (getStudyTrapNote(q) || item.mockNote || '').trim();
        const formula = (q.keyFormula || '').trim();
        if (!trap && !formula) return false;
        if (trapSheetSub !== 'ALL' && !(q.subject || '').toLowerCase().includes(trapSheetSub.toLowerCase().slice(0, 4))) return false;
        if (trapSheetCat === 'MY_TRAPS' && !trap) return false;
        if (trapSheetCat === 'FORMULAS' && !formula) return false;
        if (trapSheetCat === 'STARRED' && !(isStudyStarred(q) || item.mockStarred)) return false;
        if (trapSheetCat === 'ORGANIC') {
          const isOrg = (q.subject || '').toLowerCase().includes('chem') && (q.reactionScheme || q.smiles || (q.molecules && q.molecules.length) || String(q.question + ' ' + formula).includes('\ce{'));
          if (!isOrg) return false;
        }
        return true;
      });

      // Dynamically populate Chapters dropdown for current subject/category
      const chapters = [...new Set(baseItems.map(i => (i.q.topic || 'General').trim()))].sort();
      const prevChap = chapEl ? chapEl.value : 'ALL';
      if (chapEl) {
        chapEl.innerHTML = `<option value="ALL">All Chapters (${chapters.length})</option>` +
          chapters.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        if (chapters.includes(prevChap)) chapEl.value = prevChap;
      }
      const activeChap = chapEl ? chapEl.value : 'ALL';

      const items = baseItems.filter(item => {
        const q = item.q;
        if (activeChap !== 'ALL' && (q.topic || 'General').trim() !== activeChap) return false;
        if (searchQ) {
          const trap = (getStudyTrapNote(q) || item.mockNote || '').toLowerCase();
          const formula = (q.keyFormula || '').toLowerCase();
          const topic = (q.topic || '').toLowerCase();
          const stem = (q.question || '').toLowerCase();
          if (!trap.includes(searchQ) && !formula.includes(searchQ) && !topic.includes(searchQ) && !stem.includes(searchQ)) return false;
        }
        return true;
      });

      const cntBadge = document.getElementById('traps-count-badge');
      if (cntBadge) cntBadge.textContent = `${items.length}`;

      if (items.length === 0) {
        listEl.innerHTML = `<div class="py-10 text-center text-xs study-muted">No traps or formulas match this filter.</div>`;
        return;
      }

      listEl.innerHTML = items.slice(0, 100).map((item, idx) => {
        const trap = (getStudyTrapNote(item.q) || item.mockNote || '').trim();
        const formula = (item.q.keyFormula || '').trim();
        const isStar = isStudyStarred(item.q) || item.mockStarred;
        return `
          <div class="study-surface border rounded-xl p-3 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold study-surface-2 shrink-0">${escapeHtml(item.q.subject || 'JEE')}</span>
                <span class="text-xs font-bold truncate">${escapeHtml(item.q.topic || 'General')}</span>
                ${isStar ? '<span class="text-amber-400 text-xs shrink-0">&#9733;</span>' : ''}
              </div>
              <button type="button" data-trap-jump="${idx}" class="trap-jump-btn px-2 py-0.5 rounded-md study-btn-primary text-[10px] font-extrabold shrink-0">Practice &nearr;</button>
            </div>
            ${trap ? `<div class="text-xs font-bold px-2.5 py-1.5 rounded-lg" style="background:var(--study-warn-bg);color:var(--study-warn)">&#9888;&#65039; ${escapeHtml(trap)}</div>` : ''}
            ${formula ? `<div class="text-xs leading-relaxed study-muted">${formatRichText(formula)}</div>` : ''}
          </div>`;
      }).join('');

      listEl.querySelectorAll('.trap-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = items[Number(btn.dataset.trapJump)];
          if (!picked) return;
          document.getElementById('study-traps-sheet').classList.add('hidden');
          startStudyRunnerDeck({
            title: `Recall: ${picked.q.topic || picked.q.subject}`,
            subtitle: 'Opened from Trap & Formula Sheet',
            questions: [picked.q]
          });
        });
      });
      renderMath(listEl);
    }

    // -----------------------------------------------------------------------
    // EMBEDDED STUDY FLASHCARDS STUDIO
    // -----------------------------------------------------------------------
    let sfcDeck = [];
    let sfcIndex = 0;
    let sfcFlipped = false;
    let sfcMasteredSession = 0;
    let sfcOverrideDeck = null;

    function rebuildStudyFlashcards() {
      const srcEl = document.getElementById('sfc-source-filter');
      const subEl = document.getElementById('sfc-subject-filter');
      const src = srcEl.value;
      const pools = collectAllStudyAndMockQuestions();

      let base = [];
      if (sfcOverrideDeck) {
        base = sfcOverrideDeck;
        sfcOverrideDeck = null;
      } else if (src === 'DUE_STARRED') {
        const seen = new Set();
        [...pools.dueList, ...pools.starredList].forEach(c => { if (!seen.has(c.hash)) { seen.add(c.hash); base.push(c); } });
      } else if (src === 'STUDY_PACKS') {
        base = pools.allCombined.filter(c => c.origin === 'study');
      } else if (src === 'MOCK_MISTAKES') {
        base = pools.mistakes.filter(m => !m.resolved);
      } else if (src === 'ORGANIC_REAGENTS') {
        base = pools.allCombined.filter(c => {
          const q = c.q;
          return (q.subject || '').toLowerCase().includes('chem') && (q.reactionScheme || q.smiles || (q.molecules && q.molecules.length) || String(q.question + ' ' + q.keyFormula).includes('\ce{'));
        });
      } else if (src === 'CURRENT_TEST') {
        base = activeTest ? activeTest.questions.map(q => ({ q, hash: hashStudyQuestion(q), sourceTitle: activeTest.meta.title })) : pools.allCombined;
      } else {
        base = pools.allCombined;
      }

      const subs = [...new Set(base.map(c => c.q.subject).filter(Boolean))];
      const prevSub = subEl.value;
      subEl.innerHTML = `<option value="ALL">All Subjects</option>` + subs.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
      if (subs.includes(prevSub)) subEl.value = prevSub;

      sfcDeck = base.filter(c => subEl.value === 'ALL' || c.q.subject === subEl.value);
      sfcIndex = 0;
      sfcFlipped = false;
      renderStudyFlashcard();
    }

    function renderStudyFlashcard() {
      const emptyEl = document.getElementById('sfc-empty-state');
      const stageEl = document.getElementById('sfc-stage');
      document.getElementById('sfc-gotit-badge').textContent = `Mastered: ${sfcMasteredSession}`;

      if (sfcDeck.length === 0) {
        document.getElementById('sfc-counter').textContent = '0 / 0';
        emptyEl.classList.remove('hidden');
        stageEl.classList.add('hidden');
        return;
      }
      emptyEl.classList.add('hidden');
      stageEl.classList.remove('hidden');

      const card = sfcDeck[sfcIndex];
      const q = card.q;
      document.getElementById('sfc-counter').textContent = `${sfcIndex + 1} / ${sfcDeck.length}`;
      document.getElementById('sfc-meta-badge').textContent = `${q.subject || ''} • ${q.topic || 'General'}`;
      document.getElementById('sfc-source-label').textContent = card.sourceTitle || '';

      const starred = isStudyStarred(q);
      const starBtn = document.getElementById('btn-sfc-star');
      starBtn.innerHTML = starred ? '&#9733; Starred' : '&#9734; Star';
      starBtn.style.background = starred ? 'var(--study-warn-bg)' : 'var(--study-surface-2)';
      starBtn.style.color = starred ? 'var(--study-warn)' : 'var(--study-text)';

      const bodyEl = document.getElementById('sfc-body');
      const sideBadge = document.getElementById('sfc-side-badge');
      if (!sfcFlipped) {
        sideBadge.textContent = 'Front • Question';
        let htmlFront = `<div class="whitespace-pre-line font-medium">${formatRichText(q.question)}</div>`;
        htmlFront += renderStudyQuestionVisuals(q);
        bodyEl.innerHTML = htmlFront;
      } else {
        sideBadge.textContent = 'Back • Formula & Solution';
        const trap = getStudyTrapNote(q) || card.mockNote || '';
        let htmlBack = '';
        if (q.keyFormula) {
          htmlBack += `<div class="p-3 rounded-xl border" style="background:var(--study-warn-bg);border-color:var(--study-border)"><div class="text-[10px] font-extrabold uppercase" style="color:var(--study-warn)">Key Formula / Reagent</div><div class="mt-1 font-semibold">${formatRichText(q.keyFormula)}</div></div>`;
        }
        htmlBack += `<div class="p-3 rounded-xl border font-extrabold" style="background:var(--study-correct-bg);color:var(--study-correct);border-color:var(--study-border)">Answer: ${escapeHtml(String(q.answer))}</div>`;
        if (trap) {
          htmlBack += `<div class="p-2.5 rounded-xl border text-xs font-semibold" style="background:var(--study-surface-2);border-color:var(--study-border)">&#9888;&#65039; Trap Note: ${escapeHtml(trap)}</div>`;
        }
        if (q.solution) {
          htmlBack += `<div class="text-xs sm:text-sm whitespace-pre-line leading-relaxed">${formatRichText(q.solution)}</div>`;
        }
        htmlBack += renderStudySolutionVisuals(q);
        bodyEl.innerHTML = htmlBack;
      }
      renderMath(bodyEl);
      if (typeof renderSmilesInElement === 'function') renderSmilesInElement(bodyEl);
    }

    // Wire All Study Mode Event Listeners
    document.getElementById('btn-open-study-hub').addEventListener('click', () => openStudyHub('library'));
    document.getElementById('btn-launcher-study-link').addEventListener('click', () => openStudyHub('library'));
    document.getElementById('btn-study-back-mock').addEventListener('click', () => { stopStudyQuestionTimer(); renderSavedTestsList(); switchView('view-launcher'); });
    document.getElementById('btn-study-cloud-sync').addEventListener('click', () => {
      const cfg = getCloudConfig();
      if (!cfg.token) openCloudSyncModal();
      else syncWithCloud({ mode: 'merge', silent: false });
    });
    document.getElementById('btn-study-open-prompts').addEventListener('click', () => { switchPromptTab('study'); schemaModal.classList.remove('hidden'); });

    // Study Timer Listeners
    document.getElementById('btn-study-timer-toggle').addEventListener('click', () => {
      document.getElementById('study-timer-drawer').classList.toggle('hidden');
    });
    document.querySelectorAll('.study-tm-mode').forEach(btn => {
      btn.addEventListener('click', () => setStudyTimerMode(btn.dataset.timerMode));
    });
    document.getElementById('btn-study-timer-start').addEventListener('click', toggleStudyTimerRun);
    document.getElementById('btn-study-timer-reset').addEventListener('click', () => setStudyTimerMode(studyTimerMode));

    // Daily Goal & 10-Q Sprint Listeners
    document.getElementById('btn-10q-sprint').addEventListener('click', () => {
      const pools = collectAllStudyAndMockQuestions();
      let src = pools.mistakes.filter(m => !m.resolved);
      if (!src.length) src = [...pools.allCombined];
      for (let i = src.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [src[i], src[j]] = [src[j], src[i]];
      }
      const picked = src.slice(0, 10).map(x => x.q);
      startStudyRunnerDeck({ title: '⚡ 10-Q Mistake Sprint', subtitle: 'Quick Daily Revision Sprint', questions: picked });
    });

    // Traps Recall Sheet Listeners
    const trapsSheet = document.getElementById('study-traps-sheet');
    document.getElementById('btn-study-open-traps').addEventListener('click', () => { renderTrapsRecallSheet(); trapsSheet.classList.remove('hidden'); });
    document.getElementById('btn-close-traps-sheet').addEventListener('click', () => trapsSheet.classList.add('hidden'));
    trapsSheet.addEventListener('click', (e) => { if (e.target === trapsSheet) trapsSheet.classList.add('hidden'); });
    document.querySelectorAll('.trap-cat-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        trapSheetCat = btn.dataset.trapCat;
        document.querySelectorAll('.trap-cat-pill').forEach(b => {
          b.className = b === btn
            ? 'trap-cat-pill px-2.5 py-1 rounded-lg text-[11px] font-extrabold study-btn-primary shrink-0'
            : 'trap-cat-pill px-2.5 py-1 rounded-lg text-[11px] font-bold study-surface border shrink-0';
        });
        renderTrapsRecallSheet();
      });
    });
    document.querySelectorAll('.trap-sub-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        trapSheetSub = btn.dataset.trapSub;
        document.querySelectorAll('.trap-sub-pill').forEach(b => {
          b.className = b === btn
            ? 'trap-sub-pill px-2.5 py-1 rounded-lg text-[11px] font-extrabold study-btn-primary shrink-0'
            : 'trap-sub-pill px-2.5 py-1 rounded-lg text-[11px] font-bold study-surface border shrink-0';
        });
        renderTrapsRecallSheet();
      });
    });
    document.getElementById('traps-chapter-select').addEventListener('change', renderTrapsRecallSheet);
    document.getElementById('traps-search-input').addEventListener('input', renderTrapsRecallSheet);

    document.getElementById('study-tab-revision').addEventListener('click', () => switchStudyTab('revision'));
    document.getElementById('study-tab-library').addEventListener('click', () => switchStudyTab('library'));
    document.getElementById('study-tab-flashcards').addEventListener('click', () => switchStudyTab('flashcards'));

    document.getElementById('study-subject-pills').querySelectorAll('.study-sub-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        studySubFilter = btn.dataset.studySub;
        document.getElementById('study-subject-pills').querySelectorAll('.study-sub-pill').forEach(b => {
          b.className = b === btn
            ? 'study-sub-pill px-3 py-1 rounded-lg text-xs font-extrabold study-btn-primary shrink-0 transition'
            : 'study-sub-pill px-3 py-1 rounded-lg text-xs font-bold study-surface-2 shrink-0 transition';
        });
        renderStudyHub();
      });
    });
    document.getElementById('study-search-input').addEventListener('input', renderStudyHub);

    document.getElementById('btn-smart-due').addEventListener('click', () => {
      const p = collectAllStudyAndMockQuestions().dueList;
      startStudyRunnerDeck({ title: 'Due Today (Leitner)', subtitle: `${p.length} Questions Due`, questions: p.map(x => x.q) });
    });
    document.getElementById('btn-smart-starred').addEventListener('click', () => {
      const p = collectAllStudyAndMockQuestions().starredList;
      startStudyRunnerDeck({ title: '★ Starred Questions', subtitle: `${p.length} Bookmarked`, questions: p.map(x => x.q) });
    });
    // Import / Use Mock Modal Listeners
    document.getElementById('btn-study-add-pack').addEventListener('click', () => { switchStudyImportTab('json'); studyImportModal.classList.remove('hidden'); });
    document.getElementById('btn-study-use-mock').addEventListener('click', () => { switchStudyImportTab('mock'); studyImportModal.classList.remove('hidden'); });
    document.getElementById('btn-close-study-import').addEventListener('click', () => studyImportModal.classList.add('hidden'));
    studyImportModal.addEventListener('click', (e) => { if (e.target === studyImportModal) studyImportModal.classList.add('hidden'); });
    document.getElementById('study-imp-tab-json').addEventListener('click', () => switchStudyImportTab('json'));
    document.getElementById('study-imp-tab-mock').addEventListener('click', () => switchStudyImportTab('mock'));

    const studyDropzone = document.getElementById('study-dropzone');
    const studyFileIn = document.getElementById('study-json-file-input');
    studyDropzone.addEventListener('click', () => studyFileIn.click());
    studyFileIn.addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => importStudyPackFromText(ev.target.result);
      r.readAsText(f);
      studyFileIn.value = '';
    });
    document.getElementById('btn-study-load-pasted').addEventListener('click', () => importStudyPackFromText(document.getElementById('study-json-paste').value));

    // Runner Navigation & Controls
    document.getElementById('btn-sr-back').addEventListener('click', () => { stopStudyQuestionTimer(); saveCurrentStudySessionProgress(); openStudyHub('library'); renderDailyGoalStrip(); renderStudyHub(); });
    document.getElementById('btn-sr-jump').addEventListener('click', () => toggleStudyPalette());
    document.getElementById('btn-sr-close-jump').addEventListener('click', () => toggleStudyPalette(false));
    document.getElementById('sr-jump-backdrop').addEventListener('click', () => toggleStudyPalette(false));
    document.getElementById('btn-sr-star').addEventListener('click', () => {
      const q = srDeck.questions[srIndex];
      if (!q) return;
      const on = toggleStudyStar(q);
      renderStudyRunnerQuestion();
      showToast(on ? '★ Starred!' : 'Removed star.', 'info');
    });
    document.getElementById('btn-sr-scratchpad').addEventListener('click', () => toggleScratchpad());
    document.getElementById('btn-sr-reveal').addEventListener('click', () => {
      const q = srDeck.questions[srIndex];
      if (!q) return;
      const steps = splitSolutionSteps(q.solution);
      if (srRevealStage === 0) srRevealStage = 1;
      else if (srRevealStage === 1) {
        if (steps.length > 1) { srRevealStage = 2; srStepCursor = 1; }
        else srRevealStage = 3;
      } else if (srRevealStage === 2) {
        if (srStepCursor < steps.length) srStepCursor++;
        else srRevealStage = 3;
      } else {
        srRevealStage = 0; srStepCursor = 0;
      }
      renderStudyRevealBox(q);
    });
    document.getElementById('btn-sr-save-trap').addEventListener('click', () => {
      const q = srDeck.questions[srIndex];
      if (!q) return;
      setStudyTrapNote(q, document.getElementById('sr-trap-input').value);
      renderStudyRunnerQuestion();
      showToast('Trap note saved!', 'success');
    });

    const advanceRunner = (delta, verifyPending = false) => {
      if (srDeck.questions.length === 0) return;
      // On Next/Finish, a typed numerical response can be submitted directly.
      // Blank answers remain skipped; manual Leitner rating buttons bypass this.
      if (delta > 0 && verifyPending) {
        const q = srDeck.questions[srIndex];
        const input = document.getElementById('sr-num-input');
        if (q && input && String(q.type || '').toLowerCase() !== 'mcq') {
          const resp = input.value.trim();
          if (resp && Number.isFinite(Number(resp))) {
            const state = isResponseCorrect(q, resp, 0.02) ? 'CORRECT' : 'INCORRECT';
            if (srChecked[srIndex] !== state) evaluateCurrentStudyQuestion(resp);
          }
        }
      }
      if (delta > 0 && srIndex === srDeck.questions.length - 1) {
        openStudyDebriefModal();
        return;
      }
      srIndex = Math.max(0, Math.min(srDeck.questions.length - 1, srIndex + delta));
      srRevealStage = 0;
      srStepCursor = 0;
      saveCurrentStudySessionProgress();
      renderStudyRunnerQuestion();
    };
    document.getElementById('btn-sr-prev').addEventListener('click', () => advanceRunner(-1));
    document.getElementById('btn-sr-next').addEventListener('click', () => advanceRunner(1, true));

    let ratingPending = false;
    const rateRunnerLeitner = (box, msg) => {
      if (ratingPending) return;
      const q = srDeck.questions[srIndex];
      if (!q) return;
      rateStudyLeitner(q, box);
      srLeitnerSession[srIndex] = box;
      recordDailySolve(hashStudyQuestion(q));
      saveCurrentStudySessionProgress();
      if (navigator.vibrate) navigator.vibrate(15);
      showToast(msg, box === 3 ? 'success' : 'info');
      const deck = srDeck, ratedIndex = srIndex;
      ratingPending = true;
      setTimeout(() => {
        ratingPending = false;
        if (srDeck === deck && srIndex === ratedIndex && !document.getElementById('view-study-runner').classList.contains('hidden')) advanceRunner(1);
      }, 260);
    };
    document.getElementById('btn-sr-redo').addEventListener('click', () => rateRunnerLeitner(1, 'Re-do (due now)'));
    document.getElementById('btn-sr-shaky').addEventListener('click', () => rateRunnerLeitner(2, 'Shaky (3d)'));
    document.getElementById('btn-sr-gotit').addEventListener('click', () => rateRunnerLeitner(3, 'Got It (7d)!'));

    document.getElementById('btn-debrief-hub').addEventListener('click', () => {
      document.getElementById('study-debrief-modal').classList.add('hidden');
      openStudyHub('library');
    });

    // Attach Touch Swipe to Runner Card & Flashcard
    attachHorizontalSwipe(document.getElementById('sr-q-card'), () => advanceRunner(1, true), () => advanceRunner(-1));
    attachHorizontalSwipe(
      document.getElementById('sfc-card'),
      () => { if (sfcDeck.length) { sfcIndex = (sfcIndex + 1) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard(); } },
      () => { if (sfcDeck.length) { sfcIndex = (sfcIndex - 1 + sfcDeck.length) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard(); } }
    );

    // Embedded Flashcards Listeners
    document.getElementById('sfc-source-filter').addEventListener('change', rebuildStudyFlashcards);
    document.getElementById('sfc-subject-filter').addEventListener('change', rebuildStudyFlashcards);
    document.getElementById('btn-sfc-shuffle').addEventListener('click', () => {
      for (let i = sfcDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sfcDeck[i], sfcDeck[j]] = [sfcDeck[j], sfcDeck[i]];
      }
      sfcIndex = 0; sfcFlipped = false; renderStudyFlashcard();
    });
    document.getElementById('sfc-card').addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      if (sfcDeck.length === 0) return;
      sfcFlipped = !sfcFlipped; renderStudyFlashcard();
    });
    document.getElementById('btn-sfc-flip').addEventListener('click', () => { if (sfcDeck.length) { sfcFlipped = !sfcFlipped; renderStudyFlashcard(); } });
    document.getElementById('btn-sfc-prev').addEventListener('click', () => { if (sfcDeck.length) { sfcIndex = (sfcIndex - 1 + sfcDeck.length) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard(); } });
    document.getElementById('btn-sfc-next').addEventListener('click', () => { if (sfcDeck.length) { sfcIndex = (sfcIndex + 1) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard(); } });
    document.getElementById('btn-sfc-star').addEventListener('click', () => {
      if (!sfcDeck.length) return;
      toggleStudyStar(sfcDeck[sfcIndex].q);
      renderStudyFlashcard();
    });
    document.getElementById('btn-sfc-redo').addEventListener('click', () => {
      if (!sfcDeck.length) return;
      rateStudyLeitner(sfcDeck[sfcIndex].q, 1);
      sfcIndex = (sfcIndex + 1) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard();
    });
    document.getElementById('btn-sfc-shaky').addEventListener('click', () => {
      if (!sfcDeck.length) return;
      rateStudyLeitner(sfcDeck[sfcIndex].q, 2);
      sfcIndex = (sfcIndex + 1) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard();
    });
    document.getElementById('btn-sfc-gotit').addEventListener('click', () => {
      if (!sfcDeck.length) return;
      rateStudyLeitner(sfcDeck[sfcIndex].q, 3);
      sfcMasteredSession++;
      sfcIndex = (sfcIndex + 1) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard();
    });

    // Keyboard shortcuts inside Study Flashcards tab
    document.addEventListener('keydown', (e) => {
      const hub = document.getElementById('view-study-hub');
      if (!hub || hub.classList.contains('hidden') || activeStudyTab !== 'flashcards') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); if (sfcDeck.length) { sfcFlipped = !sfcFlipped; renderStudyFlashcard(); } }
      else if (e.code === 'ArrowRight') { if (sfcDeck.length) { sfcIndex = (sfcIndex + 1) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard(); } }
      else if (e.code === 'ArrowLeft') { if (sfcDeck.length) { sfcIndex = (sfcIndex - 1 + sfcDeck.length) % sfcDeck.length; sfcFlipped = false; renderStudyFlashcard(); } }
    });


    // -----------------------------------------------------------------------
    // MERGE SAVED STUDY PACKS MODAL CONTROLLER
    // -----------------------------------------------------------------------
    const studyMergeModal = document.getElementById('study-merge-modal');
    let selectedStudyMergeIds = new Set();

    function getFilteredMergedStudyQuestions() {
      const packs = getStudyPacks();
      const meta = getStudyMeta();
      const filterMode = document.getElementById('smerge-filter').value;
      const seen = new Set();
      const out = [];
      selectedStudyMergeIds.forEach(id => {
        const p = packs[id];
        if (!p || !p.test || !Array.isArray(p.test.questions)) return;
        p.test.questions.forEach(q => {
          const h = hashStudyQuestion(q);
          if (seen.has(h)) return;
          const lt = meta.leitner[h];
          const starred = Boolean(meta.stars[h]?.val);
          if (filterMode === 'UNMASTERED' && lt && lt.box >= 3) return;
          if (filterMode === 'STARRED' && !starred) return;
          if (filterMode === 'REDO_SHAKY' && (!isActiveStudyLeitner(lt) || lt.box >= 3)) return;
          seen.add(h);
          out.push({ ...q, tolerance:q.tolerance ?? p.test.meta.tolerance, id: out.length + 1 });
        });
      });
      return out;
    }

    function updateStudyMergePreview() {
      const qs = getFilteredMergedStudyQuestions();
      const el = document.getElementById('smerge-preview-count');
      if (el) el.textContent = `${selectedStudyMergeIds.size} pack${selectedStudyMergeIds.size === 1 ? '' : 's'} selected • ${qs.length} deduplicated question${qs.length === 1 ? '' : 's'} ready`;
    }

    function renderStudyMergeList() {
      const listEl = document.getElementById('study-merge-pack-list');
      const packs = Object.values(getStudyPacks()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      if (packs.length === 0) {
        listEl.innerHTML = `<div class="py-4 text-center study-muted">No saved Study Packs yet.</div>`;
        updateStudyMergePreview();
        return;
      }
      listEl.innerHTML = packs.map(p => {
        const checked = selectedStudyMergeIds.has(p.id);
        return `
          <label class="flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition" style="background:${checked ? 'var(--study-accent-soft)' : 'var(--study-bg)'};border-color:${checked ? 'var(--study-accent)' : 'var(--study-border)'}">
            <div class="flex items-center gap-2 min-w-0">
              <input type="checkbox" class="smerge-cb accent-emerald-600" value="${escapeHtml(p.id)}" ${checked ? 'checked' : ''} />
              <div class="min-w-0">
                <div class="text-xs font-extrabold truncate">${escapeHtml(p.test.meta.title)}</div>
                <div class="text-[10px] study-muted">${escapeHtml((p.test.subjects || []).join(' • '))} &bull; ${p.test.questions.length} Qs</div>
              </div>
            </div>
          </label>`;
      }).join('');
      listEl.querySelectorAll('.smerge-cb').forEach(cb => {
        cb.addEventListener('change', () => {
          if (cb.checked) selectedStudyMergeIds.add(cb.value);
          else selectedStudyMergeIds.delete(cb.value);
          renderStudyMergeList();
        });
      });
      updateStudyMergePreview();
    }

    function executeStudyPackMerge(openImmediately) {
      if (selectedStudyMergeIds.size < 2) {
        showToast('Select at least 2 Study Packs to merge.', 'info');
        return;
      }
      const qs = getFilteredMergedStudyQuestions();
      if (qs.length === 0) {
        showToast('No questions match the selected merge filter.', 'info');
        return;
      }
      const titleIn = document.getElementById('smerge-title').value.trim();
      const title = titleIn || `Merged Study Pack (${qs.length} Qs)`;
      const packId = 'study-merged-' + Date.now().toString(36);
      const rawObj = {
        meta: {
          id: packId,
          title,
          durationMinutes: Math.max(15, Math.round(qs.length * 2)),
          sectionBAttemptLimit: 9999,
          markingScheme: { A: { correct: 4, incorrect: -1, unattempted: 0 }, B: { correct: 4, incorrect: -1, unattempted: 0 } },
          tolerance: 0.02
        },
        questions: qs
      };
      const parsed = parseAndValidateTest(rawObj);
      parsed.meta.id = packId;
      const packs = getStudyPacks();
      const del = getStudyDeletedTombstones();
      if (document.getElementById('smerge-remove-orig').checked) {
        selectedStudyMergeIds.forEach(id => {
          delete packs[id];
          del[id] = Date.now();
        });
      }
      packs[packId] = { id: packId, test: parsed, updatedAt: Date.now() };
      writeStudyPacks(packs);
      if(document.getElementById('smerge-remove-orig').checked){
        writeStudyDeletedTombstones(del);
        selectedStudyMergeIds.forEach(id=>clearStudySessionProgress('pack:'+id));
      }
      studyMergeModal.classList.add('hidden');
      renderStudyHub();
      showToast(`Merged ${qs.length} Qs into "${title}"!`, 'success');
      scheduleAutoCloudSync();
      if (openImmediately) {
        startStudyRunnerDeck({
          deckKey: 'pack:' + packId,
          title: parsed.meta.title,
          subtitle: `${(parsed.subjects || []).join(' • ')} • Merged Pack (${qs.length} Qs)`,
          questions: parsed.questions
        });
      }
    }

    document.getElementById('btn-study-merge-packs').addEventListener('click', () => {
      const packs = Object.values(getStudyPacks());
      if (packs.length < 2) {
        showToast('Add at least 2 Study Packs to merge them.', 'info');
        return;
      }
      selectedStudyMergeIds = new Set(packs.map(p => p.id));
      document.getElementById('smerge-title').value = '';
      document.getElementById('smerge-remove-orig').checked = false;
      renderStudyMergeList();
      studyMergeModal.classList.remove('hidden');
    });
    document.getElementById('btn-close-study-merge').addEventListener('click', () => studyMergeModal.classList.add('hidden'));
    studyMergeModal.addEventListener('click', (e) => { if (e.target === studyMergeModal) studyMergeModal.classList.add('hidden'); });
    document.getElementById('btn-smerge-all').addEventListener('click', () => { selectedStudyMergeIds = new Set(Object.keys(getStudyPacks())); renderStudyMergeList(); });
    document.getElementById('btn-smerge-none').addEventListener('click', () => { selectedStudyMergeIds = new Set(); renderStudyMergeList(); });
    document.getElementById('smerge-filter').addEventListener('change', updateStudyMergePreview);
    document.getElementById('btn-smerge-save').addEventListener('click', () => executeStudyPackMerge(false));
    document.getElementById('btn-smerge-save-start').addEventListener('click', () => executeStudyPackMerge(true));

    window.addEventListener('DOMContentLoaded', () => {
      initTheme();
      initScratchpadCanvas();
      renderDailyGoalStrip();
      updateStudyTimerUI();
      renderSavedTestsList();
      updateCloudSyncUI();
      initSilentPwaSupport();
      openStudyHub('library');
      scheduleAutoCloudSync();
    });

    window.addEventListener('load', () => {
      if (session?.phase === 'exam') renderMath(document.getElementById('question-scroll-area'));
      if (session?.phase === 'result') renderMath(document.getElementById(`analytics-tab-${activeAnalyticsTab}`));
    });
  