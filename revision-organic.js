// JEE Main Organic Chemistry missing formulae & Visual Organic Atlas (v2.9.5).
// Extracted from the 6 Organic Chemistry notes PDFs and cross-checked against v2.9.4.
const organicNotes = [
 [
  "Alkanes, alkenes & alkynes",
  "Carbon free radical reactions & non-rearrangement",
  [
   "\\ce{R^.}\\ (sp^2,\\ \\text{trigonal planar,\\ incomplete octet})",
   "1^\\circ/2^\\circ:\\ \\text{combination}\\ (\\ce{R-R});\\quad 3^\\circ:\\ \\text{disproportionation}\\ (\\text{alkane}+\\text{alkene})"
  ],
  "JEE syllabus mein carbon free radical rearrange nahi karta. 3° radicals steric repulsion ki wajah se combine nahi karte, disproportionate hote hain."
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
   "\\ce{2RCOONa + 2H2O ->[\\text{electrolysis}] R-R + 2CO2\\uparrow\\text{ (anode)} + H2\\uparrow\\text{ (cathode)} + 2NaOH}",
   "\\ce{HCOONa -> H2\\uparrow + CO2\\uparrow},\\quad \\text{pH of solution increases}"
  ],
  "Free radical mechanism se even alkanes bante hain; CH₄ nahi ban sakta. Vicinal dicarboxylate salts se alkene ya alkyne milta hai aur NaOH banne se pH badhta hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Wurtz, Fittig, Wurtz–Fittig, Ullmann & Frankland",
  [
   "\\ce{R-X + Ph-X ->[Na/\\text{dry ether}] R-Ph\\ (major)}",
   "\\ce{2Ph-I ->[Cu/\\Delta] Ph-Ph\\ (Ullmann)},\\quad \\ce{2R-X ->[Zn/\\Delta] R-R\\ (Frankland)}"
  ],
  "Dry ether zaroori hai warna Na moisture se react kar lega. Wurtz reactivity order: R-I > R-Br > R-Cl > R-F; Ullmann Cu/Δ se aur Frankland Zn/Δ se hota hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Sodalime decarboxylation rate & carbanion stability",
  [
   "\\ce{R-COONa ->[NaOH:CaO\\ (3:1)][\\Delta] R-H + Na2CO3}",
   "\\text{Rate}:\\ \\ce{HC#C-COONa}\\ (sp) > \\ce{CH2=CH-COONa}\\ (sp^2) > \\ce{CH3CH2-COONa}\\ (sp^3)"
  ],
  "Carbanion intermediate banta hai, isliye rate carbanion stability ke proportional hai. Jitna zyada %s-character, utna stable negative charge aur fast decarboxylation."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Grignard acid–base vs nucleophilic substitution",
  [
   "\\ce{RMgX + H-A -> R-H + Mg(A)X}\\quad (\\ce{H2O,\\ ROH,\\ RSH,\\ RNH2,\\ RC#CH,\\ RCOOH})",
   "\\ce{RMgX + R'-X -> R-R' + MgX2}"
  ],
  "Koi bhi acidic hydrogen milte hi Grignard sabse pehle acid-base reaction karke alkane (R-H) bana deta hai. Active H na hone par alkyl halide se substitution karta hai."
 ],
 [
  "Alkanes, alkenes & alkynes",
  "Hydrogenation stereochemistry (CAR / TAC rule)",
  [
   "\\text{Rate of hydrogenation}\\propto\\frac{1}{\\text{steric crowding}}\\quad (\\text{4-MCTS, syn-addition})",
   "\\text{Cis}+\\text{Syn}\\to\\text{Erythro},\\ \\text{Cis}+\\text{Anti}\\to\\text{Threo},\\ \\text{Trans}+\\text{Syn}\\to\\text{Threo},\\ \\text{Trans}+\\text{Anti}\\to\\text{Erythro}"
  ],
  "Jaisi alkene waisa addition toh Erythro (bada naam), ulta addition toh Threo (chhota naam). Metal surface (H₂/Pt, Pd, Ni) par hamesha syn-addition hota hai."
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
   "\\text{Rate}=k[\\ce{RX}][\\ce{Nu-}],\\quad sp^2\\text{ pentacoordinate TS (10 }e^-\\text{ on C)}",
   "\\text{Steric order}:\\ 1^\\circ > 2^\\circ > 3^\\circ;\\quad \\text{LG}:\\ \\ce{R-I > R-Br > R-Cl > R-F}"
  ],
  "TS electron-rich (10 e⁻) hota hai, isliye α-EWG (jaise Ph-CH₂-Cl ya -CO-CH₂-Cl) TS ko stabilise karke Sₙ2 rate badha deta hai. Walden inversion hota hai."
 ],
 [
  "Haloalkanes & haloarenes",
  "Sₙ1 branching rule & unreactive halides",
  [
   "\\text{Same degree }R\\text{-X}:\\ \\text{Rate of }\\mathrm{S_N1}\\propto\\text{branching (steric relief)}",
   "\\text{No }\\mathrm{S_N1/S_N2}:\\ \\text{aryl halides (}\\ce{Ar-X}\\text{), vinyl halides, bridgehead halides}"
  ],
  "Sₙ1 rate initially formed carbocation ki stability se decide hoti hai (rearranged wale se nahi). Aryl, vinyl (partial double bond) aur bridgehead (cannot flatten) Sₙ1/Sₙ2 nahi dete."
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
   "\\ce{Ar-N2+Cl- ->[\\text{r.d.s.}][-N2] Ar+ ->[H2O] Ar-OH}\\quad (\\mathrm{S_N1\\text{-}Ar},\\ \\text{rate independent of }\\ce{Nu-})",
   "\\text{Allylic halide}+\\ce{Nu-}\\to\\text{direct }(\\mathrm{S_N1/S_N2})+\\text{rearranged }(\\mathrm{S_N1'/S_N2'})"
  ],
  "Benzene diazonium chloride mein N₂ bahut accha leaving group hai, isliye phenyl cation banta hai. Allylic systems mein resonance ya concerted attack se Sₙ1′/Sₙ2′ products milte hain."
 ],
 [
  "Haloalkanes & haloarenes",
  "Sₙ2-Ar (Meisenheimer complex) & halogen reactivity order",
  [
   "\\text{Rate of }\\mathrm{S_N2\\text{-}Ar}:\\quad \\ce{Ar-F > Ar-Cl > Ar-Br > Ar-I}\\quad (\\text{driven by }-I\\text{ of LG})",
   "\\text{Requires }o/p\\text{-EWG (}-\\ce{NO2}\\text{)};\\quad \\text{meta-EWG gives NO }\\mathrm{S_N2\\text{-}Ar}"
  ],
  "Two-step addition-elimination via Meisenheimer carbanion; negative charge sirf ortho/para par disperse hota hai. First step RDS hai, isliye strong -I wala Ar-F sabse fast react karta hai."
 ],
 [
  "Haloalkanes & haloarenes",
  "Neighbouring Group Participation (Sₙ-NGP)",
  [
   "\\text{Internal }\\ce{Nu}\\ (-\\ce{O-,-COO-,-SR,-NR2,-I,-Br, C=C})\\text{ anti to LG}\\implies\\text{Double inversion}=\\text{100\\% Retention}"
  ],
  "Internal nucleophile backside se LG ko kick karta hai (cyclic intermediate), phir external Nu ring kholta hai. Net result: 100% retention + huge rate boost (anchimeric assistance)."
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
   "\\ce{LiAlH4}:\\ \\text{all except alkene, alkyne, ether, amine};\\quad \\ce{NaBH4}:\\ \\text{ONLY aldehyde, ketone, RCOCl, imine}",
   "\\text{DIBAL-H (1 eq.)}:\\ \\ce{RCOOR' > RCOOH}\\ (\\to\\ce{RCHO});\\quad \\ce{B2H6\\text{-}THF}:\\ \\ce{RCOOH > RCOOR'}\\ (\\to\\ce{RCH2OH})"
  ],
  "LAH protic solvent mein blast/react karta hai, SBH kisi bhi solvent mein safe hai. Excess DIBAL-H ya B₂H₆ dono groups reduce kar dete hain; 1 eq. par exact selectivity lagao."
 ],
 [
  "Alcohols, phenols & ethers",
  "Grignard moles consumed & hard/soft conjugate addition",
  [
   "\\text{Moles of }\\ce{RMgX}=(\\text{No. of leaving groups}+1)\\quad (\\text{aldehyde/ketone: }1,\\ \\text{ester/RCOCl: }2)",
   "\\alpha,\\beta\\text{-unsat. }\\ce{C=O}:\\ \\ce{RMgX}\\to\\text{1,2-addn (hard Nu)};\\quad \\ce{R2CuLi\\text{ or }RMgX/CuX}\\to\\text{1,4-addn (soft Nu)}"
  ],
  "Grignard reaction priority: Acid-base > π-bond > σ-bond. Copper salt (CuX / R₂CuLi) add karte hi nucleophile soft ban jata hai aur C=C par conjugate 1,4-addition major hota hai."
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
   "\\text{Case 1 (}3^\\circ\\text{/benzyl/allyl)}:\\ \\mathrm{S_N1}\\ (\\ce{I-}\\text{ goes to stable C}^+)",
   "\\text{Case 2 (}1^\\circ/2^\\circ):\\ \\mathrm{S_N2}\\ (\\ce{I-}\\text{ attacks less crowded C});\\quad \\text{Cold HI}\\to\\ce{RI+ROH},\\ \\text{Hot HI}\\to\\ce{2RI}"
  ],
  "Williamson shortcut: 'Jo 1° ho use -X dena hai'. Agar ether ke dono sides aryl/vinyl hain toh resonance ke kaaran HI cleavage nahi hota. Unspecified HI ko cold maano."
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
   "\\text{Fehling / Benedict}:\\ \\text{aliphatic }\\ce{RCHO}\\ (\\ce{Cu2O}\\text{ red ppt});\\ \\text{NO reaction with }\\ce{ArCHO}",
   "\\text{Popoff's rule}:\\ \\text{unsym. ketone}+\\text{hot }\\ce{KMnO4}\\to\\text{cleavage via most stable enol}"
  ],
  "Tollen's test aldehydes, HCOOH, hemiacetals aur α-hydroxy ketones dete hain (terminal alkyne white ppt deta hai). Schiff's base (colourless) sirf free -CHO par magenta-pink restore karta hai."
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
   "\\text{Gas phase (inductive)}:\\ 3^\\circ > 2^\\circ > 1^\\circ > \\ce{NH3}",
   "\\text{Aqueous}:\\ \\ce{R=Me}:\\ 2^\\circ > 1^\\circ > 3^\\circ > \\ce{NH3};\\qquad \\ce{R=Et}:\\ 2^\\circ > 3^\\circ > 1^\\circ > \\ce{NH3}"
  ],
  "Aqueous phase mein solvation (1°>2°>3°) aur +I effect (3°>2°>1°) dono compete karte hain, isliye 2° amine dono cases mein strongest base hota hai (shortcut: 213 for Me, 231 for Et)."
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
   "\\text{Carbylamine}:\\ \\ce{:CCl2}\\text{ intermediate};\\ \\text{adding }\\ce{KCl}\\downarrow\\text{rate (common ion)};\\ 3\\text{ mol KOH}",
   "\\ce{R2NH + HNO2 -> R2N-NO\\ (yellow oil)};\\quad \\ce{CH3NH2 + HNO2 -> CH3OCH3};\\quad \\ce{NOCl\\ (Tilden)} \\to \\ce{R-Cl}"
  ],
  "HNO₂ mein NO⁺ electrophile hai aur aliphatic 1° amine carbocation rearrangement dikhata hai. 2° amine yellow oily nitrosoamine deta hai aur 3° aliphatic amine salt banata hai."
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
 ]
];

const organicDiagrams = {
 "Alkanes, alkenes & alkynes": [
  [
   "Hydrogenation stereochemistry (CAR / TAC rule)",
   "Cis/Trans × Syn/Anti Stereochemistry Matrix",
   "hc_stereo",
   "Cis + Syn → Erythro; Cis + Anti → Threo; Trans + Syn → Threo; Trans + Anti → Erythro.",
   "What stereoisomer forms when a trans-alkene undergoes anti-addition (e.g., Br₂/CCl₄)?",
   "<rect x=\"14\" y=\"14\" width=\"312\" height=\"136\" rx=\"9\" class=\"fill-soft\"/><line x1=\"14\" y1=\"46\" x2=\"326\" y2=\"46\"/><line x1=\"118\" y1=\"14\" x2=\"118\" y2=\"150\"/><line x1=\"222\" y1=\"14\" x2=\"222\" y2=\"150\"/><line x1=\"14\" y1=\"98\" x2=\"326\" y2=\"98\" class=\"dash\"/><text x=\"66\" y=\"34\" text-anchor=\"middle\" style=\"font-size:11px\">Alkene</text><text x=\"170\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10px\">Syn (H₂/OsO₄)</text><text x=\"274\" y=\"34\" text-anchor=\"middle\" style=\"font-size:9.5px\">Anti (Br₂/mCPBA)</text><text x=\"66\" y=\"76\" text-anchor=\"middle\" style=\"font-size:11px\">Cis (+)</text><rect x=\"128\" y=\"56\" width=\"84\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"170\" y=\"75\" text-anchor=\"middle\" style=\"font-size:10.5px\">Erythro (+)</text><rect x=\"232\" y=\"56\" width=\"84\" height=\"30\" rx=\"6\" class=\"fill-warn\"/><text x=\"274\" y=\"75\" text-anchor=\"middle\" style=\"font-size:10.5px\">Threo (−)</text><text x=\"66\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11px\">Trans (−)</text><rect x=\"128\" y=\"108\" width=\"84\" height=\"30\" rx=\"6\" class=\"fill-warn\"/><text x=\"170\" y=\"127\" text-anchor=\"middle\" style=\"font-size:10.5px\">Threo (−)</text><rect x=\"232\" y=\"108\" width=\"84\" height=\"30\" rx=\"6\" class=\"fill-soft\"/><text x=\"274\" y=\"127\" text-anchor=\"middle\" style=\"font-size:10.5px\">Erythro (+)</text>"
  ],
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
   "Sₙ2 transition state & α-EWG acceleration",
   "Sₙ2 Pentacoordinate TS (Walden Inversion)",
   "hh_sn2_ts",
   "Backside Nu⁻ attack forms a 10-electron sp² pentacoordinate TS; α-EWG stabilises this electron-rich TS and accelerates Sₙ2.",
   "How does an α-carbonyl or phenyl group affect the Sₙ2 transition state?",
   "<text x=\"32\" y=\"84\" text-anchor=\"middle\" style=\"font-size:11px\">Nu⁻</text><line x1=\"48\" y1=\"80\" x2=\"96\" y2=\"80\" class=\"accent\"/><polygon points=\"96.0,80.0 89.4,83.5 89.4,76.5\" class=\"head\"/><rect x=\"100\" y=\"32\" width=\"136\" height=\"96\" rx=\"9\" class=\"fill-soft\"/><line x1=\"120\" y1=\"80\" x2=\"160\" y2=\"80\" class=\"accent-dash\"/><line x1=\"176\" y1=\"80\" x2=\"216\" y2=\"80\" class=\"accent-dash\"/><line x1=\"168\" y1=\"48\" x2=\"168\" y2=\"112\"/><text x=\"168\" y=\"84\" text-anchor=\"middle\" style=\"font-size:12px\">C</text><text x=\"114\" y=\"74\" text-anchor=\"middle\" style=\"font-size:9.5px\">Nuδ⁻</text><text x=\"222\" y=\"74\" text-anchor=\"middle\" style=\"font-size:9.5px\">Xδ⁻</text><text x=\"168\" y=\"44\" text-anchor=\"middle\" style=\"font-size:9.5px\">sp² TS</text><text x=\"168\" y=\"122\" text-anchor=\"middle\" style=\"font-size:8.5px\">10 e⁻ (EWG helps)</text><line x1=\"240\" y1=\"80\" x2=\"276\" y2=\"80\" class=\"accent\"/><polygon points=\"276.0,80.0 269.4,83.5 269.4,76.5\" class=\"head\"/><text x=\"306\" y=\"76\" text-anchor=\"middle\" style=\"font-size:10px\">Walden</text><text x=\"306\" y=\"90\" text-anchor=\"middle\" style=\"font-size:9.5px\">Inversion</text>"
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
   "Neighbouring Group Participation (Sₙ-NGP)",
   "Sₙ-NGP Double Inversion = 100% Retention",
   "hh_ngp",
   "Anti internal nucleophile kicks out LG (1st inversion → cyclic intermediate), then external Nu opens ring (2nd inversion → net retention).",
   "Why does an anti β-thioether or carboxylate group give 100% retention and faster hydrolysis?",
   "<rect x=\"12\" y=\"48\" width=\"78\" height=\"62\" rx=\"8\" class=\"fill-soft\"/><text x=\"51\" y=\"70\" text-anchor=\"middle\" style=\"font-size:9.5px\">Nu(int) anti</text><text x=\"51\" y=\"86\" text-anchor=\"middle\" style=\"font-size:9.5px\">to LG</text><text x=\"51\" y=\"100\" text-anchor=\"middle\" style=\"font-size:8.5px\">(Step 1)</text><line x1=\"90\" y1=\"79\" x2=\"126\" y2=\"79\" class=\"accent\"/><polygon points=\"126.0,79.0 119.4,82.5 119.4,75.5\" class=\"head\"/><text x=\"108\" y=\"70\" text-anchor=\"middle\" style=\"font-size:8.5px\">Inv 1</text><rect x=\"128\" y=\"42\" width=\"86\" height=\"74\" rx=\"8\" class=\"fill-warn\"/><text x=\"171\" y=\"66\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cyclic</text><text x=\"171\" y=\"82\" text-anchor=\"middle\" style=\"font-size:10px\">3-ring</text><text x=\"171\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">Intermed.</text><line x1=\"214\" y1=\"79\" x2=\"250\" y2=\"79\" class=\"accent\"/><polygon points=\"250.0,79.0 243.4,82.5 243.4,75.5\" class=\"head\"/><text x=\"232\" y=\"70\" text-anchor=\"middle\" style=\"font-size:8.5px\">Inv 2</text><rect x=\"252\" y=\"48\" width=\"78\" height=\"62\" rx=\"8\" class=\"fill-soft\"/><text x=\"291\" y=\"72\" text-anchor=\"middle\" style=\"font-size:11px\">100%</text><text x=\"291\" y=\"88\" text-anchor=\"middle\" style=\"font-size:10px\">Retention</text><text x=\"291\" y=\"102\" text-anchor=\"middle\" style=\"font-size:8.5px\">(Fast!)</text>"
  ],
  [
   "Sₙ2-Ar (Meisenheimer complex) & halogen reactivity order",
   "Sₙ2-Ar Meisenheimer Complex & Ar-F Fastest",
   "hh_sn2ar",
   "Negative charge delocalises onto o/p-EWG (−NO₂); Step 1 (Nu attack) is RDS so Ar-F (−I strongest) reacts fastest.",
   "Why is Ar-F faster than Ar-I in Sₙ2-Ar despite C–F being the strongest bond?",
   "<polygon points=\"52.0,56.0 69.3,66.0 69.3,86.0 52.0,96.0 34.7,86.0 34.7,66.0\" class=\"fill-soft\"/><circle cx=\"52\" cy=\"76\" r=\"11.2\"/><line x1=\"52\" y1=\"56\" x2=\"52\" y2=\"38\"/><text x=\"52\" y=\"32\" text-anchor=\"middle\" style=\"font-size:9.5px\">F (best −I)</text><text x=\"52\" y=\"114\" text-anchor=\"middle\" style=\"font-size:9.5px\">o/p-NO₂</text><line x1=\"82\" y1=\"76\" x2=\"122\" y2=\"76\" class=\"accent\"/><polygon points=\"122.0,76.0 115.4,79.5 115.4,72.5\" class=\"head\"/><text x=\"102\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9px\">Nu⁻ RDS</text><rect x=\"126\" y=\"36\" width=\"98\" height=\"82\" rx=\"8\" class=\"fill-warn\"/><polygon points=\"175.0,59.0 189.7,67.5 189.7,84.5 175.0,93.0 160.3,84.5 160.3,67.5\" class=\"fill-soft\"/><circle cx=\"175\" cy=\"76\" r=\"9.5\"/><text x=\"175\" y=\"51\" text-anchor=\"middle\" style=\"font-size:9px\">Nu / F</text><text x=\"175\" y=\"108\" text-anchor=\"middle\" style=\"font-size:8.5px\">Meisenheimer (−)</text><line x1=\"224\" y1=\"76\" x2=\"258\" y2=\"76\" class=\"accent\"/><polygon points=\"258.0,76.0 251.4,79.5 251.4,72.5\" class=\"head\"/><text x=\"241\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9px\">−F⁻</text><rect x=\"260\" y=\"44\" width=\"70\" height=\"64\" rx=\"8\" class=\"fill-soft\"/><text x=\"295\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10.5px\">Ar–Nu</text><text x=\"295\" y=\"88\" text-anchor=\"middle\" style=\"font-size:9px\">F&gt;Cl&gt;Br&gt;I</text>"
  ]
 ],
 "Alcohols, phenols & ethers": [
  [
   "Reducing agents selectivity (LAH, SBH, DIBAL-H, B₂H₆)",
   "Reducing Agents Selectivity Matrix",
   "ape_red",
   "LAH reduces almost all carbonyls/esters/acids; SBH reduces only aldehydes, ketones, RCOCl, imines; DIBAL-H prefers ester > acid; B₂H₆ prefers acid > ester.",
   "How do 1 eq. DIBAL-H and 1 eq. B₂H₆-THF differ on a molecule with both −COOH and −COOR?",
   "<rect x=\"10\" y=\"14\" width=\"320\" height=\"138\" rx=\"8\" class=\"fill-soft\"/><line x1=\"10\" y1=\"44\" x2=\"330\" y2=\"44\"/><line x1=\"10\" y1=\"78\" x2=\"330\" y2=\"78\" class=\"dash\"/><line x1=\"10\" y1=\"112\" x2=\"330\" y2=\"112\" class=\"dash\"/><line x1=\"94\" y1=\"14\" x2=\"94\" y2=\"152\"/><text x=\"52\" y=\"33\" text-anchor=\"middle\" style=\"font-size:10px\">Reagent</text><text x=\"212\" y=\"33\" text-anchor=\"middle\" style=\"font-size:10px\">Selective Target (1 eq.)</text><text x=\"52\" y=\"65\" text-anchor=\"middle\" style=\"font-size:10.5px\">LiAlH₄</text><text x=\"212\" y=\"65\" text-anchor=\"middle\" style=\"font-size:9.5px\">All C=O, RCOOH, RCOOR', RCN (not C=C)</text><text x=\"52\" y=\"99\" text-anchor=\"middle\" style=\"font-size:10.5px\">NaBH₄</text><text x=\"212\" y=\"99\" text-anchor=\"middle\" style=\"font-size:9.5px\">ONLY RCHO, R₂CO, RCOCl, Imine</text><text x=\"52\" y=\"134\" text-anchor=\"middle\" style=\"font-size:9.5px\">DIBAL / B₂H₆</text><text x=\"212\" y=\"128\" text-anchor=\"middle\" style=\"font-size:9px\">DIBAL-H: Ester &gt; Acid (→ RCHO)</text><text x=\"212\" y=\"143\" text-anchor=\"middle\" style=\"font-size:9px\">B₂H₆-THF: Acid &gt; Ester (→ RCH₂OH)</text>"
  ],
  [
   "Grignard moles consumed & hard/soft conjugate addition",
   "Hard (1,2) vs Soft (1,4) Addition on Enone",
   "ape_hard_soft",
   "RMgX is a hard nucleophile (1,2-attack on C=O); R₂CuLi or RMgX/CuX is a soft nucleophile (1,4-conjugate attack on C=C).",
   "Which reagent gives 1,4-conjugate addition on cyclohex-2-en-1-one instead of 1,2-alcohol?",
   "<rect x=\"10\" y=\"56\" width=\"86\" height=\"48\" rx=\"8\" class=\"fill-soft\"/><text x=\"53\" y=\"76\" text-anchor=\"middle\" style=\"font-size:11px\">C=C–C=O</text><text x=\"53\" y=\"93\" text-anchor=\"middle\" style=\"font-size:9px\">Soft / Hard</text><line x1=\"96\" y1=\"70\" x2=\"142\" y2=\"38\" class=\"accent\"/><polygon points=\"142.0,38.0 138.6,44.7 134.6,38.9\" class=\"head\"/><line x1=\"96\" y1=\"90\" x2=\"142\" y2=\"122\" class=\"accent\"/><polygon points=\"142.0,122.0 134.6,121.1 138.6,115.3\" class=\"head\"/><rect x=\"144\" y=\"16\" width=\"184\" height=\"52\" rx=\"8\" class=\"fill-soft\"/><text x=\"236\" y=\"34\" text-anchor=\"middle\" style=\"font-size:10px\">RMgX (Hard Nu⁻)</text><text x=\"236\" y=\"51\" text-anchor=\"middle\" style=\"font-size:9.5px\">1,2-Addition at C=O (Alcohol)</text><rect x=\"144\" y=\"96\" width=\"184\" height=\"52\" rx=\"8\" class=\"fill-warn\"/><text x=\"236\" y=\"114\" text-anchor=\"middle\" style=\"font-size:10px\">R₂CuLi or RMgX / CuX (Soft)</text><text x=\"236\" y=\"131\" text-anchor=\"middle\" style=\"font-size:9.5px\">1,4-Conjugate at C=C (Ketone)</text>"
  ],
  [
   "Ether cleavage cases (Sₙ1 vs Sₙ2, cold vs hot HI)",
   "Ether Cleavage by HI (Sₙ1 vs Sₙ2 Map)",
   "ape_ether_hi",
   "Protonated ether cleaves by Sₙ1 if a 3°/allyl/benzyl cation can form (I⁻ to stable C⁺); otherwise by Sₙ2 (I⁻ to less crowded C).",
   "What are the products of tert-butyl methyl ether + cold HI vs ethyl methyl ether + cold HI?",
   "<rect x=\"10\" y=\"58\" width=\"74\" height=\"44\" rx=\"7\" class=\"fill-soft\"/><text x=\"47\" y=\"77\" text-anchor=\"middle\" style=\"font-size:10.5px\">R–O–R'</text><text x=\"47\" y=\"92\" text-anchor=\"middle\" style=\"font-size:9.5px\">+ Cold HI</text><line x1=\"84\" y1=\"70\" x2=\"128\" y2=\"38\" class=\"accent\"/><polygon points=\"128.0,38.0 124.7,44.8 120.6,39.0\" class=\"head\"/><line x1=\"84\" y1=\"90\" x2=\"128\" y2=\"122\" class=\"accent\"/><polygon points=\"128.0,122.0 120.6,121.0 124.7,115.2\" class=\"head\"/><rect x=\"130\" y=\"16\" width=\"198\" height=\"52\" rx=\"8\" class=\"fill-warn\"/><text x=\"229\" y=\"34\" text-anchor=\"middle\" style=\"font-size:9.5px\">3° / Benzyl / Allyl present → Sₙ1</text><text x=\"229\" y=\"51\" text-anchor=\"middle\" style=\"font-size:9.5px\">I⁻ goes to MORE stable C⁺</text><rect x=\"130\" y=\"96\" width=\"198\" height=\"52\" rx=\"8\" class=\"fill-soft\"/><text x=\"229\" y=\"114\" text-anchor=\"middle\" style=\"font-size:9.5px\">Only 1° / 2° alkyls → Sₙ2</text><text x=\"229\" y=\"131\" text-anchor=\"middle\" style=\"font-size:9.5px\">I⁻ attacks LESS crowded C</text>"
  ],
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
   "Tollen's, Fehling's, Benedict's, Schiff's & Popoff's rule",
   "Carbonyl Diagnostic Tests Matrix",
   "cc_tests",
   "2,4-DNP detects all C=O; Tollen's detects RCHO & ArCHO; Fehling's/Benedict's detect aliphatic RCHO only (not ArCHO); NaHSO₃ detects RCHO + methyl ketones.",
   "Which reagent cleanly distinguishes Benzaldehyde (PhCHO) from Acetaldehyde (CH₃CHO)?",
   "<rect x=\"10\" y=\"14\" width=\"320\" height=\"138\" rx=\"8\" class=\"fill-soft\"/><line x1=\"10\" y1=\"42\" x2=\"330\" y2=\"42\"/><line x1=\"10\" y1=\"70\" x2=\"330\" y2=\"70\" class=\"dash\"/><line x1=\"10\" y1=\"98\" x2=\"330\" y2=\"98\" class=\"dash\"/><line x1=\"10\" y1=\"126\" x2=\"330\" y2=\"126\" class=\"dash\"/><line x1=\"98\" y1=\"14\" x2=\"98\" y2=\"152\"/><line x1=\"176\" y1=\"14\" x2=\"176\" y2=\"152\"/><line x1=\"254\" y1=\"14\" x2=\"254\" y2=\"152\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-size:10px\">Test</text><text x=\"137\" y=\"32\" text-anchor=\"middle\" style=\"font-size:10px\">R–CHO</text><text x=\"215\" y=\"32\" text-anchor=\"middle\" style=\"font-size:10px\">Ar–CHO</text><text x=\"292\" y=\"32\" text-anchor=\"middle\" style=\"font-size:9.5px\">R–CO–Me</text><text x=\"54\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9.5px\">2,4-DNP</text><text x=\"137\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ R.O.Y.</text><text x=\"215\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ R.O.Y.</text><text x=\"292\" y=\"60\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ R.O.Y.</text><text x=\"54\" y=\"88\" text-anchor=\"middle\" style=\"font-size:9.5px\">Tollen's</text><text x=\"137\" y=\"88\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ Ag↓</text><text x=\"215\" y=\"88\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ Ag↓</text><text x=\"292\" y=\"88\" text-anchor=\"middle\" style=\"font-size:10px\">✗</text><text x=\"54\" y=\"116\" text-anchor=\"middle\" style=\"font-size:9.5px\">Fehling's</text><text x=\"137\" y=\"116\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ Cu₂O↓</text><text x=\"215\" y=\"116\" text-anchor=\"middle\" style=\"font-size:9.5px\">✗ (No!)</text><text x=\"292\" y=\"116\" text-anchor=\"middle\" style=\"font-size:10px\">✗</text><text x=\"54\" y=\"143\" text-anchor=\"middle\" style=\"font-size:9.5px\">NaHSO₃</text><text x=\"137\" y=\"143\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ White</text><text x=\"215\" y=\"143\" text-anchor=\"middle\" style=\"font-size:9.5px\">✓ White</text><text x=\"292\" y=\"143\" text-anchor=\"middle\" style=\"font-size:9px\">✓ Aliph.</text>"
  ],
  [
   "Aldol RDS, Perkin condensation, Haloform & Cross-Cannizzaro",
   "Cross-Cannizzaro Hydride Transfer (RDS)",
   "cc_cannizzaro",
   "OH⁻ attacks the less crowded aldehyde (HCHO), which transfers H⁻ (RDS) to the more crowded aldehyde (PhCHO) → HCOO⁻ + PhCH₂OH.",
   "In HCHO + PhCHO with conc. NaOH, which aldehyde is oxidised and which is reduced?",
   "<rect x=\"10\" y=\"42\" width=\"88\" height=\"72\" rx=\"8\" class=\"fill-warn\"/><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9.5px\">Less Crowded</text><text x=\"54\" y=\"82\" text-anchor=\"middle\" style=\"font-size:10.5px\">(HCHO)</text><text x=\"54\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">Gets OXIDISED</text><line x1=\"98\" y1=\"78\" x2=\"142\" y2=\"78\" class=\"accent\"/><polygon points=\"142.0,78.0 135.4,81.5 135.4,74.5\" class=\"head\"/><text x=\"120\" y=\"68\" text-anchor=\"middle\" style=\"font-size:9px\">H⁻ (RDS)</text><rect x=\"144\" y=\"42\" width=\"92\" height=\"72\" rx=\"8\" class=\"fill-soft\"/><text x=\"190\" y=\"66\" text-anchor=\"middle\" style=\"font-size:9.5px\">More Crowded</text><text x=\"190\" y=\"82\" text-anchor=\"middle\" style=\"font-size:10.5px\">(PhCHO)</text><text x=\"190\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">Gets REDUCED</text><line x1=\"236\" y1=\"78\" x2=\"258\" y2=\"78\" class=\"accent\"/><polygon points=\"258.0,78.0 251.4,81.5 251.4,74.5\" class=\"head\"/><rect x=\"260\" y=\"42\" width=\"72\" height=\"72\" rx=\"8\" class=\"fill-soft\"/><text x=\"296\" y=\"68\" text-anchor=\"middle\" style=\"font-size:10px\">HCOO⁻</text><text x=\"296\" y=\"84\" text-anchor=\"middle\" style=\"font-size:10px\">+</text><text x=\"296\" y=\"98\" text-anchor=\"middle\" style=\"font-size:9px\">PhCH₂OH</text>"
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
  ]
 ]
};
