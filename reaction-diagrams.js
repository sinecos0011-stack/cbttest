// Each row links to an existing organicNotes entry. @ denotes a phenyl ring.
const reactionDiagrams = Object.create(null);
(() => {
  const rows = [
    ["Alkanes, alkenes & alkynes","HBr radical anti-Markovnikov mechanism","Peroxide effect","CH₃–CH=CH₂","HBr, no ROOR","CH₃–CHBr–CH₃","HBr + ROOR, Δ","CH₃–CH₂–CH₂Br","Radical route mein Br terminal carbon par aata hai. Peroxide effect sirf HBr ke saath."],
    ["Alkanes, alkenes & alkynes","Hydroboration oxidation and stereochemistry","Propene hydration","CH₃–CH=CH₂","H₂O / H⁺","CH₃–CH(OH)–CH₃","1. BH₃  2. H₂O₂/OH⁻","CH₃–CH₂–CH₂OH","Hydroboration mein OH less substituted carbon par milta hai."],
    ["Alkanes, alkenes & alkynes","Hydrogenation stereochemistry (CAR / TAC rule)","Partial reduction","CH₃–C≡C–CH₃","H₂ / Lindlar","cis-but-2-ene","Na / liquid NH₃","trans-but-2-ene","Lindlar gives syn addition. Dissolving metal gives anti addition."],
    ["Alkanes, alkenes & alkynes","Alkyne hydration regioselectivity","Terminal alkyne hydration","CH₃–C≡CH","HgSO₄ / aq. H₂SO₄","CH₃–CO–CH₃","1. (Sia)₂BH  2. H₂O₂/OH⁻","CH₃–CH₂–CHO","Enol ko tautomerise karo. Propyne se ketone ya aldehyde mil sakta hai."],
    ["Alkanes, alkenes & alkynes","Ozonolysis inverse reconstruction","Double bond cleavage","CH₃–CH=CH₂","1. O₃  2. Zn/H₂O","CH₃CHO + HCHO","Hot KMnO₄, then H⁺","CH₃COOH + CO₂","Reductive workup par aldehydes bachte hain. Strong oxidation terminal CH₂ ko CO₂ bana deti hai."],
    ["Alkanes, alkenes & alkynes","Syn dihydroxylation versus oxidative cleavage","Permanganate conditions","CH₃–CH=CH–CH₃","Cold dilute alkaline KMnO₄","CH₃CH(OH)CH(OH)CH₃","Hot acidic KMnO₄","2 CH₃COOH","Cold mein vicinal diol banta hai. Heat par double bond cleave hota hai."],
    ["Alkanes, alkenes & alkynes","Alkene bromination through bromonium ion","Bromonium opening","CH₃–CH=CH₂","Br₂ / inert solvent","CH₃–CHBr–CH₂Br","Br₂ / H₂O","CH₃–CH(OH)–CH₂Br","Water attacks the more substituted carbon. Dono routes mein anti opening hoti hai."],
    ["Alkanes, alkenes & alkynes","Alkanes from different carbon-loss routes","Acetate carbon count","CH₃COONa","NaOH / CaO, Δ","CH₄","Kolbe electrolysis","CH₃–CH₃","Soda lime removes CO₂ equivalent. Kolbe mein do methyl radicals couple karte hain."],
    ["Alkanes, alkenes & alkynes","Alkyne additions with one versus two equivalents","Successive addition","HC≡CH","1 equiv. HBr","CH₂=CHBr","2 equiv. HBr","CH₃–CHBr₂","Second ionic addition se geminal dibromide milta hai."],
    ["Aromatic hydrocarbons","Toluene ring versus side-chain halogenation","Ring or side chain","@CH₃","Cl₂ / FeCl₃","o- + p-chlorotoluene","Cl₂ / hν, limited","@CH₂Cl","Lewis acid ring substitution karata hai. Light mein benzylic H replace hota hai."],
    ["Aromatic hydrocarbons","Friedel–Crafts alkylation versus acylation","Friedel–Crafts reactions","@","CH₃Cl / AlCl₃","@CH₃","CH₃COCl / AlCl₃, then H₂O","@COCH₃","Acylation mein carbonyl retain hota hai. Alkylation mein further substitution possible hai."],
    ["Aromatic hydrocarbons","Benzylic side-chain oxidation condition","Benzylic oxidation","@CH₃","1. CrO₂Cl₂  2. H₂O","@CHO","Hot KMnO₄, then H⁺","@COOH","Etard reaction aldehyde par rukti hai. Strong oxidation acid tak jaati hai."],
    ["Aromatic hydrocarbons","Benzene addition and combustion exceptions","Benzene with chlorine","@","Cl₂ / FeCl₃","@Cl","3 Cl₂ / sunlight","C₆H₆Cl₆ (BHC)","Sunlight mein addition se aromaticity lost hoti hai. FeCl₃ ke saath substitution hota hai."],
    ["Haloalkanes & haloarenes","Substitution and elimination competition","Substitution or elimination","CH₃–CHBr–CH₃","Aqueous KOH, mild","CH₃–CH(OH)–CH₃","Alcoholic KOH, Δ","CH₃–CH=CH₂","Aqueous base substitution favour karta hai. Hot alcoholic base β-H remove karta hai."],
    ["Haloalkanes & haloarenes","Cyanide and nitrite ambident products","Cyanide linkage","CH₃–CH₂–Br","KCN","CH₃–CH₂–C≡N","AgCN","CH₃–CH₂–N≡C","KCN mein carbon end attach hota hai. AgCN se mainly isocyanide milta hai."],
    ["Haloalkanes & haloarenes","Cyanide and nitrite ambident products","Nitrite linkage","CH₃–CH₂–Br","KNO₂","CH₃–CH₂–O–N=O","AgNO₂","CH₃–CH₂–NO₂","Alkyl nitrite mein O-link aur nitroalkane mein N-link pe dhyaan do."],
    ["Haloalkanes & haloarenes","Grignard reagent preparation and incompatibilities","Grignard workup","CH₃–MgBr","H₂O","CH₄","1. CO₂  2. H₃O⁺","CH₃COOH","Water proton deta hai. CO₂ ek extra carbon deta hai."],
    ["Haloalkanes & haloarenes","Finkelstein equilibrium and precipitation","Halide exchange","CH₃–CH₂–Cl","NaI / dry acetone","CH₃–CH₂–I","AgF","CH₃–CH₂–F","Finkelstein mein NaCl precipitate hota hai. Swarts se fluoride milta hai."],
    ["Alcohols, phenols & ethers","Alcohol dehydration versus intermolecular ether formation","Ethanol dehydration","CH₃–CH₂–OH","Conc. H₂SO₄, 413 K","CH₃CH₂–O–CH₂CH₃","Conc. H₂SO₄, 443 K","CH₂=CH₂","413 K par two ethanol molecules combine. Higher temperature elimination favour karta hai."],
    ["Alcohols, phenols & ethers","Alcohol oxidation with PCC, Jones and Cu","Primary alcohol oxidation","CH₃–CH₂–OH","PCC / dry CH₂Cl₂","CH₃CHO","Excess K₂Cr₂O₇/H⁺, reflux","CH₃COOH","Dry PCC aldehyde par rukta hai. Aqueous oxidant acid tak le jaata hai."],
    ["Alcohols, phenols & ethers","Phenol substitution reagent control","Phenol bromination","@OH","Br₂ / CS₂, cold, limited","o- + p-bromophenol","Excess Br₂ / H₂O","2,4,6-tribromophenol","Bromine water ke saath white precipitate. Nonpolar solvent mein mainly para monobromination."],
    ["Alcohols, phenols & ethers","Cumene migratory aptitude, abnormal Reimer–Tiemann & Zn/K₂Cr₂O₇","Ortho substitution on phenol","@OH","CHCl₃ / NaOH, Δ, then H⁺","o-HO–C₆H₄–CHO","NaOH, CO₂ (pressure), H⁺","o-HO–C₆H₄–COOH","Reimer–Tiemann adds CHO. Kolbe–Schmitt adds COOH to sodium phenoxide on heating and acidification."],
    ["Alcohols, phenols & ethers","Phenol to benzene and quinone","Phenol redox","@OH","Zn dust, Δ","@","Na₂Cr₂O₇ / H₂SO₄","p-benzoquinone","Zinc removes oxygen. Oxidation se para quinone banta hai."],
    ["Alcohols, phenols & ethers","Ether cleavage of anisole and unsymmetrical ethers","Anisole reaction sites","@OCH₃","HI, Δ","C₆H₅OH + CH₃I","Br₂ / ethanoic acid","p-bromoanisole (major)","I⁻ methyl par attacks karta hai. Bromination activated ring par hoti hai."],
    ["Alcohols, phenols & ethers","Grignard carbonyl carbon accounting","Methyl Grignard addition","CH₃MgBr, then acidic workup","HCHO before workup","CH₃CH₂OH","CH₃CHO before workup","CH₃CH(OH)CH₃","Formaldehyde se primary aur ethanal se secondary alcohol milta hai."],
    ["Carbonyl compounds & acids","Rosenmund, Stephen and DIBAL aldehydes","Acid chloride reduction","CH₃COCl","H₂ / poisoned Pd–BaSO₄","CH₃CHO","1. LiAlH₄  2. H₂O","CH₃CH₂OH","Rosenmund aldehyde par rukta hai. LiAlH₄ alcohol deta hai."],
    ["Carbonyl compounds & acids","Aldol donor and acceptor mapping","Aldol temperature switch","2 CH₃CHO","Dilute NaOH, cold","CH₃CH(OH)CH₂CHO","Dilute NaOH, then Δ","CH₃CH=CHCHO","β-Hydroxy aldehyde heating par H₂O lose karke conjugated enal deta hai."],
    ["Carbonyl compounds & acids","Cannizzaro and formaldehyde cross reaction","Benzaldehyde without α-H","@CHO","Conc. NaOH","PhCH₂OH + PhCOONa","Excess HCHO / conc. NaOH","PhCH₂OH + HCOONa","Cross Cannizzaro mein HCHO oxidise hota hai. Ph means phenyl."],
    ["Carbonyl compounds & acids","Imine, oxime and hydrazone identities","Carbonyl derivatives","CH₃–CO–CH₃","NH₂OH, mild acid","(CH₃)₂C=N–OH","NH₂NH₂, mild acid","(CH₃)₂C=N–NH₂","Oxime aur hydrazone mein C=N ke baad wala group compare karo."],
    ["Carbonyl compounds & acids","Acidic and basic carbonyl deoxygenation","Reduction depth","CH₃–CO–CH₃","NaBH₄, then H₂O","CH₃CH(OH)CH₃","Zn(Hg) / conc. HCl","CH₃CH₂CH₃","Borohydride oxygen retain karta hai. Clemmensen C=O ko CH₂ banata hai."],
    ["Carbonyl compounds & acids","Ester hydrolysis acid versus base","Ester hydrolysis","CH₃COOCH₂CH₃","H₂O / H⁺, Δ","CH₃COOH + EtOH","NaOH(aq), Δ","CH₃COONa + EtOH","Base mein carboxylate salt banta hai. Free acid ke liye acid workup chahiye."],
    ["Carbonyl compounds & acids","HVZ alpha halogenation","Carboxylic acid reaction sites","CH₃CH₂COOH","1. Br₂ / red P  2. H₂O","CH₃CHBrCOOH","SOCl₂","CH₃CH₂COCl","HVZ replaces α-H. Thionyl chloride replaces the acid OH."],
    ["Amines & diazonium salts","Hofmann carbon-count comparison","Amide carbon count","CH₃CH₂CONH₂","Br₂ / NaOH, Δ","CH₃CH₂NH₂","1. LiAlH₄  2. H₂O","CH₃CH₂CH₂NH₂","Hofmann loses one carbon. Hydride reduction retains the carbonyl carbon."],
    ["Amines & diazonium salts","Diazotization and temperature","Aniline diazotisation","@NH₂","NaNO₂ / HCl, 273–278 K","C₆H₅N₂⁺ Cl⁻","Same, then warm H₂O","@OH","Cold mein diazonium salt banta hai. Warm water N₂ release karke phenol deta hai."],
    ["Amines & diazonium salts","Diazonium substitutions reagent map","Sandmeyer substitutions","C₆H₅–N₂⁺ Cl⁻","CuCl / HCl","@Cl","CuBr / HBr","@Br","Cu(I) halide se corresponding aryl halide milta hai aur N₂ nikalta hai."],
    ["Amines & diazonium salts","Diazonium reaction carbon-count logic","Diazonium carbon count","C₆H₅–N₂⁺ Cl⁻","CuCN","@C≡N","H₃PO₂ / H₂O","@","Cyanation adds one carbon. Hypophosphorous acid replaces diazonium by H."],
    ["Amines & diazonium salts","Aniline protection and bromination selectivity","Aniline protection","@NH₂","Excess bromine water","2,4,6-tribromoaniline","Acetylate, Br₂/AcOH, H₃O⁺ Δ","p-bromoaniline (major)","Acetyl protection activation kam karta hai. Hydrolysis se NH₂ wapas milta hai."],
    ["Biomolecules","Glucose structural evidence and reactions","Glucose end groups","D-glucose","Br₂ / H₂O","Gluconic acid","HNO₃, Δ","Glucaric acid","Bromine water C1 oxidise karta hai. Nitric acid C1 aur C6 dono oxidise karta hai."],
    ["Biomolecules","Amino acid side chains and acid-base forms","Glycine charge","⁺H₃N–CH₂–COO⁻","Low pH","⁺H₃N–CH₂–COOH","High pH","H₂N–CH₂–COO⁻","Low pH par net +1. High pH par net −1."],
    ["Practical chemistry & salt analysis","Carbonyl 2,4-DNP and aldehyde discrimination","Acetone test results","CH₃–CO–CH₃","2,4-DNP reagent","Orange precipitate","Tollens’ reagent","No silver mirror","Simple ketone hydrazone banata hai aur Tollens’ test negative deta hai."],
    ["Practical chemistry & salt analysis","Alcohol ceric ammonium nitrate and Lucas tests","Ethanol identification","CH₃CH₂OH","Lucas reagent, room temp.","No immediate turbidity","I₂ / NaOH, warm","Yellow CHI₃ precipitate","Primary ethanol Lucas test mein slow hai. Oxidation to ethanal se iodoform positive hai."],
    ["Practical chemistry & salt analysis","Halogen test pretreatment and ammonia solubility","Silver chloride solubility","AgCl (white precipitate)","Dilute aqueous NH₃","[Ag(NH₃)₂]⁺ + Cl⁻","Dilute HNO₃ alone","AgCl remains","Ammonia soluble complex banata hai. Dilute nitric acid alone AgCl ko dissolve nahi karta."]
  ];
  for (const [chapter, label, title, substrate, left, a, right, b, cue] of rows) {
    const key = 'rxn_' + title.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    (reactionDiagrams[chapter] ??= []).push([label, title, key, cue,
      'What is the main outcome of each route?', {substrate, left, a, right, b}]);
  }
})();

function reactionGraphic(data, mode, esc) {
  const recall = mode === 'Recall', reverse = mode === 'Reverse Recall';
  const text = (x,y,s,width=150,size=14) =>
    `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${Math.min(size,width/(Math.max(1,s.length)*0.62))}px">${esc(s)}</text>`;
  function molecule(x,y,s,width) {
    if (!s.startsWith('@')) return text(x,y+5,s,width,16);
    const group = s.slice(1);
    const cx = group ? x-8-group.length*3.5 : x;
    return `<g transform="translate(${cx} ${y})"><path d="M-20 0L-10 -17.32H10L20 0L10 17.32H-10Z"/><circle r="11"/>` +
      (group ? '<path d="M20 0H33"/>'+text(39+group.length*4,5,group,85,15) : '') + '</g>';
  }
  function arm(x, reagent, product) {
    const words = reagent.split(' ');
    let first = '', second = '';
    for (const word of words) {
      if (!second && (!first || first.length + word.length < 18)) first += (first?' ':'') + word;
      else second += (second?' ':'') + word;
    }
    return `<rect class="fill-soft" x="${x-79}" y="57" width="158" height="38" rx="8"/>
      <path class="accent" d="M${x} 95v15m-5 -6l5 6 5 -6"/>
      <rect class="fill-warn" x="${x-79}" y="115" width="158" height="47" rx="9"/>`+
      (reverse ? text(x,81,'?') : text(x,second?73:81,first,148,13)+ (second?text(x,88,second,148,13):'')) +
      molecule(x,138,recall?'?':product,146);
  }
  return molecule(170,22,data.substrate,320)+
    '<path d="M170 42v6H85v9m85 -9h85v9"/>'+
    arm(85,data.left,data.a)+arm(255,data.right,data.b);
}
