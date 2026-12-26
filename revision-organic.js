// Organic Chemistry chapter revision bank and visual atlas.
const organicNotes = [
 [
  "Alkanes, alkenes & alkynes",
  "Carbon free radical reactions & non-rearrangement",
  [
   "\\ce{R^.}\\quad\\text{usually near-planar at a simple alkyl radical centre}",
   "\\text{termination: combination or disproportionation}"
  ],
  "Ordinary alkyl radicals do not undergo the usual carbocation-like 1,2 shifts in elementary JEE mechanisms; radical rearrangements do exist in other systems. Combination and disproportionation compete; tertiary radicals can combine but steric hindrance may favour disproportionation."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Corey–House synthesis (Gilman reagent)",
  [
   "\\ce{R-X ->[1.\\ Li][2.\\ CuX] R2CuLi ->[R'-X] R-R'}",
   "\\text{Rate for }R'\\text{-X}:\\quad 1^\\circ > 2^\\circ > 3^\\circ\\ (\\mathrm{S_N2})"
  ],
  "Unsymmetrical alkanes banane ka best method jo Wurtz se nahi ban sakte. Carbanion-like Gilman reagent (R₂CuLi) primary R'-X par fast attack karta hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Kolbe's electrolysis",
  [
   "\\ce{2RCOONa + 2H2O -> R-R + 2CO2 + H2 + 2NaOH}"
  ],
  "Anodic decarboxylation gives radicals, often coupling to symmetrical even-carbon alkanes from a single suitable carboxylate. Formate does not give methane; mixed salts may give mixtures. Cathode evolves hydrogen."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Wurtz, Fittig, Wurtz–Fittig, Ullmann & Frankland",
  [
   "\\ce{2RX + 2Na ->[dry ether] R-R + 2NaX}",
   "\\ce{RX + ArX + 2Na -> ArR + 2NaX}"
  ],
  "Wurtz works best for suitable primary alkyl halides; mixed substrates can give mixtures, so do not assume cross product always major. Fittig aryl–aryl, Wurtz–Fittig alkyl–aryl; Ullmann copper-mediated aryl coupling."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Sodalime decarboxylation rate & carbanion stability",
  [
   "\\ce{RCOONa + NaOH ->[CaO,\\Delta] RH + Na2CO3}"
  ],
  "One carbon fewer than acid salt; no universal rate ranking based solely on hybridisation. Use textbook transformation and distinguish from Kolbe electrolysis."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Grignard acid–base vs nucleophilic substitution",
  [
   "\\ce{RMgX + H-A -> R-H + MgAX}",
   "\\ce{RMgX + R'CHO ->[1.ether][2.H3O+] R'CH(OH)R}"
  ],
  "Active acidic H quenches RMgX. Carbonyl addition is standard. Direct coupling with ordinary alkyl halides is not a general reliable Grignard substitution; organocuprates or suitable catalysts are preferred."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Hydrogenation stereochemistry (CAR / TAC rule)",
  [
   "\\text{Catalytic hydrogenation: usually syn}",
   "\\text{Alkene bromination: usually anti}"
  ],
  "Use actual substrate and stereochemical drawing. Erythro/threo depend on Fischer projection and substituent identities, not a universal cis/syn mnemonic. For 2-butene anti bromination: cis gives racemic RR/SS, trans gives meso."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Halogenation selectivity ratios & Reed's reaction",
  [
   "\\text{Cl}^\\bullet\\ (1^\\circ:2^\\circ:3^\\circ)=1:3.8:4.5,\\qquad \\text{Br}^\\bullet=1:82:1600",
   "\\ce{R-H + SO2Cl2 ->[h\\nu] R-Cl + SO2 + HCl}\\quad (\\text{Reed's reaction})"
  ],
  "Bromination highly selective hai (hamesha most stable radical major). Chlorination mein product ratio = (no. of H × reactivity factor) se major decide karo; iodination reversible hai (HIO₃/HNO₃ chahiye)."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Controlled oxidation, aromatisation, isomerisation & BP",
  [
   "\\ce{CH4 + O2 ->[Cu,\\ 523\\,K] CH3OH};\\quad \\ce{->[Mo2O3] HCHO};\\quad \\ce{C2H6 + O2 ->[(CH3COO)2Mn] CH3COOH}",
   "\\ce{R3CH ->[KMnO4] R3COH};\\quad \\text{BP}\\propto \\text{MW}\\propto\\frac{1}{\\text{branching}}"
  ],
  "KMnO₄ sirf 3° alkane ko 3° alcohol mein oxidise karta hai. n-Hexane Al₂O₃/Cr₂O₃/Mo₂O₃/V₂O₅ Δ par benzene deta hai (aromatisation); AlCl₃/HCl isomerisation karta hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Carbocation rearrangement, migratory aptitude & ring expansion",
  [
   "\\text{Migratory aptitude (with back-bonding)}:\\quad \\ce{H > Ar > 3^\\circ > 2^\\circ > 1^\\circ > CH3}",
   "\\text{Stability}:\\ \\text{Back-bonding} > \\text{Resonance} > \\text{Hyperconjugation}\\ (\\alpha\\text{-H})"
  ],
  "1,2-shift tabhi hoga jab naya carbocation zyada stable ho. Pinacol-pinacolone ya ring-adjacent -OH/-NH₂ mein back-bonding ke liye unusual ring expansion/contraction bhi ho jata hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "E2 anti-periplanar, Zaitsev vs Hofmann & E1cB",
  [
   "\\text{Moderate base + good LG}\\to\\text{Zaitsev (stable alkene)};\\quad t\\text{-BuO}^-\\text{ or poor LG}\\ (-\\ce{F,-NR3+})\\to\\text{Hofmann}",
   "\\ce{CH3-CHCl2 ->[1.\\ alc.\\ KOH][2.\\ NaNH2/\\Delta] HC#CH};\\quad \\text{E1cB: }\\alpha\\text{-EWG + poor LG}"
  ],
  "E2 mein β-H aur LG ka anti-periplanar hona zaroori hai. Vinyl halide se second elimination ke liye strong base NaNH₂ chahiye kyunki C-Cl resonance-stabilised hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Dehalogenation & Non-Classical Carbocation (NCC)",
  [
   "\\text{No lone pair } (\\ce{HCl, HBr, H2O/H+})\\to\\text{Classical C}^+\\ (\\text{rearrangement, syn+anti})",
   "\\text{With lone pair } (\\ce{Br2, NOCl, Hg(OAc)2})\\to\\text{NCC}\\ (\\text{no rearrangement, anti-only})"
  ],
  "Vicinal dihalide Zn/Δ ya NaI/acetone se anti-dehalogenation deta hai. NCC cyclic halonium/mercurinium ion banata hai, isliye nucleophile opposite side se attack karta hai (anti-addition)."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Oxymercuration–Demercuration (OMDM) vs HBO vs H⁺/H₂O",
  [
   "\\text{OMDM: }\\ce{1.\\ Hg(OAc)2/H2O,\\ 2.\\ NaBH4/NaOH}\\to\\text{Markovnikov, NO rearrangement}",
   "\\text{HBO: }\\ce{1.\\ B2H6/THF,\\ 2.\\ H2O2/OH-}\\to\\text{Anti-Markovnikov, NO rearrangement, syn}"
  ],
  "H⁺/H₂O mein carbocation rearrangement hota hai, OMDM mein bina rearrangement ke Markovnikov alcohol milta hai, aur HBO mein syn anti-Markovnikov alcohol."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "KCP vs TCP (conjugated diene) & NBS bromination",
  [
   "\\text{1,3-Butadiene}+\\ce{HBr}\\to\\text{1,2-adduct (KCP, }-80^\\circ\\text{C)},\\quad \\text{1,4-adduct (TCP, }40^\\circ\\text{C / RT)}",
   "\\ce{R-CH=CH-CH3 ->[NBS] R-CH=CH-CH2Br}\\quad (\\text{allylic / benzylic free-radical})"
  ],
  "Temperature mention na ho toh room temp maano aur thermodynamically stable 1,4-product (TCP) major lo. NBS low Br₂ concentration rakhkar allylic/benzylic substitution karta hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Baeyer's reagent, OsO₄ & m-CPBA hydroxylation",
  [
   "\\ce{C=C ->[\\text{cold dil. alk. }KMnO4\\text{ or }OsO4/NaHSO3] \\text{syn-diol}}\\quad (\\text{Purple}\\to\\text{Brown }\\ce{MnO2})",
   "\\ce{C=C ->[1.\\ m\\text{-CPBA}][2.\\ H2O/H+] \\text{anti-diol}}"
  ],
  "Baeyer's reagent (cold alk. KMnO₄) aur OsO₄/NaHSO₃ dono syn-hydroxylation dete hain (unsaturation test: purple se brown MnO₂). m-CPBA epoxide banakar hydrolysis par anti-diol deta hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Birch reduction of aromatics & hydrolysis of carbides",
  [
   "\\text{Benzene}\\ce{->[Na/\\text{liq. }NH3] \\text{1,4-cyclohexadiene}}\\quad (\\text{EDG on }\\ce{C=C},\\ \\text{EWG away from }\\ce{C=C})",
   "\\ce{CaC2 ->[H2O] C2H2},\\quad \\ce{Mg2C3 ->[H2O] CH3C#CH},\\quad \\ce{Be2C,\\ Al4C3 ->[H2O] CH4}"
  ],
  "Birch reduction terminal alkyne par nahi hota (acid-base reaction karke H₂ nikalta hai). Aromatic ring mein parallel non-conjugated double bonds bante hain aur sirf ek ring ek baar reduce hoti hai."
 ],
 [
  "Haloalkanes & haloarenes",
  "PPS vs PAS solvents & nucleophilicity trends",
  [
   "\\text{PPS }(\\ce{H2O, ROH, RCOOH}):\\ \\ce{I- > Br- > Cl- > F-},\\quad \\ce{SH- > OH-}",
   "\\text{PAS (DMF, DMSO, DMA, HMPA)}:\\ \\ce{F- > Cl- > Br- > I-}"
  ],
  "PPS anion ko H-bond se solvate karta hai isliye chhota F⁻/OH⁻ slow ho jata hai. PAS sirf cation ko solvate karta hai isliye naked F⁻ strongest nucleophile hai. Solvent na diya ho toh PPS maano."
 ],
 [
  "Haloalkanes & haloarenes",
  "Sₙ2 transition state & α-EWG acceleration",
  [
   "\\text{rate}=k[RX][Nu^-]",
   "\\text{TS: partial C-Nu and C-X bonds; inversion}"
  ],
  "Transition state has partial incoming/outgoing bonds, not a stable expanded-octet carbon. Methyl typically faster than primary then secondary; tertiary strongly hindered. Activated benzylic or alpha-carbonyl substrates can be fast; no universal EWG rule."
 ],
 [
  "Haloalkanes & haloarenes",
  "Sₙ1 branching rule & unreactive halides",
  [
   "\\text{Classical SN1: rate}=k[RX]",
   "\\text{Carbocation stability and ionising solvent matter}"
  ],
  "Initial ionisation barrier matters; no universal same-degree branching rule. Ordinary aryl/vinyl halides resist classical SN1/SN2. Special activated substrates can follow other mechanisms."
 ],
 [
  "Haloalkanes & haloarenes",
  "Darzen's process (Sₙi retention vs pyridine Sₙ2 inversion)",
  [
   "\\ce{R-OH + SOCl2 -> R-Cl + SO2\\uparrow + HCl\\uparrow}\\quad (\\mathrm{S_Ni},\\text{ 4-MCTS, Retention})",
   "\\ce{R-OH + SOCl2 ->[\\text{Pyridine}] R-Cl}\\quad (\\mathrm{S_N2},\\text{ Inversion})"
  ],
  "Gaseous byproducts (SO₂, HCl) nikalne se best yield milta hai. Bina base ke intramolecular 4-MCTS se retention hota hai; Pyridine/NR₃ daalte hi free Cl⁻ backside attack se inversion kar deta hai."
 ],
 [
  "Haloalkanes & haloarenes",
  "Groove's process (Lucas) & HX preparation rules",
  [
   "\\ce{HI}:\\ \\ce{NaI/H3PO4}\\ (\\text{NOT }\\ce{H2SO4}\\text{, oxidises }\\ce{I- -> I2})",
   "\\text{Lucas }(\\ce{conc.\\ HCl/anh.\\ ZnCl2}):\\ 3^\\circ\\text{ immediate},\\ 2^\\circ\\ 5\\text{–}7\\text{ min},\\ 1^\\circ\\text{ no turbidity at RT}"
  ],
  "Alcohol + HX mein carbocation banta hai (rearrangement possible; EDG rate badhata hai). Resonance-stabilised 1° alcohol (allylic/benzylic) bhi immediate Lucas turbidity dete hain."
 ],
 [
  "Haloalkanes & haloarenes",
  "AgX precipitates, moist/dry Ag₂O & Swarts reagents",
  [
   "\\ce{AgCl\\ (white)},\\quad \\ce{AgBr\\ (pale yellow)},\\quad \\ce{AgI\\ (yellow)}",
   "\\ce{R-X ->[\\text{moist }Ag2O] R-OH};\\quad \\ce{2R-X ->[\\text{dry }Ag2O] R-O-R};\\quad \\text{Swarts: }\\ce{AgF, CoF2, SbF3, Hg2F2}"
  ],
  "Ag⁺ ki halogens ke liye aur Zn/P ki oxygen ke liye high affinity hoti hai. Dry Ag₂O ether deta hai jabki moist Ag₂O (AgOH) alcohol banata hai."
 ],
 [
  "Haloalkanes & haloarenes",
  "Allylic Sₙ1′ / Sₙ2′ & diazonium Sₙ1-Ar",
  [
   "\\ce{ArN2+ + H2O ->[\\Delta] ArOH + N2 + H+}",
   "\\text{Allylic substitution: direct or rearranged connectivity}"
  ],
  "Aryl diazonium hydrolysis loses N2; do not treat every diazonium substitution as proceeding through a freely solvated phenyl cation. Allylic substitution can occur at either end depending on mechanism."
 ],
 [
  "Haloalkanes & haloarenes",
  "Sₙ2-Ar (Meisenheimer complex) & halogen reactivity order",
  [
   "\\text{Activated SNAr: ArF often faster than ArCl, ArBr, ArI}"
  ],
  "Use addition–elimination terminology rather than ordinary SN2. Ortho/para nitro stabilises the Meisenheimer intermediate; meta nitro has mainly inductive effect, so activation much weaker. Other mechanisms may operate."
 ],
 [
  "Haloalkanes & haloarenes",
  "Neighbouring Group Participation (Sₙ-NGP)",
  [
   "\\text{intramolecular attack}\\to\\text{bridged intermediate}\\to\\text{external attack}"
  ],
  "Double inversion at the same centre can give net retention, but regioisomers, alternative opening and ion-pair effects are possible. Do not assume 100% retention for all NGP."
 ],
 [
  "Haloalkanes & haloarenes",
  "Boiling point, melting point & S vs E decision matrix",
  [
   "\\text{BP}\\propto \\text{MW}\\propto\\frac{1}{\\text{branching}};\\qquad \\text{MP}:\\ \\text{para-isomer} > \\text{ortho/meta (symmetric packing)}",
   "\\text{PPS}\\to\\mathrm{S_N1};\\ \\text{PPS/}\\Delta\\to\\mathrm{E1};\\ \\text{Strong bulky base}\\to\\mathrm{E2};\\ \\text{Strong }\\ce{Nu}\\ (1^\\circ)\\to\\mathrm{S_N2}"
  ],
  "Symmetric compounds (jaise para-dichlorobenzene ya trans-alkene) ke crystal lattice packing tight hone se MP sabse zyada hota hai."
 ],
 [
  "Alcohols, phenols & ethers",
  "Reducing agents selectivity (LAH, SBH, DIBAL-H, B₂H₆)",
  [
   "\\ce{NaBH4}:\\ \\text{usually aldehydes and ketones}",
   "\\ce{LiAlH4}:\\ \\text{aldehydes, ketones, acids, esters, amides, nitriles}",
   "\\text{DIBAL-H, controlled cold: ester/nitrile}\\to\\text{aldehyde}",
   "\\ce{BH3}:\\ \\text{carboxylic acid reduction}"
  ],
  "Selectivity depends on substrate, equivalents, temperature and workup. LiAlH4 must be used in suitable dry solvent; NaBH4 is milder but not universally compatible with every solvent. Borane preferentially reduces many acids; not a blanket ranking."
 ],
 [
  "Alcohols, phenols & ethers",
  "Grignard moles consumed & hard/soft conjugate addition",
  [
   "\\text{Aldehyde/ketone: usually 1 eq. RMgX; ester: usually 2 eq.}",
   "\\alpha,\\beta\\text{-unsaturated ketone: RMgX often 1,2; organocuprate often 1,4}"
  ],
  "Count acidic protons that quench reagent separately. Acyl chlorides commonly overadd with Grignard; special conditions can differ. Hard/soft selectivity is a useful tendency, not absolute."
 ],
 [
  "Alcohols, phenols & ethers",
  "Oxidising agents pH order, selective MnO₂ & Cu / 300°C",
  [
   "\\text{pH}:\\ \\text{Jones }(\\ce{CrO3/H2SO4}) < \\text{PCC} < \\text{PDC} < \\text{Collins reagent (basic)}",
   "\\ce{MnO2}:\\ \\text{ONLY allylic \\& benzylic }-\\ce{OH};\\quad \\ce{Cu,\\ 300^\\circ C}:\\ 1^\\circ\\to\\ce{RCHO},\\ 2^\\circ\\to\\ce{R2CO},\\ 3^\\circ\\to\\text{alkene}"
  ],
  "Acid-sensitive alkene wale alcohol ke liye PDC ya Collins choose karo. Cr(VI) orange → Cr(III) green aur Mn(VII) purple → Mn(IV) brown colour change dete hain."
 ],
 [
  "Alcohols, phenols & ethers",
  "Esterification, pyridine trap & Aspirin synthesis",
  [
   "\\ce{RCOCl + R'OH ->[\\text{Pyridine}] RCOOR' + HCl}",
   "\\text{Salicylic acid}+\\ce{(CH3CO)2O / CH3COCl(Py)} \\to \\text{Aspirin (acetylsalicylic acid)}"
  ],
  "Acyl chloride se esterification mein pyridine byproduct HCl ko absorb karta hai taaki H⁺ ester ko hydrolyse na kare. Aspirin phenolic -OH ke acetylation se banta hai."
 ],
 [
  "Alcohols, phenols & ethers",
  "Acidic reactions of alcohols vs phenols",
  [
   "\\ce{R-OH}:\\ \\text{reacts with }\\ce{Na, NaH, NaNH2, Al}\\ (\\text{NOT }\\ce{NaOH\\text{ or }NaHCO3})",
   "\\ce{Ph-OH}:\\ \\text{reacts with }\\ce{NaOH}\\ (\\text{NOT }\\ce{NaHCO3}\\text{ since }\\ce{H2CO3 > PhOH > H2O})"
  ],
  "Reaction hamesha strong acid se weak acid ki taraf jati hai. Phenol water se zyada acidic hai (NaOH se react karega) par carbonic acid se weak hai (NaHCO₃ se effervescence nahi dega)."
 ],
 [
  "Alcohols, phenols & ethers",
  "Ether cleavage cases (Sₙ1 vs Sₙ2, cold vs hot HI)",
  [
   "\\ce{ROR' + HI -> RI + R'OH}",
   "\\ce{PhOCH3 + HI -> PhOH + CH3I}"
  ],
  "After protonation, I− usually attacks less hindered alkyl carbon by SN2, or tertiary cleavage may proceed by SN1/E1. Excess HX can convert the remaining alkyl alcohol to halide; phenol stays phenol. Conditions must be stated, not assumed."
 ],
 [
  "Alcohols, phenols & ethers",
  "Cumene migratory aptitude, abnormal Reimer–Tiemann & Zn/K₂Cr₂O₇",
  [
   "\\text{Cumene rearrangement migratory aptitude}:\\quad \\ce{H > 3^\\circ > 2^\\circ > Ph > 1^\\circ}",
   "\\ce{PhOH ->[Zn\\text{ dust}] C6H6};\\quad \\ce{PhOH\\text{ or }PhNH2 ->[K2Cr2O7/H2SO4] p\\text{-benzoquinone}}"
  ],
  "Cumene hydroperoxide rearrangement mein zyada migratory aptitude wale group ko -OH milta hai. Pyrrole + CHCl₃/NaOH abnormal Reimer-Tiemann (triplet carbene) se 3-chloropyridine deta hai."
 ],
 [
  "Carbonyl compounds & acids",
  "Ketone via R₂Cd, CrO₃/Ac₂O & side-chain chlorination",
  [
   "\\ce{2RMgX + CdCl2 -> R2Cd};\\qquad \\ce{R2Cd + 2R'COCl -> 2R'COR + CdCl2}",
   "\\ce{PhCH3 ->[CrO3/Ac2O][H2O] PhCHO};\\qquad \\ce{PhCH3 ->[Cl2/h\\nu] PhCHCl2 ->[H2O] PhCHO}"
  ],
  "R₂Cd, RMgX se kam reactive hota hai isliye ketone par ruk jata hai (3° alcohol nahi banta). CrO₃/Ac₂O benzylidene diacetate banakar over-oxidation rokta hai."
 ],
 [
  "Carbonyl compounds & acids",
  "Nucleophilic addition reactivity, NaHSO₃ scope & stable hydrates",
  [
   "\\text{Reactivity}:\\ \\ce{HCHO > RCHO > R2CO}\\quad (\\uparrow\\text{ with EWG},\\ \\downarrow\\text{ with steric bulk})",
   "\\text{Stable hydrates}:\\ \\ce{HCHO},\\ \\ce{CCl3CHO\\ (chloral)},\\ \\text{cyclopropanone},\\ \\text{ninhydrin}"
  ],
  "NaHSO₃ white crystalline adduct sirf sabhi aldehydes aur aliphatic methyl ketones dete hain (acetophenone/bulky ketones nahi). Chloral H-bonding se aur cyclopropanone angle-strain relief (60°→109.5°) se stable hydrate banate hain."
 ],
 [
  "Carbonyl compounds & acids",
  "NH₂–Z optimal pH, 2,4-DNP & semicarbazide selectivity",
  [
   "\\ce{R2C=O + H2N-Z <=>[pH\\ 4.5\\text{–}6] R2C=N-Z + H2O}",
   "\\ce{H2N-NH-CO-NH2}:\\ \\text{terminal }\\ce{-NH2}\\text{ (away from C=O) attacks}"
  ],
  "Bahut acidic medium mein NH₂-Z protonate hokar non-nucleophilic ho jata hai; pH 4.5-6 optimal hai. 2,4-DNP (Brady's reagent) Red/Orange/Yellow (R.O.Y.) ppt deta hai."
 ],
 [
  "Carbonyl compounds & acids",
  "Red P/HI complete reduction & Clemmensen vs Wolff–Kishner",
  [
   "\\text{Aldehyde / Ketone / Acid / Alcohol / Glucose}\\ce{->[\\text{Red }P/HI] \\text{Alkane}\\ (n\\text{-hexane})}",
   "\\text{Clemmensen (acidic): attacks }-\\ce{OH};\\quad \\text{Wolff–Kishner (basic): eliminates }-\\ce{X,-NR3+}"
  ],
  "Acid-sensitive group (-OH, acetal) ho toh Wolff-Kishner choose karo; base-sensitive group (-Cl, -Br, -NR₃⁺) ho toh Clemmensen. Red P/HI sabhi oxygen functionalities ko alkane bana deta hai."
 ],
 [
  "Carbonyl compounds & acids",
  "Tollen's, Fehling's, Benedict's, Schiff's & Popoff's rule",
  [
   "\\text{Tollens: Ag mirror; Fehling/Benedict: Cu}_2\\text{O}",
   "\\text{Schiff: magenta with many aldehydes}"
  ],
  "Aldehydes, formic acid and reducing sugars can reduce Tollens; some alpha-hydroxy ketones also positive. Terminal alkynes can give silver acetylide precipitate, not a silver mirror. Vigorous ketone oxidation may cleave, but Popoff is not a universal mechanistic rule."
 ],
 [
  "Carbonyl compounds & acids",
  "Alkylated benzene oxidation & dry distillation of Ca salts",
  [
   "\\ce{Ar-CHR2 ->[\\text{hot }KMnO4] Ar-COOH}\\quad (\\text{needs }\\ge 1\\text{ benzylic H; }t\\text{-BuPh gives NO rxn})",
   "\\ce{(RCOO)2Ca ->[\\Delta] RCOR + CaCO3};\\qquad \\ce{2RCOOH ->[MnO/\\Delta] RCOR + CO2 + H2O}"
  ],
  "Side chain kitni bhi lambi ho, agar ≥1 benzylic H hai toh hot KMnO₄ use -COOH bana deta hai. Adipic acid ka Ca-salt dry distillation par cyclopentanone deta hai."
 ],
 [
  "Carbonyl compounds & acids",
  "Heating of dicarboxylic (Blanc's rule), β,γ-unsat. & hydroxy acids",
  [
   "\\text{Blanc's (OMSGAP)}:\\ \\text{Oxalic/Malonic}\\xrightarrow{-\\ce{CO2}}\\text{acid};\\ \\text{Succinic/Glutaric}\\to\\text{anhydride};\\ \\text{Adipic/Pimelic}\\to\\text{cyclic ketone}",
   "\\alpha\\text{-OH acid}\\to\\text{Lactide};\\ \\beta\\text{-OH}\\to\\alpha,\\beta\\text{-unsat. acid};\\ \\gamma/\\delta\\text{-OH}\\to\\text{Lactone};\\ \\beta,\\gamma\\text{-unsat.}\\xrightarrow{\\text{6-MCTS}}-\\ce{CO2}"
  ],
  "Maleic acid cyclic anhydride banata hai, Fumaric (trans) nahi banata. ≥6 CH₂ wale dicarboxylic/ω-hydroxy acids polymerise karte hain. Trans-lactide meso aur cis-lactide optically active hota hai."
 ],
 [
  "Carbonyl compounds & acids",
  "Aldol RDS, Perkin condensation, Haloform & Cross-Cannizzaro",
  [
   "\\text{Perkin}:\\ \\ce{ArCHO + (CH3CO)2O ->[CH3COONa,\\ \\Delta][H3O+] ArCH=CHCOOH\\ (cinnamic acid)}",
   "\\text{Cross-Cannizzaro}:\\ \\text{less crowded }(\\ce{HCHO})\\to\\text{oxidised }(\\ce{HCOO-});\\ \\text{more crowded}\\to\\text{reduced}"
  ],
  "Aldol mein step-2 (nucleophilic addition) RDS hai aur dehydration E1cB se hota hai. Haloform CH₃CO-, CH₃CH(OH)-, CH₃CHX- aur active -CO-CH₂-CO- groups NaOH/X₂ ya bleaching powder se dete hain."
 ],
 [
  "Amines & diazonium salts",
  "Ammonolysis stoichiometry & nitro reduction moles",
  [
   "\\text{Quaternisation moles of }\\ce{RX}:\\ 1^\\circ\\text{ amine}=3,\\ 2^\\circ=2,\\ 3^\\circ=1",
   "\\ce{R-NO2 ->[3\\,Sn + 6\\,HCl] R-NH2}\\quad (\\text{7 mol HCl up to }\\ce{RNH3+Cl-})"
  ],
  "1° amine major chahiye toh NH₃ excess mein lo. Nitro reduction path: -NO₂ → -NO → -NHOH → -NH₂ (Sn/HCl, Fe/HCl, H₂/Pd ya LAH)."
 ],
 [
  "Amines & diazonium salts",
  "Gabriel phthalimide Sₙ2 scope & hydrazine cleavage",
  [
   "\\text{Phthalimide}\\ce{->[1.\\ alc.\\ KOH][2.\\ R-X\\ (\\mathrm{S_N2})][3.\\ N2H4\\text{ or }H3O+] R-NH2\\ (pure }1^\\circ\\text{)}",
   "\\text{Cannot make}:\\ \\ce{Ar-NH2\\ (aniline)},\\ 2^\\circ/3^\\circ\\text{ amines},\\ 3^\\circ\\text{-alkyl amines}"
  ],
  "Second step strictly Sₙ2 (inversion) hai, isliye aryl/vinyl ya 3° alkyl halides kaam nahi karte. Hydrazine (N₂H₄) sabse clean cleavage deta hai; α-amino acids bhi bana sakte hain."
 ],
 [
  "Amines & diazonium salts",
  "Hofmann bromamide & Curtius rearrangement rules",
  [
   "\\ce{R-CONH2 + Br2 + 4KOH -> R-NH2 + K2CO3 + 2KBr + 2H2O}\\quad (\\text{via }\\ce{R-N=C=O})",
   "\\text{Curtius}:\\ \\ce{R-COCl ->[1.\\ NaN3][2.\\ H2O/\\Delta] R-NH2};\\quad \\text{100\\% Retention, strictly intramolecular}"
  ],
  "Isocyanate (R-N=C=O) akela intermediate hai (4 mol KOH: 2 acid-base + 2 hydrolysis). Migrating chiral group ka configuration bilkul change nahi hota aur crossover product nahi banta."
 ],
 [
  "Amines & diazonium salts",
  "Gas-phase vs aqueous-phase basicity of Me & Et amines",
  [
   "\\text{Aqueous Me: }2^\\circ>1^\\circ>3^\\circ>\\ce{NH3}",
   "\\text{Aqueous Et: }2^\\circ>3^\\circ>1^\\circ>\\ce{NH3}"
  ],
  "Textbook order for methyl/ethyl amines in water reflects inductive effect and hydration. Gas-phase simple alkylamines generally follow 3° > 2° > 1° > NH3; not universal for all structures."
 ],
 [
  "Amines & diazonium salts",
  "Acylation mass-gain formula (ΔM = 42n)",
  [
   "\\ce{R-NH2 / R-OH + CH3COCl ->[\\text{Py or }NEt3] R-NHCOCH3 / R-OCOCH3 + HCl}",
   "n=\\frac{\\Delta M}{42}\\quad (\\text{each }-\\ce{NH2}\\text{ or }-\\ce{OH}\\text{ adds }42\\,\\mathrm{g\\,mol^{-1}})"
  ],
  "Har acetylation par ek H (−1) hatkar -COCH₃ (+43) lagta hai, net mass gain +42 g/mol. Bulky base (Pyridine/NEt₃) HCl ko consume karke reaction forward le jata hai."
 ],
 [
  "Amines & diazonium salts",
  "Carbylamine common-ion effect & HNO₂ vs Tilden reagent",
  [
   "\\ce{RNH2 + CHCl3 + 3KOH -> RNC + 3KCl + 3H2O}",
   "\\ce{CH3NH2 + HNO2 -> CH3OH + N2 + H2O}",
   "\\ce{R2NH + HNO2 -> R2N-NO + H2O}"
  ],
  "Only primary aliphatic or aromatic amines give carbylamine. Methylamine gives methanol, not dimethyl ether. Larger primary alkyl diazonium intermediates may rearrange; aryl diazonium prepared cold. Avoid universal common-ion rate claim."
 ],
 [
  "Amines & diazonium salts",
  "Complete BDC reactions & azo coupling pH/dye colours",
  [
   "\\ce{ArN2+Cl- ->[H3PO2\\text{ or }EtOH] Ar-H};\\quad \\ce{->[KI/\\Delta] Ar-I};\\quad \\ce{->[1.\\ HBF4][2.\\ NaNO2,Cu/\\Delta] Ar-NO2}",
   "\\text{Phenol (alk., pH 9–10)}\\to\\text{Orange-yellow};\\ \\beta\\text{-Naphthol (alk.)}\\to\\text{Red};\\ \\text{Aniline (pH 4–5)}\\to\\text{Yellow}"
  ],
  "Diazonium weak electrophile hai, sirf strongly activated rings par para C-coupling karta hai. Neutral medium mein aniline N-coupling (diazoamino) deta hai; Methyl Orange sulfanilic acid + DMA se banta hai."
 ],
 [
  "Aromatic hydrocarbons",
  "Reversible vs irreversible EAS & Kinetic Isotope Effect (KIE)",
  [
   "\\text{Irreversible (nitration, halogenation, FC)}:\\ k_{\\ce{C6H6}}=k_{\\ce{C6D6}}=k_{\\ce{C6T6}}\\ (\\text{NO KIE})",
   "\\text{Reversible (sulphonation, iodination)}:\\ k_{\\ce{C6H6}}>k_{\\ce{C6D6}}>k_{\\ce{C6T6}}\\ (\\text{KIE observed})"
  ],
  "Reversible EAS mein C-H bond breaking partially rate-determining hoti hai isliye KIE dikhta hai. Desulphonation dil. H⁺/H₂O (steam) Δ se aur sulphanilic acid zwitterion ke roop mein milta hai."
 ],
 [
  "Aromatic hydrocarbons",
  "Activating/deactivating order & haloarene dual control",
  [
   "\\text{Activating}:\\ (-\\ce{NMe2,-NH2,-OH,-OR}) > (-\\ce{NHCOR,-OCOR}) > (-\\ce{R})",
   "\\text{Haloarenes}:\\ \\text{Reactivity by }-I\\text{ (deactivating)},\\quad \\text{Orientation by }+M\\ (o/p\\text{-directing})"
  ],
  "Mixed ring par activating group hamesha deactivating ko beat karta hai; do activating groups mein stronger activator orientation decide karta hai."
 ],
 [
  "Aromatic hydrocarbons",
  "Aniline meta-nitration trap & high-yield picric acid",
  [
   "\\ce{PhNH2 ->[\\text{conc. }HNO3+H2SO4] 51\\%\\,p + 47\\%\\,m + 2\\%\\,o}\\quad (\\text{via }\\ce{PhNH3+})",
   "\\text{Picric acid (high yield)}:\\ \\ce{PhOH ->[conc.\\ H2SO4] \\text{disulphonic acid} ->[conc.\\ HNO3] 2,4,6\\text{-trinitrophenol}}"
  ],
  "Acidic medium mein aniline protonate hokar strongly meta-directing PhNH₃⁺ banata hai (47% meta!). Selective para product ke liye pehle Ac₂O/Py se acetanilide banao."
 ],
 [
  "Aromatic hydrocarbons",
  "Halogenation solvent switch (CS₂ vs H₂O) & ipso displacement",
  [
   "\\ce{PhOH ->[Br2/CS2] p\\text{-bromophenol (mono)}};\\qquad \\ce{PhOH ->[Br2/H2O] 2,4,6\\text{-tribromophenol (white ppt)}}",
   "\\text{EAS halogen reactivity}:\\ \\ce{F2 > Cl2 > Br2 > I2};\\quad \\ce{Br2/H2O}\\text{ also displaces }o/p\\text{ }-\\ce{SO3H},\\ -\\ce{COOH}"
  ],
  "Polar water phenol ko phenoxide ion mein ionise kar deta hai jo ultra-activating hai (trisubstitution + desulphonation/decarboxylation). Non-polar CS₂ mein monobromination hota hai."
 ],
 [
  "Aromatic hydrocarbons",
  "Friedel–Crafts limitations, acylium ion & DDT synthesis",
  [
   "\\text{FC alkylation: rearrangement \\& polyalkylation};\\quad \\text{FC acylation (}\\ce{R-C#O+}\\text{): NO rearrangement}",
   "\\text{DDT}:\\ 2\\,\\ce{PhCl} + \\ce{CCl3CHO\\ (chloral) ->[conc.\\ H2SO4] (ClC6H4)2CH-CCl3}"
  ],
  "Strongly deactivated rings (-NO₂, -CN, -SO₃H) aur aniline (AlCl₃ ke saath salt complex) Friedel-Crafts nahi dete. Weak Lewis acid (FeX₃) se alkylation mein rearrangement avoid hota hai."
 ],
 [
  "Organic foundations & nomenclature",
  "Parent chain and suffix selection",
  [],
  "Principal functional group ko suffix do; eligible parent mein maximum principal groups, then relevant unsaturation and chain length according to nomenclature rules. Number principal suffix first, then multiple bonds, then substituents. Alphabetical order does not decide principal group."
 ],
 [
  "Organic foundations & nomenclature",
  "Functional group seniority in common JEE cases",
  [
   "\\text{COOH}>\\text{SO}_3\\text{H}>\\text{COOR}>\\text{COX}>\\text{CONH}_2>\\text{CN}>\\text{CHO}>\\text{CO}>\\text{OH}>\\text{NH}_2"
  ],
  "Common suffix priorities only; ether, halo and nitro usually prefixes. Carboxylic acid carbon and nitrile carbon count in an open-chain parent."
 ],
 [
  "Organic foundations & nomenclature",
  "Bond and lone-pair hybridisation",
  [
   "sp:50\\%\\ s,\\quad sp^2:33.3\\%,\\quad sp^3:25\\%"
  ],
  "Count sigma bonds and localized lone pairs, not pi bonds. Amide N and pyrrole N are approximately sp² because a lone pair participates in conjugation."
 ],
 [
  "Organic foundations & nomenclature",
  "Index of hydrogen deficiency with nitrogen and halogens",
  [
   "DBE=(2C+2+N-H-X)/2"
  ],
  "Neutral closed-shell ordinary-valence compounds; O and divalent S ignored. Each ring or double bond contributes 1, triple contributes 2. Benzene DBE=4."
 ],
 [
  "Organic foundations & nomenclature",
  "Counting chain and position isomers",
  [],
  "First list distinct carbon skeletons, then functional group positions using symmetry. Reverse numbering does not create a new molecule. Check functional isomers and rings separately."
 ],
 [
  "Organic foundations & nomenclature",
  "Metamerism and ring-chain isomerism",
  [],
  "Ethers, secondary amines and esters may differ in carbon distribution around polyvalent groups. Propene and cyclopropane are ring-chain isomers. Metamers are constitutional isomers, not conformers."
 ],
 [
  "Organic foundations & nomenclature",
  "Degree of substitution versus carbon classification",
  [],
  "Classify a carbon by directly attached carbons. Classify alcohol by carbon bearing OH, amine by number of carbon groups attached to N. Neopentyl halide is primary but very hindered."
 ],
 [
  "Organic foundations & nomenclature",
  "Formal charge and valid resonance structures",
  [
   "FC=V-N_{\\rm nonbonding}-\\tfrac12N_{\\rm bonding}"
  ],
  "Move electrons only, never atoms or sigma skeleton. Prefer octets, minimal charge separation and negative charge on more electronegative atoms, when otherwise comparable."
 ],
 [
  "Organic foundations & nomenclature",
  "Conjugation paths and cross-conjugation",
  [],
  "Continuous p-orbital overlap requires adjacent suitable orbitals. Saturated sp³ atoms generally interrupt it. A lone pair or vacant p orbital may join. Cross-conjugated branches do not behave as one linear path."
 ],
 [
  "Organic foundations & nomenclature",
  "Inductive effect versus resonance",
  [],
  "Inductive effect travels through sigma bonds and decays with distance. Resonance requires orbital overlap and can redistribute charge over many atoms. Compare actual conjugate bases rather than memorize a universal effect order."
 ],
 [
  "Organic foundations & nomenclature",
  "Hyperconjugation and alpha hydrogen counting",
  [
   "N_{\\rm classical\\ forms}=N_{\\alpha H}"
  ],
  "In traditional no-bond representation count C–H bonds on carbons adjacent to the empty p orbital or double bond; original structure is additional. Other sigma donors can also hyperconjugate; this is a textbook counting model."
 ],
 [
  "Organic foundations & nomenclature",
  "Carbocation shape and rearrangement",
  [],
  "Ordinary alkyl carbocation approximately planar sp². Hydride or alkyl shift moves a bond pair and positive charge to the donor carbon. Ring expansion may relieve strain; never shift without checking new connectivity."
 ],
 [
  "Organic foundations & nomenclature",
  "Carbanion stability and geometry",
  [],
  "Simple alkyl carbanions usually pyramidal; conjugated carbanions may be planar. EWG, resonance and higher s-character often stabilise charge. For comparable isolated alkyl carbanions methyl is more stable than tertiary."
 ],
 [
  "Organic foundations & nomenclature",
  "Radical stability and radical resonance",
  [],
  "Allylic and benzylic radicals delocalise spin; ordinary alkyl radicals often follow tertiary > secondary > primary > methyl. This is not a universal ranking across substituted or conjugated systems."
 ],
 [
  "Organic foundations & nomenclature",
  "Acid strength by conjugate base and equilibrium",
  [
   "K=10^{pK_a(\\mathrm{HA_{product}})-pK_a(\\mathrm{HA_{reactant}})}"
  ],
  "Draw the conjugate base after removing the exact proton. Charge, atom, resonance, induction, orbital and solvation matter. Acid-base equilibrium favours weaker acid and base."
 ],
 [
  "Organic foundations & nomenclature",
  "Ortho effect and substituted benzoic acids",
  [],
  "Many ortho-substituted benzoic acids are more acidic than benzoic acid, even with electron donors. Steric and solvation effects complicate resonance. Do not assume a universal ortho effect for all acids or bases."
 ],
 [
  "Organic foundations & nomenclature",
  "Basicity versus nucleophilicity",
  [],
  "Basicity is equilibrium proton affinity; nucleophilicity is kinetic attack at an electrophile. tert-Butoxide is strong base but hindered nucleophile. Iodide can be a good nucleophile yet weak base."
 ],
 [
  "Organic foundations & nomenclature",
  "Aromatic electron counting by orbital participation",
  [
   "4n+2\\quad(n=0,1,2,\\ldots)"
  ],
  "Cyclic, planar, continuously conjugated first. Pyridine lone pair outside pi system; pyrrole lone pair supplies two electrons. Empty p orbital supplies zero; p lone pair two; radical one."
 ],
 [
  "Organic foundations & nomenclature",
  "Antiaromatic versus nonaromatic",
  [
   "4n\\quad(n=1,2,\\ldots)"
  ],
  "Cyclobutadiene antiaromatic in planar conjugated geometry. Cyclooctatetraene adopts nonplanar tub, nonaromatic. Cyclopentadienyl anion has 6 pi electrons; cyclopropenyl cation 2."
 ],
 [
  "Organic foundations & nomenclature",
  "Keto-enol tautomerism and enol stabilisation",
  [
   "\\ce{RCOCH2R' <=> RC(OH)=CHR'}"
  ],
  "Transfer an alpha proton and shift pi bond. Tautomers are actual constitutional isomers, not resonance forms. Conjugation, aromaticity and intramolecular H-bonding can favour enol, e.g. beta-dicarbonyl compounds."
 ],
 [
  "Organic foundations & nomenclature",
  "CIP priority tie-break and multiple bonds",
  [],
  "Compare atomic number first, isotope mass next; compare sorted next-layer atomic-number lists at first difference. Duplicate atoms for multiple bonds. Do not prioritize molecular mass or longest chain."
 ],
 [
  "Organic foundations & nomenclature",
  "Fischer projection sign rules",
  [],
  "Horizontal bonds point toward viewer, vertical away. Rotate Fischer 180° in plane without changing configuration; 90° is not equivalent. One interchange inverts, two retain. Reverse clockwise result if lowest priority horizontal."
 ],
 [
  "Organic foundations & nomenclature",
  "R/S versus optical rotation and D/L",
  [],
  "R/S is configuration; (+)/(−) is measured rotation; D/L is relative configuration, not optical sign. No universal R means positive. Glycine is achiral; L-cysteine usually R by CIP."
 ],
 [
  "Organic foundations & nomenclature",
  "Meso compounds and symmetry",
  [],
  "A meso stereoisomer has stereogenic centres but is achiral by internal symmetry. For 2,3-dichlorobutane RR and SS are enantiomers; RS and SR are same meso compound. Racemate is mixture, meso is one compound."
 ],
 [
  "Organic foundations & nomenclature",
  "Counting stereoisomers without blind powers",
  [
   "N_{\\max}=2^n"
  ],
  "For n independent tetrahedral stereocentres this is an upper bound. Include independent E/Z or other stereogenic elements, remove symmetry duplicates, identify meso and mirror pairs. Do not assume every centre independently variable in constrained rings."
 ],
 [
  "Organic foundations & nomenclature",
  "Enantiomers, diastereomers and epimers",
  [],
  "Mirror nonsuperimposable = enantiomers; stereoisomers not mirror = diastereomers. Epimers differ at exactly one of several stereocentres; anomers differ at newly formed anomeric centre. Enantiomers share most achiral physical properties."
 ],
 [
  "Organic foundations & nomenclature",
  "Optical purity and specific rotation",
  [
   "\\alpha_{\\rm obs}=[\\alpha]lc",
   "ee=\\frac{|n_R-n_S|}{n_R+n_S}\\times100\\%",
   "ee=|\\alpha_{\\rm mix}/\\alpha_{\\rm pure}|\\times100\\%"
  ],
  "Same temperature, wavelength and solvent; l in dm, concentration convention consistent. Rotation ratio valid for only two enantiomers. Major fraction=(1+ee_fraction)/2."
 ],
 [
  "Organic foundations & nomenclature",
  "E/Z and cis/trans eligibility",
  [],
  "Each alkene carbon must carry two different groups. Rank both ends separately by CIP: same side higher priorities Z, opposite E. Cis/trans for comparable named groups may differ from E/Z."
 ],
 [
  "Organic foundations & nomenclature",
  "Ring stereochemistry and cis/trans substitution",
  [],
  "For substituted cycloalkanes compare up/down rather than axial/equatorial. A chair flip swaps axial and equatorial but preserves cis/trans and configuration. Small rings constrain trans cycloalkenes."
 ],
 [
  "Organic foundations & nomenclature",
  "Allenes and axial chirality · extension",
  [],
  "Odd number of cumulated double bonds (e.g. three) has coplanar terminal substituent planes; even number (allene) perpendicular. Allene with two different groups at each end can be axially chiral without tetrahedral centre."
 ],
 [
  "Organic foundations & nomenclature",
  "Newman projection and ethane torsional energy",
  [],
  "View along C–C bond: front dot, rear circle. Staggered minima, eclipsed maxima; 60° separates them. Conformations interconvert without breaking bonds."
 ],
 [
  "Organic foundations & nomenclature",
  "Butane anti, gauche and eclipsed conformations",
  [],
  "Anti at 180° is lowest; gauche at ±60° local minima; fully eclipsed methyl/methyl at 0° highest. Other eclipsed conformations at 120° and 240°."
 ],
 [
  "Organic foundations & nomenclature",
  "Cyclohexane chair flip and stability",
  [],
  "Chair lowest; twist-boat below boat; half-chair high barrier. Axial bonds alternate up/down. Bulky groups prefer equatorial to avoid 1,3-diaxial interactions."
 ],
 [
  "Organic foundations & nomenclature",
  "Disubstituted cyclohexane diequatorial test",
  [],
  "Trans-1,2; cis-1,3; trans-1,4 can be diequatorial. Other corresponding cis/trans patterns must be axial/equatorial in either chair. Largest substituent generally prefers equatorial."
 ],
 [
  "Organic foundations & nomenclature",
  "Reaction coordinate diagram and rate law",
  [
   "k=Ae^{-E_a/RT}"
  ],
  "Transition state is maximum; intermediate is local minimum. Rate depends on barrier from preceding state and concentrations. Catalyst changes path not equilibrium constant."
 ],
 [
  "Organic foundations & nomenclature",
  "Electron-pushing conventions",
  [],
  "Full curved arrow starts at lone pair or bond and ends at electron acceptor or new bond; fishhook moves one electron. Check charge and valence after each step."
 ],
 [
  "Organic foundations & nomenclature",
  "Steric versus stereoelectronic constraints",
  [],
  "Strong nucleophile may fail if backside access blocked; E2 often needs anti-periplanar bonds. Conformation and orbital geometry must be checked before using reactivity rankings."
 ],
 [
  "Organic foundations & nomenclature",
  "Chemoselective, regioselective and stereoselective",
  [],
  "Chemoselective chooses functional group, regioselective chooses position, stereoselective prefers one stereoisomer. Stereospecific mechanism maps distinct starting stereoisomers to distinct products."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Statistical radical halogenation products",
  [
   "f_i=n_i k_i/\\sum_jn_jk_j"
  ],
  "Count chemically equivalent hydrogens and relative per-H rates at specified conditions. Bromination much more selective than chlorination. Include stereoisomers only if asked."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Radical chain initiation propagation termination",
  [
   "\\ce{Cl2 ->[h\\nu] 2Cl^.}",
   "\\ce{Cl^. + RH -> HCl + R^.}",
   "\\ce{R^. + Cl2 -> RCl + Cl^.}"
  ],
  "Propagation regenerates radical; termination combines radicals or disproportionates. Product distribution depends on rate, hydrogen type and conditions."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Sabatier reduction and metal surface",
  [
   "\\ce{RCH=CHR' + H2 ->[Ni/Pd/Pt] RCH2CH2R'}"
  ],
  "Hydrogen atoms usually add syn to an adsorbed pi bond; alkene reduction does not automatically create stereocentres."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Alkene elimination substrate and base choice",
  [],
  "Small strong base often gives Zaitsev; bulky base favours accessible beta H and Hofmann product. Conjugation and anti geometry may override substitution count."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Alkene stability versus heat of hydrogenation",
  [],
  "For isomeric alkenes giving same alkane, lower heat released means more stable starting alkene. Trans often more stable than cis; conjugation stabilises. Compare like endpoints only."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Hydroboration oxidation and stereochemistry",
  [
   "\\ce{RCH=CH2 ->[1.BH3][2.H2O2/OH-] RCH2CH2OH}"
  ],
  "Boron adds to less hindered carbon, H and B syn; oxidation replaces B by OH with retention. No free carbocation or rearrangement."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "HBr radical anti-Markovnikov mechanism",
  [
   "\\ce{Br^. + CH2=CHR -> BrCH2-CH^.R}",
   "\\ce{BrCH2-CH^.R + HBr -> BrCH2CH2R + Br^.}"
  ],
  "Peroxide initiates chain for HBr; HCl/HI propagation energetics unsuitable. Regioselectivity follows radical stability."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Ozonolysis inverse reconstruction",
  [
   "\\ce{R2C=CR'2 ->[1.O3][2.Zn/H2O] R2C=O + R'2C=O}"
  ],
  "Join carbonyl carbon atoms by double bond and remove both O atoms. Reductive workup retains aldehydes; oxidative workup may convert aldehydes to acids."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Oxidative cleavage of alkene by hot permanganate",
  [],
  "Alkene carbon with no H yields ketone; one H gives carboxylic acid; terminal CH2 can oxidize to CO2 under vigorous conditions. Draw cleavage before counting carbons."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Alkyne hydration regioselectivity",
  [
   "\\ce{RC#CH ->[HgSO4/H2SO4][H2O] RCOCH3}",
   "\\ce{RC#CH ->[1.R2BH][2.H2O2/OH-] RCH2CHO}"
  ],
  "Ethyne with Hg²⁺ gives acetaldehyde, not methyl ketone. Bulky borane favours terminal aldehyde; enol tautomerises."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Acetylide synthesis and its limitations",
  [
   "\\ce{RC#CH + NaNH2 -> RC#CNa + NH3}",
   "\\ce{RC#CNa + R'X -> RC#CR' + NaX}"
  ],
  "Primary or methyl electrophile preferred; secondary/tertiary favour elimination. Terminal alkyne has acidic proton; internal does not."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Diene addition 1,2 versus 1,4",
  [],
  "Allylic carbocation resonance places charge at two sites. For simple conjugated diene HBr addition, low-temperature short-time kinetic product often 1,2; equilibrium often more stable 1,4. Not universal."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Diels–Alder cycloaddition · extension",
  [],
  "Conjugated diene must adopt s-cis; alkene/alkyne dienophile forms six-membered ring. Stereospecific: dienophile relative configuration preserved. Electron-rich diene plus electron-poor dienophile favoured."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Allylic and benzylic bromination with NBS",
  [
   "\\ce{RCH=CHCH3 ->[NBS,h\\nu] RCH=CHCH2Br}"
  ],
  "Low Br2 concentration favours radical substitution over addition. Allylic resonance may give multiple positional products; shown product is one possible outcome."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Epoxidation and anti diol formation",
  [
   "\\ce{C=C ->[mCPBA] epoxide ->[H3O+] trans\\ diol}"
  ],
  "Epoxidation is stereospecific syn oxygen transfer; anti diol results from subsequent backside opening. Do not call direct epoxidation anti addition."
 ],
 [
  "Aromatic hydrocarbons",
  "Aromatic ions and heterocycles",
  [],
  "Cyclopentadienyl anion, tropylium cation, pyrrole, furan, thiophene and pyridine each have six aromatic pi electrons. In furan and thiophene only one lone pair participates."
 ],
 [
  "Aromatic hydrocarbons",
  "EAS sigma complex resonance",
  [],
  "Electrophile adds to ring, forming nonaromatic arenium ion; base removes H to restore aromaticity. Identify charge-bearing resonance positions to explain orientation."
 ],
 [
  "Aromatic hydrocarbons",
  "Directing effects of protonated and acylated amino groups",
  [],
  "NH2 strongly o/p directs; NH3+ meta directs; NHCOCH3 o/p directs but less activating. Protonation changes lone pair availability."
 ],
 [
  "Aromatic hydrocarbons",
  "Multiple substituents and competing directors",
  [],
  "If directing groups agree, site reinforced. If conflict, stronger activator often controls, with steric preference away from crowded positions. Predict major not exclusive product."
 ],
 [
  "Aromatic hydrocarbons",
  "Friedel–Crafts alkylation versus acylation",
  [
   "\\ce{C6H6 + RCOCl ->[AlCl3][H2O] C6H5COR}"
  ],
  "Acylium ion resonance stabilised, no ordinary alkyl carbocation shift; acylation deactivates ring and limits further substitution. Strongly deactivated rings fail; free amines complex Lewis acid."
 ],
 [
  "Aromatic hydrocarbons",
  "Benzylic side-chain oxidation condition",
  [
   "\\ce{ArCH2R ->[KMnO4,\\Delta] ArCOOH}"
  ],
  "At least one benzylic H needed for ordinary alkylbenzene oxidation. tert-Butylbenzene resists. Carbon side chain beyond benzylic carbon lost under vigorous oxidation."
 ],
 [
  "Aromatic hydrocarbons",
  "Sulfonation as reversible blocking strategy",
  [
   "\\ce{ArH <=>[SO3/H2SO4][H3O+,\\Delta] ArSO3H}"
  ],
  "SO3H meta directing/deactivating; install and remove if suitable for directing other substitutions. Product ratios depend on conditions."
 ],
 [
  "Aromatic hydrocarbons",
  "Toluene ring versus side-chain halogenation",
  [
   "\\ce{PhCH3 ->[Cl2/FeCl3] o/p-ClC6H4CH3}",
   "\\ce{PhCH3 ->[Cl2,h\\nu] PhCH2Cl}"
  ],
  "Lewis acid promotes ring EAS, light radical side-chain substitution. Excess chlorine can replace additional benzylic hydrogens."
 ],
 [
  "Haloalkanes & haloarenes",
  "SN1 kinetic and stereochemical limits",
  [
   "\\text{rate}=k[RX]"
  ],
  "Carbocation formation slow in classical SN1. Planar intermediate often gives both faces, but ion-pair shielding may yield unequal amounts. Rearrangements possible; not always exactly 50:50."
 ],
 [
  "Haloalkanes & haloarenes",
  "SN2 backside substitution decision",
  [
   "\\text{rate}=k[RX][Nu^-]"
  ],
  "Methyl > primary > secondary, tertiary usually inaccessible. Inversion of geometry does not guarantee R to S because priority order may change."
 ],
 [
  "Haloalkanes & haloarenes",
  "Substitution and elimination competition",
  [],
  "Primary strong small nucleophile often SN2; bulky strong base E2; tertiary strong base E2, weak nucleophile in ionising solvent SN1/E1; secondary needs solvent, temperature and base comparison."
 ],
 [
  "Haloalkanes & haloarenes",
  "E2 stereochemistry on a chair",
  [],
  "For cyclohexane E2, leaving group and beta hydrogen must be trans-diaxial in standard chair mechanism. If leaving group equatorial, flip first. Check whether beta axial H actually exists."
 ],
 [
  "Haloalkanes & haloarenes",
  "Neopentyl, allylic, benzylic and vinyl halides",
  [],
  "Neopentyl is primary yet slow SN2 due to beta branching. Allylic/benzylic can be fast. Vinylic and aryl halides resist ordinary SN1/SN2 due to bonding and geometry."
 ],
 [
  "Haloalkanes & haloarenes",
  "Solvent effects on halide nucleophilicity",
  [],
  "In protic solvents, I− often more nucleophilic than F− due to strong solvation of small F−; polar aprotic often reverses for comparable counterion. Substrate and solvent matter."
 ],
 [
  "Haloalkanes & haloarenes",
  "Finkelstein equilibrium and precipitation",
  [
   "\\ce{RCl/RBr + NaI ->[acetone] RI + NaCl/NaBr v}"
  ],
  "Precipitation drives reaction in dry acetone. Primary SN2 favourable. Swarts uses metal fluorides for alkyl fluoride."
 ],
 [
  "Haloalkanes & haloarenes",
  "Cyanide and nitrite ambident products",
  [
   "\\ce{RX + KCN -> RCN}",
   "\\ce{RX + AgCN -> RNC}",
   "\\ce{RX + KNO2 -> RONO}",
   "\\ce{RX + AgNO2 -> RNO2}"
  ],
  "Standard JEE major products for suitable alkyl halides. Carbon attack adds one carbon to chain; nitro vs nitrite connectivity differs."
 ],
 [
  "Haloalkanes & haloarenes",
  "Aryl nucleophilic substitution by benzyne · extension",
  [],
  "Strong base removes ortho H and halide, forms benzyne; nucleophile adds to either aryne carbon. Can give regioisomers. Requires suitable adjacent H in classical elimination–addition."
 ],
 [
  "Haloalkanes & haloarenes",
  "Grignard reagent preparation and incompatibilities",
  [
   "\\ce{RX + Mg ->[dry ether] RMgX}"
  ],
  "Dry ether coordinates Mg; active H in water, alcohol, acid or terminal alkyne quenches reagent. Direct coupling of ordinary alkyl halides with RMgX is not a general clean reaction."
 ],
 [
  "Haloalkanes & haloarenes",
  "Chlorobenzene to phenol conditions",
  [
   "\\ce{C6H5Cl ->[NaOH,623 K,300 atm] C6H5ONa ->[H+] C6H5OH}"
  ],
  "Unactivated aryl halide needs harsh Dow conditions. Activated o/p nitro haloarene can undergo nucleophilic aromatic substitution much more readily."
 ],
 [
  "Alcohols, phenols & ethers",
  "Alcohol dehydration versus intermolecular ether formation",
  [
   "\\ce{2C2H5OH ->[conc.H2SO4,413 K] C2H5OC2H5 + H2O}",
   "\\ce{C2H5OH ->[conc.H2SO4,443 K] CH2=CH2 + H2O}"
  ],
  "Standard ethanol case. Secondary and tertiary alcohols often favour elimination; temperature alone not universal."
 ],
 [
  "Alcohols, phenols & ethers",
  "Alcohol oxidation with PCC, Jones and Cu",
  [
   "\\ce{RCH2OH ->[PCC] RCHO}",
   "\\ce{RCH2OH ->[Cr(VI),H2O] RCOOH}",
   "\\ce{R2CHOH ->[Cu,573 K] R2CO + H2}"
  ],
  "Tertiary alcohol lacks carbinol H; ordinary oxidation not clean, hot Cu favours dehydration. Primary on hot Cu yields aldehyde."
 ],
 [
  "Alcohols, phenols & ethers",
  "Grignard carbonyl carbon accounting",
  [
   "\\ce{RMgX + HCHO ->[1.ether][2.H3O+] RCH2OH}",
   "\\ce{RMgX + CO2 ->[1.ether][2.H3O+] RCOOH}"
  ],
  "Formaldehyde primary, other aldehyde secondary, ketone tertiary after workup. CO2 adds one carbon. Esters generally consume two equivalents for tertiary alcohol."
 ],
 [
  "Alcohols, phenols & ethers",
  "Epoxide opening regiochemistry",
  [
   "\\ce{epoxide + RMgX ->[1.ether][2.H3O+] alcohol}"
  ],
  "Under basic/nucleophilic conditions attack less substituted epoxide carbon by SN2. Acid-catalysed opening often favours more substituted carbon with carbocation-like character; backside opening."
 ],
 [
  "Alcohols, phenols & ethers",
  "Alcohol acidity and sodium versus hydroxide",
  [],
  "Alcohols evolve H2 with sodium metal; ordinary alcohols not appreciably deprotonated by aqueous NaOH. Phenols react with NaOH but ordinary phenol does not react with NaHCO3 to release CO2."
 ],
 [
  "Alcohols, phenols & ethers",
  "Phenol acidity and nitro positional effects",
  [],
  "Nitro at ortho/para stabilises phenoxide by resonance plus induction; meta mainly induction. Multiple nitro groups strengthen acidity. Solvation and intramolecular H-bonding influence exact order."
 ],
 [
  "Alcohols, phenols & ethers",
  "Phenol to benzene and quinone",
  [
   "\\ce{C6H5OH + Zn ->[\\Delta] C6H6 + ZnO}",
   "\\ce{phenol ->[oxidation] p-benzoquinone}"
  ],
  "Zinc dust removes oxygen; suitable strong oxidation gives quinone, not a general simple oxidation of phenol to ketone."
 ],
 [
  "Alcohols, phenols & ethers",
  "Phenol substitution reagent control",
  [
   "\\ce{PhOH ->[Br2/H2O] 2,4,6-tribromophenol}",
   "\\ce{PhOH ->[Br2/CS2] o/p-bromophenol}"
  ],
  "Aqueous bromine gives white precipitate; controlled nonpolar medium gives mono substitution, often para major."
 ],
 [
  "Alcohols, phenols & ethers",
  "Williamson ether retrosynthesis",
  [],
  "Break target C–O at methyl/primary carbon if possible; use that side as alkyl halide, other as alkoxide/phenoxide. Anisole from phenoxide plus methyl iodide, not bromobenzene plus methoxide."
 ],
 [
  "Alcohols, phenols & ethers",
  "Ether cleavage of anisole and unsymmetrical ethers",
  [
   "\\ce{PhOCH3 + HI -> PhOH + CH3I}"
  ],
  "Aryl sp² carbon does not undergo SN2, so attack methyl. For two alkyl groups consider primary SN2 versus tertiary SN1/E1. Excess hot HX only converts cleavable alkyl alcohols further."
 ],
 [
  "Alcohols, phenols & ethers",
  "Esterification equilibrium and isotope tracing",
  [
   "\\ce{RCOOH + R'OH <=>[H+] RCOOR' + H2O}"
  ],
  "In Fischer esterification, alcohol oxygen usually stays in ester alkoxy group; water loss from acid OH plus H after proton exchange. Remove water or excess reactant drives equilibrium."
 ],
 [
  "Carbonyl compounds & acids",
  "Carbonyl electrophilicity and steric control",
  [],
  "Generally HCHO > aliphatic aldehyde > comparable ketone for nucleophilic addition; electron-withdrawing substituents increase electrophilicity. Conjugation and steric effects can alter order."
 ],
 [
  "Carbonyl compounds & acids",
  "Rosenmund, Stephen and DIBAL aldehydes",
  [
   "\\ce{RCOCl + H2 ->[Pd/BaSO4] RCHO + HCl}",
   "\\ce{RCN ->[SnCl2/HCl][H2O] RCHO}",
   "\\ce{RCOOR' ->[DIBAL-H,-78^\\circ C][H2O] RCHO}"
  ],
  "Poisoned Pd stops acid chloride at aldehyde; Stephen hydrolyses iminium salt; controlled low-temperature DIBAL can stop ester reduction. Not universal at excess/warm conditions."
 ],
 [
  "Carbonyl compounds & acids",
  "Etard and Gattermann–Koch formylation",
  [
   "\\ce{PhCH3 ->[CrO2Cl2][H2O] PhCHO}",
   "\\ce{C6H6 + CO + HCl ->[AlCl3/CuCl] PhCHO}"
  ],
  "Etard oxidises benzylic methyl; Gattermann–Koch formylates aromatic ring under suitable conditions."
 ],
 [
  "Carbonyl compounds & acids",
  "Acid derivative reactivity order",
  [
   "\\text{acid chloride}>\\text{anhydride}>\\text{ester}\\sim\\text{acid}>\\text{amide}"
  ],
  "Approximate nucleophilic acyl substitution trend under suitable conditions, not a universal rate order. Leaving-group ability and activation matter; carboxylate is particularly unreactive."
 ],
 [
  "Carbonyl compounds & acids",
  "Acyl substitution mechanism",
  [],
  "Nucleophile attacks carbonyl, tetrahedral intermediate collapses and leaving group departs. Aldehyde/ketone usually addition because no suitable leaving group bonded to carbonyl carbon."
 ],
 [
  "Carbonyl compounds & acids",
  "HCN addition and new stereocentre",
  [
   "\\ce{RCHO + HCN <=> RCH(OH)CN}"
  ],
  "CN− attacks planar carbonyl then protonation. Achiral substrate with unequal R/H often yields racemic cyanohydrin; formaldehyde product achiral."
 ],
 [
  "Carbonyl compounds & acids",
  "Imine, oxime and hydrazone identities",
  [
   "\\ce{R2CO + H2NOH -> R2C=NOH + H2O}",
   "\\ce{R2CO + H2NNH2 -> R2C=NNH2 + H2O}"
  ],
  "Primary amine gives imine, hydroxylamine oxime, hydrazine hydrazone, semicarbazide semicarbazone. Mild acid promotes dehydration; strong acid protonates nucleophile."
 ],
 [
  "Carbonyl compounds & acids",
  "Acetal protection and hydrolysis",
  [
   "\\ce{RCHO + 2R'OH <=>[H+] RCH(OR')2 + H2O}"
  ],
  "Acetal stable to many bases/nucleophiles; hydrolysed under aqueous acid. Hemiacetal has one OH and one OR on same carbon. Ketal analog from ketone."
 ],
 [
  "Carbonyl compounds & acids",
  "Aldol donor and acceptor mapping",
  [
   "\\ce{2CH3CHO ->[dil.NaOH] CH3CH(OH)CH2CHO ->[\\Delta] CH3CH=CHCHO + H2O}"
  ],
  "Donor alpha carbon bonds to acceptor carbonyl carbon. At least donor has alpha H. Cross aldol with two enolizable partners may form mixtures."
 ],
 [
  "Carbonyl compounds & acids",
  "Intramolecular aldol ring size",
  [],
  "Locate enolate alpha carbon and other carbonyl carbon; count existing path atoms plus new bond. Five and six membered rings generally favoured. Product beta-hydroxy carbonyl may dehydrate."
 ],
 [
  "Carbonyl compounds & acids",
  "Cannizzaro and formaldehyde cross reaction",
  [
   "\\ce{2PhCHO + NaOH -> PhCH2OH + PhCOONa}",
   "\\ce{PhCHO + HCHO + NaOH -> PhCH2OH + HCOONa}"
  ],
  "Aldehydes lacking alpha H disproportionate with concentrated base; in common crossed Cannizzaro formaldehyde preferentially oxidised."
 ],
 [
  "Carbonyl compounds & acids",
  "Iodoform reaction full stoichiometry",
  [
   "\\ce{RCOCH3 + 3I2 + 4NaOH -> RCOONa + CHI3 v + 3NaI + 3H2O}"
  ],
  "Methyl ketones and compounds oxidisable to them (CH3CH(OH)R); ethanol and acetaldehyde positive. Methanol and most other primary alcohols negative."
 ],
 [
  "Carbonyl compounds & acids",
  "Tollens versus Fehling diagnostic exceptions",
  [],
  "Tollens silver mirror: aldehydes, formic acid, reducing sugars, some alpha-hydroxy ketones. Fehling generally aliphatic aldehydes/reducing sugars; aromatic aldehydes usually negative. Terminal alkyne silver acetylide precipitate is not silver mirror."
 ],
 [
  "Carbonyl compounds & acids",
  "Acidic and basic carbonyl deoxygenation",
  [
   "\\ce{R2CO ->[Zn(Hg)/HCl] R2CH2}",
   "\\ce{R2CO ->[NH2NH2/KOH,\\Delta] R2CH2}"
  ],
  "Clemmensen acidic, Wolff–Kishner strongly basic. Choose compatible with other groups; both replace C=O by CH2, not alcohol."
 ],
 [
  "Carbonyl compounds & acids",
  "Carboxylic acid preparation by nitrile hydrolysis",
  [
   "\\ce{RCN ->[H3O+,\\Delta] RCOOH}",
   "\\ce{RX ->[KCN] RCN ->[H3O+] RCOOH}"
  ],
  "Adds one carbon to alkyl halide skeleton; acid hydrolysis passes amide; basic hydrolysis produces carboxylate before acidification."
 ],
 [
  "Carbonyl compounds & acids",
  "Carboxylic acid reaction with bicarbonate",
  [
   "\\ce{RCOOH + NaHCO3 -> RCOONa + CO2 ^ + H2O}"
  ],
  "Effervescence diagnostic for sufficiently acidic group. Ordinary alcohols and phenols negative; very strongly acidic substituted phenols can be exceptions."
 ],
 [
  "Carbonyl compounds & acids",
  "Acid chloride and ester conversions",
  [
   "\\ce{RCOOH + SOCl2 -> RCOCl + SO2 + HCl}",
   "\\ce{RCOCl + 2NH3 -> RCONH2 + NH4Cl}"
  ],
  "Acid chloride activated acyl derivative; alcohol gives ester. Saponification consumes hydroxide stoichiometrically to form carboxylate."
 ],
 [
  "Carbonyl compounds & acids",
  "HVZ alpha halogenation",
  [
   "\\ce{RCH2COOH ->[Br2/red P][H2O] RCHBrCOOH}"
  ],
  "Requires alpha H; acyl bromide enol reacts then hydrolysis. Alpha-halo acid can be converted to alpha-amino or hydroxy acid."
 ],
 [
  "Carbonyl compounds & acids",
  "Beta-keto acid decarboxylation",
  [
   "\\ce{RCOCH2COOH ->[\\Delta] RCOCH3 + CO2}"
  ],
  "Six-membered cyclic transition state gives enol then keto. Malonic acid derivatives also readily decarboxylate; ordinary carboxylic acid not necessarily."
 ],
 [
  "Amines & diazonium salts",
  "Ammonia alkylation and overalkylation",
  [
   "\\ce{RX + NH3 -> RNH2 -> R2NH -> R3N -> R4N+}"
  ],
  "Excess ammonia favours primary but mixture possible. Primary amine is itself nucleophilic. Gabriel avoids overalkylation for suitable primary halides."
 ],
 [
  "Amines & diazonium salts",
  "Reduction of nitrile, nitro and amide",
  [
   "\\ce{RCN ->[LiAlH4] RCH2NH2}",
   "\\ce{RNO2 ->[Sn/HCl][NaOH] RNH2}",
   "\\ce{RCONH2 ->[LiAlH4] RCH2NH2}"
  ],
  "Nitrile carbon retained; amide carbonyl carbon retained as CH2. Hofmann bromamide instead removes carbonyl carbon."
 ],
 [
  "Amines & diazonium salts",
  "Hofmann carbon-count comparison",
  [
   "\\ce{RCONH2 + Br2 + 4NaOH -> RNH2 + 2NaBr + Na2CO3 + 2H2O}"
  ],
  "Only primary amide in classical reaction. Isocyanate intermediate hydrolyses and loses CO2; migrating group usually retains configuration at migration centre."
 ],
 [
  "Amines & diazonium salts",
  "Aniline basicity and ring substituents",
  [],
  "Aniline weaker than ammonia because lone pair delocalises. Electron donors generally increase, electron withdrawers decrease basicity; ortho substituents may reduce solvation and twist ring/N bond."
 ],
 [
  "Amines & diazonium salts",
  "Hinsberg structural classification",
  [
   "\\ce{RNH2 + PhSO2Cl -> PhSO2NHR}",
   "\\ce{R2NH + PhSO2Cl -> PhSO2NR2}"
  ],
  "Primary sulfonamide has acidic N–H and dissolves in alkali then precipitates on acidification; secondary insoluble in alkali; tertiary no sulfonamide but dissolves in dilute acid."
 ],
 [
  "Amines & diazonium salts",
  "Nitrous acid products by amine class",
  [
   "\\ce{RNH2 + HNO2 -> ROH + N2 + H2O}",
   "\\ce{R2NH + HNO2 -> R2N-N=O + H2O}"
  ],
  "Primary aliphatic gives unstable diazonium and often alcohol/rearranged mixture; methylamine gives methanol. Primary aryl at 0–5°C gives diazonium. Secondary nitrosamine; tertiary aliphatic protonated salt."
 ],
 [
  "Amines & diazonium salts",
  "Diazotization and temperature",
  [
   "\\ce{ArNH2 + NaNO2 + 2HCl -> ArN2+Cl- + NaCl + 2H2O}"
  ],
  "Generate nitrous acid in situ at 0–5°C; aryl diazonium stable only under suitable cold conditions. Aliphatic diazonium generally unstable."
 ],
 [
  "Amines & diazonium salts",
  "Diazonium substitutions reagent map",
  [
   "\\ce{ArN2+ ->[CuCl/HCl] ArCl}",
   "\\ce{ArN2+ ->[CuCN] ArCN}",
   "\\ce{ArN2+ ->[H3PO2] ArH}"
  ],
  "CuBr/HBr gives ArBr, KI gives ArI, HBF4 then heat gives ArF, warm water gives ArOH. Nitrogen loss drives transformations."
 ],
 [
  "Amines & diazonium salts",
  "Azo coupling position and pH",
  [
   "\\ce{ArN2+ + PhOH ->[mild\\ base] p-HOC6H4-N=N-Ar}"
  ],
  "Phenoxide activated under mildly alkaline conditions; aniline couples under suitable mildly acidic conditions avoiding complete protonation. Usually para if free, otherwise ortho."
 ],
 [
  "Amines & diazonium salts",
  "Aniline protection and bromination selectivity",
  [
   "\\ce{PhNH2 ->[Ac2O] PhNHCOCH3 ->[Br2] p-BrC6H4NHCOCH3 ->[hydrolysis] p-BrC6H4NH2}"
  ],
  "Unprotected aniline with bromine water yields 2,4,6-tribromoaniline. Acetylation moderates ring activation then hydrolysis restores NH2."
 ],
 [
  "Biomolecules",
  "Monosaccharide classification and carbon number",
  [],
  "Aldose vs ketose by open-chain carbonyl, triose/tetrose/pentose/hexose by carbon count. Glucose aldohexose, fructose ketohexose, ribose aldopentose."
 ],
 [
  "Biomolecules",
  "Glucose Fischer OH sequence",
  [],
  "D-glucose C2–C5 OH sequence right-left-right-right. D-mannose C2 epimer (left-left-right-right); D-galactose C4 epimer (right-left-left-right)."
 ],
 [
  "Biomolecules",
  "D/L designation in sugars",
  [],
  "In Fischer projection with carbonyl near top, look at highest-numbered stereocentre: OH right = D, left = L. Not a prediction of optical rotation."
 ],
 [
  "Biomolecules",
  "Glucose Haworth projection from Fischer",
  [],
  "For conventional D-pyranose orientation, Fischer right maps down, left up; C5 CH2OH up. Alpha anomer OH down, beta up. Anomeric carbon is C1 for glucose."
 ],
 [
  "Biomolecules",
  "Fructose furanose and anomeric carbon",
  [],
  "Fructose ring commonly shown as C2–O–C5 five-membered hemiketal in sucrose. C2 is anomeric, not C1. Free fructose exists in several ring forms."
 ],
 [
  "Biomolecules",
  "Mutarotation and hemiacetal requirement",
  [
   "\\alpha\\text{-D-glucose}\\rightleftharpoons\\text{open chain}\\rightleftharpoons\\beta\\text{-D-glucose}"
  ],
  "Free anomeric OH allows ring opening. Alpha and beta interconvert through open chain, changing optical rotation toward equilibrium. Acetal glycosides do not readily mutarotate."
 ],
 [
  "Biomolecules",
  "Glucose structural evidence and reactions",
  [
   "\\ce{glucose ->[Br2/H2O] gluconic\\ acid}",
   "\\ce{glucose ->[HNO3] glucaric\\ acid}"
  ],
  "Mild bromine oxidises aldehyde; nitric acid both terminal groups; HI/red P gives n-hexane, supporting unbranched chain. Pentaacetate and cyclic form explain lack of some typical aldehyde tests."
 ],
 [
  "Biomolecules",
  "Fructose reducing behaviour",
  [],
  "Fructose reduces Tollens/Fehling in alkaline medium through enediol isomerisation to aldoses. A ketose is not automatically nonreducing."
 ],
 [
  "Biomolecules",
  "Sucrose, maltose and lactose linkages",
  [],
  "Sucrose alpha-D-glucose(1→2)beta-D-fructose both anomeric centres engaged, nonreducing. Maltose alpha(1→4) glucose-glucose and lactose beta(1→4) galactose-glucose have free anomeric centre, reducing."
 ],
 [
  "Biomolecules",
  "Invert sugar and hydrolysis",
  [
   "\\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}"
  ],
  "Sucrose gives equimolar glucose and fructose; strongly levorotatory fructose dominates mixture, inversion of optical rotation. Do not infer signs from D/L."
 ],
 [
  "Biomolecules",
  "Starch, cellulose and glycogen structures",
  [],
  "Amylose linear alpha(1→4), amylopectin alpha(1→4) with alpha(1→6) branches, glycogen more highly branched. Cellulose beta(1→4) straight chains and H-bonding; humans lack cellulase."
 ],
 [
  "Biomolecules",
  "Amino acid side chains and acid-base forms",
  [
   "\\ce{H3N+CHRCOOH <=> H3N+CHRCOO- <=> H2NCHRCOO-}"
  ],
  "Low pH cation, intermediate zwitterion, high pH anion. Glycine achiral; proline secondary amino group; cysteine thiol."
 ],
 [
  "Biomolecules",
  "Isoelectric point of acidic and basic amino acids",
  [
   "pI=\\tfrac12(pK_{a,i}+pK_{a,j})"
  ],
  "Average the two dissociation steps bracketing neutral zwitterion; acidic side chains use lower two pKa, basic side chains higher two in usual cases. Not always average of carboxyl and amino."
 ],
 [
  "Biomolecules",
  "Peptide sequence counting and water loss",
  [
   "N_{\\rm bonds}=n-1,\\quad M_{\\rm peptide}=\\sum M_i-18(n-1)"
  ],
  "Linear peptide n residues; cyclic n peptide bonds and n waters. Ordered sequences with repeated residues use n!/(multiplicity factorials) if every permutation allowed."
 ],
 [
  "Biomolecules",
  "Protein structure and denaturation",
  [],
  "Primary sequence peptide bonds; secondary alpha helix/beta sheet backbone H bonds; tertiary 3D fold, disulfide and other interactions; quaternary multiple subunits. Ordinary denaturation disrupts higher structure not peptide sequence."
 ],
 [
  "Biomolecules",
  "Vitamins and deficiency map",
  [],
  "Fat-soluble A,D,E,K; water-soluble B and C. A night blindness, B1 beriberi, B12 pernicious/megaloblastic anaemia, C scurvy, D rickets, K impaired clotting. E antioxidant; deficiency can cause neuromuscular problems."
 ],
 [
  "Biomolecules",
  "Nucleoside versus nucleotide",
  [],
  "Base + sugar = nucleoside; plus phosphate = nucleotide. Purines A,G two rings; pyrimidines C,T,U one. DNA 2-deoxyribose and T, RNA ribose and U."
 ],
 [
  "Biomolecules",
  "DNA base composition and H-bond calculation",
  [
   "A=T,\\quad G=C",
   "N_{H}=2N_{AT}+3N_{GC}"
  ],
  "Double-stranded DNA only; if N base pairs, N_AT+N_GC=N. Antiparallel strands complementary. Single-stranded RNA need not obey Chargaff ratios."
 ],
 [
  "Biomolecules",
  "DNA phosphodiester and strand direction",
  [],
  "3′ OH of one sugar connects via phosphate to 5′ carbon of next. Complementary DNA strands antiparallel; read sequences in specified 5′→3′ direction."
 ],
 [
  "Purification & elemental analysis",
  "Solvent extraction multiple portions",
  [
   "f_{\\rm remaining}=(V_a/(V_a+KV_o))^n"
  ],
  "K=Corganic/Caqueous, each fresh organic portion volume Vo, aqueous volume Va constant. For fixed total extractant, multiple smaller extractions generally more effective."
 ],
 [
  "Purification & elemental analysis",
  "Chromatographic retention factor",
  [
   "R_f=d_{\\rm spot}/d_{\\rm solvent\\ front}"
  ],
  "Measure both from same pencil baseline; solvent front above spot. Rf is dimensionless and condition-dependent. Strong adsorption often lowers Rf in normal phase."
 ],
 [
  "Purification & elemental analysis",
  "Fractional distillation and azeotrope limitation",
  [],
  "Fractionating column repeated vaporisation-condensation for close boiling liquids; simple for large difference; vacuum for high-boiling thermally sensitive; azeotrope not separated completely by ordinary fractional distillation."
 ],
 [
  "Purification & elemental analysis",
  "Steam distillation of immiscible liquids",
  [
   "P=P_A^\\circ+P_B^\\circ,\\quad m_A/m_B=P_A^\\circ M_A/(P_B^\\circ M_B)"
  ],
  "Immiscible steam-volatile organic compound; mixture boils below either pure component boiling point under suitable conditions. Vapour mole ratio equals partial pressure ratio."
 ],
 [
  "Purification & elemental analysis",
  "Crystallisation solvent choice",
  [],
  "High solubility hot, low cold; impurities insoluble or stay dissolved; filter insoluble hot, cool crystallise, wash with cold solvent. Activated charcoal removes some coloured impurities."
 ],
 [
  "Purification & elemental analysis",
  "Combustion elemental mass fractions",
  [
   "\\%C=\\frac{12m_{CO_2}}{44m_s}100",
   "\\%H=\\frac{2m_{H_2O}}{18m_s}100"
  ],
  "Complete combustion and quantitative collection. Oxygen by difference only if all other elements known."
 ],
 [
  "Purification & elemental analysis",
  "Dumas nitrogen gas correction",
  [
   "\\%N=\\frac{28V_{\\rm STP}}{22400m_s}100",
   "V_{\\rm STP}=V(P-p_{\\rm vap})273.15/(760T)"
  ],
  "Volume in mL, pressure mmHg, sample g, traditional 1 atm STP. Correct water vapour only if collected wet."
 ],
 [
  "Purification & elemental analysis",
  "Kjeldahl nitrogen titration",
  [
   "\\%N=1.4NV_{\\rm mL}/m_s"
  ],
  "N is normality of net acid neutralised by NH3, sample g. Classical method does not directly estimate nitro, azo, or ring nitrogen in many cases."
 ],
 [
  "Purification & elemental analysis",
  "Carius halogen and sulphur analysis",
  [
   "\\%X=\\frac{M_Xm_{AgX}}{M_{AgX}m_s}100",
   "\\%S=\\frac{32m_{BaSO_4}}{233m_s}100"
  ],
  "Complete conversion to weighed precipitate. F is not determined by this AgX precipitation because AgF soluble."
 ],
 [
  "Purification & elemental analysis",
  "Phosphorus gravimetric analysis",
  [
   "\\%P=\\frac{62m_{Mg_2P_2O_7}}{222m_s}100"
  ],
  "If phosphorus measured as magnesium pyrophosphate. For other weighed compounds calculate phosphorus mass fraction from its stoichiometry."
 ],
 [
  "Practical chemistry & salt analysis",
  "Lassaigne fusion and nitrogen–sulphur interference",
  [
   "\\ce{Na + C + N -> NaCN}",
   "\\ce{2Na + S -> Na2S}",
   "\\ce{Na + C + N + S -> NaSCN}"
  ],
  "Fusion converts covalent elements to ions. Both N and S may form thiocyanate giving blood-red Fe³⁺ complex; excess sodium can convert SCN− to CN− and S²−."
 ],
 [
  "Practical chemistry & salt analysis",
  "Prussian blue test and sulphide colours",
  [],
  "Nitrogen: sodium extract with FeSO4, boil then acidify/oxidise gives Prussian blue. Sulphide: sodium nitroprusside violet; lead acetate black PbS. No colour alone without proper reagents."
 ],
 [
  "Practical chemistry & salt analysis",
  "Halogen test pretreatment and ammonia solubility",
  [],
  "Boil sodium extract with dilute HNO3 before AgNO3 to remove CN−/S²− interference. AgCl white soluble dilute NH3; AgBr pale yellow soluble concentrated NH3; AgI yellow insoluble NH3."
 ],
 [
  "Practical chemistry & salt analysis",
  "Alcohol ceric ammonium nitrate and Lucas tests",
  [],
  "CAN gives red complex with many alcohols, not universal identification. Lucas ZnCl2/HCl turbidity: tertiary immediate, secondary minutes, ordinary primary slow at room temp; allylic/benzylic exceptions."
 ],
 [
  "Practical chemistry & salt analysis",
  "Phenol ferric chloride and bromine water",
  [],
  "Many phenols give coloured Fe³⁺ complex; enols can also respond. Phenol gives white 2,4,6-tribromophenol with bromine water. Distinguish from alkene bromine decolourisation."
 ],
 [
  "Practical chemistry & salt analysis",
  "Carbonyl 2,4-DNP and aldehyde discrimination",
  [],
  "2,4-DNPH gives yellow/orange precipitate for many aldehydes and ketones, not ordinary acids/esters. Follow with Tollens or Schiff and iodoform where relevant."
 ],
 [
  "Practical chemistry & salt analysis",
  "Carbohydrate Molisch, Benedict and iodine",
  [],
  "Molisch violet interface for carbohydrates; Benedict brick-red precipitate for reducing sugars; iodine blue-black with starch (amylose complex). Sucrose negative before hydrolysis."
 ],
 [
  "Practical chemistry & salt analysis",
  "Protein biuret and ninhydrin tests",
  [],
  "Biuret violet with compounds containing enough peptide bonds (typically at least two); ninhydrin purple with most alpha amino acids, proline yellow. Xanthoproteic yellow/orange for aromatic amino acid residues."
 ],
 [
  "Practical chemistry & salt analysis",
  "Functional group test decision sequence",
  [],
  "First acidic bicarbonate test, then carbonyl DNPH, then aldehyde test and iodoform. Phenol FeCl3 and bromine; primary amine carbylamine; unsaturation bromine/KMnO4 can have false positives. Use complementary tests."
 ],
 [
  "Practical chemistry & salt analysis",
  "Organic preparation principles",
  [],
  "Acetanilide by aniline acetylation; p-nitroacetanilide by controlled nitration; aniline yellow azo dye by diazotization and coupling; iodoform by haloform. Distinguish reagent role and purification."
 ],
 [
  "Organic foundations & nomenclature",
  "Homolysis versus heterolysis and electron bookkeeping",
  [],
  "Homolysis shares one electron each, giving radicals; heterolysis transfers bond pair to one atom, giving ions. Count formal charge, not just partial charge. Fishhook versus full curved arrow."
 ],
 [
  "Organic foundations & nomenclature",
  "Carbene singlet and triplet · extension",
  [],
  "Neutral divalent carbon has six valence-shell electrons around C in simple carbene. Singlet paired electrons, triplet two unpaired; singlet methylene often stereospecific cyclopropanation, triplet stepwise. Not all substituted carbenes behave identically."
 ],
 [
  "Organic foundations & nomenclature",
  "Benzylic versus phenyl and allylic versus vinyl centres",
  [],
  "Benzylic/allylic charge adjacent to π system can delocalise; phenyl/vinyl carbocation on sp² carbon is distinct. Do not count a charge on aromatic carbon as ordinary benzyl resonance."
 ],
 [
  "Organic foundations & nomenclature",
  "Negative and positive resonance substituent map",
  [],
  "Lone-pair donors like OH, OR, NH2, NR2 usually +M when directly conjugated. NO2, CN, CHO, COR, COOR attached through carbonyl carbon are −M. Halogens combine −I with +M. Orientation depends on atom connected to ring."
 ],
 [
  "Organic foundations & nomenclature",
  "Amide resonance and restricted rotation",
  [],
  "Amide lone pair delocalises into C=O, C–N has partial double-bond character, N nearly planar, basicity low. Protonation usually on oxygen under suitable conditions. Distinguish amide N from amine N."
 ],
 [
  "Organic foundations & nomenclature",
  "Phenoxide versus benzyl alkoxide resonance",
  [],
  "In PhO⁻ oxygen directly attaches to aromatic ring and can delocalise; in PhCH2O⁻ sp³ CH2 separates O from ring. Phenol substantially more acidic than benzyl alcohol."
 ],
 [
  "Organic foundations & nomenclature",
  "Acidity of carbon hybridisation and activated methylene",
  [],
  "For comparable terminal C–H, sp (alkyne) more acidic than sp² then sp³. Carbonyl-adjacent alpha H is more acidic due to enolate resonance; active methylene flanked by two EWG can be especially acidic."
 ],
 [
  "Organic foundations & nomenclature",
  "Useful approximate acidity scale in water",
  [],
  "Carboxylic acids pKa around 4–5, phenol around 10, alcohol around 16, terminal alkyne roughly 25, simple alkane roughly 50 (last values often extrapolated or solvent-dependent). Compare orders, not exact values across solvents."
 ],
 [
  "Organic foundations & nomenclature",
  "Compare acidity of haloacetic acids",
  [],
  "More electron-withdrawing substituents generally lower pKa; effect decreases with distance. CCl3COOH stronger than CH2ClCOOH stronger than CH3COOH. For monohaloacetic acids F usually strongest, then Cl, Br, I."
 ],
 [
  "Organic foundations & nomenclature",
  "Basicity of pyridine, pyrrole and piperidine",
  [],
  "Piperidine localized aliphatic lone pair generally stronger base; pyridine in-plane lone pair available, pyrrole lone pair forms aromatic sextet and protonation is less favourable. Use conjugate-acid stability."
 ],
 [
  "Organic foundations & nomenclature",
  "Steric inhibition of resonance",
  [],
  "Bulky ortho groups may twist conjugated substituent out of plane, decreasing π overlap. Effect can increase availability of amine lone pair but steric inhibition of protonation/solvation can oppose it. No blanket ranking."
 ],
 [
  "Organic foundations & nomenclature",
  "Intramolecular versus intermolecular hydrogen bonding",
  [],
  "o-Nitrophenol can internally H-bond and be more steam volatile than p-nitrophenol, which forms intermolecular associations. This affects physical properties and acidity/solvation differently."
 ],
 [
  "Organic foundations & nomenclature",
  "Hammond postulate and kinetic control · extension",
  [],
  "Transition state resembles adjacent state closest in energy. Endothermic elementary step often product-like TS; exothermic reactant-like. Useful for radical bromination selectivity, not universal activation-energy calculation."
 ],
 [
  "Organic foundations & nomenclature",
  "Ring strain and comparison by combustion per CH2",
  [],
  "Cyclopropane angle strain and eclipsing, cyclobutane puckered, cyclopentane puckered to reduce torsional strain, cyclohexane chair near strain-free. Compare heats of combustion per CH2 for cycloalkanes of different sizes."
 ],
 [
  "Organic foundations & nomenclature",
  "Alkane constitutional isomer reference counts",
  [
   "N(C_1\\ldots C_{10})=1,1,1,2,3,5,9,18,35,75"
  ],
  "Acyclic saturated hydrocarbons, constitutional isomers only. List distinct skeletons systematically; stereoisomers excluded."
 ],
 [
  "Organic foundations & nomenclature",
  "Symmetric chain E/Z reversal counting · extension",
  [
   "N_{\\rm reversal}=(2^n+2^{\\lceil n/2\\rceil})/2"
  ],
  "Only for n independent binary E/Z elements and identical ends with reversal mapping each E to E and Z to Z, no other symmetry. Burnside count: palindromic configurations fixed by reversal. For n=3 gives 6. Verify eligibility first."
 ],
 [
  "Organic foundations & nomenclature",
  "Enantiotopic and diastereotopic hydrogens · extension",
  [],
  "Replace one H at a time with D: identical products homotopic, enantiomers enantiotopic, diastereomers diastereotopic. Diastereotopic H can react differently even in achiral medium; enantiotopic generally equivalent in achiral environment."
 ],
 [
  "Organic foundations & nomenclature",
  "Nitrogen inversion and stable chirality · extension",
  [],
  "Ordinary pyramidal tertiary amines rapidly invert, often cannot isolate nitrogen enantiomers. Quaternary ammonium with four different substituents or constrained N can be configurationally stable. Sulfoxide S may be stereogenic."
 ],
 [
  "Organic foundations & nomenclature",
  "Atropisomerism of hindered biphenyls · extension",
  [],
  "Restricted rotation around aryl–aryl bond can lead to isolable axial enantiomers when substituents create distinct paths on both ends and rotational barrier sufficient. No tetrahedral chiral centre needed."
 ],
 [
  "Organic foundations & nomenclature",
  "Conformer populations and energy difference · extension",
  [
   "N_2/N_1=(g_2/g_1)e^{-(E_2-E_1)/(RT)}"
  ],
  "Equilibrium idealized population ratio, g degeneracy; for solution free energies use Gibbs energy and corresponding degeneracy convention. Two equivalent gauche wells together may be more populated than one alone."
 ],
 [
  "Organic foundations & nomenclature",
  "Gauche effect exception · extension",
  [],
  "Anti often lowest for butane, but 1,2-difluoroethane can favour gauche through stereoelectronic effects. Do not apply largest separation as universal stability rule."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Alkanes from different carbon-loss routes",
  [
   "\\ce{RCOONa ->[NaOH/CaO] RH}",
   "\\ce{2RCOO- ->[electrolysis] R-R + 2CO2 + 2e-}"
  ],
  "Soda lime loses one C per acid molecule; Kolbe coupling removes two carboxyl carbons total. Mixed Kolbe or Wurtz routes can give multiple products."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Calcium carbide and aluminium carbide hydrolysis",
  [
   "\\ce{CaC2 + 2H2O -> C2H2 + Ca(OH)2}",
   "\\ce{Al4C3 + 12H2O -> 4Al(OH)3 + 3CH4}"
  ],
  "Remember acetylide carbide gives ethyne; methanide gives methane. Not all carbides hydrolyse to simple hydrocarbons."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Alkene bromination through bromonium ion",
  [],
  "π bond attacks Br2, bridged bromonium forms; Br− opens opposite face. In water H2O may attack more substituted carbon to give halohydrin with anti OH/Br. Avoid free carbocation rearrangement assumption."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Syn dihydroxylation versus oxidative cleavage",
  [
   "\\ce{C=C ->[cold\\ dil.\\ KMnO4] vicinal\\ diol}",
   "\\ce{C=C ->[hot\\ KMnO4] cleavage\\ products}"
  ],
  "Cold dilute alkaline permanganate or OsO4 gives syn diol under suitable conditions; vigorous hot oxidant breaks double bond. Baeyer test decolourisation not unique to alkenes."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Terminal alkyne metal acetylide tests",
  [],
  "Ammoniacal AgNO3 gives silver acetylide precipitate (often white); ammoniacal Cu(I) reagent gives red copper acetylide. Internal alkyne lacks terminal acidic H. These tests are not silver mirror."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Alkyne additions with one versus two equivalents",
  [
   "\\ce{RC#CH + HX -> RCX=CH2}",
   "\\ce{RCX=CH2 + HX -> RCX2CH3}"
  ],
  "Normal ionic Markovnikov terminal alkyne, no peroxide; excess often gives geminal dihalide. One equivalent X2 instead gives dihaloalkene; excess X2 tetrahaloalkane."
 ],
 [
  "Aromatic hydrocarbons",
  "Benzene addition and combustion exceptions",
  [
   "\\ce{C6H6 + 3H2 ->[Ni,heat,pressure] C6H12}",
   "\\ce{C6H6 + 3Cl2 ->[h\\nu] C6H6Cl6}"
  ],
  "Aromatic ring generally undergoes substitution; under suitable forcing conditions hydrogenation and photochemical chlorine addition occur. Benzene hexachloride is addition product, distinct from chlorobenzene."
 ],
 [
  "Aromatic hydrocarbons",
  "Heteroaromatic EAS position · extension",
  [],
  "Pyrrole/furan/thiophene often attack at alpha position (C2) due to sigma-complex resonance; pyridine deactivated toward EAS and C3 favoured if reaction possible. Conditions can change products."
 ],
 [
  "Haloalkanes & haloarenes",
  "Rate profile and stereochemistry E1 versus E2",
  [
   "\\text{E1: }r=k[RX]",
   "\\text{E2: }r=k[RX][Base]"
  ],
  "Classical E1 shares carbocation intermediate with SN1; E2 concerted, often anti-periplanar. E1 rearrangements possible; E2 no carbocation rearrangement."
 ],
 [
  "Haloalkanes & haloarenes",
  "Primary substrate with resonance-stabilized allylic leaving group",
  [],
  "Allylic substrates may undergo substitution at original or alternate allylic carbon through resonance/concerted pathways. Track double-bond shift; do not automatically assume rearranged product."
 ],
 [
  "Haloalkanes & haloarenes",
  "Chirality and substitution by thionyl chloride",
  [],
  "Textbook secondary chiral alcohol with SOCl2 alone in suitable nonbasic solvent often SNi retention; with pyridine often inversion by chloride backside attack. Actual stereochemical outcome depends on solvent and substrate."
 ],
 [
  "Alcohols, phenols & ethers",
  "Alcohol ester and alkene route selection",
  [
   "\\ce{ROH + R'COCl -> R'COOR + HCl}",
   "\\ce{ROH ->[acid,heat] alkene}"
  ],
  "Acylation keeps C–O bond at alcohol stereocentre; dehydration removes water and may rearrange. Acylation and Williamson form different functional groups."
 ],
 [
  "Alcohols, phenols & ethers",
  "Salicylic acid and aspirin mapping",
  [
   "\\ce{PhONa + CO2 ->[pressure][H+] o-HOC6H4COOH}",
   "\\ce{o-HOC6H4COOH + (CH3CO)2O -> aspirin + CH3COOH}"
  ],
  "Kolbe–Schmitt carboxylates phenoxide; acetylation occurs at phenolic oxygen in aspirin, carboxyl group remains. Reimer–Tiemann instead introduces CHO."
 ],
 [
  "Alcohols, phenols & ethers",
  "Ether peroxide formation and boiling-point comparison",
  [],
  "Ethers accept H-bonds but lack O–H donor; isomeric alcohols often boil higher. Ethers can slowly form peroxides on exposure to air; this is a property/exam fact, not a preparation method."
 ],
 [
  "Carbonyl compounds & acids",
  "Reduction reaction outcome carbon count",
  [
   "\\ce{RCOOH ->[LiAlH4] RCH2OH}",
   "\\ce{RCOOR' ->[LiAlH4] RCH2OH + R'OH}",
   "\\ce{RCONH2 ->[LiAlH4] RCH2NH2}"
  ],
  "Compare which bond breaks and what atom remains. NaBH4 typically does not reduce unactivated esters, acids or amides under standard textbook conditions."
 ],
 [
  "Carbonyl compounds & acids",
  "Decarboxylation and carbon chain shortening map",
  [
   "\\ce{RCOONa ->[NaOH/CaO] RH}",
   "\\ce{RCOOAg + Br2 ->[\\Delta] RBr + CO2 + AgBr}"
  ],
  "Hunsdiecker reaction is one-carbon-shortening halodecarboxylation (extension); soda lime gives hydrocarbon. Check acid vs silver salt and desired functional group."
 ],
 [
  "Carbonyl compounds & acids",
  "Ester hydrolysis acid versus base",
  [
   "\\ce{RCOOR' + H2O <=>[H+] RCOOH + R'OH}",
   "\\ce{RCOOR' + OH- -> RCOO- + R'OH}"
  ],
  "Acid reversible; base saponification practically driven by carboxylate formation. Acidify to recover free carboxylic acid."
 ],
 [
  "Carbonyl compounds & acids",
  "Intramolecular lactone and lactam formation",
  [],
  "Gamma or delta hydroxy acids may cyclise to favourable five/six-membered lactones; amino acids with suitable separation can form lactams. Count carbonyl C and O/N in ring. Alpha/beta hydroxy acids may react differently."
 ],
 [
  "Carbonyl compounds & acids",
  "Acidic hydrogen on carbonyl and enolate control · extension",
  [],
  "Strong bulky base at low temperature can favour kinetic less hindered enolate; equilibration may favour more substituted/conjugated thermodynamic enolate. Not universal; compare actual substrate."
 ],
 [
  "Carbonyl compounds & acids",
  "Carbonyl conjugate addition versus direct addition",
  [],
  "Hard nucleophiles often add at C=O carbon (1,2), soft cuprates often beta carbon (1,4) of enone. Product of 1,4 after protonation retains carbonyl; do not label every Grignard as exclusively 1,2."
 ],
 [
  "Amines & diazonium salts",
  "Aniline ortho and para selectivity by protection",
  [],
  "Acetylating NH2 lowers activating power without changing usual ortho/para orientation; para often major due to steric hindrance. Then hydrolyse amide. Acid protonation instead produces meta-directing anilinium."
 ],
 [
  "Amines & diazonium salts",
  "Amine salt formation and separation",
  [
   "\\ce{RNH2 + HCl -> RNH3+Cl-}",
   "\\ce{RNH3+ + OH- -> RNH2 + H2O}"
  ],
  "Free amines generally basic; acid extraction makes water-soluble salt, basification releases free base. Amide and aniline basicities differ strongly; quaternary ammonium not neutralised to free amine by ordinary base."
 ],
 [
  "Amines & diazonium salts",
  "Diazonium reaction carbon-count logic",
  [],
  "ArN2+ to ArCN adds carbon; ArCN hydrolysis gives ArCOOH; reduction with H3PO2 removes amino substituent as H. Useful for ring blocking and conversion sequences."
 ],
 [
  "Biomolecules",
  "Amino acid classification essentials",
  [],
  "Asp/Glu acidic side-chain acids; Lys/Arg/His basic side chains; Ser/Thr/Tyr OH; Cys sulfur thiol; Met thioether; Phe/Tyr/Trp aromatic. Gly achiral, proline secondary amine. Essential amino acids depend on nutritional context."
 ],
 [
  "Biomolecules",
  "Essential amino acids recall",
  [],
  "For healthy adults the nine essential amino acids are histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan and valine. Arginine can be conditionally essential."
 ],
 [
  "Biomolecules",
  "Vitamins B2 B3 B6 and folate",
  [],
  "B2 riboflavin, deficiency may cause cheilosis; B3 niacin deficiency pellagra; B6 pyridoxine deficiency neuropathy/anaemia; folate B9 deficiency megaloblastic anaemia. B12 also required for normal neurological function."
 ],
 [
  "Biomolecules",
  "Glucose reduction and glycoside formation",
  [
   "\\ce{glucose ->[H2/Ni] sorbitol}",
   "\\ce{fructose ->[reduction] sorbitol + mannitol}"
  ],
  "Reducing carbonyl to alcohol; fructose C2 reduction creates new stereocentre. Glycoside formation converts anomeric hemiacetal OH to acetal and blocks ordinary mutarotation."
 ],
 [
  "Biomolecules",
  "RNA types and protein synthesis",
  [],
  "mRNA carries coding sequence; tRNA transfers amino acids; rRNA structural/catalytic component of ribosome. DNA replication copies DNA; transcription DNA to RNA; translation RNA information to polypeptide."
 ],
 [
  "Purification & elemental analysis",
  "Empirical and molecular formula scaling",
  [
   "M_{\\rm empirical}=\\sum_i a_i M_i",
   "k=M_{\\rm molecular}/M_{\\rm empirical}"
  ],
  "Convert elemental percentages to moles, divide by smallest, multiply to integers; k must be near integer within measurement error."
 ],
 [
  "Purification & elemental analysis",
  "Kjeldahl back titration equivalence",
  [
   "N_AV_A-N_BV_B=N_{\\rm consumed}V_{\\rm net}",
   "m_N=14(N_AV_A-N_BV_B)/1000"
  ],
  "Volumes in mL, normalities eq/L, initial acid excess followed by base back titration. One equivalent NH3 neutralises one acid equivalent."
 ],
 [
  "Practical chemistry & salt analysis",
  "Carboxylic acid and ester hydroxamic acid tests",
  [],
  "Carboxylic acid evolves CO2 with bicarbonate. Many esters form hydroxamic acid with hydroxylamine under suitable conditions, followed by coloured Fe³⁺ complex. Avoid interpreting coloured complex alone."
 ],
 [
  "Practical chemistry & salt analysis",
  "Unsaturation tests and their false positives",
  [],
  "Alkene/alkyne can consume bromine and cold dilute KMnO4; aldehydes, phenols and other oxidisable substances may also decolourise reagents. Use independent evidence."
 ],
 [
  "Practical chemistry & salt analysis",
  "Practical reaction observations for diazonium coupling",
  [],
  "Aromatic primary amine diazotised cold then coupled with activated aromatic partner gives coloured azo compound. Colour depends on substituents and pH. Do not infer specific dye solely from colour."
 ]
];

const organicDiagrams = {
 "Alkanes, alkenes & alkynes": [
  [
   "E2 anti-periplanar, Zaitsev vs Hofmann & E1cB",
   "E2 Base & Leaving Group Decision Tree",
   "hc_e2_tree",
   "Moderate base + good LG gives Zaitsev (most stable alkene); bulky base (t-BuO⁻) or poor LG (−F, −NR₃⁺) gives Hofmann.",
   "Which alkene is major when a 2° alkyl fluoride reacts with EtO⁻/Δ?",
   "<rect x=\"12\" y=\"58\" width=\"66\" height=\"44\" rx=\"8\" class=\"fill-soft\"/><text x=\"45\" y=\"78\" text-anchor=\"middle\" style=\"font-size:10.5px\">E2 Base</text><text x=\"45\" y=\"92\" text-anchor=\"middle\" style=\"font-size:9.5px\">+ LG</text><line x1=\"78\" y1=\"70\" x2=\"126\" y2=\"36\" class=\"accent\"/><polygon points=\"126.0,36.0 122.7,42.7 118.6,36.9\" class=\"head\"/><line x1=\"78\" y1=\"88\" x2=\"126\" y2=\"120\" class=\"accent\"/><polygon points=\"126.0,120.0 118.5,119.3 122.5,113.4\" class=\"head\"/><rect x=\"128\" y=\"14\" width=\"92\" height=\"42\" rx=\"7\" class=\"fill-soft\"/><text x=\"174\" y=\"32\" text-anchor=\"middle\" style=\"font-size:9.5px\">Moderate Base</text><text x=\"174\" y=\"46\" text-anchor=\"middle\" style=\"font-size:9px\">EtO⁻ + Good LG</text><rect x=\"128\" y=\"100\" width=\"92\" height=\"48\" rx=\"7\" class=\"fill-warn\"/><text x=\"174\" y=\"118\" text-anchor=\"middle\" style=\"font-size:9.5px\">Bulky Base</text><text x=\"174\" y=\"131\" text-anchor=\"middle\" style=\"font-size:9px\">(t-BuO⁻) OR</text><text x=\"174\" y=\"142\" text-anchor=\"middle\" style=\"font-size:8.5px\">Poor LG (F, NR₃⁺)</text><line x1=\"220\" y1=\"35\" x2=\"250\" y2=\"35\" class=\"accent\"/><polygon points=\"250.0,35.0 243.4,38.5 243.4,31.5\" class=\"head\"/><line x1=\"220\" y1=\"124\" x2=\"250\" y2=\"124\" class=\"accent\"/><polygon points=\"250.0,124.0 243.4,127.5 243.4,120.5\" class=\"head\"/><rect x=\"252\" y=\"16\" width=\"78\" height=\"38\" rx=\"7\" class=\"fill-soft\"/><text x=\"291\" y=\"33\" text-anchor=\"middle\" style=\"font-size:10.5px\">Zaitsev</text><text x=\"291\" y=\"46\" text-anchor=\"middle\" style=\"font-size:9px\">(Stable)</text><rect x=\"252\" y=\"105\" width=\"78\" height=\"38\" rx=\"7\" class=\"fill-warn\"/><text x=\"291\" y=\"122\" text-anchor=\"middle\" style=\"font-size:10.5px\">Hofmann</text><text x=\"291\" y=\"135\" text-anchor=\"middle\" style=\"font-size:9px\">(Less sub.)</text>"
  ],
  [
   "Dehalogenation & Non-Classical Carbocation (NCC)",
   "Classical Carbocation vs Non-Classical (NCC)",
   "hc_ncc",
   "E⁺ without lone pair forms classical C⁺ (rearrangement, syn+anti); E⁺ with lone pair (Br₂, Hg(OAc)₂) forms cyclic NCC (no rearrangement, anti-only).",
   "Why does Br₂/CCl₄ addition to alkenes show zero rearrangement and strict anti-stereochemistry?",
   "<rect x=\"12\" y=\"60\" width=\"62\" height=\"40\" rx=\"7\" class=\"fill-soft\"/><text x=\"43\" y=\"84\" text-anchor=\"middle\" style=\"font-size:12px\">C = C</text><line x1=\"74\" y1=\"72\" x2=\"122\" y2=\"38\" class=\"accent\"/><polygon points=\"122.0,38.0 118.7,44.7 114.6,38.9\" class=\"head\"/><line x1=\"74\" y1=\"88\" x2=\"122\" y2=\"122\" class=\"accent\"/><polygon points=\"122.0,122.0 114.6,121.1 118.7,115.3\" class=\"head\"/><rect x=\"124\" y=\"14\" width=\"204\" height=\"52\" rx=\"8\" class=\"fill-soft\"/><text x=\"226\" y=\"31\" text-anchor=\"middle\" style=\"font-size:10px\">E⁺ without lone pair (H⁺)</text><text x=\"226\" y=\"46\" text-anchor=\"middle\" style=\"font-size:9.5px\">Classical C⁺ → Rearrangement</text><text x=\"226\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\">Both Syn &amp; Anti addition</text><rect x=\"124\" y=\"94\" width=\"204\" height=\"58\" rx=\"8\" class=\"fill-warn\"/><text x=\"226\" y=\"111\" text-anchor=\"middle\" style=\"font-size:10px\">E⁺ with lone pair (Br₂, Hg²⁺)</text><text x=\"226\" y=\"126\" text-anchor=\"middle\" style=\"font-size:9.5px\">Cyclic 3-ring NCC → NO Rearr.</text><text x=\"226\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9px\">Backside attack → Anti-only</text>"
  ],
  [
   "Oxymercuration–Demercuration (OMDM) vs HBO vs H⁺/H₂O",
   "Alkene Hydration: H⁺/H₂O vs OMDM vs HBO",
   "hc_omdm_hbo",
   "H⁺/H₂O rearranges; OMDM gives unrearranged Markovnikov alcohol; HBO gives unrearranged syn Anti-Markovnikov alcohol.",
   "Which reagent pair converts 3,3-dimethylbut-1-ene to 3,3-dimethylbutan-2-ol without methyl shift?",
   "<rect x=\"10\" y=\"62\" width=\"74\" height=\"38\" rx=\"7\" class=\"fill-soft\"/><text x=\"47\" y=\"85\" text-anchor=\"middle\" style=\"font-size:11px\">Alkene</text><line x1=\"84\" y1=\"70\" x2=\"128\" y2=\"30\" class=\"accent\"/><polygon points=\"128.0,30.0 125.5,37.1 120.7,31.8\" class=\"head\"/><line x1=\"84\" y1=\"81\" x2=\"128\" y2=\"81\" class=\"accent\"/><polygon points=\"128.0,81.0 121.4,84.5 121.4,77.5\" class=\"head\"/><line x1=\"84\" y1=\"92\" x2=\"128\" y2=\"132\" class=\"accent\"/><polygon points=\"128.0,132.0 120.7,130.2 125.5,124.9\" class=\"head\"/><rect x=\"130\" y=\"12\" width=\"198\" height=\"36\" rx=\"7\" class=\"fill-warn\"/><text x=\"229\" y=\"27\" text-anchor=\"middle\" style=\"font-size:9.5px\">H⁺ / H₂O → Markovnikov</text><text x=\"229\" y=\"41\" text-anchor=\"middle\" style=\"font-size:9px\">Carbocation + Rearrangement</text><rect x=\"130\" y=\"63\" width=\"198\" height=\"36\" rx=\"7\" class=\"fill-soft\"/><text x=\"229\" y=\"78\" text-anchor=\"middle\" style=\"font-size:9.5px\">OMDM: Hg(OAc)₂, NaBH₄</text><text x=\"229\" y=\"92\" text-anchor=\"middle\" style=\"font-size:9px\">Markovnikov • NO Rearr.</text><rect x=\"130\" y=\"114\" width=\"198\" height=\"36\" rx=\"7\" class=\"fill-soft\"/><text x=\"229\" y=\"129\" text-anchor=\"middle\" style=\"font-size:9.5px\">HBO: B₂H₆/THF, H₂O₂/OH⁻</text><text x=\"229\" y=\"143\" text-anchor=\"middle\" style=\"font-size:9px\">Anti-Mark • Syn • NO Rearr.</text>"
  ],
  [
   "KCP vs TCP (conjugated diene) & NBS bromination",
   "1,3-Butadiene + HBr: KCP (1,2) vs TCP (1,4)",
   "hc_kcp_tcp",
   "Lower activation barrier gives 1,2-adduct fastest at −80°C (KCP); more stable internal alkene 1,4-adduct dominates at RT/40°C (TCP).",
   "At room temperature (unspecified T), which adduct is major for 1,3-butadiene + 1 eq. HBr?",
   "<line x1=\"34\" y1=\"142\" x2=\"322\" y2=\"142\"/><line x1=\"34\" y1=\"142\" x2=\"34\" y2=\"18\"/><path d=\"M40 96 Q85 96 112 40 Q135 12 160 66 Q188 52 214 96\" class=\"accent\"/><path d=\"M160 66 Q210 22 252 68 Q280 112 314 114\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><text x=\"20\" y=\"26\" text-anchor=\"middle\" style=\"font-size:11px\">E</text><text x=\"160\" y=\"82\" text-anchor=\"middle\" style=\"font-size:9.5px\">Allylic C⁺</text><text x=\"214\" y=\"112\" text-anchor=\"middle\" style=\"font-size:9.5px\">1,2 (KCP)</text><text x=\"214\" y=\"124\" text-anchor=\"middle\" style=\"font-size:8.5px\">−80°C</text><text x=\"294\" y=\"130\" text-anchor=\"middle\" style=\"font-size:9.5px\">1,4 (TCP)</text><text x=\"294\" y=\"102\" text-anchor=\"middle\" style=\"font-size:8.5px\">More stable</text><text x=\"180\" y=\"156\" text-anchor=\"middle\" style=\"font-size:10px\">Reaction Coordinate</text>"
  ],
  [
   "Birch reduction of aromatics & hydrolysis of carbides",
   "Birch Reduction: EDG vs EWG Regioselectivity",
   "hc_birch",
   "Na/liq. NH₃ gives parallel 1,4-cyclohexadiene: EDG stays ON the double bond (stabilises); EWG stays AWAY from the double bond (destabilises).",
   "In Birch reduction of benzoic acid vs anisole, where does the substituent sit relative to the two C=C bonds?",
   "<rect x=\"12\" y=\"16\" width=\"150\" height=\"134\" rx=\"8\" class=\"fill-soft\"/><text x=\"87\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10.5px\">EDG (−OMe, −Me)</text><polygon points=\"87,52 110,65 110,95 87,108 64,95 64,65\" class=\"fill-soft\"/><line x1=\"68\" y1=\"68\" x2=\"68\" y2=\"92\" class=\"accent\"/><line x1=\"106\" y1=\"68\" x2=\"106\" y2=\"92\" class=\"accent\"/><line x1=\"110\" y1=\"65\" x2=\"128\" y2=\"57\"/><text x=\"142\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9.5px\">EDG</text><text x=\"87\" y=\"132\" text-anchor=\"middle\" style=\"font-size:9.5px\">ON double bond</text><rect x=\"178\" y=\"16\" width=\"150\" height=\"134\" rx=\"8\" class=\"fill-warn\"/><text x=\"253\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10.5px\">EWG (−COOH, −CN)</text><polygon points=\"253,52 276,65 276,95 253,108 230,95 230,65\" class=\"fill-soft\"/><line x1=\"234\" y1=\"68\" x2=\"234\" y2=\"92\" class=\"accent\"/><line x1=\"272\" y1=\"68\" x2=\"272\" y2=\"92\" class=\"accent\"/><line x1=\"253\" y1=\"52\" x2=\"253\" y2=\"39\"/><text x=\"294\" y=\"52\" text-anchor=\"middle\" style=\"font-size:9px\">EWG (sp³)</text><text x=\"253\" y=\"132\" text-anchor=\"middle\" style=\"font-size:9.5px\">AWAY from C=C</text>"
  ],
  [
   "Radical chain initiation propagation termination",
   "Radical chain loop",
   "hc_radical",
   "Propagation consumes and regenerates Cl radical.",
   "Which steps regenerate the chain carrier?",
   "<text x=\"170\" y=\"22\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">Cl₂ → 2Cl• (light)</text><rect x=\"20\" y=\"50\" width=\"128\" height=\"44\" rx=\"6\" class=\"fill-soft\"/><text x=\"84\" y=\"67\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">Cl• + RH</text><text x=\"84\" y=\"84\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">R• + HCl</text><rect x=\"192\" y=\"50\" width=\"128\" height=\"44\" rx=\"6\" class=\"fill-soft\"/><text x=\"256\" y=\"67\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">R• + Cl₂</text><text x=\"256\" y=\"84\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">RCl + Cl•</text><path d=\"M148 72L192 72\" class=\"accent\"/><path d=\"M185.8569220667674 75.35597877022943L192 72L185.8569220667674 68.64402122977057\" class=\"accent\"/><path d=\"M256 95Q170 153 84 95\" class=\"accent\"/><text x=\"170\" y=\"146\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">chain repeats</text>"
  ],
  [
   "Hydroboration oxidation and stereochemistry",
   "Hydroboration product mapping",
   "hc_hbo_new",
   "OH goes to terminal carbon of propene; addition syn.",
   "Which carbon carries OH?",
   "<text x=\"76\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃CH=CH₂</text><path d=\"M130 72L210 72\" class=\"accent\"/><path d=\"M203.8569220667674 75.35597877022943L210 72L203.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"170\" y=\"55\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">BH₃; H₂O₂/OH⁻</text><text x=\"265\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃CH₂CH₂OH</text><text x=\"170\" y=\"125\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">anti-Markovnikov · no rearrangement</text>"
  ],
  [
   "HBr radical anti-Markovnikov mechanism",
   "Peroxide effect",
   "hc_peroxide",
   "Br radical adds to produce more stable carbon radical.",
   "Why does Br attach to terminal carbon?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃CH=CH₂</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Br•</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃ĊHCH₂Br</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">carbon radical</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">HBr</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃CH₂CH₂Br</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">HBr</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">regenerates</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Br•</text>"
  ],
  [
   "Ozonolysis inverse reconstruction",
   "Rejoin carbonyl fragments",
   "hc_ozone",
   "Two acetaldehyde molecules indicate but-2-ene.",
   "Reconstruct alkene from two CH₃CHO.",
   "<text x=\"76\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃CH=CHCH₃</text><path d=\"M130 72L210 72\" class=\"accent\"/><path d=\"M203.8569220667674 75.35597877022943L210 72L203.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"170\" y=\"55\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">O₃; Zn/H₂O</text><text x=\"265\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">2 CH₃CHO</text><text x=\"170\" y=\"125\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">reverse: replace C=O with C=C</text>"
  ],
  [
   "Oxidative cleavage of alkene by hot permanganate",
   "Carbon with 0, 1 or 2 attached H",
   "hc_oxidative",
   "0 H → ketone; 1 H → acid; terminal CH₂ → CO₂.",
   "Predict products from CH₂=C(CH₃)₂.",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R₂C=</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">hot KMnO₄</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R₂C=O</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCH=</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">hot KMnO₄</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCOOH</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₂=</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">vigorous</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CO₂</text>"
  ],
  [
   "Alkyne hydration regioselectivity",
   "Terminal alkyne: ketone versus aldehyde",
   "hc_alkyne",
   "Hg²⁺ route methyl ketone; bulky borane aldehyde.",
   "Which gives propanal from propyne?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃C≡CH</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Hg²⁺ / H₂O</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃COCH₃</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃C≡CH</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">1.R₂BH 2.[O]</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃CH₂CHO</text>"
  ],
  [
   "Diels–Alder cycloaddition · extension",
   "Diels–Alder bond construction",
   "hc_da",
   "Two new σ bonds form at diene ends, one π remains.",
   "Why must the diene be s-cis?",
   "<path d=\"M40 30L82 55V100L40 125M45 25L87 50M87 105L45 130\" class=\"\"/><path d=\"M117 51L117 104\" class=\"\"/><path d=\"M123 51L123 104\" class=\"\"/><path d=\"M148 78L205 78\" class=\"accent\"/><path d=\"M198.8569220667674 81.35597877022943L205 78L198.8569220667674 74.64402122977057\" class=\"accent\"/><polygon points=\"315,78 292.5,116.97114317029974 247.5,116.97114317029974 225,78 247.49999999999997,39.028856829700274 292.5,39.02885682970026\"/><path d=\"M246 42L294 42\" class=\"\"/><text x=\"80\" y=\"150\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">s-cis diene + alkene</text><text x=\"270\" y=\"150\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">cyclohexene</text>"
  ],
  [
   "Epoxidation and anti diol formation",
   "Epoxide opening",
   "hc_epoxide",
   "Epoxide formation retains alkene relative geometry; opening is backside.",
   "Which step produces anti diol?",
   "<text x=\"53\" y=\"75\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">C=C</text><path d=\"M75 70L124 70\" class=\"accent\"/><path d=\"M117.8569220667674 73.35597877022943L124 70L117.8569220667674 66.64402122977057\" class=\"accent\"/><text x=\"98\" y=\"48\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">mCPBA</text><path d=\"M139 88L170 46L201 88Z\" class=\"\"/><text x=\"170\" y=\"42\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">O</text><path d=\"M207 70L255 70\" class=\"accent\"/><path d=\"M248.8569220667674 73.35597877022943L255 70L248.8569220667674 66.64402122977057\" class=\"accent\"/><text x=\"230\" y=\"48\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H₃O⁺</text><path d=\"M266 83L310 83\" class=\"\"/><path d=\"M270 83L258 38L271 39Z\" class=\"accent\"/><path d=\"M306 83L318 125\" class=\"dash\"/><text x=\"260\" y=\"31\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"320\" y=\"141\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text>"
  ],
  [
   "Alkene bromination through bromonium ion",
   "Bromonium bridge and backside opening",
   "org2_bromonium",
   "Br⁺ bridges two carbons, then nucleophile opens anti.",
   "Why does Br₂ addition not need a free carbocation?",
   "<text x=\"52\" y=\"76\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:16px\">C=C</text><path d=\"M80 72L122 72\" class=\"accent\"/><path d=\"M115.8569220667674 75.35597877022943L122 72L115.8569220667674 68.64402122977057\" class=\"accent\"/><path d=\"M138 87L172 43L206 87Z\" class=\"\"/><text x=\"172\" y=\"37\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">Br⁺</text><text x=\"137\" y=\"100\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">C</text><text x=\"207\" y=\"100\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">C</text><path d=\"M212 72L252 72\" class=\"accent\"/><path d=\"M245.8569220667674 75.35597877022943L252 72L245.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"292\" y=\"76\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">Br–C–C–Br</text><text x=\"170\" y=\"147\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">bridged intermediate</text>"
  ],
  [
   "Syn dihydroxylation versus oxidative cleavage",
   "Oxidation strength switch",
   "org2_alkox",
   "Cold dilute oxidation gives diol; hot vigorous oxidation cleaves.",
   "How to preserve the carbon skeleton?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCH=CHR</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">cold KMnO₄</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">vicinal diol</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCH=CHR</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">hot KMnO₄</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">carboxylic acids</text>"
  ],
  [
   "Terminal alkyne metal acetylide tests",
   "Terminal vs internal alkyne",
   "org2_acetylide",
   "Only terminal alkyne has H to replace.",
   "Which gives Ag acetylide?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RC≡CH</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">ammoniacal Ag⁺</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RC≡CAg</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RC≡CR′</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">same test</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">no terminal salt</text>"
  ]
 ],
 "Haloalkanes & haloarenes": [
  [
   "PPS vs PAS solvents & nucleophilicity trends",
   "Solvation Cage: PPS vs PAS Nucleophilicity",
   "hh_pps_pas",
   "PPS H-bonds to small anions (F⁻ caged → I⁻ fastest); PAS solvates only cations leaving F⁻ naked and strongest.",
   "Why is F⁻ the strongest nucleophile in DMSO but the weakest in water?",
   "<rect x=\"12\" y=\"16\" width=\"150\" height=\"134\" rx=\"8\" class=\"fill-soft\"/><text x=\"87\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10.5px\">Polar Protic (PPS)</text><circle cx=\"87\" cy=\"76\" r=\"14\" class=\"fill-warn\"/><text x=\"87\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11px\">F⁻</text><circle cx=\"87\" cy=\"76\" r=\"28\" class=\"dash\"/><text x=\"87\" y=\"46\" text-anchor=\"middle\" style=\"font-size:8.5px\">H-bond cage</text><text x=\"87\" y=\"122\" text-anchor=\"middle\" style=\"font-size:10px\">I⁻ &gt; Br⁻ &gt; Cl⁻ &gt; F⁻</text><text x=\"87\" y=\"138\" text-anchor=\"middle\" style=\"font-size:8.5px\">H₂O, ROH, RCOOH</text><rect x=\"178\" y=\"16\" width=\"150\" height=\"134\" rx=\"8\" class=\"fill-warn\"/><text x=\"253\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10.5px\">Polar Aprotic (PAS)</text><circle cx=\"253\" cy=\"76\" r=\"14\" class=\"fill-soft\"/><text x=\"253\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11px\">F⁻</text><text x=\"253\" y=\"52\" text-anchor=\"middle\" style=\"font-size:9px\">Naked anion!</text><text x=\"253\" y=\"122\" text-anchor=\"middle\" style=\"font-size:10px\">F⁻ &gt; Cl⁻ &gt; Br⁻ &gt; I⁻</text><text x=\"253\" y=\"138\" text-anchor=\"middle\" style=\"font-size:8.5px\">DMF, DMSO, HMPA</text>"
  ],
  [
   "Darzen's process (Sₙi retention vs pyridine Sₙ2 inversion)",
   "Darzen's SOCl₂: Retention (Sₙi) vs Inversion (Pyridine)",
   "hh_darzen",
   "SOCl₂ alone proceeds via cyclic 4-MCTS (Sₙi retention); adding Pyridine generates free Cl⁻ for backside Sₙ2 inversion.",
   "What stereochemical change happens when Pyridine is added to R-OH + SOCl₂?",
   "<rect x=\"10\" y=\"60\" width=\"76\" height=\"42\" rx=\"7\" class=\"fill-soft\"/><text x=\"48\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11px\">R–OH</text><text x=\"48\" y=\"93\" text-anchor=\"middle\" style=\"font-size:9.5px\">+ SOCl₂</text><line x1=\"86\" y1=\"72\" x2=\"132\" y2=\"40\" class=\"accent\"/><polygon points=\"132.0,40.0 128.6,46.7 124.6,40.9\" class=\"head\"/><line x1=\"86\" y1=\"88\" x2=\"132\" y2=\"122\" class=\"accent\"/><polygon points=\"132.0,122.0 124.6,120.9 128.8,115.2\" class=\"head\"/><rect x=\"134\" y=\"16\" width=\"194\" height=\"52\" rx=\"8\" class=\"fill-soft\"/><text x=\"231\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10px\">No base → 4-MCTS (Sₙi)</text><text x=\"231\" y=\"50\" text-anchor=\"middle\" style=\"font-size:9.5px\">100% RETENTION + SO₂↑</text><rect x=\"134\" y=\"96\" width=\"194\" height=\"52\" rx=\"8\" class=\"fill-warn\"/><text x=\"231\" y=\"114\" text-anchor=\"middle\" style=\"font-size:10px\">+ Pyridine → Free Cl⁻ (Sₙ2)</text><text x=\"231\" y=\"130\" text-anchor=\"middle\" style=\"font-size:9.5px\">100% INVERSION</text>"
  ],
  [
   "SN2 backside substitution decision",
   "SN2 inversion geometry",
   "hh_sn2_new",
   "Incoming nucleophile attacks opposite leaving group.",
   "Why is neopentyl slow?",
   "<text x=\"33\" y=\"75\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">Nu⁻</text><path d=\"M52 71L94 71\" class=\"accent\"/><path d=\"M87.8569220667674 74.35597877022943L94 71L87.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"112\" y=\"76\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">C</text><path d=\"M122 71L149 71\" class=\"\"/><text x=\"161\" y=\"75\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">X</text><path d=\"M110 64L89 27L101 28Z\" class=\"\"/><path d=\"M110 81L91 120\" class=\"dash\"/><path d=\"M110 76L143 108\" class=\"\"/><path d=\"M177 75L211 75\" class=\"accent\"/><path d=\"M204.8569220667674 78.35597877022943L211 75L204.8569220667674 71.64402122977057\" class=\"accent\"/><text x=\"260\" y=\"76\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">C</text><path d=\"M247 71L221 71\" class=\"\"/><text x=\"213\" y=\"65\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Nu</text><path d=\"M264 65L291 27L282 26Z\" class=\"\"/><path d=\"M264 81L291 120\" class=\"dash\"/><path d=\"M264 76L231 109\" class=\"\"/><text x=\"170\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">backside → inversion</text>"
  ],
  [
   "SN1 kinetic and stereochemical limits",
   "SN1 planar intermediate",
   "hh_sn1_new",
   "Planar carbocation accessible from both faces; ion pairs may bias attack.",
   "Does SN1 always give equal enantiomers?",
   "<text x=\"50\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">R₃C–X</text><path d=\"M90 72L128 72\" class=\"accent\"/><path d=\"M121.8569220667674 75.35597877022943L128 72L121.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"76\" text-anchor=\"middle\" style=\"font-size:15px\" fill=\"currentColor\" stroke=\"none\">C⁺</text><path d=\"M164 65L147 34\" class=\"\"/><path d=\"M163 83L136 112\" class=\"\"/><path d=\"M180 72L210 72\" class=\"\"/><path d=\"M169 17L169 55\" class=\"accent\"/><path d=\"M165.64402122977057 48.85692206676739L169 55L172.35597877022943 48.85692206676739\" class=\"accent\"/><path d=\"M169 144L169 91\" class=\"accent\"/><path d=\"M172.35597877022943 97.1430779332326L169 91L165.64402122977057 97.1430779332326\" class=\"accent\"/><text x=\"238\" y=\"30\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Nu from either face</text><text x=\"170\" y=\"158\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">planar intermediate</text>"
  ],
  [
   "E2 stereochemistry on a chair",
   "Trans-diaxial E2",
   "hh_e2_chair",
   "Leaving group and adjacent beta H must be anti-periplanar.",
   "If leaving group is equatorial, what must happen first?",
   "<path d=\"M55 91L105 58L156 79L225 39L183 108L110 116Z\" class=\"\"/><path d=\"M225 39L225 10\" class=\"\"/><text x=\"225\" y=\"9\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">X</text><path d=\"M156 79L156 133\" class=\"\"/><text x=\"156\" y=\"146\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">Hβ</text><path d=\"M156 79L225 39\" class=\"accent\"/><text x=\"276\" y=\"92\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">anti axial</text>"
  ],
  [
   "Substitution and elimination competition",
   "Substrate/base decision map",
   "hh_decision_new",
   "Tertiary strong base E2, primary small nucleophile SN2.",
   "What does a bulky base tend to favour?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">1° RX</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">small Nu⁻</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">SN2</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">3° RX</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">strong base</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">E2</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">3° RX</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">weak Nu / solvent</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">SN1/E1</text>"
  ],
  [
   "Cyanide and nitrite ambident products",
   "Ambident nucleophiles",
   "hh_ambident",
   "KCN C-bonded nitrile, AgCN N-bonded isocyanide.",
   "Which reagent lengthens carbon skeleton by one?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RX</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">KCN</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R–C≡N</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RX</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">AgCN</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R–N≡C</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RX</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">AgNO₂</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R–NO₂</text>"
  ],
  [
   "Aryl nucleophilic substitution by benzyne · extension",
   "Benzyne intermediate",
   "hh_benzyne",
   "Eliminate adjacent H and X; attack can give two sites.",
   "Why is an ortho H needed?",
   "<polygon points=\"98,76 80.5,106.31088913245534 45.50000000000001,106.31088913245536 28,76 45.499999999999986,45.689110867544656 80.5,45.68911086754465\"/><circle cx=\"63\" cy=\"76\" r=\"18.55\" class=\"\"/><path d=\"M98 76L117 76\" class=\"\"/><text x=\"125\" y=\"80\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">X</text><path d=\"M80 46L91 30\" class=\"\"/><text x=\"94\" y=\"24\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M133 75L201 75\" class=\"accent\"/><path d=\"M194.8569220667674 78.35597877022943L201 75L194.8569220667674 71.64402122977057\" class=\"accent\"/><polygon points=\"303,76 283,110.64101615137754 243,110.64101615137756 223,76 242.99999999999997,41.358983848622465 283,41.35898384862246\"/><path d=\"M283 42L303 76M279 46L298 76\" class=\"accent\"/><text x=\"170\" y=\"58\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">strong base</text><text x=\"263\" y=\"143\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">aryne</text>"
  ],
  [
   "Rate profile and stereochemistry E1 versus E2",
   "Two barriers versus concerted elimination",
   "org2_e1e2",
   "E1 has intermediate, E2 single transition-state barrier.",
   "Which can rearrange?",
   "<path d=\"M15 10V132H164M176 10V132H325\" class=\"gridline\"/><path d=\"M18 112Q48 107 52 35Q62 12 77 97Q86 120 105 59Q124 24 136 90Q146 112 160 109\" class=\"accent\"/><path d=\"M178 112Q207 110 235 28Q251 5 269 78Q291 118 322 109\" class=\"accent\"/><text x=\"82\" y=\"152\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">E1</text><text x=\"250\" y=\"152\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">E2</text>"
  ]
 ],
 "Alcohols, phenols & ethers": [
  [
   "Cumene migratory aptitude, abnormal Reimer–Tiemann & Zn/K₂Cr₂O₇",
   "Cumene Hydroperoxide Rearrangement",
   "ape_cumene",
   "O₂/hν forms cumene hydroperoxide; acid-catalysed migration (H > 3° > 2° > Ph > 1°) shifts Ph to O, giving Phenol + Acetone.",
   "In hydroperoxide rearrangement, which group receives the −OH group?",
   "<rect x=\"12\" y=\"48\" width=\"72\" height=\"62\" rx=\"8\" class=\"fill-soft\"/><text x=\"48\" y=\"72\" text-anchor=\"middle\" style=\"font-size:10px\">Cumene</text><text x=\"48\" y=\"88\" text-anchor=\"middle\" style=\"font-size:9px\">Ph–CHMe₂</text><line x1=\"84\" y1=\"79\" x2=\"118\" y2=\"79\" class=\"accent\"/><polygon points=\"118.0,79.0 111.4,82.5 111.4,75.5\" class=\"head\"/><text x=\"101\" y=\"69\" text-anchor=\"middle\" style=\"font-size:8.5px\">O₂/hν</text><rect x=\"120\" y=\"44\" width=\"88\" height=\"70\" rx=\"8\" class=\"fill-warn\"/><text x=\"164\" y=\"68\" text-anchor=\"middle\" style=\"font-size:9.5px\">Hydroperox.</text><text x=\"164\" y=\"84\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ph shifts</text><text x=\"164\" y=\"99\" text-anchor=\"middle\" style=\"font-size:9px\">to O (H⁺)</text><line x1=\"208\" y1=\"79\" x2=\"242\" y2=\"79\" class=\"accent\"/><polygon points=\"242.0,79.0 235.4,82.5 235.4,75.5\" class=\"head\"/><text x=\"225\" y=\"69\" text-anchor=\"middle\" style=\"font-size:8.5px\">H₃O⁺</text><rect x=\"244\" y=\"44\" width=\"86\" height=\"70\" rx=\"8\" class=\"fill-soft\"/><text x=\"287\" y=\"68\" text-anchor=\"middle\" style=\"font-size:10.5px\">Ph–OH</text><text x=\"287\" y=\"84\" text-anchor=\"middle\" style=\"font-size:9.5px\">+ Acetone</text><text x=\"287\" y=\"100\" text-anchor=\"middle\" style=\"font-size:8.5px\">Ph &gt; 1°</text>"
  ],
  [
   "Cumene migratory aptitude, abnormal Reimer–Tiemann & Zn/K₂Cr₂O₇",
   "Normal vs Abnormal Reimer–Tiemann (:CCl₂)",
   "ape_rt",
   "Phenol + CHCl₃/NaOH uses singlet :CCl₂ to give o-salicylaldehyde; Pyrrole undergoes ring expansion via triplet carbene to 3-chloropyridine.",
   "What is the electrophilic intermediate in Reimer–Tiemann and what happens with pyrrole?",
   "<rect x=\"12\" y=\"16\" width=\"152\" height=\"134\" rx=\"8\" class=\"fill-soft\"/><text x=\"88\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10.5px\">Normal (Phenol)</text><polygon points=\"88.0,56.0 103.6,65.0 103.6,83.0 88.0,92.0 72.4,83.0 72.4,65.0\" class=\"fill-soft\"/><circle cx=\"88\" cy=\"74\" r=\"10.1\"/><text x=\"88\" y=\"49\" text-anchor=\"middle\" style=\"font-size:9px\">OH</text><text x=\"124\" y=\"68\" text-anchor=\"middle\" style=\"font-size:9px\">CHO</text><text x=\"88\" y=\"114\" text-anchor=\"middle\" style=\"font-size:9.5px\">Singlet :CCl₂</text><text x=\"88\" y=\"132\" text-anchor=\"middle\" style=\"font-size:8.5px\">Salicylaldehyde (o-major)</text><rect x=\"176\" y=\"16\" width=\"152\" height=\"134\" rx=\"8\" class=\"fill-warn\"/><text x=\"252\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10.5px\">Abnormal (Pyrrole)</text><polygon points=\"218,62 232,72 226,90 210,90 204,72\" class=\"fill-soft\"/><text x=\"218\" y=\"82\" text-anchor=\"middle\" style=\"font-size:9px\">N</text><line x1=\"236\" y1=\"78\" x2=\"260\" y2=\"78\" class=\"accent\"/><polygon points=\"260.0,78.0 253.4,81.5 253.4,74.5\" class=\"head\"/><polygon points=\"286.0,62.0 299.9,70.0 299.9,86.0 286.0,94.0 272.1,86.0 272.1,70.0\" class=\"fill-soft\"/><circle cx=\"286\" cy=\"78\" r=\"9.0\"/><text x=\"286\" y=\"103\" text-anchor=\"middle\" style=\"font-size:9px\">N</text><text x=\"312\" y=\"70\" text-anchor=\"middle\" style=\"font-size:9px\">Cl</text><text x=\"252\" y=\"128\" text-anchor=\"middle\" style=\"font-size:8.5px\">Ring Expansion (3-Cl-Py)</text>"
  ],
  [
   "Alcohol oxidation with PCC, Jones and Cu",
   "Primary vs secondary oxidation",
   "ape_ox_new",
   "Primary aldehyde then acid; secondary ketone.",
   "Which oxidant can stop primary alcohol at aldehyde?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCH₂OH</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">PCC</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCHO</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCH₂OH</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Jones</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCOOH</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R₂CHOH</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">[O]</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R₂CO</text>"
  ],
  [
   "Grignard carbonyl carbon accounting",
   "Grignard alcohol classes",
   "ape_grig_new",
   "Formaldehyde gives primary; aldehyde secondary; ketone tertiary.",
   "Which carbon becomes bonded to R?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">HCHO</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">RMgX</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCH₂OH</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R′CHO</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">RMgX</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R′CH(OH)R</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R′COR″</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">RMgX</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R′C(OH)(R)R″</text>"
  ],
  [
   "Ether cleavage of anisole and unsymmetrical ethers",
   "Anisole cleavage",
   "ape_anisole",
   "Break methyl–O not aryl–O.",
   "What products form with HI?",
   "<polygon points=\"80,74 65,99.98076211353316 35.00000000000001,99.98076211353316 20,74 34.999999999999986,48.01923788646685 65,48.01923788646684\"/><circle cx=\"50\" cy=\"74\" r=\"15.9\" class=\"\"/><path d=\"M80 74L100 74\" class=\"\"/><text x=\"125\" y=\"78\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">O–CH₃</text><path d=\"M150 72L218 72\" class=\"accent\"/><path d=\"M211.8569220667674 75.35597877022943L218 72L211.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"183\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">HI</text><polygon points=\"282,74 267.5,99.11473670974871 238.5,99.11473670974873 224,74 238.5,48.88526329025129 267.5,48.88526329025128\"/><circle cx=\"253\" cy=\"74\" r=\"15.370000000000001\" class=\"\"/><path d=\"M282 74L298 74\" class=\"\"/><text x=\"314\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"270\" y=\"133\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">+ CH₃I</text>"
  ],
  [
   "Williamson ether retrosynthesis",
   "Choose the alkyl halide correctly",
   "ape_williamson",
   "Phenoxide plus methyl iodide works; aryl halide plus methoxide ordinary SN2 fails.",
   "Which side must carry leaving group?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhO⁻ + CH₃I</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">SN2</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhOCH₃</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhI + CH₃O⁻</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">ordinary SN2</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">not feasible</text>"
  ],
  [
   "Reducing agents selectivity (LAH, SBH, DIBAL-H, B₂H₆)",
   "Reduction selectivity",
   "ape_red_safe",
   "NaBH₄ mild; LAH broader; controlled DIBAL gives aldehyde.",
   "Which can stop ester reduction at aldehyde?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">aldehyde/ketone</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">NaBH₄</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">alcohol</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">ester/acid</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">LiAlH₄</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">alcohol</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">ester</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">cold DIBAL-H</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">aldehyde</text>"
  ],
  [
   "Salicylic acid and aspirin mapping",
   "Phenol synthesis branch",
   "org2_salicylic",
   "CO₂ adds carboxyl; acetylation modifies phenolic OH.",
   "Which group remains free in aspirin?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhO⁻</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">CO₂ then H⁺</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">o-HOPhCOOH</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">salicylic acid</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">Ac₂O</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">aspirin</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhOH</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">CHCl₃/OH⁻</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">o-HOPhCHO</text>"
  ]
 ],
 "Carbonyl compounds & acids": [
  [
   "Heating of dicarboxylic (Blanc's rule), β,γ-unsat. & hydroxy acids",
   "Blanc's Rule: Heating Dicarboxylic Acids (OMSGAP)",
   "cc_blanc",
   "Oxalic/Malonic decarboxylate; Succinic (4C)/Glutaric (5C) give cyclic anhydrides; Adipic (6C)/Pimelic (7C) give cyclic ketones + CO₂ + H₂O.",
   "What product forms on heating Adipic acid vs Succinic acid?",
   "<rect x=\"10\" y=\"14\" width=\"320\" height=\"138\" rx=\"8\" class=\"fill-soft\"/><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" class=\"dash\"/><line x1=\"10\" y1=\"104\" x2=\"330\" y2=\"104\" class=\"dash\"/><line x1=\"126\" y1=\"14\" x2=\"126\" y2=\"152\"/><text x=\"68\" y=\"34\" text-anchor=\"middle\" style=\"font-size:9.5px\">Oxalic / Malonic</text><text x=\"68\" y=\"48\" text-anchor=\"middle\" style=\"font-size:8.5px\">(2C, 3C)</text><text x=\"228\" y=\"40\" text-anchor=\"middle\" style=\"font-size:9.5px\">Decarboxylation (−CO₂) → Acid</text><text x=\"68\" y=\"78\" text-anchor=\"middle\" style=\"font-size:9.5px\">Succinic / Glutaric</text><text x=\"68\" y=\"92\" text-anchor=\"middle\" style=\"font-size:8.5px\">(4C, 5C)</text><text x=\"228\" y=\"84\" text-anchor=\"middle\" style=\"font-size:9.5px\">5 / 6-ring Cyclic Anhydride (−H₂O)</text><text x=\"68\" y=\"124\" text-anchor=\"middle\" style=\"font-size:9.5px\">Adipic / Pimelic</text><text x=\"68\" y=\"138\" text-anchor=\"middle\" style=\"font-size:8.5px\">(6C, 7C)</text><text x=\"228\" y=\"130\" text-anchor=\"middle\" style=\"font-size:9.5px\">5 / 6-ring Cyclic Ketone (−CO₂, −H₂O)</text>"
  ],
  [
   "Heating of dicarboxylic (Blanc's rule), β,γ-unsat. & hydroxy acids",
   "Heating α, β, γ, δ-Hydroxy Acids",
   "cc_hydroxy_heat",
   "α-Hydroxy → Lactide (6-ring diester); β-Hydroxy → α,β-unsaturated acid; γ/δ-Hydroxy → Lactone (5/6-ring cyclic ester).",
   "Why does heating an α-hydroxy acid form a 6-membered lactide instead of a 3-membered lactone?",
   "<rect x=\"10\" y=\"16\" width=\"98\" height=\"132\" rx=\"8\" class=\"fill-warn\"/><text x=\"59\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">α-Hydroxy</text><text x=\"59\" y=\"56\" text-anchor=\"middle\" style=\"font-size:9px\">2 mol dimerise</text><text x=\"59\" y=\"86\" text-anchor=\"middle\" style=\"font-size:11px\">LACTIDE</text><text x=\"59\" y=\"106\" text-anchor=\"middle\" style=\"font-size:9px\">6-ring diester</text><text x=\"59\" y=\"128\" text-anchor=\"middle\" style=\"font-size:8.5px\">trans = meso</text><rect x=\"120\" y=\"16\" width=\"98\" height=\"132\" rx=\"8\" class=\"fill-soft\"/><text x=\"169\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">β-Hydroxy</text><text x=\"169\" y=\"56\" text-anchor=\"middle\" style=\"font-size:9px\">Dehydration</text><text x=\"169\" y=\"86\" text-anchor=\"middle\" style=\"font-size:10.5px\">C=C–COOH</text><text x=\"169\" y=\"106\" text-anchor=\"middle\" style=\"font-size:9px\">Conjugated</text><text x=\"169\" y=\"128\" text-anchor=\"middle\" style=\"font-size:8.5px\">alkene acid</text><rect x=\"230\" y=\"16\" width=\"98\" height=\"132\" rx=\"8\" class=\"fill-soft\"/><text x=\"279\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">γ / δ-Hydroxy</text><text x=\"279\" y=\"56\" text-anchor=\"middle\" style=\"font-size:9px\">Intramol. ester</text><text x=\"279\" y=\"86\" text-anchor=\"middle\" style=\"font-size:11px\">LACTONE</text><text x=\"279\" y=\"106\" text-anchor=\"middle\" style=\"font-size:9px\">5 / 6-ring</text><text x=\"279\" y=\"128\" text-anchor=\"middle\" style=\"font-size:8.5px\">ω → polyester</text>"
  ],
  [
   "Heating of dicarboxylic (Blanc's rule), β,γ-unsat. & hydroxy acids",
   "6-MCTS Gentle Decarboxylation (β-Keto / β,γ-Unsat.)",
   "cc_6mcts",
   "β-Keto, gem-dicarboxylic, and β,γ-unsaturated acids lose CO₂ on gentle heating via a 6-membered cyclic transition state + tautomerism.",
   "Why do β-keto acids decarboxylate easily on gentle heating while simple monocarboxylic acids do not?",
   "<rect x=\"16\" y=\"30\" width=\"122\" height=\"102\" rx=\"9\" class=\"fill-warn\"/><polygon points=\"77,46 112,62 112,96 77,112 42,96 42,62\" class=\"accent-dash\"/><text x=\"77\" y=\"42\" text-anchor=\"middle\" style=\"font-size:9px\">H···O=C(β)</text><text x=\"77\" y=\"82\" text-anchor=\"middle\" style=\"font-size:10.5px\">6-MCTS</text><text x=\"77\" y=\"124\" text-anchor=\"middle\" style=\"font-size:8.5px\">C–C cleaves</text><line x1=\"142\" y1=\"80\" x2=\"182\" y2=\"80\" class=\"accent\"/><polygon points=\"182.0,80.0 175.4,83.5 175.4,76.5\" class=\"head\"/><text x=\"162\" y=\"70\" text-anchor=\"middle\" style=\"font-size:8.5px\">Gentle Δ</text><rect x=\"186\" y=\"38\" width=\"138\" height=\"84\" rx=\"8\" class=\"fill-soft\"/><text x=\"255\" y=\"62\" text-anchor=\"middle\" style=\"font-size:10.5px\">Enol + CO₂↑</text><line x1=\"255\" y1=\"70\" x2=\"255\" y2=\"92\" class=\"accent\"/><polygon points=\"255.0,92.0 251.5,85.4 258.5,85.4\" class=\"head\"/><text x=\"255\" y=\"108\" text-anchor=\"middle\" style=\"font-size:10px\">Keto (Tautomer)</text>"
  ],
  [
   "Aldol RDS, Perkin condensation, Haloform & Cross-Cannizzaro",
   "Aldol 5-Step Pathway & Cross-Aldol Rule",
   "cc_aldol",
   "Enolate formation → Nucleophilic addition (RDS) → Protonation (Aldol) → E1cB dehydration (α,β-unsaturated carbonyl).",
   "Which step is rate-determining in base-catalysed Aldol condensation, and which carbonyl gets attacked in Cross-Aldol?",
   "<rect x=\"10\" y=\"44\" width=\"68\" height=\"66\" rx=\"7\" class=\"fill-soft\"/><text x=\"44\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\">Enolate</text><text x=\"44\" y=\"86\" text-anchor=\"middle\" style=\"font-size:8.5px\">(Bulkier α-H)</text><line x1=\"78\" y1=\"77\" x2=\"106\" y2=\"77\" class=\"accent\"/><polygon points=\"106.0,77.0 99.4,80.5 99.4,73.5\" class=\"head\"/><rect x=\"108\" y=\"38\" width=\"96\" height=\"78\" rx=\"8\" class=\"fill-warn\"/><text x=\"156\" y=\"60\" text-anchor=\"middle\" style=\"font-size:10px\">Nu Addition</text><text x=\"156\" y=\"76\" text-anchor=\"middle\" style=\"font-size:11px\">RDS!</text><text x=\"156\" y=\"94\" text-anchor=\"middle\" style=\"font-size:8.5px\">Less crowded C=O</text><line x1=\"204\" y1=\"77\" x2=\"232\" y2=\"77\" class=\"accent\"/><polygon points=\"232.0,77.0 225.4,80.5 225.4,73.5\" class=\"head\"/><text x=\"218\" y=\"68\" text-anchor=\"middle\" style=\"font-size:8.5px\">−H₂O</text><rect x=\"234\" y=\"44\" width=\"96\" height=\"66\" rx=\"7\" class=\"fill-soft\"/><text x=\"282\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\">Enal / Enone</text><text x=\"282\" y=\"86\" text-anchor=\"middle\" style=\"font-size:8.5px\">(E1cB elim.)</text>"
  ],
  [
   "Aldol RDS, Perkin condensation, Haloform & Cross-Cannizzaro",
   "Cross-Cannizzaro Hydride Transfer (RDS)",
   "cc_cannizzaro",
   "OH⁻ attacks the less crowded aldehyde (HCHO), which transfers H⁻ (RDS) to the more crowded aldehyde (PhCHO) → HCOO⁻ + PhCH₂OH.",
   "In HCHO + PhCHO with conc. NaOH, which aldehyde is oxidised and which is reduced?",
   "<rect x=\"10\" y=\"42\" width=\"88\" height=\"72\" rx=\"8\" class=\"fill-warn\"/><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9.5px\">Less Crowded</text><text x=\"54\" y=\"82\" text-anchor=\"middle\" style=\"font-size:10.5px\">(HCHO)</text><text x=\"54\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">Gets OXIDISED</text><line x1=\"98\" y1=\"78\" x2=\"142\" y2=\"78\" class=\"accent\"/><polygon points=\"142.0,78.0 135.4,81.5 135.4,74.5\" class=\"head\"/><text x=\"120\" y=\"68\" text-anchor=\"middle\" style=\"font-size:9px\">H⁻ (RDS)</text><rect x=\"144\" y=\"42\" width=\"92\" height=\"72\" rx=\"8\" class=\"fill-soft\"/><text x=\"190\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9.5px\">More Crowded</text><text x=\"190\" y=\"82\" text-anchor=\"middle\" style=\"font-size:10.5px\">(PhCHO)</text><text x=\"190\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">Gets REDUCED</text><line x1=\"236\" y1=\"78\" x2=\"258\" y2=\"78\" class=\"accent\"/><polygon points=\"258.0,78.0 251.4,81.5 251.4,74.5\" class=\"head\"/><rect x=\"260\" y=\"42\" width=\"72\" height=\"72\" rx=\"8\" class=\"fill-soft\"/><text x=\"296\" y=\"68\" text-anchor=\"middle\" style=\"font-size:10px\">HCOO⁻</text><text x=\"296\" y=\"84\" text-anchor=\"middle\" style=\"font-size:10px\">+</text><text x=\"296\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">PhCH₂OH</text>"
  ],
  [
   "Acyl substitution mechanism",
   "Addition–elimination at acyl carbon",
   "cc_acyl_new",
   "Tetrahedral intermediate collapses; leaving group leaves.",
   "Why do ketones usually undergo addition instead?",
   "<text x=\"45\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">R–C–X</text><path d=\"M45 64L45 35\" class=\"\"/><path d=\"M49 64L49 35\" class=\"\"/><text x=\"47\" y=\"28\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">O</text><path d=\"M85 73L127 73\" class=\"accent\"/><path d=\"M120.8569220667674 76.35597877022943L127 73L120.8569220667674 69.64402122977057\" class=\"accent\"/><text x=\"105\" y=\"54\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Nu⁻</text><text x=\"170\" y=\"77\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">C</text><path d=\"M170 64L170 32\" class=\"\"/><text x=\"170\" y=\"25\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">O⁻</text><path d=\"M157 73L131 73\" class=\"\"/><text x=\"124\" y=\"65\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R</text><path d=\"M181 73L205 73\" class=\"\"/><text x=\"213\" y=\"77\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">X</text><path d=\"M170 82L170 115\" class=\"\"/><text x=\"170\" y=\"129\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Nu</text><path d=\"M215 91L256 91\" class=\"accent\"/><path d=\"M249.8569220667674 94.35597877022943L256 91L249.8569220667674 87.64402122977057\" class=\"accent\"/><text x=\"294\" y=\"75\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">R–C–Nu</text><path d=\"M290 64L290 35\" class=\"\"/><path d=\"M294 64L294 35\" class=\"\"/><text x=\"292\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">O</text><text x=\"293\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">+ X⁻</text>"
  ],
  [
   "HCN addition and new stereocentre",
   "Carbonyl attack creates tetrahedral centre",
   "cc_cyanohydrin",
   "Planar aldehyde attack may yield racemate.",
   "Which atom of CN attacks?",
   "<text x=\"73\" y=\"72\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">R–C–H</text><path d=\"M72 58L72 29\" class=\"\"/><path d=\"M77 58L77 29\" class=\"\"/><text x=\"75\" y=\"20\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">O</text><path d=\"M125 70L203 70\" class=\"accent\"/><path d=\"M196.8569220667674 73.35597877022943L203 70L196.8569220667674 66.64402122977057\" class=\"accent\"/><text x=\"164\" y=\"51\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CN⁻; H⁺</text><text x=\"262\" y=\"72\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">C</text><path d=\"M262 60L262 29\" class=\"\"/><text x=\"262\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M249 69L220 69\" class=\"\"/><text x=\"209\" y=\"73\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">R</text><path d=\"M273 69L300 69\" class=\"\"/><text x=\"313\" y=\"73\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M262 82L262 114\" class=\"\"/><text x=\"262\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CN</text>"
  ],
  [
   "Aldol donor and acceptor mapping",
   "Aldol carbon mapping",
   "cc_aldol_new",
   "Donor alpha carbon forms bond with acceptor carbonyl carbon.",
   "Which carbon remains aldehyde in product?",
   "<text x=\"81\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">CH₃–CHO</text><text x=\"252\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">CH₃–CHO</text><path d=\"M49 53Q100 114 278 53\" class=\"accent\"/><text x=\"165\" y=\"95\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">new C–C bond</text><path d=\"M170 99L170 124\" class=\"accent\"/><path d=\"M166.64402122977057 117.8569220667674L170 124L173.35597877022943 117.8569220667674\" class=\"accent\"/><text x=\"170\" y=\"147\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃–CH(OH)–CH₂–CHO</text>"
  ],
  [
   "Cannizzaro and formaldehyde cross reaction",
   "Crossed Cannizzaro products",
   "cc_cann_new",
   "Formaldehyde oxidised; benzaldehyde reduced.",
   "Which becomes carboxylate?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">HCHO</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH⁻</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">HCOO⁻</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCHO</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">hydride transfer</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCH₂OH</text>"
  ],
  [
   "Iodoform reaction full stoichiometry",
   "Iodoform structural screen",
   "cc_iodo",
   "CH₃CO– or CH₃CH(OH)– motif often positive.",
   "Why is ethanol positive?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃COR</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">I₂/OH⁻</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CHI₃ + RCOO⁻</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃CH(OH)R</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">oxidation</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃COR</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃CH₂OH</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">oxidation</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃CHO</text>"
  ],
  [
   "Tollens versus Fehling diagnostic exceptions",
   "Carbonyl test matrix",
   "cc_tests_safe",
   "Tollens aldehyde/other reducers, Fehling usually aliphatic aldehyde, DNPH many carbonyls.",
   "Which test is usually negative for benzaldehyde?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCHO</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Tollens</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Ag mirror</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCHO</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Fehling</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">usually negative</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">ketone</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">2,4-DNPH</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">coloured ppt</text>"
  ],
  [
   "Beta-keto acid decarboxylation",
   "β-Keto acid carbon loss",
   "cc_beta",
   "COOH carbon leaves as CO₂; enol tautomerises.",
   "Which carbon is lost?",
   "<text x=\"76\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃COCH₂COOH</text><path d=\"M130 72L210 72\" class=\"accent\"/><path d=\"M203.8569220667674 75.35597877022943L210 72L203.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"170\" y=\"55\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">heat</text><text x=\"265\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃COCH₃</text><text x=\"170\" y=\"125\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">+ CO₂; enol intermediate</text>"
  ],
  [
   "Ester hydrolysis acid versus base",
   "Hydrolysis endpoint",
   "org2_hydrolysis",
   "Base gives carboxylate; acid gives free acid in equilibrium.",
   "Why is base hydrolysis effectively irreversible?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCOOR′</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">H₂O/H⁺</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCOOH + R′OH</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCOOR′</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">OH⁻</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCOO⁻ + R′OH</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCOO⁻</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">H⁺</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RCOOH</text>"
  ],
  [
   "Carbonyl conjugate addition versus direct addition",
   "Enone electrophilic sites",
   "org2_enone",
   "1,2 attack carbonyl carbon, 1,4 attack beta carbon.",
   "Which reagent class tends toward 1,4?",
   "<text x=\"170\" y=\"74\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:17px\">CH₂=CH–C–R</text><path d=\"M198 59L198 29\" class=\"\"/><path d=\"M203 59L203 29\" class=\"\"/><text x=\"201\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">O</text><path d=\"M70 119L109 83\" class=\"accent\"/><path d=\"M106.76233879908676 89.63271229211155L109 83L102.20975154900437 84.70074277118894\" class=\"accent\"/><text x=\"57\" y=\"132\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">1,4</text><path d=\"M265 117L208 83\" class=\"accent\"/><path d=\"M214.99499025289458 83.26478550169884L208 83L211.55660004628672 89.02914555395317\" class=\"accent\"/><text x=\"280\" y=\"132\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">1,2</text>"
  ]
 ],
 "Amines & diazonium salts": [
  [
   "Hofmann bromamide & Curtius rearrangement rules",
   "Hofmann Bromamide: Intramolecular 100% Retention",
   "am_hofmann",
   "1,2-migration of R to electron-deficient N forms isocyanate (R–N=C=O) intramolecularly with 100% retention; 4 mol KOH + 1 mol Br₂ consumed.",
   "What is the sole intermediate in Hofmann bromamide degradation, and what happens to a chiral migrating carbon?",
   "<rect x=\"10\" y=\"48\" width=\"76\" height=\"62\" rx=\"8\" class=\"fill-soft\"/><text x=\"48\" y=\"72\" text-anchor=\"middle\" style=\"font-size:10px\">R*–CONH₂</text><text x=\"48\" y=\"90\" text-anchor=\"middle\" style=\"font-size:8.5px\">+ Br₂/4KOH</text><line x1=\"86\" y1=\"79\" x2=\"122\" y2=\"79\" class=\"accent\"/><polygon points=\"122.0,79.0 115.4,82.5 115.4,75.5\" class=\"head\"/><text x=\"104\" y=\"69\" text-anchor=\"middle\" style=\"font-size:8.5px\">RDS</text><rect x=\"124\" y=\"42\" width=\"96\" height=\"74\" rx=\"8\" class=\"fill-warn\"/><text x=\"172\" y=\"66\" text-anchor=\"middle\" style=\"font-size:10.5px\">R*–N=C=O</text><text x=\"172\" y=\"83\" text-anchor=\"middle\" style=\"font-size:9.5px\">Isocyanate</text><text x=\"172\" y=\"99\" text-anchor=\"middle\" style=\"font-size:8.5px\">Intramolecular</text><line x1=\"220\" y1=\"79\" x2=\"252\" y2=\"79\" class=\"accent\"/><polygon points=\"252.0,79.0 245.4,82.5 245.4,75.5\" class=\"head\"/><text x=\"236\" y=\"69\" text-anchor=\"middle\" style=\"font-size:8.5px\">OH⁻</text><rect x=\"254\" y=\"48\" width=\"76\" height=\"62\" rx=\"8\" class=\"fill-soft\"/><text x=\"292\" y=\"72\" text-anchor=\"middle\" style=\"font-size:10.5px\">R*–NH₂</text><text x=\"292\" y=\"90\" text-anchor=\"middle\" style=\"font-size:9.5px\">100% Ret.</text>"
  ],
  [
   "Gas-phase vs aqueous-phase basicity of Me & Et amines",
   "Aqueous Basicity (Me: 213 vs Et: 231) & Hinsberg",
   "am_basicity",
   "In water, solvation + inductive effects make 2° strongest (Me: 2°>1°>3°; Et: 2°>3°>1°). Hinsberg (PhSO₂Cl) gives alkali-soluble 1°, insoluble 2°, no rxn 3°.",
   "Compare aqueous basicity order of methylamines versus ethylamines.",
   "<rect x=\"12\" y=\"16\" width=\"152\" height=\"134\" rx=\"8\" class=\"fill-soft\"/><text x=\"88\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">Aqueous Basicity</text><rect x=\"24\" y=\"50\" width=\"128\" height=\"38\" rx=\"6\" class=\"fill-warn\"/><text x=\"88\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9.5px\">R = Methyl (213)</text><text x=\"88\" y=\"80\" text-anchor=\"middle\" style=\"font-size:9.5px\">2° &gt; 1° &gt; 3° &gt; NH₃</text><rect x=\"24\" y=\"98\" width=\"128\" height=\"38\" rx=\"6\" class=\"fill-soft\"/><text x=\"88\" y=\"114\" text-anchor=\"middle\" style=\"font-size:9.5px\">R = Ethyl (231)</text><text x=\"88\" y=\"128\" text-anchor=\"middle\" style=\"font-size:9.5px\">2° &gt; 3° &gt; 1° &gt; NH₃</text><rect x=\"176\" y=\"16\" width=\"152\" height=\"134\" rx=\"8\" class=\"fill-soft\"/><text x=\"252\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">Hinsberg (PhSO₂Cl)</text><text x=\"252\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9.5px\">1° → Acidic H → Soluble</text><text x=\"252\" y=\"96\" text-anchor=\"middle\" style=\"font-size:9.5px\">2° → No H → Insoluble</text><text x=\"252\" y=\"126\" text-anchor=\"middle\" style=\"font-size:9.5px\">3° → No Reaction</text>"
  ],
  [
   "Complete BDC reactions & azo coupling pH/dye colours",
   "Benzene Diazonium Chloride (BDC) Reaction Wheel",
   "am_bdc_wheel",
   "BDC (0–5°C) is the master aromatic hub: CuX/HX (Sandmeyer), Cu/HX (Gattermann), HBF₄/Δ (Ar-F), H₃PO₂/EtOH (Ar-H), KI (Ar-I), H₂O/Δ (Ar-OH).",
   "Which reagents replace −N₂⁺Cl⁻ with −H, −F, and −CN respectively?",
   "<rect x=\"118\" y=\"56\" width=\"104\" height=\"48\" rx=\"9\" class=\"fill-warn\"/><text x=\"170\" y=\"77\" text-anchor=\"middle\" style=\"font-size:11px\">Ar–N₂⁺Cl⁻</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" style=\"font-size:9px\">(0–5°C)</text><line x1=\"118\" y1=\"64\" x2=\"72\" y2=\"34\" class=\"accent\"/><polygon points=\"72.0,34.0 79.5,34.6 75.6,40.6\" class=\"head\"/><text x=\"40\" y=\"26\" text-anchor=\"middle\" style=\"font-size:9px\">CuCl/CuCN</text><text x=\"40\" y=\"39\" text-anchor=\"middle\" style=\"font-size:9px\">Ar-Cl / CN</text><line x1=\"118\" y1=\"80\" x2=\"72\" y2=\"80\" class=\"accent\"/><polygon points=\"72.0,80.0 78.6,76.5 78.6,83.5\" class=\"head\"/><text x=\"38\" y=\"76\" text-anchor=\"middle\" style=\"font-size:9px\">HBF₄, Δ</text><text x=\"38\" y=\"89\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ar–F</text><line x1=\"118\" y1=\"96\" x2=\"72\" y2=\"126\" class=\"accent\"/><polygon points=\"72.0,126.0 75.6,119.4 79.5,125.4\" class=\"head\"/><text x=\"40\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">H₃PO₂/EtOH</text><text x=\"40\" y=\"139\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ar–H</text><line x1=\"222\" y1=\"64\" x2=\"268\" y2=\"34\" class=\"accent\"/><polygon points=\"268.0,34.0 264.4,40.6 260.5,34.6\" class=\"head\"/><text x=\"300\" y=\"26\" text-anchor=\"middle\" style=\"font-size:9px\">KI, Δ</text><text x=\"300\" y=\"39\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ar–I</text><line x1=\"222\" y1=\"80\" x2=\"268\" y2=\"80\" class=\"accent\"/><polygon points=\"268.0,80.0 261.4,83.5 261.4,76.5\" class=\"head\"/><text x=\"302\" y=\"76\" text-anchor=\"middle\" style=\"font-size:9px\">H₂O, Δ</text><text x=\"302\" y=\"89\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ar–OH</text><line x1=\"222\" y1=\"96\" x2=\"268\" y2=\"126\" class=\"accent\"/><polygon points=\"268.0,126.0 260.5,125.4 264.4,119.4\" class=\"head\"/><text x=\"300\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">PhOH/PhNH₂</text><text x=\"300\" y=\"139\" text-anchor=\"middle\" style=\"font-size:9.5px\">Azo Dye</text>"
  ],
  [
   "Complete BDC reactions & azo coupling pH/dye colours",
   "Azo Coupling pH Conditions & Dye Colours",
   "am_azo",
   "Phenol couples in alkaline medium (orange-yellow); β-naphthol in alkaline medium (red); aniline in weakly acidic pH 4–5 (yellow C-coupling).",
   "Why does phenol coupling require slightly alkaline medium while aniline coupling needs weakly acidic pH 4–5?",
   "<rect x=\"10\" y=\"18\" width=\"98\" height=\"128\" rx=\"8\" class=\"fill-warn\"/><text x=\"59\" y=\"40\" text-anchor=\"middle\" style=\"font-size:10.5px\">Phenol</text><text x=\"59\" y=\"64\" text-anchor=\"middle\" style=\"font-size:9.5px\">Weakly Alk.</text><text x=\"59\" y=\"80\" text-anchor=\"middle\" style=\"font-size:9px\">(pH 9–10)</text><text x=\"59\" y=\"108\" text-anchor=\"middle\" style=\"font-size:9.5px\">Orange-Yellow</text><text x=\"59\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">ArO⁻ active</text><rect x=\"120\" y=\"18\" width=\"98\" height=\"128\" rx=\"8\" class=\"fill-soft\"/><text x=\"169\" y=\"40\" text-anchor=\"middle\" style=\"font-size:10.5px\">β-Naphthol</text><text x=\"169\" y=\"64\" text-anchor=\"middle\" style=\"font-size:9.5px\">Alkaline</text><text x=\"169\" y=\"80\" text-anchor=\"middle\" style=\"font-size:9px\">C-coupling</text><text x=\"169\" y=\"108\" text-anchor=\"middle\" style=\"font-size:10px\">Red Dye</text><text x=\"169\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">POC test</text><rect x=\"230\" y=\"18\" width=\"98\" height=\"128\" rx=\"8\" class=\"fill-soft\"/><text x=\"279\" y=\"40\" text-anchor=\"middle\" style=\"font-size:10.5px\">Aniline</text><text x=\"279\" y=\"64\" text-anchor=\"middle\" style=\"font-size:9.5px\">Weakly Acidic</text><text x=\"279\" y=\"80\" text-anchor=\"middle\" style=\"font-size:9px\">(pH 4–5)</text><text x=\"279\" y=\"108\" text-anchor=\"middle\" style=\"font-size:10px\">Yellow Dye</text><text x=\"279\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">Neutral→N-coup</text>"
  ],
  [
   "Hofmann carbon-count comparison",
   "Amide: reduce or rearrange",
   "am_carbon",
   "LAH retains carbon; Hofmann loses carbonyl carbon.",
   "Which gives one carbon fewer?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCONH₂</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">LiAlH₄</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCH₂NH₂</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RCONH₂</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Br₂/NaOH</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RNH₂</text>"
  ],
  [
   "Hinsberg structural classification",
   "Hinsberg three-way decision",
   "am_hinsberg_new",
   "Primary soluble in alkali, secondary insoluble, tertiary no sulfonamide.",
   "Which precipitates after acidifying alkaline solution?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">1° amine</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">PhSO₂Cl/OH⁻</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">soluble salt</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">2° amine</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">PhSO₂Cl/OH⁻</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">insoluble</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">3° amine</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">PhSO₂Cl</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">no product</text>"
  ],
  [
   "Nitrous acid products by amine class",
   "Nitrous acid products",
   "am_nitrous",
   "Primary aliphatic evolves N₂; primary aromatic cold forms diazonium.",
   "What does methylamine yield?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">RNH₂ (alkyl)</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">HNO₂</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">ROH + N₂</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">ArNH₂</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">0–5°C</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">ArN₂⁺</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">R₂NH</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">HNO₂</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">nitrosamine</text>"
  ],
  [
   "Aniline protection and bromination selectivity",
   "Protection–substitution–deprotection",
   "am_protect",
   "Acetylation moderates amino activation.",
   "How to avoid tribromination?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhNH₂</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Ac₂O</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhNHAc</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhNHAc</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Br₂</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">p-BrPhNHAc</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">p-BrPhNHAc</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">hydrolysis</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">p-BrPhNH₂</text>"
  ],
  [
   "Amine salt formation and separation",
   "Acid-base extraction of an amine",
   "org2_amineextract",
   "Protonate amine into aqueous layer, basify to regenerate.",
   "How to recover free amine after acid extraction?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RNH₂</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">dil. HCl</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RNH₃⁺Cl⁻</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">aqueous salt</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">NaOH</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RNH₂</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">free base</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">extraction</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">organic layer</text>"
  ],
  [
   "Diazonium reaction carbon-count logic",
   "Aniline to benzoic acid conversion",
   "org2_arcn",
   "Nitrile introduces one carbon; hydrolysis keeps it.",
   "How to replace NH₂ with COOH?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhNH₂</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">NaNO₂/HCl</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhN₂⁺</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhN₂⁺</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">CuCN</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhCN</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhCN</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">hydrolysis</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">PhCOOH</text>"
  ]
 ],
 "Aromatic hydrocarbons": [
  [
   "Reversible vs irreversible EAS & Kinetic Isotope Effect (KIE)",
   "EAS Energy Profile: Irreversible vs Reversible (KIE)",
   "ar_kie",
   "Irreversible EAS (nitration) has Step 1 RDS → no KIE. Reversible EAS (sulphonation) has Step 2 partially RDS → k(H) > k(D) > k(T).",
   "Why does sulphonation of benzene show a primary kinetic isotope effect while nitration does not?",
   "<line x1=\"30\" y1=\"140\" x2=\"320\" y2=\"140\"/><line x1=\"30\" y1=\"140\" x2=\"30\" y2=\"18\"/><path d=\"M36 112 Q82 18 140 74 Q192 48 256 116 L310 116\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><path d=\"M140 74 Q198 16 256 106 L310 106\" class=\"accent\"/><text x=\"18\" y=\"28\" text-anchor=\"middle\" style=\"font-size:11px\">E</text><text x=\"140\" y=\"92\" text-anchor=\"middle\" style=\"font-size:9.5px\">σ-Complex</text><text x=\"84\" y=\"34\" text-anchor=\"middle\" style=\"font-size:8.5px\">TS1 (Nitration)</text><text x=\"218\" y=\"30\" text-anchor=\"middle\" style=\"font-size:9px\">TS2 (Sulphon.)</text><text x=\"218\" y=\"42\" text-anchor=\"middle\" style=\"font-size:9px\">Shows KIE!</text><text x=\"175\" y=\"155\" text-anchor=\"middle\" style=\"font-size:10px\">Reaction Coordinate</text>"
  ],
  [
   "Aniline meta-nitration trap & high-yield picric acid",
   "Aniline Nitration Trap (47% Meta) & Ac₂O Protection",
   "ar_aniline_nit",
   "Direct mixed-acid nitration protonates aniline to PhNH₃⁺ (47% meta!). Protect as acetanilide (Ac₂O/Py) first to get pure para-nitroaniline.",
   "How do you prevent 47% meta-nitroaniline formation during nitration of aniline?",
   "<rect x=\"10\" y=\"56\" width=\"68\" height=\"44\" rx=\"7\" class=\"fill-soft\"/><text x=\"44\" y=\"76\" text-anchor=\"middle\" style=\"font-size:10.5px\">Ph–NH₂</text><text x=\"44\" y=\"91\" text-anchor=\"middle\" style=\"font-size:8.5px\">Aniline</text><line x1=\"78\" y1=\"68\" x2=\"124\" y2=\"38\" class=\"accent\"/><polygon points=\"124.0,38.0 120.4,44.6 116.5,38.6\" class=\"head\"/><line x1=\"78\" y1=\"88\" x2=\"124\" y2=\"120\" class=\"accent\"/><polygon points=\"124.0,120.0 116.6,119.1 120.6,113.3\" class=\"head\"/><rect x=\"126\" y=\"16\" width=\"202\" height=\"52\" rx=\"8\" class=\"fill-warn\"/><text x=\"227\" y=\"34\" text-anchor=\"middle\" style=\"font-size:9.5px\">Direct HNO₃/H₂SO₄ → PhNH₃⁺</text><text x=\"227\" y=\"51\" text-anchor=\"middle\" style=\"font-size:9.5px\">51% para • 47% META • 2% ortho</text><rect x=\"126\" y=\"94\" width=\"202\" height=\"54\" rx=\"8\" class=\"fill-soft\"/><text x=\"227\" y=\"112\" text-anchor=\"middle\" style=\"font-size:9.5px\">1. Ac₂O/Py  2. HNO₃  3. H₃O⁺</text><text x=\"227\" y=\"130\" text-anchor=\"middle\" style=\"font-size:9.5px\">Clean para-Nitroaniline (Major)</text>"
  ],
  [
   "Halogenation solvent switch (CS₂ vs H₂O) & ipso displacement",
   "Phenol Bromination: CS₂ (Mono) vs H₂O (2,4,6-Tribromo)",
   "ar_phenol_br",
   "Non-polar CS₂ suppresses ionisation (p-bromophenol); polar H₂O forms phenoxide ion (2,4,6-tribromophenol white ppt, displaces o/p −SO₃H/−COOH).",
   "Why does Br₂/H₂O give 2,4,6-tribromophenol with phenol whereas Br₂/CS₂ stops at monobromination?",
   "<rect x=\"10\" y=\"58\" width=\"72\" height=\"42\" rx=\"7\" class=\"fill-soft\"/><text x=\"46\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11px\">Ph–OH</text><line x1=\"82\" y1=\"70\" x2=\"128\" y2=\"38\" class=\"accent\"/><polygon points=\"128.0,38.0 124.6,44.7 120.6,38.9\" class=\"head\"/><line x1=\"82\" y1=\"90\" x2=\"128\" y2=\"122\" class=\"accent\"/><polygon points=\"128.0,122.0 120.6,121.1 124.6,115.3\" class=\"head\"/><rect x=\"130\" y=\"16\" width=\"198\" height=\"52\" rx=\"8\" class=\"fill-soft\"/><text x=\"229\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10px\">Br₂ / CS₂ (Non-polar)</text><text x=\"229\" y=\"51\" text-anchor=\"middle\" style=\"font-size:9.5px\">Monobromo (p-major)</text><rect x=\"130\" y=\"96\" width=\"198\" height=\"52\" rx=\"8\" class=\"fill-warn\"/><text x=\"229\" y=\"114\" text-anchor=\"middle\" style=\"font-size:10px\">Br₂ / H₂O (Polar → PhO⁻)</text><text x=\"229\" y=\"131\" text-anchor=\"middle\" style=\"font-size:9px\">2,4,6-Tribromophenol (White ppt)</text>"
  ],
  [
   "Friedel–Crafts limitations, acylium ion & DDT synthesis",
   "Friedel–Crafts Alkylation vs Acylation & DDT",
   "ar_fc_ddt",
   "FC alkylation suffers carbocation rearrangement & polyalkylation; FC acylation via R–C≡O⁺ has NO rearrangement and stops at mono-acylation.",
   "Why is Friedel–Crafts acylation + Clemmensen preferred over direct FC alkylation for making n-propylbenzene?",
   "<rect x=\"12\" y=\"16\" width=\"152\" height=\"134\" rx=\"8\" class=\"fill-warn\"/><text x=\"88\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">FC Alkylation</text><text x=\"88\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9.5px\">R–Cl / AlCl₃ → R⁺</text><text x=\"88\" y=\"82\" text-anchor=\"middle\" style=\"font-size:9.5px\">Rearrangement!</text><text x=\"88\" y=\"102\" text-anchor=\"middle\" style=\"font-size:9.5px\">Polyalkylation</text><text x=\"88\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">Fails on −NO₂, −NH₂</text><rect x=\"176\" y=\"16\" width=\"152\" height=\"134\" rx=\"8\" class=\"fill-soft\"/><text x=\"252\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">FC Acylation</text><text x=\"252\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9px\">RCOCl / AlCl₃ → R–C≡O⁺</text><text x=\"252\" y=\"82\" text-anchor=\"middle\" style=\"font-size:9.5px\">NO Rearrangement</text><text x=\"252\" y=\"102\" text-anchor=\"middle\" style=\"font-size:9.5px\">Mono-acylation only</text><text x=\"252\" y=\"126\" text-anchor=\"middle\" style=\"font-size:8.5px\">2 PhCl + Chloral → DDT</text>"
  ],
  [
   "EAS sigma complex resonance",
   "EAS reaction path",
   "ar_eas_new",
   "Addition destroys aromaticity, deprotonation restores it.",
   "Which intermediate is nonaromatic?",
   "<polygon points=\"75,75 60,100.98076211353316 30.000000000000007,100.98076211353316 15,75 29.999999999999986,49.01923788646685 60,49.01923788646684\"/><circle cx=\"45\" cy=\"75\" r=\"15.9\" class=\"\"/><path d=\"M80 75L123 75\" class=\"accent\"/><path d=\"M116.8569220667674 78.35597877022943L123 75L116.8569220667674 71.64402122977057\" class=\"accent\"/><polygon points=\"201,75 185,102.71281292110203 153,102.71281292110204 137,75 153,47.28718707889797 185,47.287187078897965\"/><text x=\"169\" y=\"79\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">+</text><path d=\"M201 75L215 58\" class=\"\"/><text x=\"222\" y=\"52\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">E</text><path d=\"M221 90L255 90\" class=\"accent\"/><path d=\"M248.8569220667674 93.35597877022943L255 90L248.8569220667674 86.64402122977057\" class=\"accent\"/><polygon points=\"323,75 308,100.98076211353316 278,100.98076211353316 263,75 278,49.01923788646685 308,49.01923788646684\"/><circle cx=\"293\" cy=\"75\" r=\"15.9\" class=\"\"/><path d=\"M323 75L334 59\" class=\"\"/><text x=\"332\" y=\"50\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">E</text><text x=\"100\" y=\"58\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">E⁺</text><text x=\"239\" y=\"110\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">−H⁺</text>"
  ],
  [
   "Multiple substituents and competing directors",
   "Ortho/para and meta sites",
   "ar_dir_new",
   "Positions relative to substituent: 2,6 ortho; 3,5 meta; 4 para.",
   "Which numbered positions are meta?",
   "<polygon points=\"218,86 194,127.56921938165306 146,127.56921938165306 122,86 145.99999999999997,44.43078061834696 194,44.430780618346944\"/><circle cx=\"170\" cy=\"86\" r=\"25.44\" class=\"\"/><path d=\"M218 86L249 86\" class=\"\"/><text x=\"274\" y=\"90\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">X (1)</text><text x=\"194\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"146\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"122\" y=\"89\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"146\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"194\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">6</text>"
  ],
  [
   "Benzylic side-chain oxidation condition",
   "Benzylic hydrogen check",
   "ar_benz_h",
   "Ethylbenzene oxidises to benzoic acid; tert-butylbenzene lacks benzylic H.",
   "Which alkylbenzene resists?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Ph–CH₂CH₃</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">KMnO₄</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Ph–COOH</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Ph–C(CH₃)₃</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">KMnO₄</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">no usual reaction</text>"
  ],
  [
   "Toluene ring versus side-chain halogenation",
   "Ring or side chain?",
   "ar_light",
   "Light promotes radical side-chain substitution; FeCl₃ ring EAS.",
   "Which reagent gives benzyl chloride?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCH₃</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Cl₂/FeCl₃</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">o/p-ClC₆H₄CH₃</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCH₃</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Cl₂/hν</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhCH₂Cl</text>"
  ]
 ],
 "Organic foundations & nomenclature": [
  [
   "Index of hydrogen deficiency with nitrogen and halogens",
   "DBE: count rings and π bonds",
   "goc_dbe",
   "Benzene has 1 ring + 3 double bonds = DBE 4.",
   "What is the DBE of benzene?",
   "<polygon points=\"115,67 95.5,100.77499074759311 56.50000000000001,100.77499074759311 37,67 56.499999999999986,33.225009252406906 95.5,33.22500925240689\"/><circle cx=\"76\" cy=\"67\" r=\"20.67\" class=\"\"/><text x=\"76\" y=\"130\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">benzene: 4</text><path d=\"M194 65L258 65\" class=\"\"/><path d=\"M194 59L258 59\" class=\"\"/><path d=\"M194 71L258 71\" class=\"\"/><text x=\"226\" y=\"48\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">C≡C</text><text x=\"226\" y=\"130\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">triple bond: 2</text>"
  ],
  [
   "Formal charge and valid resonance structures",
   "Carboxylate resonance",
   "goc_resonance",
   "Two equivalent contributors; negative charge delocalised.",
   "Which bonds are equivalent in acetate?",
   "<text x=\"82\" y=\"76\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">R–C</text><path d=\"M97 67L126 39\" class=\"\"/><path d=\"M101 70L130 42\" class=\"\"/><text x=\"141\" y=\"35\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">O</text><path d=\"M99 82L128 109\" class=\"\"/><text x=\"143\" y=\"119\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">O⁻</text><text x=\"170\" y=\"77\" text-anchor=\"middle\" style=\"font-size:18px\" fill=\"currentColor\" stroke=\"none\">↔</text><text x=\"240\" y=\"76\" text-anchor=\"middle\" style=\"font-size:14px\" fill=\"currentColor\" stroke=\"none\">C–R</text><path d=\"M225 67L196 40\" class=\"\"/><text x=\"184\" y=\"35\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">O⁻</text><path d=\"M225 82L196 108\" class=\"\"/><path d=\"M229 79L200 105\" class=\"\"/><text x=\"184\" y=\"119\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">O</text>"
  ],
  [
   "Conjugation paths and cross-conjugation",
   "Continuous versus interrupted π overlap",
   "goc_conj",
   "A saturated sp³ carbon interrupts ordinary p conjugation.",
   "Which chain is conjugated?",
   "<text x=\"83\" y=\"38\" text-anchor=\"middle\" style=\"font-size:15px\" fill=\"currentColor\" stroke=\"none\">C=C–C=C</text><ellipse cx=\"30\" cy=\"69\" rx=\"8\" ry=\"19\"/><ellipse cx=\"30\" cy=\"110\" rx=\"8\" ry=\"19\"/><ellipse cx=\"64\" cy=\"69\" rx=\"8\" ry=\"19\"/><ellipse cx=\"64\" cy=\"110\" rx=\"8\" ry=\"19\"/><ellipse cx=\"98\" cy=\"69\" rx=\"8\" ry=\"19\"/><ellipse cx=\"98\" cy=\"110\" rx=\"8\" ry=\"19\"/><ellipse cx=\"132\" cy=\"69\" rx=\"8\" ry=\"19\"/><ellipse cx=\"132\" cy=\"110\" rx=\"8\" ry=\"19\"/><text x=\"257\" y=\"38\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">C=C–CH₂–C=C</text><ellipse cx=\"208\" cy=\"69\" rx=\"7\" ry=\"19\"/><ellipse cx=\"208\" cy=\"110\" rx=\"7\" ry=\"19\"/><ellipse cx=\"230\" cy=\"69\" rx=\"7\" ry=\"19\"/><ellipse cx=\"230\" cy=\"110\" rx=\"7\" ry=\"19\"/><ellipse cx=\"284\" cy=\"69\" rx=\"7\" ry=\"19\"/><ellipse cx=\"284\" cy=\"110\" rx=\"7\" ry=\"19\"/><ellipse cx=\"306\" cy=\"69\" rx=\"7\" ry=\"19\"/><ellipse cx=\"306\" cy=\"110\" rx=\"7\" ry=\"19\"/><text x=\"257\" y=\"93\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">gap</text><text x=\"83\" y=\"146\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">continuous</text><text x=\"257\" y=\"146\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">interrupted</text>"
  ],
  [
   "Carbocation shape and rearrangement",
   "Hydride migration",
   "goc_shift",
   "Hydride moves with its electron pair; charge moves to donor carbon.",
   "Which carbon becomes positive after shift?",
   "<text x=\"77\" y=\"55\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">(CH₃)₂CH–CH₂⁺</text><path d=\"M75 64Q110 115 142 82\" class=\"accent\"/><text x=\"91\" y=\"114\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H⁻ shift</text><path d=\"M150 60L205 60\" class=\"accent\"/><path d=\"M198.8569220667674 63.35597877022942L205 60L198.8569220667674 56.64402122977058\" class=\"accent\"/><text x=\"267\" y=\"65\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">(CH₃)₂C⁺–CH₃</text><text x=\"267\" y=\"110\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">tertiary cation</text>"
  ],
  [
   "Acid strength by conjugate base and equilibrium",
   "Acidity comparison workflow",
   "goc_acid",
   "Remove H, compare conjugate bases, then acidity.",
   "Why is phenol more acidic than ethanol?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhOH</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">−H⁺</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">PhO⁻</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">EtOH</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">−H⁺</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">EtO⁻</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">resonance</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">stabilises</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">phenoxide</text>"
  ],
  [
   "Aromatic electron counting by orbital participation",
   "Pyridine versus pyrrole lone pair",
   "goc_pyr",
   "Pyridine lone pair in plane; pyrrole lone pair in π system.",
   "Which nitrogen lone pair contributes to aromatic sextet?",
   "<polygon points=\"122,75 102,109.64101615137754 62.00000000000001,109.64101615137756 42,75 61.999999999999986,40.358983848622465 102,40.35898384862246\"/><circle cx=\"82\" cy=\"75\" r=\"21.200000000000003\" class=\"\"/><text x=\"42\" y=\"79\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">N</text><text x=\"29\" y=\"66\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">••</text><polygon points=\"242,30 285,60 269,111 215,111 199,60\"/><circle cx=\"242\" cy=\"75\" r=\"21\" class=\"\"/><text x=\"242\" y=\"31\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">NH</text><text x=\"242\" y=\"51\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">••</text><text x=\"82\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">pyridine</text><text x=\"242\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">pyrrole</text>"
  ],
  [
   "Antiaromatic versus nonaromatic",
   "Aromaticity of five- and seven-membered ions",
   "goc_arions",
   "Cyclopentadienyl anion and tropylium cation each have 6 π electrons.",
   "Count π electrons in each ion.",
   "<polygon points=\"80,25 126,58 108,112 52,112 34,58\"/><circle cx=\"80\" cy=\"71\" r=\"24\" class=\"\"/><text x=\"80\" y=\"75\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">−</text><polygon points=\"255,29 288.61875374612526,45.189938520074456 296.9219002238184,81.56840016012151 273.657000782055,110.74166131980402 236.34299921794502,110.74166131980402 213.07809977618157,81.56840016012153 221.3812462538747,45.18993852007446\"/><circle cx=\"255\" cy=\"72\" r=\"24\" class=\"\"/><text x=\"255\" y=\"76\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">+</text><text x=\"80\" y=\"142\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">6π</text><text x=\"255\" y=\"142\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">6π</text>"
  ],
  [
   "Keto-enol tautomerism and enol stabilisation",
   "Keto–enol transformation",
   "goc_tauto",
   "The alpha proton changes position; atoms move, unlike resonance.",
   "Is this resonance or tautomerism?",
   "<text x=\"78\" y=\"75\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₃–C–CH₃</text><path d=\"M78 63L78 35\" class=\"\"/><path d=\"M83 63L83 35\" class=\"\"/><text x=\"81\" y=\"25\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">O</text><text x=\"170\" y=\"76\" text-anchor=\"middle\" style=\"font-size:20px\" fill=\"currentColor\" stroke=\"none\">⇌</text><text x=\"267\" y=\"75\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">CH₂=C–CH₃</text><path d=\"M267 63L267 35\" class=\"\"/><text x=\"267\" y=\"25\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"78\" y=\"127\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">keto</text><text x=\"267\" y=\"127\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">enol</text>"
  ],
  [
   "Fischer projection sign rules",
   "Fischer projection and 180° rotation",
   "goc_fischer",
   "Rotate 180° in plane; same configuration.",
   "Does 90° rotation preserve configuration?",
   "<text x=\"78\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CHO</text><text x=\"78\" y=\"107\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><path d=\"M78 60L78 95\" class=\"\"/><path d=\"M55 77L101 77\" class=\"\"/><text x=\"43\" y=\"81\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"113\" y=\"81\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M130 75L210 75\" class=\"accent\"/><path d=\"M203.8569220667674 78.35597877022943L210 75L203.8569220667674 71.64402122977057\" class=\"accent\"/><text x=\"170\" y=\"58\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">180°</text><text x=\"265\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><text x=\"265\" y=\"107\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CHO</text><path d=\"M265 60L265 95\" class=\"\"/><path d=\"M242 77L288 77\" class=\"\"/><text x=\"230\" y=\"81\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"300\" y=\"81\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"170\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">same configuration</text>"
  ],
  [
   "Meso compounds and symmetry",
   "Meso 2,3-dichlorobutane",
   "goc_meso",
   "For this Fischer with equal ends, same-side chlorines give meso.",
   "Which projection is achiral?",
   "<text x=\"85\" y=\"35\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><text x=\"85\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><path d=\"M85 42L85 123\" class=\"\"/><path d=\"M62 59L108 59\" class=\"\"/><text x=\"50\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"120\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Cl</text><path d=\"M62 105L108 105\" class=\"\"/><text x=\"50\" y=\"109\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"120\" y=\"109\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Cl</text><text x=\"255\" y=\"35\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><text x=\"255\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><path d=\"M255 42L255 123\" class=\"\"/><path d=\"M232 59L278 59\" class=\"\"/><text x=\"220\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"290\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Cl</text><path d=\"M232 105L278 105\" class=\"\"/><text x=\"220\" y=\"109\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Cl</text><text x=\"290\" y=\"109\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"85\" y=\"156\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">meso</text><text x=\"255\" y=\"156\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">chiral</text>"
  ],
  [
   "E/Z and cis/trans eligibility",
   "E and Z alkene geometry",
   "goc_ez",
   "Compare high-priority groups on each carbon; same side is Z.",
   "Which configuration has both high priorities together?",
   "<path d=\"M65 80L105 80\" class=\"\"/><path d=\"M65 85L105 85\" class=\"\"/><path d=\"M65 80L39 47\" class=\"\"/><path d=\"M65 85L39 120\" class=\"\"/><path d=\"M105 80L131 47\" class=\"\"/><path d=\"M105 85L131 120\" class=\"\"/><text x=\"32\" y=\"43\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">high</text><text x=\"32\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">low</text><text x=\"138\" y=\"43\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">high</text><text x=\"138\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">low</text><text x=\"85\" y=\"153\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">Z</text><path d=\"M235 80L275 80\" class=\"\"/><path d=\"M235 85L275 85\" class=\"\"/><path d=\"M235 80L209 47\" class=\"\"/><path d=\"M235 85L209 120\" class=\"\"/><path d=\"M275 80L301 47\" class=\"\"/><path d=\"M275 85L301 120\" class=\"\"/><text x=\"202\" y=\"43\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">high</text><text x=\"202\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">low</text><text x=\"308\" y=\"43\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">low</text><text x=\"308\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">high</text><text x=\"255\" y=\"153\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">E</text>"
  ],
  [
   "Allenes and axial chirality · extension",
   "Allene terminal substituent planes",
   "goc_allene",
   "End planes perpendicular for allene; distinct groups at each end can give axial chirality.",
   "Can a molecule be chiral without a tetrahedral stereocentre?",
   "<text x=\"170\" y=\"77\" text-anchor=\"middle\" style=\"font-size:17px\" fill=\"currentColor\" stroke=\"none\">C=C=C</text><path d=\"M133 64L102 30\" class=\"\"/><path d=\"M133 83L102 118\" class=\"\"/><text x=\"85\" y=\"28\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"85\" y=\"125\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">B</text><path d=\"M206 72L263 49L263 58Z\" class=\"accent\"/><path d=\"M206 80L260 114\" class=\"dash\"/><text x=\"278\" y=\"50\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">X</text><text x=\"278\" y=\"120\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">Y</text>"
  ],
  [
   "Newman projection and ethane torsional energy",
   "Ethane eclipsed versus staggered",
   "goc_ethane",
   "Eclipsed has higher torsional strain; staggered lower.",
   "Which has minimum torsional energy?",
   "<circle cx=\"83\" cy=\"78\" r=\"19\" class=\"\"/><path d=\"M83 78L83 39\" class=\"\"/><text x=\"83\" y=\"29\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M83 59L83 39\" class=\"\"/><text x=\"83\" y=\"29\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M83 78L116.77499074759311 97.5\" class=\"\"/><text x=\"128.89934640057527\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M99.45448267190434 87.5L116.77499074759311 97.5\" class=\"\"/><text x=\"128.89934640057527\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M83 78L49.22500925240689 97.5\" class=\"\"/><text x=\"37.100653599424746\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M66.54551732809566 87.5L49.22500925240689 97.5\" class=\"\"/><text x=\"37.100653599424746\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><circle cx=\"83\" cy=\"78\" r=\"2\" class=\"fill-soft\"/><circle cx=\"257\" cy=\"78\" r=\"19\" class=\"\"/><path d=\"M257 78L257 39\" class=\"\"/><text x=\"257\" y=\"29\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M273.4544826719043 68.5L290.7749907475931 58.5\" class=\"\"/><text x=\"302.89934640057527\" y=\"55.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 78L290.7749907475931 97.5\" class=\"\"/><text x=\"302.89934640057527\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 97L257 117\" class=\"\"/><text x=\"257\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 78L223.2250092524069 97.5\" class=\"\"/><text x=\"211.10065359942473\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M240.54551732809566 68.5L223.2250092524069 58.5\" class=\"\"/><text x=\"211.10065359942476\" y=\"55.49999999999999\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><circle cx=\"257\" cy=\"78\" r=\"2\" class=\"fill-soft\"/><text x=\"83\" y=\"151\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">eclipsed</text><text x=\"257\" y=\"151\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">staggered</text>"
  ],
  [
   "Butane anti, gauche and eclipsed conformations",
   "Butane anti and gauche Newman views",
   "goc_butane",
   "Anti methyl groups separated by 180°, gauche by 60°.",
   "Which is the global minimum?",
   "<circle cx=\"83\" cy=\"78\" r=\"19\" class=\"\"/><path d=\"M83 78L83 39\" class=\"\"/><text x=\"83\" y=\"29\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><path d=\"M83 97L83 117\" class=\"\"/><text x=\"83\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><path d=\"M83 78L116.77499074759311 97.5\" class=\"\"/><text x=\"128.89934640057527\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M66.54551732809567 68.5L49.22500925240689 58.5\" class=\"\"/><text x=\"37.10065359942475\" y=\"55.49999999999999\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M83 78L49.22500925240689 97.5\" class=\"\"/><text x=\"37.100653599424746\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M99.45448267190433 68.49999999999999L116.7749907475931 58.499999999999986\" class=\"\"/><text x=\"128.89934640057524\" y=\"55.49999999999997\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><circle cx=\"83\" cy=\"78\" r=\"2\" class=\"fill-soft\"/><circle cx=\"257\" cy=\"78\" r=\"19\" class=\"\"/><path d=\"M257 78L257 39\" class=\"\"/><text x=\"257\" y=\"29\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><path d=\"M273.4544826719043 68.5L290.7749907475931 58.5\" class=\"\"/><text x=\"302.89934640057527\" y=\"55.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">CH₃</text><path d=\"M257 78L290.7749907475931 97.5\" class=\"\"/><text x=\"302.89934640057527\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 97L257 117\" class=\"\"/><text x=\"257\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 78L223.2250092524069 97.5\" class=\"\"/><text x=\"211.10065359942473\" y=\"108.5\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M240.54551732809566 68.5L223.2250092524069 58.5\" class=\"\"/><text x=\"211.10065359942476\" y=\"55.49999999999999\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><circle cx=\"257\" cy=\"78\" r=\"2\" class=\"fill-soft\"/><text x=\"83\" y=\"151\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">anti</text><text x=\"257\" y=\"151\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">gauche</text>"
  ],
  [
   "Butane anti, gauche and eclipsed conformations",
   "Butane torsional energy profile",
   "goc_butane_curve",
   "0° fully eclipsed maximum; 180° anti minimum.",
   "Where are the two gauche minima?",
   "<path d=\"M28 15V132H322\" class=\"gridline\"/><path d=\"M28 22Q52 22 77 106T126 49T175 125T224 49T273 106T322 22\" class=\"accent\"/><text x=\"28\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">0°</text><text x=\"77\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">60°</text><text x=\"126\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">120°</text><text x=\"175\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">180°</text><text x=\"224\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">240°</text><text x=\"273\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">300°</text><text x=\"322\" y=\"149\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">360°</text><text x=\"20\" y=\"12\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">E</text>"
  ],
  [
   "Cyclohexane chair flip and stability",
   "Cyclohexane chair: axial versus equatorial",
   "goc_chair",
   "At a chair carbon, axial is vertical and equatorial projects outward. Ring flip swaps the two without changing up/down.",
   "Which orientation generally reduces 1,3-diaxial interactions?",
   "<path d=\"M38 95L88 112L157 84L224 102L283 61L216 46Z\" class=\"\"/><path d=\"M157 84L157 30\" class=\"\"/><text x=\"157\" y=\"22\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">axial</text><path d=\"M157 84L172 126\" class=\"\"/><text x=\"194\" y=\"141\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">equatorial</text><text x=\"170\" y=\"157\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">local bond orientation, schematic</text>"
  ],
  [
   "Reaction coordinate diagram and rate law",
   "One-step and two-step energy curves",
   "goc_energy",
   "Peak is TS; valley between peaks is intermediate.",
   "Which pathway has an intermediate?",
   "<path d=\"M18 16V135H326\" class=\"gridline\"/><path d=\"M25 117Q65 117 82 38Q110 0 134 94Q150 122 171 80Q210 20 235 94Q263 122 320 109\" class=\"accent\"/><text x=\"83\" y=\"24\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">TS₁</text><text x=\"210\" y=\"38\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">TS₂</text><text x=\"148\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">I</text><text x=\"170\" y=\"154\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">reaction coordinate</text>"
  ],
  [
   "Homolysis versus heterolysis and electron bookkeeping",
   "Bond cleavage electron fate",
   "org2_bond",
   "Homolysis gives radicals; heterolysis gives an ion pair.",
   "Which uses two fishhook arrows?",
   "<text x=\"77\" y=\"34\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:15px\">A–B</text><path d=\"M111 29L190 29\" class=\"accent\"/><path d=\"M183.8569220667674 32.35597877022942L190 29L183.8569220667674 25.64402122977058\" class=\"accent\"/><text x=\"255\" y=\"34\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:14px\">A• + B•</text><text x=\"165\" y=\"17\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">homolysis</text><text x=\"77\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:15px\">A–B</text><path d=\"M111 100L190 100\" class=\"accent\"/><path d=\"M183.8569220667674 103.35597877022943L190 100L183.8569220667674 96.64402122977057\" class=\"accent\"/><text x=\"255\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:14px\">A⁺ + B⁻</text><text x=\"165\" y=\"87\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">heterolysis</text>"
  ],
  [
   "Amide resonance and restricted rotation",
   "Amide two resonance contributors",
   "org2_amide",
   "N lone pair supplies conjugation, C–N partial double character.",
   "Why is amide nitrogen less basic?",
   "<text x=\"72\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:13px\">R–C–NH₂</text><path d=\"M72 62L72 34\" class=\"\"/><path d=\"M77 62L77 34\" class=\"\"/><text x=\"75\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">O</text><text x=\"170\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:20px\">↔</text><text x=\"260\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:13px\">R–C=NH₂⁺</text><path d=\"M256 62L256 34\" class=\"\"/><text x=\"256\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">O⁻</text><text x=\"170\" y=\"140\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">partial double C–N bond</text>"
  ],
  [
   "Phenoxide versus benzyl alkoxide resonance",
   "Conjugation path in phenol vs benzyl alcohol",
   "org2_phenoxide",
   "O directly attached to ring delocalises; CH₂ interrupts.",
   "Which conjugate base is resonance stabilized?",
   "<polygon points=\"91,65 74.5,93.57883832488648 41.50000000000001,93.57883832488648 25,65 41.499999999999986,36.42116167511354 74.5,36.421161675113524\"/><circle cx=\"58\" cy=\"65\" r=\"17.16\"/><path d=\"M91 65L120 65\" class=\"\"/><text x=\"135\" y=\"70\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">O⁻</text><polygon points=\"258,65 241.5,93.57883832488648 208.5,93.57883832488648 192,65 208.5,36.42116167511354 241.5,36.421161675113524\"/><circle cx=\"225\" cy=\"65\" r=\"17.16\"/><path d=\"M258 65L279 65\" class=\"\"/><text x=\"304\" y=\"70\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">CH₂O⁻</text><text x=\"90\" y=\"127\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">direct overlap</text><text x=\"262\" y=\"127\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">sp³ gap</text>"
  ],
  [
   "Useful approximate acidity scale in water",
   "Acidity ladder",
   "org2_pka",
   "Lower pKa means stronger acid; values approximate.",
   "Which base can deprotonate a terminal alkyne?",
   "<path d=\"M20 80L322 80\" class=\"accent\"/><path d=\"M315.85692206676737 83.35597877022943L322 80L315.85692206676737 76.64402122977057\" class=\"accent\"/><path d=\"M36 70L36 89\" class=\"\"/><text x=\"36\" y=\"60\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">COOH</text><text x=\"36\" y=\"107\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">~5</text><path d=\"M102 70L102 89\" class=\"\"/><text x=\"102\" y=\"60\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">phenol</text><text x=\"102\" y=\"107\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">~10</text><path d=\"M168 70L168 89\" class=\"\"/><text x=\"168\" y=\"60\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">ROH</text><text x=\"168\" y=\"107\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">~16</text><path d=\"M234 70L234 89\" class=\"\"/><text x=\"234\" y=\"60\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">RC≡CH</text><text x=\"234\" y=\"107\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">~25</text><path d=\"M300 70L300 89\" class=\"\"/><text x=\"300\" y=\"60\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">alkane</text><text x=\"300\" y=\"107\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">~50</text><text x=\"170\" y=\"145\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">pKa increases (schematic)</text>"
  ],
  [
   "Ring strain and comparison by combustion per CH2",
   "Cycloalkane ring strain",
   "org2_ringstrain",
   "Small rings strained; cyclohexane chair low strain.",
   "Which has largest angle strain?",
   "<polygon points=\"73,75 31.000000000000007,99.24871130596429 30.999999999999986,50.75128869403572\"/><text x=\"45\" y=\"127\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">triangle</text><polygon points=\"156,75 128,103 100,75 128,47\"/><text x=\"128\" y=\"127\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">square</text><polygon points=\"239,75 219.65247584249852,101.6295824562643 188.34752415750148,91.45798706418925 188.34752415750148,58.54201293581076 219.65247584249852,48.3704175437357\"/><text x=\"211\" y=\"127\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">puckered</text><polygon points=\"322,75 308,99.24871130596428 280,99.24871130596429 266,75 280,50.75128869403572 308,50.75128869403572\"/><text x=\"294\" y=\"127\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">chair*</text><text x=\"170\" y=\"150\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">*hexagon is connectivity, not chair geometry</text>"
  ],
  [
   "Symmetric chain E/Z reversal counting · extension",
   "Three binary sites with identical ends",
   "org2_ezcount",
   "For pure reversal symmetry, EZZ and ZZE are one; EZE self-reverses.",
   "Why is naive 2³ an overcount?",
   "<text x=\"74\" y=\"38\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:15px\">E–Z–Z</text><path d=\"M113 33L224 33\" class=\"accent\"/><path d=\"M217.8569220667674 36.35597877022942L224 33L217.8569220667674 29.64402122977058\" class=\"accent\"/><text x=\"271\" y=\"38\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:15px\">Z–Z–E</text><text x=\"170\" y=\"18\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">reverse</text><text x=\"170\" y=\"86\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">same molecule if ends identical</text><rect x=\"102\" y=\"109\" width=\"136\" height=\"34\" rx=\"6\" class=\"fill-soft\"/><text x=\"170\" y=\"131\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:13px\">E–Z–E: fixed</text>"
  ],
  [
   "Enantiotopic and diastereotopic hydrogens · extension",
   "Replacement test",
   "org2_topic",
   "Replace Hₐ or Hᵦ with D and compare products.",
   "When do you get diastereotopic hydrogens?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">Hₐ / Hᵦ</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">replace by D</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">same: homotopic</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">Hₐ / Hᵦ</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">replace by D</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">mirror: enantiotopic</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">Hₐ / Hᵦ</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">replace by D</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">diastereomers</text>"
  ],
  [
   "Nitrogen inversion and stable chirality · extension",
   "Amine nitrogen inversion",
   "org2_ninvert",
   "Pyramidal N can invert rapidly; quaternary N cannot by same mechanism.",
   "Why are ordinary tertiary amine enantiomers hard to isolate?",
   "<text x=\"76\" y=\"70\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:14px\">N</text><path d=\"M67 62L42 33\" class=\"\"/><path d=\"M84 62L112 33\" class=\"\"/><path d=\"M76 78L68 115L84 115Z\" class=\"accent\"/><text x=\"35\" y=\"29\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">R¹</text><text x=\"118\" y=\"29\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">R²</text><text x=\"76\" y=\"130\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">R³</text><text x=\"76\" y=\"52\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">••</text><path d=\"M137 72L204 72\" class=\"accent\"/><path d=\"M197.8569220667674 75.35597877022943L204 72L197.8569220667674 68.64402122977057\" class=\"accent\"/><text x=\"170\" y=\"57\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">invert</text><text x=\"264\" y=\"70\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:14px\">N</text><path d=\"M255 62L230 33\" class=\"\"/><path d=\"M272 62L300 33\" class=\"\"/><path d=\"M264 78L264 115\" class=\"dash\"/><text x=\"222\" y=\"29\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">R¹</text><text x=\"307\" y=\"29\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">R²</text><text x=\"264\" y=\"130\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">R³</text><text x=\"264\" y=\"52\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">••</text>"
  ]
 ],
 "Biomolecules": [
  [
   "Glucose Fischer OH sequence",
   "Glucose, mannose and galactose Fischer",
   "bio_epimers",
   "Mannose C2 epimer; galactose C4 epimer.",
   "Which stereocentre changes in galactose?",
   "<text x=\"60\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CHO</text><text x=\"60\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><path d=\"M60 24L60 134\" class=\"\"/><path d=\"M37 41L83 41\" class=\"\"/><text x=\"25\" y=\"45\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"95\" y=\"45\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M37 66L83 66\" class=\"\"/><text x=\"25\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"95\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M37 91L83 91\" class=\"\"/><text x=\"25\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"95\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M37 116L83 116\" class=\"\"/><text x=\"25\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"95\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"60\" y=\"161\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Glc</text><text x=\"170\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CHO</text><text x=\"170\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><path d=\"M170 24L170 134\" class=\"\"/><path d=\"M147 41L193 41\" class=\"\"/><text x=\"135\" y=\"45\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"205\" y=\"45\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M147 66L193 66\" class=\"\"/><text x=\"135\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"205\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M147 91L193 91\" class=\"\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"205\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M147 116L193 116\" class=\"\"/><text x=\"135\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"205\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"170\" y=\"161\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Man</text><text x=\"280\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CHO</text><text x=\"280\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><path d=\"M280 24L280 134\" class=\"\"/><path d=\"M257 41L303 41\" class=\"\"/><text x=\"245\" y=\"45\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"315\" y=\"45\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M257 66L303 66\" class=\"\"/><text x=\"245\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"315\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 91L303 91\" class=\"\"/><text x=\"245\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"315\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M257 116L303 116\" class=\"\"/><text x=\"245\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"315\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"280\" y=\"161\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Gal</text>"
  ],
  [
   "Glucose Haworth projection from Fischer",
   "Alpha and beta D-glucopyranose",
   "bio_haworth",
   "For D-glucose alpha anomeric OH down, beta up.",
   "Which carbon is anomeric?",
   "<polygon points=\"42,85 65,112 111,112 134,85 108,53 64,53\"/><text x=\"108\" y=\"49\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">O</text><path d=\"M64 53L64 25\" class=\"\"/><text x=\"64\" y=\"19\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><path d=\"M134 85L134 123\" class=\"\"/><text x=\"134\" y=\"134\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M111 112L111 142\" class=\"\"/><text x=\"111\" y=\"152\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M65 112L65 84\" class=\"\"/><text x=\"65\" y=\"79\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M42 85L42 121\" class=\"\"/><text x=\"42\" y=\"132\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><polygon points=\"212,85 235,112 281,112 304,85 278,53 234,53\"/><text x=\"278\" y=\"49\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">O</text><path d=\"M234 53L234 25\" class=\"\"/><text x=\"234\" y=\"19\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">CH₂OH</text><path d=\"M304 85L304 48\" class=\"\"/><text x=\"304\" y=\"42\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M281 112L281 142\" class=\"\"/><text x=\"281\" y=\"152\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M235 112L235 84\" class=\"\"/><text x=\"235\" y=\"79\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M212 85L212 121\" class=\"\"/><text x=\"212\" y=\"132\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"85\" y=\"162\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">α-D</text><text x=\"255\" y=\"162\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">β-D</text>"
  ],
  [
   "Mutarotation and hemiacetal requirement",
   "Mutarotation pathway",
   "bio_mutarotation",
   "Free anomeric OH permits opening and reclosure.",
   "Why does sucrose not mutarotate?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">α-glucose</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">ring opening</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">open aldehyde</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">open aldehyde</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">ring closure</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">β-glucose</text>"
  ],
  [
   "Sucrose, maltose and lactose linkages",
   "Glycosidic linkage comparison",
   "bio_links",
   "Sucrose both anomeric centres bonded; maltose/lactose one free.",
   "Which sugar is nonreducing?",
   "<polygon points=\"65,26 55,43.32050807568877 35,43.32050807568878 25,26.000000000000004 34.99999999999999,8.679491924311233 55,8.679491924311229\"/><text x=\"45\" y=\"30\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Glc</text><path d=\"M65 26L137 26\" class=\"\"/><text x=\"101\" y=\"18\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">α1↔β2</text><polygon points=\"178,26 168,43.32050807568877 148,43.32050807568878 138,26.000000000000004 148,8.679491924311233 168,8.679491924311229\"/><text x=\"158\" y=\"30\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Fru</text><text x=\"260\" y=\"30\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">nonreducing</text><polygon points=\"65,76 55,93.32050807568876 35,93.32050807568878 25,76 34.99999999999999,58.679491924311236 55,58.67949192431123\"/><text x=\"45\" y=\"80\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Glc</text><path d=\"M65 76L137 76\" class=\"\"/><text x=\"101\" y=\"68\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">α1→4</text><polygon points=\"178,76 168,93.32050807568876 148,93.32050807568878 138,76 148,58.679491924311236 168,58.67949192431123\"/><text x=\"158\" y=\"80\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Glc</text><text x=\"260\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">reducing</text><polygon points=\"65,126 55,143.32050807568876 35,143.32050807568876 25,126 34.99999999999999,108.67949192431124 55,108.67949192431124\"/><text x=\"45\" y=\"130\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Gal</text><path d=\"M65 126L137 126\" class=\"\"/><text x=\"101\" y=\"118\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">β1→4</text><polygon points=\"178,126 168,143.32050807568876 148,143.32050807568876 138,126 148,108.67949192431124 168,108.67949192431124\"/><text x=\"158\" y=\"130\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Glc</text><text x=\"260\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">reducing</text>"
  ],
  [
   "Starch, cellulose and glycogen structures",
   "Polysaccharide branching",
   "bio_poly",
   "Alpha 1→6 creates branch; cellulose beta 1→4 unbranched.",
   "Which is most highly branched?",
   "<circle cx=\"25\" cy=\"24\" r=\"10\" class=\"\"/><path d=\"M35 24L50 24\" class=\"\"/><circle cx=\"60\" cy=\"24\" r=\"10\" class=\"\"/><path d=\"M70 24L85 24\" class=\"\"/><circle cx=\"95\" cy=\"24\" r=\"10\" class=\"\"/><path d=\"M105 24L120 24\" class=\"\"/><circle cx=\"130\" cy=\"24\" r=\"10\" class=\"\"/><path d=\"M140 24L155 24\" class=\"\"/><circle cx=\"165\" cy=\"24\" r=\"10\" class=\"\"/><text x=\"252\" y=\"28\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">linear</text><circle cx=\"25\" cy=\"75\" r=\"10\" class=\"\"/><path d=\"M35 75L50 75\" class=\"\"/><circle cx=\"60\" cy=\"75\" r=\"10\" class=\"\"/><path d=\"M70 75L85 75\" class=\"\"/><circle cx=\"95\" cy=\"75\" r=\"10\" class=\"\"/><path d=\"M105 75L120 75\" class=\"\"/><circle cx=\"130\" cy=\"75\" r=\"10\" class=\"\"/><path d=\"M140 75L155 75\" class=\"\"/><circle cx=\"165\" cy=\"75\" r=\"10\" class=\"\"/><path d=\"M95 85L95 101\" class=\"\"/><circle cx=\"95\" cy=\"107\" r=\"7\" class=\"\"/><text x=\"252\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">branched</text><circle cx=\"25\" cy=\"126\" r=\"10\" class=\"\"/><path d=\"M35 126L50 126\" class=\"\"/><circle cx=\"60\" cy=\"126\" r=\"10\" class=\"\"/><path d=\"M70 126L85 126\" class=\"\"/><circle cx=\"95\" cy=\"126\" r=\"10\" class=\"\"/><path d=\"M105 126L120 126\" class=\"\"/><circle cx=\"130\" cy=\"126\" r=\"10\" class=\"\"/><path d=\"M140 126L155 126\" class=\"\"/><circle cx=\"165\" cy=\"126\" r=\"10\" class=\"\"/><path d=\"M60 136L60 152\" class=\"\"/><circle cx=\"60\" cy=\"158\" r=\"7\" class=\"\"/><path d=\"M130 136L130 152\" class=\"\"/><circle cx=\"130\" cy=\"158\" r=\"7\" class=\"\"/><text x=\"252\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">more branched</text>"
  ],
  [
   "Amino acid side chains and acid-base forms",
   "Amino acid charge versus pH",
   "bio_ph",
   "Cation at low pH, zwitterion intermediate, anion high pH.",
   "Which form predominates near pI?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H₃N⁺CHRCOOH</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">−H⁺</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H₃N⁺CHRCOO⁻</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">zwitterion</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">−H⁺</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">H₂NCHRCOO⁻</text>"
  ],
  [
   "Peptide sequence counting and water loss",
   "Peptide bond formation",
   "bio_peptide",
   "Carboxyl group and amino group join, water lost.",
   "How many peptide bonds in linear tripeptide?",
   "<text x=\"75\" y=\"50\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">H₂N–CHR–COOH</text><text x=\"260\" y=\"50\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">H₂N–CHR′–COOH</text><path d=\"M170 65L170 105\" class=\"accent\"/><path d=\"M166.64402122977057 98.8569220667674L170 105L173.35597877022943 98.8569220667674\" class=\"accent\"/><text x=\"198\" y=\"87\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">−H₂O</text><text x=\"170\" y=\"130\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">H₂N–CHR–CO–NH–CHR′–COOH</text><path d=\"M142 139H207\" class=\"accent\"/>"
  ],
  [
   "DNA base composition and H-bond calculation",
   "DNA pairing",
   "bio_dna",
   "A–T two H bonds; G–C three.",
   "How many H bonds in 3 AT and 2 GC pairs?",
   "<rect x=\"40\" y=\"15\" width=\"48\" height=\"28\" rx=\"6\" class=\"fill-soft\"/><text x=\"64\" y=\"34\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">A</text><rect x=\"252\" y=\"15\" width=\"48\" height=\"28\" rx=\"6\" class=\"fill-soft\"/><text x=\"276\" y=\"34\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">T</text><path d=\"M90 26.5H250\" class=\"dash\"/><path d=\"M90 33.5H250\" class=\"dash\"/><rect x=\"40\" y=\"65\" width=\"48\" height=\"28\" rx=\"6\" class=\"fill-soft\"/><text x=\"64\" y=\"84\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">G</text><rect x=\"252\" y=\"65\" width=\"48\" height=\"28\" rx=\"6\" class=\"fill-soft\"/><text x=\"276\" y=\"84\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">C</text><path d=\"M90 73H250\" class=\"dash\"/><path d=\"M90 80H250\" class=\"dash\"/><path d=\"M90 87H250\" class=\"dash\"/><rect x=\"40\" y=\"115\" width=\"48\" height=\"28\" rx=\"6\" class=\"fill-soft\"/><text x=\"64\" y=\"134\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">T</text><rect x=\"252\" y=\"115\" width=\"48\" height=\"28\" rx=\"6\" class=\"fill-soft\"/><text x=\"276\" y=\"134\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">A</text><path d=\"M90 126.5H250\" class=\"dash\"/><path d=\"M90 133.5H250\" class=\"dash\"/>"
  ],
  [
   "Nucleoside versus nucleotide",
   "Nucleotide components",
   "bio_nucleotide",
   "Base + sugar = nucleoside; add phosphate = nucleotide.",
   "Which part differs between DNA and RNA sugars?",
   "<circle cx=\"60\" cy=\"78\" r=\"23\" class=\"\"/><text x=\"60\" y=\"82\" text-anchor=\"middle\" style=\"font-size:13px\" fill=\"currentColor\" stroke=\"none\">P</text><path d=\"M83 78L119 78\" class=\"\"/><polygon points=\"120,78 144,43 183,56 184,96 144,111\"/><text x=\"150\" y=\"81\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">sugar</text><path d=\"M183 56L216 36\" class=\"\"/><rect x=\"216\" y=\"20\" width=\"105\" height=\"40\" rx=\"6\" class=\"fill-soft\"/><text x=\"268\" y=\"44\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">base</text><path d=\"M117 132H320\" class=\"accent\"/><text x=\"218\" y=\"149\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">nucleoside</text>"
  ],
  [
   "Amino acid classification essentials",
   "Amino acid side-chain families",
   "org2_aa",
   "Side chain determines acid/base and special chemistry.",
   "Which side chains contain sulfur?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">Asp / Glu</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">side-chain COOH</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">acidic</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">Lys / Arg / His</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">basic N</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">basic</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">Cys / Met</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">S-containing</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">thiol / thioether</text>"
  ],
  [
   "RNA types and protein synthesis",
   "Central dogma",
   "org2_central",
   "Transcription produces RNA; translation produces polypeptide.",
   "Which RNA carries amino acids?",
   "<rect x=\"9\" y=\"58\" width=\"83\" height=\"40\" rx=\"6\" class=\"fill-soft\"/><text x=\"50\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:14px\">DNA</text><path d=\"M96 76L126 76\" class=\"accent\"/><path d=\"M119.8569220667674 79.35597877022943L126 76L119.8569220667674 72.64402122977057\" class=\"accent\"/><rect x=\"130\" y=\"58\" width=\"80\" height=\"40\" rx=\"6\" class=\"fill-soft\"/><text x=\"170\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:13px\">mRNA</text><path d=\"M214 76L245 76\" class=\"accent\"/><path d=\"M238.8569220667674 79.35597877022943L245 76L238.8569220667674 72.64402122977057\" class=\"accent\"/><rect x=\"249\" y=\"58\" width=\"82\" height=\"40\" rx=\"6\" class=\"fill-soft\"/><text x=\"290\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:12px\">protein</text><text x=\"111\" y=\"46\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">transcribe</text><text x=\"231\" y=\"46\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">translate</text><text x=\"170\" y=\"132\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:11px\">tRNA delivers amino acids</text>"
  ]
 ],
 "Purification & elemental analysis": [
  [
   "Chromatographic retention factor",
   "TLC plate Rf measurement",
   "poc_tlc",
   "Rf = spot distance / solvent-front distance.",
   "Which spot has larger Rf?",
   "<rect x=\"90\" y=\"12\" width=\"160\" height=\"140\" rx=\"6\" class=\"\"/><path d=\"M95 127H245M95 30H245\" class=\"dash\"/><circle cx=\"135\" cy=\"82\" r=\"7\" class=\"fill-soft\"/><circle cx=\"205\" cy=\"52\" r=\"7\" class=\"fill-soft\"/><text x=\"170\" y=\"23\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">front</text><text x=\"170\" y=\"145\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">baseline</text><path d=\"M76 127L76 30\" class=\"accent\"/><path d=\"M79.35597877022943 36.14307793323261L76 30L72.64402122977057 36.14307793323261\" class=\"accent\"/><text x=\"56\" y=\"78\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">dₛ</text><path d=\"M262 127L262 52\" class=\"accent\"/><path d=\"M265.3559787702294 58.14307793323261L262 52L258.6440212297706 58.14307793323261\" class=\"accent\"/><text x=\"281\" y=\"91\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">d</text>"
  ],
  [
   "Solvent extraction multiple portions",
   "Separating funnel",
   "poc_extract",
   "Organic layer may be top or bottom depending on density.",
   "Why are repeated small portions effective?",
   "<path d=\"M120 16H220L208 80L176 112V133H164V112L132 80Z\" class=\"\"/><path d=\"M132 65H208\" class=\"accent\"/><text x=\"170\" y=\"48\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">layer 1</text><text x=\"170\" y=\"83\" text-anchor=\"middle\" style=\"font-size:12px\" fill=\"currentColor\" stroke=\"none\">layer 2</text><path d=\"M154 121L186 121\" class=\"\"/><text x=\"214\" y=\"125\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">stopcock</text>"
  ],
  [
   "Fractional distillation and azeotrope limitation",
   "Fractionating column",
   "poc_distil",
   "Repeated condensation/vaporisation enriches volatile component.",
   "Which method for close boiling points?",
   "<circle cx=\"80\" cy=\"112\" r=\"31\" class=\"\"/><path d=\"M67 83V30H93V83M67 40L93 50L67 60L93 70\" class=\"\"/><path d=\"M80 30V15H176L235 80\" class=\"\"/><path d=\"M172 24L230 86M182 14L241 76\" class=\"\"/><circle cx=\"265\" cy=\"112\" r=\"28\" class=\"\"/><path d=\"M235 80L265 85\" class=\"\"/><text x=\"80\" y=\"156\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">boiling flask</text><text x=\"140\" y=\"55\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">column</text><text x=\"235\" y=\"24\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">condenser</text>"
  ],
  [
   "Empirical and molecular formula scaling",
   "Empirical formula workflow",
   "org2_empirical",
   "Mass to mole ratio, simplest integer, then multiply by k.",
   "How to distinguish empirical and molecular formula?",
   "<rect x=\"6\" y=\"13\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">mass / %</text><path d=\"M120 28L218 28\" class=\"accent\"/><path d=\"M211.8569220667674 31.35597877022942L218 28L211.8569220667674 24.64402122977058\" class=\"accent\"/><text x=\"169\" y=\"19\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">divide by M</text><rect x=\"224\" y=\"13\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">moles</text><rect x=\"6\" y=\"56\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">moles</text><path d=\"M120 71L218 71\" class=\"accent\"/><path d=\"M211.8569220667674 74.35597877022943L218 71L211.8569220667674 67.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"62\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">divide by min</text><rect x=\"224\" y=\"56\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">simple ratio</text><rect x=\"6\" y=\"99\" width=\"108\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"60\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">empirical</text><path d=\"M120 114L218 114\" class=\"accent\"/><path d=\"M211.8569220667674 117.35597877022943L218 114L211.8569220667674 110.64402122977057\" class=\"accent\"/><text x=\"169\" y=\"105\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:9px\">× integer k</text><rect x=\"224\" y=\"99\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" style=\"font-size:10px\">molecular</text>"
  ]
 ],
 "Practical chemistry & salt analysis": [
  [
   "Halogen test pretreatment and ammonia solubility",
   "Silver halide test",
   "poc_ag",
   "AgCl white, AgBr cream/pale yellow, AgI yellow; ammonia distinguishes.",
   "Which remains insoluble in concentrated ammonia?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Cl⁻ + Ag⁺</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">dil. NH₃</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">AgCl dissolves</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Br⁻ + Ag⁺</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">conc. NH₃</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">AgBr dissolves</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">I⁻ + Ag⁺</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">conc. NH₃</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">AgI insoluble</text>"
  ],
  [
   "Functional group test decision sequence",
   "Functional-group decision tree",
   "poc_tree",
   "Use confirmatory tests, not one observation alone.",
   "Which follow-up distinguishes aldehyde and ketone?",
   "<rect x=\"112\" y=\"9\" width=\"116\" height=\"25\" rx=\"6\" class=\"fill-soft\"/><text x=\"170\" y=\"25\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">unknown</text><path d=\"M170 35L82 59\" class=\"accent\"/><path d=\"M87.04360291311052 54.145922368269844L82 59L88.80963576894284 60.62137617298833\" class=\"accent\"/><path d=\"M170 35L255 59\" class=\"accent\"/><path d=\"M248.17614581391962 60.56045315441162L255 59L249.99997979576347 54.10104113538126\" class=\"accent\"/><rect x=\"12\" y=\"60\" width=\"140\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"82\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">NaHCO₃: CO₂?</text><rect x=\"185\" y=\"60\" width=\"140\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"255\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">2,4-DNP: ppt?</text><path d=\"M82 91L82 117\" class=\"accent\"/><path d=\"M78.64402122977057 110.8569220667674L82 117L85.35597877022943 110.8569220667674\" class=\"accent\"/><path d=\"M255 91L255 117\" class=\"accent\"/><path d=\"M251.64402122977057 110.8569220667674L255 117L258.3559787702294 110.8569220667674\" class=\"accent\"/><text x=\"82\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11px\" fill=\"currentColor\" stroke=\"none\">acid candidate</text><text x=\"255\" y=\"135\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">Tollens / iodoform</text>"
  ],
  [
   "Protein biuret and ninhydrin tests",
   "Protein and amino acid tests",
   "poc_protein",
   "Biuret violet for multiple peptide bonds; ninhydrin most amino acids purple.",
   "Why is proline unusual?",
   "<rect x=\"6\" y=\"10\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">protein</text><path d=\"M120 24L216 24\" class=\"accent\"/><path d=\"M209.8569220667674 27.35597877022942L216 24L209.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"17\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">Biuret</text><rect x=\"224\" y=\"10\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"28\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">violet</text><rect x=\"6\" y=\"52\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">α-amino acid</text><path d=\"M120 66L216 66\" class=\"accent\"/><path d=\"M209.8569220667674 69.35597877022943L216 66L209.8569220667674 62.64402122977058\" class=\"accent\"/><text x=\"168\" y=\"59\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">ninhydrin</text><rect x=\"224\" y=\"52\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">purple</text><rect x=\"6\" y=\"94\" width=\"107\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"59\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">proline</text><path d=\"M120 108L216 108\" class=\"accent\"/><path d=\"M209.8569220667674 111.35597877022943L216 108L209.8569220667674 104.64402122977057\" class=\"accent\"/><text x=\"168\" y=\"101\" text-anchor=\"middle\" style=\"font-size:9px\" fill=\"currentColor\" stroke=\"none\">ninhydrin</text><rect x=\"224\" y=\"94\" width=\"110\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"279\" y=\"112\" text-anchor=\"middle\" style=\"font-size:10px\" fill=\"currentColor\" stroke=\"none\">yellow</text>"
  ]
 ]
};

const organicMethods = [
 [
  "Organic foundations & nomenclature",
  "Method",
  "DBE before drawing structures",
  "Find DBE of C₆H₅NO₂.",
  "O ignore karo, nitrogen ek H equivalent add karta hai.",
  "(2×6+2+1−5)/2 = 5. A benzene ring accounts for 4; nitro group accounts for the remaining formal unsaturation.",
  "DBE is a formula-level constraint, not a unique structure.",
  "Count missing hydrogen relative to saturated acyclic reference."
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "Enumerate alcohol positional isomers",
  "How many constitutional alcohol isomers have formula C₄H₁₀O?",
  "Pehle carbon skeleton: straight butane or branched isobutane. Phir distinct OH positions.",
  "Butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol: 4.",
  "Ethers excluded by the word alcohol; butan-2-ol enantiomers count only in stereoisomer question.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "Stereoisomer counting with symmetric ends",
  "Count stereoisomers of 2,3-dichlorobutane.",
  "2² likho, then RS and SR symmetry equivalent check karo.",
  "RR and SS are enantiomers; RS=SR is meso. Total 3, optically active individual stereoisomers 2.",
  "Racemic mixture is not an additional stereoisomer.",
  "Draw both Fischer centres and compare a 180° rotation."
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "CIP ranking of similar groups",
  "Rank –CH₂OH, –CHO, –COOH, –CH₃ by CIP when attached through carbon.",
  "First layer all C. Next layer lists in descending atomic number, double bond duplicates.",
  "COOH [O,O,O] > CHO [O,O,H] > CH₂OH [O,H,H] > CH₃ [H,H,H].",
  "Do not rank by size, electronegativity of entire group, or mass of group.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "Assign R/S from Fischer",
  "A Fischer centre has priorities 1 up, 2 right, 3 down, 4 left. Assign configuration.",
  "1→2→3 clockwise hai; 4 horizontal means toward viewer, reverse.",
  "S.",
  "Rotate only 180° in Fischer without changing configuration.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "Acid base equilibrium without memorising direction",
  "For HA pKa 5 and HB pKa 16, find K for HA + B⁻ → A⁻ + HB.",
  "Products weaker acid, pKa larger; take product acid pKa minus reactant acid pKa.",
  "K≈10¹¹, forward favoured.",
  "Values must refer to same solvent and conditions.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "Optical purity to composition",
  "Pure enantiomer rotates +40°, sample +12° at same conditions. Find composition.",
  "ee = 12/40 = 0.30. Major + fraction=(1+0.30)/2.",
  "65% dextrorotatory, 35% levorotatory.",
  "Assumes only two enantiomers; optical sign does not tell R/S.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Method",
  "Diequatorial chair quick test",
  "Can cis-1,2-dimethylcyclohexane have both methyl groups equatorial?",
  "1,2 diequatorial is trans; cis has one up/down-equivalent axial/equatorial pair.",
  "No. Chair flip exchanges which methyl is axial.",
  "Never confuse cis/trans with axial/equatorial.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Exception",
  "Aromaticity needs geometry",
  "Why is cyclooctatetraene not antiaromatic in its ground-state conformation?",
  "4n pi electrons alone are insufficient. Ring avoids planarity.",
  "It adopts a nonplanar tub, so nonaromatic.",
  "Check planarity and continuous conjugation first.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Exception",
  "Resonance versus tautomerism",
  "Are acetaldehyde and vinyl alcohol resonance structures?",
  "H atom moves and sigma connectivity changes.",
  "No, they are keto–enol tautomers.",
  "Resonance structures have identical atom connectivity.",
  ""
 ],
 [
  "Organic foundations & nomenclature",
  "Exception",
  "Configuration and measured rotation",
  "Does every R stereoisomer rotate plane-polarised light clockwise?",
  "CIP and optical rotation are independent quantities.",
  "No. R/S does not predict +/−.",
  "Meso compound can have stereocentres but zero optical activity.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Method",
  "Radical chlorination product ratio",
  "For propane, assume per-H rates primary:secondary = 1:3.8. Find percentage of 2-chloropropane.",
  "Count 6 primary and 2 secondary hydrogens, multiply by rate per H.",
  "2×3.8/(6+2×3.8)=55.9%.",
  "Only approximate given rates and monochlorination.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Method",
  "Ozonolysis carbon reconstruction",
  "An alkene gives methanal and propanone on reductive ozonolysis. Identify it.",
  "Carbonyl carbons join karo, O remove karo.",
  "CH₂=C(CH₃)₂, 2-methylpropene.",
  "Reductive workup retains methanal; oxidative workup may not.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Method",
  "Choose terminal alcohol route",
  "Convert propene to propan-1-ol without changing carbon count.",
  "Need terminal OH: hydroboration oxidation.",
  "1. BH₃/THF; 2. H₂O₂/OH⁻.",
  "Acid hydration instead favours propan-2-ol.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Method",
  "Alkyne stereoselective reduction",
  "Convert but-2-yne separately to cis- and trans-but-2-ene.",
  "Lindlar syn; dissolving metal anti.",
  "H₂/Lindlar → cis; Na/liquid NH₃ → trans.",
  "Ordinary excess H₂/Ni gives alkane.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Method",
  "Build carbon chain using acetylide",
  "Prepare pent-2-yne from propyne.",
  "Deprotonate terminal alkyne and use primary ethyl halide.",
  "NaNH₂ then C₂H₅Br gives CH₃C≡CCH₂CH₃.",
  "Secondary halides risk E2; tertiary unsuitable.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Exception",
  "Peroxide effect is not general HX rule",
  "Does HCl add anti-Markovnikov with ordinary peroxide conditions?",
  "Chain propagation energetics differ among hydrogen halides.",
  "No; standard peroxide effect applies to HBr.",
  "Do not extend to HI or HCl.",
  ""
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Exception",
  "Stereochemistry of 2-butene bromination",
  "Compare cis- and trans-but-2-ene with Br₂ in inert solvent.",
  "Bromonium followed by backside attack gives anti addition.",
  "Cis gives racemic RR/SS; trans gives meso RS.",
  "This specific example is more reliable than generic erythro/threo labels.",
  ""
 ],
 [
  "Aromatic hydrocarbons",
  "Method",
  "Choose route to unbranched propylbenzene",
  "Why not directly react benzene with 1-chloropropane/AlCl₃?",
  "Direct FC alkylation can rearrange. Install acyl group then reduce.",
  "CH₃CH₂COCl/AlCl₃ gives propiophenone; Clemmensen or Wolff–Kishner gives n-propylbenzene.",
  "Substituents must tolerate reduction; aromatic ring must support FC.",
  ""
 ],
 [
  "Aromatic hydrocarbons",
  "Method",
  "Predict major dinitro substitution site",
  "Predict the preferred second nitration site of nitrobenzene.",
  "NO₂ withdraws by resonance, meta sigma complex avoids especially destabilised contributor.",
  "m-dinitrobenzene major.",
  "Strong deactivation requires harsher conditions; regioselectivity not absolute.",
  ""
 ],
 [
  "Aromatic hydrocarbons",
  "Exception",
  "Halogens on benzene",
  "Why is chlorobenzene deactivating but ortho/para directing?",
  "−I reduces overall ring reactivity; +M stabilises o/p sigma complex.",
  "Both effects coexist.",
  "Do not equate activation with directing position.",
  ""
 ],
 [
  "Aromatic hydrocarbons",
  "Exception",
  "Benzylic hydrogen check",
  "Which oxidises to benzoic acid: ethylbenzene or tert-butylbenzene?",
  "Check carbon directly attached to ring.",
  "Ethylbenzene yes; tert-butylbenzene lacks benzylic H.",
  "Ordinary vigorous KMnO₄ side-chain oxidation.",
  ""
 ],
 [
  "Haloalkanes & haloarenes",
  "Method",
  "SN2 versus E2 on a primary substrate",
  "Predict product of 1-bromopropane with NaCN and with bulky strong base.",
  "Small nucleophile attacks carbon; bulky base abstracts beta H.",
  "NaCN → butanenitrile; bulky base → propene favoured.",
  "Conditions matter; alkyl halide carbon count and nitrile carbon both track.",
  ""
 ],
 [
  "Haloalkanes & haloarenes",
  "Method",
  "SN2 inversion without guessing R/S",
  "If a chiral alkyl bromide undergoes clean SN2, must R become S?",
  "Geometry inverts; priorities may also change on replacing Br.",
  "Not necessarily. Reassign CIP after reaction.",
  "Walden inversion is spatial, not always letter inversion.",
  ""
 ],
 [
  "Haloalkanes & haloarenes",
  "Method",
  "Select nucleophile to extend carbon chain",
  "Convert ethyl bromide to propionic acid.",
  "Cyanide adds one carbon; hydrolysis converts nitrile carbon to acid.",
  "KCN then acidic hydrolysis → CH₃CH₂COOH.",
  "AgCN favours isocyanide in standard cases.",
  ""
 ],
 [
  "Haloalkanes & haloarenes",
  "Exception",
  "Neopentyl halide is not a fast primary substrate",
  "Compare ethyl bromide and neopentyl bromide in SN2.",
  "Beta branching blocks backside trajectory.",
  "Ethyl bromide faster.",
  "Degree alone insufficient; consider entire local geometry.",
  ""
 ],
 [
  "Haloalkanes & haloarenes",
  "Exception",
  "Aryl fluoride in activated SNAr",
  "Why can p-nitrofluorobenzene react faster than p-nitrochlorobenzene?",
  "Addition to electron-poor ring can determine rate; F strong −I.",
  "Activated addition–elimination SNAr often ArF faster.",
  "Ordinary alkyl SN2 leaving-group order differs.",
  ""
 ],
 [
  "Alcohols, phenols & ethers",
  "Method",
  "Choose alcohol oxidation reagent",
  "Convert butan-1-ol to butanal instead of butanoic acid.",
  "Avoid strongly aqueous oxidant; controlled mild oxidation.",
  "PCC or other suitable anhydrous aldehyde-selective oxidant.",
  "PCC not an absolute guarantee for every substrate.",
  ""
 ],
 [
  "Alcohols, phenols & ethers",
  "Method",
  "Grignard retrosynthesis for tertiary alcohol",
  "Give a route to 2-methylpropan-2-ol using Grignard.",
  "Break one C–C bond at OH carbon to reveal ketone plus R.",
  "Acetone + CH₃MgBr, then H₃O⁺.",
  "Dry conditions until workup; free acidic H quenches reagent.",
  ""
 ],
 [
  "Alcohols, phenols & ethers",
  "Method",
  "Williamson design for anisole",
  "Which pair works: phenoxide + CH₃I or methoxide + PhI?",
  "SN2 at methyl possible; aryl sp² carbon unsuitable.",
  "PhONa + CH₃I → PhOCH₃.",
  "Activated SNAr is a different mechanism.",
  ""
 ],
 [
  "Alcohols, phenols & ethers",
  "Method",
  "Phenol versus acid using base tests",
  "Distinguish phenol from benzoic acid with NaHCO₃.",
  "Benzoic acid stronger than carbonic acid; evolves CO₂.",
  "Benzoic acid bubbles, phenol normally no effervescence.",
  "Very acidic substituted phenols can be exceptions.",
  ""
 ],
 [
  "Alcohols, phenols & ethers",
  "Exception",
  "Ether cleavage cannot replace phenolic oxygen",
  "What does anisole give with excess HI?",
  "Protonate ether; I⁻ attacks methyl.",
  "Phenol + CH₃I; phenol remains.",
  "Do not write iodobenzene + methanol for ordinary HI cleavage.",
  ""
 ],
 [
  "Alcohols, phenols & ethers",
  "Exception",
  "Tertiary alcohol and oxidation",
  "Why does tert-butanol resist normal oxidation to a carbonyl?",
  "OH-bearing carbon has no H to remove.",
  "Simple oxidation to corresponding ketone impossible without C–C cleavage.",
  "Strong conditions may degrade; hot Cu favours dehydration.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Method",
  "Identify aldol donor and acceptor",
  "Acetaldehyde self-aldol: identify new bond and product.",
  "Donor alpha carbon attacks another aldehyde carbonyl carbon.",
  "CH₃CH(OH)CH₂CHO; dehydration gives crotonaldehyde.",
  "Beta-hydroxy aldehyde before dehydration.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Method",
  "Use formaldehyde for crossed Cannizzaro",
  "Convert benzaldehyde to benzyl alcohol with concentrated NaOH and HCHO.",
  "HCHO preferentially oxidised and transfers hydride.",
  "PhCH₂OH + HCOONa.",
  "Aldehyde without alpha H; ordinary aldol competes for enolizable partners.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Method",
  "Detect all iodoform-positive motifs",
  "Which of ethanol, propan-1-ol, propan-2-ol and acetone give iodoform?",
  "CH₃CO– or oxidisable CH₃CH(OH)– motif.",
  "Ethanol, propan-2-ol, acetone positive; propan-1-ol negative.",
  "Ethanol exception is through acetaldehyde.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Method",
  "Select carbonyl protection in multistep synthesis",
  "How to protect an aldehyde from a basic nucleophile then restore it?",
  "Acetal formation in acid; acetal stable to many bases.",
  "Diol/H⁺ then later aqueous H⁺ hydrolysis.",
  "Acetal not stable to prolonged acidic conditions.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Method",
  "Identify unknown from carbonyl tests",
  "A compound gives DNPH and Tollens positive but Fehling negative. Give a likely class.",
  "DNPH suggests carbonyl; Tollens suggests aldehyde; aromatic aldehyde often Fehling negative.",
  "Benzaldehyde is a plausible example, not uniquely determined.",
  "Other reducing compounds may cause exceptions.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Exception",
  "Alpha H decides Cannizzaro versus aldol",
  "Does acetaldehyde give classical Cannizzaro under ordinary textbook conditions?",
  "Has alpha H; enolate formation allows aldol.",
  "Aldol favoured; benzaldehyde/formaldehyde classical Cannizzaro.",
  "Do not use carbonyl presence alone.",
  ""
 ],
 [
  "Carbonyl compounds & acids",
  "Exception",
  "Aldehyde selective reduction is condition dependent",
  "Can uncontrolled excess DIBAL always stop ester at aldehyde?",
  "Temperature, equivalents, workup matter.",
  "No; further reduction possible.",
  "Controlled cold conditions are essential.",
  ""
 ],
 [
  "Amines & diazonium salts",
  "Method",
  "One-carbon difference in amide conversions",
  "Compare products from propanamide with LAH and Br₂/NaOH.",
  "LAH retains carbonyl C; Hofmann loses carbonyl C.",
  "Propan-1-amine versus ethanamine.",
  "Both start from primary amide but carbon accounting differs.",
  ""
 ],
 [
  "Amines & diazonium salts",
  "Method",
  "Synthesize p-bromoaniline selectively",
  "How to avoid 2,4,6-tribromination of aniline?",
  "Protect NH₂ by acetylation, brominate then hydrolyse.",
  "Acetanilide → p-bromoacetanilide major → p-bromoaniline.",
  "Direct bromine water strongly activates ring.",
  ""
 ],
 [
  "Amines & diazonium salts",
  "Method",
  "Diazonium synthetic hub",
  "Convert aniline to benzonitrile and fluorobenzene separately.",
  "First diazotize at 0–5°C; choose nucleophile or counterion.",
  "CuCN → PhCN; HBF₄ then heat → PhF.",
  "Do not confuse Sandmeyer halogenations with Balz–Schiemann.",
  ""
 ],
 [
  "Amines & diazonium salts",
  "Method",
  "Hinsberg test interpretation",
  "An amine gives sulfonamide insoluble in alkali. Which class is likely?",
  "No acidic N–H in sulfonamide indicates secondary amine.",
  "Secondary amine.",
  "Tertiary amine does not form sulfonamide in standard test; dissolves in acid.",
  ""
 ],
 [
  "Amines & diazonium salts",
  "Exception",
  "Methylamine with nitrous acid",
  "What is the principal oxygen-containing product of CH₃NH₂ + HNO₂?",
  "Unstable aliphatic diazonium gives substitution by water.",
  "Methanol, not dimethyl ether.",
  "Higher alkyl amines may give rearranged/elimination mixtures.",
  ""
 ],
 [
  "Amines & diazonium salts",
  "Exception",
  "Gabriel does not make aniline",
  "Can chlorobenzene replace alkyl bromide in classical Gabriel synthesis?",
  "Key step is ordinary SN2.",
  "No; sp² aryl C does not undergo ordinary SN2.",
  "Use reduction of nitrobenzene or another suitable aryl amination.",
  ""
 ],
 [
  "Biomolecules",
  "Method",
  "Count reducing disaccharides",
  "Among sucrose, maltose and lactose, which are reducing?",
  "Check free anomeric OH, not total OH count.",
  "Maltose and lactose reducing; sucrose nonreducing.",
  "Sucrose hydrolysate is reducing.",
  ""
 ],
 [
  "Biomolecules",
  "Method",
  "Predict glucose epimers",
  "D-glucose OH sequence RLRR. Which sequence is D-mannose?",
  "Mannose differs only at C2.",
  "LLRR.",
  "D-galactose RLLR differs at C4.",
  ""
 ],
 [
  "Biomolecules",
  "Method",
  "Peptide mass and number of bonds",
  "Three amino acids have masses 75, 89 and 119. Find linear tripeptide mass.",
  "Two peptide bonds means two H₂O lost.",
  "75+89+119−36=247 g/mol.",
  "Cyclic peptide would lose three waters.",
  ""
 ],
 [
  "Biomolecules",
  "Method",
  "DNA H-bond and base composition",
  "A double-stranded DNA has 100 base pairs, 40 GC pairs. Count hydrogen bonds.",
  "AT has 2, GC 3.",
  "60×2+40×3=240.",
  "Count base pairs not total bases.",
  ""
 ],
 [
  "Biomolecules",
  "Method",
  "Amino acid isoelectric point",
  "An acidic amino acid has pKa 2.1, 4.2, 9.6. Estimate pI.",
  "Neutral zwitterion bracketed by lower two.",
  "(2.1+4.2)/2=3.15.",
  "Basic amino acid usually uses upper two.",
  ""
 ],
 [
  "Biomolecules",
  "Exception",
  "Fructose is reducing",
  "Why does a ketose give Fehling positive?",
  "Alkaline enediol tautomerisation forms reducing aldoses.",
  "Fructose reduces Fehling.",
  "A carbonyl type alone does not decide sugar reducing ability.",
  ""
 ],
 [
  "Biomolecules",
  "Exception",
  "D/L and rotation are unrelated",
  "Does D-fructose rotate light to right?",
  "D is relative configuration, not sign.",
  "No; D-fructose is levorotatory under conventional conditions.",
  "D-glucose is dextrorotatory but not because D means +.",
  ""
 ],
 [
  "Purification & elemental analysis",
  "Method",
  "Combustion analysis to empirical formula",
  "0.44 g CO₂ and 0.18 g H₂O are formed. Find C:H mole ratio.",
  "C moles 0.44/44=0.01; H moles 2×0.18/18=0.02.",
  "C:H = 1:2.",
  "Need sample mass and other elements for complete empirical formula.",
  ""
 ],
 [
  "Purification & elemental analysis",
  "Method",
  "TLC Rf calculation",
  "Spot travels 3 cm; solvent front 7.5 cm. Find Rf.",
  "Divide from same baseline.",
  "Rf=0.40.",
  "Rf is condition dependent and must lie between 0 and 1 for usual TLC.",
  ""
 ],
 [
  "Purification & elemental analysis",
  "Method",
  "Select purification method",
  "Separate two thermally stable miscible liquids with close boiling points.",
  "Repeated vapour–liquid equilibria are needed.",
  "Fractional distillation.",
  "Azeotrope can limit purity.",
  ""
 ],
 [
  "Purification & elemental analysis",
  "Exception",
  "Kjeldahl nitrogen scope",
  "Why is classical Kjeldahl unsuitable for nitrobenzene without modification?",
  "Nitro nitrogen not quantitatively converted to ammonium in ordinary digestion.",
  "Use a suitable modified method or Dumas.",
  "Do not assume all organic nitrogen estimated by classical method.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Distinguish phenol, alcohol and acid",
  "Suggest a sequence of tests for benzoic acid, phenol and ethanol.",
  "NaHCO₃ identifies acid; FeCl₃ and bromine water confirm phenol; remaining alcohol.",
  "Benzoic acid CO₂; phenol coloured complex/white ppt; ethanol no these responses.",
  "Complementary tests are better than single result.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Remove interfering ions before silver halide test",
  "Why boil sodium fusion extract with nitric acid before AgNO₃?",
  "CN⁻ and S²⁻ could precipitate silver salts.",
  "Acid pretreatment removes interference; then add AgNO₃.",
  "Use HNO₃ not HCl, which introduces chloride.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "Ninhydrin colour of proline",
  "Why is proline different in ninhydrin test?",
  "It is a secondary amino acid with cyclic amino group.",
  "Often yellow instead of Ruhemann purple.",
  "Colour varies with conditions; ninhydrin not protein-specific.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "Bromine decolourisation not exclusive alkene test",
  "Can phenol decolourise bromine water without an isolated alkene?",
  "Activated aromatic substitution consumes bromine.",
  "Yes; often gives white tribromophenol ppt.",
  "Use observation plus other functional-group tests.",
  ""
 ]
];
