// Original Physical Chemistry revision. Units 1–8 + practical applications. Scope: NTA JEE Main 2027.
const physicalNotes = [
 [
  "Redox & electrochemistry",
  "Electron inventory in balancing",
  [
   "\\sum_i n_i\\Delta ON_i=0",
   "n_e=n\\,f"
  ],
  "Actual atoms affected per formula unit count karo, not only numerical oxidation-state change. Ignoring spectators, total oxidation-number rise equals total fall."
 ],
 [
  "Redox & electrochemistry",
  "Permanganate: three reduction products",
  [
   "\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}",
   "\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}",
   "\\ce{MnO4- + e- -> MnO4^2-}"
  ],
  "Usual acidic, neutral/mildly alkaline, strongly alkaline reduction pathways have n-factors 5, 3, 1 respectively. Product depends on reductant and medium, not pH alone."
 ],
 [
  "Redox & electrochemistry",
  "Dichromate and chromate",
  [
   "\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}",
   "\\ce{2CrO4^2- + 2H+ <=> Cr2O7^2- + H2O}"
  ],
  "Cr(VI) to Cr(III) requires 3 electrons per Cr atom; dichromate formula unit takes 6. Chromate-dichromate interconversion alone is not redox."
 ],
 [
  "Redox & electrochemistry",
  "Hydrogen peroxide in both redox roles",
  [
   "\\ce{H2O2 + 2H+ + 2e- -> 2H2O}",
   "\\ce{H2O2 -> O2 + 2H+ + 2e-}"
  ],
  "Peroxide oxygen has ON −1, intermediate between water oxygen and O₂. Both acid half-reactions involve two electrons per H₂O₂ molecule."
 ],
 [
  "Redox & electrochemistry",
  "Nitrogen species electron ladder",
  [
   "\\mathrm{NO_3^-}(+5)\\to\\mathrm{NO_2}(+4)\\to\\mathrm{NO_2^-}(+3)\\to\\mathrm{NO}(+2)\\to\\mathrm{N_2}(0)\\to\\mathrm{NH_4^+}(-3)"
  ],
  "This is an oxidation-number ladder, not necessarily a reaction sequence. Nitrate reduced to NO has f=3; to ammonium f=8. Count N atoms in N₂."
 ],
 [
  "Redox & electrochemistry",
  "Iodine–thiosulfate electron counting",
  [
   "\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}",
   "n_{\\ce{I2}}=\\tfrac12 n_{\\ce{S2O3^2-}}"
  ],
  "Sulfur atoms in thiosulfate are chemically inequivalent. The tetrathionate route gives one equivalent per thiosulfate; oxidation all the way to sulfate would be different."
 ],
 [
  "Redox & electrochemistry",
  "Mixed-valence solids",
  [
   "\\ce{Fe3O4}=\\mathrm{Fe^{II}Fe^{III}_2O_4}",
   "\\overline{ON}_{\\mathrm{Fe}}=\\frac83"
  ],
  "Fractional average oxidation state does not mean each atom has that localized state. Fe₃O₄ oxidation to 3 Fe(III) releases one electron per formula unit."
 ],
 [
  "Redox & electrochemistry",
  "Equivalent concentration of a mixture",
  [
   "N_{\\mathrm{total}}=\\sum_i f_i C_i",
   "E_{\\rm surplus}=\\sum_i f_i n_i-\\sum_j f_j n_j"
  ],
  "Add reactive equivalents only for species undergoing the same quantified type of reaction in the specified medium. Opposite redox capacities cancel; remaining equivalents determine the limiting reagent."
 ],
 [
  "Redox & electrochemistry",
  "Disproportionation product split",
  [
   "a+b=N",
   "a(x-x_l)=b(x_h-x)",
   "\\frac{a}{b}=\\frac{x_h-x}{x-x_l}"
  ],
  "When N identical element atoms at state x go only to lower x_l and higher x_h, the lower:upper atom amounts are inversely proportional to ON changes. Product molecules may contain several such atoms."
 ],
 [
  "Redox & electrochemistry",
  "Basic-medium balancing by neutralization",
  [
   "\\ce{Cl2 + 2OH- -> Cl- + ClO- + H2O}",
   "\\ce{3Cl2 + 6OH- -> 5Cl- + ClO3- + 3H2O}"
  ],
  "Cold dilute alkali usually gives hypochlorite; hot concentrated alkali favours chlorate. Charge, O, H and Cl checks must all pass after acidic-half-reaction conversion."
 ],
 [
  "Redox & electrochemistry",
  "Conductivity unit systems",
  [
   "1\\ \\mathrm{S\\,cm^{-1}}=100\\ \\mathrm{S\\,m^{-1}}",
   "1\\ \\mathrm{S\\,cm^2\\,mol^{-1}}=10^{-4}\\ \\mathrm{S\\,m^2\\,mol^{-1}}",
   "\\Lambda_m=\\kappa/c\\quad(c\\ \\mathrm{in\\ mol\\,m^{-3}})"
  ],
  "The factor 1000 is needed only for conductivity in S/cm with concentration in mol/L. Use one unit system all the way."
 ],
 [
  "Redox & electrochemistry",
  "Conductance geometry versus materials",
  [
   "G=\\kappa\\frac{A}{l}",
   "K_{\\rm cell}=\\frac{l}{A}",
   "R=\\frac{K_{\\rm cell}}{\\kappa}"
  ],
  "Doubling cross-sectional area doubles G, not intrinsic conductivity. Moving electrodes apart increases R. Calibrate actual cell constant using a standard electrolyte at the same temperature."
 ],
 [
  "Redox & electrochemistry",
  "Ionic mobility contribution (extension)",
  [
   "u_i=\\frac{|v_i|}{\\mathcal E}",
   "\\lambda_i^\\circ=|z_i|Fu_i^\\circ",
   "\\kappa=F\\sum_i|z_i|u_i c_i"
  ],
  "Mobility is speed per electric field; charges of opposite signs move in opposite directions but their conventional-current contributions add. Last relation uses actual mobilities, SI concentrations and field."
 ],
 [
  "Redox & electrochemistry",
  "Transport numbers (extension)",
  [
   "t_i=\\frac{|z_i|u_i c_i}{\\sum_j|z_j|u_j c_j}",
   "\\sum_i t_i=1",
   "t_+=\\frac{\\lambda_+^\\circ}{\\lambda_+^\\circ+\\lambda_-^\\circ}\\quad(1{:}1)"
  ],
  "Fraction of current carried by each ionic species depends on concentration, charge and mobility. Last equation is for a dilute 1:1 binary electrolyte only."
 ],
 [
  "Redox & electrochemistry",
  "Electrolyte conductivity dilution limits",
  [
   "\\kappa=\\frac{C\\Lambda_m}{1000}",
   "\\Lambda_m\\to\\Lambda_m^\\circ\\quad(C\\to0)"
  ],
  "Molar conductivity rises toward finite limit while the electrolyte contribution to specific conductivity vanishes; actual solvent has nonzero background conductivity."
 ],
 [
  "Redox & electrochemistry",
  "Equivalent and molar conductivities (legacy)",
  [
   "\\Lambda_{eq}=\\frac{1000\\kappa}{N}=\\frac{\\Lambda_m}{f}"
  ],
  "Legacy equivalent conductivity depends on how equivalent amount is defined; e.g. 1 mol CaCl₂ contributes 2 equivalents of each sign in electrolyte convention, not 4."
 ],
 [
  "Redox & electrochemistry",
  "Weak acid Ka by conductivity",
  [
   "K_a=\\frac{C\\alpha^2}{1-\\alpha}",
   "K_a\\simeq\\frac{C\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ-\\Lambda_m)}"
  ],
  "For dilute monoprotic weak acid use alpha from molar conductivity and Ostwald's law, neglecting ion interactions and water ionization."
 ],
 [
  "Redox & electrochemistry",
  "Solubility product from conductance",
  [
   "s\\simeq\\frac{1000(\\kappa_{\\rm sat}-\\kappa_w)}{\\Lambda_m^\\circ}",
   "K_{sp}(A_pB_q)\\simeq (ps)^p(qs)^q"
  ],
  "Conductivity yields molar solubility in mol/L after solvent correction. Ion concentrations include stoichiometric multipliers; this assumes no common ions, no complexation/hydrolysis and ideal dilute solution. Ensure salt molar conductivity includes all its ions per formula unit."
 ],
 [
  "Redox & electrochemistry",
  "Cell EMF under load (extension)",
  [
   "V_{\\rm discharge}=E-Ir",
   "V_{\\rm charge}=E+Ir",
   "P_{\\rm load}=IV_{\\rm discharge}"
  ],
  "An ideal EMF is open-circuit. A simple internal resistance r models reduced discharge voltage; real batteries additionally have polarization and overpotential. Charging equation refers to current driven opposite discharge."
 ],
 [
  "Redox & electrochemistry",
  "Salt bridge ion direction",
  [
   "\\mathrm{anions}\\longrightarrow\\mathrm{anode}",
   "\\mathrm{cations}\\longrightarrow\\mathrm{cathode}"
  ],
  "For ordinary metal-ion galvanic cell, anode generates cations, cathode consumes them. Bridge ions migrate to preserve electroneutrality; inert nonreactive ions of similar mobility minimize junction potential."
 ],
 [
  "Redox & electrochemistry",
  "Activity-based electrochemical quotient",
  [
   "Q=\\prod_i a_i^{\\nu_i}",
   "a_i\\simeq c_i/c^\\circ\\quad\\text{(dilute solute)}",
   "a_g\\simeq p_g/p^\\circ"
  ],
  "Net reaction coefficients enter Q, with products positive and reactants negative. Pure solids and pure liquids omitted only when actually present as phases of unit activity. Concentrations/pressures in logs normalized. Ionic activities are dimensionless and Nernst E° requires consistent standard states."
 ],
 [
  "Redox & electrochemistry",
  "Standard potential not multiplied by coefficients",
  [
   "\\Delta_rG^\\circ=-nFE^\\circ",
   "\\left(\\nu,n,\\Delta_rG^\\circ,\\ln K\\right)\\mapsto m\\left(\\nu,n,\\Delta_rG^\\circ,\\ln K\\right)"
  ],
  "Multiplying a balanced reaction by m leaves E° unchanged while K becomes K^m. Reversing reaction changes sign of E° and makes K reciprocal."
 ],
 [
  "Redox & electrochemistry",
  "Threshold reaction quotient and cell direction",
  [
   "E=\\frac{RT}{nF}\\ln\\frac{K}{Q}",
   "Q<K\\Rightarrow E>0",
   "Q>K\\Rightarrow E<0"
  ],
  "Cell as written runs spontaneously forward for Q<K. At Q=K, equilibrium, net current vanishes. Nonstandard conditions can reverse the spontaneous direction."
 ],
 [
  "Redox & electrochemistry",
  "Electrochemical work and available energy",
  [
   "w_{\\rm nonPV,on}^{\\rm rev}=\\Delta G",
   "w_{\\rm elec,out}^{\\max}=-\\Delta G=nFE"
  ],
  "At constant T,P, reversible cell electrical work output is maximum. Real irreversible cell output is lower, not necessarily equal to −ΔG."
 ],
 [
  "Redox & electrochemistry",
  "Reaction entropy from temperature coefficient (extension)",
  [
   "\\Delta_rS=nF\\left(\\frac{\\partial E}{\\partial T}\\right)_{p,\\mathrm{composition}}",
   "\\Delta_rH=-nF\\left[E-T\\left(\\frac{\\partial E}{\\partial T}\\right)_{p,\\mathrm{composition}}\\right]"
  ],
  "Use same fixed reaction stoichiometry and specified composition; standard quantities use E°. Positive slope means reaction entropy positive."
 ],
 [
  "Redox & electrochemistry",
  "Metal plating equilibrium boundary",
  [
   "E_{\\rm M^{z+}/M}=E^\\circ+\\frac{RT}{zF}\\ln a_{\\ce{M^{z+}}}"
  ],
  "For a pure metal electrode, tenfold ion dilution at 298 K lowers reduction potential by 0.05916/z V. Both spontaneous displacement and plating competition depend on activities."
 ],
 [
  "Redox & electrochemistry",
  "Electrode gases: chlorine versus oxygen",
  [
   "\\ce{Cl2 + 2e- -> 2Cl-}",
   "E_{\\ce{Cl2/Cl-}}=E^\\circ+\\frac{RT}{2F}\\ln\\frac{p_{\\ce{Cl2}}/p^\\circ}{a_{\\ce{Cl-}}^2}",
   "\\ce{O2 + 4H+ + 4e- -> 2H2O}",
   "E_{\\ce{O2/H2O},298}=E^\\circ+0.01479\\log(p_{\\ce{O2}}/p^\\circ)-0.05916\\,pH"
  ],
  "Extension / enrichment. Gas electrode needs inert conductor and contact gas-ion interface. Oxygen expression assumes water activity one; pressure correction differs from hydrogen electrode because n=4. Gas pressure here refers to the specified redox gas partial pressure."
 ],
 [
  "Redox & electrochemistry",
  "Alkaline oxygen reduction",
  [
   "\\ce{O2 + 2H2O + 4e- -> 4OH-}",
   "E=E^\\circ-\\frac{RT}{4F}\\ln\\frac{a_{\\ce{OH-}}^4}{p_{\\ce{O2}}/p^\\circ}"
  ],
  "Extension / enrichment. For alkaline medium standard O₂/OH⁻ potential differs from acid O₂/H₂O standard; actual potential at same conditions agrees through K_w."
 ],
 [
  "Redox & electrochemistry",
  "Calomel electrode (reference extension)",
  [
   "\\ce{Hg2Cl2(s) + 2e- -> 2Hg(l) + 2Cl-}",
   "E=E^\\circ-\\frac{RT}{F}\\ln a_{\\ce{Cl-}}"
  ],
  "Past reference electrode model: Hg/Hg₂Cl₂/KCl. Pure solid and liquid mercury phases cancel. Fixed KCl activity stabilizes potential; it is not SHE."
 ],
 [
  "Redox & electrochemistry",
  "Solubility product from electrode potentials",
  [
   "E^\\circ_{\\ce{AgCl/Ag}}=E^\\circ_{\\ce{Ag+/Ag}}+\\frac{RT}{F}\\ln K_{sp}",
   "\\log K_{sp}=\\frac{E^\\circ_{\\ce{AgCl/Ag}}-E^\\circ_{\\ce{Ag+/Ag}}}{0.05916}\\ (298\\ \\mathrm K)"
  ],
  "Extension / enrichment. Add AgCl dissolution to Ag⁺ reduction by Gibbs-energy addition. Small Ksp makes AgCl/Ag standard reduction potential lower."
 ],
 [
  "Redox & electrochemistry",
  "Gas-pressure concentration cell",
  [
   "E_{\\rm H_2}=\\frac{RT}{2F}\\ln\\frac{p_{\\rm high}}{p_{\\rm low}}"
  ],
  "Extension / enrichment. Identical H⁺ activities, reversible hydrogen electrodes and differing H₂ partial pressures assumed. Higher hydrogen pressure lowers the half-cell reduction potential, so high-pressure side is anode."
 ],
 [
  "Redox & electrochemistry",
  "Anion concentration cell",
  [
   "E=\\frac{RT}{F}\\ln\\frac{a_{\\ce{Cl-},\\rm high}}{a_{\\ce{Cl-},\\rm low}}"
  ],
  "Extension / enrichment. Identical Ag/AgCl electrodes with negligible liquid-junction potential. High chloride side has lower reduction potential and is the anode — opposite the dilute-side anode rule for metal-cation cells."
 ],
 [
  "Redox & electrochemistry",
  "Hydrogen pH concentration cell",
  [
   "E_{298}=0.05916\\left(pH_{\\rm high}-pH_{\\rm low}\\right)"
  ],
  "Extension / enrichment. Equal H₂ pressure at both electrodes, negligible liquid junction. Higher pH lowers H⁺ reduction potential, making that electrode the anode."
 ],
 [
  "Redox & electrochemistry",
  "Amalgam activity concentration cell",
  [
   "E=\\frac{RT}{zF}\\ln\\frac{a_{M,\\rm high}}{a_{M,\\rm low}}"
  ],
  "Extension / enrichment. Same dissolved metal-ion activity on both sides. Higher metal activity in amalgam gives lower reduction potential and anode. Approximate activity by concentration only if ideal mixture specified."
 ],
 [
  "Redox & electrochemistry",
  "Complex formation shifts electrode potential (extension)",
  [
   "\\beta_m=\\frac{a_{\\ce{ML_m}}}{a_Ma_L^m}",
   "a_M=\\frac{a_{\\ce{ML_m}}}{\\beta_m a_L^m}"
  ],
  "For a complexed metal cation undergoing metal deposition, free ion activity, not total analytical concentration, enters Nernst. Complexation often lowers metal-ion reduction potential."
 ],
 [
  "Redox & electrochemistry",
  "Choosing oxidizer and reducer from E°",
  [
   "E^\\circ_{\\rm cell}=E^\\circ_{\\rm high}-E^\\circ_{\\rm low}"
  ],
  "Higher E° couple favours its oxidized form as oxidizing agent under standard conditions. Lower E° couple favours reduced form as reducing agent. Actual direction needs E, kinetics and products."
 ],
 [
  "Redox & electrochemistry",
  "Latimer disproportionation criterion (extension)",
  [
   "A\\xrightarrow{E_L^\\circ}B\\xrightarrow{E_R^\\circ}C",
   "E^\\circ_{\\rm disproportionation}=E_R^\\circ-E_L^\\circ"
  ],
  "For adjacent reductions of one element per species, B oxidizes toward A and reduces toward C; if right potential greater than left, standard disproportionation favourable. Balance electrons; kinetics and actual conditions may intervene."
 ],
 [
  "Redox & electrochemistry",
  "Faraday law for changing current",
  [
   "Q=\\int_0^t I(t)\\,dt",
   "m=\\frac{M}{zF}\\int_0^t\\eta(t) I(t)\\,dt"
  ],
  "Area under I–t graph gives charge; current efficiency applies to desired reaction, not to electron count globally. Use coulombs, seconds, amperes."
 ],
 [
  "Redox & electrochemistry",
  "Electrolysis gas yields",
  [
   "n_{\\ce{H2}}=\\frac{Q}{2F}",
   "n_{\\ce{O2}}=\\frac{Q}{4F}",
   "V_{gas}=\\frac{nRT}{p}"
  ],
  "Ideal water electrolysis at unity efficiency gives H₂:O₂ volume ratio 2:1 at same T,p; include water-vapour pressure correction if gas collected over water."
 ],
 [
  "Redox & electrochemistry",
  "Deposit thickness from charge",
  [
   "m=\\rho A d",
   "d=\\frac{\\eta MIt}{zF\\rho A}"
  ],
  "Uniform coating over area A and density rho. Count every exposed face; use total plated area, not projected area; match units."
 ],
 [
  "Redox & electrochemistry",
  "Parallel versus series electrolytic cells",
  [
   "Q_{\\rm series}=It",
   "Q_{\\rm total}=\\sum_jQ_j",
   "I_j=V/R_j\\quad\\text{(Ohmic idealization)}"
  ],
  "One series current sends identical charge through each cell; parallel branches share applied voltage but currents and charges may differ. Actual electrolysis also has decomposition potentials."
 ],
 [
  "Redox & electrochemistry",
  "Aqueous cathode competition",
  [
   "\\ce{2H2O + 2e- -> H2 + 2OH-}",
   "\\ce{M^{z+} + ze- -> M}"
  ],
  "Alkali-metal cations typically remain in water while H₂ arises; less active metals often plate. Use concentration, electrode material and overpotential; E° alone is not an absolute product rule."
 ],
 [
  "Redox & electrochemistry",
  "Aqueous anode competition",
  [
   "\\ce{2Cl- -> Cl2 + 2e-}",
   "\\ce{2H2O -> O2 + 4H+ + 4e-}"
  ],
  "Concentrated brine on suitable anode gives Cl₂, while dilute chloride can give O₂ or mixtures. Chlorine evolution may dominate due to oxygen overpotential. Inert and dissolving anodes differ."
 ],
 [
  "Redox & electrochemistry",
  "Copper electrorefining",
  [
   "\\ce{Cu(anode) -> Cu^2+ + 2e-}",
   "\\ce{Cu^2+ + 2e- -> Cu(cathode)}"
  ],
  "Ideal copper transfer keeps Cu²⁺ concentration approximately steady; less noble impurities may dissolve, more noble impurities collect as anode mud. Real separations require controlled conditions."
 ],
 [
  "Redox & electrochemistry",
  "Copper sulfate with inert electrodes",
  [
   "\\ce{2Cu^2+ + 2H2O -> 2Cu + O2 + 4H+}"
  ],
  "Cu²⁺ deposits at cathode and water oxidizes at inert anode until Cu²⁺ limiting or competing reaction. Acidification follows if solution is undivided and side reactions negligible."
 ],
 [
  "Redox & electrochemistry",
  "Chlor-alkali material balance",
  [
   "\\ce{2NaCl + 2H2O -> 2NaOH + H2 + Cl2}",
   "n_{\\ce{NaOH}}=Q/F"
  ],
  "Ideal separated concentrated brine electrolysis produces NaOH in catholyte, H₂ cathode and Cl₂ anode. Membrane separation prevents significant hypochlorite formation; Na⁺ not reduced."
 ],
 [
  "Redox & electrochemistry",
  "Minimum electrical energy for electrolysis",
  [
   "W_{\\rm in,min}=Q E_{\\rm decomposition,rev}",
   "W_{\\rm actual}=\\int VI\\,dt"
  ],
  "Use magnitude of opposing reversible EMF; actual applied voltage exceeds it due to resistance/overpotential. For simultaneous reactions, products determine total charge; unity efficiency not assumed."
 ],
 [
  "Redox & electrochemistry",
  "Corrosion as coupled half-reactions",
  [
   "\\ce{Fe -> Fe^2+ + 2e-}",
   "\\ce{O2 + 2H2O + 4e- -> 4OH-}"
  ],
  "In aerated moist neutral media, iron-anodic areas dissolve and oxygen-rich cathodic areas reduce O₂. Fe hydroxides oxidize further to hydrated rust. Differential aeration can make oxygen-poor crevices anodic."
 ],
 [
  "Redox & electrochemistry",
  "Sacrificial protection versus coating",
  [
   "E^\\circ_{\\ce{Zn^2+/Zn}}<E^\\circ_{\\ce{Fe^2+/Fe}}"
  ],
  "Zn can corrode first, protecting electrically connected Fe even at scratches if galvanic conditions maintained. Tin is nobler; exposed scratched Fe can become anodic against tin."
 ],
 [
  "Redox & electrochemistry",
  "Battery capacity: Ah to chemical amount",
  [
   "1\\ \\mathrm{Ah}=3600\\ \\mathrm C",
   "n_e=\\frac{3600C_{\\rm Ah}}{F}",
   "W_{\\rm Wh}\\simeq V_{\\rm nominal}C_{\\rm Ah}"
  ],
  "Capacity depends on limiting active material and load/cutoff; Wh differs from Ah. Series equal cells increase voltage at same Ah; parallel ideal balanced cells increase Ah at same voltage. Equal, matched cells assumed for these ideal series/parallel comparisons."
 ],
 [
  "Redox & electrochemistry",
  "Fuel-cell water accounting",
  [
   "\\ce{H2 + 1/2O2 -> H2O}",
   "n_e=2n_{\\ce{H2}}=4n_{\\ce{O2}}",
   "E^\\circ=-\\Delta_rG^\\circ/(2F)"
  ],
  "Reaction written per one mole H₂. Standard reversible voltage depends on phases and conditions; thermodynamic efficiency ΔG/ΔH uses consistent reaction and sign convention."
 ],
 [
  "Chemical kinetics",
  "Stoichiometric rate versus disappearance constant",
  [
   "aA\\longrightarrow bB",
   "r=-\\frac1a\\frac{d[A]}{dt}=\\frac1b\\frac{d[B]}{dt}",
   "r=k_r[A]^n\\Rightarrow -\\frac{d[A]}{dt}=a k_r[A]^n"
  ],
  "Integrated-law k often means disappearance-rate coefficient, not stoichiometrically normalized rate coefficient. For 2A→product factor of 2 matters."
 ],
 [
  "Chemical kinetics",
  "Instantaneous rate from a tangent",
  [
   "r_A(t)=-\\lim_{\\Delta t\\to0}\\frac{[A](t+\\Delta t)-[A](t)}{\\Delta t}"
  ],
  "On a curved concentration–time graph, draw tangent at desired time and use two points on tangent, not distant points on curve."
 ],
 [
  "Chemical kinetics",
  "Average rate of appearance and disappearance",
  [
   "\\frac{-\\Delta[A]}{a\\Delta t}=\\frac{\\Delta[B]}{b\\Delta t}"
  ],
  "For constant-volume closed reaction, each normalized average rate agrees. Raw disappearance and appearance rates differ when coefficients differ."
 ],
 [
  "Chemical kinetics",
  "Initial-rate method with all reactants varying",
  [
   "\\ln(r_2/r_1)=m\\ln(A_2/A_1)+n\\ln(B_2/B_1)"
  ],
  "If no pair holds a concentration fixed, take independent trial ratios as linear equations in m,n. One trial ratio alone cannot determine two exponents."
 ],
 [
  "Chemical kinetics",
  "Fractional and negative order examples",
  [
   "r=k[A]^{1/2}[B]^{-1}",
   "n_{\\rm total}=-\\tfrac12"
  ],
  "Higher B concentration inhibits rate in this empirical regime. Fractional/negative order does not imply fractional molecules; molecularity only describes one elementary step."
 ],
 [
  "Chemical kinetics",
  "Rate coefficient unit conversion",
  [
   "[k]=[C]^{1-n}[t]^{-1}",
   "k_{\\mathrm{mM},\\mathrm{min}}=60\\,1000^{1-n}k_{\\mathrm M,\\mathrm s}"
  ],
  "Convert both rate and concentration units, not just k time unit. Formula assumes rate in same concentration units per chosen time. Example: n=2 changes M⁻¹ s⁻¹ into 0.060 times the numerical value in mM⁻¹ min⁻¹."
 ],
 [
  "Chemical kinetics",
  "General single-power integrated law (extension)",
  [
   "-\\frac{dC}{dt}=kC^n",
   "C_t^{1-n}=C_0^{1-n}+(n-1)kt\\quad(n\\ne1)"
  ],
  "Separate variables then integrate between known bounds. For n=1 the logarithmic law replaces the apparent zero denominator; physical concentration cannot be negative."
 ],
 [
  "Chemical kinetics",
  "Half-life for any single power (extension)",
  [
   "t_{1/2}=\\frac{C_0^{1-n}(2^{n-1}-1)}{(n-1)k}\\quad(n\\ne1)",
   "t_{1/2}\\propto C_0^{1-n}"
  ],
  "Assumes fixed temperature and coefficient, one-variable power law. Zero-order gives C₀/2k, second-order gives 1/(kC₀); n→1 limit ln2/k."
 ],
 [
  "Chemical kinetics",
  "Successive half-life pattern (extension)",
  [
   "\\frac{\\tau_{j+1}}{\\tau_j}=2^{n-1}"
  ],
  "Each half-life starts from half the preceding concentration. Zero-order intervals halve, first-order equal, second-order double; power-law order determines geometric factor, not universal doubling."
 ],
 [
  "Chemical kinetics",
  "Time to a given conversion: all orders (extension)",
  [
   "t_f=\\frac{C_0^{1-n}[(1-f)^{1-n}-1]}{(n-1)k}\\quad(n\\ne1)",
   "t_f=-\\frac{\\ln(1-f)}{k}\\quad(n=1)"
  ],
  "Use decimal conversion f; completion is finite in ideal n<1 regime but asymptotic for n≥1. Real reactions may change regime away from initial conditions."
 ],
 [
  "Chemical kinetics",
  "Linearizing the integrated law",
  [
   "C_t\\text{ vs }t:\\ -k\\ (n=0)",
   "\\ln C_t\\text{ vs }t:\\ -k\\ (n=1)",
   "C_t^{1-n}\\text{ vs }t:\\ (n-1)k\\ (n\\ne1)"
  ],
  "Slope units and sign identify k. For second order 1/C vs t is linear with positive slope. A short nearly straight segment alone is weak evidence of order."
 ],
 [
  "Chemical kinetics",
  "Second-order one-variable law (extension)",
  [
   "C_t=\\frac{C_0}{1+kC_0t}",
   "\\frac1{C_t}-\\frac1{C_0}=kt",
   "t_{1/2}=\\frac1{kC_0}"
  ],
  "Specific case n=2; k is disappearance coefficient. Half-life and fractional completion depend on starting concentration unlike first order."
 ],
 [
  "Chemical kinetics",
  "Second-order A+B unequal starts (extension)",
  [
   "A=a-x,\\quad B=b-x",
   "kt=\\frac1{b-a}\\ln\\frac{a(b-x)}{b(a-x)}\\quad(a\\ne b)"
  ],
  "For irreversible 1:1 A+B with r=kAB and constant volume. If a=b use one-variable second-order law; do not substitute a=b into the fraction."
 ],
 [
  "Chemical kinetics",
  "Zero order with finite depletion",
  [
   "C_t=\\max(C_0-kt,0)",
   "t_{f}=fC_0/k"
  ],
  "Ideal piecewise model stops at depletion. Surface saturation or constant photon supply may yield zero order over limited range; it need not remain zero-order to the final molecule."
 ],
 [
  "Chemical kinetics",
  "Concentration after repeated equal intervals",
  [
   "C_{j+1}=C_je^{-k\\Delta t}",
   "\\frac{C_{j+1}}{C_j}=\\text{constant}"
  ],
  "Equal-time first-order concentrations are geometric. Zero-order equal-time differences are constant up to depletion; second-order equal-time reciprocal differences are constant."
 ],
 [
  "Chemical kinetics",
  "First-order plotted using common logarithm",
  [
   "\\log C_t=\\log C_0-\\frac{k t}{2.302585\\ldots}",
   "k=-2.303\\,m_{\\log C}"
  ],
  "Graph labelled ln means no factor 2.303. Check whether y-axis is log(C₀/C), ln C or log C before using slope."
 ],
 [
  "Chemical kinetics",
  "Remaining percentage after a stated time",
  [
   "100\\,C_t/C_0=100e^{-kt}",
   "\\%\\ \\mathrm{reacted}=100(1-e^{-kt})"
  ],
  "Conversion is one minus remaining fraction. After three half-lives 12.5% remains, 87.5% reacts."
 ],
 [
  "Chemical kinetics",
  "Comparing times for fixed conversion",
  [
   "t_{f,1}/t_{f,2}=k_2/k_1\\quad\\text{(first order)}"
  ],
  "For fixed fractional conversion, first-order times are inversely proportional to k even if initial concentrations differ; not true generally for other orders."
 ],
 [
  "Chemical kinetics",
  "Ester hydrolysis: titre gap",
  [
   "k=\\frac{2.303}{t}\\log\\frac{V_\\infty-V_0}{V_\\infty-V_t}"
  ],
  "Equal aliquots titrated with same titrant; initial V₀ may include acid catalyst. Product acid increases titre; final minus current titre corresponds to unreacted ester. Equal dilution and quench conventions needed."
 ],
 [
  "Chemical kinetics",
  "Reactant titre that decreases",
  [
   "k=\\frac1t\\ln\\frac{V_0-V_\\infty}{V_t-V_\\infty}"
  ],
  "Extension / enrichment. Some monitored reactions consume titratable reactant. Subtract final blank/background instead of assuming final titre zero unless no residual titratable species."
 ],
 [
  "Chemical kinetics",
  "First-order absorbance monitoring",
  [
   "\\mathcal A_t=\\epsilon\\ell C_t",
   "k=\\frac1t\\ln\\frac{\\mathcal A_0-\\mathcal A_\\infty}{\\mathcal A_t-\\mathcal A_\\infty}"
  ],
  "Extension / enrichment. At one wavelength, Beer–Lambert additivity means absorbance linear in extent at constant path length and volume. Use gap with proper signs even when absorbance rises."
 ],
 [
  "Chemical kinetics",
  "Optical rotation monitoring",
  [
   "k=\\frac1t\\ln\\frac{\\alpha_0-\\alpha_\\infty}{\\alpha_t-\\alpha_\\infty}"
  ],
  "Extension / enrichment. Sucrose inversion in excess water can be pseudo-first-order. Total optical rotation is linear in concentrations at fixed path and conditions; final angle may be negative, so subtract it, don't use raw angle logarithm."
 ],
 [
  "Chemical kinetics",
  "First-order total-pressure gap",
  [
   "P_\\infty-P_t=(\\nu-1)P_{A,t}",
   "k=\\frac1t\\ln\\frac{P_\\infty-P_0}{P_\\infty-P_t}"
  ],
  "Rigid ideal vessel, constant T, complete irreversible A→ν gaseous products. Applies to expansion or contraction because ratio of signed gaps is positive; no pressure variation when ν=1."
 ],
 [
  "Chemical kinetics",
  "Pressure formula: 2A→B+C or 2A→B",
  [
   "P_{A,t}=P_{A,0}-\\frac{a}{\\Delta\\nu_g}(P_t-P_0)",
   "\\Delta\\nu_g=\\sum\\nu_{\\rm product,g}-\\sum\\nu_{\\rm reactant,g}"
  ],
  "For aA(g) disappearing in one reaction in rigid vessel, stoichiometric pressure changes proportional to extent. If 2A→B, Deltaν=−1, P_A=P_A0+2(P_t−P₀); 2A→B+C has Deltaν=0, total pressure useless."
 ],
 [
  "Chemical kinetics",
  "Inert gas and initial product pressure",
  [
   "P_t=P_0+\\Delta\\nu_g\\frac{RT}{V}\\xi_t",
   "P_{A,t}=P_{A,0}-a\\frac{RT}{V}\\xi_t"
  ],
  "Initial total pressure includes inert and products, so cannot equate P₀ with P_A0 except pure A. Inert pressure cancels in difference at fixed T,V; partial pressure depends on actual moles."
 ],
 [
  "Chemical kinetics",
  "Gas collection via volume at constant pressure",
  [
   "V_t=V_0+\\Delta\\nu_g\\frac{RT}{p}\\xi_t",
   "\\frac{n_{A,t}}{n_{A,0}}=\\frac{V_\\infty-V_t}{V_\\infty-V_0}"
  ],
  "Extension / enrichment. For complete one-step reaction in an ideal closed movable piston at fixed T,p, volume gap tracks amount, not necessarily concentration. A genuine first-order disappearance law makes n_A decay exponentially even at changing volume."
 ],
 [
  "Chemical kinetics",
  "Pseudo-order criterion and k observation",
  [
   "r=k[A]^m[B]^n\\simeq k_{\\rm obs}[A]^m",
   "k_{\\rm obs}=k[B]_0^n",
   "[B]_0\\gg \\frac{b}{a}[A]_0"
  ],
  "B concentration should barely change over extent range; a,b are consumption coefficients. Apparent order in A is m, not always one. Across trials changing excess B alters k_obs."
 ],
 [
  "Chemical kinetics",
  "Reversible first-order reaction (extension)",
  [
   "A\\underset{k_r}{\\overset{k_f}{\\rightleftarrows}}B",
   "[A]_t-[A]_{eq}=([A]_0-[A]_{eq})e^{-(k_f+k_r)t}",
   "K_c=k_f/k_r"
  ],
  "Closed, constant-volume reversible elementary pair; equilibrium approached exponentially. Relaxation half-life is ln2/(k_f+k_r), not time for A to reach half its initial concentration."
 ],
 [
  "Chemical kinetics",
  "Series reactions: appearance of intermediate (extension)",
  [
   "A\\xrightarrow{k_1}B\\xrightarrow{k_2}C",
   "[A]=A_0e^{-k_1t}",
   "[B]=\\frac{k_1A_0}{k_2-k_1}(e^{-k_1t}-e^{-k_2t})",
   "[C]=A_0-[A]-[B]"
  ],
  "Irreversible first-order steps, only A initially, conserved 1:1 species count. B builds up and then decays; [B]/[C] is not constant."
 ],
 [
  "Chemical kinetics",
  "Intermediate maximum (extension)",
  [
   "k_1[A]=k_2[B]\\quad\\text{at }B_{\\max}",
   "t_{\\max}=\\frac{\\ln(k_2/k_1)}{k_2-k_1}"
  ],
  "Peak occurs where formation equals destruction. For k₁=k₂=k, limit t_max=1/k and B_max=A₀/e."
 ],
 [
  "Chemical kinetics",
  "Identical consecutive constants (extension)",
  [
   "[B]_t=A_0 k t e^{-kt}",
   "[C]_t=A_0[1-(1+kt)e^{-kt}]"
  ],
  "When k₁=k₂, use limiting expression rather than divide by zero. Initially only A; no additional channels."
 ],
 [
  "Chemical kinetics",
  "Parallel product selectivity (extension)",
  [
   "v_B/v_C=k_B/k_C",
   "f_B=k_B/(k_B+k_C)"
  ],
  "Same reactant and same concentration powers in competing irreversible channels gives constant instantaneous selectivity. For differing orders, product ratio may change over time."
 ],
 [
  "Chemical kinetics",
  "Temperature coefficient Q10",
  [
   "Q_{10}=k(T+10)/k(T)",
   "Q_{10}=\\exp\\left[\\frac{E_a}{R}\\left(\\frac1T-\\frac1{T+10}\\right)\\right]"
  ],
  "The Arrhenius ratio assumes A and Ea remain constant over this temperature interval. The rule that rate doubles every 10 °C is approximate, not universal. Use absolute Kelvin temperatures; the difference 10 °C equals 10 K."
 ],
 [
  "Chemical kinetics",
  "Activation energy in base-10 Arrhenius form",
  [
   "\\log k=\\log A-\\frac{E_a}{2.303RT}",
   "E_a=-2.303R\\,m_{\\log k\\text{ vs }1/T}"
  ],
  "If horizontal axis is 1000/T, multiply slope by 1000: Ea=−2.303R×1000×slope. Check ln vs log and axis scale."
 ],
 [
  "Chemical kinetics",
  "Activation energy from one fraction",
  [
   "f\\sim e^{-E_a/(RT)}",
   "E_a\\sim -RT\\ln f"
  ],
  "The simplified collision model uses an exponential energetic factor, not an exact integrated Maxwell–Boltzmann tail for every quantity. Orientation and collision frequency additionally determine reaction rate."
 ],
 [
  "Chemical kinetics",
  "Collision model and rate units",
  [
   "k=PZ'_{AB}e^{-E_a/(RT)}",
   "r=k[A][B]"
  ],
  "For elementary bimolecular gas model Z′ defined per concentration product and includes collision cross-section/relative speed. If Z_AB already collisions per volume per time, don't multiply [A][B] again."
 ],
 [
  "Chemical kinetics",
  "Catalyst comparison at fixed temperature",
  [
   "\\frac{k_{cat}}{k_{uncat}}=\\frac{A_{cat}}{A_{uncat}}\\exp\\left(\\frac{E_{a,uncat}-E_{a,cat}}{RT}\\right)"
  ],
  "When frequency factors assumed equal, difference in activation energies directly controls multiplier. Real catalyst can alter mechanism, effective order or A as well."
 ],
 [
  "Chemical kinetics",
  "Temperature-dependent rate with stages",
  [
   "\\ln(C_0/C_t)=\\sum_j k_j\\Delta t_j",
   "\\ln(C_0/C_t)=\\int_0^t k(T(\\tau))\\,d\\tau"
  ],
  "Extension / enrichment. For first-order disappearance under varying temperature, accumulated k×time matters. Use each stage's Arrhenius k; average temperatures do not generally give average k. Assume no abrupt dilution or changes of kinetic order."
 ],
 [
  "Chemical kinetics",
  "Elementary reaction and molecularity test",
  [
   "A+B\\to P\\quad\\Rightarrow r=k[A][B]\\ \\text{for an elementary step}"
  ],
  "Stoichiometric exponents are justified only by elementary mass-action mechanism. Molecularity positive integer; experimentally observed overall order may differ."
 ],
 [
  "Chemical kinetics",
  "Pre-equilibrium elimination (extension)",
  [
   "A+B\\rightleftarrows I,\\quad I\\xrightarrow{k_2}P",
   "[I]\\simeq K[A][B]",
   "r=k_2K[A][B]"
  ],
  "Fast equilibrium first and slow product formation; express unobservable intermediate in stable species. If slow step not sufficiently slower, pre-equilibrium approximation fails."
 ],
 [
  "Chemical kinetics",
  "Steady-state intermediate (extension)",
  [
   "A+B\\underset{k_{-1}}{\\overset{k_1}{\\rightleftarrows}}I\\xrightarrow{k_2}P",
   "[I]\\simeq\\frac{k_1[A][B]}{k_{-1}+k_2}",
   "r\\simeq\\frac{k_1k_2[A][B]}{k_{-1}+k_2}"
  ],
  "After short transient, approximate production and consumption of reactive intermediate equal. This is not chemical equilibrium; reverse and product terms both included."
 ],
 [
  "Chemical kinetics",
  "Rate law from saturated catalyst (extension)",
  [
   "r=\\frac{k KC}{1+KC}",
   "KC\\ll1:\\ r\\simeq kKC",
   "KC\\gg1:\\ r\\simeq k"
  ],
  "Ideal simple saturation model. First order at low C and zero order at high C; same reaction may display different apparent order across concentration range."
 ],
 [
  "Chemical kinetics",
  "Activation diagram invariants",
  [
   "E_{a,f}=E^\\ddagger-E_R",
   "E_{a,r}=E^\\ddagger-E_P",
   "\\Delta E=E_P-E_R=E_{a,f}-E_{a,r}"
  ],
  "One elementary potential-energy barrier. Lowering the transition-state height without changing endpoints reduces barriers in both directions; thermodynamic equilibrium unchanged by catalyst."
 ],
 [
  "Chemical kinetics",
  "Radiochemical analogy (extension)",
  [
   "N=N_0e^{-\\lambda t}",
   "A_{\\rm activity}=\\lambda N",
   "t_{1/2}=\\ln2/\\lambda"
  ],
  "Radioactive decay is first-order mathematical analogy; activity means decays/s here, not thermodynamic activity or absorbance. Independent decay chains need separate equations."
 ],
 [
  "Practical chemistry & salt analysis",
  "Aliquot dilution and back scaling",
  [
   "n_{\\rm flask}=n_{\\rm aliquot}\\frac{V_{\\rm flask}}{V_{\\rm aliquot}}",
   "C_1V_1=C_2V_2"
  ],
  "A volumetric flask dilution changes concentration, not total analyte. Pipette removes representative fraction; multiply result by volume ratio only once."
 ],
 [
  "Practical chemistry & salt analysis",
  "Titration equivalence by balanced coefficients",
  [
   "\\frac{C_A V_A}{a}=\\frac{C_T V_T}{b}"
  ],
  "If aA+bT→products, equality holds at stoichiometric equivalence. Volumes in common units; n=C×V with V litres when actual mole amount needed."
 ],
 [
  "Practical chemistry & salt analysis",
  "Blank-corrected endpoint",
  [
   "V_{\\rm corrected}=V_{\\rm sample}-V_{\\rm blank}"
  ],
  "If blank consumes titrant by same additive amount under identical procedure, subtract blank volume before analyte stoichiometry. Don't blindly subtract for signals that decrease."
 ],
 [
  "Practical chemistry & salt analysis",
  "Back titration accounting",
  [
   "n_{\\rm reacted}=n_{\\rm added}-n_{\\rm excess,measured}"
  ],
  "Extension / enrichment. Use reactive equivalents when excess reagent and back titrant have different stoichiometries. Determine excess from balanced back reaction, not raw volumes."
 ],
 [
  "Practical chemistry & salt analysis",
  "Primary standard and standardization",
  [
   "C_{\\rm titrant}=\\frac{(m/M)\\,(b/a)}{V_{\\rm titre}}"
  ],
  "Pure stable primary standard with known formula and high purity fixes concentration. For a standard A, aA+bT, use molar mass including water of crystallization."
 ],
 [
  "Practical chemistry & salt analysis",
  "Mass fraction and purity from titre",
  [
   "\\%\\,\\mathrm{purity}=100\\frac{m_{\\rm active}}{m_{\\rm sample}}",
   "m_{\\rm active}=M\\frac{a}{b}C_TV_T"
  ],
  "If diluted or aliquoted, scale to original total. Active mass may be in hydrate formula units; do not use metal atomic mass when asked for salt purity."
 ],
 [
  "Practical chemistry & salt analysis",
  "Mohr salt: hydrated molar mass and redox",
  [
   "\\ce{Fe^2+ -> Fe^3+ + e-}",
   "M\\!\\left(\\ce{(NH4)2Fe(SO4)2.6H2O}\\right)\\simeq392\\ \\mathrm{g\\,mol^{-1}}"
  ],
  "One Fe²⁺ per formula unit, n-factor one. Acidified permanganate consumes five formula units per permanganate ion. Moisture/hydration changes weighed composition."
 ],
 [
  "Practical chemistry & salt analysis",
  "Oxalate hydrate versus anhydrous formula",
  [
   "\\ce{C2O4^2- -> 2CO2 + 2e-}",
   "M(\\ce{H2C2O4.2H2O})\\simeq126\\ \\mathrm{g\\,mol^{-1}}",
   "M_{eq}=63\\ \\mathrm{g\\,eq^{-1}}"
  ],
  "Oxalic acid dihydrate has two waters of crystallization; redox f=2. Anhydrous H₂C₂O₄ has molar mass 90, equivalent mass 45."
 ],
 [
  "Practical chemistry & salt analysis",
  "Permanganate self-indicator exception",
  [],
  "Acidic KMnO₄ drops lose purple colour as Mn²⁺ forms; first faint persistent pink marks slight excess. HCl can be oxidized to chlorine, HNO₃ is oxidizing; dilute H₂SO₄ generally suitable analytically."
 ],
 [
  "Practical chemistry & salt analysis",
  "Oxalate autocatalysis and temperature",
  [],
  "Permanganate–oxalate often has induction period then speeds up as Mn²⁺ builds. Warming helps initiation; endpoint recognition depends on reaction completion, not only instant disappearance."
 ],
 [
  "Practical chemistry & salt analysis",
  "Iodimetry versus iodometry",
  [
   "\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}",
   "\\ce{2Cu^2+ + 4I- -> 2CuI + I2}"
  ],
  "Extension / enrichment. Iodimetry titrates reducing analyte directly with iodine; iodometry liberates iodine from oxidizer plus excess iodide, then titrates liberated iodine with thiosulfate. Starch endpoint direction differs."
 ],
 [
  "Practical chemistry & salt analysis",
  "Copper iodometric stoichiometry",
  [
   "n_{\\ce{Cu^2+}}=2n_{\\ce{I2}}=n_{\\ce{S2O3^2-}}"
  ],
  "Extension / enrichment. Two Cu(II) ions produce one I₂ when CuI precipitates and one I₂ consumes two thiosulfates. Net mole ratio Cu²⁺:thiosulfate is 1:1 under valid iodometric conditions."
 ],
 [
  "Practical chemistry & salt analysis",
  "Carbonate two-indicator mixture (extension)",
  [
   "n_{\\ce{CO3^2-}}=C_a( V_M-V_P)",
   "n_{\\ce{OH-}}=C_a(2V_P-V_M)"
  ],
  "OH⁻+CO₃²⁻ only, same aliquot, strong monoprotic acid: VP total to phenolphthalein, VM total to methyl orange endpoint. VP includes OH⁻ and one proton per carbonate; VM includes two per carbonate. Requires VP≤VM≤2VP."
 ],
 [
  "Practical chemistry & salt analysis",
  "Carbonate–bicarbonate mixture (extension)",
  [
   "n_{\\ce{CO3^2-}}=C_aV_P",
   "n_{\\ce{HCO3^-}}=C_a(V_M-2V_P)"
  ],
  "For CO₃²⁻+HCO₃⁻ only; same definitions, VM≥2VP. OH⁻ and HCO₃⁻ do not substantially coexist in ordinary alkaline sample because interconversion."
 ],
 [
  "Practical chemistry & salt analysis",
  "Acid–base titration: endpoint versus equivalence",
  [
   "\\Delta V=V_{\\rm endpoint}-V_{\\rm eq}"
  ],
  "Indicator has finite transition range; endpoint detected visually can differ from true stoichiometric equivalence. Select range inside steep pH jump, not simply pH 7."
 ],
 [
  "Practical chemistry & salt analysis",
  "Conductometric acid–base titration",
  [
   "G=\\kappa/K_{\\rm cell}",
   "G_{\\rm corr}=G_{\\rm obs}\\frac{V_0+V_t}{V_0}"
  ],
  "Extension / enrichment. Strong acid–strong base: H⁺ replaced by slower Na⁺ so conductance drops then rises after excess OH⁻. Approximate dilution correction proportional to total volume; endpoint from intersection of extrapolated segments."
 ],
 [
  "Practical chemistry & salt analysis",
  "Weak-acid conductometric titration",
  [],
  "Extension / enrichment. Weak acid initially low G. Adding strong base forms ions in salt, generally raising G after possible initial slight decrease; excess OH⁻ raises G more steeply. Use approximate dilution correction for straight fits."
 ],
 [
  "Practical chemistry & salt analysis",
  "Burette and pipette reading uncertainty",
  [
   "V_{\\rm delivered}=R_f-R_i",
   "\\delta V_{\\rm worst}\\le\\delta R_f+\\delta R_i"
  ],
  "Read meniscus at eye level; colorless aqueous solutions use lower meniscus, dark permanganate typically upper. Two endpoint reading errors both contribute; repeated concordant readings reduce random scatter."
 ],
 [
  "Solutions & colligative properties",
  "Mass basis first: concentration triangle",
  [
   "n_2=w_2/M_2",
   "w_1=w_{\\rm soln}-w_2",
   "V_{\\rm soln}=w_{\\rm soln}/\\rho"
  ],
  "For mass-based data take 100 g solution or 1000 g solvent; for molarity take 1 L solution. Never mix these bases. Then build n, solvent mass, total mass and volume before converting."
 ],
 [
  "Solutions & colligative properties",
  "Mole fraction to mass percentage",
  [
   "w_2/w_{\\rm soln}=\\frac{x_2M_2}{(1-x_2)M_1+x_2M_2}",
   "\\frac{x_2}{x_1}=\\frac{w_2/M_2}{w_1/M_1}"
  ],
  "Mole fraction weights molecule count, not mass. For a binary solution use the mean molar mass x1M1+x2M2."
 ],
 [
  "Solutions & colligative properties",
  "Solvent mass in a molar solution",
  [
   "w_{1,\\rm g}=1000\\rho V_L-CV_LM_2",
   "m=\\frac{1000C}{1000\\rho-CM_2}"
  ],
  "With C in mol/L, ρ in g/mL and M2 in g/mol, in 1 L total mass is 1000ρ g and solute mass is CM2 g. Their difference is the solvent mass. Require 1000ρ > CM2 for positive solvent mass."
 ],
 [
  "Solutions & colligative properties",
  "Mixing two molal solutions",
  [
   "m_f=\\frac{m_1w_{s1}+m_2w_{s2}}{w_{s1}+w_{s2}}"
  ],
  "For the same nonreacting solute and solvent, w_s means solvent mass, not solution mass; use both masses in the same units (e.g. both kg). Molalities can be averaged only with solvent-mass weights; assume no evaporation."
 ],
 [
  "Solutions & colligative properties",
  "Concentrated stock from a mass fraction",
  [
   "C_{\\rm stock}=\\frac{1000\\rho f}{M_2}",
   "V_{\\rm stock}=\\frac{C_{\\rm target}V_{\\rm target}}{C_{\\rm stock}}"
  ],
  "f is a fraction, not percentage. Use final diluted volume, not volume of water added. In chemistry exercises, non-additive volumes are handled by making up to the specified final volume."
 ],
 [
  "Solutions & colligative properties",
  "Binary gas mixture dissolution",
  [
   "x_A=p_A/K_{H,A}=y_AP/K_{H,A}",
   "\\frac{x_A}{x_B}=\\frac{y_AK_{H,B}}{y_BK_{H,A}}"
  ],
  "Dilute independent gases, pressure-based Henry constants. Their dissolved ratio is not the gas-phase ratio unless Henry constants match. Reactive gases or saturated/high-pressure solutions can depart."
 ],
 [
  "Solutions & colligative properties",
  "Henry constant convention and units",
  [
   "p=K_Hx\\quad [K_H]=\\text{pressure}",
   "c=k_{cp}p\\quad[k_{cp}]=\\mathrm{mol\\,L^{-1}\\,pressure^{-1}}"
  ],
  "A larger K_H means less soluble only for the p/x convention. A larger k_cp means more soluble in the c/p convention. Always read units before comparing. In dilute fixed solvent, x≈c/c_solvent."
 ],
 [
  "Solutions & colligative properties",
  "Solubility curves and supersaturation",
  [
   "S(T)=\\left.\\frac{100w_2}{w_1}\\right|_{\\rm sat}\\quad(\\mathrm{g\\ solute/100\\ g\\ solvent})",
   "w_{\\rm cryst}=w_{\\rm dissolved,initial}-\\frac{S(T_f)}{100}w_{1,f}"
  ],
  "Crystallization balance assumes equilibrium reached, no solvent trapped and anhydrous crystals. Solubility may increase or decrease with T; supersaturation is metastable."
 ],
 [
  "Solutions & colligative properties",
  "Volatility ratio and vapour enrichment",
  [
   "\\frac{y_A/y_B}{x_A/x_B}=\\frac{p_A^\\circ}{p_B^\\circ}=\\alpha_{AB}",
   "y_A=\\frac{\\alpha_{AB}x_A}{1+(\\alpha_{AB}-1)x_A}"
  ],
  "Ideal binary liquid and ideal vapour at fixed temperature. If α>1 then y_A>x_A for 0<x_A<1; at endpoints or α=1, they are equal."
 ],
 [
  "Solutions & colligative properties",
  "Bubble pressure and dew pressure",
  [
   "P_{\\rm bubble}=x_Ap_A^\\circ+(1-x_A)p_B^\\circ",
   "P_{\\rm dew}=\\left(\\frac{y_A}{p_A^\\circ}+\\frac{1-y_A}{p_B^\\circ}\\right)^{-1}"
  ],
  "At fixed T, lowering pressure from a liquid reaches the bubble boundary; raising pressure from vapour reaches the dew boundary. Between them the two phases can coexist. x (liquid) and y (vapour) have different meanings."
 ],
 [
  "Solutions & colligative properties",
  "Extension · Phase amounts from the lever rule",
  [
   "z_A=(1-\\beta)x_A+\\beta y_A",
   "\\beta=\\frac{z_A-x_A}{y_A-x_A}"
  ],
  "Binary vapour–liquid equilibrium with overall mole fraction z_A and vapour mole fraction of total β. Draw a tie line between coexisting x_A,y_A; shorter opposite arm corresponds to smaller amount. Needs y_A≠x_A."
 ],
 [
  "Solutions & colligative properties",
  "Repeat-condense fractional distillation intuition",
  [
   "x^{(k+1)}_A=y_A(x^{(k)}_A)"
  ],
  "In ideal fixed relative volatility and total condensation, each theoretical enrichment stage increases fraction of more volatile A. Real fractionation has reflux, temperature variation, losses and finite stages; azeotropic limit cannot be passed by ordinary distillation."
 ],
 [
  "Solutions & colligative properties",
  "Ideal mixing entropy and Gibbs energy",
  [
   "\\Delta S_{\\rm mix}=-R\\sum_i n_i\\ln x_i",
   "\\Delta G_{\\rm mix}=RT\\sum_i n_i\\ln x_i<0"
  ],
  "For ideal distinct components at fixed T,P, ΔH_mix=0. Each ln x_i≤0; mixing positive amounts is spontaneous with positive entropy. Same substance is not a distinct mixing component."
 ],
 [
  "Solutions & colligative properties",
  "Extension · Nonideal activities and activity coefficients",
  [
   "a_i=\\gamma_ix_i",
   "p_i=\\gamma_ix_ip_i^\\circ"
  ],
  "Modified Raoult law for ideal vapour and appropriate liquid standard state. γ>1 raises that component's partial pressure above ideal; γ<1 lowers it. Do not assume exact enthalpy or volume sign from deviation alone."
 ],
 [
  "Solutions & colligative properties",
  "Minimum-boiling azeotrope",
  [
   "x_A=y_A\\quad(0<x_A<1)",
   "\\gamma_Ap_A^\\circ=\\gamma_Bp_B^\\circ=P"
  ],
  "Strong positive deviation can create a pressure maximum at fixed T; corresponding azeotrope is minimum-boiling at fixed P. At this composition vapour and liquid coincide. Ethanol–water is a familiar example."
 ],
 [
  "Solutions & colligative properties",
  "Maximum-boiling azeotrope",
  [
   "x_A=y_A\\quad(0<x_A<1)"
  ],
  "Strong negative deviation can create a pressure minimum at fixed T, giving a maximum-boiling azeotrope at fixed P (e.g. nitric acid–water). Not every nonideal mixture forms an azeotrope."
 ],
 [
  "Solutions & colligative properties",
  "Solvent vapour pressure with several nonvolatile solutes",
  [
   "x_1=\\frac{n_1}{n_1+\\sum_j n_j}",
   "\\frac{\\Delta p}{p^\\circ}=\\frac{\\sum_j n_j}{n_1+\\sum_j n_j}"
  ],
  "Ideal mixture where n_j are actual independently dissolved solute-species moles. In dilute electrolyte problems effective counts i_jn_j approximate the activity effect. Nonideal concentrated electrolytes require activities."
 ],
 [
  "Solutions & colligative properties",
  "Colligative particle budget after reaction",
  [
   "n_{\\rm effective}\\simeq\\sum_j i_j n_{j,\\rm final}",
   "m_{\\rm eff}=\\frac{n_{\\rm effective}}{w_{s,\\rm kg}}"
  ],
  "Do reaction stoichiometry or precipitation first, then count all dissolved products and leftover solutes. Exclude an insoluble precipitate from osmotic and freezing-point particle count; update solvent mass if consumed."
 ],
 [
  "Solutions & colligative properties",
  "Colligative factor consistency checks",
  [
   "i_{\\rm assoc}\\in[1/r,1]",
   "i_{\\rm diss}\\in[1,\\nu]"
  ],
  "Bounds apply to one specified association into r-mers or one ideal independent dissociation into ν particles. Outside these bounds the model, composition, measurement or ideality assumption is wrong."
 ],
 [
  "Solutions & colligative properties",
  "Stepwise association with direct particle sum",
  [
   "i=\\frac{n_1+n_2+n_3+\\cdots}{n_1+2n_2+3n_3+\\cdots}"
  ],
  "Here n_r is moles of r-mer, denominator conserved original monomer units. General expression works with multiple association states. Example 4 mol singles + 2 mol dimers + 1 mol trimer gives i=7/11."
 ],
 [
  "Solutions & colligative properties",
  "Dissociation degree from freezing-shift ratio",
  [
   "\\alpha=\\frac{\\Delta T_{\\rm obs}/(Km)-1}{\\nu-1}",
   "\\alpha_{\\rm assoc}=\\frac{1-\\Delta T_{\\rm obs}/(Km)}{1-1/r}"
  ],
  "For one solute compare observed shift with normal undissociated shift at identical solvent, molality and dilute conditions. If T_f given, first subtract from pure T_f, not vice versa."
 ],
 [
  "Solutions & colligative properties",
  "Reconstruction of ebullioscopic constant",
  [
   "\\frac{\\Delta H_{\\rm vap}}{R}\\frac{\\Delta T_b}{T_b^{\\circ 2}}\\simeq-\\ln x_1\\simeq x_2",
   "x_2\\simeq mM_1/1000"
  ],
  "For a dilute nonvolatile solute, fixed external pressure and approximately constant vaporization enthalpy, the pure solvent pressure must increase to compensate x1<1. Rebuild Kb by substitution."
 ],
 [
  "Solutions & colligative properties",
  "Reconstruction of cryoscopic constant",
  [
   "\\ln x_1=-\\frac{\\Delta H_{\\rm fus}}R\\left(\\frac1{T_f}-\\frac1{T_f^\\circ}\\right)",
   "\\Delta T_f\\simeq\\frac{RT_f^{\\circ 2}M_1}{1000\\Delta H_{\\rm fus}}m"
  ],
  "Ideal liquid and pure solid solvent, constant fusion enthalpy. The first relation is beyond linear dilution; expand reciprocal T and ln x1 to recover Kf. If solute enters solid phase the simple relation changes."
 ],
 [
  "Solutions & colligative properties",
  "Latent heat given per gram versus per mole",
  [
   "K_f=\\frac{RT_f^{\\circ 2}}{1000 L_{f,\\rm J/g}}",
   "K_b=\\frac{RT_b^{\\circ 2}}{1000 L_{v,\\rm J/g}}"
  ],
  "When L is J/g, ΔH_molar=L M_solvent so M cancels. If L is J/kg use no factor 1000. Use R in J/mol/K, Kb and Kf in K kg/mol."
 ],
 [
  "Solutions & colligative properties",
  "Freezing concentrates the residual liquid",
  [
   "m_f=\\frac{n_2}{w_{1,0}-w_{\\rm ice}}",
   "\\Delta T_{f,f}=iK_fm_f"
  ],
  "Pure solvent freezes out and solute stays in liquid, so remaining molality and freezing depression increase. w masses in kg; ideal dilute branch only, not eutectic/solute precipitation."
 ],
 [
  "Solutions & colligative properties",
  "Common osmotic-pressure unit systems",
  [
   "\\Pi= iCRT",
   "R=0.082057\\ \\mathrm{L\\,atm\\,mol^{-1}K^{-1}}",
   "R=8.314\\ \\mathrm{Pa\\,m^3\\,mol^{-1}K^{-1}}"
  ],
  "Use C in mol/L with R_L atm, or mol/m³ with SI R. Use absolute temperature; 1 atm=101325 Pa. For osmotic height check solution density difference if necessary."
 ],
 [
  "Solutions & colligative properties",
  "Extension · Osmotic pressure from solvent activity",
  [
   "\\Pi\\simeq-\\frac{RT}{\\bar V_1}\\ln a_1",
   "-\\ln a_1\\simeq\\frac{n_2}{n_1}"
  ],
  "Incompressible solvent approximation at fixed T, pure solvent separated by a solvent-only membrane. The dilute ideal expansion plus n1 V̄1≈V yields Π≈n2RT/V. Exact relation is not universal ideal-gas expression at high concentrations."
 ],
 [
  "Solutions & colligative properties",
  "Osmotic rise and reverse flow",
  [
   "\\Delta P_{\\rm hydro}=\\rho gh",
   "\\text{net solvent flow stops if }\\Delta P=\\Delta\\Pi"
  ],
  "A solvent-only membrane allows solvent to move toward lower chemical potential. At equal pressures, dilute solvent side flows toward higher osmolarity; a large opposing pressure reverses flow. ρgh is the simple open-arm case."
 ],
 [
  "Solutions & colligative properties",
  "Extension · Tonicity compared with osmolarity",
  [
   "c_{\\rm osm}\\simeq\\sum_j i_j C_j"
  ],
  "Isosmotic means equal Π for ideal membranes; isotonic for cells depends on membrane-impermeant solutes and timescale. An isotonic condition should not be inferred solely from total particle count when solute can cross."
 ],
 [
  "Solutions & colligative properties",
  "Osmotic pressure after solvent transfer",
  [
   "\\frac{n_A}{V_A+\\Delta V}=\\frac{n_B}{V_B-\\Delta V}",
   "V_{A,f}=\\frac{n_A}{n_A+n_B}(V_A+V_B)"
  ],
  "If compartments have equal mechanical pressures, same T and nonpenetrating dilute independent solutes, equilibrium effective molarity equalizes. Replace n by effective moles; fixed total volume and no membrane-solute flux assumed."
 ],
 [
  "Solutions & colligative properties",
  "Extension · Osmotic molar mass of a polymer mixture",
  [
   "\\Pi V=RT\\sum_j n_j",
   "M_n=\\frac{\\sum_j n_jM_j}{\\sum_j n_j}"
  ],
  "Membrane retains all polymers; ideal dilute nonassociated mixture. Osmometry measures number-average molar mass, not mass-weighted average. A small mass of low-M species can strongly affect particle count."
 ],
 [
  "Solutions & colligative properties",
  "Extension · Osmotic pressure virial intercept",
  [
   "\\frac{\\Pi}{c_mRT}=\\frac1{M_n}+A_2c_m+\\cdots"
  ],
  "For mass concentration c_m and polymer solution, extrapolate to c_m→0 for number-average molar mass. This is an extension for nonideal polymer data, not a required core numerical formula."
 ],
 [
  "Solutions & colligative properties",
  "Volatile solute is not vapour-pressure lowering shortcut",
  [
   "P=p_A^\\circ+x_B(p_B^\\circ-p_A^\\circ)"
  ],
  "Total vapour pressure may rise or fall depending on pure component pressures. Only solvent partial pressure always falls ideally on adding another component at fixed T. Boiling point can fall for a more volatile solute."
 ],
 [
  "Solutions & colligative properties",
  "Dissolved gas amount from a fixed liquid volume",
  [
   "n_g\\simeq n_{\\rm solvent}\\frac{p}{K_H}",
   "n_g\\simeq\\frac{\\rho V}{M_s}\\frac{p}{K_H}"
  ],
  "Very dilute gas so total liquid moles≈solvent moles; use ρV in units consistent with molar mass. If mole fraction is not small, exact n_g=n_solvent x/(1−x) for a binary solution."
 ],
 [
  "Physical & chemical equilibrium",
  "Reaction extent: one variable for all species",
  [
   "n_i=n_{i,0}+\\nu_i\\xi",
   "\\xi_{\\max}=\\min_{\\nu_i<0}\\frac{n_{i,0}}{-\\nu_i}",
   "\\xi_{\\min}=\\max_{\\nu_i>0}\\frac{-n_{i,0}}{\\nu_i}"
  ],
  "Write signed stoichiometric coefficients ν (products +). Physically acceptable root must keep all mole numbers nonnegative. This gives an immediate admissible interval for ICE equations."
 ],
 [
  "Physical & chemical equilibrium",
  "Reaction quotient just after volume change",
  [
   "Q_p'=Q_p\\left(\\frac{V_{\\rm old}}{V_{\\rm new}}\\right)^{\\Delta n_g}"
  ],
  "At fixed T and ideal gas, instantly all partial pressures scale inversely with V before the reaction shifts. Compare new Q to the unchanged K. Δn_g=0 gives no shift."
 ],
 [
  "Physical & chemical equilibrium",
  "Inert gas addition under constant pressure",
  [
   "p_i'=\\frac{n_{\\rm tot}}{n_{\\rm tot}+n_{\\rm inert}}p_i",
   "Q_p'=Q_p\\left(\\frac{n_{\\rm tot}}{n_{\\rm tot}+n_{\\rm inert}}\\right)^{\\Delta n_g}"
  ],
  "At fixed T,P container expands; all reactive partial pressures fall. If Δn_g>0, Q decreases and forward favoured; if Δn_g<0 reverse favoured. At fixed volume no such pressure scaling occurs."
 ],
 [
  "Physical & chemical equilibrium",
  "Total-pressure measurement as a reaction extent",
  [
   "P_t=P_0+\\frac{RT}{V}\\Delta n_g\\xi",
   "\\xi=\\frac{V(P_t-P_0)}{RT\\Delta n_g}"
  ],
  "Fixed T,V ideal gas. Δn_g is per mole reaction; initial P0 includes any inert gas. No extent information from total pressure when Δn_g=0."
 ],
 [
  "Physical & chemical equilibrium",
  "Pressure ICE table using an initial gas-only pressure",
  [
   "p_i=p_{i,0}+\\nu_i x",
   "x=\\xi RT/V"
  ],
  "Works at fixed T,V ideal gas. Distinguish p0 (would-be pure initial pressure before reaction) from P_eq (total after reaction). At fixed P use mole fractions instead."
 ],
 [
  "Physical & chemical equilibrium",
  "Mean molar mass and gas-density conversion",
  [
   "\\bar M=\\frac{\\sum_i n_i M_i}{\\sum_i n_i}",
   "\\rho=\\frac{P\\bar M}{RT}",
   "\\alpha=\\frac{M_0/\\bar M-1}{\\nu-1}"
  ],
  "For pure starting gas dissociating to ν gas moles per mole, measured density at known P,T gives molar mass. Vapour density relative to H2 gives ≈M/2, compared at same T,P."
 ],
 [
  "Physical & chemical equilibrium",
  "General dissociation A ⇌ νB",
  [
   "K_p=\\frac{(\\nu\\alpha)^\\nu P^{\\nu-1}}{(1-\\alpha)[1+(\\nu-1)\\alpha]^{\\nu-1}}"
  ],
  "Ideal gas initially pure A, conventional pressure expression. Derived from n_A=1−α, n_B=να, total=1+(ν−1)α. For ν=2 recover 4Pα²/(1−α²)."
 ],
 [
  "Physical & chemical equilibrium",
  "Dissociation to different product gases",
  [
   "K_p=\\frac{\\alpha^{a+b}a^a b^b P^{a+b-1}}{(1-\\alpha)[1+(a+b-1)\\alpha]^{a+b-1}}"
  ],
  "For A⇌aB+bC from pure A, with positive coefficients a,b, ideal gas. Different products are tracked separately; do not blindly use 4α² when one B and one C form."
 ],
 [
  "Physical & chemical equilibrium",
  "Closed-form degree for 2-particle dissociation",
  [
   "\\ce{A <=> B + C}: \\alpha=\\sqrt{\\frac{K_p}{P+K_p}}",
   "\\ce{A <=> 2B}: \\alpha=\\sqrt{\\frac{K_p}{4P+K_p}}"
  ],
  "Initial pure A, fixed equilibrium total pressure P, compatible conventional Kp units. Pressure increase lowers α in either case. At high P, α scales about P^-1/2."
 ],
 [
  "Physical & chemical equilibrium",
  "Gas dissociation with initial products",
  [
   "\\ce{A <=> B+C}",
   "K_c=\\frac{(b+x)(c+x)}{a-x}"
  ],
  "Initial concentrations a,b,c at fixed volume. x can be negative if Q>K. Solve polynomial and apply −min(b,c)≤x≤a; use the forward degree only if x≥0."
 ],
 [
  "Physical & chemical equilibrium",
  "Association degree from gas molar mass",
  [
   "r\\ce{A <=> A_r}",
   "n_{\\rm total}=n_0[1-\\alpha(1-1/r)]",
   "\\alpha=\\frac{1-M_0/\\bar M}{1-1/r}"
  ],
  "Pure monomer initially. α is fraction of original monomer units incorporated into aggregates, not fraction of aggregate molecules. Observable average molar mass increases with association."
 ],
 [
  "Physical & chemical equilibrium",
  "Monomer–dimer mole fraction relation",
  [
   "2A\\rightleftharpoons A_2",
   "K_p=\\frac{y_{A_2}}{y_A^2 P}",
   "y_{A_2}=1-y_A"
  ],
  "For gas-only monomer+dimer ideal mixture; conventional Kp inverse pressure. At fixed P find y_A via quadratic; distinguish molecular mole fraction from converted-monomer fraction 2y_A2/(y_A+2y_A2)."
 ],
 [
  "Physical & chemical equilibrium",
  "Conservation in A+B ⇌ C+D",
  [
   "K_c=\\frac{x^2}{(a-x)(b-x)}",
   "K_c=1\\Rightarrow x=\\frac{ab}{a+b}"
  ],
  "Initial reactants a,b; no products; fixed volume. At K=1, x² cancels exactly after expansion. For equal a=b, use sqrt(K) to avoid unnecessary quadratic."
 ],
 [
  "Physical & chemical equilibrium",
  "Bounded root and monotonic quotient",
  [
   "\\frac{d\\ln Q_c}{d\\xi}=\\sum_i\\frac{\\nu_i^2}{n_i}>0"
  ],
  "For a single ideal reaction at fixed volume, ignoring constant activities, Q increases strictly with extent inside feasible range. This guarantees at most one interior root and enables safe bisection."
 ],
 [
  "Physical & chemical equilibrium",
  "Small equilibrium change and approximation check",
  [
   "K_c=\\frac{x^2}{C-x}\\simeq\\frac{x^2}{C}",
   "x\\simeq\\sqrt{K_cC}"
  ],
  "For A⇌B+C from A concentration C; both products initially zero. Verify x/C small (e.g. below 5%) and back-substitute into the original quotient. If not, solve exactly."
 ],
 [
  "Physical & chemical equilibrium",
  "When Δn=0 concentration terms cancel volume",
  [
   "Q_c=V^{-\\Delta n}\\prod_i n_i^{\\nu_i}"
  ],
  "If all variable-concentration species share a volume and net stoichiometric exponent sum is zero, V cancels. Mole-ratio algebra can replace concentration ICE; do not assume this when Δn≠0."
 ],
 [
  "Physical & chemical equilibrium",
  "Equilibrium constants: dimensionless forms",
  [
   "K=\\prod_i(a_i)^{\\nu_i}\\quad(\\text{dimensionless})",
   "a_i\\simeq p_i/p^\\circ\\quad\\text{or}\\quad c_i/c^\\circ"
  ],
  "Thermodynamic K and ln K dimensionless. Textbook Kp, Kc may use raw pressure/concentration and seem unit-bearing; use consistent units in Kp=Kc(RT)^Δn with matching conventions."
 ],
 [
  "Physical & chemical equilibrium",
  "Extension · Kp–Kc with explicit standard states",
  [
   "K_p=K_c\\left(\\frac{RTc^\\circ}{p^\\circ}\\right)^{\\Delta n_g}"
  ],
  "This is dimensionless standard-state conversion for ideal gas pressures and concentration reference c°. Conventional raw-number form drops c° and p°. Never switch atm to Pa without converting constants carrying pressure powers."
 ],
 [
  "Physical & chemical equilibrium",
  "Gibbs minimum and reaction extent",
  [
   "\\left(\\frac{\\partial G}{\\partial\\xi}\\right)_{T,P}=\\Delta_rG=RT\\ln(Q/K)",
   "\\Delta_rG_{\\rm eq}=0"
  ],
  "Interior stable equilibrium minimizes total G at fixed T,P; slope negative when forward is spontaneous. At boundaries a reactant or phase can be exhausted before derivative reaches zero."
 ],
 [
  "Physical & chemical equilibrium",
  "Differential van’t Hoff slope",
  [
   "\\frac{d\\ln K}{dT}=\\frac{\\Delta_rH^\\circ}{RT^2}",
   "\\frac{d\\ln K}{d(1/T)}=-\\frac{\\Delta_rH^\\circ}{R}"
  ],
  "A ln K against 1/T straight-line slope is −ΔH°/R if ΔH° approximately constant; for log10 divide by 2.303. Do not confuse with Arrhenius slope −Ea/R."
 ],
 [
  "Physical & chemical equilibrium",
  "Equilibrium temperature from ΔH° and ΔS°",
  [
   "\\ln K=-\\frac{\\Delta_rH^\\circ}{RT}+\\frac{\\Delta_rS^\\circ}{R}",
   "K=1\\Rightarrow T=\\Delta_rH^\\circ/\\Delta_rS^\\circ"
  ],
  "Approximate constant ΔH°,ΔS°; positive physical temperature only. Actual mixture equilibrium can occur for any T with Q=K, even when K≠1."
 ],
 [
  "Physical & chemical equilibrium",
  "Catalyst changes rates, not K",
  [
   "K=\\frac{k_f}{k_r}\\quad\\text{for an elementary reversible step}"
  ],
  "Elementary forward/reverse rate laws compatible with mass action. Same equilibrium thermodynamics remain even if a catalytic alternate mechanism changes both apparent kinetic rates. Never interpret all overall constants as simple rate ratios without verifying mechanism."
 ],
 [
  "Physical & chemical equilibrium",
  "Pure phase versus dissolved species",
  [
   "Q=\\frac{a_{\\rm products}}{a_{\\rm reactants}}\\quad(a_{\\rm pure\\ solid}\\simeq1)"
  ],
  "A pure liquid or solid in its standard pure phase has unit activity (usual pressure approximation). Solute in solution, gas mixture, or alloy component generally does not. Solvent in dilute water often approximated a_H2O=1."
 ],
 [
  "Physical & chemical equilibrium",
  "Two-solid equilibrium with unequal inventory",
  [
   "P_{\\rm eq}=K_p\\quad\\text{for }A(s)\\rightleftharpoons B(s)+G(g)",
   "n_{G,\\rm needed}=P_{\\rm eq}V/(RT)"
  ],
  "Check available A against net gas needed, and B against possible reverse consumption when gas initially present. Coexistence pressure only valid while both solid phases can remain."
 ],
 [
  "Physical & chemical equilibrium",
  "Adding/removing a gaseous product",
  [
   "Q'=Q\\left(\\frac{p_j'}{p_j}\\right)^{\\nu_j}"
  ],
  "For instantaneous single species pressure change at fixed T,V, e.g. a product removed lowers Q and favours forward. If process also changes V, update all partial pressures before comparing."
 ],
 [
  "Physical & chemical equilibrium",
  "Heterogeneous gas equilibrium with several gas products",
  [
   "A(s)\\rightleftharpoons B(s)+C(g)+D(g)",
   "K_p=p_Cp_D",
   "P_{\\rm eq}=2\\sqrt{K_p}"
  ],
  "Last formula needs initially evacuated vessel, no other gases and both solids present; p_C=p_D by stoichiometry. Inert gas adds to total P but not Kp. Initial products invalidate p_C=p_D shortcut."
 ],
 [
  "Physical & chemical equilibrium",
  "Extension · Phase-rule degrees of freedom",
  [
   "F=C-P+2"
  ],
  "Gibbs phase rule at equilibrium for independent components C and phases P in nonreacting/simple effectively defined systems. Pure substance triple point F=0, two-phase coexistence curve F=1. This is not the same P symbol as pressure."
 ],
 [
  "Physical & chemical equilibrium",
  "Extension · Clausius–Clapeyron for vapour pressure",
  [
   "\\ln\\frac{p_2}{p_1}=\\frac{\\Delta H_{\\rm vap}}R\\left(\\frac1{T_1}-\\frac1{T_2}\\right)"
  ],
  "Ideal vapour approximation with liquid volume negligible and ΔH_vap constant. Vapour pressure increases with temperature. At boiling set vapour pressure to external pressure."
 ],
 [
  "Physical & chemical equilibrium",
  "Extension · Melting curve slope and water anomaly",
  [
   "\\frac{dp}{dT}=\\frac{\\Delta H_{\\rm tr}}{T\\Delta V_{\\rm tr}}"
  ],
  "For fusion water, ΔV_fus<0 and ΔH_fus>0, giving a negative slope: pressure favours denser liquid. Most ordinary solids expand on melting; then slope positive. Triple point and critical point are distinct."
 ],
 [
  "Ionic equilibrium",
  "Exact strong acid–base excess including water",
  [
   "D=\\frac{n_{\\rm acid}-n_{\\rm base}}{V_f}",
   "h=\\frac{D+\\sqrt{D^2+4K_w}}2",
   "[\\ce{OH-}]=K_w/h"
  ],
  "Signed D for fully dissociated strong reagents, spectator ions balance. Formula covers acid, neutral and base in one expression. For large negative D use stable equivalent h=2Kw/(sqrt(D²+4Kw)−D) or solve for OH−."
 ],
 [
  "Ionic equilibrium",
  "Extension · pH from hydrogen-ion activity",
  [
   "\\mathrm{pH}=-\\log_{10}a_{\\ce{H+}}",
   "a_{\\ce{H+}}=\\gamma_{\\ce{H+}}[\\ce{H+}]/c^\\circ"
  ],
  "Thermodynamic pH uses activity, not concentration. In ideal dilute problems set γ≈1. pH below 0 or above 14 is conceptually possible; real concentrated solutions require nonideality."
 ],
 [
  "Ionic equilibrium",
  "Extension · Ionic strength and dilute activity trends",
  [
   "I_{\\rm ion}=\\tfrac12\\sum_i c_i z_i^2",
   "\\log_{10}\\gamma_i\\simeq-Az_i^2\\sqrt{I_{\\rm ion}}"
  ],
  "Debye–Hückel limiting law for very dilute solution, A has convention/temperature dependence. Multivalent ions contribute z², neutral solute contributes zero. Not a core JEE formula."
 ],
 [
  "Ionic equilibrium",
  "Strong acid mixture including stoichiometric protons",
  [
   "D=\\frac{\\sum_j z_j n_{a,j}-\\sum_k z_k n_{b,k}}{V_f}"
  ],
  "z means number of actually released/neutralized proton equivalents in specified conditions. Do not count all H atoms or every dissociation of a polyprotic weak acid as complete (e.g. concentrated H2SO4 second step not fully dissociated)."
 ],
 [
  "Ionic equilibrium",
  "Monoprotic acid exact charge-balance equation",
  [
   "[\\ce{A-}]=\\frac{CK_a}{K_a+h}",
   "h=\\frac{K_w}{h}+\\frac{CK_a}{K_a+h}"
  ],
  "HA analytical concentration C in otherwise pure water. Include autoionization for ultra-dilute solutions and exact mass balance when fraction ionization large. Unique positive root determines pH."
 ],
 [
  "Ionic equilibrium",
  "Weak acid quadratic without water",
  [
   "h=\\frac{-K_a+\\sqrt{K_a^2+4K_aC}}2"
  ],
  "When acid-derived h≫sqrt(Kw), ignore water but not necessarily dissociation in denominator. Equivalent stable form 2KaC/(Ka+sqrt(Ka²+4KaC)). Compare h/C to 0.05 before square-root shortcut."
 ],
 [
  "Ionic equilibrium",
  "Weak base quadratic without water",
  [
   "b=[\\ce{OH-}]=\\frac{-K_b+\\sqrt{K_b^2+4K_bC}}2",
   "\\mathrm{pH}=pK_w+\\log b"
  ],
  "Base analogue of acid quadratic; base concentration C−b. Keep pOH vs pH distinct. Water term important if b approaches sqrt(Kw)."
 ],
 [
  "Ionic equilibrium",
  "Acid plus strong acid common-ion suppression",
  [
   "K_a=\\frac{(H_0+x)x}{C-x}",
   "x\\simeq\\frac{K_aC}{H_0}\\quad(x\\ll H_0,C)"
  ],
  "The total proton pool is H0+x, not an isolated weak-acid pH plus strong acid pH. Use exact quadratic otherwise and include water if H0 very small."
 ],
 [
  "Ionic equilibrium",
  "Weak acids mixture exact shared proton balance",
  [
   "h=\\frac{K_w}{h}+\\sum_i\\frac{C_iK_{a,i}}{h+K_{a,i}}"
  ],
  "Distinct neutral monoprotic acids, no salts or strong acid/base. One unknown h controls every degree of dissociation. If h≫every Ka and water negligible recover h²≈sum(CiKai)."
 ],
 [
  "Ionic equilibrium",
  "Large-dilution limit of degree and pH",
  [
   "\\alpha=\\frac{K_a}{K_a+h}",
   "\\lim_{C\\to0}h=\\sqrt{K_w}"
  ],
  "Weak acid ionization increases with dilution but its contribution to proton concentration decreases. Full water model gives limiting α=Ka/(Ka+sqrt(Kw)), not universally 1. Ostwald water-neglect limit fails at extreme dilution."
 ],
 [
  "Ionic equilibrium",
  "Monoprotic fraction diagram",
  [
   "f_{\\ce{HA}}=\\frac{h}{h+K_a}",
   "f_{\\ce{A-}}=\\frac{K_a}{h+K_a}",
   "\\frac{f_{\\ce{A-}}}{f_{\\ce{HA}}}=10^{\\mathrm{pH}-pK_a}"
  ],
  "At pH=pKa the two fractions cross at 0.5. One pH unit above gives conjugate-base:acid≈10:1; below gives 1:10. Applies to a monoprotic acid family regardless of how pH was established (ideal approximation)."
 ],
 [
  "Ionic equilibrium",
  "Extension · Diprotic acid species fractions",
  [
   "D=h^2+K_{a1}h+K_{a1}K_{a2}",
   "f_0=h^2/D,\\quad f_1=K_{a1}h/D,\\quad f_2=K_{a1}K_{a2}/D"
  ],
  "For H2A, HA−, A²− family. At a given pH multiply each fraction by total family concentration. Intermediate dominates only if sequential constants sufficiently separated; f1 maximum at h=√(Ka1Ka2)."
 ],
 [
  "Ionic equilibrium",
  "Extension · Diprotic acid exact proton balance",
  [
   "h=K_w/h+C(f_1+2f_2)"
  ],
  "For pure neutral diprotic acid dissolved in water. One dianion contributes two units of negative charge, so include 2f2. If salts/strong ions present, update charge balance instead of reusing this exact form."
 ],
 [
  "Ionic equilibrium",
  "Sulfuric acid second dissociation",
  [
   "K_{a2}=\\frac{(C+x)x}{C-x}",
   "[\\ce{H+}]=C+x"
  ],
  "Treat first dissociation as complete and HSO4− as weak second acid in suitable dilute ideal approximation. Do not replace by 2C when second stage appreciably incomplete. x≤C and solve quadratic."
 ],
 [
  "Ionic equilibrium",
  "Acidic buffer from an exact charge balance",
  [
   "[\\ce{A-}]=C_s+h-K_w/h",
   "[\\ce{HA}]=C_a-h+K_w/h",
   "K_a=h\\frac{C_s+h-K_w/h}{C_a-h+K_w/h}"
  ],
  "Initial HA and salt NaA concentrations Ca,Cs. Henderson ratio Cs/Ca works when h and OH− corrections small versus both. Near buffer exhaustion or very low concentrations solve this balance."
 ],
 [
  "Ionic equilibrium",
  "Extension · Buffer region limits and capacity",
  [
   "0.1\\lesssim[\\ce{A-}]/[\\ce{HA}]\\lesssim10\\Rightarrow|\\mathrm{pH}-pK_a|\\lesssim1",
   "\\beta_{\\rm acid}=2.303C_T\\frac{K_a h}{(K_a+h)^2}"
  ],
  "Second expression is ideal differential buffer capacity per litre for the acid-pair contribution, with C_T fixed. Max at h=Ka, value ~0.576 C_T. Water contribution and volume changes omitted."
 ],
 [
  "Ionic equilibrium",
  "Buffer dilution: ratio versus capacity",
  [
   "\\mathrm{pH}\\simeq pK_a+\\log(n_{\\ce{A-}}/n_{\\ce{HA}})",
   "\\beta_{\\rm acid}\\propto C_T\\quad\\text{at fixed pH}"
  ],
  "Water dilution preserves the mole ratio but weakens capacity per litre. On extreme dilution hydrolysis/water contribution changes the ratio itself. Same pH does not imply same resistance to added acid/base."
 ],
 [
  "Ionic equilibrium",
  "Designing a target acidic buffer",
  [
   "r=10^{\\mathrm{pH}_{\\rm target}-pK_a}",
   "n_{\\ce{A-}}=n_T\\frac{r}{1+r}",
   "n_{\\ce{HA}}=n_T\\frac1{1+r}"
  ],
  "Choose acid pKa near target pH. If starting pure acid, required strong-base moles ≈n_A−; if starting salt, acid moles ≈n_HA. Assumes initial stoichiometric neutralization and Henderson approximation."
 ],
 [
  "Ionic equilibrium",
  "Titration region before a weak-acid equivalence",
  [
   "\\mathrm{pH}\\simeq pK_a+\\log\\frac{C_bV_b}{C_aV_a-C_bV_b}"
  ],
  "Only in buffer region, weak monoprotic acid with strong base, no initial conjugate base. At V_b=0 use weak-acid quadratic; near equivalence use hydrolysis or exact balance."
 ],
 [
  "Ionic equilibrium",
  "Titration region before a weak-base equivalence",
  [
   "\\mathrm{pOH}\\simeq pK_b+\\log\\frac{C_aV_a}{C_bV_b-C_aV_a}"
  ],
  "Weak monobasic base titrated with strong acid. After equivalence direct excess H+ dominates. At the equivalence point ammonium-like cation hydrolysis yields an acidic solution."
 ],
 [
  "Ionic equilibrium",
  "Titration equivalence salt concentration",
  [
   "C_{\\rm salt}=\\frac{n_{\\rm equivalence}}{V_{\\rm acid}+V_{\\rm base}}",
   "\\mathrm{pH}_{\\rm WA/SB}\\simeq\\tfrac12(pK_w+pK_a+\\log C_{\\rm salt})"
  ],
  "Weak acid strong base equivalence point: weak conjugate-base hydrolysis at final diluted concentration. For weak base strong acid switch to conjugate acid and use ~½(pKw−pKb−log Csalt)."
 ],
 [
  "Ionic equilibrium",
  "Titration after equivalence",
  [
   "[\\ce{OH-}]\\simeq\\frac{C_bV_b-C_aV_a}{V_a+V_b}"
  ],
  "Weak acid + strong base after equivalence, if excess dominates hydrolysis and water. For reverse titration or strong acid excess use appropriate signed D. Extremely close to equivalence solve exact charge balance."
 ],
 [
  "Ionic equilibrium",
  "Indicator transition interval",
  [
   "\\ce{HIn <=> H+ + In-}",
   "\\mathrm{pH}=pK_{a,\\rm In}+\\log\\frac{[\\ce{In-}]}{[\\ce{HIn}]}"
  ],
  "Most visual transition roughly pKa±1, assuming ~10:1 to 1:10 visible colour ratio. Choose indicator range inside steep region near equivalence, not just pH 7; actual end point differs from ideal equivalence."
 ],
 [
  "Ionic equilibrium",
  "Diprotic titration checkpoints",
  [
   "V_{{\\rm eq},2}=2V_{{\\rm eq},1}",
   "\\mathrm{pH}(V_{{\\rm eq},1}/2)\\simeq pK_{a1}",
   "\\mathrm{pH}(1.5V_{{\\rm eq},1})\\simeq pK_{a2}"
  ],
  "Pure H2A with strong base, well-separated stages and clear endpoints. At first equivalence amphiprotic HA− may give average pKa. The second equivalence is salt A²− hydrolysis. Overlapping pKas can obscure first endpoint."
 ],
 [
  "Ionic equilibrium",
  "Salt hydrolysis exact 1:1 quadratic",
  [
   "K_h=\\frac{C h_f^2}{1-h_f}",
   "h_f=\\frac{\\sqrt{K_h^2+4K_h C}-K_h}{2C}"
  ],
  "h_f means degree of hydrolysis, not [H+]. For salt weak acid/strong base or weak base/strong acid with water contribution negligible, generated OH− or H+≈C h_f."
 ],
 [
  "Ionic equilibrium",
  "Salt hydrolysis with added strong base",
  [
   "K_h=\\frac{(B_0+x)x}{C-x}",
   "x\\simeq K_h C/B_0"
  ],
  "For A− + H2O ⇌ HA + OH−, added OH− concentration B0 suppresses hydrolysis. Approx requires x≪B0,C and spectator-ion/water balances appropriately handled. Analog for BH+ and added acid."
 ],
 [
  "Ionic equilibrium",
  "Extension · Amphiprotic salt improved approximation",
  [
   "h^2\\simeq\\frac{K_{a1}(K_{a2}C+K_w)}{K_{a1}+C}"
  ],
  "For NaHA of diprotic acid with HA− dominant, ideal charge/mass balance gives this improved expression. Reduces to h²≈Ka1Ka2 if C≫Ka1 and Ka2C≫Kw. If neighboring species dominate, use exact fractions."
 ],
 [
  "Ionic equilibrium",
  "Solubility product and pKsp",
  [
   "pK_{sp}=-\\log K_{sp}",
   "s=\\left(\\frac{K_{sp}}{a^a b^b}\\right)^{1/(a+b)}"
  ],
  "Pure water ideal salt M_aX_b, no side reactions. Compare solubility after exponent correction; larger Ksp does not necessarily imply larger molar solubility across different stoichiometries."
 ],
 [
  "Ionic equilibrium",
  "Exact common-ion solubility for MX",
  [
   "K_{sp}=s(C+s)",
   "s=\\frac{\\sqrt{C^2+4K_{sp}}-C}{2}"
  ],
  "For MX with initial common ion C and initially zero other ion. Approx Ksp/C valid if s≪C; otherwise exact quadratic. For both common ions present use their actual initial values."
 ],
 [
  "Ionic equilibrium",
  "Solubility of asymmetric salt with common ion",
  [
   "\\ce{MX2}:\\ K_{sp}=s(C+2s)^2\\simeq sC^2",
   "\\ce{MX2}:\\ K_{sp}=(C+s)(2s)^2\\simeq4Cs^2"
  ],
  "First line excess X−; second excess M²+. Common ion coefficient and exponent matter. Verify 2s≪C or s≪C respectively; activity/complexation ignored."
 ],
 [
  "Ionic equilibrium",
  "When do metal hydroxides precipitate?",
  [
   "K_{sp}=[\\ce{M^{n+}}][\\ce{OH-}]^n",
   "[\\ce{OH-}]_{\\rm crit}=\\left(K_{sp}/[\\ce{M^{n+}}]\\right)^{1/n}",
   "\\mathrm{pH}_{\\rm crit}=pK_w+\\log[\\ce{OH-}]_{\\rm crit}"
  ],
  "Use free ion concentration before precipitation, at given temperature. Increasing pH may eventually dissolve amphoteric hydroxide by complexation; simple Ksp threshold only governs first onset."
 ],
 [
  "Ionic equilibrium",
  "Acid-enhanced solubility of weak-acid salts",
  [
   "\\ce{MX}:\\ [X^-]=f_Xs,\\quad f_X=\\frac{K_a}{K_a+h}",
   "s=\\sqrt{K_{sp}/f_X}"
  ],
  "Ideal 1:1 salt MX with X− protonated to HX, pH fixed by external reservoir, no metal reactions or pre-existing ions. Lower pH lowers free X− fraction and raises total solubility. For carbonate or sulfide use diprotic fractions."
 ],
 [
  "Ionic equilibrium",
  "Extension · Complexation-enhanced solubility",
  [
   "\\beta_n=\\frac{[\\ce{ML_n}]}{[M][L]^n}",
   "F_M=1+\\sum_n\\beta_n[L]^n",
   "s_{\\ce{MX}}=\\sqrt{K_{sp}F_M}"
  ],
  "For ideal MX with metal complexation, ligand free concentration fixed, no other X− source or protonation. M_total=F_M[M]. Large excess NH3 may dissolve AgCl through Ag(NH3)2+; ligand depletion requires ligand mass balance."
 ],
 [
  "Ionic equilibrium",
  "Selective precipitation purity window",
  [
   "[X]_{\\rm first}=K_{sp,A}/[A]_0",
   "[X]_{\\rm second}=K_{sp,B}/[B]_0",
   "[A]_{\\rm remaining}=K_{sp,A}/[X]_{\\rm second}"
  ],
  "For 1:1 salts with distinct cations, negligible volume change. At onset of second solid, first cation remaining can be estimated from free X−. Generalize powers for non-1:1 salts."
 ],
 [
  "Ionic equilibrium",
  "Dissolution and precipitation after two-ion mixing",
  [
   "Q_{sp}=C_MC_X",
   "K_{sp}=(C_M-p)(C_X-p)"
  ],
  "For a 1:1 salt, post-mixing initial analytical concentrations C_M,C_X, extent of precipitate formation p (mol/L). If Q>K solve with 0<p≤min(C_M,C_X); otherwise no precipitate initially."
 ],
 [
  "Ionic equilibrium",
  "One common ion for two salts at equilibrium",
  [
   "K_{sp,A}=[A][X],\\quad K_{sp,B}=[B][X]",
   "[A]/[B]=K_{sp,A}/K_{sp,B}"
  ],
  "For two 1:1 solids both present with no other reactions, same free X drives both. Add total ion or charge balance to solve actual concentrations. Ratio not valid if one solid exhausted."
 ],
 [
  "Ionic equilibrium",
  "Sulfide ion control in qualitative analysis",
  [
   "[\\ce{S^{2-}}]=C_T\\frac{K_{a1}K_{a2}}{h^2+K_{a1}h+K_{a1}K_{a2}}"
  ],
  "For dissolved H2S/HS−/S²− family at imposed pH, acid suppresses S²− and allows only sufficiently insoluble sulfides to precipitate. Alkaline medium increases free sulfide; use actual Ksp, ion concentrations, and side reactions."
 ],
 [
  "Ionic equilibrium",
  "Competing solubility and acid–base equilibria",
  [
   "\\ce{MX(s) <=> M+ + X-}",
   "\\ce{X- + H+ <=> HX}",
   "K_{\\rm net}=K_{sp}/K_a"
  ],
  "Add equations and multiply constants. Given acid reservoir, consumption of X− pulls dissolution forward. If the acid is not buffered, proton material balance needed: cannot assume fixed pH."
 ],
 [
  "Ionic equilibrium",
  "Electroneutrality: valence-weighted concentrations",
  [
   "\\sum_i z_i[i]=0",
   "\\sum_{z_i>0}z_i[i]=\\sum_{z_i<0}|z_i|[i]"
  ],
  "All dissolved ions must be included, not just the weak system; solids and neutral molecules omitted. This is independent of mass balance and equilibrium constants and is the best fallback if shortcut forgotten."
 ],
 [
  "Ionic equilibrium",
  "Extension · General family distribution + spectator balance",
  [
   "C_A=\\sum_k[\\ce{H_{n-k}A^{k-}}]",
   "h+\\sum c_{\\rm cation}z=K_w/h+C_A\\sum_k kf_k+\\sum |z|c_{\\rm anion}"
  ],
  "For a polyprotic acid family, f_k is fraction bearing charge −k. Spectator cations/anions appear on respective sides. Substitute equilibrium distribution into this equation and find one positive h."
 ],
 [
  "Ionic equilibrium",
  "Acid–base equilibrium by proton transfer constant",
  [
   "\\ce{HA + B <=> A- + BH+}",
   "K=\\frac{K_a(\\ce{HA})}{K_a(\\ce{BH+})}=10^{pK_a(\\ce{BH+})-pK_a(\\ce{HA})}"
  ],
  "Stronger acid/base pair tends to transfer toward weaker acid and weaker base. For finite K, stoichiometric complete-reaction assumption may fail; use mass-action extent when acid strengths comparable."
 ],
 [
  "Ionic equilibrium",
  "Salts with multivalent cations: hydrolysis caution",
  [
   "[\\ce{M(H2O)_m^{n+}}]\\text{ can donate }\\ce{H+}"
  ],
  "Small, highly charged metal aquo ions often hydrolyse and acidify water. Do not apply simple 1:1 NH4Cl or CH3COONa formulas to metal salts with successive hydrolysis, precipitation or complexation."
 ],
 [
  "Ionic equilibrium",
  "Acid/base percentage from equilibrium concentrations",
  [
   "\\%\\,\\text{ionization}=100\\frac{n_{\\rm ionized}}{n_{\\rm formal}}",
   "\\alpha=\\frac{K_a}{K_a+h}\\quad(\\text{monoprotic})"
  ],
  "Use formal total acid family as denominator; salt conjugate base initially added can complicate interpretation of degree of dissociation of originally added acid molecules. Fraction speciation remains well-defined."
 ],
 [
  "Mole concept & stoichiometry",
  "Entity ladder: atoms, molecules and ions",
  [
   "N_i=a_i n_{\\rm formula}N_A",
   "N_{e^-}=n_{\\rm formula}N_A\\left(\\sum_i a_iZ_i-z\\right)"
  ],
  "Formula unit ka signed charge z lo; anion ke liye z negative. Eg CaCl₂ molecule nahi, formula unit; complete dissociation mein 3 ions per formula unit."
 ],
 [
  "Mole concept & stoichiometry",
  "Mass of a single entity",
  [
   "m=M/N_A",
   "1\\,\\mathrm{u}\\simeq1.66054\\times10^{-27}\\,\\mathrm{kg}"
  ],
  "M ko kg/mol mein lo toh entity mass kg mein aayega. Relative molecular mass dimensionless hai; molar mass g/mol mein numerical value almost same."
 ],
 [
  "Mole concept & stoichiometry",
  "Isotopic abundance from two-isotope average",
  [
   "x_1=\\frac{A_2-\\bar A}{A_2-A_1},\\qquad x_2=1-x_1"
  ],
  "Average necessarily light aur heavy isotopes ke beech hota hai. Exact isotope masses available hon toh mass numbers mat substitute karo."
 ],
 [
  "Mole concept & stoichiometry",
  "Isotope distribution in diatomic molecules",
  [
   "P(AA)=x^2,\\quad P(AB)=2x(1-x),\\quad P(BB)=(1-x)^2"
  ],
  "Random independent isotopic pairing assumed. AB aur BA same isotopologue hain, isliye factor 2. Relative peak intensities proportional maan sakte ho if detector response same."
 ],
 [
  "Mole concept & stoichiometry",
  "Mass ratios and mole ratios",
  [
   "\\frac{n_A}{n_B}=\\frac{m_A/M_A}{m_B/M_B}",
   "\\bar M=\\frac{1}{\\sum_i w_i/M_i}"
  ],
  "Mass fractions w_i use karte waqt harmonic average; mole fractions par arithmetic. Dono basis interchange nahi karna."
 ],
 [
  "Mole concept & stoichiometry",
  "Volume fractions and mixture density",
  [
   "y_i=\\frac{V_i}{\\sum_jV_j}=x_i\\quad(\\text{ideal gases at same }T,P)",
   "\\rho=\\frac{P\\bar M}{RT}"
  ],
  "Ideal gas volume fraction mole fraction ke equal. Liquids mein volumes nonadditive ho sakte hain; generally use na karo."
 ],
 [
  "Mole concept & stoichiometry",
  "Vapour density relative to hydrogen or air",
  [
   "D_{\\rm H_2}\\simeq\\frac M2,\\quad D_{\\rm air}\\simeq\\frac M{29}",
   "\\frac{\\rho_A}{\\rho_B}=\\frac{M_A}{M_B}\\ (P,T\\text{ equal})"
  ],
  "Traditional vapour density hydrogen reference mein hai. Air reference alag; units check karo."
 ],
 [
  "Mole concept & stoichiometry",
  "Gas-law unit conversions",
  [
   "R=8.314\\,\\mathrm{J\\,mol^{-1}K^{-1}}",
   "R=0.082057\\,\\mathrm{L\\,atm\\,mol^{-1}K^{-1}}",
   "1\\,\\mathrm{bar}=10^5\\,\\mathrm{Pa}"
  ],
  "Pressure aur volume ka product energy hai. Kelvin temperature T = Celsius + 273.15; absolute pressure use karo, gauge pressure nahi."
 ],
 [
  "Mole concept & stoichiometry",
  "Moles of a gas from particles per unit volume",
  [
   "\\frac NV=\\frac P{k_BT},\\quad R=N_Ak_B",
   "\\frac{n}{V}=\\frac P{RT}"
  ],
  "Number density per m³ aur molar concentration per m³ distinct quantities. Ideal gas assumptions."
 ],
 [
  "Mole concept & stoichiometry",
  "Gas collected over water",
  [
   "n_{\\rm dry}=\\frac{(P_{\\rm total}-p_{\\rm H_2O})V}{RT}"
  ],
  "Water vapour saturated ho tab saturation pressure use karo. Liquid levels different hon toh hydrostatic pressure correction pehle lagao."
 ],
 [
  "Mole concept & stoichiometry",
  "Gas-law decomposition with variable mole count",
  [
   "\\frac{P_2V_2}{P_1V_1}=\\frac{n_2T_2}{n_1T_1}",
   "\\frac{P_2}{P_1}=\\frac{n_2}{n_1}\\quad(T,V\\text{ constant})"
  ],
  "Decomposition changes n. Vessel rigid at fixed T ho toh pressure total gaseous mole count track karta hai, solids ko count nahi karo."
 ],
 [
  "Mole concept & stoichiometry",
  "Dissociation from apparent molar mass",
  [
   "A\\rightarrow\\nu B,\\quad i=1+(\\nu-1)\\alpha",
   "M_{\\rm app}=M_A/i",
   "\\alpha=\\frac{M_A/M_{\\rm app}-1}{\\nu-1}"
  ],
  "Initially pure A, ideal gas and no side reactions. More generally products ka total gaseous stoichiometric coefficient sum ν lo."
 ],
 [
  "Mole concept & stoichiometry",
  "Association from apparent molar mass",
  [
   "\\nu A\\rightarrow A_\\nu,\\quad i=1-\\alpha(1-1/\\nu)",
   "\\alpha=\\frac{1-M_A/M_{\\rm app}}{1-1/\\nu}"
  ],
  "Alpha = fraction of initial monomer units associated, not fraction of final molecules. Dimerization mein effective particle count n₀(1−α/2)."
 ],
 [
  "Mole concept & stoichiometry",
  "Mass percentage from a measured product",
  [
   "w_X=\\frac{m_{\\rm product}}{m_{\\rm sample}}\\frac{a_XM_X}{M_{\\rm product}}",
   "\\%X=100w_X"
  ],
  "Product ke har mole mein element X ke a_X moles. Quantitative unique recovery assumed; sample mein multiple sources hon toh total X milta hai."
 ],
 [
  "Mole concept & stoichiometry",
  "Equivalent mass is reaction-specific",
  [
   "E=\\frac M{f},\\quad n_{\\rm eq}=nf=\\frac mE"
  ],
  "f is stoichiometric factor for stated acid-base or redox process. H₃PO₄ neutralization to different salts has different f. Not a fixed intrinsic property."
 ],
 [
  "Mole concept & stoichiometry",
  "Normality and milliequivalent balance",
  [
   "N=fC,\\quad n_{\\rm eq}=NV_{\\rm L}",
   "\\mathrm{meq}=N V_{\\rm mL}"
  ],
  "N acid/base or oxidant/reductant equivalents per litre in a specified reaction. At complete equivalence acid meq = base meq, electron donated = accepted."
 ],
 [
  "Mole concept & stoichiometry",
  "Acid neutralization stage points",
  [
   "\\ce{H3PO4}:\\quad f=1,2,3\\quad\\text{to each successive salt}",
   "\\ce{Ca(OH)2}:\\quad f=2\\quad\\text{for full neutralization}"
  ],
  "Polyprotic acids may not have resolvable distinct endpoints; stoichiometric f still depends on target proton removal."
 ],
 [
  "Mole concept & stoichiometry",
  "Sequential reaction chain and yield",
  [
   "n_Z=n_A\\prod_j\\frac{\\nu_{\\rm out,j}}{|\\nu_{\\rm in,j}|}\\prod_j y_j"
  ],
  "Each step quantitative stoichiometric conversion ratio multiply karo and fractional yield y separately. Shared intermediates/side-paths ho toh full extent budget needed."
 ],
 [
  "Mole concept & stoichiometry",
  "Back-calculating excess reagent",
  [
   "n_{\\rm excess,used}=n_{\\rm excess,added}-n_{\\rm excess,left}"
  ],
  "Excess reagent sample se react karwakar residual reagent independently titrate. Units in moles or reaction equivalents consistent rakho."
 ],
 [
  "Mole concept & stoichiometry",
  "Combustion with oxygen-containing fuel",
  [
   "\\ce{C_xH_yO_z + (x+y/4-z/2) O2 -> x CO2 +(y/2)H2O}"
  ],
  "Fuel mein already oxygen available hai, external oxygen demand decreases. Formula is atom balance, complete combustion only."
 ],
 [
  "Mole concept & stoichiometry",
  "Eudiometry before and after condensation",
  [
   "V_{\\rm CO_2}=xV_{\\rm fuel}",
   "V_{\\rm O_2,used}=\\left(x+\\frac y4-\\frac z2\\right)V_{\\rm fuel}",
   "\\Delta V_{\\rm cool}=(1+y/4-z/2)V_{\\rm fuel}"
  ],
  "Equal T,P gas volumes, complete combustion, liquid water removed, CO₂ retained. Cooling contraction excludes condensed water; if steam remains, expression changes."
 ],
 [
  "Mole concept & stoichiometry",
  "Extension · Reactant atom economy and yield",
  [
   "\\%AE=100\\frac{\\nu_{\\rm target} M_{\\rm target}}{\\sum_{\\rm reactants}|\\nu_i|M_i}"
  ],
  "Extra enrichment: ideal balanced reaction atom economy theoretical hai, measured yield aur reagent excess alag issues."
 ],
 [
  "Mole concept & stoichiometry",
  "Consecutive limiting-step composition",
  [
   "n_{\\rm produced}=\\nu_p\\min_i(n_{i,0}/|\\nu_i|)"
  ],
  "Step 1 leftovers may react in step 2. Initial reactants ko blindly reuse mat karo; updated mole ledger use karo."
 ],
 [
  "Mole concept & stoichiometry",
  "Formula mass from a hydrate's composition",
  [
   "\\ce{Salt\\cdot x H2O},\\quad w_{\\rm water}=\\frac{18.015x}{M_{\\rm salt}+18.015x}",
   "x=\\frac{M_{\\rm salt}w_{\\rm water}}{18.015(1-w_{\\rm water})}"
  ],
  "Hydrate fully loses water with anhydrous salt intact. If percentage given, divide by 100 first."
 ],
 [
  "Mole concept & stoichiometry",
  "Combustion oxygen atom cross-check",
  [
   "2n_{\\rm O_2}+n_{\\rm O,fuel}=2n_{\\rm CO_2}+n_{\\rm H_2O}"
  ],
  "If oxygen consumed measured independently, direct oxygen balance available instead of sample mass difference. Complete combustion C,H,O fuel only."
 ],
 [
  "Atomic structure",
  "Electron charge quantization and electron count",
  [
   "q=\\pm Ne,\\quad e=1.602176634\\times10^{-19}\\,\\mathrm C",
   "N_e=Z-z"
  ],
  "Signed ionic charge z in units of e. Atomic ionization affects electrons, mass number stays unchanged. Isobars, isotones and isoelectronic count distinguish karo."
 ],
 [
  "Atomic structure",
  "Nuclear composition and isotope notation",
  [
   "{}^{A}_{Z}X,\\quad N_n=A-Z,\\quad N_p=Z",
   "{}^{A}_{Z}X^{z}:N_e=Z-z"
  ],
  "Same Z → isotopes, same A → isobars, same neutron number → isotones. Mass number integer count, atomic mass experimentally fractional ho sakta hai."
 ],
 [
  "Atomic structure",
  "Photon energy shortcuts",
  [
   "hc\\simeq1240\\,\\mathrm{eV\\,nm}",
   "E_{\\rm mol}\\simeq\\frac{119626}{\\lambda_{\\rm nm}}\\,\\mathrm{kJ\\,mol^{-1}}"
  ],
  "For vacuum light. Short wavelength higher energy. nm conversion is common source of power-of-ten mistakes."
 ],
 [
  "Atomic structure",
  "Wavenumber conversion",
  [
   "\\tilde\\nu\\,(\\mathrm{cm}^{-1})=\\frac{10^7}{\\lambda_{\\rm nm}}",
   "E_{\\rm mol}\\simeq0.0119627\\tilde\\nu\\,\\mathrm{kJ\\,mol^{-1}}"
  ],
  "Spectroscopic wavenumber in inverse cm not angular wavenumber k=2π/λ. Check units when multiplying hc."
 ],
 [
  "Atomic structure",
  "Photon momentum and flux",
  [
   "p=\\frac E c=\\frac h\\lambda",
   "\\dot N=\\frac{P\\lambda}{hc},\\quad \\Phi=\\frac{P\\lambda}{A hc}"
  ],
  "Beam monochromatic and uniform over area A. If P incident and fraction absorbed known, absorbed count multiply fraction."
 ],
 [
  "Atomic structure",
  "Extension · Blackbody laws",
  [
   "\\lambda_{\\max}T=b\\simeq2.898\\times10^{-3}\\,\\mathrm{m\\,K}",
   "P/A=\\sigma T^4"
  ],
  "Ideal blackbody; Wien wavelength peak does not mean frequency-spectrum peak converts by c/λ. Temperature absolute K."
 ],
 [
  "Atomic structure",
  "Electron accelerating voltage sign",
  [
   "K_f-K_i=-q(V_f-V_i)",
   "\\lambda=\\frac h{\\sqrt{2m(K_i+|q|V)}}"
  ],
  "For accelerating particle from V potential difference of suitable sign. Nonrelativistic. Electron acceleration into higher electric potential lowers its electric potential energy."
 ],
 [
  "Atomic structure",
  "Matter waves of other charged particles",
  [
   "\\lambda\\propto\\frac1{\\sqrt{m|q|V}}",
   "\\frac{\\lambda_1}{\\lambda_2}=\\sqrt{\\frac{m_2|q_2|V_2}{m_1|q_1|V_1}}"
  ],
  "Equal accelerating voltage does not imply equal λ when charge/mass different. For neutral particles use direct momentum instead."
 ],
 [
  "Atomic structure",
  "Photoelectric slope and intercepts",
  [
   "V_s=\\frac he\\nu-\\frac\\phi e",
   "\\frac{dV_s}{d\\nu}=h/e,\\qquad K_{\\max}=0\\ (\\nu=\\nu_0)"
  ],
  "Graph valid only above threshold; extrapolated negative stopping voltage not actual photoemission. Different metals same ideal slope."
 ],
 [
  "Atomic structure",
  "Bohr one-electron period and frequency",
  [
   "T_n=\\frac{2\\pi r_n}{v_n}\\propto\\frac{n^3}{Z^2}",
   "f_{\\rm orbit}=\\frac1{T_n}"
  ],
  "Orbital revolution frequency generally emitted-photon frequency ke equal nahi. Adjacent high-n transitions approach classical frequency."
 ],
 [
  "Atomic structure",
  "Extension · Bohr magnetic moment",
  [
   "\\mu=\\frac{evr}{2}=n\\mu_B,\\quad\\mu_B=\\frac{e\\hbar}{2m_e}"
  ],
  "Classical circular Bohr orbit magnitude only; electron magnetic moment angular momentum ke opposite. Quantum orbital projection uses m_l, not n."
 ],
 [
  "Atomic structure",
  "Hydrogen-like ionization from excited state",
  [
   "I_n=13.6Z^2/n^2\\,\\mathrm{eV}",
   "\\lambda_{\\rm ion,max}=\\frac{hc}{I_n}"
  ],
  "Continuum threshold = free electron zero kinetic energy. Higher photon energy gives ejected kinetic excess."
 ],
 [
  "Atomic structure",
  "Excitation by absorbing one photon",
  [
   "h\\nu=E_f-E_i\\quad(E_f>E_i)",
   "K_{e^-}=h\\nu-I_n\\quad(h\\nu\\ge I_n)"
  ],
  "Bound transitions require resonance (within linewidth), not any larger energy than gap. Above ionization threshold continuum allowed."
 ],
 [
  "Atomic structure",
  "Spectrum series endpoints in compact form",
  [
   "\\lambda_{\\min}=\\frac{n_l^2}{R_HZ^2}",
   "\\lambda_{\\max}=\\frac{n_l^2(n_l+1)^2}{R_HZ^2(2n_l+1)}"
  ],
  "Fixed lower level series, hydrogenic approximation. Upper level infinity = short-wave limit; adjacent level = longest."
 ],
 [
  "Atomic structure",
  "Counting lines that end on a shell",
  [
   "N_{\\rm endpoint}=n_{\\max}-n_f",
   "\\binom{n}{2}=\\sum_{j=1}^{n-1}j"
  ],
  "Count distinct level pairs, not number of emitted photons. Degeneracy causes several fine transitions to coincide in simplified Bohr model."
 ],
 [
  "Atomic structure",
  "Extension · Reduced-mass isotope correction",
  [
   "\\mu=\\frac{m_eM_N}{m_e+M_N},\\quad R_M=R_\\infty\\frac\\mu{m_e}",
   "E_n\\propto-\\mu Z^2/n^2"
  ],
  "Infinite nuclear mass Bohr result approximate; heavier isotope has slightly larger R. H-like ion energy matching often neglects this."
 ],
 [
  "Atomic structure",
  "Cumulative electron capacity by shells",
  [
   "\\sum_{n=1}^{N}2n^2=\\frac{N(N+1)(2N+1)}3",
   "N_{\\rm orbitals}=\\frac{N(N+1)(2N+1)}6"
  ],
  "Sum over all complete shells n≤N, not Aufbau occupied shells in an actual ground-state atom. A subshell l holds 2(2l+1)."
 ],
 [
  "Atomic structure",
  "Fixed l across multiple shells",
  [
   "N_{\\rm orbitals}=(N-l)(2l+1)\\quad(l<N)",
   "N_{e^-}=2(N-l)(2l+1)"
  ],
  "If principal number runs from 1 to N, l begins at n=l+1. Specified m_l and spin impose more restrictions."
 ],
 [
  "Atomic structure",
  "Node count and shell exclusion",
  [
   "N_{\\rm total}=n-1,\\quad N_r=n-l-1,\\quad N_{\\rm ang}=l"
  ],
  "Radial node is sphere at positive radius; origin not counted. Angular nodes may be planes or cones (dz²). 3p has 1 radial + 1 angular node."
 ],
 [
  "Atomic structure",
  "Hydrogenic radial probability peak of 2p",
  [
   "x=Zr/a_0,\\quad P_{2p}(x)\\propto x^4e^{-x}",
   "x_{\\rm peak}=4"
  ],
  "Differentiate ln P = 4 ln x − x; peak r=4a₀/Z. 2p has no radial node; origin is geometric zero in probability distribution."
 ],
 [
  "Atomic structure",
  "Hydrogenic radial peaks of 2s",
  [
   "P_{2s}(x)\\propto x^2(2-x)^2e^{-x}",
   "x_{\\rm peaks}=3\\pm\\sqrt5,\\quad x_{\\rm node}=2"
  ],
  "Peaks at about 0.764 and 5.236 a₀/Z; 2s signed wavefunction phase reverses at node. Large-radius outer peak higher."
 ],
 [
  "Atomic structure",
  "Extension · Mean orbital radius",
  [
   "\\langle r\\rangle_{nl}=\\frac{a_0}{2Z}[3n^2-l(l+1)]",
   "\\langle r\\rangle_{1s}=\\frac{3a_0}{2Z}"
  ],
  "Hydrogenic Coulomb orbitals. Most probable radius and mean radius differ; Bohr 1s radius equals most probable radial distance, not mean."
 ],
 [
  "Atomic structure",
  "Orbital phase versus probability",
  [
   "\\rho(\\vec r)=|\\psi(\\vec r)|^2",
   "P(r)\\,dr=r^2|R(r)|^2dr"
  ],
  "Opposite colours on p lobes represent signs of wave function, not electron charges. A node has zero density; orbital is not trajectory."
 ],
 [
  "Atomic structure",
  "Hydrogenic degeneracy versus multi-electron order",
  [
   "E_n\\propto-\\frac{Z^2}{n^2}\\quad(\\text{one electron})"
  ],
  "In pure Coulomb model, same n different l degenerate. Multi-electron repulsion and penetration split ns, np, nd, nf; n+l is empirical filling rule, not energy formula."
 ],
 [
  "Atomic structure",
  "Shielding and penetration intuition",
  [
   "Z_{\\rm eff}\\approx Z-S",
   "ns>np>nd>nf\\quad(\\text{penetration, same }n)"
  ],
  "Larger penetration generally sees larger effective nuclear charge; quantitative Z_eff needs a model such as Slater. Do not apply hydrogen energy using bare Z to multielectron atoms."
 ],
 [
  "Atomic structure",
  "Exchange pairs in an orbital set",
  [
   "N_{\\rm pairs,parallel}=\\binom{n_\\uparrow}{2}+\\binom{n_\\downarrow}{2}"
  ],
  "Simple qualitative Hund model counts same-spin electron pairs among degenerate orbitals; exchange energy integrals not all identical in arbitrary orbitals, do not infer exact total energy."
 ],
 [
  "Atomic structure",
  "Stern-Gerlach spin projections",
  [
   "S_z=m_s\\hbar,\\quad m_s=\\pm\\tfrac12",
   "|S|=\\sqrt{3}\\hbar/2"
  ],
  "Measurement of projection gives discrete ±ℏ/2, not ±|S|. Pauli/Hund electron occupancy relies on independent orbital and spin quantum labels."
 ],
 [
  "Chemical thermodynamics",
  "Exact state differential versus process increment",
  [
   "dU=\\delta q+\\delta w",
   "\\oint dU=0,\\quad\\oint\\delta q=-\\oint\\delta w"
  ],
  "State difference path-independent; heat and work are inexact increments. Coordinate plot ka path determines work, endpoints U determine."
 ],
 [
  "Chemical thermodynamics",
  "Pressure-volume work in a piecewise path",
  [
   "w=-\\sum_j\\int_{V_{j,i}}^{V_{j,f}}P_{\\rm ext,j}\\,dV",
   "w_{\\rm isochoric}=0"
  ],
  "Vertical PV segment has zero boundary work. For irreversible path use external pressure, not instantaneous gas equilibrium pressure."
 ],
 [
  "Chemical thermodynamics",
  "Reversible linear pressure-volume path",
  [
   "w=-\\frac{P_1+P_2}{2}(V_2-V_1)"
  ],
  "Valid if pressure changes linearly with V in reversible path; trapezium area signed. General curve requires integration."
 ],
 [
  "Chemical thermodynamics",
  "Cycle orientation and net work",
  [
   "w_{\\rm cycle}=-\\oint P\\,dV,\\quad q_{\\rm cycle}=-w_{\\rm cycle}"
  ],
  "Reversible clockwise PV cycle: gas outputs work (chemistry w<0). Counterclockwise needs net external work; ΔU=ΔH=0."
 ],
 [
  "Chemical thermodynamics",
  "Isochoric heating ideal gas",
  [
   "w=0,\\quad q=nC_{V,m}\\Delta T=\\Delta U",
   "P_2/P_1=T_2/T_1"
  ],
  "Fixed n and V; heat capacity constant. ΔH=nCp,mΔT even though actual heat is qv, not qp."
 ],
 [
  "Chemical thermodynamics",
  "Isobaric heating ideal gas",
  [
   "w=-nR\\Delta T,\\quad q=nC_{P,m}\\Delta T",
   "V_2/V_1=T_2/T_1"
  ],
  "Fixed n, pressure, only PV work and constant heat capacity. Heat split into internal energy and expansion work."
 ],
 [
  "Chemical thermodynamics",
  "Mayer relation and heat capacity from gamma",
  [
   "C_{V,m}=\\frac R{\\gamma-1},\\quad C_{P,m}=\\frac{\\gamma R}{\\gamma-1}",
   "C_{V,m}=\\frac f2R,\\quad\\gamma=1+\\frac2f"
  ],
  "Ideal/equipartition model: monatomic f=3; rigid diatomic f=5 if vibrational excitation negligible. f can depend on temperature."
 ],
 [
  "Chemical thermodynamics",
  "Extension · Polytropic path",
  [
   "PV^k=\\mathrm{const},\\quad w=\\frac{P_2V_2-P_1V_1}{k-1}\\quad(k\\ne1)",
   "q=n\\left(C_{V,m}+\\frac R{1-k}\\right)\\Delta T"
  ],
  "Reversible ideal gas, fixed n and heat capacities. k=0 isobar; k=γ reversible adiabatic. At k=1 integrate separately (isothermal)."
 ],
 [
  "Chemical thermodynamics",
  "Adiabatic compression and expansion pressure law",
  [
   "T_2/T_1=(P_2/P_1)^{(\\gamma-1)/\\gamma}",
   "w=\\frac{P_2V_2-P_1V_1}{\\gamma-1}"
  ],
  "Reversible adiabatic ideal gas; compression raises T, expansion lowers T. Irreversible adiabatic still q=0 but no Poisson-law guarantee."
 ],
 [
  "Chemical thermodynamics",
  "Adiabatic against constant external pressure",
  [
   "nC_{V,m}(T_2-T_1)=-P_{\\rm ext}(V_2-V_1)"
  ],
  "Irreversible/one-step adiabatic, ideal gas, constant Pext. If final mechanical equilibrium achieved P2=Pext and V2=nRT2/Pext; solve energy equation."
 ],
 [
  "Chemical thermodynamics",
  "Free expansion versus throttling",
  [
   "\\Delta U=0\\quad(\\text{insulated free expansion, closed})",
   "\\Delta H=0\\quad(\\text{adiabatic steady throttle})"
  ],
  "Ideal gas T stays unchanged in both, but real gas T may change. Second case enrichment: open-flow device neglecting kinetic/potential change, not same process."
 ],
 [
  "Chemical thermodynamics",
  "Reversible versus one-step isothermal work",
  [
   "w_{\\rm rev}=-nRT\\ln(V_f/V_i)",
   "w_{\\rm one-step}=-nRT(1-V_i/V_f)"
  ],
  "Ideal gas from same equilibria, one-step expansion against constant final gas pressure. Magnitude of reversible output work is higher for expansion. Compression work opposite comparison."
 ],
 [
  "Chemical thermodynamics",
  "Thermal equilibrium by energy balance",
  [
   "\\sum_i m_i c_i(T_f-T_i)+C_{\\rm cal}(T_f-T_{\\rm cal,i})=0",
   "T_f=\\frac{\\sum_i C_iT_i}{\\sum_i C_i}"
  ],
  "Insulated mixing without reaction, phase change or heat loss, constant C. Weighted average includes calorimeter as one body and lies between initial temperatures."
 ],
 [
  "Chemical thermodynamics",
  "Phase change calorimetry and plateau",
  [
   "q=m\\int c(T)dT+mL\\quad(\\text{single phase transition})",
   "q_{\\rm tr}=n\\Delta_{\\rm tr}H"
  ],
  "Heating curve slope dT/dq=1/(mc); plateau pure substance at equilibrium constant pressure. Latent heat during phase only; use kJ vs J consistently."
 ],
 [
  "Chemical thermodynamics",
  "Standard formation reaction normalization",
  [
   "\\Delta_f H^\\circ=\\Delta_r H^\\circ\\quad(\\text{exactly 1 mol species formed})"
  ],
  "Elements in standard reference states, commonly 1 bar, chosen T, not always 298 K. Formation reaction may have fractions; reversing/decomposing changes sign."
 ],
 [
  "Chemical thermodynamics",
  "Standard reaction enthalpy scaling",
  [
   "\\Delta H^\\circ_{aR}=a\\Delta H_R^\\circ,\\qquad\\Delta H^\\circ_{-R}=-\\Delta H_R^\\circ",
   "q_p=\\xi\\Delta_rH\\quad(\\Delta_rH\\text{ constant})"
  ],
  "Thermochemical equation coefficients define one reaction extent. Doubling equation doubles heat, not molar enthalpy normalized per species."
 ],
 [
  "Chemical thermodynamics",
  "Strong acid-strong base neutralization",
  [
   "\\ce{H+(aq)+OH-(aq)->H2O(l)}",
   "\\Delta_{\\rm neut}H\\simeq-57\\,\\mathrm{kJ\\,mol^{-1}\\ H_2O}"
  ],
  "Dilute aqueous strong acid/base at near ambient temperature. Actual heat includes dilution, dissociation, ion interactions; weak acid/base may alter value."
 ],
 [
  "Chemical thermodynamics",
  "Weak-electrolyte neutralization cycle",
  [
   "\\Delta H_{\\rm ion}(HA)\\simeq\\Delta H_{\\rm neut,weak}-\\Delta H_{\\rm neut,strong}"
  ],
  "Under comparable dilute conditions strong base reacts with weak acid: ionization then H⁺+OH⁻. Weak acid ionization enthalpy is not universally positive."
 ],
 [
  "Chemical thermodynamics",
  "Successive hydration and solution enthalpy",
  [
   "\\Delta_{\\rm hyd,solid}H=\\Delta_{\\rm sol}H(\\text{anhydrous})-\\Delta_{\\rm sol}H(\\text{hydrate})"
  ],
  "Hydrate and anhydrous forms must reach same final solution and dilution state; water standard state accounted for. Signed values mandatory."
 ],
 [
  "Chemical thermodynamics",
  "Temperature-corrected enthalpy with heat capacity",
  [
   "\\Delta H_2=\\Delta H_1+\\Delta C_p(T_2-T_1)",
   "\\Delta C_p=\\sum_{\\rm products}\\nu C_{p,m}-\\sum_{\\rm reactants}|\\nu| C_{p,m}"
  ],
  "Constant ΔCp over interval, no phase changes. When Cp(T)=a+bT, integrate aΔT+(b/2)(T₂²−T₁²)."
 ],
 [
  "Chemical thermodynamics",
  "Third law and standard reaction entropy",
  [
   "S^\\circ(T)=\\int_0^T\\frac{C_p}{T}\\,dT+\\sum_j\\frac{\\Delta H_{{\\rm tr},j}}{T_{{\\rm tr},j}}",
   "\\Delta_rS^\\circ=\\sum_i\\nu_i S_i^\\circ"
  ],
  "Perfect equilibrium crystal at 0 K has zero entropy if unique ground state. Real disordered residual entropy requires correction; unlike ΔHf, elemental absolute S° need not vanish."
 ],
 [
  "Chemical thermodynamics",
  "Entropy of heating, cooling and thermal reservoirs",
  [
   "\\Delta S=C\\ln(T_f/T_i)",
   "\\Delta S_{\\rm reservoir}=q_{\\rm reservoir}/T_{\\rm res}"
  ],
  "Constant heat capacity appropriate to a reversible isobaric or isochoric reference path, no phase change; general state changes may require more terms. For finite object temperature changes, do not use actual total q divided by final temperature."
 ],
 [
  "Chemical thermodynamics",
  "Entropy of heat transfer between reservoirs",
  [
   "\\Delta S_{\\rm total}=Q(1/T_c-1/T_h)>0\\quad(T_h>T_c)"
  ],
  "Q heat flows hot → cold with fixed T reservoirs. Isolated composite entropy increases; hot object entropy decreases while cold object increases more."
 ],
 [
  "Chemical thermodynamics",
  "Entropy of mixing distinguishable gases",
  [
   "\\Delta S_{\\rm mix}=-R\\sum_i n_i\\ln x_i",
   "\\Delta H_{\\rm mix}=0\\quad(\\text{ideal gases})"
  ],
  "Equal T,P initially pure distinguishable gases, final ideal gas mixture. Removing partition between identical gases at same T and P gives zero entropy of mixing."
 ],
 [
  "Chemical thermodynamics",
  "Standard Gibbs energy from formation data",
  [
   "\\Delta_r G^\\circ=\\sum_i\\nu_i\\Delta_fG_i^\\circ",
   "\\Delta_rG^\\circ=\\Delta_rH^\\circ-T\\Delta_rS^\\circ"
  ],
  "Standard amounts at fixed T, use consistent units. Positive standard Gibbs energy does not alone rule out forward change at nonstandard composition."
 ],
 [
  "Chemical thermodynamics",
  "Maximum non-expansion work",
  [
   "w_{\\rm nonPV,in,rev}=\\Delta G\\quad(T,P\\text{ fixed})",
   "W_{\\rm useful,out,max}=-\\Delta G"
  ],
  "Reversible only at constant T,P. Actual useful output ≤ maximal output. Chemistry input-work and output-work sign opposite."
 ],
 [
  "Chemical thermodynamics",
  "Extension · Helmholtz free energy",
  [
   "A=U-TS",
   "\\Delta A\\le0\\quad(T,V\\text{ fixed, closed, no nonPV work})"
  ],
  "At fixed T,V equilibrium minimizes A, at fixed T,P minimizes G. Do not apply ΔG as arbitrary-process spontaneity criterion outside constraints."
 ],
 [
  "Chemical thermodynamics",
  "Extension · Gibbs-Helmholtz relation",
  [
   "\\left(\\frac{\\partial(G/T)}{\\partial T}\\right)_P=-\\frac H{T^2}",
   "\\left(\\frac{\\partial G}{\\partial T}\\right)_P=-S"
  ],
  "Fixed composition partial derivative. Reaction differences use ΔH and ΔS. Ordinary ΔG−T plot straight only if ΔH, ΔS approximately constant."
 ],
 [
  "Chemical thermodynamics",
  "Equilibrium link to standard Gibbs energy",
  [
   "\\Delta_rG=\\Delta_rG^\\circ+RT\\ln Q",
   "\\Delta_rG^\\circ=-RT\\ln K",
   "\\Delta_rG=RT\\ln(Q/K)"
  ],
  "At fixed T,P, direction Q<K forward, Q>K reverse, Q=K equilibrium. Dimensionless activities; pure solids/liquids in standard state have activity 1."
 ],
 [
  "Chemical thermodynamics",
  "Temperature-dependent equilibrium constant",
  [
   "\\frac{d\\ln K}{dT}=\\frac{\\Delta_rH^\\circ}{RT^2}",
   "\\ln\\frac{K_2}{K_1}=-\\frac{\\Delta_rH^\\circ}{R}\\left(\\frac1{T_2}-\\frac1{T_1}\\right)"
  ],
  "Integrated van't Hoff assumes constant ΔH°. Endothermic K rises with T; exothermic K falls. Catalyst changes rates, not K."
 ],
 [
  "Chemical thermodynamics",
  "Extension · Carnot engine heat balance",
  [
   "\\eta=\\frac{W_{\\rm out}}{Q_h}=1-\\frac{Q_c}{Q_h}",
   "\\eta_{\\rm rev}=1-\\frac{T_c}{T_h}"
  ],
  "Qh and Qc positive magnitudes. Reversible ideal upper efficiency with two reservoirs; temperatures Kelvin. Actual irreversible efficiency smaller."
 ],
 [
  "Chemical thermodynamics",
  "Extension · Clausius inequality",
  [
   "\\oint\\frac{\\delta q}{T_b}\\le0",
   "\\Delta S=\\int\\frac{\\delta q}{T_b}+S_{\\rm gen},\\quad S_{\\rm gen}\\ge0"
  ],
  "Closed system, heat crossing boundary at temperature Tb. Reversible equality; isolated entropy unchanged only for reversible evolution."
 ],
 [
  "Chemical bonding & molecular shape",
  "Coulomb energy and equilibrium separation",
  [
   "U_{\\rm elec}=k_e\\frac{q_1q_2}{r}",
   "F_r=-\\frac{dU}{dr}"
  ],
  "Attraction negative for opposite charges; short-range repulsion must be added to get stable equilibrium. Minimum potential energy defines equilibrium bond length."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Born–Landé lattice energy",
  [
   "U_{\\rm form}=-\\frac{N_A M_d|z_+z_-|e^2}{4\\pi\\epsilon_0r_0}\\left(1-\\frac1{n_B}\\right)"
  ],
  "M_d Madelung constant, n_B repulsion exponent, r₀ nearest-neighbour distance. Ideal ionic model. Dissociation energy opposite sign."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Kapustinskii estimate",
  [
   "U_{\\rm diss}\\simeq K\\frac{\\nu |z_+z_-|}{r_++r_-}\\left(1-\\frac d{r_++r_-}\\right)"
  ],
  "ν ions per formula unit. With radii pm, K≈1.202×10⁵ kJ pm mol⁻¹ and d≈34.5 pm. Approximate when crystal structure unavailable."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Ionic radius ratio and packing",
  [
   "\\frac{r_+}{r_-}\\approx0.225,\\ 0.414,\\ 0.732\\quad(\\text{CN }4,6,8\\text{ thresholds})"
  ],
  "Ideal touching hard-sphere geometry, not absolute predictor of real lattice. Tetrahedral minimum 0.225; octahedral 0.414; cubic 0.732."
 ],
 [
  "Chemical bonding & molecular shape",
  "Dipole unit and fraction charge",
  [
   "1\\,\\mathrm D=3.33564\\times10^{-30}\\,\\mathrm{C\\,m}",
   "\\mu_{100\\%}=4.8032r_{\\mathrm{\\mathring A}}\\,\\mathrm D",
   "\\delta=\\mu_{\\rm D}/(4.8032r_{\\mathrm{\\mathring A}})"
  ],
  "Diatomic point-charge model δ elementary-charge fraction. Percent ionic character ≈100δ by this model. Bond polarity is not identical to oxidation state."
 ],
 [
  "Chemical bonding & molecular shape",
  "Resultant dipole of two bonds",
  [
   "\\mu_{\\rm net}=\\sqrt{\\mu_1^2+\\mu_2^2+2\\mu_1\\mu_2\\cos\\theta}",
   "\\mu_{\\rm net}=2\\mu_b\\cos(\\theta/2)\\quad(\\mu_1=\\mu_2)"
  ],
  "Treat arrows as vectors with actual orientation. For equal outward bonds resultant along bisector; central lone pairs and electron distribution may modify simplified bond-vector model."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Electronegativity and ionic estimate",
  [
   "f_{\\rm ionic}\\approx1-e^{-(\\chi_A-\\chi_B)^2/4}"
  ],
  "Pauling empirical estimate uses Pauling χ scale. Different definitions of ionic character can give different numbers; not rigorous charge partition."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · MO normalization and overlap integral",
  [
   "S=\\langle\\phi_A|\\phi_B\\rangle",
   "N_\\pm=[2(1\\pm S)]^{-1/2}"
  ],
  "Two same-type normalized real AOs. Bonding density interference term sign depends on relative phase; plus combination is bonding only for phases chosen in-phase toward overlap region."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Two-state MO splitting",
  [
   "E_\\pm=\\frac{H_{AA}+H_{BB}}2\\pm\\sqrt{\\left(\\frac{H_{AA}-H_{BB}}2\\right)^2+|H_{AB}|^2}"
  ],
  "Simplified orthonormal AO basis, two orbitals. Large mismatch gives weaker mixing; degeneracy maximizes equal mixing. With nonzero overlap solve generalized eigenproblem."
 ],
 [
  "Chemical bonding & molecular shape",
  "Spin-only magnetic moment",
  [
   "\\mu_{\\rm eff}\\simeq\\sqrt{n(n+2)}\\,\\mu_B"
  ],
  "n unpaired electrons in spin-only model. O₂ two unpaired gives 2.83 μB. Diamagnetism remains for n=0; orbital contributions can change actual susceptibility."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Bond stiffness and vibrational wavenumber",
  [
   "\\mu_{\\rm red}=\\frac{m_Am_B}{m_A+m_B}",
   "\\tilde\\nu=\\frac1{2\\pi c}\\sqrt{\\frac{k}{\\mu_{\\rm red}}}"
  ],
  "Harmonic diatomic approximation near minimum. Stronger force constant k gives higher frequency; heavier isotopes lower frequency. Use c units matching inverse cm or m."
 ],
 [
  "Chemical bonding & molecular shape",
  "Extension · Homoatomic inversion parity plus nodal distinction",
  [
   "\\psi(-x,-y,-z)=\\pm\\psi(x,y,z)"
  ],
  "g means plus, u minus under inversion. For 2p along bond σg bonding, σu* antibonding; perpendicular πu bonding, πg* antibonding. Inversion parity is not bond order or spin."
 ],
 [
  "Chemical bonding & molecular shape",
  "Bent triatomic angle from net dipole",
  [
   "\\theta=2\\cos^{-1}\\frac{\\mu_{\\rm net}}{2\\mu_b}"
  ],
  "Ideal equal bond vectors, no separate central contribution. Ratio outside [0,1] inconsistent with equal-bond model. Zero resultant implies opposite bonds."
 ],
 [
  "Chemical bonding & molecular shape",
  "Tetrahedral bond geometry from dot product",
  [
   "\\cos\\theta=-1/3,\\quad\\theta\\simeq109.47^\\circ"
  ],
  "Four equally spaced outward unit vectors sum zero. Derive from 0=|v₁+...+v₄|²=4+12cosθ. Distorted tetrahedra have unequal angles."
 ],
 [
  "Chemical bonding & molecular shape",
  "Electron deficient three-centre bonding",
  [
   "\\ce{B2H6}:\\quad 2\\,\\text{bridging B-H-B bonds}"
  ],
  "Diborane has four terminal 2c–2e B–H bonds plus two 3c–2e bridges. Localized two-centre electron-pair picture alone does not describe electron-deficient bridges."
 ],
 [
  "Chemical bonding & molecular shape",
  "Molecular shape from lone pair placement",
  [],
  "In octahedral AX₄E₂, two lone pair domains opposite → square planar. In trigonal bipyramidal AX₃E₂, both lone pairs equatorial → T-shaped. Count 90° repulsions before drawing."
 ],
 [
  "Chemical bonding & molecular shape",
  "Hydrogen bonding geometry and bond strength",
  [],
  "Donor X–H and acceptor Y lone pair interact, generally favored toward linear X–H···Y. H-bonding can change boiling point, viscosity and solubility; exact rankings also depend on mass and shape."
 ],
 [
  "Chemical bonding & molecular shape",
  "Bond polarity and hydrogen bond distinction",
  [],
  "HCl polar covalent hai but usual strong intermolecular hydrogen bond example nahi. F–H, O–H, N–H routinely tested; donor and acceptor availability must check."
 ],
 [
  "Chemical bonding & molecular shape",
  "Sigma versus pi overlap orientation",
  [],
  "For an internuclear z-axis, pz–pz head-on overlap gives σ/σ*, px or py sideways gives π/π*. Orthogonal AOs can have zero net overlap by symmetry despite spatial proximity."
 ],
 [
  "Chemical bonding & molecular shape",
  "Valence-bond model limits and MO advantage",
  [],
  "Local two-electron Lewis double bond in O₂ alone predicts all paired; MO distributes two electrons across degenerate π* orbitals and predicts paramagnetism."
 ],
 [
  "Chemical bonding & molecular shape",
  "Resonance contributions and equivalent structures",
  [],
  "Real structure not jumping between canonical forms; resonance hybrid delocalized. Valid forms keep nuclei positions and total charge unchanged; major forms favor octet and reasonable charge distribution."
 ],
 [
  "Chemical bonding & molecular shape",
  "Bond length and bond enthalpy comparison rules",
  [],
  "Within comparable atom pair and charge state, higher bond order generally shorter/stronger. Across different atoms size, polarity and repulsions can override. F–F weak despite short distance; compare only like model assumptions."
 ],
 [
  "Chemical bonding & molecular shape",
  "Hybrid orbital directional composition",
  [],
  "Ideal sp, sp² and sp³ have 2,3,4 equivalent directed orbitals from same number of independent AOs. Leftover unhybridized p orbitals form π bonds. Hybridization is a model, not uniquely measurable atomic orbital state."
 ],
 [
  "Atomic structure",
  "Hydrogenic 1s density versus radial probability",
  [
   "|\\psi_{1s}|^2\\propto e^{-2x},\\quad x=Zr/a_0",
   "P_{1s}(x)\\propto x^2e^{-2x},\\quad x_{\\rm peak}=1"
  ],
  "Point density highest at nucleus; radial probability starts zero, peaks at radius a₀/Z, then decays because the shell volume factor r² competes with density. Neither distribution means a circular trajectory."
 ],
 [
  "Mole concept & stoichiometry",
  "Exam fallback · conserve before calculating",
  [
   "\\sum_{\\text{in}} n_i a_{Ei}=\\sum_{\\text{out}} n_j a_{Ej}",
   "\\sum_i z_i n_i=0\\quad\\text{(bulk solution)}"
  ],
  "Formula bhool gaye? Draw a system boundary. Write conserved element amount, net charge, then reaction coordinates. Add equilibrium/rate equation only after the bookkeeping. Conservation is not a rate or equilibrium criterion."
 ],
 [
  "Mole concept & stoichiometry",
  "Choose a calculation basis",
  [],
  "Mass percent → take 100 g; mole fraction → 1 mol mixture; volume percent of ideal gas → 100 L at common T,P; density → 1 L solution. If total mass is later supplied, scale the result. This turns ratios into actual amounts without requiring a conversion mnemonic."
 ],
 [
  "Mole concept & stoichiometry",
  "Translate verbal constraints into independent equations",
  [],
  "Count unknowns and independent equations. Element balances, electrical neutrality, known total mass/volume and equilibrium expressions are separate constraints. Avoid using the same equation in two different forms as two constraints."
 ],
 [
  "Mole concept & stoichiometry",
  "Units-first calculator check",
  [
   "R=8.31446\\ \\mathrm{J\\,mol^{-1}K^{-1}}",
   "R=0.082057\\ \\mathrm{L\\,atm\\,mol^{-1}K^{-1}}",
   "R=0.083145\\ \\mathrm{L\\,bar\\,mol^{-1}K^{-1}}"
  ],
  "Match the pressure and volume units in PV=nRT; match energy units in Arrhenius or Nernst. 1000 J = 1 kJ; 1 L = 1000 cm³. Use kelvin for absolute temperature, temperature differences can be in K or °C."
 ],
 [
  "Mole concept & stoichiometry",
  "Logarithm anchors for mental arithmetic",
  [
   "\\log 2\\simeq0.3010,\\quad\\log 3\\simeq0.4771,\\quad\\log 5\\simeq0.6990",
   "\\ln x=2.302585\\log_{10}x",
   "\\log(10^a b)=a+\\log b"
  ],
  "Directly use these for pH, Nernst and first-order clocks. If x is between 1 and 10, its common log is between 0 and 1; sign errors become easy to catch."
 ],
 [
  "Mole concept & stoichiometry",
  "Small-change approximation audit",
  [
   "(1+\\epsilon)^m\\approx1+m\\epsilon",
   "\\ln(1+\\epsilon)\\approx\\epsilon\\quad(|\\epsilon|\\ll1)"
  ],
  "After solving using small x, substitute back into the original denominator. For a 5% ionization rule, check computed x/C ≤ 0.05; if not, solve exactly. Do not apply the log approximation at ε near −1."
 ],
 [
  "Mole concept & stoichiometry",
  "Physical root selection",
  [
   "n_i=n_{i,0}+\\nu_i\\xi\\ge0",
   "0\\le\\alpha\\le1"
  ],
  "Reject mathematical roots producing negative moles, concentrations or physically impossible degree of dissociation. An answer that violates a balance is wrong even if its quadratic algebra seems correct."
 ],
 [
  "Mole concept & stoichiometry",
  "Limiting-case check across chapters",
  [],
  "Before calculating, push an input to an extreme: reaction fraction at t=0; van't Hoff factor at zero dissociation; concentration cell at equal concentrations; acid pH at extreme dilution. Check whether your formula gives the expected behavior."
 ],
 [
  "Practical chemistry & salt analysis",
  "Calorimeter calibration from hot and cold water",
  [
   "C_{\\rm cal}=\\frac{m_hc(T_h-T_f)-m_cc(T_f-T_c)}{T_f-T_c}"
  ],
  "Assume insulated mixing, negligible evaporation, constant water specific heat, and calorimeter initially at cold-water temperature. Calibration estimates heat capacity in J/K, not specific heat."
 ],
 [
  "Practical chemistry & salt analysis",
  "Water equivalent of a calorimeter",
  [
   "W=\\frac{C_{\\rm cal}}{c_{\\rm water}}",
   "q_{\\rm surr}=(m+W)c_{\\rm water}\\Delta T"
  ],
  "Equivalent water mass W makes the instrument thermal capacity easier to include. Do not count both W and C_cal in the same heat balance."
 ],
 [
  "Practical chemistry & salt analysis",
  "Enthalpy of solution: experimental basis",
  [
   "q_{\\rm soln}=(m_{\\rm soln}c_p+C_{\\rm cal})\\Delta T",
   "\\Delta_{\\rm sol}H=-\\frac{q_{\\rm soln}}{n_{\\rm salt}}"
  ],
  "At constant pressure, choose dry salt mass and correct molar mass of hydrated or anhydrous sample. Include the total solution mass when using solution specific heat. Rising temperature means exothermic dissolution. Report molar enthalpy for the experimental concentration."
 ],
 [
  "Practical chemistry & salt analysis",
  "CuSO4 hydration by two dissolution runs",
  [
   "\\Delta H_{\\rm hyd,solid}=\\Delta H_{\\rm sol,anhyd}-\\Delta H_{\\rm sol,hydrate}"
  ],
  "Both dissolution paths must end in identical solution state and amount of water must be adjusted by five moles per mole CuSO₄·5H₂O. This is Hess law for solid hydration, not gaseous-ion hydration enthalpy."
 ],
 [
  "Practical chemistry & salt analysis",
  "Heat loss and temperature extrapolation",
  [],
  "Plot measured temperature versus time, use pre- and post-mixing trends to estimate the temperature change at the mixing time. Heat exchange with the surroundings reduces the measured magnitude for an exothermic run; extrapolation only approximately corrects."
 ],
 [
  "Practical chemistry & salt analysis",
  "Strong acid–base neutralization: denominator",
  [
   "\\ce{H+(aq) + OH-(aq) -> H2O(l)}",
   "n(\\ce{H2O})=\\min(n_{\\ce{H+}},n_{\\ce{OH-}})",
   "\\Delta H_{\\rm neut}=\\frac{q_{\\rm rxn}}{n(\\ce{H2O})}"
  ],
  "Per mole water formed, not per mole total reactants. For dilute strong acid and base near room temperature this is roughly −57 kJ/mol; weak acid/base ionization and dilution heats change observed result."
 ],
 [
  "Practical chemistry & salt analysis",
  "Equal-mole neutralization from unequal temperatures",
  [
   "T_0=\\frac{C_A T_A+C_B T_B}{C_A+C_B}",
   "q_{\\rm soln}=(C_A+C_B)(T_f-T_0)"
  ],
  "If calorimeter is initially at another temperature, add its heat balance separately. Use thermal capacities C=mc for reactant solutions; simple average is valid only when capacities equal. Neglect heat of mixing other than neutralization."
 ],
 [
  "Practical chemistry & salt analysis",
  "Iodine clock · threshold stoichiometry",
  [
   "\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}",
   "n_{\\ce{I2},\\rm threshold}=\\tfrac12n_{\\ce{S2O3^2-},0}",
   "\\bar r_{\\ce{I2}}\\simeq\\frac{n_{\\ce{S2O3^2-},0}}{2Vt_{\\rm blue}}"
  ],
  "Blue starch–iodine colour appears after thiosulfate is consumed. For a small threshold, average rate estimates initial rate. Changed thiosulfate amount or total volume invalidates simple 1/t comparison."
 ],
 [
  "Practical chemistry & salt analysis",
  "Iodine clock · concentration and dilution",
  [
   "[\\ce{I-}]_0=\\frac{C_{\\rm stock}V_{\\rm stock}}{V_{\\rm mix}}",
   "m=\\frac{\\ln(t_1/t_2)}{\\ln(C_2/C_1)}"
  ],
  "Keep peroxide, acid, temperature, thiosulfate threshold per volume and other conditions constant when finding iodide order. Concentrations must be those after mixing, not labels on stock flasks."
 ],
 [
  "Practical chemistry & salt analysis",
  "Iodine clock · endpoint meaning",
  [],
  "Starch detects iodine/polyiodide, not peroxide itself. Blue appearance is an indicator threshold, not complete consumption of peroxide. A faster reaction reaches the same tiny threshold sooner."
 ],
 [
  "Practical chemistry & salt analysis",
  "Lyophilic and lyophobic sol preparation",
  [],
  "Lyophilic sols form readily through solvent affinity, e.g. starch in water. Lyophobic sols need dispersion or condensation, e.g. Fe(OH)₃ sol from controlled hydrolysis of dilute ferric chloride. Do not equate colloid preparation with making a molecular true solution."
 ],
 [
  "Practical chemistry & salt analysis",
  "Particle size and Tyndall effect",
  [],
  "A true solution usually does not make a visible light beam; colloidal dispersed particles scatter light. Suspension may settle and also scatter, so Tyndall effect alone is not sufficient classification. Colloidal particle sizes conventionally about 1–1000 nm."
 ],
 [
  "Practical chemistry & salt analysis",
  "Electrophoresis, peptization and coagulation",
  [],
  "Charged sol particles migrate toward the oppositely charged electrode; adsorbed ions can stabilize repulsion. Adding suitable electrolyte may convert precipitate to sol (peptization), while sufficient counterions can coagulate a sol. These depend on surface chemistry."
 ],
 [
  "Practical chemistry & salt analysis",
  "Counter-ion valence and coagulation",
  [],
  "For a given lyophobic sol and comparable ions, oppositely charged ions with greater charge often have much stronger coagulating power (Hardy–Schulze rule). Specific adsorption and concentration matter, so do not treat it as an exact universal exponent."
 ],
 [
  "Practical chemistry & salt analysis",
  "Dialysis of a sol",
  [],
  "Small ions diffuse through a semipermeable membrane, colloidal dispersed particles remain. Replacing outside solvent maintains the gradient. Dialysis purifies a sol; dialysis is different from ordinary filter-paper separation."
 ],
 [
  "Practical chemistry & salt analysis",
  "Crystallization · mass balance and hydration",
  [
   "n_{\\rm crystal}=\\xi,\\quad n_{\\rm solute,liq}=n_{\\rm solute,start}-\\xi",
   "m_{\\rm crystal}=\\xi M_{\\rm hydrate}"
  ],
  "Water incorporated into hydrate is removed from the liquid solvent pool. If crystals are anhydrous, only solute is removed. Use solubility at final temperature per mass of remaining solvent."
 ],
 [
  "Practical chemistry & salt analysis",
  "Mohr salt: why acidified solution is used",
  [],
  "Fe²⁺ can oxidize in air, and salts hydrolyze. Acidic conditions during quantitative work reduce hydrolysis and support the permanganate reduction to Mn²⁺. The double salt has one Fe²⁺ per formula unit."
 ],
 [
  "Practical chemistry & salt analysis",
  "Potash alum: double salt vs complex",
  [],
  "Potash alum gives K⁺, hydrated Al³⁺ and sulfate species in aqueous solution; the ions do not persist as one intact complex formula unit. A hydrate formula counts 12 waters of crystallization; dissolution chemistry differs from just a solid stoichiometry."
 ],
 [
  "Mole concept & stoichiometry",
  "Law of reciprocal proportions and Avogadro hypothesis",
  [],
  "When masses of two elements separately combine with a fixed mass of a third element, their mass ratio is the same or a simple whole-number multiple of the ratio in which they combine with each other, for defined compounds. Avogadro: equal ideal-gas volumes at equal T,P have equal numbers of molecules. Gas volume law concerns gas molecules, not atomic counts."
 ],
 [
  "Mole concept & stoichiometry",
  "Dalton postulates and modern limitations",
  [],
  "Atomic theory explains stoichiometry and fixed composition. Isotopes show atoms of one element need not have equal mass; nuclear reactions can change atoms; nonstoichiometric solids may depart from simple fixed integer formula. Chemical reactions conserve each element in a closed system, not number of molecules."
 ],
 [
  "Atomic structure",
  "Hydrogenic 2s wavefunction versus point density",
  [
   "\\psi_{2s}\\propto(2-x)e^{-x/2},\\quad x=Zr/a_0",
   "|\\psi_{2s}|^2\\propto(2-x)^2e^{-x}"
  ],
  "At x=2, both vanish (radial node). The signed function changes sign, the density never becomes negative. Normalize wavefunction and density separately when comparing graph shapes. Radial probability includes an additional x² shell weighting."
 ],
 [
  "Atomic structure",
  "Shapes of the three real p orbitals",
  [],
  "p_x, p_y and p_z point along the x, y and z axes respectively. Corresponding nodal planes are yz, xz and xy. Each orbital has two opposite-phase lobes, one angular node, and n−2 radial nodes. Lobes are probability isosurfaces, not hard boundaries."
 ],
 [
  "Atomic structure",
  "Shapes of the four cloverleaf d orbitals",
  [],
  "For real orbitals, d_xy lobes lie between x and y axes (nodal planes xz and yz); d_xz between x and z (nodal planes xy and yz); d_yz between y and z (nodal planes xy and xz); d_(x²−y²) lies along x and y axes (nodal planes x=±y). All have two angular nodes; n−3 radial nodes."
 ],
 [
  "Atomic structure",
  "Shape of d(z²) and angular nodal cones",
  [
   "Y_{20}\\propto3\\cos^2\\theta-1",
   "\\theta=\\cos^{-1}(1/\\sqrt3)\\simeq54.7^\\circ"
  ],
  "d(z²) has two same-phase lobes along z and an opposite-phase torus around the xy plane. Two angular nodal cones at θ≈54.7° and 125.3°; no simple nodal plane. The xy plane is not a node."
 ],
 [
  "Chemical bonding & molecular shape",
  "Bent versus pyramidal electron-domain geometry",
  [],
  "CH4, NH3 and H2O all have four central electron domains in the elementary VSEPR model. Actual molecular shapes consider atoms only; tetrahedral, trigonal pyramidal and bent respectively. Ideal 109.47°; NH3 about 107°, H2O about 104.5°."
 ],
 [
  "Chemical bonding & molecular shape",
  "Trigonal planar versus trigonal pyramidal",
  [],
  "Three electron domains with no lone pair: trigonal planar BF3, bond angles about 120°. Three bonds plus one lone pair: NH3, four domains and pyramidal geometry. Both have three bonded neighbours, so count lone pairs."
 ],
 [
  "Chemical bonding & molecular shape",
  "Trigonal bipyramid and seesaw geometry",
  [],
  "Five domains: axial positions have three 90° interactions, equatorial positions two. Lone pair prefers equatorial. SF4 has two axial bonds and two equatorial bonds with one equatorial lone pair. Real angles distort from 90°, 120°."
 ],
 [
  "Chemical bonding & molecular shape",
  "Octahedral and square-pyramidal geometry",
  [],
  "Six domains: four equatorial positions in a square and two axial. BrF5 has one axial position occupied by a lone pair; XeF4 has two mutually trans lone pairs, leaving four coplanar bonds. Electron-pair geometry remains octahedral."
 ]
];
const physicalMethods = [
 [
  "Redox & electrochemistry",
  "Method",
  "Use product to choose permanganate equivalents",
  "A 0.040 mol sample of MnO₄⁻ becomes MnO₂. How many moles of electrons does it accept?",
  "Mn decreases from +7 to +4, so each Mn accepts three electrons.",
  "0.040 × 3 = 0.120 mol e⁻.",
  "Do not use acidic Mn²⁺ factor 5 when product is MnO₂.",
  "Write the neutral/basic half reaction and read the electron coefficient."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Mixed-valence oxidation budget",
  "How much MnO₄⁻ in acidic medium is needed to oxidize 0.050 mol Fe₃O₄ entirely to Fe³⁺?",
  "Fe₃O₄ contains one Fe²⁺ and two Fe³⁺ per unit. Complete oxidation removes 1 mol e⁻ per mol formula unit.",
  "0.050/5 = 0.010 mol MnO₄⁻, assuming Fe₃O₄ dissolves and reaction goes to completion.",
  "Average ON 8/3 multiplied by three Fe atoms gives the same result.",
  "Use 3 × (3 − 8/3) = 1 electron per unit."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Sulfur product controls reducing capacity",
  "What mass of Na₂S₂O₃·5H₂O (M=248) is needed for 0.010 mol I₂?",
  "Iodine receives 2e⁻; one thiosulfate gives one electron on forming tetrathionate.",
  "0.020 mol × 248 = 4.96 g.",
  "Do not use anhydrous molar mass or sulfate oxidation count.",
  "Direct mole ratio I₂:thiosulfate = 1:2."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Dilute solution conductivity conversion",
  "A 0.020 M electrolyte has conductivity 0.250 S/m. Calculate molar conductivity in S cm²/mol.",
  "Convert 0.250 S/m to 0.00250 S/cm, then molar conductivity = 1000κ/C.",
  "125 S cm²/mol.",
  "Using 0.250 with mol/L expression introduces factor 100 error.",
  "In SI, 0.250/20=0.01250 S m²/mol, multiply by 10⁴."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Calibrate first, then infer unknown conductivity",
  "A standard solution with κ=0.0100 S/cm gives R=120 Ω. Unknown gives R=300 Ω in same cell. Find its κ.",
  "Cell constant = κR = 1.20 cm⁻¹. Then κ=K/R.",
  "1.20/300 = 0.00400 S/cm.",
  "Same cell geometry and ideally same temperature.",
  "Ratio: κ₂/κ₁=R₁/R₂=120/300."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Infer weak acid strength from conductance",
  "A 0.10 M monoprotic weak acid has Λ=8 and Λ°=400 S cm²/mol. Estimate Ka.",
  "Ionized fraction ≈ 8/400=0.020. Apply Ostwald relation.",
  "Ka≈0.10×0.020²/0.980=4.08×10⁻⁵.",
  "Neglect water conductivity and activity corrections; approximation poor at high ionic strength.",
  "If alpha small, first estimate 4×10⁻⁵."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Molar solubility from background-corrected conductance",
  "A saturated AgCl solution has κ=2.0 µS/cm and water 0.4 µS/cm. If Λ°=140 S cm²/mol, estimate Ksp.",
  "Solvent-subtracted κ=1.6×10⁻⁶ S/cm. Convert to molar solubility; AgCl is 1:1.",
  "s≈1.14×10⁻⁵ M and Ksp≈1.31×10⁻¹⁰.",
  "Assumes dilute ideal solution, no hydrolysis or common ion.",
  "For 2:1 salts use Ksp=4s³, not s²."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Electrode made less noble by ion dilution",
  "At 298 K, how much does Cu²⁺/Cu reduction potential change when Cu²⁺ activity falls by 10³?",
  "Two electrons and metal solid unit activity: ΔE=0.05916/2×log(a₂/a₁).",
  "ΔE=−0.0887 V.",
  "Standard potential remains unchanged; only actual potential changes.",
  "Tenfold dilution gives −29.58 mV; three decades give −88.74 mV."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Locate concentration-cell anode for chloride electrodes",
  "Two Ag/AgCl electrodes face 0.01 and 1.0 M chloride at 298 K. Which side is anode in ideal solution?",
  "For AgCl(s)+e⁻→Ag+Cl⁻, E=E°−0.05916 log aCl. High chloride means lower reduction potential.",
  "1.0 M side is anode; E≈0.118 V.",
  "At 1 M ideal activity assumption is artificial; negligible liquid junction potential assumed.",
  "Follow physical trend: anode consumes chloride in reverse half-reaction."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "pH comparison without electrode potentials",
  "Equal-H₂-pressure hydrogen electrodes face pH 3 and pH 8 solutions. Find ideal cell EMF at 298 K.",
  "E is proportional to negative pH. pH 3 electrode has higher reduction potential; subtract.",
  "0.05916×(8−3)=0.296 V; pH 8 is anode.",
  "Other dissolved species should not participate significantly; ignore junction potential.",
  "Five pH units × one 59.16 mV step."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Find Ksp without separate solubility experiment",
  "Given E°(Ag⁺/Ag)=0.800 V and E°(AgCl/Ag)=0.222 V at 298 K, estimate Ksp(AgCl).",
  "Subtract potentials using Gibbs addition for dissolution plus Ag⁺ reduction.",
  "log Ksp=(0.222−0.800)/0.05916≈−9.77, Ksp≈1.7×10⁻¹⁰.",
  "Activity-based thermodynamic Ksp; standard states consistent.",
  "Reverse AgCl reduction and combine with Ag⁺ reduction to obtain precipitation potential."
 ],
 [
  "Redox & electrochemistry",
  "Exception",
  "Voltage does not scale with balanced equation",
  "If the net cell reaction is multiplied by 3, what changes?",
  "Both ΔG° and transferred electron count triple. E°=−ΔG°/(nF).",
  "E° same; ΔG° triples; K becomes K³.",
  "Do not multiply electrode potential like enthalpy.",
  "Check Nernst: log Q triples and n triples, ratio unchanged."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Triangle current pulse charge",
  "Electrolysis current ramps linearly from zero to 4 A over 100 s. How much Ag deposits at 100% efficiency (M=108)?",
  "Charge is area under I–t, ½×100×4=200 C. One electron per Ag.",
  "m=108×200/96485≈0.224 g.",
  "Using 4 A for all 100 s doubles the answer.",
  "Mean current=2 A over 100 s."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Plate thickness and exposed area",
  "A 0.010 mol deposit of metal M=64 g/mol, density 8 g/cm³, covers 20 cm² total. Find mean thickness.",
  "Volume 0.64/8=0.080 cm³; divide by total area.",
  "d=0.0040 cm = 40 μm.",
  "Only uniform nonporous layer; include both surfaces if both exposed.",
  "Work from mass per unit area directly."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Current efficiency from observed mass",
  "A Cu²⁺ cell passes 1930 C but deposits 0.508 g Cu (M=63.5). Find applied charge efficiency.",
  "Ideal m=63.5×1930/(2×96485)≈0.635 g. Efficiency actual/ideal.",
  "80.0% approximately.",
  "Missing cathodic current could go to H₂ or other reductions; not all to copper.",
  "Cu electron demand 2×0.508/63.5=0.016 mol, total ≈0.020 mol."
 ],
 [
  "Redox & electrochemistry",
  "Exception",
  "Inert anode and active anode are not interchangeable",
  "Why does electrolysis of CuSO₄ with Cu electrodes behave differently from Pt electrodes?",
  "Cu anode dissolves to replace deposited copper; Pt anode largely oxidizes water in usual model.",
  "With Pt, Cu²⁺ decreases and H⁺ increases; with copper, Cu²⁺ roughly steady under ideal equal efficiencies.",
  "Anode material, concentration and electrode conditions determine actual outcomes.",
  "Balance anode and cathode electron stoichiometry for each arrangement."
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Battery amp-hours to limiting material",
  "An ideal lead accumulator cell delivers 5.0 Ah. How many moles Pb at anode convert to PbSO₄?",
  "Convert 5×3600=18000 C; each Pb oxidized delivers 2e⁻.",
  "18,000/(2×96485)=0.0933 mol Pb.",
  "Actual battery capacity depends on utilization, cutoff voltage and rate.",
  "First find electron amount 0.1866 mol, halve."
 ],
 [
  "Redox & electrochemistry",
  "Exception",
  "Strong oxidizer by E° does not guarantee observed speed",
  "Does positive predicted Ecell guarantee immediate reaction on mixing?",
  "E derives from free energy, not activation barrier. Passivation and overpotential can inhibit reaction.",
  "Positive E predicts thermodynamic feasibility, not rate.",
  "Use actual activities and an appropriate electrode couple; kinetics separate.",
  "Compare diamond-to-graphite thermodynamics versus rate as analogy."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Separate normalized and disappearance k",
  "For an elementary 2A→P step with r=k[A]²=0.020 M/s and [A]=0.10 M, find k and instantaneous −d[A]/dt.",
  "Normalized r is ½ of disappearance rate. Compute k from given definition.",
  "k=2.0 M⁻¹ s⁻¹; disappearance 0.040 M/s.",
  "If integrated equation uses disappearance k, its coefficient is 2k=4.0 M⁻¹ s⁻¹.",
  "Count A molecules consumed per elementary reaction event."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Extract two orders when both reactants change",
  "Doubling A and B together makes rate 8×; tripling A and B together makes rate 27×. Are individual orders determined?",
  "Both observations only constrain m+n=3.",
  "No; m=1,n=2 or m=3,n=0 satisfy both.",
  "Need independent concentration-ratio trials, not simply more trials along same scaling line.",
  "Write log equations and notice their coefficient rows are proportional."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Solve two independent rate ratios",
  "For r=k[A]^m[B]^n, doubling A and halving B gives unchanged rate. Doubling A and multiplying B by four gives rate ×8. Find m,n.",
  "First ratio 2^(m−n)=1, second 2^(m+2n)=8.",
  "m=n=1.",
  "Assume same rate law and temperature. Fractional/negative orders would also be valid mathematically.",
  "Subtract the two exponent equations: 3n=3."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Use half-life scaling beyond first order (extension)",
  "A single-power reaction has half-life 6 min at 0.10 M and 3 min at 0.20 M. Find order and disappearance coefficient.",
  "Ratio 1/2=2^(1−n), giving n=2. For second order t½=1/(kC₀).",
  "k=1/(6×0.10)=1.67 M⁻¹ min⁻¹.",
  "Only if one-variable power law same over both trials.",
  "Doubling C₀ doubles inverse half-life, so rate is quadratic."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Count successive half-lives (extension)",
  "A one-variable second-order reaction takes 8 min to fall from C₀ to C₀/2. How long from C₀ to C₀/8?",
  "Successive intervals are 8,16,32 min.",
  "Total 56 min.",
  "Second-order half-life doubles after each halving; first-order would take only 24 min.",
  "For 1/C vs t, increase from 1/C₀ to 8/C₀ is seven initial half-life increments."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Unknown k from a first-order graph",
  "For log₁₀[A] vs time in seconds the slope is −0.0200 s⁻¹. Determine k and half-life.",
  "k=−2.303×slope. Then t½=ln2/k.",
  "k≈0.0461 s⁻¹, t½≈15.05 s.",
  "For an ln plot the factor 2.303 is absent.",
  "A drop of log₁₀2=0.301 takes 0.301/0.020=15.05 s."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Use titre gap rather than raw titre",
  "During ester hydrolysis equal aliquot titres are V₀=8.0, V₁₀=23.0 and V∞=38.0 mL. Find pseudo-first-order half-life.",
  "Remaining gaps are 30 and 15 mL, exactly half.",
  "10 min.",
  "Acid catalyst contribution does not vanish in raw titre; subtract V∞.",
  "k=ln(30/15)/10."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Rotation crosses zero, still first order",
  "Optical rotation changes from +30° to −5° with final −40°. What fraction of reactant remains?",
  "Use signed rotation gap: (αt−α∞)/(α₀−α∞).",
  "35/70 = 1/2.",
  "Optical rotation zero can occur before reaction completion; angle not concentration alone.",
  "Extent=(30−(−5))/(30−(−40))=0.5."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Total pressure with two gaseous product moles",
  "Pure A(g)→B(g)+C(g) at fixed T,V starts 300 torr. At 10 min total pressure is 450 torr. Find first-order half-life.",
  "P∞=600, so gaps 300 and 150 torr => half reactant remains.",
  "10 min.",
  "P_A at t is 150 torr, not 450 torr.",
  "Reaction progress increases total pressure by 150 torr, so consumes same 150 torr of A partial pressure."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Gas contraction and pressure gap",
  "Pure 2A(g)→B(g) starts 600 torr; after 10 min total P=450 torr. Find fraction of A remaining.",
  "P∞=300 torr. Remaining fraction=(P∞−Pt)/(P∞−P₀)=−150/−300.",
  "0.50.",
  "Pressure decreases; don't swap one gap sign without the other.",
  "A consumed partial pressure=2×(600−450)=300 torr; remaining 300/600."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Remove inert gas from initial reactant pressure",
  "An ideal rigid vessel initially contains A at 200 torr and inert at 500 torr. A→2B. Total pressure reaches 800 torr. Find fraction A consumed.",
  "Total increase 100 torr, equals A partial pressure consumed; initial A only 200.",
  "0.50.",
  "Do not divide by total initial pressure 700 torr.",
  "Final total pressure 900 torr; halfway gap 100/200."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Arrhenius slope scaling",
  "A plot of ln k versus 1000/T has slope −6.0. Estimate Ea (R=8.314 J mol⁻¹ K⁻¹).",
  "Because x=1000/T, slope=−Ea/(1000R).",
  "Ea=6×1000×8.314≈49.9 kJ/mol.",
  "If y is log₁₀k, include factor 2.303 as well.",
  "Read axis coordinates: Δ(1/T)=Δx/1000."
 ],
 [
  "Chemical kinetics",
  "Method",
  "First order through two temperatures",
  "A first-order substance spends 10 min at k=0.030 min⁻¹ then 20 min at k=0.020 min⁻¹. Fraction remaining?",
  "Accumulate exponents: 0.030×10 +0.020×20=0.70.",
  "e^(−0.70)≈0.497.",
  "Apply first-order only; averaging k must be time weighted if using an equivalent constant.",
  "Multiply survival fractions e^−0.30 and e^−0.40."
 ],
 [
  "Chemical kinetics",
  "Exception",
  "Doubling temperature is not doubling rate",
  "If Celsius temperature doubles from 20 to 40 °C, can k₂/k₁ be inferred without Ea?",
  "Arrhenius involves reciprocal Kelvin temperatures and activation energy, not a Celsius ratio.",
  "No. Need Ea and frequency-factor assumptions or direct rate data.",
  "Rule of thumb near room temperature not a universal law.",
  "Use 293.15 and 313.15 K; unknown Ea remains."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Pseudo-first-order rate under changed excess",
  "For r=k[A][B]², excess B is tripled. How does observed first-order constant in A change?",
  "kobs=k[B]² when B stays almost constant over run.",
  "It increases ninefold; half-life falls to one ninth.",
  "Not valid if B is significantly depleted or mechanism changes.",
  "Take ratio of rates at same A; 3²=9."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Consecutive first-order equal rate constants (extension)",
  "For A→B→C with k₁=k₂=0.20 min⁻¹ and only A initially, when does B peak?",
  "At equal constants peak condition tmax=1/k.",
  "5 min; Bmax=A₀/e≈0.368A₀.",
  "Parallel fixed product ratio doesn't apply to consecutive mechanism.",
  "Differentiate B=A₀kt exp(−kt)."
 ],
 [
  "Chemical kinetics",
  "Exception",
  "Reversible first-order half-life (extension)",
  "A reversible A⇌B equilibrium leaves 70% A. Does A ever reach half its starting concentration when initially pure A?",
  "It monotonically approaches 0.70A₀; exponential relaxation refers to gap to equilibrium.",
  "No finite time; even infinite-time equilibrium remains above half.",
  "Relaxation half-life measures half the distance toward equilibrium, not half of initial amount.",
  "After one relaxation half-life, A=0.85A₀."
 ],
 [
  "Chemical kinetics",
  "Method",
  "Mechanism intermediate: keep units consistent (extension)",
  "Fast A+B⇌I followed by slow I→P. If K=[I]/([A][B]), what overall rate and units for k₂K?",
  " Substitute [I]=K[A][B] into rate=k₂[I].",
  "r=k₂K[A][B], k₂K has units M⁻¹ s⁻¹ in concentration convention.",
  "Use K based on concentrations here; thermodynamic dimensionless K needs standard concentrations.",
  "Mechanism predicts observed second-order under pre-equilibrium condition."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Scale aliquot before finding purity",
  "A 1.00 g impure Mohr salt sample is dissolved to 250 mL. A 25.0 mL aliquot consumes 4.00 mL 0.0100 M acidified KMnO₄. Find mass percent salt (M=392).",
  "MnO₄⁻ moles per aliquot 4.00×10⁻⁵; Fe²⁺ moles five times, whole flask ten times.",
  "Whole salt 0.00200 mol =0.784 g, purity 78.4%.",
  "Only if other sample material does not consume titrant and Fe²⁺ remains unoxidized before analysis.",
  "Convert reaction equivalents in aliquot then multiply by 10."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Choose hydrated primary-standard mass",
  "What mass of oxalic acid dihydrate (M=126) gives 100 mL of 0.100 N reducing solution?",
  "Acidic oxidation to CO₂: equivalent mass 126/2=63 g/eq.",
  "0.100×0.100×63=0.630 g.",
  "Anhydrous acid would give different mass; know actual formula.",
  "Target 0.0500 M×0.100 L×126=0.630 g."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Back titration of insoluble carbonate",
  "A sample receives 50.0 mL of 0.200 M HCl in excess; leftover acid needs 20.0 mL of 0.100 M NaOH. Find CaCO₃ amount if sole acid consumer.",
  "Initial HCl 0.0100 mol; excess 0.00200 mol; reacted 0.00800 mol. Two HCl per CaCO₃.",
  "0.00400 mol, approximately 0.400 g CaCO₃.",
  "Assumes CO₂ does not create additional base consumption during back titration (e.g. removed).",
  "Work in millimoles: (10−2)/2=4 mmol."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Iodometric copper estimate",
  "An iodometric sample consumes 15.0 mL of 0.100 M thiosulfate. Find Cu²⁺ moles, all iodine solely from copper.",
  "For 2Cu²⁺→1 I₂ and 1 I₂→2 thiosulfate, net 1:1.",
  "1.50×10⁻³ mol Cu²⁺.",
  "Assume complete reaction and no iodine losses or other oxidizers.",
  "Eliminate I₂ as intermediate by multiplying balanced half reactions."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Double-indicator carbonate/NaOH mixture (extension)",
  "25 mL alkaline mixture has phenolphthalein titre 15 mL and total methyl-orange titre 20 mL with 0.100 M HCl. Assuming Na₂CO₃ + NaOH, find moles.",
  "Phenolphthalein: OH + CO₃; methyl-orange: OH + 2CO₃. Subtract equations.",
  "CO₃=0.00050 mol, OH=0.00100 mol per aliquot.",
  "VM must be total titre from start, not additional volume after first endpoint.",
  "Use millimoles VP=1.5, VM=2.0."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Double-indicator carbonate/bicarbonate mixture (extension)",
  "VP=10 mL and total VM=30 mL of 0.100 M HCl. Assuming carbonate+bicarbonate only, find each ion amount in aliquot.",
  "VP represents carbonate's first proton. VM−2VP represents initial bicarbonate.",
  "CO₃=1.00 mmol, HCO₃=1.00 mmol.",
  "If VP > VM/2, this candidate mixture would give negative bicarbonate and is inconsistent.",
  "Write x=VP×Ca and 2x+y=VM×Ca."
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "Equivalent pH is not always neutral",
  "For ethanoic acid titrated with NaOH at 25 °C, is methyl orange well suited simply because acid is present?",
  "Equivalence contains acetate, a weak base, so pH>7. Need indicator transition in steep jump.",
  "Phenolphthalein usually suitable at ordinary lab concentrations; methyl orange typically changes too early.",
  "Very dilute solutions may have insufficient pH jump for reliable indicator.",
  "Sketch pH curve near equivalence, then choose transition range."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Correct conductance for volume increase",
  "Conductance at V₀=100 mL after adding 20 mL titrant is 4.0 mS. Find approximate dilution-corrected value.",
  "Correct by (V₀+Vt)/V₀, 1.20.",
  "4.8 mS.",
  "Approximate correction assuming conductivity roughly linear in ion concentrations; high ionic strength deviations possible.",
  "Equivalent corrected concentration rescales all dissolved species to initial volume."
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "End point after first drop is not exact equivalence",
  "A titration gives an initial reading of 0.30 mL and pale pink final at 20.85 mL. Is 20.85 mL the delivered volume?",
  "Subtract initial from final.",
  "20.55 mL endpoint volume; true equivalence may differ slightly.",
  "Endpoint indicator reveals a small excess, not exact equality necessarily.",
  "Track two reading uncertainties, not one."
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Percent stock: choose 100 g or 1 L",
  "A 20% w/w NaOH solution has density 1.20 g/mL. Find molarity and molality.",
  "1 L basis for molarity; 100 g basis for molality.",
  "1 L mass=1200 g, solute=240 g=6 mol, so 6 M. In 100 g solution, 0.5 mol in 0.080 kg water gives 6.25 m.",
  "Density of solution, not solvent. NaOH M=40 g/mol.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Convert between fractional bases",
  "An ideal solution contains 0.20 mole fraction ethanol (M=46) in water (M=18). Find ethanol mass percent.",
  "Use 1 mol total as basis.",
  "Ethanol mass=9.2 g, water=14.4 g. % w/w=100(9.2/23.6)=39.0%.",
  "Mole percent is not mass percent.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Gas component Henry-law comparison",
  "Gas A has K_H=100 bar and y_A=0.2; B has K_H=400 bar and y_B=0.8. Compare dissolved mole fractions at P=1 bar.",
  "Compute each partial pressure divided by its own Henry constant.",
  "x_A=0.002 and x_B=0.002; equal dissolved mole fractions.",
  "Assumes dilute ideal gas dissolution and p=K_H x convention.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Solubility crystallization with evaporation",
  "100 g water dissolves 50 g salt at high T. It is cooled to a temperature with solubility 30 g/100 g water after 10 g water evaporates. Find anhydrous crystals.",
  "The final solvent is 90 g, not 100 g.",
  "Dissolved mass=27 g; crystallized mass=50−27=23 g.",
  "Assume equilibrium, no hydrated crystals and no salt lost.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Raoult and dew pressure are different",
  "Pure liquid pressures are 100 and 25 torr. Find bubble pressure of equimolar liquid and dew pressure of equimolar vapour.",
  "Insert 0.5 as x for bubble; insert 0.5 as y for dew.",
  "Bubble=62.5 torr; dew=1/(0.5/100+0.5/25)=40 torr.",
  "Same nominal composition in different phases has different boundary pressure.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Extension · Vapour–liquid tie-line calculation",
  "At a fixed T,P an ideal binary mixture has x_A=0.25, y_A=0.75, z_A=0.40. What fraction of total moles is vapour?",
  "Use overall A conservation.",
  "β=(0.40−0.25)/(0.75−0.25)=0.30.",
  "Coexisting x,y given. z must lie between them.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Exception",
  "Azeotrope cannot be purified by ordinary fractionation",
  "Does repeated evaporation always yield pure alcohol from aqueous ethanol?",
  "Only non-azeotropic mixtures with continued vapour enrichment allow the simple repeated-condensation argument.",
  "At an azeotrope x=y, enrichment stops; ethanol–water shows a minimum-boiling azeotrope.",
  "Azeotropic composition depends on pressure; special separation techniques are distinct from ordinary distillation.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Recover association from apparent mass",
  "A compound with true M=60 g/mol gives apparent M=100 g/mol in benzene under a dimer model. Find association degree.",
  "i=M_true/M_app=0.60. For dimers i=1−α/2.",
  "α=0.80 or 80%. From 100 units: 20 singles+40 dimers=60 particles.",
  "Assumes ideal dilute dimerization only.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Determine degree from particle effect",
  "A 0.10 m MX2 solution freezes 0.465 K below pure water (Kf=1.86 K kg/mol). Estimate dissociation degree.",
  "i=0.465/(1.86×0.10)=2.5. One formula unit gives 3 ions at complete dissociation.",
  "α=(2.5−1)/(3−1)=0.75.",
  "Interpreting i entirely as dissociation is ideal model; ionic interactions can lower apparent i.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Exception",
  "Reject impossible van’t Hoff factor",
  "A claimed purely dimerizing solute has observed i=0.30. Can dimerization alone explain it?",
  "For 2 units to 1 dimer, even complete conversion halves the particle count.",
  "No. Minimum i=0.50. Need larger aggregation, nonideality or incorrect data/model.",
  "Do not report α>1 as a physical degree.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Freezing out pure solvent",
  "A solution has 0.1 mol nonvolatile solute in 0.5 kg water. If 0.3 kg pure ice freezes out, what is new ΔTf (Kf=1.86)?",
  "Solute moles stay fixed in residual liquid; solvent mass decreases.",
  "m=0.1/0.2=0.5 m; ΔTf≈0.93 K.",
  "Ideal dilute liquid assumed and solute not incorporated in ice.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Latent heat conversion trap",
  "For a solvent at normal boiling T=400 K and vaporization heat 200 J/g, find Kb.",
  "Use mass-specific expression directly.",
  "Kb=8.314×400²/(1000×200)=6.65 K kg/mol.",
  "Do not multiply by molar mass again; it already cancels.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Osmotic pressure and polymer molar mass",
  "0.2 g polymer in 100 mL has Π=0.0246 atm at 300 K. Estimate molar mass.",
  "Use R=0.082 L atm mol−1 K−1 and V=0.1 L.",
  "M=0.2×0.082×300/(0.0246×0.1)=2000 g/mol.",
  "Membrane retains polymer; no association and dilute ideal osmotic law.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Osmosis compensation pressure",
  "An ideal dilute solution has effective solute concentration 0.010 mol/L at 300 K. What pressure difference balances pure water?",
  "Set ΔP=Π=iCRT with effective concentration already incorporating i.",
  "Π=0.010×0.082×300=0.246 atm ≈24.9 kPa.",
  "Pressure applied on solution side; reverse-osmosis requires greater opposing pressure.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Exception",
  "Equal solute mass does not imply equal colligative shift",
  "Compare 18 g glucose and 18 g urea in 1 kg water, both non-electrolytes (M=180 and 60).",
  "Count moles, not grams.",
  "Glucose 0.1 mol, urea 0.3 mol, so urea gives 3 times ΔTf.",
  "Assume same solvent, negligible solute interactions.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Raise pressure by using reaction extent",
  "At fixed V,T pure A initially at 1 atm dissociates A⇌B+C. Final pressure is 1.4 atm. Find α and Kp.",
  "Pressure change at constant T,V equals extra gas moles; α=P/P0−1.",
  "α=0.4. pA=0.6 atm, pB=pC=0.4 atm. Conventional Kp=0.16/0.6=0.267 atm.",
  "Do not use final total pressure as P0.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "General coefficient dissociation: PCl5 model",
  "Pure PCl5 dissociates to PCl3 and Cl2 at total P=2 atm with Kp=0.5 atm. Find α.",
  "Use α²=Kp/(Kp+P).",
  "α=√(0.5/2.5)=0.447.",
  "Only pure initial PCl5, ideal gases; other products initially absent.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Distinct products and coefficient trap",
  "Pure A at equilibrium for A⇌2B has P=1 atm and α=0.5. Find conventional Kp.",
  "pA=(1−α)P/(1+α), pB=2αP/(1+α).",
  "pA=1/3 atm, pB=2/3 atm; Kp=4/3 atm.",
  "For A⇌B+C the Kp would differ by factor 4.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Convert an equilibrium constant across reactions",
  "K=16 for 2A⇌B. Find K for B/2⇌A.",
  "Reverse first gives 1/16; divide all coefficients by 2 takes square root.",
  "K=1/4.",
  "This is not division of K by 2.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "One-step quotient with products already present",
  "A⇌B+C has Kc=4 (conventional unit). At [A]=1, [B]=3, [C]=2 M, which way does it initially shift?",
  "Q=(3×2)/1=6; compare with K=4.",
  "Q>K, net reverse.",
  "A larger product concentration alone is insufficient when coefficients or all species differ.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Exact extent from unequal reactant concentrations",
  "A+B⇌C+D has Kc=1, initially A=2 M, B=3 M, products zero. Find product concentrations.",
  "At equilibrium x²=(2−x)(3−x), x² cancels.",
  "x=6/5=1.2 M, each product 1.2 M.",
  "Check x≤2 M and fixed volume.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Compute remaining mass under coexistence pressure",
  "CaCO3(s)⇌CaO(s)+CO2(g) gives equilibrium P=0.10 atm. At V=8.2 L, T=1000 K, initially evacuated, 0.05 mol CaCO3. How much remains?",
  "n_CO2=P V/(RT). Compare to initial carbonate.",
  "n=0.10×8.2/(0.082×1000)=0.010 mol. Carbonate remaining=0.040 mol.",
  "Both solids present; if carbonate <0.010 mol target pressure cannot be reached.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Exception",
  "Inert gas at constant volume does not shift ideal gas equilibrium",
  "A⇌2B initially at equilibrium. Add inert gas at fixed T,V. Does doubling total pressure reverse it?",
  "Use species partial pressure, p_i=n_iRT/V.",
  "No. Reactive partial pressures unchanged, so Q unchanged.",
  "At constant total pressure instead, addition expands volume and shifts toward larger gas-mole side.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Van’t Hoff slope reading",
  "ln K against 1/T has slope +2400 K. Estimate ΔH° and classify response to heating.",
  "Slope=−ΔH°/R.",
  "ΔH°≈−8.314×2400=−20.0 kJ/mol. Heating lowers K.",
  "Linear approximation needs roughly constant reaction enthalpy.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Exception",
  "K does not specify equilibrium concentrations by itself",
  "Kc=10^5 for A⇌B. Is [B]=10^5 M?",
  "K fixes ratio [B]/[A], while total material fixes absolute values.",
  "For total 0.1 M, B≈0.1 M, A≈10^-6 M.",
  "Large K favours products, not infinite amount or rapid kinetics.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Gibbs driving force from Q/K",
  "At 300 K, Q/K=0.01. Find sign and magnitude of ΔrG.",
  "RT ln(Q/K)=−RT ln100.",
  "≈−11.5 kJ/mol; forward spontaneous at present composition.",
  "This is actual reaction Gibbs energy, not standard ΔrG°.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Pressure equilibrium with both equal products",
  "A(s)⇌B(s)+C(g)+D(g), Kp=0.04 atm². Initially evacuated; both solids remain. Find total pressure.",
  "Stoichiometric gas amounts equal, so pC=pD=√Kp.",
  "Each 0.20 atm; Ptot=0.40 atm.",
  "Initial gas, inert gas or exhausted solid changes total pressure interpretation.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Signed equivalents solve strong mixture",
  "Mix 50 mL of 0.10 M HCl with 20 mL of 0.20 M NaOH at 25°C. Find pH.",
  "5 mmol acid, 4 mmol base; 1 mmol acid excess in 70 mL.",
  "[H+]=0.0143 M; pH≈1.85.",
  "Assume ideal additive volumes and complete strong-reagent neutralization.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Exception",
  "Water autoionization can dominate strong acid",
  "Find approximate pH of 10^-8 M HCl at 25°C. Is it 8?",
  "Use electroneutrality h=C+Kw/h rather than ignoring water.",
  "h=(10^-8+√(10^-16+4×10^-14))/2≈1.051×10^-7; pH≈6.98.",
  "Acid cannot make ideal pure water basic.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Weak acid approximation verification",
  "C=0.010 M, Ka=0.010. Is h≈√KaC accurate?",
  "The shortcut gives h=C, hence violates low-dissociation condition.",
  "Exact h=(−0.010+√0.0005)/2=0.00618 M, pH≈2.21.",
  "Ignore water only because h≫10^-7.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Common proton pool with added HCl",
  "A 0.10 M acetic acid (Ka=1.8×10^-5) solution contains 0.10 M HCl. Estimate acetate concentration.",
  "H0 dominates; x≈Ka C/H0.",
  "x≈1.8×10^-5 M; total h≈0.100018 M.",
  "If strong acid much lower, use exact quadratic.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Sulfuric acid noncomplete second step",
  "Treat H2SO4 0.10 M first dissociation complete, Ka2=0.012. Estimate [H+].",
  "Solve x(0.1+x)/(0.1−x)=0.012.",
  "x≈0.00985 M, h≈0.110 M, pH≈0.96.",
  "Concentration idealization; actual activities matter at 0.1 M.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Read acid fractions from pH minus pKa",
  "At pH 5.5, acid pKa=4.5. Find conjugate-base fraction.",
  "Ratio A−/HA=10^(1)=10.",
  "Base fraction 10/11≈90.9%.",
  "Ratio is concentration approximation; activities if nonideal.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Design buffer by partial neutralization",
  "Prepare a buffer at pH=pKa+0.30 starting from 30 mmol HA and adding NaOH. Approximate moles NaOH.",
  "r≈2.0. Need A−:HA=2:1 after stoichiometric reaction.",
  "20 mmol NaOH converts 20 mmol to A−, leaving 10 mmol HA.",
  "Dilution doesn't alter mole ratio; exact pH slight deviation near extremes.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Exception",
  "Extension · Same pH, different buffer capacity",
  "Two buffers have pH=pKa but total acid-family concentrations 0.10 M and 0.010 M. Are capacities per litre equal?",
  "At fixed pH, ideal acid-pair capacity proportional to total concentration.",
  "0.10 M buffer is about 10 times stronger per litre against small additions.",
  "Large additions may exhaust pair; include volume and water for precise capacity.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Choose titration regime from equivalence volumes",
  "Titrate 20 mL 0.10 M HA (Ka=10^-5) with 0.10 M NaOH. Find pH after 5, 10 and 15 mL.",
  "Equivalent base volume is 20 mL; all three interior buffer points.",
  "5 mL: pH≈4.52; 10 mL:5.00; 15 mL:5.48.",
  "At 0/20 mL use weak acid or salt hydrolysis; beyond 20 mL use excess base.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Acid–base indicator range selection",
  "For a weak acid/strong base titration with steep rise from pH 7.5 to 10.5, choose indicator range 3.1–4.4 or 8.2–10.0.",
  "Endpoint must lie in steep region near equivalence.",
  "8.2–10.0 is suitable; 3.1–4.4 changes too early.",
  "This decision depends on actual titration curve, concentration and required precision.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Compare salts with unequal ion powers",
  "Salt AX has Ksp=10^-8; BQ2 has Ksp=4×10^-12. Which has greater molar solubility in pure water?",
  "For AX s=√Ksp; for BQ2 s=(Ksp/4)^(1/3).",
  "Both s=10^-4 M despite different Ksp.",
  "Ignore ion hydrolysis and activities.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Common ion power loses or gains square root",
  "MX2 has Ksp=10^-12. Find s in 0.10 M X− and in 0.10 M M²+ separately.",
  "Write formula containing added common ion on correct species.",
  "In X−: s≈10^-12/(0.10)^2=10^-10 M. In M²+: s≈√(10^-12/0.4)=1.58×10^-6 M.",
  "Check approximations s≪C and no complexation.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "First precipitation pH threshold",
  "M(OH)2 has Ksp=10^-16 with dissolved free M²+=0.010 M. At 25°C, find precipitation-onset pH.",
  "[OH−]_crit=√(10^-16/10^-2)=10^-7 M.",
  "pOH=7, pH=7.",
  "At onset free concentration approximates initial value; after precipitation it changes.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Acid-driven dissolution scaling",
  "MX dissolves to M+ and X−; X− acid HX has Ka=10^-5. Compare s at pH 3 to the unprotonated estimate s0=√Ksp.",
  "At pH3, f_X=Ka/(Ka+h)=1/101.",
  "s=s0/√f_X=√101 s0≈10.05s0.",
  "pH held fixed, no complexation/other counterion effects.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Selectivity before second precipitate",
  "AX Ksp=10^-10, BX Ksp=10^-8; initial A and B both 0.01 M. At onset of BX, find fraction A remaining.",
  "X_threshold,B=10^-8/0.01=10^-6 M. A free=10^-10/10^-6.",
  "[A]=10^-4 M; 1% remains, 99% precipitated.",
  "Negligible dilution, no side reactions, both salts 1:1.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Precipitation with excess common ion",
  "Mix to final analytical 0.020 M A+ and 0.010 M X−; AX Ksp=10^-8. Approximate remaining X−.",
  "X− limiting. Precipitation leaves A+≈0.010 M.",
  "[X−]≈10^-8/0.010=10^-6 M.",
  "Not both ions equal. Verify correction tiny compared with 0.010 M A+.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Exception",
  "Hydrolysis is not dictated by cation charge sign alone",
  "Can NaHCO3 solution be basic despite bicarbonate containing H?",
  "HCO3− amphiprotic; compare adjacent carbonic acid pKas.",
  "With pKas≈6.35 and 10.33, sufficiently concentrated NaHCO3 gives pH~8.34.",
  "Average shortcut needs concentration sufficient and no CO2 exchange; open air can shift equilibrium.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Proton transfer from pKa difference",
  "For HA+B⇌A−+BH+ with pKa(HA)=5 and pKa(BH+)=9, find K and favored products.",
  "K=10^(9−5).",
  "K=10^4; forward substantially favoured.",
  "Not literally complete; exact extent also needs initial amounts.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Exception",
  "Salt pH is not independent of extreme dilution",
  "A dilute sodium acetate solution is diluted repeatedly. Does pH remain fixed?",
  "Salt hydrolysis depends on C; water eventually dominates.",
  "pH approaches pKw/2 from basic side for ideal conditions.",
  "The weak acid–weak base salt pH independence is itself an approximation; any salt solution diluted to zero approaches solvent neutrality.",
  ""
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Convert entity counts by one ledger",
  "How many protons and electrons are present in 0.25 mol of sulfate ions?",
  "Per formula unit Z sum from S and four O then adjust charge.",
  "Sulfate has 16+4×8=48 protons and 50 electrons. Totals 12Nₐ and 12.5Nₐ.",
  "Counting only valence electrons would be different; prompt says all electrons.",
  "Compute mole-equivalent counts before multiplying by Avogadro constant."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Recover isotope abundance algebraically",
  "An element has isotopes of masses 10 u and 11 u and mean 10.8 u. What is light isotope abundance?",
  "Average is distance-weighted. Use cross-difference.",
  "x₁=(11−10.8)/(11−10)=0.20, so 20%.",
  "Assume only two isotopes and exact stated masses.",
  "10x+11(1−x)=10.8 yields x=0.2."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Binomial isotopic molecular peak ratio",
  "Chlorine atoms are 75% light isotope and 25% heavy. Under random pairing, what are the three Cl₂ isotopologue probabilities?",
  "Pair independent atomic probabilities; mixed has two arrangements.",
  "0.75² : 2×0.75×0.25 : 0.25²=9:6:1.",
  "Mass spectrometric intensity proportionality assumes comparable detector response.",
  "Expand (3x+y)² and read coefficients."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Harmonic mean for equal gas masses",
  "Equal masses of ideal O₂ and N₂ mix. What is the mean molar mass?",
  "Choose 32 g of each or symbolic common mass m; divide total mass by total moles.",
  "M=2/(1/32+1/28)=29.87 g/mol.",
  "Not 30 g/mol; arithmetic mean applies equal moles.",
  "Compute mole fractions 7/15 O₂ and 8/15 N₂, then weight 32 and 28."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Derive gas dissociation using mole expansion",
  "At fixed T,V a pure gas A dissociates into two gaseous products and total pressure rises by 30%. Find degree of dissociation.",
  "Let starting moles n, reacted αn, products combined 2αn.",
  "n_f=n(1+α); P_f/P_i=1.30. Thus α=0.30.",
  "No inert gas initially; ideal gas and constant temperature required.",
  "If initial P₀, products each αP₀; A residual (1−α)P₀."
 ],
 [
  "Mole concept & stoichiometry",
  "Exception",
  "Apparent density direction under association",
  "Can dimerization of gas A lower its apparent molar mass below monomer mass?",
  "Association reduces number of particles at fixed total mass.",
  "M_app=M/(1−α/2)≥M; pure dimer gives 2M.",
  "Dissociation gives opposite direction; real gas nonideality can affect measured density independently.",
  ""
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Gas over water corrected oxygen moles",
  "Oxygen occupies 1.00 L at 300 K, total pressure 1 atm, water vapour pressure 0.035 atm. How many moles of dry oxygen?",
  "Dry pressure = total minus vapour pressure.",
  "n=0.965/(0.082057×300)≈0.0392 mol.",
  "Equal liquid levels or correctly given gas pressure assumed.",
  "Compute total gas moles and subtract water vapour moles."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Equivalent accounting for partial neutralization",
  "20 mL of 0.10 M H₃PO₄ is converted to Na₂HPO₄. What volume of 0.20 M NaOH is needed?",
  "Two protons removed per acid molecule, so demand 2 equivalents per mole.",
  "Acid 2 mmol, OH⁻ demand 4 mmol; NaOH volume = 20 mL.",
  "Full neutralization to Na₃PO₄ would use 30 mL, not this endpoint.",
  "Write H₃PO₄+2NaOH→Na₂HPO₄+2H₂O."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Back titration by residual millimoles",
  "A carbonate sample consumes acid from 50.0 mL of 0.100 M HCl. Residual acid needs 10.0 mL of 0.100 M NaOH. Find moles of carbonate fully converted to CO₂.",
  "Initial H⁺ minus residual H⁺ gives H⁺ consumed. Carbonate needs two H⁺.",
  "Used acid=5.00−1.00=4.00 mmol; carbonate=2.00 mmol.",
  "Assume only carbonate consumes acid and CO₂ interference duly removed/accounted.",
  "Equivalent balance on acid and base gives same 4 meq demand."
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Eudiometry with an oxygenated gas",
  "One volume of ethanol vapour burns completely in excess oxygen. At original T,P after water condensation, what gas contraction occurs?",
  "Ethanol C₂H₆O uses 3 O₂ and forms 2 CO₂; fuel and consumed oxygen lost, CO₂ added.",
  "Contraction=1+3−2=2 volumes.",
  "Water condensed and not counted, CO₂ retained.",
  "Use (1+y/4−z/2)V=1+1.5−0.5=2."
 ],
 [
  "Mole concept & stoichiometry",
  "Exception",
  "Integer rounding can ruin empirical formula",
  "Elemental mole ratios are 1:1.5:1.0. Is the correct simplest ratio 1:2:1?",
  "Preserve obvious rational ratios; scale all by same integer.",
  "Multiply by 2 → 2:3:2.",
  "For imprecise measurements, identify rational ratio within stated uncertainty, not arbitrary rounding.",
  ""
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Multi-step yield with changed coefficients",
  "A→2B (80% yield), then 3B→C (75% yield). How many moles of C from 5 mol A?",
  "Apply coefficient ratios before fractional yields.",
  "B=5×2×0.8=8 mol. C=(8/3)×0.75=2 mol.",
  "Yield measured against theoretical amount from isolated input for each step.",
  "Multiply chain factors: 5×2×(1/3)×0.8×0.75=2."
 ],
 [
  "Atomic structure",
  "Method",
  "Photon energy in one line",
  "What is the energy of 400 nm photons per mole in kJ?",
  "Use hcNₐ≈119626 kJ nm mol⁻¹.",
  "E=119626/400≈299.1 kJ/mol.",
  "Wavelength in nm; photon energy per particle≈3.10 eV, not 299 eV.",
  "Compute hc/λ in J, multiply Nₐ and divide by 1000."
 ],
 [
  "Atomic structure",
  "Method",
  "Incident photon count from wavelength and power",
  "A 2.0 W monochromatic laser emits 500 nm photons. How many photons per second?",
  "Beam power / photon energy.",
  "E≈3.97×10⁻¹⁹ J, photon rate≈5.03×10¹⁸ s⁻¹.",
  "Power is optical output, not electrical input; monochromatic assumption.",
  "Use Pλ/(hc)."
 ],
 [
  "Atomic structure",
  "Method",
  "Photoelectric threshold from two stopping measurements",
  "Stopping potentials 1 V and 3 V occur at frequencies 6×10¹⁴ Hz and 1.1×10¹⁵ Hz. Find threshold frequency from the line.",
  "Subtract data to eliminate work function.",
  "slope=2/(5×10¹⁴)=4×10⁻¹⁵ V s. Threshold=6×10¹⁴−1/slope=3.5×10¹⁴ Hz.",
  "Rounded measured data need not exactly equal accepted h/e.",
  "Extend straight line to horizontal intercept, valid above threshold."
 ],
 [
  "Atomic structure",
  "Exception",
  "Bound absorption is discrete",
  "Can a ground-state H atom absorb a 11 eV photon to reach any stationary excited state?",
  "Check exact level gaps rather than compare to first excitation energy.",
  "First gap 10.2 eV (n=2), second 12.09 eV (n=3); 11 eV matches neither in ideal model, below ionization 13.6 eV.",
  "Collisions/broadening or multiphoton processes excluded.",
  ""
 ],
 [
  "Atomic structure",
  "Method",
  "Equal wavelengths for accelerated ions",
  "Electron and proton accelerate from rest through same potential magnitude. Which has larger de Broglie wavelength and by what approximate factor?",
  "K magnitudes equal eV; momentum scales as square root of mass.",
  "λₑ/λₚ=√(mₚ/mₑ)≈√1836≈42.85.",
  "Nonrelativistic limit, suitable polarity to accelerate each.",
  "Compare momentum from p²=2mK."
 ],
 [
  "Atomic structure",
  "Method",
  "Find a series using wavelength endpoints",
  "A hydrogenic emission series has λ_max/λ_min=25/9. What lower principal number labels this series?",
  "Ratio=(n+1)²/(2n+1).",
  "n=4 gives 25/9, so Brackett-series analogue.",
  "Both wavelengths must refer to same fixed lower shell.",
  "Solve 9(n+1)²=25(2n+1), positive integral n=4."
 ],
 [
  "Atomic structure",
  "Method",
  "Count levels versus emitted photons",
  "An ensemble of H atoms is excited to n=5. Under ideal all-pair level-count assumption, how many possible emission lines end at n=2 and how many possible lines altogether?",
  "End at n=2 from n=3,4,5. All pairs among levels 1 through 5.",
  "3 endpoint lines, 5×4/2=10 total.",
  "Selection rules/populations determine observed intensity; ideal level counting only.",
  "Sum 4+3+2+1=10."
 ],
 [
  "Atomic structure",
  "Method",
  "Node data uniquely identifies n and l",
  "An orbital has two radial nodes and three angular nodes. Identify its subshell.",
  "l=angular count; n=radial+angular+1.",
  "l=3 (f), n=6; orbital is 6f.",
  "Angular nodes not necessarily all planes; do not count origin as radial node.",
  "Total node count=5 → n=6, radial count then gives l=3."
 ],
 [
  "Atomic structure",
  "Method",
  "Differentiate radial probability without constants",
  "Where is the radial probability of a hydrogenic 2p orbital maximal?",
  "Set derivative of log P, ignoring normalization.",
  "P∝x⁴e⁻ˣ so 4/x−1=0 gives x=4, r=4a₀/Z.",
  "Use radial P, not point density",
  "Maximum check second derivative ln P=−4/x²<0."
 ],
 [
  "Atomic structure",
  "Method",
  "Cumulative orbital counting using fixed l",
  "How many electrons can occupy all d subshells with n≤6?",
  "d means l=2 and five orbitals per permitted shell; n starts at 3.",
  "Four shells n=3,4,5,6 → 4×10=40 electrons capacity.",
  "Not actual ground-state occupancy; capacity only.",
  "n−l for maximum n=6 gives 4."
 ],
 [
  "Atomic structure",
  "Exception",
  "Bohr orbit and quantum orbital momentum",
  "Is the orbital angular momentum of H in the 1s state equal to ℏ?",
  "Bohr circular model and quantum angular momentum use different labels.",
  "1s has l=0, so L=0 in quantum model; Bohr n=1 uses mvr=ℏ.",
  "Do not mix formulas across models. Electron still has intrinsic spin.",
  ""
 ],
 [
  "Atomic structure",
  "Exception",
  "Photoelectric intensity does not shift threshold",
  "A beam frequency is below threshold. Can doubling its classical intensity eject photoelectrons?",
  "One-photon energy remains hν; only number of photons changes.",
  "No in ordinary one-photon photoelectric model.",
  "Very intense multiphoton illumination is outside this assumption.",
  ""
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Add PV work path segments",
  "A reversible path expands from 2 to 6 L at 2 atm, then pressure falls to 1 atm at fixed volume. Find chemistry-sign work.",
  "Horizontal segment area determines work; vertical segment zero.",
  "w=−2×4 L atm=−8×101.325=−810.6 J.",
  "Heat and ΔU cannot be inferred from this area alone.",
  ""
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Net work from rectangular cycle",
  "A reversible clockwise rectangular PV loop spans 1–3 L and 1–4 atm. Find the net work by gas.",
  "Enclosed area = ΔPΔV. Clockwise outputs work.",
  "W_out=3×2 L atm=6 L atm=608 J; chemistry w=−608 J.",
  "For reversed traversal sign reverses.",
  "Sum compression and expansion segments separately."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Irreversible adiabatic final temperature",
  "One mol monatomic ideal gas at 300 K expands adiabatically against a fixed external pressure to twice initial volume. External pressure equals final gas pressure. Find T_f.",
  "Use ΔU=w and P_ext V_f=RT_f.",
  "(3/2)R(T_f−300)=−RT_f/2; T_f=225 K.",
  "Do not use PV^γ for this irreversible path.",
  "General final T = CᵥT_i/[Cᵥ+R(1−V_i/V_f)]."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Compare isothermal reversible and one-step outputs",
  "One mol ideal gas goes from V to 2V at 300 K. Compare reversible and constant-final-pressure expansion work.",
  "Reversible area integral, one-step rectangle.",
  "w_rev=−RT ln2≈−1729 J; w_one=−RT/2≈−1247 J.",
  "Same initial/final equilibrium states and isothermal conditions.",
  "Difference in useful output = RT(ln2−1/2)."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Extract heat ratio from monatomic degrees",
  "One mol monatomic ideal gas is heated at fixed pressure. What fraction of heat input is converted into boundary work magnitude?",
  "w_out=nRΔT; q=nCpΔT.",
  "Cp=5R/2, so fraction R/Cp=2/5.",
  "Constant heat capacity and no other work.",
  "ΔU/q=Cv/Cp=3/5; remaining 2/5."
 ],
 [
  "Chemical thermodynamics",
  "Exception",
  "Isothermal is not adiabatic",
  "Can a nontrivial reversible isothermal expansion of an ideal gas be adiabatic?",
  "ΔU=0 and w<0; must supply heat equal magnitude.",
  "No at fixed positive T; q=−w>0. Insulated free expansion can be both isothermal and adiabatic because w=0, but is irreversible.",
  "Assume expansion of fixed composition ideal gas.",
  ""
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Bomb calorimeter conversion to reaction enthalpy",
  "A bomb reports ΔU=−100 kJ per reaction at 300 K, with Δn_g=2. Find ΔH.",
  "Add ideal-gas RT correction for gaseous stoichiometric change.",
  "ΔH≈−100+2×0.008314×300=−95.01 kJ per reaction.",
  "Condensed-phase PV negligible; same reaction extent.",
  ""
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Recover weak-acid ionization enthalpy",
  "Weak acid neutralization is −50 kJ/mol water, strong acid neutralization −57 kJ/mol water. Estimate weak-acid ionization enthalpy.",
  "Weak route = ionization + common ionic reaction.",
  "ΔH_ion≈−50−(−57)=+7 kJ/mol.",
  "Conditions and dilution comparable; not all weak acid ionizations endothermic.",
  "Draw Hess cycle through H⁺+OH⁻."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Heat with mixed units and latent heat",
  "0.50 kg ice at −10°C is warmed to liquid water at 20°C. Given c_ice=2.1, c_water=4.2 kJ kg⁻¹ K⁻¹ and L=334 kJ/kg, find heat supplied.",
  "Separate sensible ice, fusion and sensible water contributions.",
  "q=0.5×2.1×10+0.5×334+0.5×4.2×20=219.5 kJ.",
  "Ignore calorimeter and heat loss.",
  "Sum heating curve stage areas in energy-coordinate form."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Entropy from two finite thermal bodies",
  "Two bodies each with heat capacity 100 J/K start at 300 K and 500 K. They reach equilibrium in isolation. Find ΔS_total.",
  "Their common T is weighted mean 400 K; compute entropy individually.",
  "ΔS=100 ln(400/300)+100 ln(400/500)=100 ln(16/15)≈6.45 J/K.",
  "Constant heat capacities, no phase change.",
  "Since arithmetic mean exceeds geometric mean, sign positive."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Mixing entropy at unequal composition",
  "At same T,P, 1 mol He and 3 mol Ne ideal gases mix. Find ΔS_mix.",
  "Mole fractions 1/4 and 3/4, entropy as −RΣn ln x.",
  "ΔS≈−8.314[ln0.25+3ln0.75]≈18.7 J/K.",
  "Distinguishable gases; same-species partition removal gives zero.",
  "Treat each gas reversible partial expansion to 4× and 4/3× original volume."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "K from Gibbs at a known temperature",
  "At 300 K, ΔG°=−5.744 kJ/mol. Estimate K.",
  "ln K=−ΔG°/(RT); use J consistently.",
  "ln K≈2.303, so K≈10.",
  "Dimensionless equilibrium constant; standard states consistent.",
  "Use ΔG°≈−2.303RT log₁₀K."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Temperature threshold in mismatched entropy units",
  "ΔH=−40 kJ/mol, ΔS=−100 J mol⁻¹ K⁻¹. At which temperatures is standard forward reaction favorable?",
  "Convert entropy to −0.100 kJ mol⁻¹ K⁻¹.",
  "ΔG=−40+0.100T. Favorable for 0<T<400 K; equilibrium sign threshold at 400 K.",
  "Approximate constant ΔH,ΔS; actual direction still depends on Q.",
  ""
 ],
 [
  "Chemical thermodynamics",
  "Exception",
  "Heat and spontaneous direction differ",
  "Can a reaction with positive enthalpy be spontaneous at fixed T and P?",
  "Gibbs includes entropy, not just enthalpy.",
  "Yes when TΔS>ΔH for actual reaction change; entropy gain can outweigh heat cost.",
  "Negative Gibbs change says nothing about kinetic speed.",
  ""
 ],
 [
  "Chemical thermodynamics",
  "Exception",
  "Adiabatic does not imply isoentropic",
  "Does an insulated free expansion have ΔS=0 because q=0?",
  "Isothermal reversible reference yields state entropy difference.",
  "If ideal gas doubles volume, ΔS=nR ln2>0.",
  "Isoentropic follows adiabatic only if reversible.",
  ""
 ],
 [
  "Chemical bonding & molecular shape",
  "Method",
  "Convert dipole to effective ionic character",
  "A diatomic has bond length 1.50 Å and observed dipole 1.44 D. Estimate its ionic character using point-charge model.",
  "Full elementary charge at distance r gives μ≈4.803r D.",
  "100×1.44/(4.803×1.50)≈20.0%.",
  "Model approximation, not oxidation state or unique electron population.",
  "Convert both dipoles to C·m then take ratio."
 ],
 [
  "Chemical bonding & molecular shape",
  "Method",
  "Net dipole using vector triangle",
  "Two equal 2.0 D bond dipoles have included angle 120°. Find resultant magnitude.",
  "Equal vectors sum along bisector.",
  "2×2.0 cos60°=2.0 D.",
  "Assume only stated bond dipoles contribute.",
  "Law of cosines: √(4+4+8cos120°)=2 D."
 ],
 [
  "Chemical bonding & molecular shape",
  "Method",
  "Spin-only moment from MO unpaired count",
  "Estimate spin-only magnetic moment of O₂⁻ (superoxide).",
  "MO oxygen ion has 3 electrons in π* pair, one unpaired.",
  "μ_eff≈√3 μB=1.73 μB.",
  "Spin-only estimate; measured moment may differ.",
  "Count surplus degenerate occupancy using Hund then pair."
 ],
 [
  "Chemical bonding & molecular shape",
  "Method",
  "Born-Haber equation sign recovery",
  "For MX(s), ΔH_f=−400, sublimation=100, IE=500, half bond dissociation=120, electron-gain enthalpy=−320 (all kJ/mol). Find lattice formation enthalpy.",
  "Sum all steps from neutral elements to solid salt.",
  "U_form=−400−[100+500+120−320]=−800 kJ/mol.",
  "Lattice dissociation would +800; EA provided as signed enthalpy.",
  "Draw cycle and solve missing arrow by Hess law."
 ],
 [
  "Chemical bonding & molecular shape",
  "Exception",
  "Polar bonds can cancel",
  "If a molecule contains four polar C–Cl bonds, must its total dipole be nonzero?",
  "Examine vector sum under molecular symmetry.",
  "Ideal tetrahedral CCl₄ has four equal bond dipoles summing to zero.",
  "Replacement or distortion can remove cancellation.",
  ""
 ],
 [
  "Chemical bonding & molecular shape",
  "Exception",
  "Bond order cannot compare arbitrary species globally",
  "Must an O–O double bond be shorter than every single bond between any two elements?",
  "Compare bond order only within similar atom pairs; atomic size matters.",
  "No, e.g. H–H single bond is much shorter than O=O.",
  "Bond order trend useful for an O₂ ion series, not universal distance predictor.",
  ""
 ],
 [
  "Chemical bonding & molecular shape",
  "Method",
  "Extension · Isotope shift in vibrational frequency",
  "Assuming equal bond force constants, what is approximate frequency ratio ν(D₂)/ν(H₂) in the harmonic model?",
  "Reduced mass doubles when both atoms' masses double.",
  "ν(D₂)/ν(H₂)≈1/√2.",
  "Enrichment; anharmonicity and isotope-induced force-constant changes neglected.",
  ""
 ],
 [
  "Chemical bonding & molecular shape",
  "Exception",
  "Gerades do not imply bonding",
  "Is any gerade orbital necessarily bonding?",
  "Gerade tests phase under inversion, not internuclear overlap.",
  "No; homonuclear 2p πg* is antibonding yet gerade.",
  "Heteronuclear diatomics generally lack inversion symmetry.",
  ""
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Start from conservation, not a memorized shortcut",
  "A mixture contains 0.40 mol CO and CO₂ total. It contains 0.60 mol O atoms. Find the individual amounts.",
  "Write carbon-bearing molecules as x and y; count oxygen atoms using the subscripts.",
  "x+y=0.40 and x+2y=0.60. Subtraction gives y=0.20 mol CO₂, x=0.20 mol CO.",
  "O atoms are not O₂ molecules. This uses element conservation, not combustion kinetics.",
  "Mean O atoms per molecule = 0.60/0.40 = 1.5; hence each gas is 50 mol%."
 ],
 [
  "Mole concept & stoichiometry",
  "Exception",
  "Approximation without back-substitution",
  "A small-ionization model predicts α=0.30. Is its omitted 1−α denominator safely replaced by 1?",
  "Compare the exact denominator against the approximation.",
  "1−α=0.70, not close to 1. The exact balance is needed.",
  "The 5% convention is an error-screening rule, not a mathematical law.",
  ""
 ],
 [
  "Mole concept & stoichiometry",
  "Method",
  "Choose a basis before concentration conversion",
  "A 15% w/w solution has density 1.2 g/mL; solute molar mass 60 g/mol. Find molarity.",
  "Pick 100 g solution: 15 g solute, 85 g solvent; volume = mass/density.",
  "0.25 mol in 83.33 mL gives 3.0 mol/L.",
  "Do not take 100 mL as the same basis as 100 g.",
  "Take 1 L: mass 1200 g, solute 180 g or 3 mol."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Calibrate the calorimeter before finding reaction heat",
  "50 g cold water at 20°C and 50 g hot water at 60°C reach 38°C. Specific heat 4.18 J/(g K). Find calorimeter heat capacity if initially at 20°C.",
  "Hot water loss = cold water gain + calorimeter gain.",
  "Ccal=[50×4.18×22−50×4.18×18]/18=46.4 J/K.",
  "Assume negligible heat loss and no change in phase.",
  "Water equivalent = 46.4/4.18=11.1 g."
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Use the correct hydrate molar mass",
  "6.25 g CuSO₄·5H₂O dissolves with 300 J absorbed. Estimate molar dissolution enthalpy (molar mass 250 g/mol).",
  "Use moles of hydrate, heat absorbed has positive sign.",
  "n=0.025 mol, ΔH=+300/0.025=+12.0 kJ/mol.",
  "Do not use anhydrous CuSO₄ molar mass or sign of surroundings heat.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Hess law from two solution enthalpies",
  "Anhydrous CuSO₄ dissolution enthalpy is −66 kJ/mol; hydrate dissolution enthalpy is +12 kJ/mol. Find solid hydration enthalpy, assuming identical final solution.",
  "Path via hydrated solid plus its dissolution equals direct dissolution.",
  "ΔHhydr + 12 = −66, so −78 kJ/mol.",
  "Values are illustrative and require matching final concentration and water content.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Limiting reagent in neutralization calorimetry",
  "Mix 40 mL 0.50 M HCl with 60 mL 0.20 M NaOH. If qrxn=−680 J, find apparent enthalpy per mole water.",
  "H⁺=0.020 mol; OH⁻=0.012 mol. Use smaller equivalent amount.",
  "−680/0.012=−56.7 kJ/mol.",
  "Remaining HCl is not neutralized. Don't divide by 0.020 mol acid.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "Unequal initial temperatures",
  "Equal mass acid and base, equal heat capacities, start at 18 and 26°C and finish at 25°C. What temperature rise is due to reaction?",
  "Estimate baseline without reaction from heat capacity-weighted mixing.",
  "Baseline 22°C, rise 3°C.",
  "25−18=7°C includes heating by warmer solution; ignore cal only if negligible.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Clock experiment order with fixed threshold",
  "At fixed other conditions, doubling diluted iodide concentration reduces blue time from 80 s to 20 s. Estimate iodide order.",
  "Rate ratio ≈ time inverse ratio; find exponent.",
  "4=2^m -> m=2.",
  "This works only if threshold per volume and all other reactant concentrations are unchanged.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "Iodine clock with different indicator amount",
  "In an otherwise identical mix, doubling the initial thiosulfate amount doubles the blue time. Does it prove reaction is first order in thiosulfate?",
  "Thiosulfate determines the iodine threshold; compare amount per time.",
  "Threshold doubled and time doubled, so average iodine rate can remain the same.",
  "The clock reagent is not automatically a reactant in the rate-determining process.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Exception",
  "Visible beam is not a unique test",
  "A mixture scatters a laser beam. Can we conclude that it is a stable colloid?",
  "Both colloidal particles and larger suspended particles scatter.",
  "No; inspect sedimentation or other separation/particle-size evidence.",
  "True solutions can scatter weakly too; visible Tyndall effect is a practical distinction, not absolute proof.",
  ""
 ],
 [
  "Practical chemistry & salt analysis",
  "Method",
  "Hydrate crystals remove water too",
  "A saturated solution gives 0.10 mol of salt pentahydrate on cooling. How many moles of water leave the mother liquor as crystal water?",
  "One pentahydrate formula unit incorporates five water molecules.",
  "0.50 mol water (about 9.0 g).",
  "Crystallization changes both solute and solvent pools, not only solute.",
  ""
 ],
 [
  "Atomic structure",
  "Method",
  "Derive Bohr scaling if formula is forgotten",
  "For hydrogen-like ions, how do orbital radius and energy change when Z doubles at fixed n?",
  "Start from Coulomb force as centripetal force and fixed angular momentum: mv²/r=kZe²/r² and mvr=nℏ. Substitute v=nℏ/(mr).",
  "r=n²ℏ²/(mkZe²), so r halves. E=−kZe²/(2r), thus |E| becomes four times larger.",
  "One-electron Coulomb model with fixed nuclear mass approximation. Not a multielectron atom.",
  ""
 ],
 [
  "Chemical bonding & molecular shape",
  "Method",
  "Rebuild a dipole formula by drawing vectors",
  "Two equal bond dipoles of 1.5 D make a 120° angle. Find their vector sum.",
  "Project on the angle bisector; perpendicular components cancel.",
  "Net = 2×1.5×cos60° = 1.5 D.",
  "Equal bond-vector model; does not include other molecular charge contributions.",
  "Use the cosine rule: magnitude squared = 2(1.5)²(1+cos120°)=2.25."
 ],
 [
  "Chemical thermodynamics",
  "Method",
  "Rebuild an adiabatic formula from first law",
  "During reversible adiabatic expansion of an ideal gas, which power of V makes T×V^power constant?",
  "q=0 gives nCv dT=−P dV. Substitute P=nRT/V and separate variables.",
  "Cv dT/T=−R dV/V. Integrate: TV^(R/Cv)=constant, i.e. TV^(γ−1)=constant.",
  "Reversible/quasistatic adiabatic path with fixed heat capacity only; free expansion is different.",
  ""
 ],
 [
  "Solutions & colligative properties",
  "Method",
  "Reconstruct apparent molar mass from particle count",
  "A solute of true molar mass 120 g/mol dimerizes by 40% in dilute solution. Find apparent molar mass.",
  "Use 1 mol initial monomer units: 0.60 mol monomer remains and 0.20 mol dimers form.",
  "Total 0.80 mol particles; i=0.80. Apparent molar mass=120/0.80=150 g/mol.",
  "Alpha denotes fraction of original monomer units reacting, not fraction of final particles. Ideal dilute limit.",
  ""
 ],
 [
  "Physical & chemical equilibrium",
  "Method",
  "Recreate Kp from mole ledger instead of memorizing it",
  "Pure gas A dissociates as A ⇌ 3B at equilibrium total pressure 4 bar and α=0.50. Find pressure-form Kp.",
  "Start with 1 mol A. Equilibrium A=0.5, B=1.5, total=2. Partial pressures 1 and 3 bar.",
  "Conventional pressure-form Kp=P_B³/P_A=27 bar²; using p°=1 bar gives dimensionless K=27.",
  "Do not use initial pressure as equilibrium total pressure. Powers come from balanced reaction.",
  ""
 ],
 [
  "Ionic equilibrium",
  "Method",
  "Rebuild hydrolysis from conjugate pair",
  "A 0.10 M sodium acetate solution has Ka=1.0×10⁻⁵ for acetic acid at 25°C. Estimate pH.",
  "The acetate ion accepts H⁺ from water. Kb=Kw/Ka=10⁻⁹. For small hydrolysis, [OH⁻]²/C=Kb.",
  "[OH⁻]≈10⁻⁵ M, pOH≈5, pH≈9.",
  "Small hydrolysis and dilute ideal solution; check water contribution if concentration is extremely low.",
  ""
 ],
 [
  "Redox & electrochemistry",
  "Method",
  "Derive Nernst sign through Gibbs energy",
  "A forward 2-electron cell reaction has E°=0.30 V and Q=100 at 298 K. Find E.",
  "Use ΔG=ΔG°+RT ln Q and ΔG=−nFE. Division by negative nF gives a minus sign.",
  "E=0.30−(0.05916/2)×2=0.24084 V.",
  "Use Q for the net reaction as written, not the reciprocal; scale n and reaction coefficients together.",
  ""
 ],
 [
  "Chemical kinetics",
  "Method",
  "Reconstruct first-order time without memorizing 2.303",
  "For first-order disappearance, the remaining fraction is 1/8 at 30 min. Find k.",
  "Separate d[A]/[A]=−k dt. Integrate to ln([A]₀/[A]t)=kt.",
  "k=ln8/30≈0.0693 min⁻¹.",
  "This is a first-order law in the disappearing reactant; don't apply to arbitrary order.",
  "1/8 is three half-lives, half-life=10 min; k=ln2/10."
 ]
];
const physicalDiagrams = {
 "Redox & electrochemistry": [
  [
   "Permanganate: three reduction products",
   "Permanganate electron ladder",
   "pc_pc_mn",
   "Acidic Mn²⁺, neutral/mild alkaline MnO₂, strongly alkaline MnO₄²⁻ are common product-dependent electron counts.",
   "How many electrons does each specified manganese product require?",
   "<rect x=\"9\" y=\"63\" width=\"84\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><text x=\"51\" y=\"80.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">MnO₄⁻</text><text x=\"51\" y=\"93.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">Mn(+7)</text><rect x=\"216\" y=\"5\" width=\"114\" height=\"40\" rx=\"5\" class=\"fill-warn\"/><text x=\"273\" y=\"21.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">Mn²⁺, +2</text><text x=\"273\" y=\"34.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">acidic</text><rect x=\"216\" y=\"62\" width=\"114\" height=\"40\" rx=\"5\" class=\"fill-soft\"/><text x=\"273\" y=\"78.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">MnO₂, +4</text><text x=\"273\" y=\"91.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">neutral/mild base</text><rect x=\"216\" y=\"119\" width=\"114\" height=\"40\" rx=\"5\" class=\"fill-soft\"/><text x=\"273\" y=\"135.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">MnO₄²⁻, +6</text><text x=\"273\" y=\"148.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">strong base</text><line x1=\"93\" y1=\"77\" x2=\"215\" y2=\"26\" class=\"accent\"/><polygon points=\"215,26 207.31,25.75 209.78,31.65\" class=\"head\"/><line x1=\"93\" y1=\"84\" x2=\"215\" y2=\"82\" class=\"accent\"/><polygon points=\"215,82 207.95,78.92 208.05,85.31\" class=\"head\"/><line x1=\"93\" y1=\"91\" x2=\"215\" y2=\"139\" class=\"accent\"/><polygon points=\"215,139 209.66,133.46 207.31,139.41\" class=\"head\"/><text x=\"152\" y=\"40\" text-anchor=\"middle\" style=\"font-size:10.5px\">5e⁻</text><text x=\"153\" y=\"76\" text-anchor=\"middle\" style=\"font-size:10.5px\">3e⁻</text><text x=\"153\" y=\"132\" text-anchor=\"middle\" style=\"font-size:10.5px\">1e⁻</text>"
  ],
  [
   "Hydrogen peroxide in both redox roles",
   "Peroxide midpoint oxidation numbers",
   "pc_pc_perox",
   "O at −1 can be reduced to −2 or oxidized to 0. Each H₂O₂ has two oxygen atoms.",
   "Which direction represents H₂O₂ acting as the oxidizing agent?",
   "<rect x=\"126\" y=\"40\" width=\"88\" height=\"46\" rx=\"5\" class=\"fill-warn\"/><text x=\"170\" y=\"59.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">H₂O₂</text><text x=\"170\" y=\"72.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">O: −1</text><rect x=\"8\" y=\"44\" width=\"75\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"45.5\" y=\"59.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">H₂O</text><text x=\"45.5\" y=\"72.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">O: −2</text><rect x=\"258\" y=\"44\" width=\"75\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"295.5\" y=\"59.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">O₂</text><text x=\"295.5\" y=\"72.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">O: 0</text><line x1=\"126\" y1=\"64\" x2=\"84\" y2=\"64\" class=\"accent\"/><polygon points=\"84,64 91,67.2 91,60.8\" class=\"head\"/><line x1=\"214\" y1=\"64\" x2=\"257\" y2=\"64\" class=\"accent\"/><polygon points=\"257,64 250,60.8 250,67.2\" class=\"head\"/><text x=\"104\" y=\"49\" text-anchor=\"middle\" style=\"font-size:9.5px\">+2e⁻</text><text x=\"236\" y=\"49\" text-anchor=\"middle\" style=\"font-size:9.5px\">−2e⁻</text><text x=\"46\" y=\"106\" text-anchor=\"middle\" style=\"font-size:10.5px\">Reduced</text><text x=\"294\" y=\"106\" text-anchor=\"middle\" style=\"font-size:10.5px\">Oxidized</text><text x=\"170\" y=\"138\" text-anchor=\"middle\" style=\"font-size:10.5px\">Both: 2 electrons per H₂O₂</text>"
  ],
  [
   "Disproportionation product split",
   "Disproportionation electron balance",
   "pc_pc_disprop",
   "Cl₂ disproportionation to Cl⁻ and ClO₃⁻ uses 5 reducing chlorine atoms per one oxidized atom.",
   "How does −1 versus +5 enforce the 5:1 product atom ratio?",
   "<rect x=\"133\" y=\"7\" width=\"75\" height=\"37\" rx=\"5\" class=\"fill-soft\"/><text x=\"170.5\" y=\"22\" text-anchor=\"middle\" style=\"font-size:10.5px\">6 Cl</text><text x=\"170.5\" y=\"35\" text-anchor=\"middle\" style=\"font-size:10.5px\">ON = 0</text><rect x=\"12\" y=\"95\" width=\"120\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><text x=\"72\" y=\"112.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">5 Cl⁻</text><text x=\"72\" y=\"125.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">5 × one e⁻ gained</text><rect x=\"208\" y=\"95\" width=\"120\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><text x=\"268\" y=\"112.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">1 ClO₃⁻</text><text x=\"268\" y=\"125.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">5 e⁻ lost</text><line x1=\"155\" y1=\"44\" x2=\"72\" y2=\"94\" class=\"accent\"/><polygon points=\"72,94 79.65,93.13 76.34,87.65\" class=\"head\"/><line x1=\"185\" y1=\"44\" x2=\"267\" y2=\"94\" class=\"accent\"/><polygon points=\"267,94 262.69,87.62 259.36,93.09\" class=\"head\"/><text x=\"170\" y=\"154\" text-anchor=\"middle\" style=\"font-size:10.5px\">Electron net: +5 − 5 = 0</text>"
  ],
  [
   "Conductance geometry versus materials",
   "Geometry of a conductivity cell",
   "pc_pc_geom",
   "G=κA/l; doubling area at fixed spacing doubles conductance while κ is a material property.",
   "What happens to measured resistance if electrode separation doubles?",
   "<rect x=\"9\" y=\"33\" width=\"322\" height=\"90\" rx=\"2\" class=\"fill-soft\"/><rect x=\"47\" y=\"47\" width=\"14\" height=\"63\" rx=\"1\" class=\"fill-warn\"/><rect x=\"269\" y=\"47\" width=\"14\" height=\"63\" rx=\"1\" class=\"fill-warn\"/><line x1=\"61\" y1=\"21\" x2=\"269\" y2=\"21\"/><polygon points=\"269,21 262,17.8 262,24.2\" class=\"head-ink\"/><line x1=\"269\" y1=\"27\" x2=\"61\" y2=\"27\"/><polygon points=\"61,27 68,30.2 68,23.8\" class=\"head-ink\"/><text x=\"165\" y=\"16\" text-anchor=\"middle\" style=\"font-size:10.5px\">distance l</text><text x=\"45\" y=\"137\" text-anchor=\"middle\" style=\"font-size:10.5px\">plate area A</text><text x=\"170\" y=\"74\" text-anchor=\"middle\" style=\"font-size:10.5px\">electrolyte</text><text x=\"170\" y=\"91\" text-anchor=\"middle\" style=\"font-size:10.5px\">intrinsic κ</text><text x=\"170\" y=\"156\" text-anchor=\"middle\" style=\"font-size:10.5px\">G = κ A / l</text>"
  ],
  [
   "Ionic mobility contribution (extension)",
   "Opposite ion motion, same current direction",
   "pc_pc_mobility",
   "In a uniform field, positive ions drift along the field and negative ions opposite; both carry conventional current along the field.",
   "Why do negative-ion motion and conventional current point opposite ways?",
   "<line x1=\"46\" y1=\"23\" x2=\"296\" y2=\"23\"/><polygon points=\"296,23 289,19.8 289,26.2\" class=\"head-ink\"/><text x=\"170\" y=\"15\" text-anchor=\"middle\" style=\"font-size:10.5px\">Electric field →</text><rect x=\"14\" y=\"40\" width=\"14\" height=\"90\" rx=\"1\" class=\"fill-warn\"/><rect x=\"312\" y=\"40\" width=\"14\" height=\"90\" rx=\"1\" class=\"fill-soft\"/><text x=\"21\" y=\"93\" text-anchor=\"middle\" style=\"font-size:10.5px\">+</text><text x=\"319\" y=\"93\" text-anchor=\"middle\" style=\"font-size:10.5px\">−</text><circle cx=\"94\" cy=\"70\" r=\"8\" class=\"fill-soft\"/><text x=\"94\" y=\"73\" text-anchor=\"middle\" style=\"font-size:10.5px\">+</text><line x1=\"110\" y1=\"70\" x2=\"255\" y2=\"70\" class=\"accent\"/><polygon points=\"255,70 248,66.8 248,73.2\" class=\"head\"/><circle cx=\"246\" cy=\"108\" r=\"8\" class=\"fill-soft\"/><text x=\"246\" y=\"111\" text-anchor=\"middle\" style=\"font-size:10.5px\">−</text><line x1=\"231\" y1=\"108\" x2=\"86\" y2=\"108\" class=\"accent\"/><polygon points=\"86,108 93,111.2 93,104.8\" class=\"head\"/><text x=\"170\" y=\"151\" text-anchor=\"middle\" style=\"font-size:10.5px\">Conventional current →</text>"
  ],
  [
   "Electrolyte conductivity dilution limits",
   "Specific versus molar conductivity",
   "pc_pc_dilution",
   "With dilution κ decreases (electrolyte part); molar conductivity increases, approaching Λ° if no solvent/background error. Curves shown schematically, independently scaled.",
   "Which quantity approaches a finite limiting value rather than zero?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">Normalized magnitude</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">√c increases →</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">higher</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"31.36\" x2=\"41\" y2=\"31.36\"/><text x=\"34\" y=\"34.36\" text-anchor=\"end\" style=\"font-size:9px\">1</text><polyline points=\"41,126 43.74,125.99 46.48,125.96 49.22,125.92 51.96,125.86 54.7,125.78 57.44,125.68 60.18,125.57 62.92,125.44 65.66,125.29 68.4,125.13 71.14,124.95 73.88,124.76 76.62,124.54 79.36,124.32 82.1,124.07 84.84,123.82 87.58,123.54 90.32,123.25 93.06,122.95 95.8,122.63 98.54,122.3 101.28,121.95 104.02,121.59 106.76,121.22 109.5,120.83 112.24,120.43 114.98,120.01 117.72,119.58 120.46,119.14 123.2,118.68 125.94,118.22 128.68,117.74 131.42,117.24 134.16,116.74 136.9,116.22 139.64,115.69 142.38,115.15 145.12,114.6 147.86,114.03 150.6,113.46 153.34,112.87 156.08,112.27 158.82,111.66 161.56,111.04 164.3,110.41 167.04,109.78 169.78,109.13 172.52,108.47 175.26,107.8 178,107.12 180.74,106.43 183.48,105.73 186.22,105.03 188.96,104.31 191.7,103.59 194.44,102.86 197.18,102.12 199.92,101.37 202.66,100.61 205.4,99.85 208.14,99.07 210.88,98.3 213.62,97.51 216.36,96.71 219.1,95.91 221.84,95.11 224.58,94.29 227.32,93.47 230.06,92.65 232.8,91.81 235.54,90.97 238.28,90.13 241.02,89.28 243.76,88.42 246.5,87.56 249.24,86.7 251.98,85.83 254.72,84.95 257.46,84.07 260.2,83.19 262.94,82.3 265.68,81.41 268.42,80.51 271.16,79.61 273.9,78.71 276.64,77.8 279.38,76.89 282.12,75.98 284.86,75.06 287.6,74.15 290.34,73.23 293.08,72.3 295.82,71.38 298.56,70.45 301.3,69.52 304.04,68.59 306.78,67.66 309.52,66.73 312.26,65.8 315,64.86\" class=\"accent\"/><polyline points=\"41,31.36 43.74,31.66 46.48,31.96 49.22,32.27 51.96,32.57 54.7,32.87 57.44,33.17 60.18,33.48 62.92,33.78 65.66,34.08 68.4,34.39 71.14,34.69 73.88,34.99 76.62,35.29 79.36,35.6 82.1,35.9 84.84,36.2 87.58,36.51 90.32,36.81 93.06,37.11 95.8,37.41 98.54,37.72 101.28,38.02 104.02,38.32 106.76,38.63 109.5,38.93 112.24,39.23 114.98,39.53 117.72,39.84 120.46,40.14 123.2,40.44 125.94,40.75 128.68,41.05 131.42,41.35 134.16,41.65 136.9,41.96 139.64,42.26 142.38,42.56 145.12,42.87 147.86,43.17 150.6,43.47 153.34,43.77 156.08,44.08 158.82,44.38 161.56,44.68 164.3,44.99 167.04,45.29 169.78,45.59 172.52,45.89 175.26,46.2 178,46.5 180.74,46.8 183.48,47.11 186.22,47.41 188.96,47.71 191.7,48.01 194.44,48.32 197.18,48.62 199.92,48.92 202.66,49.23 205.4,49.53 208.14,49.83 210.88,50.13 213.62,50.44 216.36,50.74 219.1,51.04 221.84,51.35 224.58,51.65 227.32,51.95 230.06,52.25 232.8,52.56 235.54,52.86 238.28,53.16 241.02,53.47 243.76,53.77 246.5,54.07 249.24,54.37 251.98,54.68 254.72,54.98 257.46,55.28 260.2,55.59 262.94,55.89 265.68,56.19 268.42,56.49 271.16,56.8 273.9,57.1 276.64,57.4 279.38,57.71 282.12,58.01 284.86,58.31 287.6,58.61 290.34,58.92 293.08,59.22 295.82,59.52 298.56,59.83 301.3,60.13 304.04,60.43 306.78,60.73 309.52,61.04 312.26,61.34 315,61.64\"/><text x=\"95.8\" y=\"28.04\" text-anchor=\"start\" style=\"font-size:9.7px\">Λm/Λ°</text><text x=\"213.62\" y=\"116.54\" text-anchor=\"start\" style=\"font-size:9.7px\">κ (scaled)</text>"
  ],
  [
   "Salt bridge ion direction",
   "Daniell-cell salt-bridge paths",
   "pc_pc_bridge",
   "Zn oxidizes, Cu²⁺ reduces. Nitrate ions enter Zn compartment, K⁺ enters Cu compartment; electrons leave Zn along external circuit.",
   "Which bridge ions compensate Zn²⁺ production at the anode?",
   "<rect x=\"8\" y=\"60\" width=\"144\" height=\"89\" rx=\"5\" class=\"fill-soft\"/><rect x=\"188\" y=\"60\" width=\"144\" height=\"89\" rx=\"5\" class=\"fill-soft\"/><rect x=\"33\" y=\"52\" width=\"15\" height=\"75\" rx=\"1\" class=\"fill-warn\"/><rect x=\"292\" y=\"52\" width=\"15\" height=\"75\" rx=\"1\" class=\"fill-warn\"/><path d=\"M40 52V23H300V52\"/><line x1=\"105\" y1=\"23\" x2=\"238\" y2=\"23\" class=\"accent\"/><polygon points=\"238,23 231,19.8 231,26.2\" class=\"head\"/><text x=\"170\" y=\"15\" text-anchor=\"middle\" style=\"font-size:10.5px\">e⁻ external wire</text><path d=\"M125 100V49Q170 30 215 49V100\" class=\"accent\"/><line x1=\"149\" y1=\"46\" x2=\"126\" y2=\"82\"/><polygon points=\"126,82 132.47,77.82 127.07,74.38\" class=\"head-ink\"/><line x1=\"191\" y1=\"46\" x2=\"213\" y2=\"82\"/><polygon points=\"213,82 212.08,74.36 206.62,77.7\" class=\"head-ink\"/><text x=\"111\" y=\"39\" text-anchor=\"middle\" style=\"font-size:10.5px\">NO₃⁻</text><text x=\"232\" y=\"39\" text-anchor=\"middle\" style=\"font-size:10.5px\">K⁺</text><text x=\"79\" y=\"88\" text-anchor=\"middle\" style=\"font-size:10.5px\">Zn²⁺</text><text x=\"260\" y=\"88\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cu²⁺</text><text x=\"80\" y=\"138\" text-anchor=\"middle\" style=\"font-size:10.5px\">Zn anode (−)</text><text x=\"260\" y=\"138\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cu cathode (+)</text>"
  ],
  [
   "Threshold reaction quotient and cell direction",
   "Nernst direction threshold",
   "pc_pc_qk",
   "For 1e⁻ at 298 K and E°=0.11832 V, K=100. E=0 at log Q=2; above it the reverse direction is spontaneous.",
   "Where exactly does the cell as written become nonspontaneous?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">E / V</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">log₁₀ Q</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"118.08\" x2=\"41\" y2=\"118.08\"/><text x=\"34\" y=\"121.08\" text-anchor=\"end\" style=\"font-size:9px\">−.118</text><line x1=\"37\" y1=\"74.83\" x2=\"41\" y2=\"74.83\"/><text x=\"34\" y=\"77.83\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"31.58\" x2=\"41\" y2=\"31.58\"/><text x=\"34\" y=\"34.58\" text-anchor=\"end\" style=\"font-size:9px\">.118</text><line x1=\"41\" y1=\"74.83\" x2=\"315\" y2=\"74.83\" class=\"gridline\"/><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"74.83\" class=\"gridline\"/><polyline points=\"41,31.58 315,118.08\" class=\"accent\"/><text x=\"54.7\" y=\"54.72\" text-anchor=\"start\" style=\"font-size:9.7px\">E &gt; 0</text><text x=\"311.57\" y=\"94.93\" text-anchor=\"end\" style=\"font-size:9.7px\">E &lt; 0</text><circle cx=\"178\" cy=\"74.83\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Electrode gases: chlorine versus oxygen",
   "Gas electrode interface",
   "pc_pc_gasel",
   "The gas, dissolved ions, and inert conductor need contact. Pt conducts electrons; the reversible couple determines equilibrium potential.",
   "At which interface can gas and aqueous ions exchange electrons?",
   "<rect x=\"26\" y=\"66\" width=\"288\" height=\"80\" rx=\"2\" class=\"fill-soft\"/><rect x=\"157\" y=\"35\" width=\"18\" height=\"93\" rx=\"1\" class=\"fill-warn\"/><line x1=\"166\" y1=\"35\" x2=\"166\" y2=\"9\"/><text x=\"181\" y=\"19\" text-anchor=\"start\" style=\"font-size:10.5px\">wire</text><path d=\"M63 20V113H123\"/><line x1=\"63\" y1=\"113\" x2=\"121\" y2=\"113\" class=\"accent\"/><polygon points=\"121,113 114,109.8 114,116.2\" class=\"head\"/><text x=\"53\" y=\"14\" text-anchor=\"start\" style=\"font-size:10.5px\">gas feed</text><circle cx=\"133\" cy=\"105\" r=\"5\" class=\"fill-soft\"/><circle cx=\"144\" cy=\"93\" r=\"7\" class=\"fill-soft\"/><circle cx=\"131\" cy=\"77\" r=\"4\" class=\"fill-soft\"/><text x=\"204\" y=\"86\" text-anchor=\"middle\" style=\"font-size:10.5px\">Pt</text><text x=\"245\" y=\"120\" text-anchor=\"middle\" style=\"font-size:10.5px\">aqueous ions</text><text x=\"245\" y=\"137\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cl⁻ or H⁺ etc.</text>"
  ],
  [
   "Hydrogen pH concentration cell",
   "Higher pH lowers hydrogen potential",
   "pc_pc_phcell",
   "At equal H₂ pressure, E changes by −59.16 mV per pH unit (298 K). High-pH side becomes anode.",
   "Which side of a pH 3 / pH 8 hydrogen cell is oxidized?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">E / V</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">pH</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"123.2\" y1=\"126\" x2=\"123.2\" y2=\"130\"/><text x=\"123.2\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">3</text><line x1=\"260.2\" y1=\"126\" x2=\"260.2\" y2=\"130\"/><text x=\"260.2\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">8</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">10</text><line x1=\"37\" y1=\"27.57\" x2=\"41\" y2=\"27.57\"/><text x=\"34\" y=\"30.57\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"73\" x2=\"41\" y2=\"73\"/><text x=\"34\" y=\"76\" text-anchor=\"end\" style=\"font-size:9px\">−.30</text><line x1=\"37\" y1=\"118.43\" x2=\"41\" y2=\"118.43\"/><text x=\"34\" y=\"121.43\" text-anchor=\"end\" style=\"font-size:9px\">−.60</text><line x1=\"123.2\" y1=\"126\" x2=\"123.2\" y2=\"54.45\" class=\"gridline\"/><line x1=\"260.2\" y1=\"126\" x2=\"260.2\" y2=\"99.24\" class=\"gridline\"/><polyline points=\"41,27.57 315,117.16\" class=\"accent\"/><text x=\"110.87\" y=\"41.96\" text-anchor=\"start\" style=\"font-size:9.7px\">cathode</text><text x=\"254.72\" y=\"86.63\" text-anchor=\"middle\" style=\"font-size:9.7px\">anode</text><circle cx=\"123.2\" cy=\"54.45\" r=\"2.8\" class=\"head\"/><circle cx=\"260.2\" cy=\"99.24\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Amalgam activity concentration cell",
   "Amalgam concentration-cell direction",
   "pc_pc_amalgam",
   "At equal Mᶻ⁺ activity, increased dissolved M activity lowers reduction potential. High-M amalgam is anode.",
   "Which side consumes dissolved metal from the amalgam?",
   "<rect x=\"7\" y=\"59\" width=\"147\" height=\"72\" rx=\"5\" class=\"fill-warn\"/><text x=\"80.5\" y=\"85\" text-anchor=\"middle\" style=\"font-size:10.5px\">high M activity</text><text x=\"80.5\" y=\"98\" text-anchor=\"middle\" style=\"font-size:10.5px\">M → Mᶻ⁺ + ze⁻</text><text x=\"80.5\" y=\"111\" text-anchor=\"middle\" style=\"font-size:10.5px\">ANODE</text><rect x=\"186\" y=\"59\" width=\"147\" height=\"72\" rx=\"5\" class=\"fill-soft\"/><text x=\"259.5\" y=\"85\" text-anchor=\"middle\" style=\"font-size:10.5px\">low M activity</text><text x=\"259.5\" y=\"98\" text-anchor=\"middle\" style=\"font-size:10.5px\">Mᶻ⁺ + ze⁻ → M</text><text x=\"259.5\" y=\"111\" text-anchor=\"middle\" style=\"font-size:10.5px\">CATHODE</text><path d=\"M79 59V29H261V59\"/><line x1=\"114\" y1=\"29\" x2=\"231\" y2=\"29\" class=\"accent\"/><polygon points=\"231,29 224,25.8 224,32.2\" class=\"head\"/><text x=\"170\" y=\"17\" text-anchor=\"middle\" style=\"font-size:10.5px\">electron transfer →</text><text x=\"170\" y=\"151\" text-anchor=\"middle\" style=\"font-size:10.5px\">Same dissolved ion activity on both sides</text>"
  ],
  [
   "Anion concentration cell",
   "Ag/AgCl concentration direction",
   "pc_pc_agcl",
   "Higher chloride activity lowers AgCl electrode reduction potential; high-chloride half-cell becomes anode.",
   "How does the chloride concentration-cell anode differ from a metal-cation cell?",
   "<rect x=\"8\" y=\"55\" width=\"150\" height=\"84\" rx=\"5\" class=\"fill-warn\"/><text x=\"83\" y=\"80.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">High Cl⁻</text><text x=\"83\" y=\"93.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">Ag → AgCl + e⁻</text><text x=\"83\" y=\"106.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cl⁻ consumed</text><text x=\"83\" y=\"119.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">anode</text><rect x=\"182\" y=\"55\" width=\"150\" height=\"84\" rx=\"5\" class=\"fill-soft\"/><text x=\"257\" y=\"80.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">Low Cl⁻</text><text x=\"257\" y=\"93.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">AgCl + e⁻ → Ag</text><text x=\"257\" y=\"106.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cl⁻ produced</text><text x=\"257\" y=\"119.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">cathode</text><path d=\"M82 55V27H258V55\"/><line x1=\"107\" y1=\"27\" x2=\"234\" y2=\"27\" class=\"accent\"/><polygon points=\"234,27 227,23.8 227,30.2\" class=\"head\"/><text x=\"170\" y=\"17\" text-anchor=\"middle\" style=\"font-size:10.5px\">e⁻ flow</text><text x=\"170\" y=\"155\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cl⁻ participates in half-reaction</text>"
  ],
  [
   "Faraday law for changing current",
   "Charge as area under current pulse",
   "pc_pc_iarea",
   "A triangular pulse rises from 0 to 4 A over 100 s; area=200 C.",
   "What is the charge if current rises linearly over 100 seconds?",
   "<path d=\"M41 126L315 20L315 126Z\" class=\"warn-fill\"/><text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">I / A</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t / s</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">100</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"20\" x2=\"41\" y2=\"20\"/><text x=\"34\" y=\"23\" text-anchor=\"end\" style=\"font-size:9px\">4</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"20\" class=\"gridline\"/><polyline points=\"41,126 315,20\" class=\"accent\"/><text x=\"241.02\" y=\"92.88\" text-anchor=\"middle\" style=\"font-size:9.7px\">Q = 200 C</text>"
  ],
  [
   "Electrolysis gas yields",
   "Water electrolysis: 2:1 gas volumes",
   "pc_pc_gases",
   "Same charge produces twice as many moles H₂ as O₂. Equal pressure and temperature give 2:1 gas volume.",
   "Why is hydrogen volume twice oxygen volume?",
   "<rect x=\"15\" y=\"31\" width=\"310\" height=\"107\" rx=\"5\" class=\"fill-soft\"/><rect x=\"48\" y=\"12\" width=\"69\" height=\"105\" rx=\"2\" class=\"\"/><rect x=\"224\" y=\"12\" width=\"69\" height=\"105\" rx=\"2\" class=\"\"/><rect x=\"50\" y=\"14\" width=\"65\" height=\"64\" rx=\"1\" class=\"fill-warn\"/><rect x=\"226\" y=\"14\" width=\"65\" height=\"32\" rx=\"1\" class=\"fill-warn\"/><rect x=\"69\" y=\"106\" width=\"26\" height=\"28\" rx=\"1\" class=\"fill-soft\"/><rect x=\"246\" y=\"106\" width=\"26\" height=\"28\" rx=\"1\" class=\"fill-soft\"/><text x=\"82\" y=\"39\" text-anchor=\"middle\" style=\"font-size:10.5px\">H₂</text><text x=\"258\" y=\"35\" text-anchor=\"middle\" style=\"font-size:10.5px\">O₂</text><text x=\"82\" y=\"68\" text-anchor=\"middle\" style=\"font-size:10.5px\">2 volumes</text><text x=\"258\" y=\"61\" text-anchor=\"middle\" style=\"font-size:10.5px\">1 volume</text><text x=\"82\" y=\"154\" text-anchor=\"middle\" style=\"font-size:10.5px\">cathode (−)</text><text x=\"258\" y=\"154\" text-anchor=\"middle\" style=\"font-size:10.5px\">anode (+)</text>"
  ],
  [
   "Deposit thickness from charge",
   "Uniform plating thickness",
   "pc_pc_plate",
   "At fixed deposited mass, coating thickness is smaller for larger exposed surface area.",
   "If total plated area doubles at unchanged charge, what happens to thickness?",
   "<rect x=\"42\" y=\"54\" width=\"256\" height=\"54\" rx=\"0\" class=\"fill-soft\"/><rect x=\"42\" y=\"41\" width=\"256\" height=\"13\" rx=\"0\" class=\"fill-warn\"/><rect x=\"42\" y=\"108\" width=\"256\" height=\"13\" rx=\"0\" class=\"fill-warn\"/><line x1=\"308\" y1=\"41\" x2=\"308\" y2=\"54\" class=\"accent\"/><polygon points=\"308,54 311.2,47 304.8,47\" class=\"head\"/><line x1=\"322\" y1=\"54\" x2=\"322\" y2=\"41\" class=\"accent\"/><polygon points=\"322,41 318.8,48 325.2,48\" class=\"head\"/><text x=\"317\" y=\"36\" text-anchor=\"middle\" style=\"font-size:10.5px\">d</text><text x=\"170\" y=\"79\" text-anchor=\"middle\" style=\"font-size:10.5px\">metal substrate</text><text x=\"170\" y=\"29\" text-anchor=\"middle\" style=\"font-size:10.5px\">uniform deposited coating</text><text x=\"170\" y=\"145\" text-anchor=\"middle\" style=\"font-size:10.5px\">m = ρ × total area × d</text>"
  ],
  [
   "Copper electrorefining",
   "Active copper anode replaces Cu²⁺",
   "pc_pc_refine",
   "Copper ions move through solution as anode dissolves and cathode plates. Noble insoluble impurities may collect at bottom.",
   "Why is Cu²⁺ concentration approximately steady during ideal electrorefining?",
   "<rect x=\"9\" y=\"43\" width=\"322\" height=\"108\" rx=\"2\" class=\"fill-soft\"/><rect x=\"35\" y=\"28\" width=\"34\" height=\"102\" rx=\"2\" class=\"fill-warn\"/><rect x=\"270\" y=\"28\" width=\"26\" height=\"102\" rx=\"2\" class=\"fill-warn\"/><text x=\"52\" y=\"19\" text-anchor=\"middle\" style=\"font-size:10.5px\">+ anode</text><text x=\"283\" y=\"19\" text-anchor=\"middle\" style=\"font-size:10.5px\">− cathode</text><text x=\"52\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cu</text><text x=\"283\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cu</text><line x1=\"76\" y1=\"78\" x2=\"258\" y2=\"78\" class=\"accent\"/><polygon points=\"258,78 251,74.8 251,81.2\" class=\"head\"/><text x=\"165\" y=\"69\" text-anchor=\"middle\" style=\"font-size:10.5px\">Cu²⁺</text><text x=\"165\" y=\"101\" text-anchor=\"middle\" style=\"font-size:10.5px\">electrolyte</text><circle cx=\"54\" cy=\"139\" r=\"4\" class=\"head-ink\"/><circle cx=\"66\" cy=\"142\" r=\"3\" class=\"head-ink\"/><circle cx=\"42\" cy=\"143\" r=\"2\" class=\"head-ink\"/><text x=\"119\" y=\"144\" text-anchor=\"middle\" style=\"font-size:10.5px\">anode mud</text>"
  ],
  [
   "Corrosion as coupled half-reactions",
   "Differential aeration corrosion under a water droplet",
   "pc_pc_rust",
   "Oxygen reduction is favoured near oxygen-rich droplet edges; oxygen-poor centre can become anodic. Electron path is through metal.",
   "Which region of the iron surface becomes anodic under differential aeration?",
   "<rect x=\"10\" y=\"107\" width=\"320\" height=\"42\" rx=\"0\" class=\"fill-soft\"/><path d=\"M20 107Q170 -15 320 107Z\" class=\"fill-soft\"/><text x=\"170\" y=\"42\" text-anchor=\"middle\" style=\"font-size:10.5px\">water droplet</text><text x=\"170\" y=\"78\" text-anchor=\"middle\" style=\"font-size:10.5px\">O₂-poor</text><text x=\"170\" y=\"94\" text-anchor=\"middle\" style=\"font-size:10.5px\">Fe²⁺ formed</text><text x=\"47\" y=\"93\" text-anchor=\"middle\" style=\"font-size:10.5px\">O₂-rich</text><text x=\"289\" y=\"93\" text-anchor=\"middle\" style=\"font-size:10.5px\">O₂-rich</text><line x1=\"164\" y1=\"127\" x2=\"60\" y2=\"127\" class=\"accent\"/><polygon points=\"60,127 67,130.2 67,123.8\" class=\"head\"/><line x1=\"176\" y1=\"127\" x2=\"280\" y2=\"127\" class=\"accent\"/><polygon points=\"280,127 273,123.8 273,130.2\" class=\"head\"/><text x=\"170\" y=\"143\" text-anchor=\"middle\" style=\"font-size:10.5px\">e⁻ through Fe</text><text x=\"170\" y=\"160\" text-anchor=\"middle\" style=\"font-size:10.5px\">anode center • cathodic edges</text>"
  ],
  [
   "Reaction entropy from temperature coefficient (extension)",
   "Cell temperature coefficient and reaction entropy",
   "pc_pc_entropyE",
   "When cell voltage increases with absolute T at fixed p/composition, ΔS=nF dE/dT is positive.",
   "How do you determine the sign of ΔS from an E-versus-T plot?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">E / V</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">T / K</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">280</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">310</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">340</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">.5</text><line x1=\"37\" y1=\"55.33\" x2=\"41\" y2=\"55.33\"/><text x=\"34\" y=\"58.33\" text-anchor=\"end\" style=\"font-size:9px\">.7</text><line x1=\"178\" y1=\"76.53\" x2=\"269.33\" y2=\"76.53\" class=\"gridline\"/><line x1=\"269.33\" y1=\"76.53\" x2=\"269.33\" y2=\"55.33\" class=\"gridline\"/><polyline points=\"41,108.33 315,44.73\" class=\"accent\"/><text x=\"118.63\" y=\"48.27\" text-anchor=\"start\" style=\"font-size:9.7px\">positive slope</text>"
  ]
 ],
 "Chemical kinetics": [
  [
   "Instantaneous rate from a tangent",
   "Tangent and secant are different measurements",
   "pc_pc_tangent",
   "A tangent at t=1 gives local instantaneous disappearance rate. A secant spanning t=0 and 2 gives average rate.",
   "Which line gives rate at precisely t=1?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">[A]/[A]₀</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"132.33\" y1=\"126\" x2=\"132.33\" y2=\"130\"/><text x=\"132.33\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"223.67\" y1=\"126\" x2=\"223.67\" y2=\"130\"/><text x=\"223.67\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">3</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"29.64\" x2=\"41\" y2=\"29.64\"/><text x=\"34\" y=\"32.64\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"132.33\" y1=\"126\" x2=\"132.33\" y2=\"90.55\" class=\"gridline\"/><polyline points=\"41,29.64 43.74,32.48 46.48,35.25 49.22,37.93 51.96,40.53 54.7,43.06 57.44,45.51 60.18,47.89 62.92,50.2 65.66,52.44 68.4,54.61 71.14,56.72 73.88,58.77 76.62,60.76 79.36,62.68 82.1,64.56 84.84,66.37 87.58,68.13 90.32,69.84 93.06,71.5 95.8,73.11 98.54,74.68 101.28,76.19 104.02,77.67 106.76,79.09 109.5,80.48 112.24,81.83 114.98,83.13 117.72,84.4 120.46,85.63 123.2,86.82 125.94,87.98 128.68,89.1 131.42,90.19 134.16,91.25 136.9,92.28 139.64,93.28 142.38,94.24 145.12,95.18 147.86,96.09 150.6,96.98 153.34,97.83 156.08,98.67 158.82,99.47 161.56,100.26 164.3,101.02 167.04,101.76 169.78,102.47 172.52,103.17 175.26,103.84 178,104.5 180.74,105.13 183.48,105.75 186.22,106.35 188.96,106.93 191.7,107.49 194.44,108.04 197.18,108.57 199.92,109.09 202.66,109.59 205.4,110.07 208.14,110.54 210.88,111 213.62,111.44 216.36,111.87 219.1,112.29 221.84,112.7 224.58,113.09 227.32,113.47 230.06,113.84 232.8,114.2 235.54,114.55 238.28,114.89 241.02,115.22 243.76,115.53 246.5,115.84 249.24,116.14 251.98,116.43 254.72,116.72 257.46,116.99 260.2,117.26 262.94,117.52 265.68,117.77 268.42,118.01 271.16,118.25 273.9,118.48 276.64,118.7 279.38,118.91 282.12,119.12 284.86,119.33 287.6,119.52 290.34,119.72 293.08,119.9 295.82,120.08 298.56,120.26 301.3,120.43 304.04,120.59 306.78,120.75 309.52,120.91 312.26,121.06 315,121.2\" class=\"accent\"/><polyline points=\"41,29.64 223.67,112.96\" class=\"dash\"/><polyline points=\"41,55.1 223.67,126\"/><text x=\"91.23\" y=\"41.2\" text-anchor=\"start\" style=\"font-size:9.7px\">secant</text><text x=\"141.47\" y=\"106.73\" text-anchor=\"start\" style=\"font-size:9.7px\">tangent</text><circle cx=\"132.33\" cy=\"90.55\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Stoichiometric rate versus disappearance constant",
   "2A consumed for each B formed",
   "pc_pc_ratecoeff",
   "For 2A→B, loss of A and gain of B have raw molar rates 2:1. Normalized rate is same.",
   "Which rate is twice the normalized reaction rate?",
   "<rect x=\"14\" y=\"33\" width=\"107\" height=\"68\" rx=\"5\" class=\"fill-soft\"/><text x=\"67.5\" y=\"57\" text-anchor=\"middle\" style=\"font-size:10.5px\">A particles</text><text x=\"67.5\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10.5px\">lost: 2</text><text x=\"67.5\" y=\"83\" text-anchor=\"middle\" style=\"font-size:10.5px\">−d[A]/dt</text><rect x=\"217\" y=\"33\" width=\"107\" height=\"68\" rx=\"5\" class=\"fill-soft\"/><text x=\"270.5\" y=\"57\" text-anchor=\"middle\" style=\"font-size:10.5px\">B particles</text><text x=\"270.5\" y=\"70\" text-anchor=\"middle\" style=\"font-size:10.5px\">gained: 1</text><text x=\"270.5\" y=\"83\" text-anchor=\"middle\" style=\"font-size:10.5px\">d[B]/dt</text><line x1=\"122\" y1=\"67\" x2=\"216\" y2=\"67\" class=\"accent\"/><polygon points=\"216,67 209,63.8 209,70.2\" class=\"head\"/><text x=\"170\" y=\"58\" text-anchor=\"middle\" style=\"font-size:10.5px\">reaction</text><text x=\"170\" y=\"133\" text-anchor=\"middle\" style=\"font-size:10.5px\">r = −½ d[A]/dt = d[B]/dt</text>"
  ],
  [
   "Successive half-life pattern (extension)",
   "Three orders and successive halvings",
   "pc_pc_halves",
   "Normalized concentrations halve at shrinking intervals for zero order, equal intervals for first, growing intervals for second. All curves chosen to have same first half-life.",
   "Which concentration decay has twice-as-long second half-life?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">C/C₀</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">time / first t½</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2</text><line x1=\"246.5\" y1=\"126\" x2=\"246.5\" y2=\"130\"/><text x=\"246.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">3</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"100.76\" x2=\"41\" y2=\"100.76\"/><text x=\"34\" y=\"103.76\" text-anchor=\"end\" style=\"font-size:9px\">.25</text><line x1=\"37\" y1=\"75.52\" x2=\"41\" y2=\"75.52\"/><text x=\"34\" y=\"78.52\" text-anchor=\"end\" style=\"font-size:9px\">.5</text><line x1=\"37\" y1=\"25.05\" x2=\"41\" y2=\"25.05\"/><text x=\"34\" y=\"28.05\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"41\" y1=\"100.76\" x2=\"246.5\" y2=\"100.76\" class=\"gridline\"/><line x1=\"41\" y1=\"75.52\" x2=\"109.5\" y2=\"75.52\" class=\"gridline\"/><polyline points=\"41,25.05 43.74,27.07 46.48,29.09 49.22,31.1 51.96,33.12 54.7,35.14 57.44,37.16 60.18,39.18 62.92,41.2 65.66,43.22 68.4,45.24 71.14,47.26 73.88,49.28 76.62,51.3 79.36,53.31 82.1,55.33 84.84,57.35 87.58,59.37 90.32,61.39 93.06,63.41 95.8,65.43 98.54,67.45 101.28,69.47 104.02,71.49 106.76,73.5 109.5,75.52 112.24,77.54 114.98,79.56 117.72,81.58 120.46,83.6 123.2,85.62 125.94,87.64 128.68,89.66 131.42,91.68 134.16,93.7 136.9,95.71 139.64,97.73 142.38,99.75 145.12,101.77 147.86,103.79 150.6,105.81 153.34,107.83 156.08,109.85 158.82,111.87 161.56,113.89 164.3,115.9 167.04,117.92 169.78,119.94 172.52,121.96 175.26,123.98 178,126 180.74,126 183.48,126 186.22,126 188.96,126 191.7,126 194.44,126 197.18,126 199.92,126 202.66,126 205.4,126 208.14,126 210.88,126 213.62,126 216.36,126 219.1,126 221.84,126 224.58,126 227.32,126 230.06,126 232.8,126 235.54,126 238.28,126 241.02,126 243.76,126 246.5,126 249.24,126 251.98,126 254.72,126 257.46,126 260.2,126 262.94,126 265.68,126 268.42,126 271.16,126 273.9,126 276.64,126 279.38,126 282.12,126 284.86,126 287.6,126 290.34,126 293.08,126 295.82,126 298.56,126 301.3,126 304.04,126 306.78,126 309.52,126 312.26,126 315,126\" class=\"dash\"/><polyline points=\"41,25.05 43.74,27.81 46.48,30.49 49.22,33.1 51.96,35.65 54.7,38.12 57.44,40.52 60.18,42.86 62.92,45.13 65.66,47.34 68.4,49.49 71.14,51.58 73.88,53.62 76.62,55.6 79.36,57.52 82.1,59.4 84.84,61.22 87.58,62.99 90.32,64.71 93.06,66.39 95.8,68.02 98.54,69.6 101.28,71.15 104.02,72.65 106.76,74.1 109.5,75.52 112.24,76.9 114.98,78.25 117.72,79.55 120.46,80.82 123.2,82.06 125.94,83.26 128.68,84.43 131.42,85.57 134.16,86.67 136.9,87.75 139.64,88.79 142.38,89.81 145.12,90.8 147.86,91.76 150.6,92.7 153.34,93.61 156.08,94.49 158.82,95.36 161.56,96.19 164.3,97.01 167.04,97.8 169.78,98.57 172.52,99.32 175.26,100.05 178,100.76 180.74,101.45 183.48,102.12 186.22,102.78 188.96,103.41 191.7,104.03 194.44,104.63 197.18,105.21 199.92,105.78 202.66,106.34 205.4,106.87 208.14,107.4 210.88,107.9 213.62,108.4 216.36,108.88 219.1,109.35 221.84,109.8 224.58,110.25 227.32,110.68 230.06,111.1 232.8,111.5 235.54,111.9 238.28,112.29 241.02,112.66 243.76,113.03 246.5,113.38 249.24,113.73 251.98,114.06 254.72,114.39 257.46,114.71 260.2,115.01 262.94,115.31 265.68,115.61 268.42,115.89 271.16,116.17 273.9,116.44 276.64,116.7 279.38,116.95 282.12,117.2 284.86,117.44 287.6,117.67 290.34,117.9 293.08,118.12 295.82,118.34 298.56,118.55 301.3,118.75 304.04,118.95 306.78,119.14 309.52,119.33 312.26,119.51 315,119.69\" class=\"accent\"/><polyline points=\"41,25.05 43.74,28.93 46.48,32.53 49.22,35.86 51.96,38.97 54.7,41.87 57.44,44.59 60.18,47.13 62.92,49.52 65.66,51.77 68.4,53.89 71.14,55.89 73.88,57.79 76.62,59.58 79.36,61.29 82.1,62.9 84.84,64.44 87.58,65.91 90.32,67.31 93.06,68.64 95.8,69.92 98.54,71.13 101.28,72.3 104.02,73.42 106.76,74.49 109.5,75.52 112.24,76.51 114.98,77.47 117.72,78.38 120.46,79.26 123.2,80.11 125.94,80.93 128.68,81.72 131.42,82.49 134.16,83.22 136.9,83.94 139.64,84.63 142.38,85.29 145.12,85.94 147.86,86.57 150.6,87.17 153.34,87.76 156.08,88.33 158.82,88.89 161.56,89.42 164.3,89.95 167.04,90.45 169.78,90.95 172.52,91.43 175.26,91.89 178,92.35 180.74,92.79 183.48,93.22 186.22,93.64 188.96,94.05 191.7,94.45 194.44,94.84 197.18,95.22 199.92,95.59 202.66,95.95 205.4,96.31 208.14,96.65 210.88,96.99 213.62,97.32 216.36,97.64 219.1,97.96 221.84,98.27 224.58,98.57 227.32,98.86 230.06,99.15 232.8,99.43 235.54,99.71 238.28,99.98 241.02,100.25 243.76,100.51 246.5,100.76 249.24,101.01 251.98,101.26 254.72,101.5 257.46,101.73 260.2,101.96 262.94,102.19 265.68,102.41 268.42,102.63 271.16,102.85 273.9,103.06 276.64,103.26 279.38,103.47 282.12,103.67 284.86,103.86 287.6,104.05 290.34,104.24 293.08,104.43 295.82,104.61 298.56,104.79 301.3,104.97 304.04,105.14 306.78,105.31 309.52,105.48 312.26,105.65 315,105.81\"/><text x=\"162.93\" y=\"123.48\" text-anchor=\"end\" style=\"font-size:9.7px\">0th</text><text x=\"219.1\" y=\"117.42\" text-anchor=\"middle\" style=\"font-size:9.7px\">1st</text><text x=\"297.88\" y=\"94.7\" text-anchor=\"end\" style=\"font-size:9.7px\">2nd</text><circle cx=\"109.5\" cy=\"75.52\" r=\"2.8\" class=\"head\"/><circle cx=\"143.75\" cy=\"100.76\" r=\"2.8\" class=\"head\"/><circle cx=\"178\" cy=\"100.76\" r=\"2.8\" class=\"head\"/><circle cx=\"246.5\" cy=\"100.76\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Linearizing the integrated law",
   "Linearized order diagnostics (second order is extension)",
   "pc_pc_linearforms",
   "Each plot is drawn schematically using its correct transformed ordinate and slope sign.",
   "Which vertical-axis transformation makes each order linear?",
   "<line x1=\"10\" y1=\"112\" x2=\"104\" y2=\"112\"/><polygon points=\"104,112 97,108.8 97,115.2\" class=\"head-ink\"/><line x1=\"10\" y1=\"112\" x2=\"10\" y2=\"24\"/><polygon points=\"10,24 6.8,31 13.2,31\" class=\"head-ink\"/><text x=\"10\" y=\"17\" text-anchor=\"start\" style=\"font-size:10.5px\">[A]</text><text x=\"104\" y=\"126\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"14\" y1=\"36\" x2=\"96\" y2=\"103\" class=\"accent\"/><text x=\"57\" y=\"151\" text-anchor=\"middle\" style=\"font-size:10.5px\">Zero order</text><line x1=\"122\" y1=\"112\" x2=\"216\" y2=\"112\"/><polygon points=\"216,112 209,108.8 209,115.2\" class=\"head-ink\"/><line x1=\"122\" y1=\"112\" x2=\"122\" y2=\"24\"/><polygon points=\"122,24 118.8,31 125.2,31\" class=\"head-ink\"/><text x=\"122\" y=\"17\" text-anchor=\"start\" style=\"font-size:10.5px\">ln[A]</text><text x=\"216\" y=\"126\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"126\" y1=\"36\" x2=\"208\" y2=\"103\" class=\"accent\"/><text x=\"169\" y=\"151\" text-anchor=\"middle\" style=\"font-size:10.5px\">First order</text><line x1=\"234\" y1=\"112\" x2=\"328\" y2=\"112\"/><polygon points=\"328,112 321,108.8 321,115.2\" class=\"head-ink\"/><line x1=\"234\" y1=\"112\" x2=\"234\" y2=\"24\"/><polygon points=\"234,24 230.8,31 237.2,31\" class=\"head-ink\"/><text x=\"234\" y=\"17\" text-anchor=\"start\" style=\"font-size:10.5px\">1/[A]</text><text x=\"328\" y=\"126\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"238\" y1=\"103\" x2=\"320\" y2=\"36\" class=\"accent\"/><text x=\"281\" y=\"151\" text-anchor=\"middle\" style=\"font-size:10.5px\">Second order</text>"
  ],
  [
   "Second-order one-variable law (extension)",
   "Second-order reciprocal concentration",
   "pc_pc_second",
   "When k=1 and C₀=1 in compatible scaled units, 1/C=1+t. Slope k and intercept 1/C₀.",
   "What do slope and intercept correspond to in the 1/C versus t plot?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">1/C (scaled)</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"106.73\" x2=\"41\" y2=\"106.73\"/><text x=\"34\" y=\"109.73\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"37\" y1=\"29.64\" x2=\"41\" y2=\"29.64\"/><text x=\"34\" y=\"32.64\" text-anchor=\"end\" style=\"font-size:9px\">5</text><line x1=\"109.5\" y1=\"87.45\" x2=\"246.5\" y2=\"87.45\" class=\"gridline\"/><line x1=\"246.5\" y1=\"87.45\" x2=\"246.5\" y2=\"48.91\" class=\"gridline\"/><polyline points=\"41,106.73 315,29.64\" class=\"accent\"/><text x=\"138.27\" y=\"54.69\" text-anchor=\"start\" style=\"font-size:9.7px\">slope k</text><circle cx=\"41\" cy=\"106.73\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Second-order A+B unequal starts (extension)",
   "Unequal initial amounts keep concentration difference fixed",
   "pc_pc_unequal",
   "For 1:1 A+B→P with a=1, b=2, k=1, [B]−[A]=1 at all times; A is limiting.",
   "Why does B retain a nonzero amount at complete conversion?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">concentration</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">time (scaled)</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">5</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"75.52\" x2=\"41\" y2=\"75.52\"/><text x=\"34\" y=\"78.52\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"37\" y1=\"25.05\" x2=\"41\" y2=\"25.05\"/><text x=\"34\" y=\"28.05\" text-anchor=\"end\" style=\"font-size:9px\">2</text><line x1=\"41\" y1=\"75.52\" x2=\"315\" y2=\"75.52\" class=\"gridline\"/><polyline points=\"41,75.52 43.74,80.22 46.48,84.3 49.22,87.87 51.96,91.02 54.7,93.81 57.44,96.3 60.18,98.54 62.92,100.55 65.66,102.38 68.4,104.03 71.14,105.54 73.88,106.91 76.62,108.17 79.36,109.33 82.1,110.39 84.84,111.37 87.58,112.28 90.32,113.12 93.06,113.9 95.8,114.62 98.54,115.3 101.28,115.92 104.02,116.51 106.76,117.05 109.5,117.56 112.24,118.04 114.98,118.48 117.72,118.9 120.46,119.29 123.2,119.66 125.94,120.01 128.68,120.33 131.42,120.64 134.16,120.93 136.9,121.2 139.64,121.45 142.38,121.69 145.12,121.92 147.86,122.13 150.6,122.34 153.34,122.53 156.08,122.71 158.82,122.88 161.56,123.04 164.3,123.19 167.04,123.34 169.78,123.47 172.52,123.6 175.26,123.72 178,123.84 180.74,123.95 183.48,124.05 186.22,124.15 188.96,124.24 191.7,124.33 194.44,124.42 197.18,124.5 199.92,124.57 202.66,124.64 205.4,124.71 208.14,124.78 210.88,124.84 213.62,124.89 216.36,124.95 219.1,125 221.84,125.05 224.58,125.1 227.32,125.14 230.06,125.19 232.8,125.23 235.54,125.26 238.28,125.3 241.02,125.34 243.76,125.37 246.5,125.4 249.24,125.43 251.98,125.46 254.72,125.48 257.46,125.51 260.2,125.53 262.94,125.56 265.68,125.58 268.42,125.6 271.16,125.62 273.9,125.64 276.64,125.66 279.38,125.67 282.12,125.69 284.86,125.7 287.6,125.72 290.34,125.73 293.08,125.75 295.82,125.76 298.56,125.77 301.3,125.78 304.04,125.79 306.78,125.8 309.52,125.81 312.26,125.82 315,125.83\" class=\"accent\"/><polyline points=\"41,25.05 43.74,29.74 46.48,33.82 49.22,37.39 51.96,40.54 54.7,43.33 57.44,45.83 60.18,48.06 62.92,50.08 65.66,51.9 68.4,53.55 71.14,55.06 73.88,56.43 76.62,57.69 79.36,58.85 82.1,59.92 84.84,60.9 87.58,61.8 90.32,62.64 93.06,63.42 95.8,64.15 98.54,64.82 101.28,65.45 104.02,66.03 106.76,66.57 109.5,67.08 112.24,67.56 114.98,68.01 117.72,68.42 120.46,68.82 123.2,69.19 125.94,69.53 128.68,69.86 131.42,70.16 134.16,70.45 136.9,70.72 139.64,70.98 142.38,71.22 145.12,71.44 147.86,71.66 150.6,71.86 153.34,72.05 156.08,72.23 158.82,72.4 161.56,72.56 164.3,72.72 167.04,72.86 169.78,73 172.52,73.13 175.26,73.25 178,73.36 180.74,73.47 183.48,73.58 186.22,73.68 188.96,73.77 191.7,73.86 194.44,73.94 197.18,74.02 199.92,74.1 202.66,74.17 205.4,74.24 208.14,74.3 210.88,74.36 213.62,74.42 216.36,74.47 219.1,74.53 221.84,74.58 224.58,74.62 227.32,74.67 230.06,74.71 232.8,74.75 235.54,74.79 238.28,74.82 241.02,74.86 243.76,74.89 246.5,74.92 249.24,74.95 251.98,74.98 254.72,75.01 257.46,75.03 260.2,75.06 262.94,75.08 265.68,75.1 268.42,75.12 271.16,75.14 273.9,75.16 276.64,75.18 279.38,75.2 282.12,75.21 284.86,75.23 287.6,75.24 290.34,75.26 293.08,75.27 295.82,75.28 298.56,75.29 301.3,75.3 304.04,75.32 306.78,75.33 309.52,75.34 312.26,75.34 315,75.35\"/><text x=\"260.2\" y=\"64.42\" text-anchor=\"start\" style=\"font-size:9.7px\">B</text><text x=\"249.24\" y=\"116.91\" text-anchor=\"start\" style=\"font-size:9.7px\">A</text>"
  ],
  [
   "Zero order with finite depletion",
   "Zero-order rate stops at depletion",
   "pc_pc_zeroend",
   "Example C₀=1 and k=0.25 gives C=0 at t=4; below zero extrapolation invalid.",
   "At what point must the ideal disappearance line terminate?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">C/C₀</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"223.67\" y1=\"126\" x2=\"223.67\" y2=\"130\"/><text x=\"223.67\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">6</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"25.05\" x2=\"41\" y2=\"25.05\"/><text x=\"34\" y=\"28.05\" text-anchor=\"end\" style=\"font-size:9px\">1</text><polyline points=\"41,25.05 223.67,126\" class=\"accent\"/><polyline points=\"223.67,126 315,126\"/><text x=\"232.8\" y=\"105.81\" text-anchor=\"start\" style=\"font-size:9.7px\">depleted</text><circle cx=\"223.67\" cy=\"126\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Concentration after repeated equal intervals",
   "Equal time, equal fraction removed for first order",
   "pc_pc_geometric",
   "Each equal interval of one half-life leaves half the preceding reactant. Absolute amount consumed becomes smaller.",
   "Is the amount consumed or fraction consumed constant per half-life?",
   "<rect x=\"26\" y=\"22\" width=\"42\" height=\"100\" rx=\"1\" class=\"fill-warn\"/><text x=\"47\" y=\"16\" text-anchor=\"middle\" style=\"font-size:10px\">100%</text><text x=\"47\" y=\"139\" text-anchor=\"middle\" style=\"font-size:10.5px\">0</text><rect x=\"91\" y=\"72\" width=\"42\" height=\"50\" rx=\"1\" class=\"fill-warn\"/><text x=\"112\" y=\"66\" text-anchor=\"middle\" style=\"font-size:10px\">50%</text><text x=\"112\" y=\"139\" text-anchor=\"middle\" style=\"font-size:10.5px\">1</text><rect x=\"156\" y=\"97\" width=\"42\" height=\"25\" rx=\"1\" class=\"fill-warn\"/><text x=\"177\" y=\"91\" text-anchor=\"middle\" style=\"font-size:10px\">25%</text><text x=\"177\" y=\"139\" text-anchor=\"middle\" style=\"font-size:10.5px\">2</text><rect x=\"221\" y=\"109.5\" width=\"42\" height=\"12.5\" rx=\"1\" class=\"fill-warn\"/><text x=\"242\" y=\"103.5\" text-anchor=\"middle\" style=\"font-size:10px\">12.5%</text><text x=\"242\" y=\"139\" text-anchor=\"middle\" style=\"font-size:10.5px\">3</text><rect x=\"286\" y=\"115.75\" width=\"42\" height=\"6.25\" rx=\"1\" class=\"fill-warn\"/><text x=\"307\" y=\"109.75\" text-anchor=\"middle\" style=\"font-size:10px\">6.25%</text><text x=\"307\" y=\"139\" text-anchor=\"middle\" style=\"font-size:10.5px\">4</text><line x1=\"12\" y1=\"122\" x2=\"330\" y2=\"122\"/><text x=\"170\" y=\"157\" text-anchor=\"middle\" style=\"font-size:10.5px\">Number of half-lives</text>"
  ],
  [
   "Ester hydrolysis: titre gap",
   "Product titre rises toward final titre",
   "pc_pc_titreup",
   "Example V₀=8, V∞=38 mL. After one half-life, titre is 23 mL and gap to V∞ halves.",
   "Why must V∞−Vt be used rather than Vt itself?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">titre / mL</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t / t½</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"105.81\" x2=\"41\" y2=\"105.81\"/><text x=\"34\" y=\"108.81\" text-anchor=\"end\" style=\"font-size:9px\">8</text><line x1=\"37\" y1=\"67.95\" x2=\"41\" y2=\"67.95\"/><text x=\"34\" y=\"70.95\" text-anchor=\"end\" style=\"font-size:9px\">23</text><line x1=\"37\" y1=\"30.1\" x2=\"41\" y2=\"30.1\"/><text x=\"34\" y=\"33.1\" text-anchor=\"end\" style=\"font-size:9px\">38</text><line x1=\"41\" y1=\"30.1\" x2=\"315\" y2=\"30.1\" class=\"gridline\"/><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"67.95\" class=\"gridline\"/><polyline points=\"41,105.81 43.74,103.74 46.48,101.73 49.22,99.77 51.96,97.86 54.7,96.01 57.44,94.21 60.18,92.45 62.92,90.75 65.66,89.09 68.4,87.48 71.14,85.91 73.88,84.38 76.62,82.9 79.36,81.45 82.1,80.05 84.84,78.68 87.58,77.35 90.32,76.06 93.06,74.8 95.8,73.58 98.54,72.39 101.28,71.24 104.02,70.11 106.76,69.02 109.5,67.95 112.24,66.92 114.98,65.91 117.72,64.93 120.46,63.98 123.2,63.05 125.94,62.15 128.68,61.27 131.42,60.42 134.16,59.59 136.9,58.79 139.64,58 142.38,57.24 145.12,56.5 147.86,55.77 150.6,55.07 153.34,54.39 156.08,53.72 158.82,53.08 161.56,52.45 164.3,51.84 167.04,51.24 169.78,50.67 172.52,50.1 175.26,49.56 178,49.02 180.74,48.51 183.48,48 186.22,47.51 188.96,47.04 191.7,46.57 194.44,46.12 197.18,45.68 199.92,45.26 202.66,44.84 205.4,44.44 208.14,44.05 210.88,43.67 213.62,43.3 216.36,42.93 219.1,42.58 221.84,42.24 224.58,41.91 227.32,41.59 230.06,41.27 232.8,40.97 235.54,40.67 238.28,40.38 241.02,40.1 243.76,39.83 246.5,39.56 249.24,39.3 251.98,39.05 254.72,38.8 257.46,38.57 260.2,38.33 262.94,38.11 265.68,37.89 268.42,37.68 271.16,37.47 273.9,37.27 276.64,37.07 279.38,36.88 282.12,36.7 284.86,36.51 287.6,36.34 290.34,36.17 293.08,36 295.82,35.84 298.56,35.68 301.3,35.53 304.04,35.38 306.78,35.24 309.52,35.1 312.26,34.96 315,34.83\" class=\"accent\"/><text x=\"308.15\" y=\"23.79\" text-anchor=\"end\" style=\"font-size:9.7px\">V∞</text><text x=\"171.15\" y=\"103.29\" text-anchor=\"middle\" style=\"font-size:9.7px\">gap at t=0: 30 mL</text><circle cx=\"109.5\" cy=\"67.95\" r=\"2.8\" class=\"head\"/><line x1=\"41\" y1=\"105.81\" x2=\"41\" y2=\"30.1\"/><polygon points=\"41,30.1 37.8,37.1 44.2,37.1\" class=\"head-ink\"/><line x1=\"111\" y1=\"67.95\" x2=\"111\" y2=\"30.1\"/><polygon points=\"111,30.1 107.8,37.1 114.2,37.1\" class=\"head-ink\"/><text x=\"115\" y=\"48\" text-anchor=\"start\" style=\"font-size:9px\">15</text>"
  ],
  [
   "Optical rotation monitoring",
   "Rotation can cross zero before completion",
   "pc_pc_rot",
   "Rotation decreases from +30° toward −40°; after one half-life α=−5°, not zero.",
   "At which rotation is half the initial reactant left?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">angle / °</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t / t½</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"119.38\" x2=\"41\" y2=\"119.38\"/><text x=\"34\" y=\"122.38\" text-anchor=\"end\" style=\"font-size:9px\">−40</text><line x1=\"37\" y1=\"73\" x2=\"41\" y2=\"73\"/><text x=\"34\" y=\"76\" text-anchor=\"end\" style=\"font-size:9px\">−5</text><line x1=\"37\" y1=\"26.62\" x2=\"41\" y2=\"26.62\"/><text x=\"34\" y=\"29.62\" text-anchor=\"end\" style=\"font-size:9px\">30</text><line x1=\"41\" y1=\"66.38\" x2=\"315\" y2=\"66.38\" class=\"gridline\"/><line x1=\"41\" y1=\"119.38\" x2=\"315\" y2=\"119.38\" class=\"gridline\"/><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"73\" class=\"gridline\"/><polyline points=\"41,26.62 43.74,29.16 46.48,31.63 49.22,34.03 51.96,36.36 54.7,38.63 57.44,40.84 60.18,42.99 62.92,45.08 65.66,47.11 68.4,49.08 71.14,51.01 73.88,52.88 76.62,54.69 79.36,56.46 82.1,58.18 84.84,59.86 87.58,61.48 90.32,63.07 93.06,64.61 95.8,66.1 98.54,67.56 101.28,68.98 104.02,70.36 106.76,71.7 109.5,73 112.24,74.27 114.98,75.5 117.72,76.7 120.46,77.87 123.2,79 125.94,80.11 128.68,81.18 131.42,82.23 134.16,83.24 136.9,84.23 139.64,85.19 142.38,86.13 145.12,87.03 147.86,87.92 150.6,88.78 153.34,89.62 156.08,90.43 158.82,91.22 161.56,91.99 164.3,92.74 167.04,93.47 169.78,94.18 172.52,94.87 175.26,95.54 178,96.19 180.74,96.82 183.48,97.44 186.22,98.04 188.96,98.62 191.7,99.19 194.44,99.74 197.18,100.28 199.92,100.8 202.66,101.31 205.4,101.8 208.14,102.28 210.88,102.75 213.62,103.2 216.36,103.65 219.1,104.08 221.84,104.5 224.58,104.9 227.32,105.3 230.06,105.68 232.8,106.06 235.54,106.42 238.28,106.78 241.02,107.12 243.76,107.46 246.5,107.78 249.24,108.1 251.98,108.41 254.72,108.71 257.46,109 260.2,109.28 262.94,109.56 265.68,109.83 268.42,110.09 271.16,110.34 273.9,110.59 276.64,110.83 279.38,111.06 282.12,111.29 284.86,111.51 287.6,111.73 290.34,111.94 293.08,112.14 295.82,112.34 298.56,112.53 301.3,112.72 304.04,112.9 306.78,113.08 309.52,113.25 312.26,113.42 315,113.58\" class=\"accent\"/><text x=\"164.3\" y=\"112.75\" text-anchor=\"middle\" style=\"font-size:9.7px\">α∞ = −40°</text><circle cx=\"109.5\" cy=\"73\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "First-order total-pressure gap",
   "Total pressure rises while reactant falls",
   "pc_pc_pressure",
   "Pure A→2 products starts P₀=300 torr; after one half-life PA=150 and Ptotal=450; P∞=600.",
   "At halfway conversion, what are the reactant and total pressures?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">P / torr</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t / t½</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"101.54\" x2=\"41\" y2=\"101.54\"/><text x=\"34\" y=\"104.54\" text-anchor=\"end\" style=\"font-size:9px\">150</text><line x1=\"37\" y1=\"77.08\" x2=\"41\" y2=\"77.08\"/><text x=\"34\" y=\"80.08\" text-anchor=\"end\" style=\"font-size:9px\">300</text><line x1=\"37\" y1=\"52.62\" x2=\"41\" y2=\"52.62\"/><text x=\"34\" y=\"55.62\" text-anchor=\"end\" style=\"font-size:9px\">450</text><line x1=\"37\" y1=\"28.15\" x2=\"41\" y2=\"28.15\"/><text x=\"34\" y=\"31.15\" text-anchor=\"end\" style=\"font-size:9px\">600</text><line x1=\"41\" y1=\"28.15\" x2=\"315\" y2=\"28.15\" class=\"gridline\"/><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"52.62\" class=\"gridline\"/><polyline points=\"41,77.08 43.74,75.74 46.48,74.44 49.22,73.17 51.96,71.94 54.7,70.74 57.44,69.58 60.18,68.45 62.92,67.34 65.66,66.27 68.4,65.23 71.14,64.22 73.88,63.23 76.62,62.27 79.36,61.34 82.1,60.43 84.84,59.55 87.58,58.69 90.32,57.85 93.06,57.04 95.8,56.25 98.54,55.48 101.28,54.74 104.02,54.01 106.76,53.3 109.5,52.62 112.24,51.95 114.98,51.3 117.72,50.66 120.46,50.05 123.2,49.45 125.94,48.87 128.68,48.3 131.42,47.75 134.16,47.21 136.9,46.69 139.64,46.19 142.38,45.69 145.12,45.21 147.86,44.75 150.6,44.29 153.34,43.85 156.08,43.42 158.82,43 161.56,42.6 164.3,42.2 167.04,41.82 169.78,41.45 172.52,41.08 175.26,40.73 178,40.38 180.74,40.05 183.48,39.72 186.22,39.41 188.96,39.1 191.7,38.8 194.44,38.51 197.18,38.23 199.92,37.95 202.66,37.68 205.4,37.42 208.14,37.17 210.88,36.92 213.62,36.68 216.36,36.45 219.1,36.22 221.84,36 224.58,35.79 227.32,35.58 230.06,35.38 232.8,35.18 235.54,34.99 238.28,34.8 241.02,34.62 243.76,34.44 246.5,34.27 249.24,34.1 251.98,33.94 254.72,33.78 257.46,33.63 260.2,33.48 262.94,33.33 265.68,33.19 268.42,33.05 271.16,32.92 273.9,32.79 276.64,32.66 279.38,32.54 282.12,32.42 284.86,32.3 287.6,32.19 290.34,32.08 293.08,31.97 295.82,31.87 298.56,31.76 301.3,31.67 304.04,31.57 306.78,31.48 309.52,31.39 312.26,31.3 315,31.21\" class=\"accent\"/><polyline points=\"41,77.08 43.74,78.41 46.48,79.72 49.22,80.98 51.96,82.21 54.7,83.41 57.44,84.57 60.18,85.71 62.92,86.81 65.66,87.88 68.4,88.92 71.14,89.94 73.88,90.92 76.62,91.88 79.36,92.82 82.1,93.72 84.84,94.61 87.58,95.46 90.32,96.3 93.06,97.11 95.8,97.9 98.54,98.67 101.28,99.42 104.02,100.14 106.76,100.85 109.5,101.54 112.24,102.21 114.98,102.86 117.72,103.49 120.46,104.11 123.2,104.7 125.94,105.29 128.68,105.85 131.42,106.4 134.16,106.94 136.9,107.46 139.64,107.97 142.38,108.46 145.12,108.94 147.86,109.41 150.6,109.86 153.34,110.3 156.08,110.73 158.82,111.15 161.56,111.56 164.3,111.95 167.04,112.33 169.78,112.71 172.52,113.07 175.26,113.43 178,113.77 180.74,114.1 183.48,114.43 186.22,114.75 188.96,115.05 191.7,115.35 194.44,115.64 197.18,115.93 199.92,116.2 202.66,116.47 205.4,116.73 208.14,116.98 210.88,117.23 213.62,117.47 216.36,117.7 219.1,117.93 221.84,118.15 224.58,118.37 227.32,118.57 230.06,118.78 232.8,118.98 235.54,119.17 238.28,119.35 241.02,119.54 243.76,119.71 246.5,119.88 249.24,120.05 251.98,120.21 254.72,120.37 257.46,120.53 260.2,120.68 262.94,120.82 265.68,120.96 268.42,121.1 271.16,121.24 273.9,121.37 276.64,121.49 279.38,121.62 282.12,121.74 284.86,121.85 287.6,121.97 290.34,122.08 293.08,122.18 295.82,122.29 298.56,122.39 301.3,122.49 304.04,122.58 306.78,122.68 309.52,122.77 312.26,122.86 315,122.94\"/><text x=\"304.73\" y=\"42.83\" text-anchor=\"end\" style=\"font-size:9.7px\">total</text><text x=\"287.6\" y=\"110.51\" text-anchor=\"end\" style=\"font-size:9.7px\">A only</text><circle cx=\"109.5\" cy=\"52.62\" r=\"2.8\" class=\"head\"/><circle cx=\"109.5\" cy=\"101.54\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Pressure formula: 2A→B+C or 2A→B",
   "Gas contraction can also be monitored",
   "pc_pc_contract",
   "Pure 2A→B initially P₀=600 torr, P∞=300 torr. At one half-life of A, total pressure=450 torr.",
   "What pressure does total pressure approach in this contraction?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">P / torr</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t / t½</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"77.08\" x2=\"41\" y2=\"77.08\"/><text x=\"34\" y=\"80.08\" text-anchor=\"end\" style=\"font-size:9px\">300</text><line x1=\"37\" y1=\"52.62\" x2=\"41\" y2=\"52.62\"/><text x=\"34\" y=\"55.62\" text-anchor=\"end\" style=\"font-size:9px\">450</text><line x1=\"37\" y1=\"28.15\" x2=\"41\" y2=\"28.15\"/><text x=\"34\" y=\"31.15\" text-anchor=\"end\" style=\"font-size:9px\">600</text><line x1=\"41\" y1=\"77.08\" x2=\"315\" y2=\"77.08\" class=\"gridline\"/><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"52.62\" class=\"gridline\"/><polyline points=\"41,28.15 43.74,29.49 46.48,30.79 49.22,32.06 51.96,33.29 54.7,34.49 57.44,35.65 60.18,36.78 62.92,37.89 65.66,38.96 68.4,40 71.14,41.01 73.88,42 76.62,42.96 79.36,43.89 82.1,44.8 84.84,45.68 87.58,46.54 90.32,47.38 93.06,48.19 95.8,48.98 98.54,49.75 101.28,50.49 104.02,51.22 106.76,51.93 109.5,52.62 112.24,53.28 114.98,53.93 117.72,54.57 120.46,55.18 123.2,55.78 125.94,56.36 128.68,56.93 131.42,57.48 134.16,58.02 136.9,58.54 139.64,59.05 142.38,59.54 145.12,60.02 147.86,60.48 150.6,60.94 153.34,61.38 156.08,61.81 158.82,62.23 161.56,62.63 164.3,63.03 167.04,63.41 169.78,63.79 172.52,64.15 175.26,64.5 178,64.85 180.74,65.18 183.48,65.51 186.22,65.82 188.96,66.13 191.7,66.43 194.44,66.72 197.18,67 199.92,67.28 202.66,67.55 205.4,67.81 208.14,68.06 210.88,68.31 213.62,68.55 216.36,68.78 219.1,69.01 221.84,69.23 224.58,69.44 227.32,69.65 230.06,69.85 232.8,70.05 235.54,70.24 238.28,70.43 241.02,70.61 243.76,70.79 246.5,70.96 249.24,71.13 251.98,71.29 254.72,71.45 257.46,71.6 260.2,71.75 262.94,71.9 265.68,72.04 268.42,72.18 271.16,72.31 273.9,72.44 276.64,72.57 279.38,72.69 282.12,72.81 284.86,72.93 287.6,73.04 290.34,73.15 293.08,73.26 295.82,73.36 298.56,73.47 301.3,73.56 304.04,73.66 306.78,73.75 309.52,73.84 312.26,73.93 315,74.02\" class=\"accent\"/><polyline points=\"41,28.15 43.74,30.83 46.48,33.43 49.22,35.96 51.96,38.43 54.7,40.82 57.44,43.15 60.18,45.41 62.92,47.62 65.66,49.76 68.4,51.85 71.14,53.87 73.88,55.85 76.62,57.76 79.36,59.63 82.1,61.45 84.84,63.21 87.58,64.93 90.32,66.6 93.06,68.22 95.8,69.8 98.54,71.34 101.28,72.83 104.02,74.29 106.76,75.7 109.5,77.08 112.24,78.41 114.98,79.72 117.72,80.98 120.46,82.21 123.2,83.41 125.94,84.57 128.68,85.71 131.42,86.81 134.16,87.88 136.9,88.92 139.64,89.94 142.38,90.92 145.12,91.88 147.86,92.82 150.6,93.72 153.34,94.61 156.08,95.46 158.82,96.3 161.56,97.11 164.3,97.9 167.04,98.67 169.78,99.42 172.52,100.14 175.26,100.85 178,101.54 180.74,102.21 183.48,102.86 186.22,103.49 188.96,104.11 191.7,104.7 194.44,105.29 197.18,105.85 199.92,106.4 202.66,106.94 205.4,107.46 208.14,107.97 210.88,108.46 213.62,108.94 216.36,109.41 219.1,109.86 221.84,110.3 224.58,110.73 227.32,111.15 230.06,111.56 232.8,111.95 235.54,112.33 238.28,112.71 241.02,113.07 243.76,113.43 246.5,113.77 249.24,114.1 251.98,114.43 254.72,114.75 257.46,115.05 260.2,115.35 262.94,115.64 265.68,115.93 268.42,116.2 271.16,116.47 273.9,116.73 276.64,116.98 279.38,117.23 282.12,117.47 284.86,117.7 287.6,117.93 290.34,118.15 293.08,118.37 295.82,118.57 298.56,118.78 301.3,118.98 304.04,119.17 306.78,119.35 309.52,119.54 312.26,119.71 315,119.88\"/><text x=\"294.45\" y=\"66.48\" text-anchor=\"end\" style=\"font-size:9.7px\">total</text><text x=\"294.45\" y=\"106.43\" text-anchor=\"end\" style=\"font-size:9.7px\">A only</text><circle cx=\"109.5\" cy=\"52.62\" r=\"2.8\" class=\"head\"/><circle cx=\"109.5\" cy=\"77.08\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Pseudo-order criterion and k observation",
   "Pseudo-first-order excess reactant",
   "pc_pc_excess",
   "For illustrative [A]₀=0.1 M and [B]₀=1.0 M in 1:1 reaction, B only changes by at most 10%; A can change by 100%.",
   "Why may B be treated approximately constant despite being consumed?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">C / M</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">fraction A reacted</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"116.54\" x2=\"41\" y2=\"116.54\"/><text x=\"34\" y=\"119.54\" text-anchor=\"end\" style=\"font-size:9px\">.1</text><line x1=\"37\" y1=\"31.36\" x2=\"41\" y2=\"31.36\"/><text x=\"34\" y=\"34.36\" text-anchor=\"end\" style=\"font-size:9px\">1</text><polyline points=\"41,31.36 315,40.82\"/><polyline points=\"41,116.54 315,126\" class=\"accent\"/><text x=\"178\" y=\"28.04\" text-anchor=\"middle\" style=\"font-size:9.7px\">B excess</text><text x=\"117.72\" y=\"108.96\" text-anchor=\"start\" style=\"font-size:9.7px\">A</text>"
  ],
  [
   "Reversible first-order reaction (extension)",
   "Reversible reaction approaches nonzero A equilibrium",
   "pc_pc_reversible",
   "With equilibrium A=0.7 A₀, first relaxation half-life leaves 0.85 A₀; equilibrium gap, rather than A, is halved.",
   "Can A ever reach 0.50 A₀ in this example?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">A/A₀</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t / relaxation t½</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"130\"/><text x=\"109.5\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"77.82\" x2=\"41\" y2=\"77.82\"/><text x=\"34\" y=\"80.82\" text-anchor=\"end\" style=\"font-size:9px\">.5</text><line x1=\"37\" y1=\"58.55\" x2=\"41\" y2=\"58.55\"/><text x=\"34\" y=\"61.55\" text-anchor=\"end\" style=\"font-size:9px\">.7</text><line x1=\"37\" y1=\"44.09\" x2=\"41\" y2=\"44.09\"/><text x=\"34\" y=\"47.09\" text-anchor=\"end\" style=\"font-size:9px\">.85</text><line x1=\"37\" y1=\"29.64\" x2=\"41\" y2=\"29.64\"/><text x=\"34\" y=\"32.64\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"41\" y1=\"58.55\" x2=\"315\" y2=\"58.55\" class=\"gridline\"/><line x1=\"41\" y1=\"77.82\" x2=\"315\" y2=\"77.82\" class=\"gridline\"/><line x1=\"109.5\" y1=\"126\" x2=\"109.5\" y2=\"44.09\" class=\"gridline\"/><polyline points=\"41,29.64 43.74,30.43 46.48,31.2 49.22,31.94 51.96,32.67 54.7,33.38 57.44,34.07 60.18,34.74 62.92,35.39 65.66,36.02 68.4,36.64 71.14,37.24 73.88,37.82 76.62,38.39 79.36,38.94 82.1,39.47 84.84,39.99 87.58,40.5 90.32,40.99 93.06,41.47 95.8,41.94 98.54,42.4 101.28,42.84 104.02,43.27 106.76,43.68 109.5,44.09 112.24,44.49 114.98,44.87 117.72,45.24 120.46,45.61 123.2,45.96 125.94,46.31 128.68,46.64 131.42,46.97 134.16,47.28 136.9,47.59 139.64,47.89 142.38,48.18 145.12,48.47 147.86,48.74 150.6,49.01 153.34,49.27 156.08,49.52 158.82,49.77 161.56,50.01 164.3,50.24 167.04,50.47 169.78,50.69 172.52,50.91 175.26,51.11 178,51.32 180.74,51.52 183.48,51.71 186.22,51.9 188.96,52.08 191.7,52.25 194.44,52.43 197.18,52.59 199.92,52.76 202.66,52.91 205.4,53.07 208.14,53.22 210.88,53.36 213.62,53.51 216.36,53.64 219.1,53.78 221.84,53.91 224.58,54.03 227.32,54.16 230.06,54.28 232.8,54.39 235.54,54.51 238.28,54.62 241.02,54.73 243.76,54.83 246.5,54.93 249.24,55.03 251.98,55.13 254.72,55.22 257.46,55.31 260.2,55.4 262.94,55.49 265.68,55.57 268.42,55.65 271.16,55.73 273.9,55.81 276.64,55.88 279.38,55.95 282.12,56.03 284.86,56.09 287.6,56.16 290.34,56.23 293.08,56.29 295.82,56.35 298.56,56.41 301.3,56.47 304.04,56.53 306.78,56.58 309.52,56.64 312.26,56.69 315,56.74\" class=\"accent\"/><text x=\"308.15\" y=\"52.76\" text-anchor=\"end\" style=\"font-size:9.7px\">equilibrium .7</text><circle cx=\"109.5\" cy=\"44.09\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Series reactions: appearance of intermediate (extension)",
   "Consecutive A→B→C concentrations",
   "pc_pc_series",
   "Example k₁=k₂: A decays, B rises then falls, C accumulates. Total normalized concentration remains one.",
   "At which point is intermediate formation rate equal to consumption rate?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">C/C₀</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">kt</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"95.8\" y1=\"126\" x2=\"95.8\" y2=\"130\"/><text x=\"95.8\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">5</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"25.05\" x2=\"41\" y2=\"25.05\"/><text x=\"34\" y=\"28.05\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"95.8\" y1=\"126\" x2=\"95.8\" y2=\"88.86\" class=\"gridline\"/><polyline points=\"41,25.05 43.74,29.97 46.48,34.65 49.22,39.11 51.96,43.35 54.7,47.38 57.44,51.21 60.18,54.86 62.92,58.33 65.66,61.63 68.4,64.77 71.14,67.76 73.88,70.6 76.62,73.3 79.36,75.87 82.1,78.31 84.84,80.64 87.58,82.85 90.32,84.96 93.06,86.96 95.8,88.86 98.54,90.67 101.28,92.4 104.02,94.03 106.76,95.59 109.5,97.08 112.24,98.49 114.98,99.83 117.72,101.11 120.46,102.32 123.2,103.47 125.94,104.57 128.68,105.62 131.42,106.61 134.16,107.56 136.9,108.46 139.64,109.31 142.38,110.13 145.12,110.9 147.86,111.64 150.6,112.34 153.34,113 156.08,113.64 158.82,114.24 161.56,114.81 164.3,115.36 167.04,115.88 169.78,116.37 172.52,116.84 175.26,117.29 178,117.71 180.74,118.12 183.48,118.5 186.22,118.87 188.96,119.22 191.7,119.55 194.44,119.86 197.18,120.16 199.92,120.45 202.66,120.72 205.4,120.97 208.14,121.22 210.88,121.45 213.62,121.67 216.36,121.88 219.1,122.09 221.84,122.28 224.58,122.46 227.32,122.63 230.06,122.8 232.8,122.95 235.54,123.1 238.28,123.24 241.02,123.38 243.76,123.5 246.5,123.63 249.24,123.74 251.98,123.85 254.72,123.96 257.46,124.06 260.2,124.15 262.94,124.24 265.68,124.33 268.42,124.41 271.16,124.49 273.9,124.56 276.64,124.63 279.38,124.7 282.12,124.76 284.86,124.82 287.6,124.88 290.34,124.93 293.08,124.99 295.82,125.03 298.56,125.08 301.3,125.13 304.04,125.17 306.78,125.21 309.52,125.25 312.26,125.28 315,125.32\"/><polyline points=\"41,126 43.74,121.2 46.48,116.87 49.22,112.97 51.96,109.47 54.7,106.34 57.44,103.56 60.18,101.1 62.92,98.93 65.66,97.03 68.4,95.38 71.14,93.97 73.88,92.76 76.62,91.74 79.36,90.91 82.1,90.24 84.84,89.71 87.58,89.32 90.32,89.06 93.06,88.91 95.8,88.86 98.54,88.91 101.28,89.04 104.02,89.24 106.76,89.51 109.5,89.85 112.24,90.23 114.98,90.67 117.72,91.15 120.46,91.66 123.2,92.21 125.94,92.79 128.68,93.39 131.42,94.01 134.16,94.65 136.9,95.3 139.64,95.96 142.38,96.63 145.12,97.31 147.86,97.99 150.6,98.68 153.34,99.36 156.08,100.04 158.82,100.72 161.56,101.39 164.3,102.06 167.04,102.72 169.78,103.37 172.52,104.02 175.26,104.66 178,105.28 180.74,105.9 183.48,106.5 186.22,107.1 188.96,107.68 191.7,108.25 194.44,108.81 197.18,109.36 199.92,109.89 202.66,110.41 205.4,110.92 208.14,111.42 210.88,111.9 213.62,112.37 216.36,112.83 219.1,113.28 221.84,113.71 224.58,114.13 227.32,114.55 230.06,114.94 232.8,115.33 235.54,115.71 238.28,116.07 241.02,116.42 243.76,116.77 246.5,117.1 249.24,117.42 251.98,117.73 254.72,118.03 257.46,118.32 260.2,118.6 262.94,118.88 265.68,119.14 268.42,119.4 271.16,119.64 273.9,119.88 276.64,120.11 279.38,120.33 282.12,120.55 284.86,120.75 287.6,120.95 290.34,121.15 293.08,121.33 295.82,121.51 298.56,121.68 301.3,121.85 304.04,122.01 306.78,122.17 309.52,122.32 312.26,122.46 315,122.6\" class=\"accent\"/><polyline points=\"41,126 43.74,125.88 46.48,125.53 49.22,124.97 51.96,124.23 54.7,123.32 57.44,122.27 60.18,121.09 62.92,119.79 65.66,118.38 68.4,116.89 71.14,115.33 73.88,113.69 76.62,112.01 79.36,110.27 82.1,108.5 84.84,106.7 87.58,104.87 90.32,103.03 93.06,101.18 95.8,99.32 98.54,97.47 101.28,95.62 104.02,93.77 106.76,91.94 109.5,90.13 112.24,88.33 114.98,86.55 117.72,84.79 120.46,83.06 123.2,81.36 125.94,79.69 128.68,78.04 131.42,76.43 134.16,74.84 136.9,73.29 139.64,71.77 142.38,70.29 145.12,68.84 147.86,67.42 150.6,66.03 153.34,64.69 156.08,63.37 158.82,62.09 161.56,60.84 164.3,59.63 167.04,58.45 169.78,57.3 172.52,56.19 175.26,55.1 178,54.05 180.74,53.03 183.48,52.04 186.22,51.08 188.96,50.15 191.7,49.25 194.44,48.38 197.18,47.53 199.92,46.71 202.66,45.92 205.4,45.15 208.14,44.41 210.88,43.69 213.62,43 216.36,42.33 219.1,41.68 221.84,41.06 224.58,40.45 227.32,39.87 230.06,39.31 232.8,38.77 235.54,38.24 238.28,37.74 241.02,37.25 243.76,36.78 246.5,36.32 249.24,35.89 251.98,35.47 254.72,35.06 257.46,34.67 260.2,34.29 262.94,33.93 265.68,33.58 268.42,33.24 271.16,32.92 273.9,32.61 276.64,32.31 279.38,32.02 282.12,31.74 284.86,31.47 287.6,31.22 290.34,30.97 293.08,30.73 295.82,30.5 298.56,30.28 301.3,30.07 304.04,29.87 306.78,29.67 309.52,29.48 312.26,29.3 315,29.13\" class=\"dash\"/><text x=\"57.44\" y=\"39.18\" text-anchor=\"start\" style=\"font-size:9.7px\">A</text><text x=\"112.24\" y=\"81.58\" text-anchor=\"start\" style=\"font-size:9.7px\">B</text><text x=\"304.04\" y=\"35.14\" text-anchor=\"end\" style=\"font-size:9.7px\">C</text><circle cx=\"95.8\" cy=\"88.86\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Parallel product selectivity (extension)",
   "Competing channels with constant branching",
   "pc_pc_parallel",
   "For independent first-order channels A→B and A→C at kB=3kC, B:C=3:1 among products, provided only A initially.",
   "What fraction of converted A ends up as B?",
   "<rect x=\"11\" y=\"62\" width=\"72\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><text x=\"47\" y=\"79.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">A</text><text x=\"47\" y=\"92.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">reactant</text><rect x=\"215\" y=\"8\" width=\"113\" height=\"50\" rx=\"5\" class=\"fill-warn\"/><text x=\"271.5\" y=\"29.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">B</text><text x=\"271.5\" y=\"42.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">75% of converted</text><rect x=\"215\" y=\"107\" width=\"113\" height=\"50\" rx=\"5\" class=\"fill-soft\"/><text x=\"271.5\" y=\"128.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">C</text><text x=\"271.5\" y=\"141.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">25% of converted</text><line x1=\"83\" y1=\"74\" x2=\"214\" y2=\"32\" class=\"accent\"/><polygon points=\"214,32 206.36,31.09 208.31,37.18\" class=\"head\"/><line x1=\"83\" y1=\"92\" x2=\"214\" y2=\"132\"/><polygon points=\"214,132 208.24,126.9 206.37,133.02\" class=\"head-ink\"/><text x=\"147\" y=\"39\" text-anchor=\"middle\" style=\"font-size:10.5px\">kB=3k</text><text x=\"145\" y=\"136\" text-anchor=\"middle\" style=\"font-size:10.5px\">kC=k</text>"
  ],
  [
   "Activation energy in base-10 Arrhenius form",
   "Arrhenius straight line on reciprocal-Kelvin axis",
   "pc_pc_arrh",
   "As temperature rises, 1/T falls and k increases. ln k vs 1/T slope is −Ea/R; actual units matter.",
   "Which direction along x corresponds to increasing temperature?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">ln k</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">1/T  →</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">low</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">high</text><line x1=\"109.5\" y1=\"50.92\" x2=\"246.5\" y2=\"50.92\" class=\"gridline\"/><line x1=\"246.5\" y1=\"50.92\" x2=\"246.5\" y2=\"95.08\" class=\"gridline\"/><polyline points=\"41,28.83 315,117.17\" class=\"accent\"/><text x=\"150.6\" y=\"37.14\" text-anchor=\"start\" style=\"font-size:9.7px\">slope −Ea/R</text><text x=\"205.4\" y=\"111.87\" text-anchor=\"middle\" style=\"font-size:9.7px\">higher T ←</text>"
  ],
  [
   "Activation diagram invariants",
   "Catalyst lowers both activation barriers",
   "pc_pc_energy",
   "Catalysed path has lower barrier; R and P endpoint energies identical for both routes. This schematic exothermic profile has lower product energy.",
   "Which energy quantity is unchanged on adding a catalyst?",
   "<line x1=\"22\" y1=\"143\" x2=\"325\" y2=\"143\"/><polygon points=\"325,143 318,139.8 318,146.2\" class=\"head-ink\"/><line x1=\"22\" y1=\"143\" x2=\"22\" y2=\"18\"/><polygon points=\"22,18 18.8,25 25.2,25\" class=\"head-ink\"/><text x=\"24\" y=\"12\" text-anchor=\"start\" style=\"font-size:10.5px\">Energy</text><text x=\"324\" y=\"157\" text-anchor=\"end\" style=\"font-size:10.5px\">reaction coordinate</text><path d=\"M45 102C90 102 98 25 173 25S245 125 301 125\"/><path d=\"M45 102C110 102 117 64 173 64S240 125 301 125\" class=\"accent\"/><line x1=\"45\" y1=\"102\" x2=\"173\" y2=\"102\" class=\"gridline\"/><line x1=\"173\" y1=\"25\" x2=\"173\" y2=\"102\" class=\"dash\"/><line x1=\"301\" y1=\"102\" x2=\"301\" y2=\"125\" class=\"dash\"/><text x=\"43\" y=\"94\" text-anchor=\"middle\" style=\"font-size:10.5px\">R</text><text x=\"300\" y=\"118\" text-anchor=\"middle\" style=\"font-size:10.5px\">P</text><text x=\"173\" y=\"17\" text-anchor=\"middle\" style=\"font-size:10.5px\">uncat</text><text x=\"173\" y=\"57\" text-anchor=\"middle\" style=\"font-size:10.5px\">cat</text><text x=\"281\" y=\"89\" text-anchor=\"middle\" style=\"font-size:10.5px\">same ΔE</text>"
  ],
  [
   "Rate law from saturated catalyst (extension)",
   "Saturation transitions from first to zero order",
   "pc_pc_saturation",
   "Dimensionless KC: at small values r∝C; at very large values r approaches k.",
   "Why can apparent order be one at low concentration and zero at high concentration?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">r/k</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">KC</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"68.4\" y1=\"126\" x2=\"68.4\" y2=\"130\"/><text x=\"68.4\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">1</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">10</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"77.82\" x2=\"41\" y2=\"77.82\"/><text x=\"34\" y=\"80.82\" text-anchor=\"end\" style=\"font-size:9px\">.5</text><line x1=\"37\" y1=\"29.64\" x2=\"41\" y2=\"29.64\"/><text x=\"34\" y=\"32.64\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"41\" y1=\"29.64\" x2=\"315\" y2=\"29.64\" class=\"gridline\"/><line x1=\"68.4\" y1=\"126\" x2=\"68.4\" y2=\"77.82\" class=\"gridline\"/><polyline points=\"41,126 43.74,117.24 46.48,109.94 49.22,103.76 51.96,98.47 54.7,93.88 57.44,89.86 60.18,86.32 62.92,83.17 65.66,80.35 68.4,77.82 71.14,75.52 73.88,73.44 76.62,71.53 79.36,69.79 82.1,68.18 84.84,66.7 87.58,65.33 90.32,64.05 93.06,62.87 95.8,61.76 98.54,60.72 101.28,59.75 104.02,58.84 106.76,57.98 109.5,57.17 112.24,56.4 114.98,55.68 117.72,55 120.46,54.34 123.2,53.73 125.94,53.14 128.68,52.58 131.42,52.05 134.16,51.54 136.9,51.05 139.64,50.58 142.38,50.14 145.12,49.71 147.86,49.3 150.6,48.91 153.34,48.53 156.08,48.17 158.82,47.82 161.56,47.48 164.3,47.16 167.04,46.84 169.78,46.54 172.52,46.25 175.26,45.97 178,45.7 180.74,45.43 183.48,45.18 186.22,44.93 188.96,44.69 191.7,44.46 194.44,44.24 197.18,44.02 199.92,43.81 202.66,43.6 205.4,43.4 208.14,43.21 210.88,43.02 213.62,42.84 216.36,42.66 219.1,42.48 221.84,42.32 224.58,42.15 227.32,41.99 230.06,41.83 232.8,41.68 235.54,41.53 238.28,41.39 241.02,41.25 243.76,41.11 246.5,40.97 249.24,40.84 251.98,40.71 254.72,40.59 257.46,40.46 260.2,40.34 262.94,40.23 265.68,40.11 268.42,40 271.16,39.89 273.9,39.78 276.64,39.67 279.38,39.57 282.12,39.47 284.86,39.37 287.6,39.27 290.34,39.18 293.08,39.08 295.82,38.99 298.56,38.9 301.3,38.81 304.04,38.73 306.78,38.64 309.52,38.56 312.26,38.48 315,38.4\" class=\"accent\"/><text x=\"46.48\" y=\"97.09\" text-anchor=\"start\" style=\"font-size:9.7px\">linear limit</text><text x=\"306.78\" y=\"46.02\" text-anchor=\"end\" style=\"font-size:9.7px\">saturation</text><circle cx=\"68.4\" cy=\"77.82\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Temperature-dependent rate with stages",
   "First-order decay accumulates k×time",
   "pc_pc_stages",
   "Illustration: k=0.5 for t=0–2, then k=1.0 for t=2–4. Area under k(t)=3, survival e⁻³.",
   "How do two different first-order temperature stages combine?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">k</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">t</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">4</text><line x1=\"37\" y1=\"126\" x2=\"41\" y2=\"126\"/><text x=\"34\" y=\"129\" text-anchor=\"end\" style=\"font-size:9px\">0</text><line x1=\"37\" y1=\"81.83\" x2=\"41\" y2=\"81.83\"/><text x=\"34\" y=\"84.83\" text-anchor=\"end\" style=\"font-size:9px\">.5</text><line x1=\"37\" y1=\"37.67\" x2=\"41\" y2=\"37.67\"/><text x=\"34\" y=\"40.67\" text-anchor=\"end\" style=\"font-size:9px\">1</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"37.67\" class=\"gridline\"/><polyline points=\"41,81.83 178,81.83 178,37.67 315,37.67\" class=\"accent\"/><text x=\"109.5\" y=\"106.57\" text-anchor=\"middle\" style=\"font-size:9.7px\">area 1</text><text x=\"246.5\" y=\"86.25\" text-anchor=\"middle\" style=\"font-size:9.7px\">area 2</text>"
  ]
 ],
 "Practical chemistry & salt analysis": [
  [
   "Aliquot dilution and back scaling",
   "Volumetric-flask aliquot scaling",
   "pc_pc_aliquot",
   "A 25 mL homogeneous aliquot from 250 mL contains one tenth of total analyte. Multiply titration moles by ten for whole flask.",
   "How do you turn aliquot moles into initial sample moles?",
   "<path d=\"M56 8H86V65L119 116Q134 147 71 151Q8 147 23 116L56 65Z\" class=\"fill-soft\"/><line x1=\"56\" y1=\"40\" x2=\"86\" y2=\"40\" class=\"accent\"/><text x=\"71\" y=\"114\" text-anchor=\"middle\" style=\"font-size:10.5px\">250 mL</text><text x=\"71\" y=\"131\" text-anchor=\"middle\" style=\"font-size:10.5px\">total</text><line x1=\"124\" y1=\"94\" x2=\"212\" y2=\"94\" class=\"accent\"/><polygon points=\"212,94 205,90.8 205,97.2\" class=\"head\"/><text x=\"168\" y=\"81\" text-anchor=\"middle\" style=\"font-size:10.5px\">÷10</text><rect x=\"216\" y=\"63\" width=\"113\" height=\"64\" rx=\"5\" class=\"fill-warn\"/><text x=\"272.5\" y=\"85\" text-anchor=\"middle\" style=\"font-size:10.5px\">25.0 mL</text><text x=\"272.5\" y=\"98\" text-anchor=\"middle\" style=\"font-size:10.5px\">aliquot</text><text x=\"272.5\" y=\"111\" text-anchor=\"middle\" style=\"font-size:10.5px\">n = total/10</text>"
  ],
  [
   "Back titration accounting",
   "Excess reagent left after sample reaction",
   "pc_pc_back",
   "Example added acid 10 mmol, residual 2 mmol found by base titration; analyte consumed 8 mmol H⁺.",
   "Which quantity must be subtracted to find analyte reaction equivalents?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\" style=\"font-size:10.5px\">10 mmol reagent added</text><rect x=\"22\" y=\"34\" width=\"296\" height=\"32\" rx=\"1\" class=\"fill-soft\"/><rect x=\"22\" y=\"34\" width=\"236.8\" height=\"32\" rx=\"1\" class=\"fill-warn\"/><line x1=\"258.8\" y1=\"34\" x2=\"258.8\" y2=\"66\"/><text x=\"141\" y=\"54\" text-anchor=\"middle\" style=\"font-size:10.5px\">8 mmol reacted</text><text x=\"288\" y=\"54\" text-anchor=\"middle\" style=\"font-size:10.5px\">2</text><line x1=\"290\" y1=\"66\" x2=\"290\" y2=\"102\" class=\"accent\"/><polygon points=\"290,102 293.2,95 286.8,95\" class=\"head\"/><text x=\"188\" y=\"117\" text-anchor=\"start\" style=\"font-size:10.5px\">2 mmol measured excess</text><text x=\"128\" y=\"146\" text-anchor=\"middle\" style=\"font-size:10.5px\">reacted = added − excess</text>"
  ],
  [
   "Carbonate two-indicator mixture (extension)",
   "Two endpoint proton bookkeeping",
   "pc_pc_carbonOH",
   "OH + CO₃ consumes first endpoint acid; additional acid converts HCO₃ to H₂CO₃/CO₂. Same initial aliquot.",
   "How are OH⁻ and CO₃²⁻ calculated from total and first endpoint titres?",
   "<rect x=\"8\" y=\"13\" width=\"133\" height=\"35\" rx=\"5\" class=\"fill-soft\"/><text x=\"74.5\" y=\"33.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">OH⁻ + CO₃²⁻</text><line x1=\"141\" y1=\"30\" x2=\"197\" y2=\"30\" class=\"accent\"/><polygon points=\"197,30 190,26.8 190,33.2\" class=\"head\"/><rect x=\"198\" y=\"13\" width=\"134\" height=\"35\" rx=\"5\" class=\"fill-soft\"/><text x=\"265\" y=\"33.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">H₂O + HCO₃⁻</text><text x=\"168\" y=\"22\" text-anchor=\"middle\" style=\"font-size:9px\">H⁺</text><line x1=\"266\" y1=\"48\" x2=\"266\" y2=\"82\" class=\"accent\"/><polygon points=\"266,82 269.2,75 262.8,75\" class=\"head\"/><rect x=\"198\" y=\"83\" width=\"134\" height=\"35\" rx=\"5\" class=\"fill-soft\"/><text x=\"265\" y=\"103.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">H₂CO₃ → CO₂</text><text x=\"253\" y=\"70\" text-anchor=\"end\" style=\"font-size:9px\">H⁺</text><text x=\"72\" y=\"78\" text-anchor=\"middle\" style=\"font-size:10.5px\">VP: OH + CO₃</text><text x=\"73\" y=\"95\" text-anchor=\"middle\" style=\"font-size:10.5px\">VM: OH + 2CO₃</text><text x=\"170\" y=\"151\" text-anchor=\"middle\" style=\"font-size:10.5px\">VM − VP = carbonate equivalents for 1 H⁺/ion</text>"
  ],
  [
   "Conductometric acid–base titration",
   "Strong acid–strong base conductometric endpoint",
   "pc_pc_conductSA",
   "Before equivalence, fast H⁺ is replaced by slower Na⁺; beyond equivalence OH⁻ raises conductance. Intersection estimates equivalence. Schematic corrected data.",
   "What is the reason for the V-shaped conductance curve?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">corrected G</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">titrant volume</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ve</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2Ve</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"104.8\" class=\"gridline\"/><polyline points=\"41,33.83 178,104.8\" class=\"accent\"/><polyline points=\"178,104.8 315,38.43\"/><text x=\"61.55\" y=\"68.85\" text-anchor=\"start\" style=\"font-size:9.7px\">H⁺ replaced</text><text x=\"304.04\" y=\"67.01\" text-anchor=\"end\" style=\"font-size:9.7px\">excess OH⁻</text><circle cx=\"178\" cy=\"104.8\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Weak-acid conductometric titration",
   "Weak acid–strong base conductometric endpoint",
   "pc_pc_conductWA",
   "Salt formation increases conductance gently; excess OH⁻ after equivalence increases it more rapidly. Idealized corrected conductance curve without initial dip.",
   "Why do both segments rise, with a steeper segment after equivalence?",
   "<text x=\"41\" y=\"11\" text-anchor=\"start\" style=\"font-size:10.5px\">corrected G</text><line x1=\"41\" y1=\"126\" x2=\"321\" y2=\"126\"/><polygon points=\"321,126 314,122.8 314,129.2\" class=\"head-ink\"/><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"17\"/><polygon points=\"41,17 37.8,24 44.2,24\" class=\"head-ink\"/><text x=\"330\" y=\"155\" text-anchor=\"end\" style=\"font-size:10.5px\">titrant volume</text><line x1=\"41\" y1=\"126\" x2=\"41\" y2=\"130\"/><text x=\"41\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">0</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"130\"/><text x=\"178\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">Ve</text><line x1=\"315\" y1=\"126\" x2=\"315\" y2=\"130\"/><text x=\"315\" y=\"141\" text-anchor=\"middle\" style=\"font-size:9.5px\">2Ve</text><line x1=\"178\" y1=\"126\" x2=\"178\" y2=\"94.2\" class=\"gridline\"/><polyline points=\"41,118.93 178,94.2\" class=\"accent\"/><polyline points=\"178,94.2 315,28.83\"/><text x=\"54.7\" y=\"99.5\" text-anchor=\"start\" style=\"font-size:9.7px\">salt forms</text><text x=\"305.41\" y=\"55.33\" text-anchor=\"end\" style=\"font-size:9.7px\">excess OH⁻</text><circle cx=\"178\" cy=\"94.2\" r=\"2.8\" class=\"head\"/>"
  ],
  [
   "Burette and pipette reading uncertainty",
   "Delivered titre is a difference",
   "pc_pc_burette",
   "Example initial 2.0 mL, final 7.0 mL on descending scale, delivered volume 5.0 mL. Read correct meniscus at eye level.",
   "Why is the final burette reading not equal to delivered volume?",
   "<path d=\"M42 7V128H69V7M219 7V128H246V7\"/><path d=\"M42 38Q55.5 50 69 38V128H42Z\" class=\"fill-warn\"/><path d=\"M219 98Q232.5 110 246 98V128H219Z\" class=\"fill-warn\"/><line x1=\"69\" y1=\"20\" x2=\"78\" y2=\"20\"/><text x=\"82\" y=\"23\" text-anchor=\"start\" style=\"font-size:9px\">0</text><line x1=\"69\" y1=\"44\" x2=\"78\" y2=\"44\"/><text x=\"82\" y=\"47\" text-anchor=\"start\" style=\"font-size:9px\">2</text><line x1=\"69\" y1=\"68\" x2=\"78\" y2=\"68\"/><text x=\"82\" y=\"71\" text-anchor=\"start\" style=\"font-size:9px\">4</text><line x1=\"69\" y1=\"92\" x2=\"78\" y2=\"92\"/><text x=\"82\" y=\"95\" text-anchor=\"start\" style=\"font-size:9px\">6</text><line x1=\"69\" y1=\"104\" x2=\"78\" y2=\"104\"/><text x=\"82\" y=\"107\" text-anchor=\"start\" style=\"font-size:9px\">7</text><line x1=\"69\" y1=\"116\" x2=\"78\" y2=\"116\"/><text x=\"82\" y=\"119\" text-anchor=\"start\" style=\"font-size:9px\">8</text><line x1=\"246\" y1=\"20\" x2=\"255\" y2=\"20\"/><text x=\"259\" y=\"23\" text-anchor=\"start\" style=\"font-size:9px\">0</text><line x1=\"246\" y1=\"44\" x2=\"255\" y2=\"44\"/><text x=\"259\" y=\"47\" text-anchor=\"start\" style=\"font-size:9px\">2</text><line x1=\"246\" y1=\"68\" x2=\"255\" y2=\"68\"/><text x=\"259\" y=\"71\" text-anchor=\"start\" style=\"font-size:9px\">4</text><line x1=\"246\" y1=\"92\" x2=\"255\" y2=\"92\"/><text x=\"259\" y=\"95\" text-anchor=\"start\" style=\"font-size:9px\">6</text><line x1=\"246\" y1=\"104\" x2=\"255\" y2=\"104\"/><text x=\"259\" y=\"107\" text-anchor=\"start\" style=\"font-size:9px\">7</text><line x1=\"246\" y1=\"116\" x2=\"255\" y2=\"116\"/><text x=\"259\" y=\"119\" text-anchor=\"start\" style=\"font-size:9px\">8</text><line x1=\"110\" y1=\"76\" x2=\"203\" y2=\"76\" class=\"accent\"/><polygon points=\"203,76 196,72.8 196,79.2\" class=\"head\"/><text x=\"157\" y=\"67\" text-anchor=\"middle\" style=\"font-size:10.5px\">deliver</text><text x=\"55\" y=\"149\" text-anchor=\"middle\" style=\"font-size:10.5px\">2.0 mL</text><text x=\"233\" y=\"149\" text-anchor=\"middle\" style=\"font-size:10.5px\">7.0 mL</text><text x=\"170\" y=\"161\" text-anchor=\"middle\" style=\"font-size:10.5px\">ΔV = 5.0 mL</text>"
  ],
  [
   "Iodimetry versus iodometry",
   "Indirect iodine measurement pathway",
   "pc_pc_iodo",
   "Oxidant liberates I₂ in excess iodide, then thiosulfate quantifies liberated I₂ (iodometry). Direct iodine titration of reductant is iodimetry.",
   "Which reagent is measured from the burette in classical indirect iodometry?",
   "<rect x=\"9\" y=\"19\" width=\"124\" height=\"48\" rx=\"5\" class=\"fill-soft\"/><text x=\"71\" y=\"39.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">sample oxidant</text><text x=\"71\" y=\"52.5\" text-anchor=\"middle\" style=\"font-size:10.5px\">+ excess I⁻</text><line x1=\"133\" y1=\"43\" x2=\"211\" y2=\"43\" class=\"accent\"/><polygon points=\"211,43 204,39.8 204,46.2\" class=\"head\"/><rect x=\"212\" y=\"19\" width=\"119\" height=\"48\" rx=\"5\" class=\"fill-warn\"/><text x=\"271.5\" y=\"46\" text-anchor=\"middle\" style=\"font-size:10.5px\">liberated I₂</text><line x1=\"271\" y1=\"67\" x2=\"271\" y2=\"101\" class=\"accent\"/><polygon points=\"271,101 274.2,94 267.8,94\" class=\"head\"/><rect x=\"212\" y=\"102\" width=\"119\" height=\"48\" rx=\"5\" class=\"fill-soft\"/><text x=\"271.5\" y=\"129\" text-anchor=\"middle\" style=\"font-size:10.5px\">I₂ reduced to I⁻</text><text x=\"199\" y=\"86\" text-anchor=\"end\" style=\"font-size:10.5px\">S₂O₃²⁻</text><text x=\"76\" y=\"111\" text-anchor=\"middle\" style=\"font-size:10.5px\">starch tracks I₂</text><text x=\"76\" y=\"128\" text-anchor=\"middle\" style=\"font-size:10.5px\">blue → colourless</text>"
  ],
  [
   "Calorimeter calibration from hot and cold water",
   "Energy allocation during mixing",
   "pc_pc_tool_cal",
   "Hot water loses energy to cold water and the calorimeter.",
   "What receives heat from the hot water?",
   "<rect x=\"14\" y=\"61\" width=\"92\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><text x=\"60.0\" y=\"86.0\" text-anchor=\"middle\">Hot water</text><path d=\"M106 82L147 48M144.5 53.5L147 48L141.2 49.4\" class=\"accent\"/><path d=\"M106 82L147 115M141.2 113.6L147 115L144.4 109.6\" class=\"accent\"/><rect x=\"149\" y=\"26\" width=\"169\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"233.5\" y=\"52.0\" text-anchor=\"middle\">Cold water gains</text><rect x=\"149\" y=\"93\" width=\"169\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"233.5\" y=\"119.0\" text-anchor=\"middle\">Calorimeter gains</text><text x=\"170\" y=\"154\" text-anchor=\"middle\">qhot + qcold + qcal = 0</text>"
  ],
  [
   "Water equivalent of a calorimeter",
   "Equivalent thermal capacitance",
   "pc_pc_tool_water",
   "A real calorimeter can be represented algebraically by an equivalent mass of water.",
   "How does a water equivalent replace calorimeter heat capacity?",
   "<rect x=\"27\" y=\"35\" width=\"112\" height=\"102\" rx=\"5\" class=\"fill-soft\"/><rect x=\"39\" y=\"57\" width=\"88\" height=\"68\" rx=\"5\" class=\"fill-warn\"/><text x=\"83\" y=\"87\" text-anchor=\"middle\">m water</text><text x=\"83\" y=\"151\" text-anchor=\"middle\">Ccal vessel</text><text x=\"170\" y=\"91\" text-anchor=\"middle\">=</text><rect x=\"207\" y=\"37\" width=\"101\" height=\"100\" rx=\"5\" class=\"fill-soft\"/><rect x=\"219\" y=\"49\" width=\"77\" height=\"76\" rx=\"5\" class=\"fill-warn\"/><text x=\"258\" y=\"85\" text-anchor=\"middle\">m + W</text><text x=\"258\" y=\"151\" text-anchor=\"middle\">ideal vessel</text>"
  ],
  [
   "Enthalpy of solution: experimental basis",
   "Cup calorimeter energy sign",
   "pc_pc_tool_cup",
   "Positive temperature rise corresponds to negative reaction enthalpy in insulated solution calorimetry.",
   "Which direction does heat flow for exothermic dissolution?",
   "<rect x=\"90\" y=\"25\" width=\"160\" height=\"124\" rx=\"5\"/><rect x=\"106\" y=\"46\" width=\"128\" height=\"88\" rx=\"5\" class=\"fill-soft\"/><path d=\"M170 11V98\"/><circle cx=\"170\" cy=\"100\" r=\"4\" class=\"head\"/><path d=\"M114 78H226\" class=\"gridline\"/><text x=\"170\" y=\"123\" text-anchor=\"middle\">solution</text><path d=\"M156 99L122 82M128.0 82.1L122 82L125.7 86.8\" class=\"accent\"/><path d=\"M184 99L218 82M214.3 86.8L218 82L212.0 82.1\" class=\"accent\"/><text x=\"170\" y=\"18\" text-anchor=\"middle\">reaction → solution</text>"
  ],
  [
   "CuSO4 hydration by two dissolution runs",
   "Two paths to one solution",
   "pc_pc_tool_hess",
   "Hess law requires the same reference final solution.",
   "Which difference of dissolution enthalpies gives hydration enthalpy?",
   "<rect x=\"10\" y=\"18\" width=\"124\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"72.0\" y=\"41.0\" text-anchor=\"middle\">CuSO₄ + water</text><rect x=\"205\" y=\"18\" width=\"125\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"267.5\" y=\"41.0\" text-anchor=\"middle\">CuSO₄·5H₂O</text><path d=\"M135 38L204 38M198.6 40.6L204 38L198.6 35.4\" class=\"accent\"/><text x=\"170\" y=\"24\" text-anchor=\"middle\">hydration</text><path d=\"M71 56L141 113M135.2 111.6L141 113L138.5 107.6\" class=\"accent\"/><path d=\"M267 56L200 113M202.4 107.5L200 113L205.8 111.5\" class=\"accent\"/><rect x=\"107\" y=\"113\" width=\"126\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"170.0\" y=\"136.0\" text-anchor=\"middle\">same solution</text><text x=\"50\" y=\"94\" text-anchor=\"middle\">ΔHanhyd</text><text x=\"284\" y=\"94\" text-anchor=\"middle\">ΔHhydrate</text>"
  ],
  [
   "Heat loss and temperature extrapolation",
   "Extrapolate temperature jump",
   "pc_pc_tool_extrap",
   "Estimate the post-mixing temperature at the mixing time from the cooling trend.",
   "Why extrapolate to the mixing time?",
   "<path d=\"M36 15V138H307\"/><text x=\"22\" y=\"18\" text-anchor=\"middle\">T</text><text x=\"305\" y=\"155\" text-anchor=\"middle\">t</text><path d=\"M36 112L144 110M154 50L198 56L243 67L293 79\" class=\"accent\"/><path d=\"M149 138V16M149 49L198 56\" class=\"gridline\"/><path d=\"M150 109L150 52M152.6 57.4L150 52L147.4 57.4\" class=\"accent\"/><text x=\"103\" y=\"67\" text-anchor=\"middle\">ΔT corrected</text><text x=\"149\" y=\"153\" text-anchor=\"middle\">mix</text>"
  ],
  [
   "Strong acid–base neutralization: denominator",
   "Count water formed",
   "pc_pc_tool_watermoles",
   "One H⁺ and one OH⁻ form one water molecule; the limiting ion sets amount.",
   "Which reagent controls the amount of water formed?",
   "<text x=\"60\" y=\"20\" text-anchor=\"middle\">H⁺: 4</text><text x=\"170\" y=\"20\" text-anchor=\"middle\">OH⁻: 2</text><text x=\"280\" y=\"20\" text-anchor=\"middle\">H₂O: 2</text><circle cx=\"45\" cy=\"50\" r=\"9\" class=\"fill-soft\"/><circle cx=\"75\" cy=\"50\" r=\"9\" class=\"fill-soft\"/><circle cx=\"45\" cy=\"80\" r=\"9\" class=\"fill-soft\"/><circle cx=\"75\" cy=\"80\" r=\"9\" class=\"fill-soft\"/><circle cx=\"155\" cy=\"65\" r=\"9\" class=\"fill-warn\"/><circle cx=\"185\" cy=\"65\" r=\"9\" class=\"fill-warn\"/><text x=\"112\" y=\"69\" text-anchor=\"middle\">+</text><path d=\"M199 65L250 65M244.6 67.6L250 65L244.6 62.4\" class=\"accent\"/><circle cx=\"267\" cy=\"65\" r=\"9\" class=\"fill-soft\"/><circle cx=\"297\" cy=\"65\" r=\"9\" class=\"fill-soft\"/><text x=\"60\" y=\"111\" text-anchor=\"middle\">2 H⁺ remain</text><text x=\"170\" y=\"144\" text-anchor=\"middle\">water formed = limiting amount</text>"
  ],
  [
   "Equal-mole neutralization from unequal temperatures",
   "Weighted thermal baseline",
   "pc_pc_tool_temp",
   "Reaction temperature rise is measured from the heat-capacity weighted mixing baseline.",
   "What is the zero-reaction baseline when heat capacities are equal?",
   "<path d=\"M32 130H308M42 20V142\"/><path d=\"M42 100H307M42 64H307\" class=\"gridline\"/><circle cx=\"90\" cy=\"100\" r=\"4\" class=\"head-ink\"/><circle cx=\"136\" cy=\"64\" r=\"4\" class=\"head-ink\"/><circle cx=\"208\" cy=\"82\" r=\"5\" class=\"head\"/><circle cx=\"258\" cy=\"48\" r=\"5\" class=\"head\"/><text x=\"91\" y=\"118\" text-anchor=\"middle\">18°C</text><text x=\"136\" y=\"54\" text-anchor=\"middle\">26°C</text><text x=\"208\" y=\"99\" text-anchor=\"middle\">22°C</text><text x=\"258\" y=\"37\" text-anchor=\"middle\">final 30°C</text><text x=\"175\" y=\"153\" text-anchor=\"middle\">equal heat capacities</text>"
  ],
  [
   "Iodine clock · threshold stoichiometry",
   "Clock threshold",
   "pc_pc_tool_clock",
   "Blue colour begins when accumulated iodine reaches the thiosulfate-equivalent threshold.",
   "Why is the blue time inversely related to the iodine production rate?",
   "<path d=\"M40 18V135H310\"/><text x=\"96\" y=\"15\" text-anchor=\"middle\">I₂ made (cumulative)</text><text x=\"305\" y=\"151\" text-anchor=\"middle\">t</text><path d=\"M40 55H305\" class=\"gridline\"/><path d=\"M40 135L245 34M40 135L135 27\" class=\"accent\"/><circle cx=\"202\" cy=\"55\" r=\"4\" class=\"head\"/><circle cx=\"110\" cy=\"55\" r=\"4\" class=\"head\"/><path d=\"M110 55V135M202 55V135\" class=\"dash\"/><text x=\"232\" y=\"16\" text-anchor=\"middle\">same threshold</text><text x=\"110\" y=\"151\" text-anchor=\"middle\">fast</text><text x=\"202\" y=\"151\" text-anchor=\"middle\">slow</text>"
  ],
  [
   "Iodine clock · endpoint meaning",
   "First consume thiosulfate",
   "pc_pc_tool_clockseq",
   "Iodine is removed rapidly by thiosulfate until it is exhausted, then starch complex becomes visible.",
   "When does the blue colour appear?",
   "<rect x=\"10\" y=\"60\" width=\"92\" height=\"45\" rx=\"5\" class=\"fill-soft\"/><text x=\"56.0\" y=\"86.5\" text-anchor=\"middle\">I₂ made</text><path d=\"M102 82L123 82M117.6 84.6L123 82L117.6 79.4\" class=\"accent\"/><rect x=\"125\" y=\"60\" width=\"93\" height=\"45\" rx=\"5\" class=\"fill-soft\"/><text x=\"171.5\" y=\"86.5\" text-anchor=\"middle\">S₂O₃²⁻ used</text><path d=\"M218 82L239 82M233.6 84.6L239 82L233.6 79.4\" class=\"accent\"/><rect x=\"241\" y=\"60\" width=\"89\" height=\"45\" rx=\"5\" class=\"fill-soft\"/><text x=\"285.5\" y=\"86.5\" text-anchor=\"middle\">Blue colour</text><text x=\"170\" y=\"132\" text-anchor=\"middle\">after thiosulfate is depleted</text>"
  ],
  [
   "Particle size and Tyndall effect",
   "Light scattering comparison",
   "pc_pc_tool_tyndall",
   "Colloid particles scatter the incident beam; a true solution typically has no visible beam.",
   "Why is the light path visible in a sol?",
   "<rect x=\"20\" y=\"33\" width=\"134\" height=\"94\" rx=\"5\"/><rect x=\"186\" y=\"33\" width=\"134\" height=\"94\" rx=\"5\"/><path d=\"M3 80L151 80M145.6 82.6L151 80L145.6 77.4\" class=\"accent\"/><path d=\"M168 80L317 80M311.6 82.6L317 80L311.6 77.4\" class=\"accent\"/><text x=\"87\" y=\"145\" text-anchor=\"middle\">true solution</text><text x=\"253\" y=\"145\" text-anchor=\"middle\">colloid</text><circle cx=\"210\" cy=\"58\" r=\"2\" class=\"head-ink\"/><circle cx=\"245\" cy=\"48\" r=\"2\" class=\"head-ink\"/><circle cx=\"260\" cy=\"95\" r=\"2\" class=\"head-ink\"/><circle cx=\"285\" cy=\"67\" r=\"2\" class=\"head-ink\"/><circle cx=\"300\" cy=\"103\" r=\"2\" class=\"head-ink\"/><circle cx=\"229\" cy=\"110\" r=\"2\" class=\"head-ink\"/><circle cx=\"235\" cy=\"80\" r=\"2\" class=\"head-ink\"/><circle cx=\"279\" cy=\"80\" r=\"2\" class=\"head-ink\"/><path d=\"M235 80L216 46M220.9 49.4L216 46L216.4 52.0\" class=\"accent\"/><path d=\"M279 80L297 112M292.1 108.6L297 112L296.6 106.0\" class=\"accent\"/>"
  ],
  [
   "Electrophoresis, peptization and coagulation",
   "Charged particles migrate",
   "pc_pc_tool_electroph",
   "Negative particles migrate toward positive electrode, positive particles toward negative electrode.",
   "Where does a negatively charged sol migrate?",
   "<rect x=\"35\" y=\"40\" width=\"270\" height=\"98\" rx=\"5\"/><path d=\"M60 25V116M281 25V116\" class=\"accent\"/><text x=\"60\" y=\"19\" text-anchor=\"middle\">+</text><text x=\"281\" y=\"19\" text-anchor=\"middle\">−</text><circle cx=\"151\" cy=\"69\" r=\"9\" class=\"fill-soft\"/><text x=\"151\" y=\"73\" text-anchor=\"middle\">−</text><path d=\"M140 69L117 69M122.4 66.4L117 69L122.4 71.6\" class=\"accent\"/><circle cx=\"210\" cy=\"105\" r=\"9\" class=\"fill-soft\"/><text x=\"210\" y=\"109\" text-anchor=\"middle\">−</text><path d=\"M199 105L176 105M181.4 102.4L176 105L181.4 107.6\" class=\"accent\"/><circle cx=\"237\" cy=\"55\" r=\"9\" class=\"fill-soft\"/><text x=\"237\" y=\"59\" text-anchor=\"middle\">−</text><path d=\"M226 55L203 55M208.4 52.4L203 55L208.4 57.6\" class=\"accent\"/><text x=\"169\" y=\"153\" text-anchor=\"middle\">negative sol → positive electrode</text>"
  ],
  [
   "Dialysis of a sol",
   "Dialysis membrane",
   "pc_pc_tool_dialysis",
   "Small ions pass through membrane while large dispersed particles remain.",
   "Why does dialysis remove dissolved electrolytes but retain the sol?",
   "<rect x=\"12\" y=\"35\" width=\"316\" height=\"106\" rx=\"5\"/><path d=\"M176 35V141\" class=\"dash\"/><text x=\"176\" y=\"20\" text-anchor=\"middle\">membrane</text><circle cx=\"42\" cy=\"61\" r=\"10\" class=\"fill-soft\"/><circle cx=\"92\" cy=\"104\" r=\"10\" class=\"fill-soft\"/><circle cx=\"135\" cy=\"56\" r=\"10\" class=\"fill-soft\"/><circle cx=\"55\" cy=\"112\" r=\"2\" class=\"head\"/><circle cx=\"149\" cy=\"92\" r=\"2\" class=\"head\"/><circle cx=\"200\" cy=\"75\" r=\"2\" class=\"head\"/><circle cx=\"245\" cy=\"105\" r=\"2\" class=\"head\"/><circle cx=\"295\" cy=\"52\" r=\"2\" class=\"head\"/><path d=\"M149 92L218 92M212.6 94.6L218 92L212.6 89.4\" class=\"accent\"/><text x=\"92\" y=\"156\" text-anchor=\"middle\">sol</text><text x=\"251\" y=\"156\" text-anchor=\"middle\">solvent</text>"
  ],
  [
   "Crystallization · mass balance and hydration",
   "Water incorporated into hydrate",
   "pc_pc_tool_hydrate",
   "Crystallizing a hydrate removes both salt and water from the remaining solution.",
   "What else leaves the solvent when a hydrate crystallizes?",
   "<rect x=\"17\" y=\"20\" width=\"118\" height=\"120\" rx=\"5\" class=\"fill-soft\"/><text x=\"76\" y=\"49\" text-anchor=\"middle\">mother liquor</text><circle cx=\"42\" cy=\"78\" r=\"4\" class=\"head-ink\"/><circle cx=\"74\" cy=\"112\" r=\"4\" class=\"head-ink\"/><circle cx=\"109\" cy=\"73\" r=\"4\" class=\"head-ink\"/><path d=\"M137 78L198 78M192.6 80.6L198 78L192.6 75.4\" class=\"accent\"/><rect x=\"201\" y=\"33\" width=\"122\" height=\"90\" rx=\"5\" class=\"fill-soft\"/><text x=\"262\" y=\"48\" text-anchor=\"middle\">hydrate crystal</text><circle cx=\"263\" cy=\"82\" r=\"10\" class=\"fill-warn\"/><circle cx=\"288.0\" cy=\"82.0\" r=\"5\" class=\"fill-soft\"/><circle cx=\"270.7254248593737\" cy=\"105.77641290737884\" r=\"5\" class=\"fill-soft\"/><circle cx=\"242.77457514062633\" cy=\"96.69463130731182\" r=\"5\" class=\"fill-soft\"/><circle cx=\"242.77457514062633\" cy=\"67.30536869268818\" r=\"5\" class=\"fill-soft\"/><circle cx=\"270.7254248593737\" cy=\"58.22358709262116\" r=\"5\" class=\"fill-soft\"/><text x=\"262\" y=\"145\" text-anchor=\"middle\">salt + crystal water</text>"
  ]
 ],
 "Solutions & colligative properties": [
  [
   "Mass basis first: concentration triangle",
   "Choose the right concentration denominator",
   "pc_pc_massbasis",
   "Solution mass splits into solvent and solute; molality uses the solvent portion, molarity uses final volume.",
   "Which mass belongs in the molality denominator?",
   "<rect x=\"25\" y=\"22\" width=\"290\" height=\"120\" rx=\"3\" class=\"fill-soft\"/><rect x=\"37\" y=\"34\" width=\"266\" height=\"27\" rx=\"3\"/><text x=\"170\" y=\"52\" text-anchor=\"middle\">Solution mass = solvent + solute</text><rect x=\"39\" y=\"88\" width=\"122\" height=\"33\" rx=\"3\"/><text x=\"100\" y=\"108\" text-anchor=\"middle\">solvent mass</text><rect x=\"179\" y=\"88\" width=\"122\" height=\"33\" rx=\"3\" class=\"fill-warn\"/><text x=\"240\" y=\"108\" text-anchor=\"middle\">solute mass</text><path d=\"M143.00 62.00L100.00 87.00\"/><path d=\"M104.14 80.16L100.00 87.00L108.00 86.79\"/><path d=\"M197.00 62.00L240.00 87.00\" class=\"accent\"/><path d=\"M232.00 86.79L240.00 87.00L235.86 80.16\" class=\"accent\"/><text x=\"170\" y=\"155\" text-anchor=\"middle\">Volume = solution mass / density</text>"
  ],
  [
   "Solubility curves and supersaturation",
   "Two possible solubility trends",
   "pc_pc_solcurves",
   "A, B are illustrative salts; increasing and decreasing solubility with temperature are both possible. Read the saturation value at the final temperature.",
   "Does solubility have to increase on heating?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">T (°C)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">g per 100 g solvent</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">50</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">100</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">40</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">80</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 122.00L48.38 121.40L51.75 120.79L55.12 120.17L58.50 119.53L61.88 118.89L65.25 118.23L68.62 117.57L72.00 116.89L75.38 116.20L78.75 115.50L82.12 114.79L85.50 114.07L88.88 113.34L92.25 112.60L95.62 111.84L99.00 111.08L102.38 110.30L105.75 109.52L109.12 108.72L112.50 107.91L115.88 107.09L119.25 106.26L122.62 105.42L126.00 104.57L129.38 103.71L132.75 102.83L136.12 101.95L139.50 101.05L142.88 100.15L146.25 99.23L149.62 98.30L153.00 97.36L156.38 96.41L159.75 95.45L163.12 94.48L166.50 93.49L169.88 92.50L173.25 91.49L176.62 90.48L180.00 89.45L183.38 88.41L186.75 87.36L190.12 86.30L193.50 85.23L196.88 84.15L200.25 83.06L203.62 81.95L207.00 80.84L210.38 79.71L213.75 78.58L217.12 77.43L220.50 76.27L223.88 75.10L227.25 73.92L230.62 72.73L234.00 71.53L237.38 70.32L240.75 69.09L244.12 67.86L247.50 66.61L250.88 65.36L254.25 64.09L257.62 62.81L261.00 61.52L264.38 60.22L267.75 58.91L271.12 57.59L274.50 56.25L277.88 54.91L281.25 53.55L284.62 52.19L288.00 50.81L291.38 49.42L294.75 48.02L298.12 46.61L301.50 45.19L304.88 43.76L308.25 42.32L311.62 40.86L315.00 39.40\" class=\"accent\"/><path d=\"M45.00 60.40L48.38 60.89L51.75 61.38L55.12 61.87L58.50 62.36L61.88 62.85L65.25 63.34L68.62 63.83L72.00 64.32L75.38 64.81L78.75 65.30L82.12 65.79L85.50 66.28L88.88 66.77L92.25 67.26L95.62 67.75L99.00 68.24L102.38 68.73L105.75 69.22L109.12 69.71L112.50 70.20L115.88 70.69L119.25 71.18L122.62 71.67L126.00 72.16L129.38 72.65L132.75 73.14L136.12 73.63L139.50 74.12L142.88 74.61L146.25 75.10L149.62 75.59L153.00 76.08L156.38 76.57L159.75 77.06L163.12 77.55L166.50 78.04L169.88 78.53L173.25 79.02L176.62 79.51L180.00 80.00L183.38 80.49L186.75 80.98L190.12 81.47L193.50 81.96L196.88 82.45L200.25 82.94L203.62 83.43L207.00 83.92L210.38 84.41L213.75 84.90L217.12 85.39L220.50 85.88L223.88 86.37L227.25 86.86L230.62 87.35L234.00 87.84L237.38 88.33L240.75 88.82L244.12 89.31L247.50 89.80L250.88 90.29L254.25 90.78L257.62 91.27L261.00 91.76L264.38 92.25L267.75 92.74L271.12 93.23L274.50 93.72L277.88 94.21L281.25 94.70L284.62 95.19L288.00 95.68L291.38 96.17L294.75 96.66L298.12 97.15L301.50 97.64L304.88 98.13L308.25 98.62L311.62 99.11L315.00 99.60\"/><text x=\"296\" y=\"31\" text-anchor=\"end\">A</text><text x=\"296\" y=\"94\" text-anchor=\"end\">B</text><circle cx=\"261.00\" cy=\"61.52\" r=\"3\" class=\"fill-warn\"/><path d=\"M261.00 61.52L261.00 136.00\" class=\"dash\"/>"
  ],
  [
   "Henry constant convention and units",
   "Henry-law slope and solubility",
   "pc_pc_henry",
   "Since p=K_H x, larger slope means smaller dissolved x at the same pressure (dashed line).",
   "Which gas is more soluble at the dashed pressure?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">x (dissolved mole fraction)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">gas pressure (bar)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.01</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">0.02</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">1</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">2</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 136.00L48.38 134.60L51.75 133.20L55.12 131.80L58.50 130.40L61.88 129.00L65.25 127.60L68.62 126.20L72.00 124.80L75.38 123.40L78.75 122.00L82.12 120.60L85.50 119.20L88.88 117.80L92.25 116.40L95.62 115.00L99.00 113.60L102.38 112.20L105.75 110.80L109.12 109.40L112.50 108.00L115.87 106.60L119.25 105.20L122.62 103.80L126.00 102.40L129.38 101.00L132.75 99.60L136.12 98.20L139.50 96.80L142.88 95.40L146.25 94.00L149.62 92.60L153.00 91.20L156.38 89.80L159.75 88.40L163.12 87.00L166.50 85.60L169.88 84.20L173.25 82.80L176.62 81.40L180.00 80.00L183.38 78.60L186.75 77.20L190.12 75.80L193.50 74.40L196.88 73.00L200.25 71.60L203.62 70.20L207.00 68.80L210.38 67.40L213.75 66.00L217.13 64.60L220.50 63.20L223.88 61.80L227.25 60.40L230.63 59.00L234.00 57.60L237.38 56.20L240.75 54.80L244.12 53.40L247.50 52.00L250.88 50.60L254.25 49.20L257.62 47.80L261.00 46.40L264.38 45.00L267.75 43.60L271.12 42.20L274.50 40.80L277.88 39.40L281.25 38.00L284.62 36.60L288.00 35.20L291.38 33.80L294.75 32.40L298.12 31.00L301.50 29.60L304.88 28.20L308.25 26.80L311.62 25.40L315.00 24.00\" class=\"accent\"/><path d=\"M45.00 136.00L48.38 135.44L51.75 134.88L55.12 134.32L58.50 133.76L61.88 133.20L65.25 132.64L68.62 132.08L72.00 131.52L75.38 130.96L78.75 130.40L82.12 129.84L85.50 129.28L88.88 128.72L92.25 128.16L95.62 127.60L99.00 127.04L102.38 126.48L105.75 125.92L109.12 125.36L112.50 124.80L115.87 124.24L119.25 123.68L122.62 123.12L126.00 122.56L129.38 122.00L132.75 121.44L136.12 120.88L139.50 120.32L142.88 119.76L146.25 119.20L149.62 118.64L153.00 118.08L156.38 117.52L159.75 116.96L163.12 116.40L166.50 115.84L169.88 115.28L173.25 114.72L176.62 114.16L180.00 113.60L183.38 113.04L186.75 112.48L190.12 111.92L193.50 111.36L196.88 110.80L200.25 110.24L203.62 109.68L207.00 109.12L210.38 108.56L213.75 108.00L217.13 107.44L220.50 106.88L223.88 106.32L227.25 105.76L230.63 105.20L234.00 104.64L237.38 104.08L240.75 103.52L244.12 102.96L247.50 102.40L250.88 101.84L254.25 101.28L257.62 100.72L261.00 100.16L264.38 99.60L267.75 99.04L271.12 98.48L274.50 97.92L277.88 97.36L281.25 96.80L284.62 96.24L288.00 95.68L291.38 95.12L294.75 94.56L298.12 94.00L301.50 93.44L304.88 92.88L308.25 92.32L311.62 91.76L315.00 91.20\"/><text x=\"293\" y=\"37\" text-anchor=\"end\">K = 100</text><text x=\"310\" y=\"86.19999999999999\" text-anchor=\"end\">K = 40</text><path d=\"M45.00 102.40L247.50 102.40\" class=\"dash\"/><circle cx=\"126.00\" cy=\"102.40\" r=\"3\" class=\"fill-warn\"/><circle cx=\"247.50\" cy=\"102.40\" r=\"3\" class=\"fill-soft\"/>"
  ],
  [
   "Volatility ratio and vapour enrichment",
   "Vapour enrichment (relative volatility = 4)",
   "pc_pc_enrich",
   "The nonlinear y(x) curve lies above the equality line for the more volatile component.",
   "When does the vapour composition equal the liquid composition?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">liquid xA</text><text x=\"45\" y=\"15\" text-anchor=\"start\">vapour yA</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">1</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 136.00L48.38 134.60L51.75 133.20L55.12 131.80L58.50 130.40L61.88 129.00L65.25 127.60L68.62 126.20L72.00 124.80L75.38 123.40L78.75 122.00L82.12 120.60L85.50 119.20L88.88 117.80L92.25 116.40L95.62 115.00L99.00 113.60L102.38 112.20L105.75 110.80L109.12 109.40L112.50 108.00L115.88 106.60L119.25 105.20L122.62 103.80L126.00 102.40L129.38 101.00L132.75 99.60L136.12 98.20L139.50 96.80L142.88 95.40L146.25 94.00L149.62 92.60L153.00 91.20L156.38 89.80L159.75 88.40L163.12 87.00L166.50 85.60L169.88 84.20L173.25 82.80L176.62 81.40L180.00 80.00L183.38 78.60L186.75 77.20L190.12 75.80L193.50 74.40L196.88 73.00L200.25 71.60L203.62 70.20L207.00 68.80L210.38 67.40L213.75 66.00L217.12 64.60L220.50 63.20L223.88 61.80L227.25 60.40L230.62 59.00L234.00 57.60L237.38 56.20L240.75 54.80L244.12 53.40L247.50 52.00L250.88 50.60L254.25 49.20L257.62 47.80L261.00 46.40L264.38 45.00L267.75 43.60L271.12 42.20L274.50 40.80L277.88 39.40L281.25 38.00L284.62 36.60L288.00 35.20L291.38 33.80L294.75 32.40L298.12 31.00L301.50 29.60L304.88 28.20L308.25 26.80L311.62 25.40L315.00 24.00\" class=\"dash\"/><path d=\"M45.00 136.00L48.38 130.60L51.75 125.58L55.12 120.90L58.50 116.52L61.88 112.42L65.25 108.57L68.62 104.95L72.00 101.54L75.38 98.32L78.75 95.27L82.12 92.39L85.50 89.66L88.88 87.06L92.25 84.59L95.62 82.24L99.00 80.00L102.38 77.86L105.75 75.82L109.12 73.87L112.50 72.00L115.88 70.21L119.25 68.49L122.62 66.85L126.00 65.26L129.38 63.74L132.75 62.28L136.12 60.87L139.50 59.51L142.88 58.20L146.25 56.94L149.62 55.72L153.00 54.55L156.38 53.41L159.75 52.31L163.12 51.24L166.50 50.21L169.88 49.21L173.25 48.25L176.62 47.31L180.00 46.40L183.38 45.52L186.75 44.66L190.12 43.83L193.50 43.02L196.88 42.23L200.25 41.47L203.62 40.72L207.00 40.00L210.38 39.30L213.75 38.61L217.12 37.94L220.50 37.29L223.88 36.65L227.25 36.03L230.62 35.43L234.00 34.84L237.38 34.26L240.75 33.70L244.12 33.15L247.50 32.62L250.88 32.09L254.25 31.58L257.62 31.08L261.00 30.59L264.38 30.11L267.75 29.64L271.12 29.18L274.50 28.73L277.88 28.29L281.25 27.86L284.62 27.44L288.00 27.03L291.38 26.62L294.75 26.23L298.12 25.84L301.50 25.45L304.88 25.08L308.25 24.71L311.62 24.35L315.00 24.00\" class=\"accent\"/><text x=\"143\" y=\"39\" text-anchor=\"middle\">A more volatile</text><text x=\"250\" y=\"89\" text-anchor=\"middle\">y = x</text>"
  ],
  [
   "Bubble pressure and dew pressure",
   "Ideal binary P–x–y phase diagram",
   "pc_pc_pxy",
   "Higher-pressure bubble line is liquid boundary; lower-pressure dew curve is vapour boundary. Horizontal tie line joins coexisting liquid and vapour compositions.",
   "Which curve gives the pressure of first bubble formation from a liquid?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">mole fraction A</text><text x=\"45\" y=\"15\" text-anchor=\"start\">P (torr), fixed T</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 129.78L45.00 129.78\"/><text x=\"36\" y=\"133.77777777777777\" text-anchor=\"end\">25</text><path d=\"M45.00 129.78L315.00 129.78\" class=\"gridline\"/><path d=\"M40.00 86.22L45.00 86.22\"/><text x=\"36\" y=\"90.22222222222223\" text-anchor=\"end\">60</text><path d=\"M45.00 86.22L315.00 86.22\" class=\"gridline\"/><path d=\"M40.00 36.44L45.00 36.44\"/><text x=\"36\" y=\"40.44444444444446\" text-anchor=\"end\">100</text><path d=\"M45.00 36.44L315.00 36.44\" class=\"gridline\"/><path d=\"M45.00 129.78L48.38 128.61L51.75 127.44L55.12 126.28L58.50 125.11L61.88 123.94L65.25 122.78L68.62 121.61L72.00 120.44L75.38 119.28L78.75 118.11L82.12 116.94L85.50 115.78L88.88 114.61L92.25 113.44L95.62 112.28L99.00 111.11L102.38 109.94L105.75 108.78L109.12 107.61L112.50 106.44L115.88 105.28L119.25 104.11L122.62 102.94L126.00 101.78L129.38 100.61L132.75 99.44L136.12 98.28L139.50 97.11L142.88 95.94L146.25 94.78L149.62 93.61L153.00 92.44L156.38 91.28L159.75 90.11L163.12 88.94L166.50 87.78L169.88 86.61L173.25 85.44L176.62 84.28L180.00 83.11L183.38 81.94L186.75 80.78L190.12 79.61L193.50 78.44L196.88 77.28L200.25 76.11L203.62 74.94L207.00 73.78L210.38 72.61L213.75 71.44L217.12 70.28L220.50 69.11L223.88 67.94L227.25 66.78L230.62 65.61L234.00 64.44L237.38 63.28L240.75 62.11L244.12 60.94L247.50 59.78L250.88 58.61L254.25 57.44L257.62 56.28L261.00 55.11L264.38 53.94L267.75 52.78L271.12 51.61L274.50 50.44L277.88 49.28L281.25 48.11L284.62 46.94L288.00 45.78L291.38 44.61L294.75 43.44L298.12 42.28L301.50 41.11L304.88 39.94L308.25 38.78L311.62 37.61L315.00 36.44\" class=\"accent\"/><path d=\"M45.00 129.78L48.38 129.48L51.75 129.18L55.12 128.88L58.50 128.57L61.88 128.25L65.25 127.92L68.62 127.59L72.00 127.26L75.38 126.91L78.75 126.56L82.12 126.20L85.50 125.83L88.88 125.46L92.25 125.08L95.62 124.69L99.00 124.29L102.38 123.88L105.75 123.46L109.12 123.04L112.50 122.60L115.88 122.15L119.25 121.69L122.62 121.23L126.00 120.75L129.38 120.25L132.75 119.75L136.12 119.23L139.50 118.70L142.88 118.16L146.25 117.60L149.62 117.03L153.00 116.44L156.38 115.84L159.75 115.22L163.12 114.58L166.50 113.93L169.88 113.25L173.25 112.56L176.62 111.85L180.00 111.11L183.38 110.35L186.75 109.57L190.12 108.77L193.50 107.93L196.88 107.08L200.25 106.19L203.62 105.27L207.00 104.32L210.38 103.34L213.75 102.33L217.12 101.27L220.50 100.18L223.88 99.05L227.25 97.88L230.62 96.66L234.00 95.39L237.38 94.07L240.75 92.70L244.12 91.27L247.50 89.78L250.88 88.22L254.25 86.59L257.62 84.89L261.00 83.11L264.38 81.24L267.75 79.29L271.12 77.23L274.50 75.07L277.88 72.79L281.25 70.38L284.62 67.85L288.00 65.16L291.38 62.32L294.75 59.30L298.12 56.09L301.50 52.68L304.88 49.03L308.25 45.13L311.62 40.94L315.00 36.44\"/><text x=\"105\" y=\"30\" text-anchor=\"middle\">liquid</text><text x=\"273\" y=\"124\" text-anchor=\"middle\">vapour</text><text x=\"175\" y=\"51\" text-anchor=\"middle\">bubble</text><text x=\"208\" y=\"100\" text-anchor=\"middle\">dew</text><path d=\"M171.00 86.22L255.00 86.22\" class=\"dash\"/>"
  ],
  [
   "Extension · Phase amounts from the lever rule",
   "Binary phase amounts by lever rule",
   "pc_pc_lever",
   "Overall z sits between x and y; vapour fraction uses the length opposite the vapour point, (z−x)/(y−x).",
   "Which segment is proportional to the amount of vapour?",
   "<path d=\"M34.00 80.00L306.00 80.00\"/><rect x=\"93\" y=\"72\" width=\"140\" height=\"16\" rx=\"3\" class=\"muted-fill\"/><circle cx=\"93.00\" cy=\"80.00\" r=\"5\" class=\"fill-soft\"/><circle cx=\"135.00\" cy=\"80.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"233.00\" cy=\"80.00\" r=\"5\" class=\"fill-soft\"/><text x=\"93\" y=\"60\" text-anchor=\"middle\">x = 0.25</text><text x=\"135\" y=\"108\" text-anchor=\"middle\">z = 0.40</text><text x=\"233\" y=\"60\" text-anchor=\"middle\">y = 0.75</text><text x=\"112\" y=\"42\" text-anchor=\"middle\">0.15</text><text x=\"184\" y=\"42\" text-anchor=\"middle\">0.35</text><path d=\"M93.00 45.00L135.00 45.00\" class=\"accent\"/><path d=\"M135.00 45.00L233.00 45.00\"/><text x=\"170\" y=\"17\" text-anchor=\"middle\">A composition at a tie line</text><text x=\"170\" y=\"148\" text-anchor=\"middle\">Vapour amount fraction = 0.15 / 0.50</text>"
  ],
  [
   "Minimum-boiling azeotrope",
   "Positive deviation: pressure maximum",
   "pc_pc_azpos",
   "Illustrative symmetric Margules model with equal pure-component vapour pressures. Positive deviation gives an interior total-pressure maximum at x=y=0.5.",
   "Why does this pressure maximum correspond to a minimum-boiling azeotrope?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">liquid fraction A</text><text x=\"45\" y=\"15\" text-anchor=\"start\">P / P°</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 92.92L45.00 92.92\"/><text x=\"36\" y=\"96.92307692307693\" text-anchor=\"end\">1</text><path d=\"M45.00 92.92L315.00 92.92\" class=\"gridline\"/><path d=\"M40.00 49.85L45.00 49.85\"/><text x=\"36\" y=\"53.846153846153854\" text-anchor=\"end\">1.5</text><path d=\"M45.00 49.85L315.00 49.85\" class=\"gridline\"/><path d=\"M45.00 92.92L48.38 92.92L51.75 92.92L55.12 92.92L58.50 92.92L61.88 92.92L65.25 92.92L68.62 92.92L72.00 92.92L75.38 92.92L78.75 92.92L82.12 92.92L85.50 92.92L88.88 92.92L92.25 92.92L95.62 92.92L99.00 92.92L102.38 92.92L105.75 92.92L109.12 92.92L112.50 92.92L115.88 92.92L119.25 92.92L122.62 92.92L126.00 92.92L129.38 92.92L132.75 92.92L136.12 92.92L139.50 92.92L142.88 92.92L146.25 92.92L149.62 92.92L153.00 92.92L156.38 92.92L159.75 92.92L163.12 92.92L166.50 92.92L169.88 92.92L173.25 92.92L176.62 92.92L180.00 92.92L183.38 92.92L186.75 92.92L190.12 92.92L193.50 92.92L196.88 92.92L200.25 92.92L203.62 92.92L207.00 92.92L210.38 92.92L213.75 92.92L217.12 92.92L220.50 92.92L223.88 92.92L227.25 92.92L230.62 92.92L234.00 92.92L237.38 92.92L240.75 92.92L244.12 92.92L247.50 92.92L250.88 92.92L254.25 92.92L257.62 92.92L261.00 92.92L264.38 92.92L267.75 92.92L271.12 92.92L274.50 92.92L277.88 92.92L281.25 92.92L284.62 92.92L288.00 92.92L291.38 92.92L294.75 92.92L298.12 92.92L301.50 92.92L304.88 92.92L308.25 92.92L311.62 92.92L315.00 92.92\" class=\"dash\"/><path d=\"M45.00 92.92L48.38 88.85L51.75 85.14L55.12 81.74L58.50 78.65L61.88 75.83L65.25 73.26L68.62 70.93L72.00 68.80L75.38 66.87L78.75 65.12L82.12 63.54L85.50 62.10L88.88 60.80L92.25 59.63L95.62 58.58L99.00 57.62L102.38 56.77L105.75 56.00L109.12 55.31L112.50 54.69L115.88 54.14L119.25 53.65L122.62 53.21L126.00 52.82L129.38 52.48L132.75 52.17L136.12 51.90L139.50 51.67L142.88 51.46L146.25 51.29L149.62 51.13L153.00 51.00L156.38 50.89L159.75 50.79L163.12 50.72L166.50 50.66L169.88 50.61L173.25 50.58L176.62 50.56L180.00 50.55L183.38 50.56L186.75 50.58L190.12 50.61L193.50 50.66L196.88 50.72L200.25 50.79L203.62 50.89L207.00 51.00L210.38 51.13L213.75 51.29L217.12 51.46L220.50 51.67L223.88 51.90L227.25 52.17L230.62 52.48L234.00 52.82L237.38 53.21L240.75 53.65L244.12 54.14L247.50 54.69L250.88 55.31L254.25 56.00L257.62 56.77L261.00 57.62L264.38 58.58L267.75 59.63L271.12 60.80L274.50 62.10L277.88 63.54L281.25 65.12L284.62 66.87L288.00 68.80L291.38 70.93L294.75 73.26L298.12 75.83L301.50 78.65L304.88 81.74L308.25 85.14L311.62 88.85L315.00 92.92\" class=\"accent\"/><circle cx=\"180.00\" cy=\"50.55\" r=\"4\" class=\"fill-warn\"/><text x=\"180\" y=\"18\" text-anchor=\"middle\">pressure maximum</text><text x=\"254\" y=\"87.92307692307693\" text-anchor=\"middle\">ideal total</text>"
  ],
  [
   "Maximum-boiling azeotrope",
   "Negative deviation: pressure minimum",
   "pc_pc_azneg",
   "Illustrative equal-pure-pressure symmetric Margules model; the pressure minimum in the total-pressure curve is at an azeotropic composition.",
   "At an azeotrope does boiling change the liquid mole fraction?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">liquid fraction A</text><text x=\"45\" y=\"15\" text-anchor=\"start\">P / P°</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 89.33L45.00 89.33\"/><text x=\"36\" y=\"93.33333333333333\" text-anchor=\"end\">0.5</text><path d=\"M45.00 89.33L315.00 89.33\" class=\"gridline\"/><path d=\"M40.00 42.67L45.00 42.67\"/><text x=\"36\" y=\"46.66666666666666\" text-anchor=\"end\">1</text><path d=\"M45.00 42.67L315.00 42.67\" class=\"gridline\"/><path d=\"M45.00 42.67L48.38 42.67L51.75 42.67L55.12 42.67L58.50 42.67L61.88 42.67L65.25 42.67L68.62 42.67L72.00 42.67L75.38 42.67L78.75 42.67L82.12 42.67L85.50 42.67L88.88 42.67L92.25 42.67L95.62 42.67L99.00 42.67L102.38 42.67L105.75 42.67L109.12 42.67L112.50 42.67L115.88 42.67L119.25 42.67L122.62 42.67L126.00 42.67L129.38 42.67L132.75 42.67L136.12 42.67L139.50 42.67L142.88 42.67L146.25 42.67L149.62 42.67L153.00 42.67L156.38 42.67L159.75 42.67L163.12 42.67L166.50 42.67L169.88 42.67L173.25 42.67L176.62 42.67L180.00 42.67L183.38 42.67L186.75 42.67L190.12 42.67L193.50 42.67L196.88 42.67L200.25 42.67L203.62 42.67L207.00 42.67L210.38 42.67L213.75 42.67L217.12 42.67L220.50 42.67L223.88 42.67L227.25 42.67L230.62 42.67L234.00 42.67L237.38 42.67L240.75 42.67L244.12 42.67L247.50 42.67L250.88 42.67L254.25 42.67L257.62 42.67L261.00 42.67L264.38 42.67L267.75 42.67L271.12 42.67L274.50 42.67L277.88 42.67L281.25 42.67L284.62 42.67L288.00 42.67L291.38 42.67L294.75 42.67L298.12 42.67L301.50 42.67L304.88 42.67L308.25 42.67L311.62 42.67L315.00 42.67\" class=\"dash\"/><path d=\"M45.00 42.67L48.38 43.70L51.75 44.77L55.12 45.87L58.50 47.01L61.88 48.18L65.25 49.37L68.62 50.58L72.00 51.82L75.38 53.06L78.75 54.32L82.12 55.59L85.50 56.86L88.88 58.12L92.25 59.39L95.62 60.64L99.00 61.88L102.38 63.11L105.75 64.31L109.12 65.50L112.50 66.65L115.88 67.77L119.25 68.86L122.62 69.91L126.00 70.92L129.38 71.88L132.75 72.80L136.12 73.67L139.50 74.48L142.88 75.24L146.25 75.94L149.62 76.58L153.00 77.16L156.38 77.68L159.75 78.13L163.12 78.51L166.50 78.83L169.88 79.07L173.25 79.25L176.62 79.36L180.00 79.39L183.38 79.36L186.75 79.25L190.12 79.07L193.50 78.83L196.88 78.51L200.25 78.13L203.62 77.68L207.00 77.16L210.38 76.58L213.75 75.94L217.12 75.24L220.50 74.48L223.88 73.67L227.25 72.80L230.62 71.88L234.00 70.92L237.38 69.91L240.75 68.86L244.12 67.77L247.50 66.65L250.88 65.50L254.25 64.31L257.62 63.11L261.00 61.88L264.38 60.64L267.75 59.39L271.12 58.12L274.50 56.86L277.88 55.59L281.25 54.32L284.62 53.06L288.00 51.82L291.38 50.58L294.75 49.37L298.12 48.18L301.50 47.01L304.88 45.87L308.25 44.77L311.62 43.70L315.00 42.67\" class=\"accent\"/><circle cx=\"180.00\" cy=\"79.39\" r=\"4\" class=\"fill-warn\"/><text x=\"180\" y=\"96.39047176015421\" text-anchor=\"middle\">pressure minimum</text><text x=\"260\" y=\"36.66666666666666\" text-anchor=\"middle\">ideal total</text>"
  ],
  [
   "Stepwise association with direct particle sum",
   "Counting particles rather than units",
   "pc_pc_oligo",
   "Four singles, two dimers, one trimer: seven dissolved particles from eleven original monomer units, so i=7/11.",
   "Count the difference between independently moving particles and conserved structural units.",
   "<text x=\"170\" y=\"19\" text-anchor=\"middle\">Actual particles vs conserved monomer units</text><circle cx=\"42.00\" cy=\"48.00\" r=\"9\" class=\"fill-soft\"/><circle cx=\"88.00\" cy=\"48.00\" r=\"9\" class=\"fill-soft\"/><circle cx=\"134.00\" cy=\"48.00\" r=\"9\" class=\"fill-soft\"/><circle cx=\"180.00\" cy=\"48.00\" r=\"9\" class=\"fill-soft\"/><path d=\"M67.00 91.00L84.00 91.00\"/><circle cx=\"58.00\" cy=\"91.00\" r=\"9\" class=\"fill-warn\"/><circle cx=\"93.00\" cy=\"91.00\" r=\"9\" class=\"fill-warn\"/><path d=\"M154.00 91.00L171.00 91.00\"/><circle cx=\"145.00\" cy=\"91.00\" r=\"9\" class=\"fill-warn\"/><circle cx=\"180.00\" cy=\"91.00\" r=\"9\" class=\"fill-warn\"/><path d=\"M235.00 90.00L268.00 90.00\"/><path d=\"M268.00 90.00L285.00 115.00\"/><circle cx=\"235.00\" cy=\"90.00\" r=\"9\"/><circle cx=\"268.00\" cy=\"90.00\" r=\"9\"/><circle cx=\"285.00\" cy=\"115.00\" r=\"9\"/><text x=\"245\" y=\"47\" text-anchor=\"middle\">4 singles</text><text x=\"100\" y=\"120\" text-anchor=\"middle\">2 dimers</text><text x=\"261\" y=\"139\" text-anchor=\"middle\">1 trimer</text><text x=\"170\" y=\"159\" text-anchor=\"middle\">7 independent particles; 11 monomer units</text>"
  ],
  [
   "Reconstruction of cryoscopic constant",
   "Why freezing falls and boiling rises",
   "pc_pc_colligphases",
   "Schematic solvent-pressure curves. Adding nonvolatile solute lowers liquid solvent pressure; freezing intersection with the pure solid shifts left and boiling intersection with external pressure shifts right.",
   "Identify pure-liquid, solution and pure-solid curves; which two crossings shift?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">temperature</text><text x=\"45\" y=\"15\" text-anchor=\"start\">solvent vapour pressure</text><path d=\"M125.05 136.00L125.05 140.00\"/><text x=\"125.05390835579513\" y=\"146\" text-anchor=\"middle\">Tf</text><path d=\"M147.86 136.00L147.86 140.00\"/><text x=\"147.85714285714283\" y=\"146\" text-anchor=\"middle\">Tf°</text><path d=\"M237.86 136.00L237.86 140.00\"/><text x=\"237.85714285714286\" y=\"146\" text-anchor=\"middle\">Tb°</text><path d=\"M298.12 136.00L298.12 140.00\"/><text x=\"298.12499999999994\" y=\"146\" text-anchor=\"middle\">Tb</text><path d=\"M45.00 119.20L48.38 118.02L51.75 116.85L55.12 115.67L58.50 114.50L61.88 113.32L65.25 112.14L68.62 110.97L72.00 109.79L75.38 108.62L78.75 107.44L82.12 106.26L85.50 105.09L88.88 103.91L92.25 102.74L95.62 101.56L99.00 100.38L102.38 99.21L105.75 98.03L109.12 96.86L112.50 95.68L115.88 94.50L119.25 93.33L122.62 92.15L126.00 90.98L129.38 89.80L132.75 88.62L136.12 87.45L139.50 86.27L142.88 85.10L146.25 83.92L149.62 82.74L153.00 81.57L156.38 80.39L159.75 79.22L163.12 78.04L166.50 76.86L169.88 75.69L173.25 74.51L176.62 73.34L180.00 72.16L183.38 70.98L186.75 69.81L190.12 68.63L193.50 67.46L196.87 66.28L200.25 65.10L203.62 63.93L207.00 62.75L210.38 61.58L213.75 60.40L217.13 59.22L220.50 58.05L223.88 56.87L227.25 55.70L230.62 54.52L234.00 53.34L237.38 52.17L240.75 50.99L244.12 49.82L247.50 48.64L250.87 47.46L254.25 46.29L257.62 45.11L261.00 43.94L264.38 42.76L267.75 41.58L271.12 40.41L274.50 39.23L277.88 38.06L281.25 36.88L284.62 35.70L288.00 34.53L291.38 33.35L294.75 32.18L298.12 31.00L301.50 29.82L304.88 28.65L308.25 27.47L311.62 26.30L315.00 25.12\"/><path d=\"M45.00 122.56L48.38 121.62L51.75 120.68L55.12 119.74L58.50 118.80L61.88 117.86L65.25 116.92L68.62 115.97L72.00 115.03L75.38 114.09L78.75 113.15L82.12 112.21L85.50 111.27L88.88 110.33L92.25 109.39L95.62 108.45L99.00 107.51L102.38 106.57L105.75 105.63L109.12 104.68L112.50 103.74L115.88 102.80L119.25 101.86L122.62 100.92L126.00 99.98L129.38 99.04L132.75 98.10L136.12 97.16L139.50 96.22L142.88 95.28L146.25 94.34L149.62 93.40L153.00 92.45L156.38 91.51L159.75 90.57L163.12 89.63L166.50 88.69L169.88 87.75L173.25 86.81L176.62 85.87L180.00 84.93L183.38 83.99L186.75 83.05L190.12 82.11L193.50 81.16L196.87 80.22L200.25 79.28L203.62 78.34L207.00 77.40L210.38 76.46L213.75 75.52L217.13 74.58L220.50 73.64L223.88 72.70L227.25 71.76L230.62 70.82L234.00 69.88L237.38 68.93L240.75 67.99L244.12 67.05L247.50 66.11L250.87 65.17L254.25 64.23L257.62 63.29L261.00 62.35L264.38 61.41L267.75 60.47L271.12 59.53L274.50 58.59L277.88 57.64L281.25 56.70L284.62 55.76L288.00 54.82L291.38 53.88L294.75 52.94L298.12 52.00L301.50 51.06L304.88 50.12L308.25 49.18L311.62 48.24L315.00 47.30\" class=\"accent\"/><path d=\"M77.14 135.72L78.96 134.38L80.78 133.03L82.59 131.69L84.41 130.34L86.22 129.00L88.04 127.65L89.86 126.31L91.67 124.96L93.49 123.62L95.30 122.27L97.12 120.93L98.94 119.58L100.75 118.24L102.57 116.89L104.38 115.55L106.20 114.20L108.02 112.86L109.83 111.52L111.65 110.17L113.46 108.83L115.28 107.48L117.10 106.14L118.91 104.79L120.73 103.45L122.54 102.10L124.36 100.76L126.18 99.41L127.99 98.07L129.81 96.72L131.62 95.38L133.44 94.03L135.26 92.69L137.07 91.34L138.89 90.00L140.71 88.66L142.52 87.31L144.34 85.97L146.15 84.62L147.97 83.28L149.79 81.93L151.60 80.59L153.42 79.24L155.23 77.90L157.05 76.55L158.87 75.21L160.68 73.86L162.50 72.52L164.31 71.17L166.13 69.83L167.95 68.48L169.76 67.14L171.58 65.80L173.39 64.45L175.21 63.11L177.03 61.76L178.84 60.42L180.66 59.07L182.47 57.73L184.29 56.38L186.11 55.04L187.92 53.69L189.74 52.35L191.56 51.00L193.37 49.66L195.19 48.31L197.00 46.97L198.82 45.63L200.64 44.28L202.45 42.94L204.27 41.59L206.08 40.25L207.90 38.90L209.72 37.56L211.53 36.21L213.35 34.87L215.16 33.52L216.98 32.18L218.80 30.83L220.61 29.49L222.43 28.14\" class=\"dash\"/><path d=\"M186.43 52.00L315.00 52.00\" class=\"gridline\"/><text x=\"206\" y=\"46.0\" text-anchor=\"middle\">external P</text><text x=\"279\" y=\"21.08\" text-anchor=\"middle\">pure liquid</text><text x=\"257\" y=\"89.96799999999999\" text-anchor=\"middle\">solution</text><text x=\"112\" y=\"34.568\" text-anchor=\"middle\">pure solid</text><circle cx=\"125.05\" cy=\"100.24\" r=\"2.8\" class=\"fill-warn\"/><circle cx=\"147.86\" cy=\"83.36\" r=\"2.8\" class=\"fill-warn\"/><circle cx=\"237.86\" cy=\"52.00\" r=\"2.8\" class=\"fill-warn\"/><circle cx=\"298.12\" cy=\"52.00\" r=\"2.8\" class=\"fill-warn\"/>"
  ],
  [
   "Freezing concentrates the residual liquid",
   "Residual liquid molality as ice forms",
   "pc_pc_freeze",
   "If only pure solvent freezes, m/m₀=1/(1−f), where f is fraction of initial solvent frozen. Dilute-law applicability eventually breaks down.",
   "At half the solvent frozen, how does residual molality change?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">frozen fraction of original solvent</text><text x=\"45\" y=\"15\" text-anchor=\"start\">m / m₀</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">0.25</text><path d=\"M225.00 136.00L225.00 140.00\"/><text x=\"225.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">0.75</text><path d=\"M40.00 108.00L45.00 108.00\"/><text x=\"36\" y=\"112.0\" text-anchor=\"end\">1</text><path d=\"M45.00 108.00L315.00 108.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">2</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">4</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 108.00L48.38 107.74L51.75 107.46L55.12 107.19L58.50 106.91L61.88 106.62L65.25 106.33L68.62 106.03L72.00 105.73L75.38 105.42L78.75 105.10L82.12 104.78L85.50 104.45L88.88 104.11L92.25 103.77L95.62 103.42L99.00 103.06L102.38 102.69L105.75 102.32L109.12 101.93L112.50 101.54L115.88 101.14L119.25 100.72L122.63 100.30L126.00 99.87L129.38 99.43L132.75 98.98L136.12 98.51L139.50 98.03L142.88 97.55L146.25 97.04L149.62 96.53L153.00 96.00L156.38 95.46L159.75 94.90L163.12 94.33L166.50 93.74L169.88 93.13L173.25 92.50L176.62 91.86L180.00 91.20L183.38 90.52L186.75 89.81L190.12 89.09L193.50 88.34L196.88 87.57L200.25 86.77L203.62 85.94L207.00 85.09L210.37 84.21L213.75 83.29L217.13 82.35L220.50 81.37L223.88 80.35L227.25 79.29L230.62 78.19L234.00 77.05L237.38 75.87L240.75 74.63L244.12 73.34L247.50 72.00L250.88 70.60L254.25 69.13L257.62 67.60L261.00 66.00L264.38 64.32L267.75 62.56L271.12 60.71L274.50 58.76L277.88 56.71L281.25 54.55L284.62 52.26L288.00 49.85L291.38 47.29L294.75 44.57L298.12 41.68L301.50 38.61L304.88 35.33L308.25 31.81L311.62 28.05L315.00 24.00\" class=\"accent\"/><circle cx=\"225.00\" cy=\"80.00\" r=\"4\" class=\"fill-warn\"/><path d=\"M225.00 136.00L225.00 80.00\" class=\"dash\"/><text x=\"200\" y=\"55\" text-anchor=\"middle\">liquid concentrates</text>"
  ],
  [
   "Osmotic rise and reverse flow",
   "Osmosis and equilibrium head",
   "pc_pc_osmose",
   "Solvent crosses the membrane toward the higher solute concentration; opposing pressure grows until ΔP=ΔΠ. Arrow shows initial flow, not ongoing equilibrium flux.",
   "Why does a hydrostatic height difference stop net osmosis?",
   "<path d=\"M29.00 24.00L29.00 124.00L311.00 124.00L311.00 24.00\"/><path d=\"M170.00 24.00L170.00 124.00\" class=\"dash\"/><rect x=\"30\" y=\"54\" width=\"139\" height=\"69\" rx=\"3\" class=\"muted-fill\"/><rect x=\"171\" y=\"29\" width=\"139\" height=\"94\" rx=\"3\" class=\"warn-fill\"/><text x=\"90\" y=\"46\" text-anchor=\"middle\">water</text><text x=\"242\" y=\"19\" text-anchor=\"middle\">solution</text><circle cx=\"208.00\" cy=\"70.00\" r=\"4\" class=\"fill-warn\"/><circle cx=\"254.00\" cy=\"65.00\" r=\"4\" class=\"fill-warn\"/><circle cx=\"276.00\" cy=\"100.00\" r=\"4\" class=\"fill-warn\"/><circle cx=\"217.00\" cy=\"105.00\" r=\"4\" class=\"fill-warn\"/><circle cx=\"243.00\" cy=\"91.00\" r=\"4\" class=\"fill-warn\"/><path d=\"M108.00 84.00L225.00 84.00\" class=\"accent\"/><path d=\"M217.98 87.84L225.00 84.00L217.98 80.16\" class=\"accent\"/><path d=\"M290.00 54.00L290.00 29.00\"/><path d=\"M293.84 36.02L290.00 29.00L286.16 36.02\"/><text x=\"280\" y=\"43\" text-anchor=\"end\">h</text><text x=\"170\" y=\"144\" text-anchor=\"middle\">solvent-only membrane</text><text x=\"170\" y=\"160\" text-anchor=\"middle\">opposing hydrostatic head</text>"
  ],
  [
   "Extension · Osmotic pressure virial intercept",
   "Osmotic virial extrapolation",
   "pc_pc_osmvir",
   "Both low-concentration extrapolation lines approach the intercept 1/Mₙ. Finite-concentration osmotic pressure can include nonideal terms.",
   "Which point gives the ideal number-average molar mass?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">polymer mass concentration</text><text x=\"45\" y=\"15\" text-anchor=\"start\">Π/(cₘRT)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M45.00 102.40L48.38 101.70L51.75 101.00L55.12 100.30L58.50 99.60L61.88 98.90L65.25 98.20L68.62 97.50L72.00 96.80L75.38 96.10L78.75 95.40L82.12 94.70L85.50 94.00L88.88 93.30L92.25 92.60L95.62 91.90L99.00 91.20L102.38 90.50L105.75 89.80L109.12 89.10L112.50 88.40L115.88 87.70L119.25 87.00L122.62 86.30L126.00 85.60L129.38 84.90L132.75 84.20L136.12 83.50L139.50 82.80L142.88 82.10L146.25 81.40L149.62 80.70L153.00 80.00L156.38 79.30L159.75 78.60L163.12 77.90L166.50 77.20L169.88 76.50L173.25 75.80L176.62 75.10L180.00 74.40L183.38 73.70L186.75 73.00L190.12 72.30L193.50 71.60L196.88 70.90L200.25 70.20L203.62 69.50L207.00 68.80L210.38 68.10L213.75 67.40L217.12 66.70L220.50 66.00L223.88 65.30L227.25 64.60L230.62 63.90L234.00 63.20L237.38 62.50L240.75 61.80L244.12 61.10L247.50 60.40L250.88 59.70L254.25 59.00L257.62 58.30L261.00 57.60L264.38 56.90L267.75 56.20L271.12 55.50L274.50 54.80L277.88 54.10L281.25 53.40L284.62 52.70L288.00 52.00L291.38 51.30L294.75 50.60L298.12 49.90L301.50 49.20L304.88 48.50L308.25 47.80L311.62 47.10L315.00 46.40\" class=\"accent\"/><path d=\"M45.00 102.40L48.38 101.70L51.75 100.99L55.12 100.27L58.50 99.55L61.88 98.82L65.25 98.09L68.62 97.35L72.00 96.60L75.38 95.84L78.75 95.08L82.12 94.32L85.50 93.55L88.88 92.77L92.25 91.98L95.62 91.19L99.00 90.39L102.38 89.59L105.75 88.78L109.12 87.96L112.50 87.14L115.88 86.31L119.25 85.48L122.62 84.63L126.00 83.79L129.38 82.93L132.75 82.07L136.12 81.20L139.50 80.33L142.88 79.45L146.25 78.56L149.62 77.67L153.00 76.77L156.38 75.87L159.75 74.96L163.12 74.04L166.50 73.12L169.88 72.19L173.25 71.25L176.62 70.31L180.00 69.36L183.38 68.40L186.75 67.44L190.12 66.48L193.50 65.50L196.88 64.52L200.25 63.53L203.62 62.54L207.00 61.54L210.38 60.54L213.75 59.52L217.12 58.51L220.50 57.48L223.88 56.45L227.25 55.41L230.62 54.37L234.00 53.32L237.38 52.27L240.75 51.20L244.12 50.13L247.50 49.06L250.88 47.98L254.25 46.89L257.62 45.80L261.00 44.70L264.38 43.59L267.75 42.48L271.12 41.36L274.50 40.23L277.88 39.10L281.25 37.96L284.62 36.82L288.00 35.67L291.38 34.51L294.75 33.35L298.12 32.18L301.50 31.01L304.88 29.82L308.25 28.64L311.62 27.44L315.00 26.24\" class=\"dash\"/><circle cx=\"45.00\" cy=\"102.40\" r=\"4\" class=\"fill-warn\"/><text x=\"96\" y=\"115.4\" text-anchor=\"middle\">1 / Mₙ</text><text x=\"280\" y=\"40.39999999999999\" text-anchor=\"middle\">nonideal</text>"
  ]
 ],
 "Physical & chemical equilibrium": [
  [
   "Reaction extent: one variable for all species",
   "A ⇌ 2B reaction extent",
   "pc_pc_extent",
   "Starting with 1 mol A and no B, n_A=1−ξ and n_B=2ξ. Stoichiometric slopes −1 and +2; allowed forward ξ≤1.",
   "Why is product amount not equal to the reaction extent?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">extent ξ (mol)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">amount (mol)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">1</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">2</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 80.00L48.38 80.70L51.75 81.40L55.12 82.10L58.50 82.80L61.88 83.50L65.25 84.20L68.62 84.90L72.00 85.60L75.38 86.30L78.75 87.00L82.12 87.70L85.50 88.40L88.88 89.10L92.25 89.80L95.62 90.50L99.00 91.20L102.38 91.90L105.75 92.60L109.12 93.30L112.50 94.00L115.88 94.70L119.25 95.40L122.62 96.10L126.00 96.80L129.38 97.50L132.75 98.20L136.12 98.90L139.50 99.60L142.88 100.30L146.25 101.00L149.62 101.70L153.00 102.40L156.38 103.10L159.75 103.80L163.12 104.50L166.50 105.20L169.88 105.90L173.25 106.60L176.62 107.30L180.00 108.00L183.38 108.70L186.75 109.40L190.12 110.10L193.50 110.80L196.88 111.50L200.25 112.20L203.62 112.90L207.00 113.60L210.38 114.30L213.75 115.00L217.12 115.70L220.50 116.40L223.88 117.10L227.25 117.80L230.62 118.50L234.00 119.20L237.38 119.90L240.75 120.60L244.12 121.30L247.50 122.00L250.88 122.70L254.25 123.40L257.62 124.10L261.00 124.80L264.38 125.50L267.75 126.20L271.12 126.90L274.50 127.60L277.88 128.30L281.25 129.00L284.62 129.70L288.00 130.40L291.38 131.10L294.75 131.80L298.12 132.50L301.50 133.20L304.88 133.90L308.25 134.60L311.62 135.30L315.00 136.00\"/><path d=\"M45.00 136.00L48.38 134.60L51.75 133.20L55.12 131.80L58.50 130.40L61.88 129.00L65.25 127.60L68.62 126.20L72.00 124.80L75.38 123.40L78.75 122.00L82.12 120.60L85.50 119.20L88.88 117.80L92.25 116.40L95.62 115.00L99.00 113.60L102.38 112.20L105.75 110.80L109.12 109.40L112.50 108.00L115.88 106.60L119.25 105.20L122.62 103.80L126.00 102.40L129.38 101.00L132.75 99.60L136.12 98.20L139.50 96.80L142.88 95.40L146.25 94.00L149.62 92.60L153.00 91.20L156.38 89.80L159.75 88.40L163.12 87.00L166.50 85.60L169.88 84.20L173.25 82.80L176.62 81.40L180.00 80.00L183.38 78.60L186.75 77.20L190.12 75.80L193.50 74.40L196.88 73.00L200.25 71.60L203.62 70.20L207.00 68.80L210.38 67.40L213.75 66.00L217.12 64.60L220.50 63.20L223.88 61.80L227.25 60.40L230.62 59.00L234.00 57.60L237.38 56.20L240.75 54.80L244.12 53.40L247.50 52.00L250.88 50.60L254.25 49.20L257.62 47.80L261.00 46.40L264.38 45.00L267.75 43.60L271.12 42.20L274.50 40.80L277.88 39.40L281.25 38.00L284.62 36.60L288.00 35.20L291.38 33.80L294.75 32.40L298.12 31.00L301.50 29.60L304.88 28.20L308.25 26.80L311.62 25.40L315.00 24.00\" class=\"accent\"/><text x=\"108\" y=\"78\" text-anchor=\"middle\">A</text><text x=\"279\" y=\"52\" text-anchor=\"middle\">2B</text><text x=\"275\" y=\"117\" text-anchor=\"middle\">A falls</text>"
  ],
  [
   "Reaction quotient just after volume change",
   "Volume jump before chemical response",
   "pc_pc_volq",
   "For example Δn=±1, compression Vnew/Vold<1 drives Q above or below old Q. Δn=0 is invariant.",
   "If initially Q=K and Δn=+1, which direction follows compression?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">V new / V old</text><text x=\"45\" y=\"15\" text-anchor=\"start\">Q new / Q old</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">2</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 108.00L45.00 108.00\"/><text x=\"36\" y=\"112.0\" text-anchor=\"end\">1</text><path d=\"M45.00 108.00L315.00 108.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">2</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">4</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 80.00L48.38 82.02L51.75 83.91L55.12 85.66L58.50 87.30L61.88 88.84L65.25 90.29L68.62 91.64L72.00 92.92L75.38 94.13L78.75 95.27L82.12 96.35L85.50 97.38L88.88 98.35L92.25 99.28L95.62 100.16L99.00 101.00L102.38 101.80L105.75 102.57L109.12 103.30L112.50 104.00L115.88 104.67L119.25 105.32L122.63 105.93L126.00 106.53L129.38 107.10L132.75 107.65L136.12 108.17L139.50 108.68L142.88 109.17L146.25 109.65L149.62 110.10L153.00 110.55L156.38 110.97L159.75 111.38L163.12 111.78L166.50 112.17L169.88 112.54L173.25 112.91L176.62 113.26L180.00 113.60L183.38 113.93L186.75 114.25L190.12 114.56L193.50 114.87L196.88 115.16L200.25 115.45L203.62 115.73L207.00 116.00L210.37 116.26L213.75 116.52L217.13 116.77L220.50 117.02L223.88 117.26L227.25 117.49L230.62 117.71L234.00 117.94L237.38 118.15L240.75 118.36L244.12 118.57L247.50 118.77L250.88 118.97L254.25 119.16L257.62 119.35L261.00 119.53L264.38 119.71L267.75 119.88L271.12 120.06L274.50 120.23L277.88 120.39L281.25 120.55L284.62 120.71L288.00 120.86L291.38 121.02L294.75 121.17L298.12 121.31L301.50 121.45L304.88 121.59L308.25 121.73L311.62 121.87L315.00 122.00\" class=\"accent\"/><path d=\"M45.00 122.00L48.38 121.47L51.75 120.95L55.12 120.42L58.50 119.90L61.88 119.38L65.25 118.85L68.62 118.33L72.00 117.80L75.38 117.28L78.75 116.75L82.12 116.22L85.50 115.70L88.88 115.17L92.25 114.65L95.62 114.12L99.00 113.60L102.38 113.08L105.75 112.55L109.12 112.03L112.50 111.50L115.88 110.97L119.25 110.45L122.63 109.92L126.00 109.40L129.38 108.88L132.75 108.35L136.12 107.82L139.50 107.30L142.88 106.78L146.25 106.25L149.62 105.72L153.00 105.20L156.38 104.68L159.75 104.15L163.12 103.62L166.50 103.10L169.88 102.57L173.25 102.05L176.62 101.53L180.00 101.00L183.38 100.47L186.75 99.95L190.12 99.43L193.50 98.90L196.88 98.38L200.25 97.85L203.62 97.32L207.00 96.80L210.37 96.28L213.75 95.75L217.13 95.22L220.50 94.70L223.88 94.18L227.25 93.65L230.62 93.12L234.00 92.60L237.38 92.07L240.75 91.55L244.12 91.03L247.50 90.50L250.88 89.97L254.25 89.45L257.62 88.93L261.00 88.40L264.38 87.88L267.75 87.35L271.12 86.82L274.50 86.30L277.88 85.78L281.25 85.25L284.62 84.72L288.00 84.20L291.38 83.68L294.75 83.15L298.12 82.62L301.50 82.10L304.88 81.57L308.25 81.05L311.62 80.53L315.00 80.00\"/><path d=\"M45.00 108.00L48.38 108.00L51.75 108.00L55.12 108.00L58.50 108.00L61.88 108.00L65.25 108.00L68.62 108.00L72.00 108.00L75.38 108.00L78.75 108.00L82.12 108.00L85.50 108.00L88.88 108.00L92.25 108.00L95.62 108.00L99.00 108.00L102.38 108.00L105.75 108.00L109.12 108.00L112.50 108.00L115.88 108.00L119.25 108.00L122.63 108.00L126.00 108.00L129.38 108.00L132.75 108.00L136.12 108.00L139.50 108.00L142.88 108.00L146.25 108.00L149.62 108.00L153.00 108.00L156.38 108.00L159.75 108.00L163.12 108.00L166.50 108.00L169.88 108.00L173.25 108.00L176.62 108.00L180.00 108.00L183.38 108.00L186.75 108.00L190.12 108.00L193.50 108.00L196.88 108.00L200.25 108.00L203.62 108.00L207.00 108.00L210.37 108.00L213.75 108.00L217.13 108.00L220.50 108.00L223.88 108.00L227.25 108.00L230.62 108.00L234.00 108.00L237.38 108.00L240.75 108.00L244.12 108.00L247.50 108.00L250.88 108.00L254.25 108.00L257.62 108.00L261.00 108.00L264.38 108.00L267.75 108.00L271.12 108.00L274.50 108.00L277.88 108.00L281.25 108.00L284.62 108.00L288.00 108.00L291.38 108.00L294.75 108.00L298.12 108.00L301.50 108.00L304.88 108.00L308.25 108.00L311.62 108.00L315.00 108.00\" class=\"dash\"/><text x=\"96\" y=\"69\" text-anchor=\"middle\">Δn=+1</text><text x=\"279\" y=\"73.0\" text-anchor=\"middle\">Δn=−1</text><text x=\"270\" y=\"102.0\" text-anchor=\"middle\">Δn=0</text>"
  ],
  [
   "Inert gas addition under constant pressure",
   "Inert gas: distinct pressure constraints",
   "pc_pc_inert",
   "At fixed V, same reactive mole numbers and T give unchanged reactive partial pressures. At fixed total P, added inert gas expands volume and lowers reactive partial pressures.",
   "Which container undergoes equilibrium shift for Δn≠0?",
   "<rect x=\"22\" y=\"21\" width=\"130\" height=\"102\" rx=\"3\"/><rect x=\"187\" y=\"21\" width=\"130\" height=\"102\" rx=\"3\"/><path d=\"M265.00 23.00L265.00 123.00\" class=\"dash\"/><circle cx=\"43.00\" cy=\"47.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"72.00\" cy=\"84.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"115.00\" cy=\"62.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"135.00\" cy=\"102.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"45.00\" cy=\"110.00\" r=\"4\"/><circle cx=\"105.00\" cy=\"31.00\" r=\"4\"/><circle cx=\"135.00\" cy=\"40.00\" r=\"4\"/><circle cx=\"204.00\" cy=\"47.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"247.00\" cy=\"84.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"276.00\" cy=\"62.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"305.00\" cy=\"102.00\" r=\"5\" class=\"fill-warn\"/><circle cx=\"210.00\" cy=\"110.00\" r=\"4\"/><circle cx=\"260.00\" cy=\"31.00\" r=\"4\"/><circle cx=\"304.00\" cy=\"40.00\" r=\"4\"/><text x=\"87\" y=\"139\" text-anchor=\"middle\">fixed V: pᵢ same</text><text x=\"252\" y=\"139\" text-anchor=\"middle\">fixed P: V grows</text><text x=\"170\" y=\"159\" text-anchor=\"middle\">filled = reactive; hollow = inert</text>"
  ],
  [
   "Total-pressure measurement as a reaction extent",
   "Total pressure tracks net gas count",
   "pc_pc_pxi",
   "At fixed T,V, P varies linearly with extent when Δn is constant. Curves illustrate equal scaled positive and negative slopes; allowed reaction extent may end sooner than axis bounds.",
   "When is a pressure reading useless for measuring extent?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">extent (scaled)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">P / P₀</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">1</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">2</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 80.00L48.38 79.30L51.75 78.60L55.12 77.90L58.50 77.20L61.88 76.50L65.25 75.80L68.62 75.10L72.00 74.40L75.38 73.70L78.75 73.00L82.12 72.30L85.50 71.60L88.88 70.90L92.25 70.20L95.62 69.50L99.00 68.80L102.38 68.10L105.75 67.40L109.12 66.70L112.50 66.00L115.88 65.30L119.25 64.60L122.62 63.90L126.00 63.20L129.38 62.50L132.75 61.80L136.12 61.10L139.50 60.40L142.88 59.70L146.25 59.00L149.62 58.30L153.00 57.60L156.38 56.90L159.75 56.20L163.12 55.50L166.50 54.80L169.88 54.10L173.25 53.40L176.62 52.70L180.00 52.00L183.38 51.30L186.75 50.60L190.12 49.90L193.50 49.20L196.88 48.50L200.25 47.80L203.62 47.10L207.00 46.40L210.38 45.70L213.75 45.00L217.12 44.30L220.50 43.60L223.88 42.90L227.25 42.20L230.62 41.50L234.00 40.80L237.38 40.10L240.75 39.40L244.12 38.70L247.50 38.00L250.88 37.30L254.25 36.60L257.62 35.90L261.00 35.20L264.38 34.50L267.75 33.80L271.12 33.10L274.50 32.40L277.88 31.70L281.25 31.00L284.62 30.30L288.00 29.60L291.38 28.90L294.75 28.20L298.12 27.50L301.50 26.80L304.88 26.10L308.25 25.40L311.62 24.70L315.00 24.00\" class=\"accent\"/><path d=\"M45.00 80.00L48.38 80.70L51.75 81.40L55.12 82.10L58.50 82.80L61.88 83.50L65.25 84.20L68.62 84.90L72.00 85.60L75.38 86.30L78.75 87.00L82.12 87.70L85.50 88.40L88.88 89.10L92.25 89.80L95.62 90.50L99.00 91.20L102.38 91.90L105.75 92.60L109.12 93.30L112.50 94.00L115.88 94.70L119.25 95.40L122.62 96.10L126.00 96.80L129.38 97.50L132.75 98.20L136.12 98.90L139.50 99.60L142.88 100.30L146.25 101.00L149.62 101.70L153.00 102.40L156.38 103.10L159.75 103.80L163.12 104.50L166.50 105.20L169.88 105.90L173.25 106.60L176.62 107.30L180.00 108.00L183.38 108.70L186.75 109.40L190.12 110.10L193.50 110.80L196.88 111.50L200.25 112.20L203.62 112.90L207.00 113.60L210.38 114.30L213.75 115.00L217.12 115.70L220.50 116.40L223.88 117.10L227.25 117.80L230.62 118.50L234.00 119.20L237.38 119.90L240.75 120.60L244.12 121.30L247.50 122.00L250.88 122.70L254.25 123.40L257.62 124.10L261.00 124.80L264.38 125.50L267.75 126.20L271.12 126.90L274.50 127.60L277.88 128.30L281.25 129.00L284.62 129.70L288.00 130.40L291.38 131.10L294.75 131.80L298.12 132.50L301.50 133.20L304.88 133.90L308.25 134.60L311.62 135.30L315.00 136.00\"/><path d=\"M45.00 80.00L48.38 80.00L51.75 80.00L55.12 80.00L58.50 80.00L61.88 80.00L65.25 80.00L68.62 80.00L72.00 80.00L75.38 80.00L78.75 80.00L82.12 80.00L85.50 80.00L88.88 80.00L92.25 80.00L95.62 80.00L99.00 80.00L102.38 80.00L105.75 80.00L109.12 80.00L112.50 80.00L115.88 80.00L119.25 80.00L122.62 80.00L126.00 80.00L129.38 80.00L132.75 80.00L136.12 80.00L139.50 80.00L142.88 80.00L146.25 80.00L149.62 80.00L153.00 80.00L156.38 80.00L159.75 80.00L163.12 80.00L166.50 80.00L169.88 80.00L173.25 80.00L176.62 80.00L180.00 80.00L183.38 80.00L186.75 80.00L190.12 80.00L193.50 80.00L196.88 80.00L200.25 80.00L203.62 80.00L207.00 80.00L210.38 80.00L213.75 80.00L217.12 80.00L220.50 80.00L223.88 80.00L227.25 80.00L230.62 80.00L234.00 80.00L237.38 80.00L240.75 80.00L244.12 80.00L247.50 80.00L250.88 80.00L254.25 80.00L257.62 80.00L261.00 80.00L264.38 80.00L267.75 80.00L271.12 80.00L274.50 80.00L277.88 80.00L281.25 80.00L284.62 80.00L288.00 80.00L291.38 80.00L294.75 80.00L298.12 80.00L301.50 80.00L304.88 80.00L308.25 80.00L311.62 80.00L315.00 80.00\" class=\"dash\"/><text x=\"222\" y=\"33\" text-anchor=\"middle\">Δn positive</text><text x=\"222\" y=\"128\" text-anchor=\"middle\">Δn negative</text><text x=\"240\" y=\"75.0\" text-anchor=\"middle\">Δn = 0</text>"
  ],
  [
   "Closed-form degree for 2-particle dissociation",
   "Dissociation suppressed by pressure",
   "pc_pc_alphap",
   "For initially pure A at fixed temperature, α=1/sqrt(1+P/Kp) for B+C and α=1/sqrt(1+4P/Kp) for 2B. Both decrease as P increases.",
   "Why do the two curves differ by a factor involving 4?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">P / Kp</text><text x=\"45\" y=\"15\" text-anchor=\"start\">degree α (fraction)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">4</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">8</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">1</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 24.00L48.38 29.21L51.75 33.76L55.12 37.77L58.50 41.34L61.88 44.55L65.25 47.46L68.62 50.10L72.00 52.52L75.38 54.75L78.75 56.80L82.12 58.71L85.50 60.49L88.88 62.15L92.25 63.70L95.62 65.16L99.00 66.54L102.38 67.84L105.75 69.07L109.12 70.23L112.50 71.34L115.88 72.39L119.25 73.39L122.62 74.35L126.00 75.26L129.38 76.13L132.75 76.97L136.12 77.77L139.50 78.55L142.88 79.29L146.25 80.00L149.62 80.69L153.00 81.35L156.38 81.99L159.75 82.61L163.12 83.20L166.50 83.78L169.88 84.34L173.25 84.88L176.62 85.40L180.00 85.91L183.38 86.41L186.75 86.88L190.12 87.35L193.50 87.80L196.88 88.24L200.25 88.67L203.62 89.09L207.00 89.49L210.38 89.89L213.75 90.28L217.12 90.65L220.50 91.02L223.88 91.38L227.25 91.73L230.62 92.07L234.00 92.40L237.38 92.73L240.75 93.05L244.12 93.36L247.50 93.67L250.88 93.97L254.25 94.26L257.62 94.55L261.00 94.83L264.38 95.10L267.75 95.37L271.12 95.64L274.50 95.90L277.88 96.15L281.25 96.40L284.62 96.65L288.00 96.89L291.38 97.12L294.75 97.36L298.12 97.58L301.50 97.81L304.88 98.03L308.25 98.24L311.62 98.46L315.00 98.67\" class=\"accent\"/><path d=\"M45.00 24.00L48.38 41.34L51.75 52.52L55.12 60.49L58.50 66.54L61.88 71.34L65.25 75.26L68.62 78.55L72.00 81.35L75.38 83.78L78.75 85.91L82.12 87.80L85.50 89.49L88.88 91.02L92.25 92.40L95.62 93.67L99.00 94.83L102.38 95.90L105.75 96.89L109.12 97.81L112.50 98.67L115.88 99.47L119.25 100.22L122.62 100.93L126.00 101.60L129.38 102.23L132.75 102.83L136.12 103.40L139.50 103.93L142.88 104.45L146.25 104.94L149.62 105.40L153.00 105.85L156.38 106.28L159.75 106.69L163.12 107.08L166.50 107.46L169.88 107.82L173.25 108.17L176.62 108.51L180.00 108.84L183.38 109.15L186.75 109.45L190.12 109.75L193.50 110.03L196.88 110.31L200.25 110.57L203.62 110.83L207.00 111.08L210.38 111.32L213.75 111.56L217.12 111.79L220.50 112.01L223.88 112.23L227.25 112.44L230.62 112.65L234.00 112.85L237.38 113.04L240.75 113.23L244.12 113.42L247.50 113.60L250.88 113.78L254.25 113.95L257.62 114.12L261.00 114.28L264.38 114.45L267.75 114.60L271.12 114.76L274.50 114.91L277.88 115.06L281.25 115.20L284.62 115.34L288.00 115.48L291.38 115.62L294.75 115.75L298.12 115.88L301.50 116.01L304.88 116.14L308.25 116.26L311.62 116.38L315.00 116.50\"/><text x=\"260\" y=\"88\" text-anchor=\"middle\">A ⇌ B + C</text><text x=\"260\" y=\"126\" text-anchor=\"middle\">A ⇌ 2B</text>"
  ],
  [
   "Association degree from gas molar mass",
   "Gas association increases mean molar mass",
   "pc_pc_massassoc",
   "For dimerization, conserved mass and reduced molecule count yield Mbar/M0=1/(1−α/2). Complete dimerization doubles mean molar mass.",
   "How does density change at fixed pressure and temperature?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">associated monomer fraction α</text><text x=\"45\" y=\"15\" text-anchor=\"start\">mean molar mass / M₀</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">1</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">1.5</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">2</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 136.00L48.38 135.30L51.75 134.58L55.12 133.86L58.50 133.13L61.88 132.39L65.25 131.64L68.62 130.88L72.00 130.11L75.38 129.32L78.75 128.53L82.12 127.73L85.50 126.92L88.88 126.10L92.25 125.26L95.62 124.41L99.00 123.56L102.38 122.69L105.75 121.80L109.12 120.91L112.50 120.00L115.88 119.08L119.25 118.14L122.62 117.20L126.00 116.24L129.38 115.26L132.75 114.27L136.12 113.26L139.50 112.24L142.88 111.21L146.25 110.15L149.62 109.09L153.00 108.00L156.38 106.90L159.75 105.78L163.12 104.64L166.50 103.48L169.88 102.31L173.25 101.11L176.62 99.90L180.00 98.67L183.38 97.41L186.75 96.14L190.12 94.84L193.50 93.52L196.88 92.17L200.25 90.81L203.62 89.42L207.00 88.00L210.38 86.56L213.75 85.09L217.12 83.60L220.50 82.07L223.88 80.52L227.25 78.94L230.62 77.33L234.00 75.69L237.38 74.02L240.75 72.31L244.12 70.57L247.50 68.80L250.88 66.99L254.25 65.14L257.62 63.26L261.00 61.33L264.38 59.37L267.75 57.36L271.12 55.31L274.50 53.22L277.88 51.08L281.25 48.89L284.62 46.65L288.00 44.36L291.38 42.02L294.75 39.63L298.12 37.18L301.50 34.67L304.88 32.10L308.25 29.46L311.62 26.77L315.00 24.00\" class=\"accent\"/><text x=\"183\" y=\"69\" text-anchor=\"middle\">dimer formation</text><circle cx=\"315.00\" cy=\"24.00\" r=\"4\" class=\"fill-warn\"/>"
  ],
  [
   "Bounded root and monotonic quotient",
   "One physical intersection of Q and K",
   "pc_pc_qroot",
   "For A+B⇌C+D from equal initial reactants (scaled), ln Q=2 ln[ξ/(1−ξ)] is increasing. Its intersection with horizontal ln K determines unique equilibrium.",
   "How can monotonicity help reject an algebraic root?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">extent ξ</text><text x=\"45\" y=\"15\" text-anchor=\"start\">ln Qc</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0.05</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.00000000000003\" y=\"146\" text-anchor=\"middle\">0.50</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">0.95</text><path d=\"M40.00 117.33L45.00 117.33\"/><text x=\"36\" y=\"121.33333333333334\" text-anchor=\"end\">−4</text><path d=\"M45.00 117.33L315.00 117.33\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 42.67L45.00 42.67\"/><text x=\"36\" y=\"46.66666666666666\" text-anchor=\"end\">4</text><path d=\"M45.00 42.67L315.00 42.67\" class=\"gridline\"/><path d=\"M45.00 134.96L48.38 130.95L51.75 127.58L55.12 124.66L58.50 122.08L61.88 119.75L65.25 117.64L68.62 115.69L72.00 113.89L75.38 112.20L78.75 110.61L82.12 109.11L85.50 107.68L88.88 106.32L92.25 105.01L95.62 103.76L99.00 102.56L102.38 101.39L105.75 100.26L109.12 99.16L112.50 98.10L115.88 97.06L119.25 96.04L122.63 95.04L126.00 94.07L129.38 93.11L132.75 92.17L136.12 91.25L139.50 90.34L142.88 89.44L146.25 88.55L149.62 87.67L153.00 86.79L156.38 85.93L159.75 85.07L163.12 84.22L166.50 83.37L169.88 82.52L173.25 81.68L176.62 80.84L180.00 80.00L183.38 79.16L186.75 78.32L190.12 77.48L193.50 76.63L196.87 75.78L200.25 74.93L203.62 74.07L207.00 73.21L210.37 72.33L213.75 71.45L217.13 70.56L220.50 69.66L223.88 68.75L227.25 67.83L230.62 66.89L234.00 65.93L237.38 64.96L240.75 63.96L244.12 62.94L247.50 61.90L250.88 60.84L254.25 59.74L257.62 58.61L261.00 57.44L264.38 56.24L267.75 54.99L271.12 53.68L274.50 52.32L277.88 50.89L281.25 49.39L284.62 47.80L288.00 46.11L291.38 44.31L294.75 42.36L298.12 40.25L301.50 37.92L304.88 35.34L308.25 32.42L311.62 29.05L315.00 25.04\" class=\"accent\"/><path d=\"M45.00 67.06L315.00 67.06\" class=\"dash\"/><text x=\"310\" y=\"62.061252629547695\" text-anchor=\"end\">ln K</text><circle cx=\"230.00\" cy=\"67.06\" r=\"4\" class=\"fill-warn\"/><text x=\"92\" y=\"119\" text-anchor=\"middle\">Q &lt; K</text><text x=\"253\" y=\"46\" text-anchor=\"middle\">Q &gt; K</text>"
  ],
  [
   "Gibbs minimum and reaction extent",
   "Stable equilibrium at minimum Gibbs energy",
   "pc_pc_gmin",
   "Illustrative ideal A⇌B system with equal standard chemical potentials. Forward slope negative on left, reverse favored on right; minimum at ξ=0.5.",
   "At which point is ΔrG zero?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">ξ (scaled)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">G/(RT), offset</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0.5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M45.00 46.40L48.38 53.93L51.75 59.49L55.12 64.31L58.50 68.63L61.88 72.58L65.25 76.24L68.62 79.63L72.00 82.81L75.38 85.79L78.75 88.60L82.12 91.24L85.50 93.74L88.88 96.10L92.25 98.34L95.62 100.45L99.00 102.45L102.38 104.33L105.75 106.11L109.12 107.80L112.50 109.38L115.88 110.87L119.25 112.27L122.62 113.59L126.00 114.82L129.38 115.96L132.75 117.03L136.12 118.01L139.50 118.91L142.88 119.74L146.25 120.50L149.62 121.17L153.00 121.78L156.38 122.31L159.75 122.77L163.12 123.16L166.50 123.47L169.88 123.72L173.25 123.89L176.62 124.00L180.00 124.03L183.38 124.00L186.75 123.89L190.12 123.72L193.50 123.47L196.88 123.16L200.25 122.77L203.62 122.31L207.00 121.78L210.38 121.17L213.75 120.50L217.12 119.74L220.50 118.91L223.88 118.01L227.25 117.03L230.62 115.96L234.00 114.82L237.38 113.59L240.75 112.27L244.12 110.87L247.50 109.38L250.88 107.80L254.25 106.11L257.62 104.33L261.00 102.45L264.38 100.45L267.75 98.34L271.12 96.10L274.50 93.74L277.88 91.24L281.25 88.60L284.62 85.79L288.00 82.81L291.38 79.63L294.75 76.24L298.12 72.58L301.50 68.63L304.88 64.31L308.25 59.49L311.62 53.93L315.00 46.40\" class=\"accent\"/><circle cx=\"180.00\" cy=\"124.03\" r=\"4\" class=\"fill-warn\"/><text x=\"180\" y=\"113.03248422271386\" text-anchor=\"middle\">minimum</text><path d=\"M92.00 80.00L133.00 118.00\"/><path d=\"M125.24 116.04L133.00 118.00L130.46 110.41\"/><path d=\"M270.00 80.00L228.00 118.00\"/><path d=\"M230.63 110.45L228.00 118.00L235.78 116.13\"/>"
  ],
  [
   "Differential van’t Hoff slope",
   "Van’t Hoff slopes for exo/endothermic reactions",
   "pc_pc_vant",
   "For constant ΔH°, slope versus inverse T is proportional to −ΔH°. Positive slope means exothermic; negative slope endothermic. Heating moves left.",
   "Which slope corresponds to K increasing with temperature?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">1000 / T</text><text x=\"45\" y=\"15\" text-anchor=\"start\">ln K</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">2</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">3</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">4</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">−3</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">3</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 117.33L48.37 116.40L51.75 115.47L55.13 114.53L58.50 113.60L61.88 112.67L65.25 111.73L68.62 110.80L72.00 109.87L75.38 108.93L78.75 108.00L82.12 107.07L85.50 106.13L88.88 105.20L92.25 104.27L95.62 103.33L99.00 102.40L102.37 101.47L105.75 100.53L109.13 99.60L112.50 98.67L115.87 97.73L119.25 96.80L122.63 95.87L126.00 94.93L129.38 94.00L132.75 93.07L136.12 92.13L139.50 91.20L142.88 90.27L146.25 89.33L149.62 88.40L153.00 87.47L156.38 86.53L159.75 85.60L163.12 84.67L166.50 83.73L169.87 82.80L173.25 81.87L176.62 80.93L180.00 80.00L183.38 79.07L186.75 78.13L190.13 77.20L193.50 76.27L196.88 75.33L200.25 74.40L203.62 73.47L207.00 72.53L210.38 71.60L213.75 70.67L217.12 69.73L220.50 68.80L223.88 67.87L227.25 66.93L230.62 66.00L234.00 65.07L237.37 64.13L240.75 63.20L244.12 62.27L247.50 61.33L250.88 60.40L254.25 59.47L257.62 58.53L261.00 57.60L264.38 56.67L267.75 55.73L271.12 54.80L274.50 53.87L277.88 52.93L281.25 52.00L284.62 51.07L288.00 50.13L291.38 49.20L294.75 48.27L298.12 47.33L301.50 46.40L304.88 45.47L308.25 44.53L311.62 43.60L315.00 42.67\" class=\"accent\"/><path d=\"M45.00 42.67L48.37 43.60L51.75 44.53L55.13 45.47L58.50 46.40L61.88 47.33L65.25 48.27L68.62 49.20L72.00 50.13L75.38 51.07L78.75 52.00L82.12 52.93L85.50 53.87L88.88 54.80L92.25 55.73L95.62 56.67L99.00 57.60L102.37 58.53L105.75 59.47L109.13 60.40L112.50 61.33L115.87 62.27L119.25 63.20L122.63 64.13L126.00 65.07L129.38 66.00L132.75 66.93L136.12 67.87L139.50 68.80L142.88 69.73L146.25 70.67L149.62 71.60L153.00 72.53L156.38 73.47L159.75 74.40L163.12 75.33L166.50 76.27L169.87 77.20L173.25 78.13L176.62 79.07L180.00 80.00L183.38 80.93L186.75 81.87L190.13 82.80L193.50 83.73L196.88 84.67L200.25 85.60L203.62 86.53L207.00 87.47L210.38 88.40L213.75 89.33L217.12 90.27L220.50 91.20L223.88 92.13L227.25 93.07L230.62 94.00L234.00 94.93L237.37 95.87L240.75 96.80L244.12 97.73L247.50 98.67L250.88 99.60L254.25 100.53L257.62 101.47L261.00 102.40L264.38 103.33L267.75 104.27L271.12 105.20L274.50 106.13L277.88 107.07L281.25 108.00L284.62 108.93L288.00 109.87L291.38 110.80L294.75 111.73L298.12 112.67L301.50 113.60L304.88 114.53L308.25 115.47L311.62 116.40L315.00 117.33\"/><text x=\"273\" y=\"36\" text-anchor=\"middle\">exo</text><text x=\"271\" y=\"127\" text-anchor=\"middle\">endo</text>"
  ],
  [
   "Extension · Melting curve slope and water anomaly",
   "Water-like negative melting-curve slope",
   "pc_pc_waterphase",
   "Schematic P–T diagram: fusion boundary slopes backwards because liquid is denser than ice. Sublimation, fusion and vaporization boundaries meet at triple point. Curves illustrative, not scale data.",
   "At the same near-melting temperature, does increased pressure favor ice or liquid water?",
   "<path d=\"M42.00 132.00L310.00 132.00\"/><path d=\"M42.00 132.00L42.00 18.00\"/><text x=\"312\" y=\"151\" text-anchor=\"end\">T</text><text x=\"34\" y=\"19\" text-anchor=\"end\">P</text><path d=\"M145.00 80.00L221.00 53.00L287.00 33.00\" class=\"accent\"/><path d=\"M145.00 80.00L132.00 50.00L116.00 21.00\"/><path d=\"M69.00 121.00L145.00 80.00\" class=\"dash\"/><circle cx=\"145.00\" cy=\"80.00\" r=\"4\" class=\"fill-warn\"/><text x=\"136\" y=\"95\" text-anchor=\"middle\">triple point</text><text x=\"91\" y=\"56\" text-anchor=\"middle\">solid</text><text x=\"204\" y=\"36\" text-anchor=\"middle\">liquid</text><text x=\"252\" y=\"114\" text-anchor=\"middle\">vapour</text>"
  ]
 ],
 "Ionic equilibrium": [
  [
   "Exact strong acid–base excess including water",
   "Strong-acid pH cannot cross neutrality by dilution",
   "pc_pc_dilutestrong",
   "Exact ideal charge balance (solid) tends to pH 7 from below; dashed pH=−log C becomes invalid once water autoionization dominates.",
   "Why is pH=8 invalid for 10⁻⁸ M HCl?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">log₁₀ C (strong acid)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">pH (25°C)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">−10</text><path d=\"M146.25 136.00L146.25 140.00\"/><text x=\"146.25\" y=\"146\" text-anchor=\"middle\">−7</text><path d=\"M247.50 136.00L247.50 140.00\"/><text x=\"247.5\" y=\"146\" text-anchor=\"middle\">−4</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">−2</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 86.22L45.00 86.22\"/><text x=\"36\" y=\"90.22222222222223\" text-anchor=\"end\">4</text><path d=\"M45.00 86.22L315.00 86.22\" class=\"gridline\"/><path d=\"M40.00 48.89L45.00 48.89\"/><text x=\"36\" y=\"52.888888888888886\" text-anchor=\"end\">7</text><path d=\"M45.00 48.89L315.00 48.89\" class=\"gridline\"/><path d=\"M45.00 48.89L48.37 48.89L51.75 48.89L55.13 48.89L58.50 48.90L61.88 48.90L65.25 48.90L68.62 48.90L72.00 48.91L75.38 48.91L78.75 48.92L82.12 48.92L85.50 48.93L88.88 48.94L92.25 48.96L95.62 48.97L99.00 49.00L102.37 49.02L105.75 49.06L109.13 49.10L112.50 49.16L115.87 49.23L119.25 49.32L122.62 49.43L126.00 49.57L129.38 49.74L132.75 49.96L136.12 50.23L139.50 50.57L142.88 50.98L146.25 51.49L149.62 52.10L153.00 52.82L156.38 53.64L159.75 54.57L163.12 55.58L166.50 56.67L169.88 57.80L173.25 58.98L176.62 60.17L180.00 61.39L183.38 62.61L186.75 63.84L190.12 65.08L193.50 66.32L196.88 67.56L200.25 68.80L203.62 70.05L207.00 71.29L210.38 72.53L213.75 73.78L217.12 75.02L220.50 76.27L223.88 77.51L227.25 78.76L230.62 80.00L234.00 81.24L237.38 82.49L240.75 83.73L244.12 84.98L247.50 86.22L250.88 87.47L254.25 88.71L257.62 89.96L261.00 91.20L264.38 92.44L267.75 93.69L271.12 94.93L274.50 96.18L277.88 97.42L281.25 98.67L284.62 99.91L288.00 101.16L291.38 102.40L294.75 103.64L298.12 104.89L301.50 106.13L304.88 107.38L308.25 108.62L311.62 109.87L315.00 111.11\" class=\"accent\"/><path d=\"M78.75 24.00L81.70 25.09L84.66 26.18L87.61 27.27L90.56 28.36L93.52 29.44L96.47 30.53L99.42 31.62L102.37 32.71L105.33 33.80L108.28 34.89L111.23 35.98L114.19 37.07L117.14 38.16L120.09 39.24L123.05 40.33L126.00 41.42L128.95 42.51L131.91 43.60L134.86 44.69L137.81 45.78L140.77 46.87L143.72 47.96L146.67 49.04L149.62 50.13L152.58 51.22L155.53 52.31L158.48 53.40L161.44 54.49L164.39 55.58L167.34 56.67L170.30 57.76L173.25 58.84L176.20 59.93L179.16 61.02L182.11 62.11L185.06 63.20L188.02 64.29L190.97 65.38L193.92 66.47L196.88 67.56L199.83 68.64L202.78 69.73L205.73 70.82L208.69 71.91L211.64 73.00L214.59 74.09L217.55 75.18L220.50 76.27L223.45 77.36L226.41 78.44L229.36 79.53L232.31 80.62L235.27 81.71L238.22 82.80L241.17 83.89L244.12 84.98L247.08 86.07L250.03 87.16L252.98 88.24L255.94 89.33L258.89 90.42L261.84 91.51L264.80 92.60L267.75 93.69L270.70 94.78L273.66 95.87L276.61 96.96L279.56 98.04L282.52 99.13L285.47 100.22L288.42 101.31L291.38 102.40L294.33 103.49L297.28 104.58L300.23 105.67L303.19 106.76L306.14 107.84L309.09 108.93L312.05 110.02L315.00 111.11\" class=\"dash\"/><text x=\"145\" y=\"33\" text-anchor=\"middle\">shortcut fails</text><text x=\"110\" y=\"63.888888888888886\" text-anchor=\"middle\">actual pH≈7</text>"
  ],
  [
   "Large-dilution limit of degree and pH",
   "Weak-acid ionization fraction vs concentration",
   "pc_pc_weakdil",
   "Ideal full water-balance α=Ka/(Ka+h), plotted for Ka=10⁻⁵. Dilution increases fraction ionized although total proton concentration falls.",
   "Does increased percentage dissociation mean greater [H+]?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">log₁₀ C (M)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">ionization α (Ka=10⁻⁵)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">−7</text><path d=\"M122.14 136.00L122.14 140.00\"/><text x=\"122.14285714285714\" y=\"146\" text-anchor=\"middle\">−5</text><path d=\"M237.86 136.00L237.86 140.00\"/><text x=\"237.85714285714286\" y=\"146\" text-anchor=\"middle\">−2</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">1</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 25.77L48.38 25.95L51.75 26.17L55.13 26.45L58.50 26.81L61.88 27.25L65.25 27.81L68.62 28.49L72.00 29.31L75.37 30.29L78.75 31.46L82.12 32.84L85.50 34.43L88.88 36.27L92.25 38.36L95.62 40.70L99.00 43.31L102.38 46.17L105.75 49.27L109.12 52.59L112.50 56.09L115.88 59.74L119.25 63.50L122.63 67.34L126.00 71.20L129.38 75.06L132.75 78.88L136.12 82.62L139.50 86.26L142.88 89.77L146.25 93.15L149.62 96.36L153.00 99.41L156.38 102.29L159.75 105.00L163.12 107.54L166.50 109.90L169.88 112.10L173.25 114.14L176.62 116.03L180.00 117.78L183.38 119.38L186.75 120.86L190.12 122.21L193.50 123.46L196.88 124.59L200.25 125.63L203.62 126.58L207.00 127.45L210.37 128.24L213.75 128.96L217.13 129.61L220.50 130.21L223.88 130.75L227.25 131.24L230.62 131.69L234.00 132.10L237.38 132.46L240.75 132.80L244.12 133.10L247.50 133.38L250.88 133.62L254.25 133.85L257.62 134.05L261.00 134.24L264.38 134.41L267.75 134.56L271.12 134.70L274.50 134.82L277.88 134.93L281.25 135.03L284.62 135.13L288.00 135.21L291.38 135.29L294.75 135.35L298.12 135.42L301.50 135.47L304.88 135.52L308.25 135.57L311.62 135.61L315.00 135.65\" class=\"accent\"/><text x=\"133\" y=\"40\" text-anchor=\"middle\">more ionized</text><text x=\"245\" y=\"102\" text-anchor=\"middle\">less ionized</text>"
  ],
  [
   "Monoprotic fraction diagram",
   "Acid and conjugate-base fractions vs pH",
   "pc_pc_monofrac",
   "The two fractions sum to 1 and cross at pH=pKa, where HA=A−. At pH−pKa=1 the base fraction is 10/11.",
   "What is the conjugate-base fraction one pH unit above pKa?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">pH − pKa</text><text x=\"45\" y=\"15\" text-anchor=\"start\">species fraction</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">−3</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">−1</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M225.00 136.00L225.00 140.00\"/><text x=\"225.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">3</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">1</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 24.11L48.38 24.13L51.75 24.16L55.12 24.19L58.50 24.22L61.88 24.26L65.25 24.31L68.62 24.37L72.00 24.44L75.38 24.53L78.75 24.63L82.12 24.74L85.50 24.88L88.88 25.05L92.25 25.24L95.62 25.47L99.00 25.75L102.38 26.07L105.75 26.45L109.12 26.90L112.50 27.43L115.88 28.06L119.25 28.79L122.63 29.65L126.00 30.65L129.38 31.81L132.75 33.17L136.12 34.73L139.50 36.52L142.88 38.58L146.25 40.91L149.62 43.54L153.00 46.49L156.38 49.75L159.75 53.33L163.12 57.22L166.50 61.39L169.88 65.81L173.25 70.42L176.62 75.18L180.00 80.00L183.38 84.82L186.75 89.58L190.12 94.19L193.50 98.61L196.88 102.78L200.25 106.67L203.62 110.25L207.00 113.51L210.37 116.46L213.75 119.09L217.13 121.42L220.50 123.48L223.88 125.27L227.25 126.83L230.62 128.19L234.00 129.35L237.38 130.35L240.75 131.21L244.12 131.94L247.50 132.57L250.88 133.10L254.25 133.55L257.62 133.93L261.00 134.25L264.38 134.53L267.75 134.76L271.12 134.95L274.50 135.12L277.88 135.26L281.25 135.37L284.62 135.47L288.00 135.56L291.38 135.63L294.75 135.69L298.12 135.74L301.50 135.78L304.88 135.81L308.25 135.84L311.62 135.87L315.00 135.89\"/><path d=\"M45.00 135.89L48.38 135.87L51.75 135.84L55.12 135.81L58.50 135.78L61.88 135.74L65.25 135.69L68.62 135.63L72.00 135.56L75.38 135.47L78.75 135.37L82.12 135.26L85.50 135.12L88.88 134.95L92.25 134.76L95.62 134.53L99.00 134.25L102.38 133.93L105.75 133.55L109.12 133.10L112.50 132.57L115.88 131.94L119.25 131.21L122.63 130.35L126.00 129.35L129.38 128.19L132.75 126.83L136.12 125.27L139.50 123.48L142.88 121.42L146.25 119.09L149.62 116.46L153.00 113.51L156.38 110.25L159.75 106.67L163.12 102.78L166.50 98.61L169.88 94.19L173.25 89.58L176.62 84.82L180.00 80.00L183.38 75.18L186.75 70.42L190.12 65.81L193.50 61.39L196.88 57.22L200.25 53.33L203.62 49.75L207.00 46.49L210.37 43.54L213.75 40.91L217.13 38.58L220.50 36.52L223.88 34.73L227.25 33.17L230.62 31.81L234.00 30.65L237.38 29.65L240.75 28.79L244.12 28.06L247.50 27.43L250.88 26.90L254.25 26.45L257.62 26.07L261.00 25.75L264.38 25.47L267.75 25.24L271.12 25.05L274.50 24.88L277.88 24.74L281.25 24.63L284.62 24.53L288.00 24.44L291.38 24.37L294.75 24.31L298.12 24.26L301.50 24.22L304.88 24.19L308.25 24.16L311.62 24.13L315.00 24.11\" class=\"accent\"/><text x=\"78\" y=\"37\" text-anchor=\"middle\">HA</text><text x=\"281\" y=\"37\" text-anchor=\"middle\">A⁻</text><circle cx=\"180.00\" cy=\"80.00\" r=\"4\" class=\"fill-warn\"/>"
  ],
  [
   "Extension · Diprotic acid species fractions",
   "Diprotic acid speciation (pKa 4 and 8)",
   "pc_pc_difrac",
   "Exact ideal distribution fractions plotted for pKa1=4 and pKa2=8. Middle HA− dominates between constants; adjacent curves cross near each pKa.",
   "Where does HA− attain its largest fraction?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">pH</text><text x=\"45\" y=\"15\" text-anchor=\"start\">species fraction</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">4</text><path d=\"M225.00 136.00L225.00 140.00\"/><text x=\"225.0\" y=\"146\" text-anchor=\"middle\">8</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">12</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">1</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 24.01L48.38 24.02L51.75 24.02L55.12 24.03L58.50 24.04L61.88 24.06L65.25 24.09L68.62 24.13L72.00 24.18L75.38 24.25L78.75 24.35L82.12 24.50L85.50 24.70L88.88 24.99L92.25 25.39L95.62 25.96L99.00 26.74L102.38 27.84L105.75 29.35L109.12 31.40L112.50 34.18L115.88 37.86L119.25 42.63L122.63 48.63L126.00 55.89L129.38 64.31L132.75 73.58L136.12 83.22L139.50 92.68L142.88 101.42L146.25 109.10L149.62 115.52L153.00 120.69L156.38 124.71L159.75 127.77L163.12 130.05L166.50 131.72L169.88 132.94L173.25 133.82L176.62 134.45L180.00 134.90L183.38 135.22L186.75 135.45L190.12 135.61L193.50 135.73L196.88 135.81L200.25 135.87L203.62 135.91L207.00 135.94L210.37 135.96L213.75 135.97L217.13 135.98L220.50 135.99L223.88 135.99L227.25 136.00L230.62 136.00L234.00 136.00L237.38 136.00L240.75 136.00L244.12 136.00L247.50 136.00L250.88 136.00L254.25 136.00L257.62 136.00L261.00 136.00L264.38 136.00L267.75 136.00L271.12 136.00L274.50 136.00L277.88 136.00L281.25 136.00L284.62 136.00L288.00 136.00L291.38 136.00L294.75 136.00L298.12 136.00L301.50 136.00L304.88 136.00L308.25 136.00L311.62 136.00L315.00 136.00\"/><path d=\"M45.00 135.99L48.38 135.98L51.75 135.98L55.12 135.97L58.50 135.96L61.88 135.94L65.25 135.91L68.62 135.87L72.00 135.82L75.38 135.75L78.75 135.65L82.12 135.50L85.50 135.30L88.88 135.01L92.25 134.61L95.62 134.04L99.00 133.26L102.38 132.16L105.75 130.65L109.12 128.60L112.50 125.82L115.88 122.14L119.25 117.37L122.63 111.37L126.00 104.11L129.38 95.69L132.75 86.42L136.12 76.78L139.50 67.34L142.88 58.59L146.25 50.93L149.62 44.52L153.00 39.37L156.38 35.38L159.75 32.36L163.12 30.14L166.50 28.55L169.88 27.44L173.25 26.73L176.62 26.33L180.00 26.20L183.38 26.33L186.75 26.73L190.12 27.44L193.50 28.55L196.88 30.14L200.25 32.36L203.62 35.38L207.00 39.37L210.37 44.52L213.75 50.93L217.13 58.59L220.50 67.34L223.88 76.78L227.25 86.42L230.62 95.69L234.00 104.11L237.38 111.37L240.75 117.37L244.12 122.14L247.50 125.82L250.88 128.60L254.25 130.65L257.62 132.16L261.00 133.26L264.38 134.04L267.75 134.61L271.12 135.01L274.50 135.30L277.88 135.50L281.25 135.65L284.62 135.75L288.00 135.82L291.38 135.87L294.75 135.91L298.12 135.94L301.50 135.96L304.88 135.97L308.25 135.98L311.62 135.98L315.00 135.99\" class=\"accent\"/><path d=\"M45.00 136.00L48.38 136.00L51.75 136.00L55.12 136.00L58.50 136.00L61.88 136.00L65.25 136.00L68.62 136.00L72.00 136.00L75.38 136.00L78.75 136.00L82.12 136.00L85.50 136.00L88.88 136.00L92.25 136.00L95.62 136.00L99.00 136.00L102.38 136.00L105.75 136.00L109.12 136.00L112.50 136.00L115.88 136.00L119.25 136.00L122.63 136.00L126.00 136.00L129.38 136.00L132.75 136.00L136.12 135.99L139.50 135.99L142.88 135.98L146.25 135.97L149.62 135.96L153.00 135.94L156.38 135.91L159.75 135.87L163.12 135.81L166.50 135.73L169.88 135.61L173.25 135.45L176.62 135.22L180.00 134.90L183.38 134.45L186.75 133.82L190.12 132.94L193.50 131.72L196.88 130.05L200.25 127.77L203.62 124.71L207.00 120.69L210.37 115.52L213.75 109.10L217.13 101.42L220.50 92.68L223.88 83.22L227.25 73.58L230.62 64.31L234.00 55.89L237.38 48.63L240.75 42.63L244.12 37.86L247.50 34.18L250.88 31.40L254.25 29.35L257.62 27.84L261.00 26.74L264.38 25.96L267.75 25.39L271.12 24.99L274.50 24.70L277.88 24.50L281.25 24.35L284.62 24.25L288.00 24.18L291.38 24.13L294.75 24.09L298.12 24.06L301.50 24.04L304.88 24.03L308.25 24.02L311.62 24.02L315.00 24.01\" class=\"dash\"/><text x=\"84\" y=\"37\" text-anchor=\"middle\">H₂A</text><text x=\"181\" y=\"37\" text-anchor=\"middle\">HA⁻</text><text x=\"276\" y=\"37\" text-anchor=\"middle\">A²⁻</text>"
  ],
  [
   "Sulfuric acid second dissociation",
   "Sulfuric acid has two distinct dissociation steps",
   "pc_pc_h2so4step",
   "At many exam concentrations first dissociation treated as complete; second step must use equilibrium in the existing H+ pool.",
   "Why is total hydrogen concentration often below 2C?",
   "<rect x=\"15\" y=\"42\" width=\"137\" height=\"78\" rx=\"3\"/><rect x=\"188\" y=\"42\" width=\"137\" height=\"78\" rx=\"3\"/><text x=\"83\" y=\"23\" text-anchor=\"middle\">1st step</text><text x=\"257\" y=\"23\" text-anchor=\"middle\">2nd step</text><text x=\"83\" y=\"68\" text-anchor=\"middle\">H₂SO₄ → H⁺</text><text x=\"83\" y=\"88\" text-anchor=\"middle\">+ HSO₄⁻</text><text x=\"256\" y=\"68\" text-anchor=\"middle\">HSO₄⁻ ⇌ H⁺</text><text x=\"256\" y=\"88\" text-anchor=\"middle\">+ SO₄²⁻</text><path d=\"M153.00 81.00L187.00 81.00\" class=\"accent\"/><path d=\"M179.98 84.84L187.00 81.00L179.98 77.16\" class=\"accent\"/><text x=\"83\" y=\"113\" text-anchor=\"middle\">treated complete</text><text x=\"256\" y=\"113\" text-anchor=\"middle\">equilibrium</text><text x=\"170\" y=\"150\" text-anchor=\"middle\">h = C + x, not automatically 2C</text>"
  ],
  [
   "Extension · Buffer region limits and capacity",
   "Buffer differential capacity peaks at pKa",
   "pc_pc_bufcap",
   "Ideal acid-pair buffer contribution β/C_T=2.303·10^(pH−pKa)/(1+10^(pH−pKa))², maximum ~0.576 at equal HA,A−. Dashed limits illustrate practical pKa±1 range.",
   "Why is an equimolar conjugate pair best for small perturbations?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">pH − pKa</text><text x=\"45\" y=\"15\" text-anchor=\"start\">β / CT</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">−3</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">−1</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M225.00 136.00L225.00 140.00\"/><text x=\"225.0\" y=\"146\" text-anchor=\"middle\">1</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">3</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 84.31L45.00 84.31\"/><text x=\"36\" y=\"88.30769230769232\" text-anchor=\"end\">0.3</text><path d=\"M45.00 84.31L315.00 84.31\" class=\"gridline\"/><path d=\"M40.00 36.75L45.00 36.75\"/><text x=\"36\" y=\"40.75076923076924\" text-anchor=\"end\">0.576</text><path d=\"M45.00 36.75L315.00 36.75\" class=\"gridline\"/><path d=\"M45.00 135.60L48.38 135.53L51.75 135.44L55.12 135.34L58.50 135.21L61.88 135.06L65.25 134.89L68.62 134.68L72.00 134.43L75.38 134.14L78.75 133.79L82.12 133.38L85.50 132.90L88.88 132.32L92.25 131.65L95.62 130.85L99.00 129.91L102.38 128.80L105.75 127.50L109.12 125.98L112.50 124.21L115.88 122.15L119.25 119.76L122.63 117.00L126.00 113.85L129.38 110.25L132.75 106.18L136.12 101.63L139.50 96.59L142.88 91.08L146.25 85.13L149.62 78.84L153.00 72.33L156.38 65.74L159.75 59.29L163.12 53.21L166.50 47.75L169.88 43.16L173.25 39.69L176.62 37.53L180.00 36.79L183.38 37.53L186.75 39.69L190.12 43.16L193.50 47.75L196.88 53.21L200.25 59.29L203.62 65.74L207.00 72.33L210.37 78.84L213.75 85.13L217.13 91.08L220.50 96.59L223.88 101.63L227.25 106.18L230.62 110.25L234.00 113.85L237.38 117.00L240.75 119.76L244.12 122.15L247.50 124.21L250.88 125.98L254.25 127.50L257.62 128.80L261.00 129.91L264.38 130.85L267.75 131.65L271.12 132.32L274.50 132.90L277.88 133.38L281.25 133.79L284.62 134.14L288.00 134.43L291.38 134.68L294.75 134.89L298.12 135.06L301.50 135.21L304.88 135.34L308.25 135.44L311.62 135.53L315.00 135.60\" class=\"accent\"/><circle cx=\"180.00\" cy=\"36.79\" r=\"4\" class=\"fill-warn\"/><path d=\"M135.00 136.00L135.00 103.21\" class=\"dash\"/><path d=\"M225.00 136.00L225.00 103.21\" class=\"dash\"/><text x=\"245\" y=\"39\" text-anchor=\"middle\">max at pKa</text>"
  ],
  [
   "Designing a target acidic buffer",
   "Target ratio by partial neutralization",
   "pc_pc_bufferdesign",
   "Convert only desired fraction of HA to A− before equilibrium. Equal-equivalent bars preserve the total 30 mmol acid family.",
   "How much OH− converts one-third of HA to A−?",
   "<text x=\"170\" y=\"18\" text-anchor=\"middle\">Start: 30 mmol HA</text><rect x=\"35\" y=\"30\" width=\"270\" height=\"23\" rx=\"3\" class=\"fill-soft\"/><path d=\"M170.00 55.00L170.00 82.00\" class=\"accent\"/><path d=\"M166.16 74.98L170.00 82.00L173.84 74.98\" class=\"accent\"/><text x=\"182\" y=\"72\" text-anchor=\"start\">+20 mmol OH⁻</text><rect x=\"35\" y=\"91\" width=\"90\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><rect x=\"125\" y=\"91\" width=\"180\" height=\"28\" rx=\"3\" class=\"fill-warn\"/><text x=\"80\" y=\"109\" text-anchor=\"middle\">10 HA</text><text x=\"215\" y=\"109\" text-anchor=\"middle\">20 A⁻</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">pH ≈ pKa + log(2)</text>"
  ],
  [
   "Titration region before a weak-acid equivalence",
   "Weak acid–strong base complete titration curve",
   "pc_pc_titrwa",
   "Ideal charge balance curve for 20 mL 0.10 M HA (Ka=10⁻⁵) and 0.10 M NaOH. Half-equivalence ~pKa, equivalence basic, after equivalence excess OH−.",
   "Which region permits Henderson equation and which requires hydrolysis?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">NaOH volume (mL)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">pH</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M112.50 136.00L112.50 140.00\"/><text x=\"112.5\" y=\"146\" text-anchor=\"middle\">10</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">20</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">40</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 96.00L45.00 96.00\"/><text x=\"36\" y=\"100.0\" text-anchor=\"end\">5</text><path d=\"M45.00 96.00L315.00 96.00\" class=\"gridline\"/><path d=\"M40.00 56.00L45.00 56.00\"/><text x=\"36\" y=\"60.0\" text-anchor=\"end\">10</text><path d=\"M45.00 56.00L315.00 56.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">14</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 111.98L45.67 111.11L46.35 110.28L47.02 109.53L47.70 108.86L48.38 108.26L49.05 107.73L49.73 107.26L50.40 106.83L51.08 106.45L51.75 106.09L52.42 105.77L53.10 105.46L53.77 105.18L54.45 104.91L55.12 104.66L55.80 104.43L56.48 104.20L57.15 103.99L57.83 103.79L58.50 103.60L59.17 103.41L59.85 103.23L60.53 103.06L61.20 102.90L61.88 102.74L62.55 102.58L63.23 102.43L63.90 102.29L64.58 102.15L65.25 102.01L65.92 101.88L66.60 101.75L67.28 101.62L67.95 101.50L68.62 101.37L69.30 101.26L69.97 101.14L70.65 101.03L71.33 100.92L72.00 100.81L72.67 100.70L73.35 100.59L74.03 100.49L74.70 100.39L75.38 100.29L76.05 100.19L76.72 100.09L77.40 100.00L78.08 99.90L78.75 99.81L79.42 99.72L80.10 99.63L80.78 99.54L81.45 99.45L82.12 99.36L82.80 99.28L83.47 99.19L84.15 99.11L84.83 99.02L85.50 98.94L86.18 98.86L86.85 98.78L87.53 98.69L88.20 98.61L88.88 98.54L89.55 98.46L90.22 98.38L90.90 98.30L91.58 98.22L92.25 98.15L92.93 98.07L93.60 98.00L94.28 97.92L94.95 97.85L95.62 97.77L96.30 97.70L96.97 97.62L97.65 97.55L98.33 97.48L99.00 97.41L99.67 97.33L100.35 97.26L101.03 97.19L101.70 97.12L102.38 97.05L103.05 96.98L103.73 96.91L104.40 96.84L105.08 96.76L105.75 96.69L106.42 96.62L107.10 96.55L107.78 96.48L108.45 96.42L109.12 96.35L109.80 96.28L110.48 96.21L111.15 96.14L111.83 96.07L112.50 96.00L113.18 95.93L113.85 95.86L114.53 95.79L115.20 95.72L115.88 95.65L116.55 95.58L117.23 95.51L117.90 95.44L118.58 95.37L119.25 95.30L119.93 95.23L120.60 95.16L121.28 95.09L121.95 95.02L122.62 94.95L123.30 94.88L123.98 94.81L124.65 94.73L125.33 94.66L126.00 94.59L126.68 94.52L127.35 94.44L128.03 94.37L128.70 94.30L129.38 94.22L130.05 94.15L130.72 94.07L131.40 94.00L132.07 93.92L132.75 93.85L133.43 93.77L134.10 93.69L134.78 93.62L135.45 93.54L136.12 93.46L136.80 93.38L137.48 93.30L138.15 93.22L138.82 93.14L139.50 93.05L140.18 92.97L140.85 92.89L141.53 92.80L142.20 92.72L142.88 92.63L143.55 92.54L144.23 92.45L144.90 92.36L145.57 92.27L146.25 92.18L146.93 92.09L147.60 91.99L148.28 91.90L148.95 91.80L149.62 91.70L150.30 91.60L150.98 91.50L151.65 91.40L152.32 91.29L153.00 91.18L153.68 91.07L154.35 90.96L155.03 90.85L155.70 90.73L156.38 90.61L157.05 90.49L157.72 90.37L158.40 90.24L159.08 90.11L159.75 89.97L160.43 89.83L161.10 89.69L161.78 89.55L162.45 89.39L163.12 89.24L163.80 89.08L164.47 88.91L165.15 88.74L165.83 88.55L166.50 88.37L167.18 88.17L167.85 87.96L168.53 87.74L169.20 87.51L169.88 87.27L170.55 87.01L171.22 86.74L171.90 86.44L172.57 86.12L173.25 85.77L173.93 85.38L174.60 84.96L175.28 84.48L175.95 83.92L176.62 83.27L177.30 82.48L177.98 81.46L178.65 80.03L179.33 77.61L179.66 75.20L179.87 72.07L179.93 69.84L179.97 67.97L179.99 66.41L179.99 65.82L180.00 65.20L180.01 64.59L180.01 64.00L180.03 62.44L180.07 60.57L180.13 58.34L180.34 55.22L180.68 52.82L181.35 50.42L182.03 49.03L182.70 48.03L183.38 47.27L184.05 46.64L184.73 46.12L185.40 45.66L186.08 45.26L186.75 44.90L187.43 44.58L188.10 44.29L188.78 44.02L189.45 43.77L190.12 43.54L190.80 43.32L191.48 43.12L192.15 42.93L192.83 42.75L193.50 42.58L194.18 42.42L194.85 42.26L195.53 42.12L196.20 41.98L196.88 41.84L197.55 41.72L198.23 41.59L198.90 41.47L199.57 41.36L200.25 41.25L200.93 41.14L201.60 41.04L202.28 40.94L202.95 40.85L203.62 40.76L204.30 40.67L204.97 40.58L205.65 40.49L206.33 40.41L207.00 40.33L207.68 40.25L208.35 40.18L209.03 40.10L209.70 40.03L210.38 39.96L211.05 39.89L211.73 39.83L212.40 39.76L213.08 39.70L213.75 39.63L214.43 39.57L215.10 39.51L215.78 39.45L216.45 39.40L217.12 39.34L217.80 39.29L218.48 39.23L219.15 39.18L219.83 39.13L220.50 39.08L221.18 39.03L221.85 38.98L222.53 38.93L223.20 38.88L223.88 38.84L224.55 38.79L225.23 38.75L225.90 38.70L226.58 38.66L227.25 38.62L227.93 38.57L228.60 38.53L229.28 38.49L229.95 38.45L230.62 38.41L231.30 38.37L231.98 38.34L232.65 38.30L233.32 38.26L234.00 38.23L234.68 38.19L235.35 38.15L236.03 38.12L236.70 38.08L237.38 38.05L238.05 38.02L238.72 37.98L239.40 37.95L240.08 37.92L240.75 37.89L241.43 37.86L242.10 37.83L242.78 37.79L243.45 37.76L244.12 37.74L244.80 37.71L245.48 37.68L246.15 37.65L246.83 37.62L247.50 37.59L248.18 37.56L248.85 37.54L249.53 37.51L250.20 37.48L250.88 37.46L251.55 37.43L252.23 37.40L252.90 37.38L253.58 37.35L254.25 37.33L254.93 37.30L255.60 37.28L256.27 37.26L256.95 37.23L257.62 37.21L258.30 37.19L258.98 37.16L259.65 37.14L260.33 37.12L261.00 37.09L261.68 37.07L262.35 37.05L263.03 37.03L263.70 37.01L264.38 36.99L265.05 36.96L265.73 36.94L266.40 36.92L267.07 36.90L267.75 36.88L268.43 36.86L269.10 36.84L269.78 36.82L270.45 36.80L271.12 36.78L271.80 36.77L272.48 36.75L273.15 36.73L273.82 36.71L274.50 36.69L275.18 36.67L275.85 36.65L276.53 36.64L277.20 36.62L277.88 36.60L278.55 36.58L279.23 36.57L279.90 36.55L280.57 36.53L281.25 36.51L281.93 36.50L282.60 36.48L283.27 36.46L283.95 36.45L284.62 36.43L285.30 36.42L285.98 36.40L286.65 36.38L287.32 36.37L288.00 36.35L288.68 36.34L289.35 36.32L290.03 36.31L290.70 36.29L291.38 36.28L292.05 36.26L292.73 36.25L293.40 36.23L294.07 36.22L294.75 36.20L295.43 36.19L296.10 36.17L296.78 36.16L297.45 36.15L298.12 36.13L298.80 36.12L299.48 36.11L300.15 36.09L300.82 36.08L301.50 36.07L302.18 36.05L302.85 36.04L303.53 36.03L304.20 36.01L304.88 36.00L305.55 35.99L306.23 35.97L306.90 35.96L307.58 35.95L308.25 35.94L308.93 35.92L309.60 35.91L310.28 35.90L310.95 35.89L311.62 35.88L312.30 35.86L312.98 35.85L313.65 35.84L314.33 35.83L315.00 35.82\" class=\"accent\"/><path d=\"M112.50 136.00L112.50 96.00\" class=\"dash\"/><path d=\"M180.00 136.00L180.00 65.20\" class=\"dash\"/><circle cx=\"112.50\" cy=\"96.00\" r=\"4\" class=\"fill-warn\"/><circle cx=\"180.00\" cy=\"65.20\" r=\"4\" class=\"fill-warn\"/><text x=\"91\" y=\"84\" text-anchor=\"middle\">half = pKa</text><text x=\"236\" y=\"60\" text-anchor=\"middle\">equivalence</text>"
  ],
  [
   "Titration region before a weak-base equivalence",
   "Weak base–strong acid complete titration curve",
   "pc_pc_titrwb",
   "Ideal mirror titration of 20 mL 0.10 M monobasic base (Kb=10⁻⁵) by 0.10 M HCl at 25°C. Acidic equivalence, then excess H+.",
   "Why is equivalence below neutral pH?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">HCl volume (mL)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">pH</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M112.50 136.00L112.50 140.00\"/><text x=\"112.5\" y=\"146\" text-anchor=\"middle\">10</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">20</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">40</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 96.00L45.00 96.00\"/><text x=\"36\" y=\"100.0\" text-anchor=\"end\">5</text><path d=\"M45.00 96.00L315.00 96.00\" class=\"gridline\"/><path d=\"M40.00 56.00L45.00 56.00\"/><text x=\"36\" y=\"60.0\" text-anchor=\"end\">10</text><path d=\"M45.00 56.00L315.00 56.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">14</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 48.02L45.67 48.89L46.35 49.72L47.02 50.47L47.70 51.14L48.38 51.74L49.05 52.27L49.73 52.74L50.40 53.17L51.08 53.55L51.75 53.91L52.42 54.23L53.10 54.54L53.77 54.82L54.45 55.09L55.12 55.34L55.80 55.57L56.48 55.80L57.15 56.01L57.83 56.21L58.50 56.40L59.17 56.59L59.85 56.77L60.53 56.94L61.20 57.10L61.88 57.26L62.55 57.42L63.23 57.57L63.90 57.71L64.58 57.85L65.25 57.99L65.92 58.12L66.60 58.25L67.28 58.38L67.95 58.50L68.62 58.63L69.30 58.74L69.97 58.86L70.65 58.97L71.33 59.08L72.00 59.19L72.67 59.30L73.35 59.41L74.03 59.51L74.70 59.61L75.38 59.71L76.05 59.81L76.72 59.91L77.40 60.00L78.08 60.10L78.75 60.19L79.42 60.28L80.10 60.37L80.78 60.46L81.45 60.55L82.12 60.64L82.80 60.72L83.47 60.81L84.15 60.89L84.83 60.98L85.50 61.06L86.18 61.14L86.85 61.22L87.53 61.31L88.20 61.39L88.88 61.46L89.55 61.54L90.22 61.62L90.90 61.70L91.58 61.78L92.25 61.85L92.93 61.93L93.60 62.00L94.28 62.08L94.95 62.15L95.62 62.23L96.30 62.30L96.97 62.38L97.65 62.45L98.33 62.52L99.00 62.59L99.67 62.67L100.35 62.74L101.03 62.81L101.70 62.88L102.38 62.95L103.05 63.02L103.73 63.09L104.40 63.16L105.08 63.24L105.75 63.31L106.42 63.38L107.10 63.45L107.78 63.52L108.45 63.58L109.12 63.65L109.80 63.72L110.48 63.79L111.15 63.86L111.83 63.93L112.50 64.00L113.18 64.07L113.85 64.14L114.53 64.21L115.20 64.28L115.88 64.35L116.55 64.42L117.23 64.49L117.90 64.56L118.58 64.63L119.25 64.70L119.93 64.77L120.60 64.84L121.28 64.91L121.95 64.98L122.62 65.05L123.30 65.12L123.98 65.19L124.65 65.27L125.33 65.34L126.00 65.41L126.68 65.48L127.35 65.56L128.03 65.63L128.70 65.70L129.38 65.78L130.05 65.85L130.72 65.93L131.40 66.00L132.07 66.08L132.75 66.15L133.43 66.23L134.10 66.31L134.78 66.38L135.45 66.46L136.12 66.54L136.80 66.62L137.48 66.70L138.15 66.78L138.82 66.86L139.50 66.95L140.18 67.03L140.85 67.11L141.53 67.20L142.20 67.28L142.88 67.37L143.55 67.46L144.23 67.55L144.90 67.64L145.57 67.73L146.25 67.82L146.93 67.91L147.60 68.01L148.28 68.10L148.95 68.20L149.62 68.30L150.30 68.40L150.98 68.50L151.65 68.60L152.32 68.71L153.00 68.82L153.68 68.93L154.35 69.04L155.03 69.15L155.70 69.27L156.38 69.39L157.05 69.51L157.72 69.63L158.40 69.76L159.08 69.89L159.75 70.03L160.43 70.17L161.10 70.31L161.78 70.45L162.45 70.61L163.12 70.76L163.80 70.92L164.47 71.09L165.15 71.26L165.83 71.45L166.50 71.63L167.18 71.83L167.85 72.04L168.53 72.26L169.20 72.49L169.88 72.73L170.55 72.99L171.22 73.26L171.90 73.56L172.57 73.88L173.25 74.23L173.93 74.62L174.60 75.04L175.28 75.52L175.95 76.08L176.62 76.73L177.30 77.52L177.98 78.54L178.65 79.97L179.33 82.39L179.66 84.80L179.87 87.93L179.93 90.16L179.97 92.03L179.99 93.59L179.99 94.18L180.00 94.80L180.01 95.41L180.01 96.00L180.03 97.56L180.07 99.43L180.13 101.66L180.34 104.78L180.68 107.18L181.35 109.58L182.03 110.97L182.70 111.97L183.38 112.73L184.05 113.36L184.73 113.88L185.40 114.34L186.08 114.74L186.75 115.10L187.43 115.42L188.10 115.71L188.78 115.98L189.45 116.23L190.12 116.46L190.80 116.68L191.48 116.88L192.15 117.07L192.83 117.25L193.50 117.42L194.18 117.58L194.85 117.74L195.53 117.88L196.20 118.02L196.88 118.16L197.55 118.28L198.23 118.41L198.90 118.53L199.57 118.64L200.25 118.75L200.93 118.86L201.60 118.96L202.28 119.06L202.95 119.15L203.62 119.24L204.30 119.33L204.97 119.42L205.65 119.51L206.33 119.59L207.00 119.67L207.68 119.75L208.35 119.82L209.03 119.90L209.70 119.97L210.38 120.04L211.05 120.11L211.73 120.17L212.40 120.24L213.08 120.30L213.75 120.37L214.43 120.43L215.10 120.49L215.78 120.55L216.45 120.60L217.12 120.66L217.80 120.71L218.48 120.77L219.15 120.82L219.83 120.87L220.50 120.92L221.18 120.97L221.85 121.02L222.53 121.07L223.20 121.12L223.88 121.16L224.55 121.21L225.23 121.25L225.90 121.30L226.58 121.34L227.25 121.38L227.93 121.43L228.60 121.47L229.28 121.51L229.95 121.55L230.62 121.59L231.30 121.63L231.98 121.66L232.65 121.70L233.32 121.74L234.00 121.77L234.68 121.81L235.35 121.85L236.03 121.88L236.70 121.92L237.38 121.95L238.05 121.98L238.72 122.02L239.40 122.05L240.08 122.08L240.75 122.11L241.43 122.14L242.10 122.17L242.78 122.21L243.45 122.24L244.12 122.26L244.80 122.29L245.48 122.32L246.15 122.35L246.83 122.38L247.50 122.41L248.18 122.44L248.85 122.46L249.53 122.49L250.20 122.52L250.88 122.54L251.55 122.57L252.23 122.60L252.90 122.62L253.58 122.65L254.25 122.67L254.93 122.70L255.60 122.72L256.27 122.74L256.95 122.77L257.62 122.79L258.30 122.81L258.98 122.84L259.65 122.86L260.33 122.88L261.00 122.91L261.68 122.93L262.35 122.95L263.03 122.97L263.70 122.99L264.38 123.01L265.05 123.04L265.73 123.06L266.40 123.08L267.07 123.10L267.75 123.12L268.43 123.14L269.10 123.16L269.78 123.18L270.45 123.20L271.12 123.22L271.80 123.23L272.48 123.25L273.15 123.27L273.82 123.29L274.50 123.31L275.18 123.33L275.85 123.35L276.53 123.36L277.20 123.38L277.88 123.40L278.55 123.42L279.23 123.43L279.90 123.45L280.57 123.47L281.25 123.49L281.93 123.50L282.60 123.52L283.27 123.54L283.95 123.55L284.62 123.57L285.30 123.58L285.98 123.60L286.65 123.62L287.32 123.63L288.00 123.65L288.68 123.66L289.35 123.68L290.03 123.69L290.70 123.71L291.38 123.72L292.05 123.74L292.73 123.75L293.40 123.77L294.07 123.78L294.75 123.80L295.43 123.81L296.10 123.83L296.78 123.84L297.45 123.85L298.12 123.87L298.80 123.88L299.48 123.89L300.15 123.91L300.82 123.92L301.50 123.93L302.18 123.95L302.85 123.96L303.53 123.97L304.20 123.99L304.88 124.00L305.55 124.01L306.23 124.03L306.90 124.04L307.58 124.05L308.25 124.06L308.93 124.08L309.60 124.09L310.28 124.10L310.95 124.11L311.62 124.12L312.30 124.14L312.98 124.15L313.65 124.16L314.33 124.17L315.00 124.18\" class=\"accent\"/><path d=\"M112.50 136.00L112.50 64.00\" class=\"dash\"/><path d=\"M180.00 136.00L180.00 94.80\" class=\"dash\"/><circle cx=\"112.50\" cy=\"64.00\" r=\"4\" class=\"fill-warn\"/><circle cx=\"180.00\" cy=\"94.80\" r=\"4\" class=\"fill-warn\"/><text x=\"105\" y=\"49\" text-anchor=\"middle\">half: pOH=pKb</text><text x=\"240\" y=\"106\" text-anchor=\"middle\">equivalence</text>"
  ],
  [
   "Indicator transition interval",
   "Choose colour change inside steep titration rise",
   "pc_pc_indrange",
   "The highlighted 8.2–10 range falls in the steep equivalence region of this weak acid–strong base example; 3.1–4.4 would change too early.",
   "Which indicator range yields a sharper endpoint in this titration?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">added strong base (mL)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">pH</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">20</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">40</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">7</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">14</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><rect x=\"46\" y=\"56.0\" width=\"268\" height=\"14.400000000000006\" rx=\"3\" class=\"warn-fill\"/><rect x=\"46\" y=\"100.8\" width=\"268\" height=\"10.400000000000006\" rx=\"3\" class=\"muted-fill\"/><path d=\"M45.00 111.98L45.67 111.11L46.35 110.28L47.02 109.53L47.70 108.86L48.38 108.26L49.05 107.73L49.73 107.26L50.40 106.83L51.08 106.45L51.75 106.09L52.42 105.77L53.10 105.46L53.77 105.18L54.45 104.91L55.12 104.66L55.80 104.43L56.48 104.20L57.15 103.99L57.83 103.79L58.50 103.60L59.17 103.41L59.85 103.23L60.53 103.06L61.20 102.90L61.88 102.74L62.55 102.58L63.23 102.43L63.90 102.29L64.58 102.15L65.25 102.01L65.92 101.88L66.60 101.75L67.28 101.62L67.95 101.50L68.62 101.37L69.30 101.26L69.97 101.14L70.65 101.03L71.33 100.92L72.00 100.81L72.67 100.70L73.35 100.59L74.03 100.49L74.70 100.39L75.38 100.29L76.05 100.19L76.72 100.09L77.40 100.00L78.08 99.90L78.75 99.81L79.42 99.72L80.10 99.63L80.78 99.54L81.45 99.45L82.12 99.36L82.80 99.28L83.47 99.19L84.15 99.11L84.83 99.02L85.50 98.94L86.18 98.86L86.85 98.78L87.53 98.69L88.20 98.61L88.88 98.54L89.55 98.46L90.22 98.38L90.90 98.30L91.58 98.22L92.25 98.15L92.93 98.07L93.60 98.00L94.28 97.92L94.95 97.85L95.62 97.77L96.30 97.70L96.97 97.62L97.65 97.55L98.33 97.48L99.00 97.41L99.67 97.33L100.35 97.26L101.03 97.19L101.70 97.12L102.38 97.05L103.05 96.98L103.73 96.91L104.40 96.84L105.08 96.76L105.75 96.69L106.42 96.62L107.10 96.55L107.78 96.48L108.45 96.42L109.12 96.35L109.80 96.28L110.48 96.21L111.15 96.14L111.83 96.07L112.50 96.00L113.18 95.93L113.85 95.86L114.53 95.79L115.20 95.72L115.88 95.65L116.55 95.58L117.23 95.51L117.90 95.44L118.58 95.37L119.25 95.30L119.93 95.23L120.60 95.16L121.28 95.09L121.95 95.02L122.62 94.95L123.30 94.88L123.98 94.81L124.65 94.73L125.33 94.66L126.00 94.59L126.68 94.52L127.35 94.44L128.03 94.37L128.70 94.30L129.38 94.22L130.05 94.15L130.72 94.07L131.40 94.00L132.07 93.92L132.75 93.85L133.43 93.77L134.10 93.69L134.78 93.62L135.45 93.54L136.12 93.46L136.80 93.38L137.48 93.30L138.15 93.22L138.82 93.14L139.50 93.05L140.18 92.97L140.85 92.89L141.53 92.80L142.20 92.72L142.88 92.63L143.55 92.54L144.23 92.45L144.90 92.36L145.57 92.27L146.25 92.18L146.93 92.09L147.60 91.99L148.28 91.90L148.95 91.80L149.62 91.70L150.30 91.60L150.98 91.50L151.65 91.40L152.32 91.29L153.00 91.18L153.68 91.07L154.35 90.96L155.03 90.85L155.70 90.73L156.38 90.61L157.05 90.49L157.72 90.37L158.40 90.24L159.08 90.11L159.75 89.97L160.43 89.83L161.10 89.69L161.78 89.55L162.45 89.39L163.12 89.24L163.80 89.08L164.47 88.91L165.15 88.74L165.83 88.55L166.50 88.37L167.18 88.17L167.85 87.96L168.53 87.74L169.20 87.51L169.88 87.27L170.55 87.01L171.22 86.74L171.90 86.44L172.57 86.12L173.25 85.77L173.93 85.38L174.60 84.96L175.28 84.48L175.95 83.92L176.62 83.27L177.30 82.48L177.98 81.46L178.65 80.03L179.33 77.61L179.66 75.20L179.87 72.07L179.93 69.84L179.97 67.97L179.99 66.41L179.99 65.82L180.00 65.20L180.01 64.59L180.01 64.00L180.03 62.44L180.07 60.57L180.13 58.34L180.34 55.22L180.68 52.82L181.35 50.42L182.03 49.03L182.70 48.03L183.38 47.27L184.05 46.64L184.73 46.12L185.40 45.66L186.08 45.26L186.75 44.90L187.43 44.58L188.10 44.29L188.78 44.02L189.45 43.77L190.12 43.54L190.80 43.32L191.48 43.12L192.15 42.93L192.83 42.75L193.50 42.58L194.18 42.42L194.85 42.26L195.53 42.12L196.20 41.98L196.88 41.84L197.55 41.72L198.23 41.59L198.90 41.47L199.57 41.36L200.25 41.25L200.93 41.14L201.60 41.04L202.28 40.94L202.95 40.85L203.62 40.76L204.30 40.67L204.97 40.58L205.65 40.49L206.33 40.41L207.00 40.33L207.68 40.25L208.35 40.18L209.03 40.10L209.70 40.03L210.38 39.96L211.05 39.89L211.73 39.83L212.40 39.76L213.08 39.70L213.75 39.63L214.43 39.57L215.10 39.51L215.78 39.45L216.45 39.40L217.12 39.34L217.80 39.29L218.48 39.23L219.15 39.18L219.83 39.13L220.50 39.08L221.18 39.03L221.85 38.98L222.53 38.93L223.20 38.88L223.88 38.84L224.55 38.79L225.23 38.75L225.90 38.70L226.58 38.66L227.25 38.62L227.93 38.57L228.60 38.53L229.28 38.49L229.95 38.45L230.62 38.41L231.30 38.37L231.98 38.34L232.65 38.30L233.32 38.26L234.00 38.23L234.68 38.19L235.35 38.15L236.03 38.12L236.70 38.08L237.38 38.05L238.05 38.02L238.72 37.98L239.40 37.95L240.08 37.92L240.75 37.89L241.43 37.86L242.10 37.83L242.78 37.79L243.45 37.76L244.12 37.74L244.80 37.71L245.48 37.68L246.15 37.65L246.83 37.62L247.50 37.59L248.18 37.56L248.85 37.54L249.53 37.51L250.20 37.48L250.88 37.46L251.55 37.43L252.23 37.40L252.90 37.38L253.58 37.35L254.25 37.33L254.93 37.30L255.60 37.28L256.27 37.26L256.95 37.23L257.62 37.21L258.30 37.19L258.98 37.16L259.65 37.14L260.33 37.12L261.00 37.09L261.68 37.07L262.35 37.05L263.03 37.03L263.70 37.01L264.38 36.99L265.05 36.96L265.73 36.94L266.40 36.92L267.07 36.90L267.75 36.88L268.43 36.86L269.10 36.84L269.78 36.82L270.45 36.80L271.12 36.78L271.80 36.77L272.48 36.75L273.15 36.73L273.82 36.71L274.50 36.69L275.18 36.67L275.85 36.65L276.53 36.64L277.20 36.62L277.88 36.60L278.55 36.58L279.23 36.57L279.90 36.55L280.57 36.53L281.25 36.51L281.93 36.50L282.60 36.48L283.27 36.46L283.95 36.45L284.62 36.43L285.30 36.42L285.98 36.40L286.65 36.38L287.32 36.37L288.00 36.35L288.68 36.34L289.35 36.32L290.03 36.31L290.70 36.29L291.38 36.28L292.05 36.26L292.73 36.25L293.40 36.23L294.07 36.22L294.75 36.20L295.43 36.19L296.10 36.17L296.78 36.16L297.45 36.15L298.12 36.13L298.80 36.12L299.48 36.11L300.15 36.09L300.82 36.08L301.50 36.07L302.18 36.05L302.85 36.04L303.53 36.03L304.20 36.01L304.88 36.00L305.55 35.99L306.23 35.97L306.90 35.96L307.58 35.95L308.25 35.94L308.93 35.92L309.60 35.91L310.28 35.90L310.95 35.89L311.62 35.88L312.30 35.86L312.98 35.85L313.65 35.84L314.33 35.83L315.00 35.82\" class=\"accent\"/><text x=\"310\" y=\"67.2\" text-anchor=\"end\">8.2–10.0</text><text x=\"310\" y=\"110.0\" text-anchor=\"end\">3.1–4.4</text>"
  ],
  [
   "Diprotic titration checkpoints",
   "Two successive diprotic equivalences",
   "pc_pc_titrdip",
   "Ideal charge balance with pKa1=4 and pKa2=8, 20 mL of 0.10 M H2A and 0.10 M strong base. At 10 and 30 mL the two buffer midpoints; at 20 and 40 mL equivalences.",
   "What pH approximation applies at the first equivalence?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">strong base volume (mL)</text><text x=\"45\" y=\"15\" text-anchor=\"start\">pH</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M99.00 136.00L99.00 140.00\"/><text x=\"99.0\" y=\"146\" text-anchor=\"middle\">10</text><path d=\"M153.00 136.00L153.00 140.00\"/><text x=\"153.0\" y=\"146\" text-anchor=\"middle\">20</text><path d=\"M207.00 136.00L207.00 140.00\"/><text x=\"207.0\" y=\"146\" text-anchor=\"middle\">30</text><path d=\"M261.00 136.00L261.00 140.00\"/><text x=\"261.0\" y=\"146\" text-anchor=\"middle\">40</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">50</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 104.00L45.00 104.00\"/><text x=\"36\" y=\"108.0\" text-anchor=\"end\">4</text><path d=\"M45.00 104.00L315.00 104.00\" class=\"gridline\"/><path d=\"M40.00 72.00L45.00 72.00\"/><text x=\"36\" y=\"76.0\" text-anchor=\"end\">8</text><path d=\"M45.00 72.00L315.00 72.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">14</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 115.95L45.54 115.65L46.08 115.36L46.62 115.08L47.16 114.80L47.70 114.52L48.24 114.25L48.78 113.99L49.32 113.74L49.86 113.49L50.40 113.26L50.94 113.03L51.48 112.81L52.02 112.60L52.56 112.39L53.10 112.20L53.64 112.00L54.18 111.82L54.72 111.64L55.26 111.47L55.80 111.30L56.34 111.14L56.88 110.98L57.42 110.83L57.96 110.68L58.50 110.53L59.04 110.39L59.58 110.25L60.12 110.12L60.66 109.99L61.20 109.86L61.74 109.74L62.28 109.61L62.82 109.49L63.36 109.38L63.90 109.26L64.44 109.15L64.98 109.04L65.52 108.93L66.06 108.82L66.60 108.72L67.14 108.61L67.68 108.51L68.22 108.41L68.76 108.31L69.30 108.22L69.84 108.12L70.38 108.03L70.92 107.93L71.46 107.84L72.00 107.75L72.54 107.66L73.08 107.57L73.62 107.48L74.16 107.40L74.70 107.31L75.24 107.23L75.78 107.14L76.32 107.06L76.86 106.98L77.40 106.89L77.94 106.81L78.48 106.73L79.02 106.65L79.56 106.58L80.10 106.50L80.64 106.42L81.18 106.34L81.72 106.27L82.26 106.19L82.80 106.11L83.34 106.04L83.88 105.96L84.42 105.89L84.96 105.82L85.50 105.74L86.04 105.67L86.58 105.60L87.12 105.52L87.66 105.45L88.20 105.38L88.74 105.31L89.28 105.24L89.82 105.17L90.36 105.09L90.90 105.02L91.44 104.95L91.98 104.88L92.52 104.81L93.06 104.74L93.60 104.67L94.14 104.60L94.68 104.53L95.22 104.46L95.76 104.40L96.30 104.33L96.84 104.26L97.38 104.19L97.92 104.12L98.46 104.05L99.00 103.98L99.54 103.91L100.08 103.84L100.62 103.77L101.16 103.70L101.70 103.63L102.24 103.56L102.78 103.50L103.32 103.43L103.86 103.36L104.40 103.29L104.94 103.22L105.48 103.15L106.02 103.08L106.56 103.01L107.10 102.93L107.64 102.86L108.18 102.79L108.72 102.72L109.26 102.65L109.80 102.58L110.34 102.51L110.88 102.43L111.42 102.36L111.96 102.29L112.50 102.21L113.04 102.14L113.58 102.06L114.12 101.99L114.66 101.91L115.20 101.84L115.74 101.76L116.28 101.68L116.82 101.61L117.36 101.53L117.90 101.45L118.44 101.37L118.98 101.29L119.52 101.21L120.06 101.13L120.60 101.05L121.14 100.96L121.68 100.88L122.22 100.80L122.76 100.71L123.30 100.62L123.84 100.54L124.38 100.45L124.92 100.36L125.46 100.27L126.00 100.18L126.54 100.08L127.08 99.99L127.62 99.89L128.16 99.80L128.70 99.70L129.24 99.60L129.78 99.50L130.32 99.39L130.86 99.29L131.40 99.18L131.94 99.07L132.48 98.96L133.02 98.85L133.56 98.73L134.10 98.61L134.64 98.49L135.18 98.37L135.72 98.24L136.26 98.11L136.80 97.98L137.34 97.84L137.88 97.70L138.42 97.56L138.96 97.41L139.50 97.25L140.04 97.09L140.58 96.93L141.12 96.76L141.66 96.58L142.20 96.39L142.74 96.20L143.28 96.00L143.82 95.78L144.36 95.56L144.90 95.32L145.44 95.07L145.98 94.81L146.52 94.53L147.06 94.22L147.60 93.89L148.14 93.54L148.68 93.15L149.22 92.72L149.76 92.25L150.30 91.72L150.84 91.13L151.38 90.45L151.92 89.70L152.46 88.87L153.00 88.00L153.54 87.12L154.08 86.29L154.62 85.54L155.16 84.87L155.70 84.27L156.24 83.74L156.78 83.27L157.32 82.84L157.86 82.45L158.40 82.10L158.94 81.77L159.48 81.47L160.02 81.18L160.56 80.92L161.10 80.67L161.64 80.43L162.18 80.21L162.72 80.00L163.26 79.79L163.80 79.60L164.34 79.41L164.88 79.24L165.42 79.06L165.96 78.90L166.50 78.74L167.04 78.58L167.58 78.43L168.12 78.29L168.66 78.15L169.20 78.01L169.74 77.88L170.28 77.75L170.82 77.62L171.36 77.50L171.90 77.38L172.44 77.26L172.98 77.14L173.52 77.03L174.06 76.92L174.60 76.81L175.14 76.70L175.68 76.60L176.22 76.49L176.76 76.39L177.30 76.29L177.84 76.19L178.38 76.09L178.92 76.00L179.46 75.90L180.00 75.81L180.54 75.72L181.08 75.63L181.62 75.54L182.16 75.45L182.70 75.36L183.24 75.28L183.78 75.19L184.32 75.11L184.86 75.02L185.40 74.94L185.94 74.86L186.48 74.78L187.02 74.70L187.56 74.62L188.10 74.54L188.64 74.46L189.18 74.38L189.72 74.30L190.26 74.22L190.80 74.15L191.34 74.07L191.88 74.00L192.42 73.92L192.96 73.85L193.50 73.77L194.04 73.70L194.58 73.63L195.12 73.55L195.66 73.48L196.20 73.41L196.74 73.33L197.28 73.26L197.82 73.19L198.36 73.12L198.90 73.05L199.44 72.98L199.98 72.91L200.52 72.84L201.06 72.77L201.60 72.70L202.14 72.63L202.68 72.56L203.22 72.49L203.76 72.42L204.30 72.35L204.84 72.28L205.38 72.21L205.92 72.14L206.46 72.07L207.00 72.00L207.54 71.93L208.08 71.86L208.62 71.79L209.16 71.72L209.70 71.65L210.24 71.58L210.78 71.51L211.32 71.44L211.86 71.37L212.40 71.30L212.94 71.23L213.48 71.16L214.02 71.09L214.56 71.02L215.10 70.95L215.64 70.88L216.18 70.81L216.72 70.74L217.26 70.66L217.80 70.59L218.34 70.52L218.88 70.45L219.42 70.37L219.96 70.30L220.50 70.23L221.04 70.15L221.58 70.08L222.12 70.00L222.66 69.93L223.20 69.85L223.74 69.77L224.28 69.70L224.82 69.62L225.36 69.54L225.90 69.46L226.44 69.38L226.98 69.30L227.52 69.22L228.06 69.14L228.60 69.06L229.14 68.97L229.68 68.89L230.22 68.81L230.76 68.72L231.30 68.63L231.84 68.55L232.38 68.46L232.92 68.37L233.46 68.28L234.00 68.18L234.54 68.09L235.08 68.00L235.62 67.90L236.16 67.80L236.70 67.70L237.24 67.60L237.78 67.50L238.32 67.40L238.86 67.29L239.40 67.19L239.94 67.08L240.48 66.96L241.02 66.85L241.56 66.73L242.10 66.62L242.64 66.49L243.18 66.37L243.72 66.24L244.26 66.11L244.80 65.98L245.34 65.84L245.88 65.70L246.42 65.55L246.96 65.40L247.50 65.25L248.04 65.08L248.58 64.92L249.12 64.74L249.66 64.56L250.20 64.38L250.74 64.18L251.28 63.97L251.82 63.76L252.36 63.53L252.90 63.29L253.44 63.03L253.98 62.76L254.52 62.47L255.06 62.15L255.60 61.81L256.14 61.44L256.68 61.02L257.22 60.56L257.76 60.03L258.30 59.43L258.84 58.71L259.38 57.85L259.92 56.79L260.46 55.46L260.73 54.71L260.89 54.24L260.95 54.08L260.97 54.00L260.99 53.95L260.99 53.93L261.00 53.92L261.01 53.90L261.01 53.89L261.03 53.84L261.05 53.76L261.11 53.60L261.27 53.13L261.54 52.38L262.08 51.08L262.62 50.03L263.16 49.20L263.70 48.51L264.24 47.92L264.78 47.42L265.32 46.98L265.86 46.59L266.40 46.24L266.94 45.92L267.48 45.63L268.02 45.36L268.56 45.11L269.10 44.88L269.64 44.67L270.18 44.46L270.72 44.27L271.26 44.09L271.80 43.92L272.34 43.76L272.88 43.60L273.42 43.45L273.96 43.31L274.50 43.18L275.04 43.05L275.58 42.92L276.12 42.80L276.66 42.68L277.20 42.57L277.74 42.46L278.28 42.36L278.82 42.26L279.36 42.16L279.90 42.07L280.44 41.97L280.98 41.88L281.52 41.80L282.06 41.71L282.60 41.63L283.14 41.55L283.68 41.47L284.22 41.40L284.76 41.32L285.30 41.25L285.84 41.18L286.38 41.11L286.92 41.04L287.46 40.97L288.00 40.91L288.54 40.85L289.08 40.78L289.62 40.72L290.16 40.66L290.70 40.61L291.24 40.55L291.78 40.49L292.32 40.44L292.86 40.38L293.40 40.33L293.94 40.28L294.48 40.23L295.02 40.18L295.56 40.13L296.10 40.08L296.64 40.03L297.18 39.98L297.72 39.94L298.26 39.89L298.80 39.85L299.34 39.80L299.88 39.76L300.42 39.72L300.96 39.67L301.50 39.63L302.04 39.59L302.58 39.55L303.12 39.51L303.66 39.47L304.20 39.43L304.74 39.40L305.28 39.36L305.82 39.32L306.36 39.29L306.90 39.25L307.44 39.21L307.98 39.18L308.52 39.14L309.06 39.11L309.60 39.08L310.14 39.04L310.68 39.01L311.22 38.98L311.76 38.95L312.30 38.91L312.84 38.88L313.38 38.85L313.92 38.82L314.46 38.79L315.00 38.76\" class=\"accent\"/><circle cx=\"99.00\" cy=\"103.98\" r=\"3\" class=\"fill-warn\"/><circle cx=\"153.00\" cy=\"88.00\" r=\"3\" class=\"fill-warn\"/><circle cx=\"207.00\" cy=\"72.00\" r=\"3\" class=\"fill-warn\"/><circle cx=\"261.00\" cy=\"53.92\" r=\"3\" class=\"fill-warn\"/><text x=\"89\" y=\"93.98032171940942\" text-anchor=\"middle\">pKa₁</text><text x=\"199\" y=\"61.99930205619907\" text-anchor=\"middle\">pKa₂</text><text x=\"162\" y=\"100.99649520487236\" text-anchor=\"middle\">eq 1</text><text x=\"269\" y=\"66.9179974887092\" text-anchor=\"middle\">eq 2</text>"
  ],
  [
   "Exact common-ion solubility for MX",
   "Common-ion effect: exact vs high-C approximation",
   "pc_pc_commonion",
   "Ideal 1:1 salt Ksp=10⁻¹⁰. As common ion tends to zero, s→10⁻⁵ M. At large C, log s approaches −10−log C (dashed).",
   "Why does Ksp/C fail at very low common-ion concentration?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">log₁₀ common ion C</text><text x=\"45\" y=\"15\" text-anchor=\"start\">log₁₀ solubility s</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">−7</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">−5</text><path d=\"M225.00 136.00L225.00 140.00\"/><text x=\"225.0\" y=\"146\" text-anchor=\"middle\">−3</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">−1</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">−11</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 80.00L45.00 80.00\"/><text x=\"36\" y=\"84.0\" text-anchor=\"end\">−7</text><path d=\"M45.00 80.00L315.00 80.00\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">−3</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 52.03L48.38 52.04L51.75 52.04L55.12 52.05L58.50 52.06L61.88 52.07L65.25 52.09L68.63 52.10L72.00 52.12L75.38 52.14L78.75 52.17L82.12 52.20L85.50 52.24L88.87 52.29L92.25 52.34L95.62 52.41L99.00 52.48L102.38 52.57L105.75 52.68L109.12 52.81L112.50 52.96L115.88 53.14L119.25 53.35L122.62 53.60L126.00 53.89L129.38 54.23L132.75 54.63L136.12 55.09L139.50 55.61L142.88 56.21L146.25 56.87L149.62 57.60L153.00 58.39L156.38 59.24L159.75 60.13L163.12 61.07L166.50 62.03L169.88 63.01L173.25 64.02L176.62 65.03L180.00 66.06L183.38 67.09L186.75 68.13L190.12 69.17L193.50 70.22L196.88 71.26L200.25 72.31L203.62 73.36L207.00 74.40L210.37 75.45L213.75 76.50L217.13 77.55L220.50 78.60L223.88 79.65L227.25 80.70L230.62 81.75L234.00 82.80L237.38 83.85L240.75 84.90L244.12 85.95L247.50 87.00L250.88 88.05L254.25 89.10L257.62 90.15L261.00 91.20L264.38 92.25L267.75 93.30L271.12 94.35L274.50 95.40L277.88 96.45L281.25 97.50L284.62 98.55L288.00 99.60L291.38 100.65L294.75 101.70L298.12 102.75L301.50 103.80L304.88 104.85L308.25 105.90L311.62 106.95L315.00 108.00\" class=\"accent\"/><path d=\"M180.00 66.00L181.69 66.52L183.38 67.05L185.06 67.58L186.75 68.10L188.44 68.62L190.12 69.15L191.81 69.67L193.50 70.20L195.19 70.73L196.88 71.25L198.56 71.77L200.25 72.30L201.94 72.82L203.62 73.35L205.31 73.88L207.00 74.40L208.69 74.93L210.37 75.45L212.06 75.98L213.75 76.50L215.44 77.02L217.13 77.55L218.81 78.07L220.50 78.60L222.19 79.12L223.88 79.65L225.56 80.18L227.25 80.70L228.94 81.23L230.62 81.75L232.31 82.27L234.00 82.80L235.69 83.32L237.38 83.85L239.06 84.38L240.75 84.90L242.44 85.43L244.12 85.95L245.81 86.48L247.50 87.00L249.19 87.52L250.88 88.05L252.56 88.57L254.25 89.10L255.94 89.62L257.62 90.15L259.31 90.68L261.00 91.20L262.69 91.73L264.38 92.25L266.06 92.77L267.75 93.30L269.44 93.82L271.12 94.35L272.81 94.88L274.50 95.40L276.19 95.92L277.88 96.45L279.56 96.98L281.25 97.50L282.94 98.02L284.62 98.55L286.31 99.08L288.00 99.60L289.69 100.12L291.38 100.65L293.06 101.17L294.75 101.70L296.44 102.23L298.12 102.75L299.81 103.27L301.50 103.80L303.19 104.33L304.88 104.85L306.56 105.38L308.25 105.90L309.94 106.42L311.62 106.95L313.31 107.48L315.00 108.00\" class=\"dash\"/><text x=\"110\" y=\"46\" text-anchor=\"middle\">pure-water limit</text><text x=\"248\" y=\"111\" text-anchor=\"middle\">s ≈ Ksp/C</text>"
  ],
  [
   "When do metal hydroxides precipitate?",
   "Hydroxide saturation line and pH threshold",
   "pc_pc_metaloh",
   "Ksp=10⁻¹⁶ for M(OH)2 at 25°C; boundary log[M²+]=12−2pH. For initial free ion 0.01 M (dashed), onset pH=7. More alkaline conditions lie above saturation for that fixed free concentration.",
   "How does a higher free metal-ion concentration shift the precipitation pH?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">pH</text><text x=\"45\" y=\"15\" text-anchor=\"start\">log₁₀ free [M²⁺] at saturation</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">5</text><path d=\"M135.00 136.00L135.00 140.00\"/><text x=\"135.0\" y=\"146\" text-anchor=\"middle\">7</text><path d=\"M225.00 136.00L225.00 140.00\"/><text x=\"225.0\" y=\"146\" text-anchor=\"middle\">9</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">11</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">−18</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 98.67L45.00 98.67\"/><text x=\"36\" y=\"102.66666666666667\" text-anchor=\"end\">−12</text><path d=\"M45.00 98.67L315.00 98.67\" class=\"gridline\"/><path d=\"M40.00 61.33L45.00 61.33\"/><text x=\"36\" y=\"65.33333333333334\" text-anchor=\"end\">−6</text><path d=\"M45.00 61.33L315.00 61.33\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">0</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M90.00 24.00L92.81 24.78L95.62 25.56L98.44 26.33L101.25 27.11L104.06 27.89L106.88 28.67L109.69 29.44L112.50 30.22L115.31 31.00L118.12 31.78L120.94 32.56L123.75 33.33L126.56 34.11L129.38 34.89L132.19 35.67L135.00 36.44L137.81 37.22L140.62 38.00L143.44 38.78L146.25 39.56L149.06 40.33L151.88 41.11L154.69 41.89L157.50 42.67L160.31 43.44L163.12 44.22L165.94 45.00L168.75 45.78L171.56 46.56L174.38 47.33L177.19 48.11L180.00 48.89L182.81 49.67L185.62 50.44L188.44 51.22L191.25 52.00L194.06 52.78L196.88 53.56L199.69 54.33L202.50 55.11L205.31 55.89L208.12 56.67L210.94 57.44L213.75 58.22L216.56 59.00L219.38 59.78L222.19 60.56L225.00 61.33L227.81 62.11L230.62 62.89L233.44 63.67L236.25 64.44L239.06 65.22L241.88 66.00L244.69 66.78L247.50 67.56L250.31 68.33L253.12 69.11L255.94 69.89L258.75 70.67L261.56 71.44L264.38 72.22L267.19 73.00L270.00 73.78L272.81 74.56L275.62 75.33L278.44 76.11L281.25 76.89L284.06 77.67L286.88 78.44L289.69 79.22L292.50 80.00L295.31 80.78L298.12 81.56L300.94 82.33L303.75 83.11L306.56 83.89L309.38 84.67L312.19 85.44L315.00 86.22\" class=\"accent\"/><path d=\"M45.00 36.44L315.00 36.44\" class=\"dash\"/><circle cx=\"135.00\" cy=\"36.44\" r=\"4\" class=\"fill-warn\"/><text x=\"269\" y=\"55\" text-anchor=\"middle\">Q &gt; Ksp</text><text x=\"110\" y=\"113\" text-anchor=\"middle\">Q &lt; Ksp</text>"
  ],
  [
   "Acid-enhanced solubility of weak-acid salts",
   "Acid-enhanced solubility at fixed pH",
   "pc_pc_acidsol",
   "For 1:1 MX with X− protonatable to HX (pKa=5), s/s₀=sqrt(1+10^(5−pH)) when pH imposed and no side reactions. Lower pH consumes free X− and increases solubility.",
   "Explain how protonation increases dissolution without changing Ksp.",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">pH</text><text x=\"45\" y=\"15\" text-anchor=\"start\">log₁₀ (s / s₀)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">2</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">5</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">8</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">0</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 101.00L45.00 101.00\"/><text x=\"36\" y=\"105.0\" text-anchor=\"end\">0.5</text><path d=\"M45.00 101.00L315.00 101.00\" class=\"gridline\"/><path d=\"M40.00 66.00L45.00 66.00\"/><text x=\"36\" y=\"70.0\" text-anchor=\"end\">1</text><path d=\"M45.00 66.00L315.00 66.00\" class=\"gridline\"/><path d=\"M40.00 31.00L45.00 31.00\"/><text x=\"36\" y=\"35.0\" text-anchor=\"end\">1.5</text><path d=\"M45.00 31.00L315.00 31.00\" class=\"gridline\"/><path d=\"M45.00 30.98L48.38 33.61L51.75 36.23L55.12 38.85L58.50 41.47L61.88 44.09L65.25 46.71L68.62 49.32L72.00 51.94L75.38 54.55L78.75 57.16L82.12 59.77L85.50 62.38L88.88 64.98L92.25 67.58L95.62 70.17L99.00 72.76L102.38 75.34L105.75 77.91L109.12 80.48L112.50 83.03L115.88 85.56L119.25 88.09L122.63 90.59L126.00 93.07L129.38 95.53L132.75 97.95L136.12 100.34L139.50 102.70L142.88 105.01L146.25 107.26L149.62 109.46L153.00 111.59L156.38 113.65L159.75 115.63L163.12 117.53L166.50 119.32L169.88 121.02L173.25 122.61L176.62 124.09L180.00 125.46L183.38 126.72L186.75 127.86L190.12 128.90L193.50 129.82L196.88 130.65L200.25 131.38L203.62 132.03L207.00 132.59L210.37 133.09L213.75 133.51L217.13 133.88L220.50 134.20L223.88 134.47L227.25 134.70L230.62 134.90L234.00 135.07L237.38 135.21L240.75 135.34L244.12 135.44L247.50 135.53L250.88 135.60L254.25 135.66L257.62 135.72L261.00 135.76L264.38 135.80L267.75 135.83L271.12 135.86L274.50 135.88L277.88 135.90L281.25 135.91L284.62 135.93L288.00 135.94L291.38 135.95L294.75 135.96L298.12 135.96L301.50 135.97L304.88 135.97L308.25 135.98L311.62 135.98L315.00 135.98\" class=\"accent\"/><text x=\"105\" y=\"35\" text-anchor=\"middle\">acid dissolves salt</text><text x=\"260\" y=\"116\" text-anchor=\"middle\">s → s₀</text>"
  ],
  [
   "Selective precipitation purity window",
   "Selective precipitation before second solid forms",
   "pc_pc_selective",
   "For AX Ksp=10⁻¹⁰, BX Ksp=10⁻⁸, initial A=B=0.01 M. A precipitates near X=10⁻⁸ M, B starts at X=10⁻⁶ M, leaving A=10⁻⁴ M. Curves neglect dilution.",
   "What fraction of A remains when B just begins precipitation?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">log₁₀ free [X⁻]</text><text x=\"45\" y=\"15\" text-anchor=\"start\">log₁₀ free cation (M)</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">−8</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">−6</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">−4</text><path d=\"M40.00 136.00L45.00 136.00\"/><text x=\"36\" y=\"140.0\" text-anchor=\"end\">−6</text><path d=\"M45.00 136.00L315.00 136.00\" class=\"gridline\"/><path d=\"M40.00 86.22L45.00 86.22\"/><text x=\"36\" y=\"90.22222222222223\" text-anchor=\"end\">−4</text><path d=\"M45.00 86.22L315.00 86.22\" class=\"gridline\"/><path d=\"M40.00 36.44L45.00 36.44\"/><text x=\"36\" y=\"40.44444444444446\" text-anchor=\"end\">−2</text><path d=\"M45.00 36.44L315.00 36.44\" class=\"gridline\"/><path d=\"M45.00 36.44L48.37 37.69L51.75 38.93L55.13 40.18L58.50 41.42L61.88 42.67L65.25 43.91L68.62 45.16L72.00 46.40L75.38 47.64L78.75 48.89L82.12 50.13L85.50 51.38L88.88 52.62L92.25 53.87L95.62 55.11L99.00 56.36L102.37 57.60L105.75 58.84L109.13 60.09L112.50 61.33L115.87 62.58L119.25 63.82L122.63 65.07L126.00 66.31L129.38 67.56L132.75 68.80L136.12 70.04L139.50 71.29L142.88 72.53L146.25 73.78L149.62 75.02L153.00 76.27L156.38 77.51L159.75 78.76L163.12 80.00L166.50 81.24L169.87 82.49L173.25 83.73L176.62 84.98L180.00 86.22L183.38 87.47L186.75 88.71L190.13 89.96L193.50 91.20L196.88 92.44L200.25 93.69L203.62 94.93L207.00 96.18L210.38 97.42L213.75 98.67L217.12 99.91L220.50 101.16L223.88 102.40L227.25 103.64L230.62 104.89L234.00 106.13L237.37 107.38L240.75 108.62L244.12 109.87L247.50 111.11L250.88 112.36L254.25 113.60L257.62 114.84L261.00 116.09L264.38 117.33L267.75 118.58L271.12 119.82L274.50 121.07L277.88 122.31L281.25 123.56L284.62 124.80L288.00 126.04L291.38 127.29L294.75 128.53L298.12 129.78L301.50 131.02L304.88 132.27L308.25 133.51L311.62 134.76L315.00 136.00\" class=\"accent\"/><path d=\"M45.00 36.44L48.37 36.44L51.75 36.44L55.13 36.44L58.50 36.44L61.88 36.44L65.25 36.44L68.62 36.44L72.00 36.44L75.38 36.44L78.75 36.44L82.12 36.44L85.50 36.44L88.88 36.44L92.25 36.44L95.62 36.44L99.00 36.44L102.37 36.44L105.75 36.44L109.13 36.44L112.50 36.44L115.87 36.44L119.25 36.44L122.63 36.44L126.00 36.44L129.38 36.44L132.75 36.44L136.12 36.44L139.50 36.44L142.88 36.44L146.25 36.44L149.62 36.44L153.00 36.44L156.38 36.44L159.75 36.44L163.12 36.44L166.50 36.44L169.87 36.44L173.25 36.44L176.62 36.44L180.00 36.44L183.38 37.69L186.75 38.93L190.13 40.18L193.50 41.42L196.88 42.67L200.25 43.91L203.62 45.16L207.00 46.40L210.38 47.64L213.75 48.89L217.12 50.13L220.50 51.38L223.88 52.62L227.25 53.87L230.62 55.11L234.00 56.36L237.37 57.60L240.75 58.84L244.12 60.09L247.50 61.33L250.88 62.58L254.25 63.82L257.62 65.07L261.00 66.31L264.38 67.56L267.75 68.80L271.12 70.04L274.50 71.29L277.88 72.53L281.25 73.78L284.62 75.02L288.00 76.27L291.38 77.51L294.75 78.76L298.12 80.00L301.50 81.24L304.88 82.49L308.25 83.73L311.62 84.98L315.00 86.22\"/><circle cx=\"180.00\" cy=\"86.22\" r=\"4\" class=\"fill-warn\"/><path d=\"M180.00 136.00L180.00 36.44\" class=\"dash\"/><text x=\"85\" y=\"29.444444444444457\" text-anchor=\"middle\">initial 0.01 M</text><text x=\"240\" y=\"53.33333333333334\" text-anchor=\"middle\">B</text><text x=\"237\" y=\"106.11111111111111\" text-anchor=\"middle\">A</text>"
  ],
  [
   "Sulfide ion control in qualitative analysis",
   "Sulfide fraction rises with pH",
   "pc_pc_sulfide",
   "Illustrative diprotic acid with pKa1=7, pKa2=14; plot uses log10 of free S²− species fraction. Actual H2S constants vary by model/conditions, but trend is robust.",
   "Why does acidic H2S distinguish sufficiently insoluble sulfides?",
   "<path d=\"M45.00 24.00L45.00 136.00\"/><path d=\"M45.00 136.00L315.00 136.00\"/><text x=\"180\" y=\"161\" text-anchor=\"middle\">pH</text><text x=\"45\" y=\"15\" text-anchor=\"start\">log₁₀ sulfide fraction</text><path d=\"M45.00 136.00L45.00 140.00\"/><text x=\"45.0\" y=\"146\" text-anchor=\"middle\">0</text><path d=\"M180.00 136.00L180.00 140.00\"/><text x=\"180.0\" y=\"146\" text-anchor=\"middle\">7</text><path d=\"M315.00 136.00L315.00 140.00\"/><text x=\"315.0\" y=\"146\" text-anchor=\"middle\">14</text><path d=\"M40.00 125.82L45.00 125.82\"/><text x=\"36\" y=\"129.8181818181818\" text-anchor=\"end\">−20</text><path d=\"M45.00 125.82L315.00 125.82\" class=\"gridline\"/><path d=\"M40.00 74.91L45.00 74.91\"/><text x=\"36\" y=\"78.9090909090909\" text-anchor=\"end\">−10</text><path d=\"M45.00 74.91L315.00 74.91\" class=\"gridline\"/><path d=\"M40.00 24.00L45.00 24.00\"/><text x=\"36\" y=\"28.0\" text-anchor=\"end\">0</text><path d=\"M45.00 24.00L315.00 24.00\" class=\"gridline\"/><path d=\"M45.00 130.91L48.38 129.13L51.75 127.35L55.12 125.56L58.50 123.78L61.88 122.00L65.25 120.22L68.62 118.44L72.00 116.65L75.38 114.87L78.75 113.09L82.12 111.31L85.50 109.53L88.88 107.75L92.25 105.96L95.62 104.18L99.00 102.40L102.38 100.62L105.75 98.84L109.12 97.06L112.50 95.27L115.88 93.49L119.25 91.71L122.63 89.93L126.00 88.15L129.38 86.37L132.75 84.59L136.12 82.81L139.50 81.04L142.88 79.26L146.25 77.49L149.62 75.73L153.00 73.98L156.38 72.24L159.75 70.52L163.12 68.82L166.50 67.17L169.88 65.56L173.25 64.02L176.62 62.55L180.00 61.17L183.38 59.88L186.75 58.67L190.12 57.54L193.50 56.47L196.88 55.46L200.25 54.48L203.62 53.53L207.00 52.60L210.37 51.68L213.75 50.77L217.13 49.86L220.50 48.96L223.88 48.07L227.25 47.17L230.62 46.28L234.00 45.39L237.38 44.49L240.75 43.60L244.12 42.71L247.50 41.82L250.88 40.93L254.25 40.04L257.62 39.15L261.00 38.26L264.38 37.37L267.75 36.48L271.12 35.59L274.50 34.71L277.88 33.83L281.25 32.95L284.62 32.08L288.00 31.21L291.38 30.36L294.75 29.53L298.12 28.73L301.50 27.97L304.88 27.25L308.25 26.60L311.62 26.02L315.00 25.53\" class=\"accent\"/><text x=\"115\" y=\"103\" text-anchor=\"middle\">acid suppresses</text><text x=\"250\" y=\"60\" text-anchor=\"middle\">alkali raises S²⁻</text>"
  ]
 ],
 "Mole concept & stoichiometry": [
  [
   "Entity ladder: atoms, molecules and ions",
   "One calcium chloride formula unit",
   "pc_pc-found-entities",
   "One formula unit corresponds to one Ca²⁺ and two Cl⁻ ions.",
   "How many ions are present per formula unit on complete dissociation?",
   "<rect x=\"10\" y=\"22\" width=\"119\" height=\"115\" class=\"fill-soft\"/><text x=\"69\" y=\"39\" text-anchor=\"middle\">CaCl₂ unit</text><circle cx=\"38\" cy=\"76\" r=\"16\"/><text x=\"38\" y=\"80\" text-anchor=\"middle\">Ca²⁺</text><circle cx=\"93\" cy=\"56\" r=\"13\"/><text x=\"93\" y=\"60\" text-anchor=\"middle\">Cl⁻</text><circle cx=\"93\" cy=\"99\" r=\"13\"/><text x=\"93\" y=\"103\" text-anchor=\"middle\">Cl⁻</text><line x1=\"136\" y1=\"80\" x2=\"185\" y2=\"80\" class=\"accent\"/><path d=\"M178 76L185 80L178 84\" class=\"accent\"/><text x=\"161\" y=\"64\" text-anchor=\"middle\">water</text><circle cx=\"238\" cy=\"83\" r=\"19\" class=\"fill-warn\"/><text x=\"238\" y=\"87\" text-anchor=\"middle\">Ca²⁺</text><circle cx=\"300\" cy=\"42\" r=\"17\"/><text x=\"300\" y=\"46\" text-anchor=\"middle\">Cl⁻</text><circle cx=\"300\" cy=\"123\" r=\"17\"/><text x=\"300\" y=\"127\" text-anchor=\"middle\">Cl⁻</text><text x=\"270\" y=\"153\" text-anchor=\"middle\">3 ions</text>"
  ],
  [
   "Isotope distribution in diatomic molecules",
   "Random isotope pairing",
   "pc_pc-found-isotopes",
   "For x=3/4 and 1−x=1/4 the AA:AB:BB ratio is 9:6:1.",
   "Why is the mixed-isotope peak multiplied by two?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Isotopologue</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Relative count</text><line x1=\"116\" y1=\"130\" x2=\"116\" y2=\"134\"/><text x=\"116\" y=\"143\" text-anchor=\"middle\">AA</text><line x1=\"185\" y1=\"130\" x2=\"185\" y2=\"134\"/><text x=\"185\" y=\"143\" text-anchor=\"middle\">AB</text><line x1=\"254\" y1=\"130\" x2=\"254\" y2=\"134\"/><text x=\"254\" y=\"143\" text-anchor=\"middle\">BB</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"78\" x2=\"47\" y2=\"78\"/><text x=\"40\" y=\"82\" text-anchor=\"end\">5</text><line x1=\"43\" y1=\"26\" x2=\"47\" y2=\"26\"/><text x=\"40\" y=\"30\" text-anchor=\"end\">10</text><rect x=\"89\" y=\"36.4\" width=\"54\" height=\"93.6\" class=\"fill-soft\"/><rect x=\"158\" y=\"67.6\" width=\"54\" height=\"62.4\" class=\"fill-warn\"/><rect x=\"227\" y=\"119.6\" width=\"54\" height=\"10.4\" class=\"fill-soft\"/><text x=\"116\" y=\"30\" text-anchor=\"middle\">9</text><text x=\"185\" y=\"61\" text-anchor=\"middle\">6</text><text x=\"254\" y=\"113\" text-anchor=\"middle\">1</text>"
  ],
  [
   "Mass ratios and mole ratios",
   "Mass basis to mole basis",
   "pc_pc-found-massmoles",
   "For equal masses of 16 and 32 g/mol gases, mole ratio is 2:1.",
   "Which average applies when equal masses are mixed?",
   "<rect x=\"18\" y=\"21\" width=\"140\" height=\"44\" class=\"fill-soft\"/><rect x=\"182\" y=\"21\" width=\"140\" height=\"44\" class=\"fill-soft\"/><text x=\"88\" y=\"40\" text-anchor=\"middle\">16 g gas A</text><text x=\"252\" y=\"40\" text-anchor=\"middle\">16 g gas B</text><text x=\"88\" y=\"56\" text-anchor=\"middle\">M = 16</text><text x=\"252\" y=\"56\" text-anchor=\"middle\">M = 32</text><line x1=\"88\" y1=\"70\" x2=\"88\" y2=\"96\" class=\"accent\"/><path d=\"M92 89L88 96L84 89\" class=\"accent\"/><line x1=\"252\" y1=\"70\" x2=\"252\" y2=\"96\" class=\"accent\"/><path d=\"M256 89L252 96L248 89\" class=\"accent\"/><circle cx=\"66\" cy=\"119\" r=\"15\"/><circle cx=\"110\" cy=\"119\" r=\"15\"/><circle cx=\"252\" cy=\"119\" r=\"15\"/><text x=\"88\" y=\"153\" text-anchor=\"middle\">1 mol</text><text x=\"252\" y=\"153\" text-anchor=\"middle\">0.5 mol</text>"
  ],
  [
   "Gas collected over water",
   "Partial pressure accounting",
   "pc_pc-found-wetgas",
   "The gas space contains target gas plus water vapour. Subtract vapour pressure from total.",
   "Which pressure belongs in the dry-gas mole calculation?",
   "<path d=\"M39 18H160V139H39Z\"/><rect x=\"39\" y=\"99\" width=\"121\" height=\"40\" class=\"fill-soft\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\">liquid water</text><circle cx=\"67\" cy=\"50\" r=\"8\" class=\"fill-warn\"/><circle cx=\"119\" cy=\"80\" r=\"8\" class=\"fill-warn\"/><circle cx=\"125\" cy=\"33\" r=\"8\" class=\"fill-warn\"/><circle cx=\"92\" cy=\"72\" r=\"5\"/><circle cx=\"53\" cy=\"85\" r=\"5\"/><circle cx=\"145\" cy=\"62\" r=\"5\"/><line x1=\"160\" y1=\"44\" x2=\"188\" y2=\"44\"/><text x=\"194\" y=\"42\" text-anchor=\"start\">dry gas</text><circle cx=\"184\" cy=\"41\" r=\"4\" class=\"fill-warn\"/><text x=\"188\" y=\"82\" text-anchor=\"start\">water vapour</text><circle cx=\"179\" cy=\"78\" r=\"4\"/><text x=\"241\" y=\"131\" text-anchor=\"middle\">Pdry = Ptotal − pwater</text><text x=\"100\" y=\"154\" text-anchor=\"middle\">wet gas</text>"
  ],
  [
   "Dissociation from apparent molar mass",
   "Particle multiplication by dissociation",
   "pc_pc-found-dissoc",
   "A → 2 gas particles: particle factor rises linearly from 1 to 2. Mapp falls inversely.",
   "What happens to Mapp when half of A dissociates into two particles?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Fraction dissociated α</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Ratios</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"185\" y1=\"130\" x2=\"185\" y2=\"134\"/><text x=\"185\" y=\"143\" text-anchor=\"middle\">0.5</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"43\" y1=\"126.848\" x2=\"47\" y2=\"126.848\"/><text x=\"40\" y=\"130.848\" text-anchor=\"end\">0.5</text><line x1=\"43\" y1=\"95.333\" x2=\"47\" y2=\"95.333\"/><text x=\"40\" y=\"99.333\" text-anchor=\"end\">1</text><line x1=\"43\" y1=\"63.818\" x2=\"47\" y2=\"63.818\"/><text x=\"40\" y=\"67.818\" text-anchor=\"end\">1.5</text><line x1=\"43\" y1=\"32.303\" x2=\"47\" y2=\"32.303\"/><text x=\"40\" y=\"36.303\" text-anchor=\"end\">2</text><path d=\"M47 95.333 L50.45 94.545 L53.9 93.758 L57.35 92.97 L60.8 92.182 L64.25 91.394 L67.7 90.606 L71.15 89.818 L74.6 89.03 L78.05 88.242 L81.5 87.455 L84.95 86.667 L88.4 85.879 L91.85 85.091 L95.3 84.303 L98.75 83.515 L102.2 82.727 L105.65 81.939 L109.1 81.152 L112.55 80.364 L116 79.576 L119.45 78.788 L122.9 78 L126.35 77.212 L129.8 76.424 L133.25 75.636 L136.7 74.848 L140.15 74.061 L143.6 73.273 L147.05 72.485 L150.5 71.697 L153.95 70.909 L157.4 70.121 L160.85 69.333 L164.3 68.545 L167.75 67.758 L171.2 66.97 L174.65 66.182 L178.1 65.394 L181.55 64.606 L185 63.818 L188.45 63.03 L191.9 62.242 L195.35 61.455 L198.8 60.667 L202.25 59.879 L205.7 59.091 L209.15 58.303 L212.6 57.515 L216.05 56.727 L219.5 55.939 L222.95 55.152 L226.4 54.364 L229.85 53.576 L233.3 52.788 L236.75 52 L240.2 51.212 L243.65 50.424 L247.1 49.636 L250.55 48.848 L254 48.061 L257.45 47.273 L260.9 46.485 L264.35 45.697 L267.8 44.909 L271.25 44.121 L274.7 43.333 L278.15 42.545 L281.6 41.758 L285.05 40.97 L288.5 40.182 L291.95 39.394 L295.4 38.606 L298.85 37.818 L302.3 37.03 L305.75 36.242 L309.2 35.455 L312.65 34.667 L316.1 33.879 L319.55 33.091 L323 32.303\" class=\"accent\"/><path d=\"M47 95.333 L50.45 96.111 L53.9 96.871 L57.35 97.612 L60.8 98.335 L64.25 99.041 L67.7 99.731 L71.15 100.405 L74.6 101.063 L78.05 101.707 L81.5 102.337 L84.95 102.952 L88.4 103.555 L91.85 104.144 L95.3 104.721 L98.75 105.285 L102.2 105.838 L105.65 106.38 L109.1 106.91 L112.55 107.43 L116 107.939 L119.45 108.439 L122.9 108.928 L126.35 109.408 L129.8 109.879 L133.25 110.341 L136.7 110.794 L140.15 111.238 L143.6 111.675 L147.05 112.103 L150.5 112.523 L153.95 112.936 L157.4 113.342 L160.85 113.74 L164.3 114.132 L167.75 114.516 L171.2 114.894 L174.65 115.266 L178.1 115.631 L181.55 115.99 L185 116.343 L188.45 116.691 L191.9 117.032 L195.35 117.368 L198.8 117.699 L202.25 118.024 L205.7 118.344 L209.15 118.66 L212.6 118.97 L216.05 119.275 L219.5 119.576 L222.95 119.872 L226.4 120.163 L229.85 120.451 L233.3 120.734 L236.75 121.012 L240.2 121.287 L243.65 121.558 L247.1 121.824 L250.55 122.087 L254 122.346 L257.45 122.602 L260.9 122.854 L264.35 123.102 L267.8 123.347 L271.25 123.588 L274.7 123.826 L278.15 124.061 L281.6 124.293 L285.05 124.522 L288.5 124.747 L291.95 124.97 L295.4 125.19 L298.85 125.407 L302.3 125.621 L305.75 125.832 L309.2 126.04 L312.65 126.246 L316.1 126.45 L319.55 126.65 L323 126.848\"/><text x=\"262.28\" y=\"37.345\" text-anchor=\"middle\">i = 1+α</text><text x=\"254\" y=\"109.2\" text-anchor=\"middle\">Mapp/M</text>"
  ],
  [
   "Association from apparent molar mass",
   "Monomer association into dimers",
   "pc_pc-found-assoc",
   "For 2A → A₂, i goes 1→0.5 while apparent molar mass goes M→2M.",
   "What is Mapp/M at complete dimerization?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Fraction associated α</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Ratios</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"185\" y1=\"130\" x2=\"185\" y2=\"134\"/><text x=\"185\" y=\"143\" text-anchor=\"middle\">0.5</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"43\" y1=\"126.848\" x2=\"47\" y2=\"126.848\"/><text x=\"40\" y=\"130.848\" text-anchor=\"end\">0.5</text><line x1=\"43\" y1=\"95.333\" x2=\"47\" y2=\"95.333\"/><text x=\"40\" y=\"99.333\" text-anchor=\"end\">1</text><line x1=\"43\" y1=\"63.818\" x2=\"47\" y2=\"63.818\"/><text x=\"40\" y=\"67.818\" text-anchor=\"end\">1.5</text><line x1=\"43\" y1=\"32.303\" x2=\"47\" y2=\"32.303\"/><text x=\"40\" y=\"36.303\" text-anchor=\"end\">2</text><path d=\"M47 95.333 L50.45 95.727 L53.9 96.121 L57.35 96.515 L60.8 96.909 L64.25 97.303 L67.7 97.697 L71.15 98.091 L74.6 98.485 L78.05 98.879 L81.5 99.273 L84.95 99.667 L88.4 100.061 L91.85 100.455 L95.3 100.848 L98.75 101.242 L102.2 101.636 L105.65 102.03 L109.1 102.424 L112.55 102.818 L116 103.212 L119.45 103.606 L122.9 104 L126.35 104.394 L129.8 104.788 L133.25 105.182 L136.7 105.576 L140.15 105.97 L143.6 106.364 L147.05 106.758 L150.5 107.152 L153.95 107.545 L157.4 107.939 L160.85 108.333 L164.3 108.727 L167.75 109.121 L171.2 109.515 L174.65 109.909 L178.1 110.303 L181.55 110.697 L185 111.091 L188.45 111.485 L191.9 111.879 L195.35 112.273 L198.8 112.667 L202.25 113.061 L205.7 113.455 L209.15 113.848 L212.6 114.242 L216.05 114.636 L219.5 115.03 L222.95 115.424 L226.4 115.818 L229.85 116.212 L233.3 116.606 L236.75 117 L240.2 117.394 L243.65 117.788 L247.1 118.182 L250.55 118.576 L254 118.97 L257.45 119.364 L260.9 119.758 L264.35 120.152 L267.8 120.545 L271.25 120.939 L274.7 121.333 L278.15 121.727 L281.6 122.121 L285.05 122.515 L288.5 122.909 L291.95 123.303 L295.4 123.697 L298.85 124.091 L302.3 124.485 L305.75 124.879 L309.2 125.273 L312.65 125.667 L316.1 126.061 L319.55 126.455 L323 126.848\"/><path d=\"M47 95.333 L50.45 94.937 L53.9 94.535 L57.35 94.129 L60.8 93.717 L64.25 93.3 L67.7 92.878 L71.15 92.45 L74.6 92.016 L78.05 91.577 L81.5 91.131 L84.95 90.68 L88.4 90.223 L91.85 89.759 L95.3 89.289 L98.75 88.813 L102.2 88.33 L105.65 87.84 L109.1 87.344 L112.55 86.84 L116 86.329 L119.45 85.811 L122.9 85.285 L126.35 84.752 L129.8 84.21 L133.25 83.661 L136.7 83.104 L140.15 82.538 L143.6 81.963 L147.05 81.38 L150.5 80.788 L153.95 80.187 L157.4 79.576 L160.85 78.955 L164.3 78.325 L167.75 77.685 L171.2 77.034 L174.65 76.373 L178.1 75.701 L181.55 75.018 L185 74.323 L188.45 73.617 L191.9 72.899 L195.35 72.168 L198.8 71.425 L202.25 70.669 L205.7 69.9 L209.15 69.117 L212.6 68.32 L216.05 67.509 L219.5 66.683 L222.95 65.842 L226.4 64.985 L229.85 64.113 L233.3 63.224 L236.75 62.317 L240.2 61.394 L243.65 60.452 L247.1 59.493 L250.55 58.514 L254 57.515 L257.45 56.496 L260.9 55.457 L264.35 54.396 L267.8 53.313 L271.25 52.207 L274.7 51.078 L278.15 49.924 L281.6 48.746 L285.05 47.541 L288.5 46.31 L291.95 45.051 L295.4 43.763 L298.85 42.446 L302.3 41.098 L305.75 39.718 L309.2 38.306 L312.65 36.859 L316.1 35.378 L319.55 33.859 L323 32.303\" class=\"accent\"/><text x=\"259.52\" y=\"33.564\" text-anchor=\"middle\">Mapp/M</text><text x=\"254\" y=\"107.939\" text-anchor=\"middle\">i = 1−α/2</text>"
  ],
  [
   "Acid neutralization stage points",
   "Phosphoric acid stoichiometric stages",
   "pc_pc-found-acidstages",
   "One, two and three equivalents per mole correspond to successive removal of three protons. These are stoichiometric stages, not guaranteed resolvable titration endpoints.",
   "How many OH⁻ equivalents are consumed to reach HPO₄²⁻?",
   "<text x=\"43\" y=\"51\" text-anchor=\"middle\">H₃PO₄</text><rect x=\"7\" y=\"31\" width=\"72\" height=\"32\" class=\"fill-soft\"/><text x=\"127\" y=\"51\" text-anchor=\"middle\">H₂PO₄⁻</text><rect x=\"91\" y=\"31\" width=\"72\" height=\"32\" class=\"fill-soft\"/><text x=\"211\" y=\"51\" text-anchor=\"middle\">HPO₄²⁻</text><rect x=\"175\" y=\"31\" width=\"72\" height=\"32\" class=\"fill-soft\"/><text x=\"295\" y=\"51\" text-anchor=\"middle\">PO₄³⁻</text><rect x=\"259\" y=\"31\" width=\"72\" height=\"32\" class=\"fill-soft\"/><line x1=\"79\" y1=\"47\" x2=\"90\" y2=\"47\" class=\"accent\"/><path d=\"M83 43L90 47L83 51\" class=\"accent\"/><line x1=\"163\" y1=\"47\" x2=\"174\" y2=\"47\" class=\"accent\"/><path d=\"M167 43L174 47L167 51\" class=\"accent\"/><line x1=\"247\" y1=\"47\" x2=\"258\" y2=\"47\" class=\"accent\"/><path d=\"M251 43L258 47L251 51\" class=\"accent\"/><line x1=\"43\" y1=\"99\" x2=\"295\" y2=\"99\"/><line x1=\"43\" y1=\"93\" x2=\"43\" y2=\"106\"/><text x=\"43\" y=\"123\" text-anchor=\"middle\">0</text><line x1=\"127\" y1=\"93\" x2=\"127\" y2=\"106\"/><text x=\"127\" y=\"123\" text-anchor=\"middle\">1</text><line x1=\"211\" y1=\"93\" x2=\"211\" y2=\"106\"/><text x=\"211\" y=\"123\" text-anchor=\"middle\">2</text><line x1=\"295\" y1=\"93\" x2=\"295\" y2=\"106\"/><text x=\"295\" y=\"123\" text-anchor=\"middle\">3</text><text x=\"169\" y=\"150\" text-anchor=\"middle\">OH⁻ equivalents per acid mole</text>"
  ],
  [
   "Sequential reaction chain and yield",
   "Stoichiometry × recovery stage",
   "pc_pc-found-yields",
   "Multiply each stoichiometric conversion and each fractional yield independently.",
   "Starting with 5 mol A, why do only 2 mol C remain?",
   "<rect x=\"12\" y=\"53\" width=\"79\" height=\"37\" class=\"fill-soft\"/><text x=\"51\" y=\"76\" text-anchor=\"middle\">5 mol A</text><line x1=\"93\" y1=\"71\" x2=\"127\" y2=\"71\" class=\"accent\"/><path d=\"M120 67L127 71L120 75\" class=\"accent\"/><rect x=\"128\" y=\"53\" width=\"82\" height=\"37\" class=\"fill-soft\"/><text x=\"169\" y=\"76\" text-anchor=\"middle\">8 mol B</text><line x1=\"212\" y1=\"71\" x2=\"246\" y2=\"71\" class=\"accent\"/><path d=\"M239 67L246 71L239 75\" class=\"accent\"/><rect x=\"247\" y=\"53\" width=\"79\" height=\"37\" class=\"fill-warn\"/><text x=\"287\" y=\"76\" text-anchor=\"middle\">2 mol C</text><text x=\"107\" y=\"34\" text-anchor=\"middle\">× 2</text><text x=\"107\" y=\"109\" text-anchor=\"middle\">×0.8</text><text x=\"229\" y=\"34\" text-anchor=\"middle\">× 1/3</text><text x=\"229\" y=\"109\" text-anchor=\"middle\">×0.75</text><text x=\"169\" y=\"144\" text-anchor=\"middle\">5 × 2 × 0.8 × ⅓ × 0.75 = 2</text>"
  ],
  [
   "Eudiometry before and after condensation",
   "Volume contraction after cooling",
   "pc_pc-found-eudiomet",
   "Ethanol vapour + 3 O₂ → 2 CO₂ + 3 H₂O. With water condensed, 4 gas volume units become 2, ignoring excess oxygen on both sides.",
   "What is the gas contraction per fuel volume?",
   "<text x=\"78\" y=\"20\" text-anchor=\"middle\">Before reaction</text><text x=\"261\" y=\"20\" text-anchor=\"middle\">After cooling</text><rect x=\"20\" y=\"35\" width=\"25\" height=\"80\" class=\"fill-warn\"/><text x=\"32.5\" y=\"80\" text-anchor=\"middle\">E</text><rect x=\"49\" y=\"35\" width=\"25\" height=\"80\" class=\"fill-soft\"/><text x=\"61.5\" y=\"80\" text-anchor=\"middle\">O₂</text><rect x=\"78\" y=\"35\" width=\"25\" height=\"80\" class=\"fill-soft\"/><text x=\"90.5\" y=\"80\" text-anchor=\"middle\">O₂</text><rect x=\"107\" y=\"35\" width=\"25\" height=\"80\" class=\"fill-soft\"/><text x=\"119.5\" y=\"80\" text-anchor=\"middle\">O₂</text><line x1=\"141\" y1=\"75\" x2=\"189\" y2=\"75\" class=\"accent\"/><path d=\"M182 71L189 75L182 79\" class=\"accent\"/><rect x=\"224\" y=\"35\" width=\"25\" height=\"80\" class=\"fill-soft\"/><text x=\"236.5\" y=\"80\" text-anchor=\"middle\">CO₂</text><rect x=\"253\" y=\"35\" width=\"25\" height=\"80\" class=\"fill-soft\"/><text x=\"265.5\" y=\"80\" text-anchor=\"middle\">CO₂</text><rect x=\"282\" y=\"89\" width=\"27\" height=\"26\" class=\"fill-warn\"/><text x=\"295\" y=\"83\" text-anchor=\"middle\">H₂O</text><text x=\"78\" y=\"132\" text-anchor=\"middle\">E = EtOH</text><text x=\"78\" y=\"151\" text-anchor=\"middle\">4 gas units</text><text x=\"268\" y=\"146\" text-anchor=\"middle\">2 gas units</text>"
  ],
  [
   "Exam fallback · conserve before calculating",
   "Conservation-first solve",
   "pc_pc_tool_balance",
   "Element amounts and charge constrain the state before plugging into an empirical law.",
   "Which constraints should you write first?",
   "<rect x=\"10\" y=\"54\" width=\"85\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"52.5\" y=\"80.0\" text-anchor=\"middle\">Known moles</text><path d=\"M95 76L126 76M120.6 78.6L126 76L120.6 73.4\" class=\"accent\"/><rect x=\"128\" y=\"36\" width=\"86\" height=\"34\" rx=\"5\" class=\"fill-soft\"/><text x=\"171.0\" y=\"57.0\" text-anchor=\"middle\">Atom count</text><rect x=\"128\" y=\"84\" width=\"86\" height=\"34\" rx=\"5\" class=\"fill-soft\"/><text x=\"171.0\" y=\"105.0\" text-anchor=\"middle\">Net charge</text><path d=\"M214 53L240 72M234.1 70.9L240 72L237.2 66.7\" class=\"accent\"/><path d=\"M214 101L240 82M237.2 87.3L240 82L234.1 83.1\" class=\"accent\"/><rect x=\"242\" y=\"54\" width=\"88\" height=\"45\" rx=\"5\" class=\"fill-soft\"/><text x=\"286.0\" y=\"80.5\" text-anchor=\"middle\">Rate or K</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">Stoichiometry → condition → unknown</text>"
  ],
  [
   "Choose a calculation basis",
   "Basis map",
   "pc_pc_tool_basis",
   "Pick a convenient amount matching the denominator.",
   "What calculation basis matches mass percent, mole fraction and density?",
   "<rect x=\"14\" y=\"12\" width=\"94\" height=\"33\" rx=\"5\" class=\"fill-soft\"/><text x=\"61.0\" y=\"32.5\" text-anchor=\"middle\">w/w %</text><rect x=\"123\" y=\"12\" width=\"94\" height=\"33\" rx=\"5\" class=\"fill-soft\"/><text x=\"170.0\" y=\"32.5\" text-anchor=\"middle\">Mole fraction</text><rect x=\"232\" y=\"12\" width=\"94\" height=\"33\" rx=\"5\" class=\"fill-soft\"/><text x=\"279.0\" y=\"32.5\" text-anchor=\"middle\">Density</text><path d=\"M61 46L61 82M58.4 76.6L61 82L63.6 76.6\" class=\"accent\"/><path d=\"M170 46L170 82M167.4 76.6L170 82L172.6 76.6\" class=\"accent\"/><path d=\"M279 46L279 82M276.4 76.6L279 82L281.6 76.6\" class=\"accent\"/><rect x=\"14\" y=\"84\" width=\"94\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"61.0\" y=\"107.0\" text-anchor=\"middle\">100 g</text><rect x=\"123\" y=\"84\" width=\"94\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"170.0\" y=\"107.0\" text-anchor=\"middle\">1 mol</text><rect x=\"232\" y=\"84\" width=\"94\" height=\"38\" rx=\"5\" class=\"fill-soft\"/><text x=\"279.0\" y=\"107.0\" text-anchor=\"middle\">1 L</text><text x=\"170\" y=\"146\" text-anchor=\"middle\">Scale only after solving</text>"
  ],
  [
   "Small-change approximation audit",
   "Linearization of ln(1+x)",
   "pc_pc_tool_linear",
   "The tangent agrees only close to x=0; the error grows as x moves away.",
   "Where is the first-order logarithm approximation accurate?",
   "<path d=\"M30 82H314M170 15V150\" class=\"gridline\"/><path d=\"M48 121L292 43\" class=\"dash\"/><path d=\"M48.0 145.0 L50.4 142.8 L52.9 140.7 L55.3 138.7 L57.8 136.7 L60.2 134.8 L62.6 132.9 L65.1 131.1 L67.5 129.4 L70.0 127.7 L72.4 126.0 L74.8 124.4 L77.3 122.9 L79.7 121.4 L82.2 119.9 L84.6 118.4 L87.0 117.0 L89.5 115.6 L91.9 114.3 L94.4 113.0 L96.8 111.7 L99.2 110.4 L101.7 109.2 L104.1 107.9 L106.6 106.7 L109.0 105.6 L111.4 104.4 L113.9 103.3 L116.3 102.2 L118.8 101.1 L121.2 100.1 L123.6 99.0 L126.1 98.0 L128.5 97.0 L131.0 96.0 L133.4 95.0 L135.8 94.1 L138.3 93.1 L140.7 92.2 L143.2 91.3 L145.6 90.4 L148.0 89.5 L150.5 88.6 L152.9 87.7 L155.4 86.9 L157.8 86.0 L160.2 85.2 L162.7 84.4 L165.1 83.6 L167.6 82.8 L170.0 82.0 L172.4 81.2 L174.9 80.5 L177.3 79.7 L179.8 79.0 L182.2 78.2 L184.6 77.5 L187.1 76.8 L189.5 76.1 L192.0 75.4 L194.4 74.7 L196.8 74.0 L199.3 73.3 L201.7 72.6 L204.2 72.0 L206.6 71.3 L209.0 70.7 L211.5 70.0 L213.9 69.4 L216.4 68.8 L218.8 68.1 L221.2 67.5 L223.7 66.9 L226.1 66.3 L228.6 65.7 L231.0 65.1 L233.4 64.5 L235.9 63.9 L238.3 63.4 L240.8 62.8 L243.2 62.2 L245.6 61.7 L248.1 61.1 L250.5 60.6 L253.0 60.0 L255.4 59.5 L257.8 59.0 L260.3 58.4 L262.7 57.9 L265.2 57.4 L267.6 56.9 L270.0 56.4 L272.5 55.9 L274.9 55.4 L277.4 54.9 L279.8 54.4 L282.2 53.9 L284.7 53.4 L287.1 52.9 L289.6 52.4 L292.0 52.0\" class=\"accent\"/><circle cx=\"170\" cy=\"82\" r=\"3\" class=\"head-ink\"/><text x=\"303\" y=\"96\" text-anchor=\"middle\">x</text><text x=\"269\" y=\"44\" text-anchor=\"middle\">x</text><text x=\"269\" y=\"72\" text-anchor=\"middle\">ln(1+x)</text><text x=\"184\" y=\"96\" text-anchor=\"middle\">0</text><text x=\"110\" y=\"161\" text-anchor=\"middle\">near x=0: tangent</text>"
  ],
  [
   "Physical root selection",
   "Extent interval",
   "pc_pc_tool_root",
   "Forward-only extent from product-free initial conditions: 0 ≤ ξ ≤ ξmax. With initial products, negative extents can also be physically possible.",
   "Which quadratic root has physical meaning?",
   "<path d=\"M28 78H312\"/><path d=\"M75 78H249\" class=\"accent\"/><circle cx=\"75\" cy=\"78\" r=\"3\" class=\"head-ink\"/><circle cx=\"249\" cy=\"78\" r=\"3\" class=\"head-ink\"/><text x=\"75\" y=\"98\" text-anchor=\"middle\">ξ = 0</text><text x=\"249\" y=\"98\" text-anchor=\"middle\">ξmax</text><text x=\"164\" y=\"62\" text-anchor=\"middle\">Allowed</text><circle cx=\"155\" cy=\"78\" r=\"5\" class=\"head\"/><path d=\"M43 72L55 84M55 72L43 84M280 72L292 84M292 72L280 84\" class=\"accent\"/><text x=\"49\" y=\"116\" text-anchor=\"middle\">reject</text><text x=\"286\" y=\"116\" text-anchor=\"middle\">reject</text>"
  ]
 ],
 "Atomic structure": [
  [
   "Photoelectric slope and intercepts",
   "Stopping potential lines",
   "pc_pc-found-photoelectric",
   "Different work functions shift thresholds. In the ideal one-photon model both Vₛ plots have same slope h/e.",
   "Which line represents a metal with higher threshold frequency?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Frequency ν (scaled)</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Stopping Vₛ</text><line x1=\"116\" y1=\"130\" x2=\"116\" y2=\"134\"/><text x=\"116\" y=\"143\" text-anchor=\"middle\">ν₀,A</text><line x1=\"185\" y1=\"130\" x2=\"185\" y2=\"134\"/><text x=\"185\" y=\"143\" text-anchor=\"middle\">ν₀,B</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">6</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"78\" x2=\"47\" y2=\"78\"/><text x=\"40\" y=\"82\" text-anchor=\"end\">2</text><line x1=\"43\" y1=\"26\" x2=\"47\" y2=\"26\"/><text x=\"40\" y=\"30\" text-anchor=\"end\">4</text><path d=\"M116 130 L300 26\" class=\"accent\"/><path d=\"M185 130 L323 52\"/><text x=\"231\" y=\"39\" text-anchor=\"middle\">A</text><text x=\"309.2\" y=\"78\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Hydrogen-like ionization from excited state",
   "Hydrogen level ladder",
   "pc_pc-found-hydrogenlevels",
   "Levels get closer near the ionization limit, E=0. For n=2, threshold energy is 3.4 eV.",
   "How much energy is needed to ionize from n=2?",
   "<line x1=\"40\" y1=\"14\" x2=\"40\" y2=\"147\"/><text x=\"13\" y=\"14\" text-anchor=\"start\">E</text><line x1=\"52\" y1=\"18\" x2=\"289\" y2=\"18\" class=\"gridline\"/><text x=\"296\" y=\"22\" text-anchor=\"start\">0 eV</text><line x1=\"55\" y1=\"142\" x2=\"285\" y2=\"142\"/><text x=\"289\" y=\"146\" text-anchor=\"start\">−13.6</text><line x1=\"55\" y1=\"49\" x2=\"285\" y2=\"49\"/><text x=\"289\" y=\"53\" text-anchor=\"start\">−3.4</text><line x1=\"55\" y1=\"32\" x2=\"193\" y2=\"32\"/><line x1=\"55\" y1=\"26\" x2=\"153\" y2=\"26\"/><text x=\"47\" y=\"143\" text-anchor=\"end\">1</text><text x=\"47\" y=\"52\" text-anchor=\"end\">2</text><text x=\"47\" y=\"35\" text-anchor=\"end\">3</text><line x1=\"234\" y1=\"47\" x2=\"234\" y2=\"20\" class=\"accent\"/><path d=\"M230 27L234 20L238 27\" class=\"accent\"/><text x=\"170\" y=\"66\" text-anchor=\"middle\">ionization: 3.4 eV</text>"
  ],
  [
   "Excitation by absorbing one photon",
   "Discrete excitation versus continuum",
   "pc_pc-found-absorb",
   "Bound absorption occurs only at a matching gap (ideal isolated atom); ionization allows continuum excess kinetic energy.",
   "Why does a photon between two discrete excitation energies not make a stationary state?",
   "<line x1=\"32\" y1=\"140\" x2=\"312\" y2=\"140\"/><line x1=\"32\" y1=\"60\" x2=\"312\" y2=\"60\"/><line x1=\"32\" y1=\"38\" x2=\"312\" y2=\"38\"/><rect x=\"32\" y=\"10\" width=\"280\" height=\"13\" class=\"muted-fill\"/><text x=\"173\" y=\"21\" text-anchor=\"middle\">Continuum</text><text x=\"26\" y=\"143\" text-anchor=\"end\">1</text><text x=\"26\" y=\"63\" text-anchor=\"end\">2</text><text x=\"26\" y=\"41\" text-anchor=\"end\">3</text><line x1=\"82\" y1=\"140\" x2=\"82\" y2=\"60\" class=\"accent\"/><path d=\"M78 67L82 60L86 67\" class=\"accent\"/><text x=\"90\" y=\"103\" text-anchor=\"start\">match</text><line x1=\"171\" y1=\"140\" x2=\"171\" y2=\"49\" class=\"dash\"/><path d=\"M165 43L177 55M177 43L165 55\" class=\"accent\"/><text x=\"183\" y=\"83\" text-anchor=\"start\">no level</text><line x1=\"253\" y1=\"140\" x2=\"253\" y2=\"10\" class=\"accent\"/><path d=\"M249 17L253 10L257 17\" class=\"accent\"/><text x=\"263\" y=\"121\" text-anchor=\"start\">ionize</text>"
  ],
  [
   "Spectrum series endpoints in compact form",
   "Series lines crowd toward a limit",
   "pc_pc-found-series",
   "For fixed n_l=2 the wavelength decreases from 3→2 toward the limit n→∞. The diagram uses λ/λ_limit.",
   "Which end has the shortest wavelength?",
   "<line x1=\"29\" y1=\"116\" x2=\"320\" y2=\"116\"/><text x=\"170\" y=\"157\" text-anchor=\"middle\">λ / λlimit</text><line x1=\"29\" y1=\"116\" x2=\"29\" y2=\"121\"/><text x=\"29\" y=\"135\" text-anchor=\"middle\">1</text><line x1=\"170.951\" y1=\"116\" x2=\"170.951\" y2=\"121\"/><text x=\"170.951\" y=\"135\" text-anchor=\"middle\">1.4</text><line x1=\"312.902\" y1=\"116\" x2=\"312.902\" y2=\"121\"/><text x=\"312.902\" y=\"135\" text-anchor=\"middle\">1.8</text><line x1=\"312.902\" y1=\"45\" x2=\"312.902\" y2=\"116\" class=\"accent\"/><line x1=\"147.293\" y1=\"45\" x2=\"147.293\" y2=\"116\" class=\"accent\"/><line x1=\"96.596\" y1=\"45\" x2=\"96.596\" y2=\"116\"/><line x1=\"73.36\" y1=\"45\" x2=\"73.36\" y2=\"116\"/><line x1=\"60.545\" y1=\"45\" x2=\"60.545\" y2=\"116\"/><line x1=\"52.659\" y1=\"45\" x2=\"52.659\" y2=\"116\"/><line x1=\"47.435\" y1=\"45\" x2=\"47.435\" y2=\"116\"/><line x1=\"43.787\" y1=\"45\" x2=\"43.787\" y2=\"116\"/><line x1=\"41.133\" y1=\"45\" x2=\"41.133\" y2=\"116\"/><line x1=\"39.139\" y1=\"45\" x2=\"39.139\" y2=\"116\"/><line x1=\"37.603\" y1=\"45\" x2=\"37.603\" y2=\"116\"/><line x1=\"36.393\" y1=\"45\" x2=\"36.393\" y2=\"116\"/><line x1=\"29\" y1=\"30\" x2=\"29\" y2=\"116\" class=\"dash\"/><text x=\"34\" y=\"22\" text-anchor=\"start\">limit</text><text x=\"313\" y=\"34\" text-anchor=\"end\">3→2</text><text x=\"148\" y=\"43\" text-anchor=\"middle\">4→2</text>"
  ],
  [
   "Cumulative electron capacity by shells",
   "Orbitals per shell and shell capacity",
   "pc_pc-found-shellcap",
   "n=1,2,3 have 1,4,9 orbitals, each holding up to two electrons.",
   "How many electron positions are present in n=3 alone?",
   "<text x=\"51\" y=\"19\" text-anchor=\"middle\">n=1</text><text x=\"150\" y=\"19\" text-anchor=\"middle\">n=2</text><text x=\"267\" y=\"19\" text-anchor=\"middle\">n=3</text><rect x=\"40\" y=\"41\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"127\" y=\"41\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"150\" y=\"41\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"127\" y=\"64\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"150\" y=\"64\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"233\" y=\"41\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"256\" y=\"41\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"279\" y=\"41\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"233\" y=\"64\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"256\" y=\"64\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"279\" y=\"64\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"233\" y=\"87\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"256\" y=\"87\" width=\"19\" height=\"19\" class=\"fill-soft\"/><rect x=\"279\" y=\"87\" width=\"19\" height=\"19\" class=\"fill-soft\"/><text x=\"51\" y=\"130\" text-anchor=\"middle\">2 e⁻</text><text x=\"150\" y=\"130\" text-anchor=\"middle\">8 e⁻</text><text x=\"267\" y=\"130\" text-anchor=\"middle\">18 e⁻</text><text x=\"169\" y=\"155\" text-anchor=\"middle\">Capacity = 2n²</text>"
  ],
  [
   "Hydrogenic 1s density versus radial probability",
   "1s point density vs radial distribution",
   "pc_pc-found-oneS",
   "Both curves normalized to own peak: local density decreases from nucleus, radial probability peaks at x=1.",
   "Which curve peaks at the nucleus and why?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">x = Zr/a₀</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Normalized shape</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"102.2\" y1=\"130\" x2=\"102.2\" y2=\"134\"/><text x=\"102.2\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"212.6\" y1=\"130\" x2=\"212.6\" y2=\"134\"/><text x=\"212.6\" y=\"143\" text-anchor=\"middle\">3</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">5</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"37.143\" x2=\"47\" y2=\"37.143\"/><text x=\"40\" y=\"41.143\" text-anchor=\"end\">1</text><path d=\"M47 37.143 L50.45 48.054 L53.9 57.683 L57.35 66.18 L60.8 73.679 L64.25 80.297 L67.7 86.137 L71.15 91.291 L74.6 95.84 L78.05 99.854 L81.5 103.396 L84.95 106.522 L88.4 109.281 L91.85 111.715 L95.3 113.864 L98.75 115.76 L102.2 117.433 L105.65 118.91 L109.1 120.213 L112.55 121.363 L116 122.378 L119.45 123.273 L122.9 124.064 L126.35 124.761 L129.8 125.377 L133.25 125.92 L136.7 126.4 L140.15 126.823 L143.6 127.196 L147.05 127.525 L150.5 127.816 L153.95 128.073 L157.4 128.299 L160.85 128.499 L164.3 128.675 L167.75 128.831 L171.2 128.968 L174.65 129.09 L178.1 129.197 L181.55 129.291 L185 129.374 L188.45 129.448 L191.9 129.513 L195.35 129.57 L198.8 129.621 L202.25 129.665 L205.7 129.704 L209.15 129.739 L212.6 129.77 L216.05 129.797 L219.5 129.821 L222.95 129.842 L226.4 129.86 L229.85 129.877 L233.3 129.891 L236.75 129.904 L240.2 129.915 L243.65 129.925 L247.1 129.934 L250.55 129.942 L254 129.949 L257.45 129.955 L260.9 129.96 L264.35 129.965 L267.8 129.969 L271.25 129.973 L274.7 129.976 L278.15 129.979 L281.6 129.981 L285.05 129.983 L288.5 129.985 L291.95 129.987 L295.4 129.989 L298.85 129.99 L302.3 129.991 L305.75 129.992 L309.2 129.993 L312.65 129.994 L316.1 129.995 L319.55 129.995 L323 129.996\"/><path d=\"M47 130 L50.45 127.635 L53.9 121.651 L57.35 113.421 L60.8 103.99 L64.25 94.135 L67.7 84.423 L71.15 75.254 L74.6 66.897 L78.05 59.52 L81.5 53.211 L84.95 48.004 L88.4 43.884 L91.85 40.809 L95.3 38.714 L98.75 37.521 L102.2 37.143 L105.65 37.49 L109.1 38.474 L112.55 40.004 L116 41.999 L119.45 44.379 L122.9 47.072 L126.35 50.012 L129.8 53.139 L133.25 56.401 L136.7 59.749 L140.15 63.143 L143.6 66.547 L147.05 69.932 L150.5 73.271 L153.95 76.544 L157.4 79.733 L160.85 82.823 L164.3 85.805 L167.75 88.67 L171.2 91.413 L174.65 94.029 L178.1 96.516 L181.55 98.875 L185 101.106 L188.45 103.21 L191.9 105.191 L195.35 107.051 L198.8 108.794 L202.25 110.426 L205.7 111.95 L209.15 113.37 L212.6 114.693 L216.05 115.923 L219.5 117.065 L222.95 118.124 L226.4 119.104 L229.85 120.011 L233.3 120.849 L236.75 121.622 L240.2 122.336 L243.65 122.992 L247.1 123.597 L250.55 124.153 L254 124.663 L257.45 125.132 L260.9 125.562 L264.35 125.956 L267.8 126.317 L271.25 126.648 L274.7 126.95 L278.15 127.226 L281.6 127.478 L285.05 127.709 L288.5 127.919 L291.95 128.111 L295.4 128.285 L298.85 128.444 L302.3 128.589 L305.75 128.721 L309.2 128.841 L312.65 128.95 L316.1 129.049 L319.55 129.139 L323 129.221\" class=\"accent\"/><circle cx=\"102.2\" cy=\"37.143\" r=\"2.5\" class=\"fill-warn\"/><text x=\"138.2\" y=\"31.143\" text-anchor=\"middle\">radial peak</text><text x=\"265.04\" y=\"63.143\" text-anchor=\"middle\">density</text><text x=\"265.04\" y=\"42.714\" text-anchor=\"middle\">radial P</text><line x1=\"227\" y1=\"41\" x2=\"243\" y2=\"41\" class=\"accent\"/><line x1=\"227\" y1=\"61\" x2=\"243\" y2=\"61\"/>"
  ],
  [
   "Hydrogenic radial peaks of 2s",
   "2s radial nodes and two peaks",
   "pc_pc-found-twoS",
   "Exact hydrogenic shape P(x)∝x²(2−x)²exp(−x), normalized to its outer peak. Node at x=2.",
   "Is the zero at origin a radial node?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">x = Zr/a₀</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Normalized radial P</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"97.182\" y1=\"130\" x2=\"97.182\" y2=\"134\"/><text x=\"97.182\" y=\"143\" text-anchor=\"middle\">2</text><line x1=\"178.376\" y1=\"130\" x2=\"178.376\" y2=\"134\"/><text x=\"178.376\" y=\"143\" text-anchor=\"middle\">5.24</text><line x1=\"297.909\" y1=\"130\" x2=\"297.909\" y2=\"134\"/><text x=\"297.909\" y=\"143\" text-anchor=\"middle\">10</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"38.772\" x2=\"47\" y2=\"38.772\"/><text x=\"40\" y=\"42.772\" text-anchor=\"end\">1</text><path d=\"M47 130 L48.255 129.46 L49.509 128.049 L50.764 126.042 L52.018 123.664 L53.273 121.099 L54.527 118.494 L55.782 115.966 L57.036 113.605 L58.291 111.476 L59.545 109.627 L60.8 108.088 L62.055 106.876 L63.309 105.996 L64.564 105.444 L65.818 105.209 L67.073 105.272 L68.327 105.613 L69.582 106.205 L70.836 107.021 L72.091 108.032 L73.345 109.208 L74.6 110.518 L75.855 111.934 L77.109 113.424 L78.364 114.963 L79.618 116.523 L80.873 118.08 L82.127 119.61 L83.382 121.091 L84.636 122.505 L85.891 123.834 L87.145 125.062 L88.4 126.175 L89.655 127.163 L90.909 128.014 L92.164 128.721 L93.418 129.277 L94.673 129.678 L95.927 129.919 L97.182 130 L98.436 129.919 L99.691 129.678 L100.945 129.277 L102.2 128.719 L103.455 128.009 L104.709 127.15 L105.964 126.147 L107.218 125.008 L108.473 123.737 L109.727 122.341 L110.982 120.829 L112.236 119.207 L113.491 117.483 L114.745 115.665 L116 113.761 L117.255 111.78 L118.509 109.729 L119.764 107.618 L121.018 105.453 L122.273 103.243 L123.527 100.996 L124.782 98.719 L126.036 96.421 L127.291 94.108 L128.545 91.787 L129.8 89.466 L131.055 87.15 L132.309 84.847 L133.564 82.561 L134.818 80.299 L136.073 78.066 L137.327 75.867 L138.582 73.707 L139.836 71.59 L141.091 69.52 L142.345 67.501 L143.6 65.537 L144.855 63.631 L146.109 61.785 L147.364 60.003 L148.618 58.286 L149.873 56.637 L151.127 55.057 L152.382 53.549 L153.636 52.112 L154.891 50.749 L156.145 49.46 L157.4 48.246 L158.655 47.107 L159.909 46.043 L161.164 45.054 L162.418 44.141 L163.673 43.303 L164.927 42.538 L166.182 41.848 L167.436 41.231 L168.691 40.685 L169.945 40.211 L171.2 39.807 L172.455 39.471 L173.709 39.203 L174.964 39 L176.218 38.863 L177.473 38.788 L178.727 38.774 L179.982 38.821 L181.236 38.925 L182.491 39.085 L183.745 39.301 L185 39.568 L186.255 39.887 L187.509 40.255 L188.764 40.67 L190.018 41.131 L191.273 41.634 L192.527 42.18 L193.782 42.765 L195.036 43.389 L196.291 44.048 L197.545 44.742 L198.8 45.469 L200.055 46.226 L201.309 47.012 L202.564 47.826 L203.818 48.665 L205.073 49.529 L206.327 50.414 L207.582 51.321 L208.836 52.247 L210.091 53.19 L211.345 54.15 L212.6 55.125 L213.855 56.113 L215.109 57.113 L216.364 58.124 L217.618 59.144 L218.873 60.173 L220.127 61.208 L221.382 62.25 L222.636 63.296 L223.891 64.346 L225.145 65.398 L226.4 66.452 L227.655 67.507 L228.909 68.562 L230.164 69.615 L231.418 70.667 L232.673 71.716 L233.927 72.761 L235.182 73.802 L236.436 74.839 L237.691 75.869 L238.945 76.894 L240.2 77.912 L241.455 78.922 L242.709 79.924 L243.964 80.919 L245.218 81.904 L246.473 82.88 L247.727 83.846 L248.982 84.803 L250.236 85.749 L251.491 86.684 L252.745 87.609 L254 88.522 L255.255 89.424 L256.509 90.314 L257.764 91.192 L259.018 92.058 L260.273 92.911 L261.527 93.753 L262.782 94.581 L264.036 95.398 L265.291 96.201 L266.545 96.992 L267.8 97.769 L269.055 98.534 L270.309 99.286 L271.564 100.025 L272.818 100.751 L274.073 101.464 L275.327 102.165 L276.582 102.852 L277.836 103.527 L279.091 104.188 L280.345 104.838 L281.6 105.474 L282.855 106.098 L284.109 106.71 L285.364 107.309 L286.618 107.896 L287.873 108.471 L289.127 109.034 L290.382 109.585 L291.636 110.124 L292.891 110.652 L294.145 111.168 L295.4 111.673 L296.655 112.167 L297.909 112.649 L299.164 113.121 L300.418 113.582 L301.673 114.033 L302.927 114.472 L304.182 114.902 L305.436 115.322 L306.691 115.731 L307.945 116.131 L309.2 116.521 L310.455 116.902 L311.709 117.274 L312.964 117.636 L314.218 117.989 L315.473 118.334 L316.727 118.67 L317.982 118.997 L319.236 119.316 L320.491 119.627 L321.745 119.93 L323 120.225\" class=\"accent\"/><line x1=\"97.182\" y1=\"130\" x2=\"97.182\" y2=\"58.842\" class=\"gridline\"/><circle cx=\"97.182\" cy=\"130\" r=\"2.5\" class=\"fill-warn\"/><text x=\"97.182\" y=\"115\" text-anchor=\"middle\">node</text><circle cx=\"178.376\" cy=\"38.772\" r=\"2.5\" class=\"fill-warn\"/><text x=\"202.376\" y=\"31.772\" text-anchor=\"middle\">outer peak</text>"
  ],
  [
   "Hydrogenic radial probability peak of 2p",
   "2p radial probability maximum",
   "pc_pc-found-twoP",
   "Hydrogenic 2p radial P∝x⁴e⁻ˣ peaks at x=4. The distribution has no radial node at positive r.",
   "Which radius is most probable in 2p?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">x = Zr/a₀</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Normalized radial P</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"139\" y1=\"130\" x2=\"139\" y2=\"134\"/><text x=\"139\" y=\"143\" text-anchor=\"middle\">4</text><line x1=\"231\" y1=\"130\" x2=\"231\" y2=\"134\"/><text x=\"231\" y=\"143\" text-anchor=\"middle\">8</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">12</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"37.965\" x2=\"47\" y2=\"37.965\"/><text x=\"40\" y=\"41.965\" text-anchor=\"end\">1</text><path d=\"M47 130 L50.45 129.991 L53.9 129.882 L57.35 129.487 L60.8 128.604 L64.25 127.066 L67.7 124.764 L71.15 121.651 L74.6 117.741 L78.05 113.098 L81.5 107.827 L84.95 102.059 L88.4 95.939 L91.85 89.621 L95.3 83.253 L98.75 76.977 L102.2 70.921 L105.65 65.196 L109.1 59.894 L112.55 55.091 L116 50.842 L119.45 47.185 L122.9 44.143 L126.35 41.722 L129.8 39.917 L133.25 38.712 L136.7 38.082 L140.15 37.993 L143.6 38.409 L147.05 39.287 L150.5 40.583 L153.95 42.252 L157.4 44.248 L160.85 46.525 L164.3 49.04 L167.75 51.75 L171.2 54.616 L174.65 57.601 L178.1 60.671 L181.55 63.795 L185 66.943 L188.45 70.092 L191.9 73.219 L195.35 76.305 L198.8 79.333 L202.25 82.289 L205.7 85.161 L209.15 87.94 L212.6 90.618 L216.05 93.189 L219.5 95.65 L222.95 97.997 L226.4 100.23 L229.85 102.348 L233.3 104.352 L236.75 106.244 L240.2 108.025 L243.65 109.698 L247.1 111.267 L250.55 112.735 L254 114.107 L257.45 115.386 L260.9 116.576 L264.35 117.682 L267.8 118.709 L271.25 119.66 L274.7 120.539 L278.15 121.352 L281.6 122.102 L285.05 122.794 L288.5 123.43 L291.95 124.015 L295.4 124.552 L298.85 125.045 L302.3 125.497 L305.75 125.91 L309.2 126.288 L312.65 126.634 L316.1 126.949 L319.55 127.237 L323 127.499\" class=\"accent\"/><line x1=\"139\" y1=\"130\" x2=\"139\" y2=\"37.965\" class=\"gridline\"/><circle cx=\"139\" cy=\"37.965\" r=\"2.5\" class=\"fill-warn\"/><text x=\"197\" y=\"30.965\" text-anchor=\"middle\">peak</text>"
  ],
  [
   "Orbital phase versus probability",
   "p lobes and angular nodal plane",
   "pc_pc-found-angularnodes",
   "The lobes are opposite phases. The dashed central line is the cross-section of the yz nodal plane for pₓ.",
   "What does a lobe sign indicate, and is it electric charge?",
   "<ellipse cx=\"111\" cy=\"79\" rx=\"56\" ry=\"39\" class=\"fill-soft\"/><ellipse cx=\"229\" cy=\"79\" rx=\"56\" ry=\"39\" class=\"fill-warn\"/><line x1=\"170\" y1=\"14\" x2=\"170\" y2=\"147\" class=\"dash\"/><circle cx=\"170\" cy=\"79\" r=\"2\"/><text x=\"112\" y=\"83\" text-anchor=\"middle\">−</text><text x=\"228\" y=\"83\" text-anchor=\"middle\">+</text><text x=\"169\" y=\"16\" text-anchor=\"middle\">yz nodal plane</text><line x1=\"276\" y1=\"79\" x2=\"307\" y2=\"79\"/><line x1=\"307\" y1=\"79\" x2=\"327\" y2=\"79\"/><path d=\"M320 75L327 79L320 83\"/><text x=\"328\" y=\"71\" text-anchor=\"middle\">x</text><text x=\"169\" y=\"155\" text-anchor=\"middle\">Cross-section of pₓ orbital</text>"
  ],
  [
   "Node count and shell exclusion",
   "2s radial node section",
   "pc_pc-found-radialnode",
   "A spherical radial node appears as a circle in a central 2D section. The two sides of the node have opposite phase.",
   "How many radial and angular nodes are present in 2s?",
   "<circle cx=\"170\" cy=\"81\" r=\"66\" class=\"fill-soft\"/><circle cx=\"170\" cy=\"81\" r=\"28\" class=\"fill-warn\"/><circle cx=\"170\" cy=\"81\" r=\"28\" class=\"dash\"/><circle cx=\"170\" cy=\"81\" r=\"2\"/><text x=\"170\" y=\"85\" text-anchor=\"middle\">+</text><text x=\"213\" y=\"81\" text-anchor=\"middle\">−</text><line x1=\"198\" y1=\"81\" x2=\"274\" y2=\"49\"/><text x=\"279\" y=\"43\" text-anchor=\"start\">node at</text><text x=\"279\" y=\"57\" text-anchor=\"start\">x=2</text><text x=\"170\" y=\"155\" text-anchor=\"middle\">One spherical radial node</text>"
  ],
  [
   "Hydrogenic 2s wavefunction versus point density",
   "2s wavefunction changes sign",
   "pc_pc_tool_psi2s",
   "The signed ψ crosses zero at x=2; beyond, phase is negative.",
   "At which radius does the signed 2s function change phase?",
   "<path d=\"M40 20V140M40 105H305\"/><path d=\"M40.00 33.00 L42.60 39.94 L45.20 46.37 L47.80 52.32 L50.40 57.84 L53.00 62.94 L55.60 67.66 L58.20 72.02 L60.80 76.04 L63.40 79.75 L66.00 83.16 L68.60 86.31 L71.20 89.19 L73.80 91.84 L76.40 94.27 L79.00 96.50 L81.60 98.53 L84.20 100.38 L86.80 102.07 L89.40 103.61 L92.00 105.00 L94.60 106.26 L97.20 107.40 L99.80 108.42 L102.40 109.34 L105.00 110.16 L107.60 110.89 L110.20 111.53 L112.80 112.10 L115.40 112.60 L118.00 113.03 L120.60 113.41 L123.20 113.72 L125.80 113.99 L128.40 114.21 L131.00 114.38 L133.60 114.52 L136.20 114.62 L138.80 114.69 L141.40 114.73 L144.00 114.74 L146.60 114.73 L149.20 114.70 L151.80 114.64 L154.40 114.57 L157.00 114.49 L159.60 114.38 L162.20 114.27 L164.80 114.14 L167.40 114.01 L170.00 113.87 L172.60 113.71 L175.20 113.56 L177.80 113.39 L180.40 113.23 L183.00 113.05 L185.60 112.88 L188.20 112.70 L190.80 112.53 L193.40 112.35 L196.00 112.17 L198.60 111.99 L201.20 111.81 L203.80 111.63 L206.40 111.46 L209.00 111.28 L211.60 111.11 L214.20 110.94 L216.80 110.77 L219.40 110.60 L222.00 110.44 L224.60 110.27 L227.20 110.12 L229.80 109.96 L232.40 109.81 L235.00 109.66 L237.60 109.51 L240.20 109.37 L242.80 109.23 L245.40 109.09 L248.00 108.96 L250.60 108.83 L253.20 108.70 L255.80 108.58 L258.40 108.45 L261.00 108.34 L263.60 108.22 L266.20 108.11 L268.80 108.01 L271.40 107.90 L274.00 107.80 L276.60 107.70 L279.20 107.61 L281.80 107.51 L284.40 107.42 L287.00 107.34 L289.60 107.25 L292.20 107.17 L294.80 107.09 L297.40 107.01 L300.00 106.94\" class=\"accent\"/><path d=\"M92 20V140\" class=\"gridline\"/><circle cx=\"92\" cy=\"105\" r=\"4\" class=\"head\"/><text x=\"40\" y=\"151\" text-anchor=\"middle\">0</text><text x=\"92\" y=\"151\" text-anchor=\"middle\">2</text><text x=\"300\" y=\"151\" text-anchor=\"middle\">10</text><text x=\"174\" y=\"159\" text-anchor=\"middle\">x = Zr/a₀</text><text x=\"19\" y=\"20\" text-anchor=\"middle\">ψ</text><text x=\"114\" y=\"84\" text-anchor=\"middle\">node</text><text x=\"177\" y=\"130\" text-anchor=\"middle\">negative phase</text>"
  ],
  [
   "Hydrogenic 2s wavefunction versus point density",
   "2s point probability density",
   "pc_pc_tool_density2s",
   "Density is nonnegative, zero at x=2, and differs from shell probability.",
   "Why is there no negative region in |ψ|²?",
   "<path d=\"M40 16V128H305\"/><path d=\"M40.00 26.00 L42.60 44.71 L45.20 60.36 L47.80 73.41 L50.40 84.24 L53.00 93.20 L55.60 100.57 L58.20 106.60 L60.80 111.50 L63.40 115.46 L66.00 118.62 L68.60 121.12 L71.20 123.08 L73.80 124.59 L76.40 125.74 L79.00 126.58 L81.60 127.18 L84.20 127.58 L86.80 127.83 L89.40 127.96 L92.00 128.00 L94.60 127.97 L97.20 127.89 L99.80 127.77 L102.40 127.63 L105.00 127.48 L107.60 127.32 L110.20 127.16 L112.80 127.01 L115.40 126.86 L118.00 126.73 L120.60 126.61 L123.20 126.50 L125.80 126.41 L128.40 126.33 L131.00 126.27 L133.60 126.22 L136.20 126.18 L138.80 126.15 L141.40 126.14 L144.00 126.13 L146.60 126.14 L149.20 126.15 L151.80 126.17 L154.40 126.20 L157.00 126.23 L159.60 126.27 L162.20 126.31 L164.80 126.35 L167.40 126.40 L170.00 126.45 L172.60 126.51 L175.20 126.56 L177.80 126.61 L180.40 126.67 L183.00 126.72 L185.60 126.78 L188.20 126.83 L190.80 126.89 L193.40 126.94 L196.00 126.99 L198.60 127.04 L201.20 127.09 L203.80 127.13 L206.40 127.18 L209.00 127.22 L211.60 127.27 L214.20 127.31 L216.80 127.35 L219.40 127.38 L222.00 127.42 L224.60 127.45 L227.20 127.49 L229.80 127.52 L232.40 127.55 L235.00 127.57 L237.60 127.60 L240.20 127.62 L242.80 127.65 L245.40 127.67 L248.00 127.69 L250.60 127.71 L253.20 127.73 L255.80 127.75 L258.40 127.77 L261.00 127.78 L263.60 127.80 L266.20 127.81 L268.80 127.82 L271.40 127.83 L274.00 127.85 L276.60 127.86 L279.20 127.87 L281.80 127.88 L284.40 127.88 L287.00 127.89 L289.60 127.90 L292.20 127.91 L294.80 127.91 L297.40 127.92 L300.00 127.93\" class=\"accent\"/><path d=\"M92 16V128\" class=\"gridline\"/><circle cx=\"92\" cy=\"128\" r=\"4\" class=\"head\"/><text x=\"40\" y=\"143\" text-anchor=\"middle\">0</text><text x=\"92\" y=\"143\" text-anchor=\"middle\">2</text><text x=\"300\" y=\"143\" text-anchor=\"middle\">10</text><text x=\"174\" y=\"159\" text-anchor=\"middle\">x = Zr/a₀</text><text x=\"19\" y=\"15\" text-anchor=\"middle\">|ψ|²</text><text x=\"110\" y=\"111\" text-anchor=\"middle\">node</text><text x=\"185\" y=\"108\" text-anchor=\"middle\">outer peak</text><path d=\"M172 109L145 126\" class=\"dash\"/>"
  ],
  [
   "Shapes of the three real p orbitals",
   "px · nodal yz plane",
   "pc_pc_tool_p_x",
   "Opposite lobes are opposite phases; nodal plane is perpendicular to the orbital axis.",
   "Which nodal plane belongs to px?",
   "<path d=\"M40 83H300M170 13V153\" class=\"dash\"/><ellipse cx=\"130\" cy=\"83\" rx=\"31\" ry=\"15\" transform=\"rotate(0 130 83)\" class=\"fill-soft\"/><ellipse cx=\"210\" cy=\"83\" rx=\"31\" ry=\"15\" transform=\"rotate(0 210 83)\" class=\"fill-warn\"/><text x=\"130\" y=\"76\" text-anchor=\"middle\">−</text><text x=\"210\" y=\"76\" text-anchor=\"middle\">+</text><circle cx=\"170\" cy=\"83\" r=\"2\" class=\"head-ink\"/><text x=\"311\" y=\"87\" text-anchor=\"middle\">x</text><text x=\"181\" y=\"16\" text-anchor=\"middle\">y</text><text x=\"170\" y=\"158\" text-anchor=\"middle\">node through nucleus</text>"
  ],
  [
   "Shapes of the three real p orbitals",
   "py · nodal xz plane",
   "pc_pc_tool_p_y",
   "Opposite lobes are opposite phases; nodal plane is perpendicular to the orbital axis.",
   "Which nodal plane belongs to py?",
   "<path d=\"M40 83H300M170 13V153\" class=\"dash\"/><ellipse cx=\"130\" cy=\"83\" rx=\"31\" ry=\"15\" transform=\"rotate(0 130 83)\" class=\"fill-soft\"/><ellipse cx=\"210\" cy=\"83\" rx=\"31\" ry=\"15\" transform=\"rotate(0 210 83)\" class=\"fill-warn\"/><text x=\"130\" y=\"76\" text-anchor=\"middle\">−</text><text x=\"210\" y=\"76\" text-anchor=\"middle\">+</text><circle cx=\"170\" cy=\"83\" r=\"2\" class=\"head-ink\"/><text x=\"311\" y=\"87\" text-anchor=\"middle\">y</text><text x=\"181\" y=\"16\" text-anchor=\"middle\">z</text><text x=\"170\" y=\"158\" text-anchor=\"middle\">node through nucleus</text>"
  ],
  [
   "Shapes of the three real p orbitals",
   "pz · nodal xy plane",
   "pc_pc_tool_p_z",
   "Opposite lobes are opposite phases; nodal plane is perpendicular to the orbital axis.",
   "Which nodal plane belongs to pz?",
   "<path d=\"M40 83H300M170 13V153\" class=\"dash\"/><ellipse cx=\"130\" cy=\"83\" rx=\"31\" ry=\"15\" transform=\"rotate(0 130 83)\" class=\"fill-soft\"/><ellipse cx=\"210\" cy=\"83\" rx=\"31\" ry=\"15\" transform=\"rotate(0 210 83)\" class=\"fill-warn\"/><text x=\"130\" y=\"76\" text-anchor=\"middle\">−</text><text x=\"210\" y=\"76\" text-anchor=\"middle\">+</text><circle cx=\"170\" cy=\"83\" r=\"2\" class=\"head-ink\"/><text x=\"311\" y=\"87\" text-anchor=\"middle\">z</text><text x=\"181\" y=\"16\" text-anchor=\"middle\">x</text><text x=\"170\" y=\"158\" text-anchor=\"middle\">node through nucleus</text>"
  ],
  [
   "Shapes of the four cloverleaf d orbitals",
   "dxy orbital",
   "pc_pc_tool_orb_dxy",
   "Nodal planes xz and yz.",
   "Where are the lobes and angular nodes?",
   "<path d=\"M40 77H300M170 13V145\" class=\"dash\"/><text x=\"311\" y=\"81\" text-anchor=\"middle\">x</text><text x=\"194\" y=\"16\" text-anchor=\"middle\">y</text><ellipse cx=\"198.28\" cy=\"105.28\" rx=\"27\" ry=\"13\" transform=\"rotate(45 198.28 105.28)\" class=\"fill-warn\"/><text x=\"198.28\" y=\"109.28\" text-anchor=\"middle\">+</text><ellipse cx=\"141.72\" cy=\"105.28\" rx=\"27\" ry=\"13\" transform=\"rotate(135 141.72 105.28)\" class=\"fill-soft\"/><text x=\"141.72\" y=\"109.28\" text-anchor=\"middle\">−</text><ellipse cx=\"141.72\" cy=\"48.72\" rx=\"27\" ry=\"13\" transform=\"rotate(225 141.72 48.72)\" class=\"fill-warn\"/><text x=\"141.72\" y=\"52.72\" text-anchor=\"middle\">+</text><ellipse cx=\"198.28\" cy=\"48.72\" rx=\"27\" ry=\"13\" transform=\"rotate(315 198.28 48.72)\" class=\"fill-soft\"/><text x=\"198.28\" y=\"52.72\" text-anchor=\"middle\">−</text><circle cx=\"170\" cy=\"77\" r=\"3\" class=\"head-ink\"/><text x=\"170\" y=\"159\" text-anchor=\"middle\">phase alternates between lobes</text>"
  ],
  [
   "Shapes of the four cloverleaf d orbitals",
   "dxz orbital",
   "pc_pc_tool_orb_dxz",
   "Nodal planes xy and yz.",
   "Where are the lobes and angular nodes?",
   "<path d=\"M40 77H300M170 13V145\" class=\"dash\"/><text x=\"311\" y=\"81\" text-anchor=\"middle\">x</text><text x=\"194\" y=\"16\" text-anchor=\"middle\">z</text><ellipse cx=\"198.28\" cy=\"105.28\" rx=\"27\" ry=\"13\" transform=\"rotate(45 198.28 105.28)\" class=\"fill-warn\"/><text x=\"198.28\" y=\"109.28\" text-anchor=\"middle\">+</text><ellipse cx=\"141.72\" cy=\"105.28\" rx=\"27\" ry=\"13\" transform=\"rotate(135 141.72 105.28)\" class=\"fill-soft\"/><text x=\"141.72\" y=\"109.28\" text-anchor=\"middle\">−</text><ellipse cx=\"141.72\" cy=\"48.72\" rx=\"27\" ry=\"13\" transform=\"rotate(225 141.72 48.72)\" class=\"fill-warn\"/><text x=\"141.72\" y=\"52.72\" text-anchor=\"middle\">+</text><ellipse cx=\"198.28\" cy=\"48.72\" rx=\"27\" ry=\"13\" transform=\"rotate(315 198.28 48.72)\" class=\"fill-soft\"/><text x=\"198.28\" y=\"52.72\" text-anchor=\"middle\">−</text><circle cx=\"170\" cy=\"77\" r=\"3\" class=\"head-ink\"/><text x=\"170\" y=\"159\" text-anchor=\"middle\">phase alternates between lobes</text>"
  ],
  [
   "Shapes of the four cloverleaf d orbitals",
   "dyz orbital",
   "pc_pc_tool_orb_dyz",
   "Nodal planes xy and xz.",
   "Where are the lobes and angular nodes?",
   "<path d=\"M40 77H300M170 13V145\" class=\"dash\"/><text x=\"311\" y=\"81\" text-anchor=\"middle\">y</text><text x=\"194\" y=\"16\" text-anchor=\"middle\">z</text><ellipse cx=\"198.28\" cy=\"105.28\" rx=\"27\" ry=\"13\" transform=\"rotate(45 198.28 105.28)\" class=\"fill-warn\"/><text x=\"198.28\" y=\"109.28\" text-anchor=\"middle\">+</text><ellipse cx=\"141.72\" cy=\"105.28\" rx=\"27\" ry=\"13\" transform=\"rotate(135 141.72 105.28)\" class=\"fill-soft\"/><text x=\"141.72\" y=\"109.28\" text-anchor=\"middle\">−</text><ellipse cx=\"141.72\" cy=\"48.72\" rx=\"27\" ry=\"13\" transform=\"rotate(225 141.72 48.72)\" class=\"fill-warn\"/><text x=\"141.72\" y=\"52.72\" text-anchor=\"middle\">+</text><ellipse cx=\"198.28\" cy=\"48.72\" rx=\"27\" ry=\"13\" transform=\"rotate(315 198.28 48.72)\" class=\"fill-soft\"/><text x=\"198.28\" y=\"52.72\" text-anchor=\"middle\">−</text><circle cx=\"170\" cy=\"77\" r=\"3\" class=\"head-ink\"/><text x=\"170\" y=\"159\" text-anchor=\"middle\">phase alternates between lobes</text>"
  ],
  [
   "Shapes of the four cloverleaf d orbitals",
   "dx²−y² orbital",
   "pc_pc_tool_orb_dx²−y²",
   "Nodal planes x=±y.",
   "Where are the lobes and angular nodes?",
   "<path d=\"M40 77H300M170 13V145\" class=\"dash\"/><text x=\"311\" y=\"81\" text-anchor=\"middle\">x</text><text x=\"194\" y=\"16\" text-anchor=\"middle\">y</text><ellipse cx=\"210.00\" cy=\"77.00\" rx=\"27\" ry=\"13\" transform=\"rotate(0 210.00 77.00)\" class=\"fill-warn\"/><text x=\"210.0\" y=\"70.0\" text-anchor=\"middle\">+</text><ellipse cx=\"170.00\" cy=\"117.00\" rx=\"27\" ry=\"13\" transform=\"rotate(90 170.00 117.00)\" class=\"fill-soft\"/><text x=\"178.0\" y=\"121.0\" text-anchor=\"middle\">−</text><ellipse cx=\"130.00\" cy=\"77.00\" rx=\"27\" ry=\"13\" transform=\"rotate(180 130.00 77.00)\" class=\"fill-warn\"/><text x=\"130.0\" y=\"70.0\" text-anchor=\"middle\">+</text><ellipse cx=\"170.00\" cy=\"37.00\" rx=\"27\" ry=\"13\" transform=\"rotate(270 170.00 37.00)\" class=\"fill-soft\"/><text x=\"178.0\" y=\"41.0\" text-anchor=\"middle\">−</text><path d=\"M108 15L232 139M108 139L232 15\" class=\"gridline\"/><circle cx=\"170\" cy=\"77\" r=\"3\" class=\"head-ink\"/><text x=\"170\" y=\"159\" text-anchor=\"middle\">phase alternates between lobes</text>"
  ],
  [
   "Shape of d(z²) and angular nodal cones",
   "d(z²) sectional isosurface",
   "pc_pc_tool_dz2",
   "The equatorial torus has opposite sign to the pair of axial lobes.",
   "Are the axial lobes of d(z²) the same or opposite phase?",
   "<path d=\"M170 10V151M65 82H275\" class=\"dash\"/><path d=\"M170 82L101 32M170 82L239 32M170 82L101 132M170 82L239 132\" class=\"gridline\"/><ellipse cx=\"170\" cy=\"45\" rx=\"17\" ry=\"31\" class=\"fill-warn\"/><ellipse cx=\"170\" cy=\"119\" rx=\"17\" ry=\"31\" class=\"fill-warn\"/><ellipse cx=\"126\" cy=\"82\" rx=\"27\" ry=\"13\" class=\"fill-soft\"/><ellipse cx=\"214\" cy=\"82\" rx=\"27\" ry=\"13\" class=\"fill-soft\"/><text x=\"170\" y=\"48\" text-anchor=\"middle\">+</text><text x=\"170\" y=\"123\" text-anchor=\"middle\">+</text><text x=\"126\" y=\"86\" text-anchor=\"middle\">−</text><text x=\"214\" y=\"86\" text-anchor=\"middle\">−</text><text x=\"284\" y=\"85\" text-anchor=\"middle\">x</text><text x=\"181\" y=\"17\" text-anchor=\"middle\">z</text><text x=\"170\" y=\"159\" text-anchor=\"middle\">nodal cones shown dashed</text>"
  ]
 ],
 "Chemical thermodynamics": [
  [
   "Reversible linear pressure-volume path",
   "Linear path: trapezoid work area",
   "pc_pc-found-trapezoid",
   "For P linear in V, magnitude of expansion work is trapezium area; chemistry sign is negative.",
   "How can the work be found without integration?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Volume V</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Pressure P</text><line x1=\"102.2\" y1=\"130\" x2=\"102.2\" y2=\"134\"/><text x=\"102.2\" y=\"143\" text-anchor=\"middle\">V₁</text><line x1=\"267.8\" y1=\"130\" x2=\"267.8\" y2=\"134\"/><text x=\"267.8\" y=\"143\" text-anchor=\"middle\">V₂</text><line x1=\"43\" y1=\"104\" x2=\"47\" y2=\"104\"/><text x=\"40\" y=\"108\" text-anchor=\"end\">P₂</text><line x1=\"43\" y1=\"52\" x2=\"47\" y2=\"52\"/><text x=\"40\" y=\"56\" text-anchor=\"end\">P₁</text><path d=\"M102.2 52L267.8 104V130H102.2Z\" class=\"fill-soft\"/><line x1=\"102.2\" y1=\"52\" x2=\"267.8\" y2=\"104\" class=\"accent\"/><path d=\"M262.32 98.087L267.8 104L259.923 105.719\" class=\"accent\"/><text x=\"180\" y=\"118\" text-anchor=\"middle\">work area</text>"
  ],
  [
   "Cycle orientation and net work",
   "Clockwise PV cycle",
   "pc_pc-found-cycle",
   "Clockwise traversal means net work done by gas is the enclosed area.",
   "What is the chemistry-sign net work?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Volume V</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Pressure P</text><line x1=\"102.2\" y1=\"130\" x2=\"102.2\" y2=\"134\"/><text x=\"102.2\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"267.8\" y1=\"130\" x2=\"267.8\" y2=\"134\"/><text x=\"267.8\" y=\"143\" text-anchor=\"middle\">4</text><line x1=\"43\" y1=\"104\" x2=\"47\" y2=\"104\"/><text x=\"40\" y=\"108\" text-anchor=\"end\">1</text><line x1=\"43\" y1=\"52\" x2=\"47\" y2=\"52\"/><text x=\"40\" y=\"56\" text-anchor=\"end\">3</text><rect x=\"102.2\" y=\"52\" width=\"165.6\" height=\"52\" class=\"fill-soft\"/><line x1=\"102.2\" y1=\"52\" x2=\"267.8\" y2=\"52\" class=\"accent\"/><path d=\"M260.8 48L267.8 52L260.8 56\" class=\"accent\"/><line x1=\"267.8\" y1=\"52\" x2=\"267.8\" y2=\"104\" class=\"accent\"/><path d=\"M271.8 97L267.8 104L263.8 97\" class=\"accent\"/><line x1=\"267.8\" y1=\"104\" x2=\"102.2\" y2=\"104\" class=\"accent\"/><path d=\"M109.2 108L102.2 104L109.2 100\" class=\"accent\"/><line x1=\"102.2\" y1=\"104\" x2=\"102.2\" y2=\"52\" class=\"accent\"/><path d=\"M98.2 59L102.2 52L106.2 59\" class=\"accent\"/><text x=\"185\" y=\"83\" text-anchor=\"middle\">Wout = ΔPΔV</text>"
  ],
  [
   "Isochoric heating ideal gas",
   "Isochoric versus isobaric paths",
   "pc_pc-found-twoPaths",
   "Only vertical isochoric path has zero PV work; horizontal expansion work is negative on system.",
   "Which path does zero boundary work?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Volume V</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Pressure P</text><line x1=\"102.2\" y1=\"130\" x2=\"102.2\" y2=\"134\"/><text x=\"102.2\" y=\"143\" text-anchor=\"middle\">V₁</text><line x1=\"267.8\" y1=\"130\" x2=\"267.8\" y2=\"134\"/><text x=\"267.8\" y=\"143\" text-anchor=\"middle\">V₂</text><line x1=\"43\" y1=\"104\" x2=\"47\" y2=\"104\"/><text x=\"40\" y=\"108\" text-anchor=\"end\">P₁</text><line x1=\"43\" y1=\"52\" x2=\"47\" y2=\"52\"/><text x=\"40\" y=\"56\" text-anchor=\"end\">P₂</text><line x1=\"102.2\" y1=\"104\" x2=\"102.2\" y2=\"52\" class=\"accent\"/><path d=\"M98.2 59L102.2 52L106.2 59\" class=\"accent\"/><line x1=\"102.2\" y1=\"104\" x2=\"267.8\" y2=\"104\"/><path d=\"M260.8 100L267.8 104L260.8 108\"/><text x=\"110\" y=\"45\" text-anchor=\"start\">isochoric</text><text x=\"190\" y=\"96\" text-anchor=\"middle\">isobaric</text>"
  ],
  [
   "Adiabatic compression and expansion pressure law",
   "Adiabatic is steeper than isothermal",
   "pc_pc-found-adcurve",
   "Starting at the same point, reversible adiabatic expansion lowers T and P faster than isothermal expansion.",
   "Which curve is adiabatic and why?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">V / V₁</text><text x=\"45\" y=\"16\" text-anchor=\"start\">P / P₁</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"139\" y1=\"130\" x2=\"139\" y2=\"134\"/><text x=\"139\" y=\"143\" text-anchor=\"middle\">2</text><line x1=\"231\" y1=\"130\" x2=\"231\" y2=\"134\"/><text x=\"231\" y=\"143\" text-anchor=\"middle\">3</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">4</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"82.727\" x2=\"47\" y2=\"82.727\"/><text x=\"40\" y=\"86.727\" text-anchor=\"end\">0.5</text><line x1=\"43\" y1=\"35.455\" x2=\"47\" y2=\"35.455\"/><text x=\"40\" y=\"39.455\" text-anchor=\"end\">1</text><path d=\"M47 35.455 L50.45 38.872 L53.9 42.051 L57.35 45.015 L60.8 47.787 L64.25 50.383 L67.7 52.82 L71.15 55.113 L74.6 57.273 L78.05 59.312 L81.5 61.24 L84.95 63.065 L88.4 64.796 L91.85 66.44 L95.3 68.003 L98.75 69.491 L102.2 70.909 L105.65 72.262 L109.1 73.555 L112.55 74.791 L116 75.974 L119.45 77.107 L122.9 78.194 L126.35 79.237 L129.8 80.239 L133.25 81.202 L136.7 82.129 L140.15 83.021 L143.6 83.88 L147.05 84.709 L150.5 85.508 L153.95 86.28 L157.4 87.025 L160.85 87.745 L164.3 88.442 L167.75 89.115 L171.2 89.768 L174.65 90.4 L178.1 91.012 L181.55 91.606 L185 92.182 L188.45 92.741 L191.9 93.283 L195.35 93.81 L198.8 94.322 L202.25 94.82 L205.7 95.304 L209.15 95.775 L212.6 96.234 L216.05 96.68 L219.5 97.115 L222.95 97.538 L226.4 97.951 L229.85 98.353 L233.3 98.745 L236.75 99.128 L240.2 99.501 L243.65 99.866 L247.1 100.222 L250.55 100.57 L254 100.909 L257.45 101.241 L260.9 101.565 L264.35 101.882 L267.8 102.193 L271.25 102.496 L274.7 102.793 L278.15 103.083 L281.6 103.367 L285.05 103.646 L288.5 103.918 L291.95 104.186 L295.4 104.447 L298.85 104.704 L302.3 104.955 L305.75 105.201 L309.2 105.443 L312.65 105.68 L316.1 105.912 L319.55 106.14 L323 106.364\"/><path d=\"M47 35.455 L50.45 41.081 L53.9 46.191 L57.35 50.846 L60.8 55.101 L64.25 59.001 L67.7 62.586 L71.15 65.891 L74.6 68.943 L78.05 71.769 L81.5 74.392 L84.95 76.831 L88.4 79.103 L91.85 81.223 L95.3 83.206 L98.75 85.063 L102.2 86.804 L105.65 88.44 L109.1 89.979 L112.55 91.429 L116 92.797 L119.45 94.089 L122.9 95.31 L126.35 96.466 L129.8 97.562 L133.25 98.602 L136.7 99.589 L140.15 100.528 L143.6 101.421 L147.05 102.271 L150.5 103.082 L153.95 103.855 L157.4 104.594 L160.85 105.3 L164.3 105.975 L167.75 106.62 L171.2 107.239 L174.65 107.832 L178.1 108.4 L181.55 108.945 L185 109.469 L188.45 109.972 L191.9 110.456 L195.35 110.921 L198.8 111.369 L202.25 111.8 L205.7 112.216 L209.15 112.617 L212.6 113.003 L216.05 113.376 L219.5 113.735 L222.95 114.083 L226.4 114.419 L229.85 114.743 L233.3 115.057 L236.75 115.361 L240.2 115.655 L243.65 115.939 L247.1 116.215 L250.55 116.482 L254 116.741 L257.45 116.992 L260.9 117.236 L264.35 117.472 L267.8 117.702 L271.25 117.925 L274.7 118.141 L278.15 118.351 L281.6 118.556 L285.05 118.754 L288.5 118.947 L291.95 119.135 L295.4 119.318 L298.85 119.496 L302.3 119.67 L305.75 119.839 L309.2 120.003 L312.65 120.163 L316.1 120.319 L319.55 120.471 L323 120.62\" class=\"accent\"/><text x=\"269.64\" y=\"49.636\" text-anchor=\"middle\">isothermal</text><text x=\"269.64\" y=\"68.545\" text-anchor=\"middle\">adiabatic</text><line x1=\"219\" y1=\"47\" x2=\"235\" y2=\"47\"/><line x1=\"219\" y1=\"66\" x2=\"235\" y2=\"66\" class=\"accent\"/>"
  ],
  [
   "Reversible versus one-step isothermal work",
   "Work from same endpoints",
   "pc_pc-found-onevsrev",
   "Reversible isothermal work has area under P=nRT/V; fixed final external pressure work is the lower rectangle.",
   "Why is reversible expansion output greater?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">V / Vᵢ</text><text x=\"45\" y=\"16\" text-anchor=\"start\">P / Pᵢ</text><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"185\" y1=\"130\" x2=\"185\" y2=\"134\"/><text x=\"185\" y=\"143\" text-anchor=\"middle\">1.5</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">2</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"82.727\" x2=\"47\" y2=\"82.727\"/><text x=\"40\" y=\"86.727\" text-anchor=\"end\">0.5</text><line x1=\"43\" y1=\"35.455\" x2=\"47\" y2=\"35.455\"/><text x=\"40\" y=\"39.455\" text-anchor=\"end\">1</text><path d=\"M47 35.455 L50.45 36.622 L53.9 37.761 L57.35 38.872 L60.8 39.957 L64.25 41.016 L67.7 42.051 L71.15 43.062 L74.6 44.05 L78.05 45.015 L81.5 45.96 L84.95 46.883 L88.4 47.787 L91.85 48.671 L95.3 49.536 L98.75 50.383 L102.2 51.212 L105.65 52.024 L109.1 52.82 L112.55 53.6 L116 54.364 L119.45 55.113 L122.9 55.847 L126.35 56.567 L129.8 57.273 L133.25 57.965 L136.7 58.645 L140.15 59.312 L143.6 59.966 L147.05 60.609 L150.5 61.24 L153.95 61.859 L157.4 62.468 L160.85 63.065 L164.3 63.652 L167.75 64.229 L171.2 64.796 L174.65 65.354 L178.1 65.901 L181.55 66.44 L185 66.97 L188.45 67.491 L191.9 68.003 L195.35 68.507 L198.8 69.003 L202.25 69.491 L205.7 69.971 L209.15 70.444 L212.6 70.909 L216.05 71.367 L219.5 71.818 L222.95 72.262 L226.4 72.7 L229.85 73.131 L233.3 73.555 L236.75 73.973 L240.2 74.385 L243.65 74.791 L247.1 75.191 L250.55 75.585 L254 75.974 L257.45 76.357 L260.9 76.735 L264.35 77.107 L267.8 77.475 L271.25 77.837 L274.7 78.194 L278.15 78.547 L281.6 78.894 L285.05 79.237 L288.5 79.576 L291.95 79.91 L295.4 80.239 L298.85 80.564 L302.3 80.885 L305.75 81.202 L309.2 81.515 L312.65 81.824 L316.1 82.129 L319.55 82.43 L323 82.727\" class=\"accent\"/><rect x=\"47\" y=\"82.727\" width=\"276\" height=\"47.273\" class=\"fill-soft\"/><text x=\"180\" y=\"110\" text-anchor=\"middle\">one-step area</text><text x=\"170\" y=\"45\" text-anchor=\"middle\">reversible curve</text>"
  ],
  [
   "Phase change calorimetry and plateau",
   "Heating curve including fusion",
   "pc_pc-found-heating",
   "A pure substance at constant pressure takes up latent heat during fusion without raising temperature. Segment slopes inversely track heat capacity.",
   "Where does added heat change only phase fraction?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Heat supplied (scaled)</text><text x=\"45\" y=\"16\" text-anchor=\"start\">Temperature</text><line x1=\"47\" y1=\"100.286\" x2=\"323\" y2=\"100.286\" class=\"gridline\"/><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"102.2\" y1=\"130\" x2=\"102.2\" y2=\"134\"/><text x=\"102.2\" y=\"143\" text-anchor=\"middle\">q₁</text><line x1=\"240.2\" y1=\"130\" x2=\"240.2\" y2=\"134\"/><text x=\"240.2\" y=\"143\" text-anchor=\"middle\">q₂</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">q₃</text><line x1=\"43\" y1=\"100.286\" x2=\"47\" y2=\"100.286\"/><text x=\"40\" y=\"104.286\" text-anchor=\"end\">Tₘ</text><path d=\"M47 122.571 L102.2 100.286 L240.2 100.286 L323 33.429\" class=\"accent\"/><text x=\"63.56\" y=\"88.4\" text-anchor=\"start\">solid</text><text x=\"171.2\" y=\"89.886\" text-anchor=\"middle\">fusion</text><text x=\"311.96\" y=\"70.571\" text-anchor=\"end\">liquid</text>"
  ],
  [
   "Thermal equilibrium by energy balance",
   "Two bodies: common final temperature",
   "pc_pc-found-balance",
   "For equal constant heat capacities at 300 and 500 K in isolation, final temperature 400 K. Heat gained equals heat lost.",
   "If hot object has twice heat capacity, will final T be above or below 400 K?",
   "<rect x=\"14\" y=\"25\" width=\"106\" height=\"57\" class=\"fill-soft\"/><text x=\"67\" y=\"50\" text-anchor=\"middle\">300 K</text><text x=\"67\" y=\"68\" text-anchor=\"middle\">cold, C</text><rect x=\"220\" y=\"25\" width=\"106\" height=\"57\" class=\"fill-warn\"/><text x=\"273\" y=\"50\" text-anchor=\"middle\">500 K</text><text x=\"273\" y=\"68\" text-anchor=\"middle\">hot, C</text><line x1=\"216\" y1=\"52\" x2=\"124\" y2=\"52\" class=\"accent\"/><path d=\"M131 56L124 52L131 48\" class=\"accent\"/><text x=\"170\" y=\"40\" text-anchor=\"middle\">heat</text><line x1=\"67\" y1=\"87\" x2=\"153\" y2=\"113\"/><path d=\"M147.457 107.145L153 113L145.142 114.803\"/><line x1=\"273\" y1=\"87\" x2=\"187\" y2=\"113\"/><path d=\"M194.858 114.803L187 113L192.543 107.145\"/><rect x=\"109\" y=\"115\" width=\"122\" height=\"38\" class=\"fill-soft\"/><text x=\"170\" y=\"130\" text-anchor=\"middle\">400 K</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">equilibrium</text>"
  ],
  [
   "Entropy of heat transfer between reservoirs",
   "Entropy gain greater than loss",
   "pc_pc-found-entropytransfer",
   "Example Q=600 J flows from 600 K to 300 K: hot ΔS=−1 J/K, cold +2 J/K, total +1 J/K.",
   "Which reservoir has the larger entropy change magnitude?",
   "<rect x=\"16\" y=\"17\" width=\"120\" height=\"67\" class=\"fill-warn\"/><text x=\"76\" y=\"38\" text-anchor=\"middle\">Hot: 600 K</text><text x=\"76\" y=\"59\" text-anchor=\"middle\">ΔS = −1 J/K</text><rect x=\"204\" y=\"17\" width=\"120\" height=\"67\" class=\"fill-soft\"/><text x=\"264\" y=\"38\" text-anchor=\"middle\">Cold: 300 K</text><text x=\"264\" y=\"59\" text-anchor=\"middle\">ΔS = +2 J/K</text><line x1=\"138\" y1=\"50\" x2=\"202\" y2=\"50\" class=\"accent\"/><path d=\"M195 46L202 50L195 54\" class=\"accent\"/><text x=\"170\" y=\"35\" text-anchor=\"middle\">600 J</text><text x=\"170\" y=\"121\" text-anchor=\"middle\">Total ΔS = +1 J/K</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">Spontaneous transfer</text>"
  ],
  [
   "Entropy of mixing distinguishable gases",
   "Ideal gas mixing in an isolated vessel",
   "pc_pc-found-mixgas",
   "Distinct ideal gases expand into each other. At equal initial T,P, removing a partition gives positive mixing entropy and zero enthalpy change.",
   "Why does removing a partition between identical gases give no mixing entropy?",
   "<rect x=\"10\" y=\"25\" width=\"140\" height=\"100\"/><line x1=\"80\" y1=\"25\" x2=\"80\" y2=\"125\" class=\"dash\"/><circle cx=\"24\" cy=\"44\" r=\"5\" class=\"fill-soft\"/><circle cx=\"57\" cy=\"68\" r=\"5\" class=\"fill-soft\"/><circle cx=\"33\" cy=\"101\" r=\"5\" class=\"fill-soft\"/><circle cx=\"68\" cy=\"111\" r=\"5\" class=\"fill-soft\"/><circle cx=\"95\" cy=\"41\" r=\"5\" class=\"fill-warn\"/><circle cx=\"132\" cy=\"67\" r=\"5\" class=\"fill-warn\"/><circle cx=\"101\" cy=\"97\" r=\"5\" class=\"fill-warn\"/><circle cx=\"137\" cy=\"112\" r=\"5\" class=\"fill-warn\"/><line x1=\"155\" y1=\"73\" x2=\"184\" y2=\"73\" class=\"accent\"/><path d=\"M177 69L184 73L177 77\" class=\"accent\"/><rect x=\"190\" y=\"25\" width=\"140\" height=\"100\"/><circle cx=\"206\" cy=\"45\" r=\"5\" class=\"fill-soft\"/><circle cx=\"260\" cy=\"44\" r=\"5\" class=\"fill-warn\"/><circle cx=\"315\" cy=\"46\" r=\"5\" class=\"fill-soft\"/><circle cx=\"240\" cy=\"70\" r=\"5\" class=\"fill-warn\"/><circle cx=\"289\" cy=\"76\" r=\"5\" class=\"fill-soft\"/><circle cx=\"209\" cy=\"108\" r=\"5\" class=\"fill-warn\"/><circle cx=\"260\" cy=\"110\" r=\"5\" class=\"fill-soft\"/><circle cx=\"312\" cy=\"112\" r=\"5\" class=\"fill-warn\"/><text x=\"80\" y=\"148\" text-anchor=\"middle\">separated</text><text x=\"260\" y=\"148\" text-anchor=\"middle\">mixed</text>"
  ],
  [
   "Equilibrium link to standard Gibbs energy",
   "Reaction driving force vs Q/K",
   "pc_pc-found-gibbsq",
   "ΔrG/RT=ln(Q/K). Forward favorable left of equilibrium, reverse favorable right.",
   "Where does ΔrG vanish?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">Q / K</text><text x=\"45\" y=\"16\" text-anchor=\"start\">ΔrG / RT</text><line x1=\"47\" y1=\"69.034\" x2=\"323\" y2=\"69.034\" class=\"gridline\"/><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0.2</text><line x1=\"125.857\" y1=\"130\" x2=\"125.857\" y2=\"134\"/><text x=\"125.857\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"224.429\" y1=\"130\" x2=\"224.429\" y2=\"134\"/><text x=\"224.429\" y=\"143\" text-anchor=\"middle\">2</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">3</text><line x1=\"43\" y1=\"104.897\" x2=\"47\" y2=\"104.897\"/><text x=\"40\" y=\"108.897\" text-anchor=\"end\">−1</text><line x1=\"43\" y1=\"69.034\" x2=\"47\" y2=\"69.034\"/><text x=\"40\" y=\"73.034\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"33.172\" x2=\"47\" y2=\"33.172\"/><text x=\"40\" y=\"37.172\" text-anchor=\"end\">1</text><path d=\"M47 126.752 L50.45 120.969 L53.9 115.99 L57.35 111.619 L60.8 107.723 L64.25 104.209 L67.7 101.009 L71.15 98.071 L74.6 95.356 L78.05 92.832 L81.5 90.474 L84.95 88.262 L88.4 86.178 L91.85 84.208 L95.3 82.342 L98.75 80.567 L102.2 78.876 L105.65 77.262 L109.1 75.717 L112.55 74.235 L116 72.813 L119.45 71.445 L122.9 70.127 L126.35 68.856 L129.8 67.628 L133.25 66.441 L136.7 65.292 L140.15 64.179 L143.6 63.099 L147.05 62.051 L150.5 61.032 L153.95 60.042 L157.4 59.078 L160.85 58.14 L164.3 57.225 L167.75 56.333 L171.2 55.463 L174.65 54.613 L178.1 53.784 L181.55 52.972 L185 52.179 L188.45 51.403 L191.9 50.644 L195.35 49.9 L198.8 49.171 L202.25 48.457 L205.7 47.757 L209.15 47.07 L212.6 46.396 L216.05 45.734 L219.5 45.085 L222.95 44.447 L226.4 43.82 L229.85 43.204 L233.3 42.598 L236.75 42.003 L240.2 41.417 L243.65 40.84 L247.1 40.273 L250.55 39.715 L254 39.165 L257.45 38.623 L260.9 38.089 L264.35 37.564 L267.8 37.046 L271.25 36.535 L274.7 36.031 L278.15 35.535 L281.6 35.045 L285.05 34.562 L288.5 34.085 L291.95 33.614 L295.4 33.15 L298.85 32.691 L302.3 32.239 L305.75 31.791 L309.2 31.35 L312.65 30.914 L316.1 30.483 L319.55 30.057 L323 29.636\" class=\"accent\"/><circle cx=\"125.857\" cy=\"69.034\" r=\"2.5\" class=\"fill-warn\"/><text x=\"166.857\" y=\"58.034\" text-anchor=\"middle\">equilibrium</text><text x=\"81.5\" y=\"81.228\" text-anchor=\"middle\">forward</text><text x=\"263.857\" y=\"58.276\" text-anchor=\"middle\">reverse</text>"
  ],
  [
   "Temperature-dependent equilibrium constant",
   "van’t Hoff straight-line slopes",
   "pc_pc-found-vanthoff",
   "Plots ln K vs 1/T have slope −ΔH/R at constant ΔH. Endothermic slope negative; exothermic positive.",
   "How does K of an endothermic reaction vary when temperature increases?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">1/T (increases →)</text><text x=\"45\" y=\"16\" text-anchor=\"start\">ln K (relative)</text><line x1=\"47\" y1=\"80.476\" x2=\"323\" y2=\"80.476\" class=\"gridline\"/><line x1=\"47\" y1=\"130\" x2=\"47\" y2=\"134\"/><text x=\"47\" y=\"143\" text-anchor=\"middle\">0</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">5</text><line x1=\"43\" y1=\"130\" x2=\"47\" y2=\"130\"/><text x=\"40\" y=\"134\" text-anchor=\"end\">−2</text><line x1=\"43\" y1=\"80.476\" x2=\"47\" y2=\"80.476\"/><text x=\"40\" y=\"84.476\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"30.952\" x2=\"47\" y2=\"30.952\"/><text x=\"40\" y=\"34.952\" text-anchor=\"end\">2</text><path d=\"M47 30.952 L323 130\" class=\"accent\"/><path d=\"M47 130 L323 30.952\"/><text x=\"113.24\" y=\"36.4\" text-anchor=\"start\">endothermic</text><text x=\"306.44\" y=\"28.476\" text-anchor=\"end\">exo</text>"
  ],
  [
   "Extension · Carnot engine heat balance",
   "Two-reservoir engine energy flow",
   "pc_pc-found-carnot",
   "A reversible engine takes Qh, delivers W and rejects Qc; efficiency is 1−Tc/Th.",
   "Which energy leaves the engine as useful output?",
   "<rect x=\"95\" y=\"5\" width=\"150\" height=\"31\" class=\"fill-warn\"/><text x=\"170\" y=\"25\" text-anchor=\"middle\">Hot reservoir Tₕ</text><line x1=\"170\" y1=\"37\" x2=\"170\" y2=\"61\" class=\"accent\"/><path d=\"M174 54L170 61L166 54\" class=\"accent\"/><text x=\"184\" y=\"51\" text-anchor=\"start\">Qₕ</text><rect x=\"110\" y=\"62\" width=\"120\" height=\"38\" class=\"fill-soft\"/><text x=\"170\" y=\"85\" text-anchor=\"middle\">Engine</text><line x1=\"231\" y1=\"80\" x2=\"318\" y2=\"80\" class=\"accent\"/><path d=\"M311 76L318 80L311 84\" class=\"accent\"/><text x=\"275\" y=\"69\" text-anchor=\"middle\">Wout</text><line x1=\"170\" y1=\"101\" x2=\"170\" y2=\"124\"/><path d=\"M174 117L170 124L166 117\"/><text x=\"184\" y=\"116\" text-anchor=\"start\">Q꜀</text><rect x=\"95\" y=\"126\" width=\"150\" height=\"31\"/><text x=\"170\" y=\"146\" text-anchor=\"middle\">Cold reservoir T꜀</text>"
  ]
 ],
 "Chemical bonding & molecular shape": [
  [
   "Coulomb energy and equilibrium separation",
   "Potential well and bond distance",
   "pc_pc-found-well",
   "Net attraction plus short-range repulsion produces a minimum. At rₑ the force is zero and potential energy lowest.",
   "What does the slope of the potential curve tell you about force?",
   "<line x1=\"47\" y1=\"26\" x2=\"47\" y2=\"130\"/><line x1=\"47\" y1=\"130\" x2=\"323\" y2=\"130\"/><text x=\"185\" y=\"159\" text-anchor=\"middle\">r / rₑ</text><text x=\"45\" y=\"16\" text-anchor=\"start\">U / well depth</text><line x1=\"47\" y1=\"96.353\" x2=\"323\" y2=\"96.353\" class=\"gridline\"/><line x1=\"74.351\" y1=\"130\" x2=\"74.351\" y2=\"134\"/><text x=\"74.351\" y=\"143\" text-anchor=\"middle\">1</text><line x1=\"198.676\" y1=\"130\" x2=\"198.676\" y2=\"134\"/><text x=\"198.676\" y=\"143\" text-anchor=\"middle\">2</text><line x1=\"323\" y1=\"130\" x2=\"323\" y2=\"134\"/><text x=\"323\" y=\"143\" text-anchor=\"middle\">3</text><line x1=\"43\" y1=\"126.941\" x2=\"47\" y2=\"126.941\"/><text x=\"40\" y=\"130.941\" text-anchor=\"end\">−1</text><line x1=\"43\" y1=\"96.353\" x2=\"47\" y2=\"96.353\"/><text x=\"40\" y=\"100.353\" text-anchor=\"end\">0</text><line x1=\"43\" y1=\"35.176\" x2=\"47\" y2=\"35.176\"/><text x=\"40\" y=\"39.176\" text-anchor=\"end\">2</text><path d=\"M55.703 43.516 L56.918 60.329 L58.133 74.178 L59.348 85.545 L60.563 94.834 L61.778 102.385 L62.993 108.48 L64.208 113.357 L65.423 117.216 L66.638 120.224 L67.853 122.523 L69.068 124.231 L70.283 125.448 L71.498 126.257 L72.713 126.731 L73.928 126.928 L75.143 126.899 L76.357 126.685 L77.572 126.322 L78.787 125.84 L80.002 125.265 L81.217 124.616 L82.432 123.912 L83.647 123.168 L84.862 122.395 L86.077 121.604 L87.292 120.803 L88.507 119.999 L89.722 119.198 L90.937 118.404 L92.152 117.622 L93.367 116.853 L94.582 116.101 L95.797 115.367 L97.012 114.653 L98.227 113.959 L99.442 113.287 L100.657 112.636 L101.872 112.007 L103.087 111.399 L104.302 110.814 L105.517 110.249 L106.732 109.706 L107.947 109.184 L109.162 108.681 L110.377 108.199 L111.592 107.735 L112.807 107.291 L114.022 106.864 L115.237 106.454 L116.452 106.061 L117.667 105.684 L118.882 105.323 L120.097 104.976 L121.312 104.644 L122.527 104.326 L123.742 104.021 L124.957 103.729 L126.172 103.449 L127.387 103.18 L128.602 102.923 L129.817 102.676 L131.032 102.439 L132.247 102.213 L133.462 101.995 L134.677 101.787 L135.892 101.587 L137.107 101.395 L138.322 101.212 L139.537 101.035 L140.752 100.866 L141.967 100.704 L143.182 100.548 L144.397 100.399 L145.612 100.255 L146.827 100.118 L148.042 99.986 L149.257 99.859 L150.472 99.737 L151.687 99.62 L152.902 99.507 L154.117 99.399 L155.332 99.295 L156.547 99.195 L157.762 99.099 L158.977 99.007 L160.192 98.918 L161.407 98.833 L162.622 98.751 L163.837 98.672 L165.052 98.596 L166.267 98.523 L167.482 98.452 L168.697 98.384 L169.912 98.319 L171.127 98.256 L172.342 98.195 L173.557 98.137 L174.771 98.081 L175.986 98.027 L177.201 97.974 L178.416 97.924 L179.631 97.875 L180.846 97.828 L182.061 97.783 L183.276 97.74 L184.491 97.698 L185.706 97.657 L186.921 97.618 L188.136 97.58 L189.351 97.543 L190.566 97.508 L191.781 97.474 L192.996 97.441 L194.211 97.409 L195.426 97.379 L196.641 97.349 L197.856 97.32 L199.071 97.292 L200.286 97.266 L201.501 97.24 L202.716 97.215 L203.931 97.19 L205.146 97.167 L206.361 97.144 L207.576 97.122 L208.791 97.101 L210.006 97.08 L211.221 97.06 L212.436 97.041 L213.651 97.022 L214.866 97.004 L216.081 96.987 L217.296 96.97 L218.511 96.953 L219.726 96.937 L220.941 96.922 L222.156 96.907 L223.371 96.892 L224.586 96.878 L225.801 96.864 L227.016 96.851 L228.231 96.838 L229.446 96.826 L230.661 96.814 L231.876 96.802 L233.091 96.791 L234.306 96.779 L235.521 96.769 L236.736 96.758 L237.951 96.748 L239.166 96.738 L240.381 96.729 L241.596 96.72 L242.811 96.711 L244.026 96.702 L245.241 96.693 L246.456 96.685 L247.671 96.677 L248.886 96.669 L250.101 96.662 L251.316 96.654 L252.531 96.647 L253.746 96.64 L254.961 96.633 L256.176 96.627 L257.391 96.62 L258.606 96.614 L259.821 96.608 L261.036 96.602 L262.251 96.596 L263.466 96.591 L264.681 96.585 L265.896 96.58 L267.111 96.575 L268.326 96.57 L269.541 96.565 L270.756 96.56 L271.971 96.555 L273.186 96.551 L274.4 96.547 L275.615 96.542 L276.83 96.538 L278.045 96.534 L279.26 96.53 L280.475 96.526 L281.69 96.522 L282.905 96.519 L284.12 96.515 L285.335 96.512 L286.55 96.508 L287.765 96.505 L288.98 96.502 L290.195 96.499 L291.41 96.495 L292.625 96.492 L293.84 96.49 L295.055 96.487 L296.27 96.484 L297.485 96.481 L298.7 96.479 L299.915 96.476 L301.13 96.473 L302.345 96.471 L303.56 96.469 L304.775 96.466 L305.99 96.464 L307.205 96.462 L308.42 96.459 L309.635 96.457 L310.85 96.455 L312.065 96.453 L313.28 96.451 L314.495 96.449 L315.71 96.447 L316.925 96.445 L318.14 96.444 L319.355 96.442 L320.57 96.44 L321.785 96.438 L323 96.437\" class=\"accent\"/><line x1=\"74.351\" y1=\"130\" x2=\"74.351\" y2=\"96.353\" class=\"gridline\"/><circle cx=\"74.351\" cy=\"126.941\" r=\"2.5\" class=\"fill-warn\"/><text x=\"74.351\" y=\"126.941\" text-anchor=\"middle\"></text><line x1=\"74.35\" y1=\"126.94\" x2=\"105\" y2=\"79\"/><text x=\"111\" y=\"77\" text-anchor=\"start\">rₑ</text>"
  ],
  [
   "Resultant dipole of two bonds",
   "Vector addition in bent molecule",
   "pc_pc-found-twodipoles",
   "Equal vectors separated by θ add along their bisector with resultant 2μ cos(θ/2).",
   "When do two equal bond dipoles cancel?",
   "<circle cx=\"170\" cy=\"135\" r=\"4\"/><line x1=\"170\" y1=\"135\" x2=\"113\" y2=\"78\"/><path d=\"M115.121 85.778L113 78L120.778 80.121\"/><line x1=\"170\" y1=\"135\" x2=\"227\" y2=\"78\"/><path d=\"M219.222 80.121L227 78L224.879 85.778\"/><line x1=\"170\" y1=\"135\" x2=\"170\" y2=\"21\" class=\"accent\"/><path d=\"M166 28L170 21L174 28\" class=\"accent\"/><line x1=\"113\" y1=\"78\" x2=\"170\" y2=\"21\" class=\"dash\"/><line x1=\"227\" y1=\"78\" x2=\"170\" y2=\"21\" class=\"dash\"/><path d=\"M145 110Q170 91 195 110\"/><text x=\"170\" y=\"111\" text-anchor=\"middle\">θ</text><text x=\"118\" y=\"88\" text-anchor=\"middle\">μ</text><text x=\"222\" y=\"88\" text-anchor=\"middle\">μ</text><text x=\"183\" y=\"31\" text-anchor=\"start\">μnet</text><text x=\"170\" y=\"153\" text-anchor=\"middle\">Bisector</text>"
  ],
  [
   "Molecular shape from lone pair placement",
   "TBP lone pairs and T shape",
   "pc_pc-found-tbp",
   "Two equatorial lone pairs minimize 90° repulsions. Remaining two axial bonds and one equatorial bond form a T-shaped AX₃E₂.",
   "Which positions do two lone pairs occupy in a trigonal bipyramid template?",
   "<circle cx=\"170\" cy=\"85\" r=\"13\" class=\"fill-soft\"/><text x=\"170\" y=\"89\" text-anchor=\"middle\">A</text><line x1=\"170\" y1=\"72\" x2=\"170\" y2=\"32\"/><line x1=\"170\" y1=\"98\" x2=\"170\" y2=\"138\"/><line x1=\"183\" y1=\"85\" x2=\"250\" y2=\"85\"/><circle cx=\"170\" cy=\"25\" r=\"9\"/><circle cx=\"170\" cy=\"145\" r=\"9\"/><circle cx=\"258\" cy=\"85\" r=\"9\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">X</text><text x=\"170\" y=\"149\" text-anchor=\"middle\">X</text><text x=\"258\" y=\"89\" text-anchor=\"middle\">X</text><line x1=\"157\" y1=\"79\" x2=\"104\" y2=\"53\" class=\"dash\"/><line x1=\"157\" y1=\"91\" x2=\"104\" y2=\"116\" class=\"dash\"/><ellipse cx=\"87\" cy=\"43\" rx=\"22\" ry=\"9\" class=\"fill-warn\"/><ellipse cx=\"87\" cy=\"126\" rx=\"22\" ry=\"9\" class=\"fill-warn\"/><text x=\"87\" y=\"47\" text-anchor=\"middle\">LP</text><text x=\"87\" y=\"130\" text-anchor=\"middle\">LP</text><text x=\"256\" y=\"54\" text-anchor=\"middle\">equatorial</text><text x=\"210\" y=\"25\" text-anchor=\"middle\">axial</text>"
  ],
  [
   "Electron deficient three-centre bonding",
   "Diborane two bridge hydrogens",
   "pc_pc-found-diborane",
   "Two bridge H atoms form 3c–2e links with both B centres. Four terminal H atoms form ordinary two-centre bonds.",
   "How many terminal and bridging hydrogens are there in B₂H₆?",
   "<circle cx=\"122\" cy=\"81\" r=\"10\" class=\"fill-soft\"/><circle cx=\"218\" cy=\"81\" r=\"10\" class=\"fill-soft\"/><text x=\"122\" y=\"85\" text-anchor=\"middle\">B</text><text x=\"218\" y=\"85\" text-anchor=\"middle\">B</text><circle cx=\"170\" cy=\"35\" r=\"9\" class=\"fill-warn\"/><circle cx=\"170\" cy=\"127\" r=\"9\" class=\"fill-warn\"/><text x=\"170\" y=\"39\" text-anchor=\"middle\">H</text><text x=\"170\" y=\"131\" text-anchor=\"middle\">H</text><line x1=\"130\" y1=\"73\" x2=\"163\" y2=\"42\" class=\"dash\"/><line x1=\"210\" y1=\"73\" x2=\"177\" y2=\"42\" class=\"dash\"/><line x1=\"130\" y1=\"89\" x2=\"163\" y2=\"120\" class=\"dash\"/><line x1=\"210\" y1=\"89\" x2=\"177\" y2=\"120\" class=\"dash\"/><line x1=\"113\" y1=\"75\" x2=\"69\" y2=\"40\"/><circle cx=\"69\" cy=\"40\" r=\"9\"/><text x=\"69\" y=\"44\" text-anchor=\"middle\">H</text><line x1=\"113\" y1=\"88\" x2=\"69\" y2=\"122\"/><circle cx=\"69\" cy=\"122\" r=\"9\"/><text x=\"69\" y=\"126\" text-anchor=\"middle\">H</text><line x1=\"227\" y1=\"75\" x2=\"271\" y2=\"40\"/><circle cx=\"271\" cy=\"40\" r=\"9\"/><text x=\"271\" y=\"44\" text-anchor=\"middle\">H</text><line x1=\"227\" y1=\"88\" x2=\"271\" y2=\"122\"/><circle cx=\"271\" cy=\"122\" r=\"9\"/><text x=\"271\" y=\"126\" text-anchor=\"middle\">H</text><text x=\"170\" y=\"15\" text-anchor=\"middle\">bridge</text><text x=\"170\" y=\"158\" text-anchor=\"middle\">bridge</text>"
  ],
  [
   "Sigma versus pi overlap orientation",
   "Head-on versus sideways p overlap",
   "pc_pc-found-sigmaPi",
   "Internuclear axis horizontal; head-on p overlap σ, side-by-side p overlap π. Phase orientation controls bonding/antibonding.",
   "Which orbital overlap creates a nodal plane containing bond axis?",
   "<text x=\"83\" y=\"15\" text-anchor=\"middle\">σ bonding</text><text x=\"255\" y=\"15\" text-anchor=\"middle\">π bonding</text><line x1=\"13\" y1=\"82\" x2=\"151\" y2=\"82\" class=\"dash\"/><line x1=\"187\" y1=\"82\" x2=\"323\" y2=\"82\" class=\"dash\"/><ellipse cx=\"38\" cy=\"82\" rx=\"17\" ry=\"13\"/><ellipse cx=\"80\" cy=\"82\" rx=\"26\" ry=\"17\" class=\"fill-warn\"/><ellipse cx=\"91\" cy=\"82\" rx=\"26\" ry=\"17\" class=\"fill-warn\"/><ellipse cx=\"132\" cy=\"82\" rx=\"17\" ry=\"13\"/><circle cx=\"54\" cy=\"82\" r=\"3\"/><circle cx=\"115\" cy=\"82\" r=\"3\"/><ellipse cx=\"229\" cy=\"50\" rx=\"15\" ry=\"27\" class=\"fill-warn\"/><ellipse cx=\"278\" cy=\"50\" rx=\"15\" ry=\"27\" class=\"fill-warn\"/><ellipse cx=\"229\" cy=\"114\" rx=\"15\" ry=\"27\" class=\"fill-soft\"/><ellipse cx=\"278\" cy=\"114\" rx=\"15\" ry=\"27\" class=\"fill-soft\"/><circle cx=\"229\" cy=\"82\" r=\"3\"/><circle cx=\"278\" cy=\"82\" r=\"3\"/><text x=\"83\" y=\"147\" text-anchor=\"middle\">head-on</text><text x=\"254\" y=\"147\" text-anchor=\"middle\">sideways</text>"
  ],
  [
   "Valence-bond model limits and MO advantage",
   "Oxygen π* unpaired electrons",
   "pc_pc-found-oxygenmo",
   "O₂ valence MOs have two electrons in degenerate π* orbitals, one per orbital by Hund. Therefore O₂ is paramagnetic.",
   "Why does O₂ have two unpaired electrons?",
   "<line x1=\"22\" y1=\"149\" x2=\"22\" y2=\"19\"/><path d=\"M18 26L22 19L26 26\"/><text x=\"25\" y=\"18\" text-anchor=\"start\">E</text><line x1=\"86\" y1=\"29\" x2=\"125\" y2=\"29\"/><text x=\"134\" y=\"34\" text-anchor=\"start\">σ*2p</text><line x1=\"86\" y1=\"64\" x2=\"125\" y2=\"64\" class=\"accent\"/><line x1=\"164\" y1=\"64\" x2=\"203\" y2=\"64\" class=\"accent\"/><line x1=\"105\" y1=\"74\" x2=\"105\" y2=\"51\"/><path d=\"M101 58L105 51L109 58\"/><line x1=\"183\" y1=\"74\" x2=\"183\" y2=\"51\"/><path d=\"M179 58L183 51L187 58\"/><text x=\"213\" y=\"68\" text-anchor=\"start\">π*2p</text><line x1=\"86\" y1=\"98\" x2=\"125\" y2=\"98\"/><line x1=\"164\" y1=\"98\" x2=\"203\" y2=\"98\"/><line x1=\"100\" y1=\"110\" x2=\"100\" y2=\"87\"/><path d=\"M96 94L100 87L104 94\"/><line x1=\"112\" y1=\"87\" x2=\"112\" y2=\"110\"/><path d=\"M116 103L112 110L108 103\"/><line x1=\"178\" y1=\"110\" x2=\"178\" y2=\"87\"/><path d=\"M174 94L178 87L182 94\"/><line x1=\"190\" y1=\"87\" x2=\"190\" y2=\"110\"/><path d=\"M194 103L190 110L186 103\"/><text x=\"213\" y=\"102\" text-anchor=\"start\">π2p</text><line x1=\"86\" y1=\"135\" x2=\"125\" y2=\"135\"/><line x1=\"100\" y1=\"147\" x2=\"100\" y2=\"124\"/><path d=\"M96 131L100 124L104 131\"/><line x1=\"112\" y1=\"124\" x2=\"112\" y2=\"147\"/><path d=\"M116 140L112 147L108 140\"/><text x=\"134\" y=\"139\" text-anchor=\"start\">σ2p</text><text x=\"289\" y=\"151\" text-anchor=\"middle\">2s omitted</text>"
  ],
  [
   "Extension · Homoatomic inversion parity plus nodal distinction",
   "Inversion test for p-type MO",
   "pc_pc-found-parity",
   "In bonding πu, inversion through midpoint swaps a plus upper lobe into a minus lower lobe. Therefore ψ(−r)=−ψ(r).",
   "Why is this bonding π orbital ungerade?",
   "<ellipse cx=\"110\" cy=\"47\" rx=\"24\" ry=\"25\" class=\"fill-warn\"/><ellipse cx=\"230\" cy=\"47\" rx=\"24\" ry=\"25\" class=\"fill-warn\"/><ellipse cx=\"110\" cy=\"117\" rx=\"24\" ry=\"25\" class=\"fill-soft\"/><ellipse cx=\"230\" cy=\"117\" rx=\"24\" ry=\"25\" class=\"fill-soft\"/><line x1=\"53\" y1=\"82\" x2=\"287\" y2=\"82\" class=\"dash\"/><circle cx=\"110\" cy=\"82\" r=\"3\"/><circle cx=\"230\" cy=\"82\" r=\"3\"/><circle cx=\"170\" cy=\"82\" r=\"3\" class=\"fill-warn\"/><text x=\"110\" y=\"51\" text-anchor=\"middle\">+</text><text x=\"230\" y=\"51\" text-anchor=\"middle\">+</text><text x=\"110\" y=\"121\" text-anchor=\"middle\">−</text><text x=\"230\" y=\"121\" text-anchor=\"middle\">−</text><line x1=\"110\" y1=\"47\" x2=\"230\" y2=\"117\" class=\"accent\"/><path d=\"M225.969 110.018L230 117L221.938 116.928\" class=\"accent\"/><text x=\"170\" y=\"155\" text-anchor=\"middle\">point inversion about midpoint</text>"
  ],
  [
   "Extension · Born–Landé lattice energy",
   "Born–Haber cycle energy inventory",
   "pc_pc-found-bornhaber",
   "Example signed energies: sublimation +100, IE +500, half D +120, electron gain −320, gaseous-ion to solid lattice formation −800; net formation −400 kJ/mol.",
   "What sign does lattice formation have in this Hess cycle?",
   "<line x1=\"17\" y1=\"153\" x2=\"17\" y2=\"11\"/><text x=\"21\" y=\"21\" text-anchor=\"start\">E</text><line x1=\"32\" y1=\"99\" x2=\"118\" y2=\"99\"/><text x=\"74\" y=\"95\" text-anchor=\"middle\">M + ½X₂</text><line x1=\"32\" y1=\"143\" x2=\"118\" y2=\"143\"/><text x=\"74\" y=\"156\" text-anchor=\"middle\">MX(s)</text><line x1=\"74\" y1=\"101\" x2=\"74\" y2=\"141\" class=\"accent\"/><path d=\"M78 134L74 141L70 134\" class=\"accent\"/><text x=\"82\" y=\"125\" text-anchor=\"start\">−400</text><line x1=\"202\" y1=\"88\" x2=\"327\" y2=\"88\"/><text x=\"258\" y=\"84\" text-anchor=\"middle\">neutral gas atoms</text><line x1=\"202\" y1=\"33\" x2=\"327\" y2=\"33\"/><text x=\"260\" y=\"29\" text-anchor=\"middle\">M⁺(g)+X(g)</text><line x1=\"202\" y1=\"68\" x2=\"327\" y2=\"68\"/><text x=\"260\" y=\"64\" text-anchor=\"middle\">M⁺(g)+X⁻(g)</text><line x1=\"119\" y1=\"99\" x2=\"200\" y2=\"88\"/><path d=\"M192.525 84.978L200 88L193.602 92.906\"/><text x=\"160\" y=\"84\" text-anchor=\"middle\">+220</text><line x1=\"327\" y1=\"87\" x2=\"327\" y2=\"35\"/><path d=\"M323 42L327 35L331 42\"/><text x=\"322\" y=\"48\" text-anchor=\"end\">+500</text><line x1=\"211\" y1=\"35\" x2=\"211\" y2=\"66\"/><path d=\"M215 59L211 66L207 59\"/><text x=\"217\" y=\"46\" text-anchor=\"start\">−320</text><line x1=\"200\" y1=\"68\" x2=\"119\" y2=\"143\" class=\"accent\"/><path d=\"M126.854 141.179L119 143L121.419 135.309\" class=\"accent\"/><text x=\"155\" y=\"126\" text-anchor=\"middle\">−800</text>"
  ],
  [
   "Bent versus pyramidal electron-domain geometry",
   "NH₃ · three bonds and one lone pair",
   "pc_pc_tool_nh3",
   "Four electron domains; one lone pair means trigonal pyramidal geometry.",
   "How many atoms and lone pairs define ammonia's geometry?",
   "<path d=\"M170 71L105 120\"/><path d=\"M170 71L190.4 139.2L201.6 134.8Z\" class=\"fill-soft\"/><path d=\"M170 71L243 112\" class=\"dash\"/><circle cx=\"170\" cy=\"71\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"71\" r=\"15\" class=\"fill-warn\"/><text x=\"170\" y=\"75\" text-anchor=\"middle\">N</text><circle cx=\"105\" cy=\"120\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"105\" cy=\"120\" r=\"15\" class=\"fill-soft\"/><text x=\"105\" y=\"124\" text-anchor=\"middle\">H</text><circle cx=\"196\" cy=\"137\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"196\" cy=\"137\" r=\"15\" class=\"fill-soft\"/><text x=\"196\" y=\"141\" text-anchor=\"middle\">H</text><circle cx=\"243\" cy=\"112\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"243\" cy=\"112\" r=\"15\" class=\"fill-soft\"/><text x=\"243\" y=\"116\" text-anchor=\"middle\">H</text><circle cx=\"165\" cy=\"35\" r=\"2\" class=\"head-ink\"/><circle cx=\"175\" cy=\"35\" r=\"2\" class=\"head-ink\"/><text x=\"170\" y=\"19\" text-anchor=\"middle\">lone pair</text><text x=\"69\" y=\"89\" text-anchor=\"middle\">≈107°</text><path d=\"M98 89L131 94\" class=\"gridline\"/>"
  ],
  [
   "Bent versus pyramidal electron-domain geometry",
   "H₂O · bent shape",
   "pc_pc_tool_h2o",
   "Two lone pairs reduce the H–O–H bond angle to about 104.5°.",
   "Why is water's molecular shape not tetrahedral?",
   "<path d=\"M170 75L105 125\"/><path d=\"M170 75L235 125\"/><circle cx=\"170\" cy=\"75\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"75\" r=\"15\" class=\"fill-warn\"/><text x=\"170\" y=\"79\" text-anchor=\"middle\">O</text><circle cx=\"105\" cy=\"125\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"105\" cy=\"125\" r=\"15\" class=\"fill-soft\"/><text x=\"105\" y=\"129\" text-anchor=\"middle\">H</text><circle cx=\"235\" cy=\"125\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"235\" cy=\"125\" r=\"15\" class=\"fill-soft\"/><text x=\"235\" y=\"129\" text-anchor=\"middle\">H</text><circle cx=\"145\" cy=\"40\" r=\"2\" class=\"head-ink\"/><circle cx=\"151\" cy=\"36\" r=\"2\" class=\"head-ink\"/><circle cx=\"189\" cy=\"36\" r=\"2\" class=\"head-ink\"/><circle cx=\"195\" cy=\"40\" r=\"2\" class=\"head-ink\"/><text x=\"170\" y=\"18\" text-anchor=\"middle\">two lone pairs</text><path d=\"M148 92Q170 120 192 92\" class=\"accent\"/><text x=\"170\" y=\"122\" text-anchor=\"middle\">104.5°</text>"
  ],
  [
   "Trigonal planar versus trigonal pyramidal",
   "BF₃ · coplanar bonds",
   "pc_pc_tool_bf3",
   "Three equivalent bonds at about 120° in one plane; no central lone pair.",
   "Why do ideal BF₃ bond dipoles cancel?",
   "<path d=\"M170 78L170 25\"/><path d=\"M170 78L100 119\"/><path d=\"M170 78L240 119\"/><circle cx=\"170\" cy=\"78\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"78\" r=\"15\" class=\"fill-warn\"/><text x=\"170\" y=\"82\" text-anchor=\"middle\">B</text><circle cx=\"170\" cy=\"25\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"25\" r=\"15\" class=\"fill-soft\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">F</text><circle cx=\"100\" cy=\"119\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"100\" cy=\"119\" r=\"15\" class=\"fill-soft\"/><text x=\"100\" y=\"123\" text-anchor=\"middle\">F</text><circle cx=\"240\" cy=\"119\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"240\" cy=\"119\" r=\"15\" class=\"fill-soft\"/><text x=\"240\" y=\"123\" text-anchor=\"middle\">F</text><text x=\"222\" y=\"62\" text-anchor=\"middle\">120°</text><text x=\"170\" y=\"154\" text-anchor=\"middle\">all four atoms coplanar</text>"
  ],
  [
   "Trigonal bipyramid and seesaw geometry",
   "SF₄ · equatorial lone pair",
   "pc_pc_tool_sf4",
   "Two axial atoms and two equatorial atoms, with the lone pair on the third equatorial site.",
   "Which domain location minimizes 90° lone-pair interactions?",
   "<path d=\"M170 81L170 20\"/><path d=\"M170 81L170 142\"/><path d=\"M170 81L102.7 118.0L109.3 128.0Z\" class=\"fill-soft\"/><path d=\"M170 81L106 39\" class=\"dash\"/><circle cx=\"170\" cy=\"81\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"81\" r=\"15\" class=\"fill-warn\"/><text x=\"170\" y=\"85\" text-anchor=\"middle\">S</text><circle cx=\"170\" cy=\"20\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"20\" r=\"12\" class=\"fill-soft\"/><text x=\"170\" y=\"24\" text-anchor=\"middle\">F</text><circle cx=\"170\" cy=\"142\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"142\" r=\"12\" class=\"fill-soft\"/><text x=\"170\" y=\"146\" text-anchor=\"middle\">F</text><circle cx=\"106\" cy=\"123\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"106\" cy=\"123\" r=\"12\" class=\"fill-soft\"/><text x=\"106\" y=\"127\" text-anchor=\"middle\">F</text><circle cx=\"106\" cy=\"39\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"106\" cy=\"39\" r=\"12\" class=\"fill-soft\"/><text x=\"106\" y=\"43\" text-anchor=\"middle\">F</text><circle cx=\"250\" cy=\"78\" r=\"3\" class=\"head-ink\"/><circle cx=\"258\" cy=\"84\" r=\"3\" class=\"head-ink\"/><path d=\"M186 81H239\" class=\"gridline\"/><text x=\"269\" y=\"62\" text-anchor=\"middle\">LP</text><text x=\"269\" y=\"101\" text-anchor=\"middle\">equatorial</text><text x=\"228\" y=\"23\" text-anchor=\"middle\">axial</text>"
  ],
  [
   "Octahedral and square-pyramidal geometry",
   "BrF₅ · one trans site is a lone pair",
   "pc_pc_tool_brf5",
   "The four atoms in a square base remain with a fifth axial atom; one axial site is a lone pair.",
   "What shape remains when one octahedral site is a lone pair?",
   "<path d=\"M170 76L170 16\"/><path d=\"M170 76L100.1 93.3L103.9 104.7Z\" class=\"fill-soft\"/><path d=\"M170 76L236.1 104.7L239.9 93.3Z\" class=\"fill-soft\"/><path d=\"M170 76L112 53\" class=\"dash\"/><path d=\"M170 76L228 53\" class=\"dash\"/><path d=\"M102 99L112 53H228L238 99Z\" class=\"gridline\"/><circle cx=\"170\" cy=\"76\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"76\" r=\"15\" class=\"fill-warn\"/><text x=\"170\" y=\"80\" text-anchor=\"middle\">Br</text><circle cx=\"170\" cy=\"16\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"16\" r=\"12\" class=\"fill-soft\"/><text x=\"170\" y=\"20\" text-anchor=\"middle\">F</text><circle cx=\"102\" cy=\"99\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"102\" cy=\"99\" r=\"12\" class=\"fill-soft\"/><text x=\"102\" y=\"103\" text-anchor=\"middle\">F</text><circle cx=\"238\" cy=\"99\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"238\" cy=\"99\" r=\"12\" class=\"fill-soft\"/><text x=\"238\" y=\"103\" text-anchor=\"middle\">F</text><circle cx=\"112\" cy=\"53\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"112\" cy=\"53\" r=\"12\" class=\"fill-soft\"/><text x=\"112\" y=\"57\" text-anchor=\"middle\">F</text><circle cx=\"228\" cy=\"53\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"228\" cy=\"53\" r=\"12\" class=\"fill-soft\"/><text x=\"228\" y=\"57\" text-anchor=\"middle\">F</text><path d=\"M170 91V132\" class=\"gridline\"/><circle cx=\"165\" cy=\"138\" r=\"2\" class=\"head-ink\"/><circle cx=\"175\" cy=\"138\" r=\"2\" class=\"head-ink\"/><text x=\"170\" y=\"157\" text-anchor=\"middle\">axial lone pair</text>"
  ],
  [
   "Octahedral and square-pyramidal geometry",
   "XeF₄ · four coplanar atoms",
   "pc_pc_tool_xef4",
   "Two opposite axial lone pairs leave four bonds in one square plane.",
   "Why does AX₄E₂ give square planar rather than tetrahedral geometry?",
   "<path d=\"M170 81L100 81\"/><path d=\"M170 81L240 81\"/><path d=\"M170 81L170 22\"/><path d=\"M170 81L170 140\"/><circle cx=\"170\" cy=\"81\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"81\" r=\"15\" class=\"fill-warn\"/><text x=\"170\" y=\"85\" text-anchor=\"middle\">Xe</text><circle cx=\"100\" cy=\"81\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"100\" cy=\"81\" r=\"15\" class=\"fill-soft\"/><text x=\"100\" y=\"85\" text-anchor=\"middle\">F</text><circle cx=\"240\" cy=\"81\" r=\"15\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"240\" cy=\"81\" r=\"15\" class=\"fill-soft\"/><text x=\"240\" y=\"85\" text-anchor=\"middle\">F</text><circle cx=\"170\" cy=\"22\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"22\" r=\"12\" class=\"fill-soft\"/><text x=\"170\" y=\"26\" text-anchor=\"middle\">F</text><circle cx=\"170\" cy=\"140\" r=\"12\" stroke=\"none\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"140\" r=\"12\" class=\"fill-soft\"/><text x=\"170\" y=\"144\" text-anchor=\"middle\">F</text><path d=\"M100 81L170 22L240 81L170 140Z\" class=\"gridline\"/><text x=\"282\" y=\"38\" text-anchor=\"middle\">LP above</text><text x=\"282\" y=\"52\" text-anchor=\"middle\">LP below</text><text x=\"282\" y=\"65\" text-anchor=\"middle\">plane</text>"
  ]
 ]
};
