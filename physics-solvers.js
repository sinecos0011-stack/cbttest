// Original static worked constructions. Chapter, then title, stable ID, prompt, reasoning and SVG.
const physicsSolvers={
 "Units and measurements": [
  [
   "Count gaps, not ticks",
   "solve0_0",
   "Eleven marks span 4 cm. One division?",
   "Count ten gaps. Divide 4 by 10 to get 0.4 cm.",
   "<path class=\"\" d=\"M20 85H300\"/><path class=\"\" d=\"M40 85v18\"/><path class=\"\" d=\"M64 85v18\"/><path class=\"\" d=\"M88 85v18\"/><path class=\"\" d=\"M112 85v18\"/><path class=\"\" d=\"M136 85v18\"/><path class=\"\" d=\"M160 85v18\"/><path class=\"\" d=\"M184 85v18\"/><path class=\"\" d=\"M208 85v18\"/><path class=\"\" d=\"M232 85v18\"/><path class=\"\" d=\"M256 85v18\"/><path class=\"\" d=\"M280 85v18\"/><path class=\"dash\" d=\"M40 70V35H280V70\"/><text x=\"160\" y=\"26\" text-anchor=\"middle\">4 cm</text><text x=\"40\" y=\"122\" text-anchor=\"middle\">1</text><text x=\"280\" y=\"122\" text-anchor=\"middle\">11</text><path class=\"accent\" d=\"M40 85L64 85\"/>"
  ],
  [
   "Read dimensions from a slope",
   "solve0_1",
   "What are the units of the slope of a p–t graph for momentum p?",
   "Rise divided by run gives Δp/Δt, a force in newtons.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">p</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">t</text><path class=\"accent\" d=\"M60 105H250V29\"/><path class=\"\" d=\"M60 105L250 29\"/><text x=\"152\" y=\"119\" text-anchor=\"middle\">Δt</text><text x=\"274\" y=\"69\" text-anchor=\"middle\">Δp</text>"
  ],
  [
   "Subtract nearly equal readings",
   "solve0_2",
   "10.0 ± 0.1 minus 9.8 ± 0.1 cm. Maximum percentage error?",
   "Stack absolute uncertainties even for subtraction. 0.2/0.2 gives 100%.",
   "<path class=\"\" d=\"M24 93H296\"/><path class=\"accent\" d=\"M52 60H160M160 105H268\"/><path class=\"dash\" d=\"M106 60V93M214 93V105\"/><text x=\"106\" y=\"44\" text-anchor=\"middle\">9.7 to 9.9</text><text x=\"214\" y=\"131\" text-anchor=\"middle\">9.9 to 10.1</text><text x=\"160\" y=\"80\" text-anchor=\"middle\">touch</text>"
  ],
  [
   "Weight errors by powers",
   "solve0_3",
   "Radius error 2%, height error 1%. Maximum first-order error in cylinder volume?",
   "V=πr²h. Count radius twice. 2+2+1=5%.",
   "<rect x=\"69\" y=\"40\" width=\"182\" height=\"69\" rx=\"3\" class=\"fill-soft\"/><path class=\"\" d=\"M160 40V109\"/><text x=\"113\" y=\"79\" text-anchor=\"middle\">r · 2%</text><text x=\"205\" y=\"79\" text-anchor=\"middle\">r · 2%</text><rect x=\"69\" y=\"110\" width=\"182\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"128.0\" text-anchor=\"middle\">h · 1%</text><text x=\"160\" y=\"25\" text-anchor=\"middle\">π is exact</text>"
  ],
  [
   "Move the decimal with the unit",
   "solve0_4",
   "How many kg/m³ is 1 g/cm³?",
   "Cube the length conversion. 10⁻³ kg divided by 10⁻⁶ m³ gives 1000 kg/m³.",
   "<path class=\"\" d=\"M75 50H150V125H75ZM75 50L111 23H186V98L150 125M150 50L186 23\"/><text x=\"112\" y=\"142\" text-anchor=\"middle\">10⁻² m</text><text x=\"235\" y=\"58\" text-anchor=\"middle\">three edges</text><text x=\"235\" y=\"88\" text-anchor=\"middle\">cube the scale</text>"
  ]
 ],
 "Linear motion and vectors": [
  [
   "Unfold a reflected route",
   "solve1_0",
   "A runner goes 30 m east, then 40 m north in 10 s. Average velocity magnitude?",
   "Connect start to finish. The diagonal is 50 m, so 5 m/s. Use the 70 m path only for speed.",
   "<path class=\"\" d=\"M96 123H171V23\"/><path class=\"accent\" d=\"M96 123L171 23\"/><path class=\"accent\" d=\"M169.86 30.92L171 23L163.72 26.32\"/><text x=\"132\" y=\"141\" text-anchor=\"middle\">30</text><text x=\"195\" y=\"80\" text-anchor=\"middle\">40</text><text x=\"76\" y=\"69\" text-anchor=\"middle\">net</text>"
  ],
  [
   "Equal distances need unequal times",
   "solve1_1",
   "Same distance at 30 and 60 km/h. Mean speed?",
   "Draw equal distance bars. Time ratio is 2:1. The harmonic mean is 40 km/h.",
   "<rect x=\"34\" y=\"24\" width=\"252\" height=\"32\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"44.0\" text-anchor=\"middle\">30 km/h</text><rect x=\"34\" y=\"87\" width=\"252\" height=\"32\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"107.0\" text-anchor=\"middle\">60 km/h</text><path class=\"accent\" d=\"M34 68H286M34 132H160\"/><text x=\"160\" y=\"81\" text-anchor=\"middle\">2 time units</text><text x=\"217\" y=\"136\" text-anchor=\"middle\">1 unit</text>"
  ],
  [
   "Close a head start",
   "solve1_2",
   "B starts 60 m ahead at 4 m/s. A runs at 7 m/s. Catch time?",
   "Freeze B. Divide the gap by 7−4. They meet in 20 s.",
   "<circle cx=\"45\" cy=\"60\" r=\"4\" class=\"head\"/><circle cx=\"208\" cy=\"60\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M45 60L143 60\"/><path class=\"accent\" d=\"M135.98 63.84L143 60L135.98 56.16\"/><path class=\"accent\" d=\"M208 60L264 60\"/><path class=\"accent\" d=\"M256.98 63.84L264 60L256.98 56.16\"/><path class=\"dash\" d=\"M45 80V110H208V80\"/><text x=\"92\" y=\"44\" text-anchor=\"middle\">7</text><text x=\"236\" y=\"44\" text-anchor=\"middle\">4</text><text x=\"126\" y=\"129\" text-anchor=\"middle\">60 m</text>"
  ],
  [
   "Count train lengths",
   "solve1_3",
   "Two 100 m trains approach at 15 and 10 m/s. Passing time?",
   "From nose contact to tail clearance the relative displacement is 200 m. Divide by 25 for 8 s.",
   "<rect x=\"35\" y=\"34\" width=\"125\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"97.5\" y=\"52.0\" text-anchor=\"middle\">A</text><rect x=\"160\" y=\"34\" width=\"125\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"222.5\" y=\"52.0\" text-anchor=\"middle\">B</text><rect x=\"35\" y=\"96\" width=\"125\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"97.5\" y=\"114.0\" text-anchor=\"middle\">B</text><rect x=\"160\" y=\"96\" width=\"125\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"222.5\" y=\"114.0\" text-anchor=\"middle\">A</text><path class=\"accent\" d=\"M39 79L281 79\"/><path class=\"accent\" d=\"M273.98 82.84L281 79L273.98 75.16\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\">first contact</text>"
  ],
  [
   "Read acceleration from v²",
   "solve1_4",
   "Speed rises from 2 to 6 m/s over 8 m at constant acceleration. Find a.",
   "The v²–x slope equals 2a. Half of (36−4)/8 is 2 m/s².",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\"></text><text x=\"296\" y=\"141\" text-anchor=\"middle\">x</text><text x=\"60\" y=\"18\" text-anchor=\"middle\">v²</text><path class=\"accent\" d=\"M38 114L270 34\"/><path class=\"dash\" d=\"M38 34H270V124\"/><text x=\"21\" y=\"38\" text-anchor=\"middle\">36</text><text x=\"22\" y=\"116\" text-anchor=\"middle\">4</text><text x=\"270\" y=\"141\" text-anchor=\"middle\">8</text>"
  ]
 ],
 "Projectiles and circular motion": [
  [
   "Use the velocity triangle at the apex",
   "solve2_0",
   "A projectile leaves at 20 m/s, 60° above horizontal. Speed at the top?",
   "Erase only the vertical leg. Horizontal speed remains 20 cos 60° = 10 m/s without drag.",
   "<path class=\"\" d=\"M77 124H137V20Z\"/><path class=\"accent\" d=\"M77 124L137 124\"/><path class=\"accent\" d=\"M129.98 127.84L137 124L129.98 120.16\"/><path class=\"dash\" d=\"M137 20H260\"/><path class=\"accent\" d=\"M137 20L197 20\"/><path class=\"accent\" d=\"M189.98 23.84L197 20L189.98 16.16\"/><text x=\"78\" y=\"63\" text-anchor=\"middle\">20</text><text x=\"111\" y=\"112\" text-anchor=\"middle\">60°</text><text x=\"236\" y=\"24\" text-anchor=\"middle\">apex</text>"
  ],
  [
   "Horizontal launch from a cliff",
   "solve2_1",
   "A ball leaves horizontally at 12 m/s from 45 m. Range for g=10?",
   "Use vertical free fall for time, √(2h/g)=3 s. Then multiply by 12 to get 36 m.",
   "<path class=\"\" d=\"M25 27H80V127H291\"/><path class=\"accent\" d=\"M80 27Q170 27 260 127\"/><path class=\"accent\" d=\"M80 27L151 27\"/><path class=\"accent\" d=\"M143.98 30.84L151 27L143.98 23.16\"/><text x=\"51\" y=\"82\" text-anchor=\"middle\">45 m</text><text x=\"122\" y=\"16\" text-anchor=\"middle\">12 m/s</text><text x=\"177\" y=\"143\" text-anchor=\"middle\">range</text>"
  ],
  [
   "Project normal to the slope",
   "solve2_2",
   "Launch at 10 m/s normal to a 60° incline. Return time for g=10?",
   "Use the normal component g cos 60°=5 m/s². Normal displacement returns to zero in 2u/5=4 s on an extended slope.",
   "<path class=\"\" d=\"M125 135L195 14\"/><path class=\"accent\" d=\"M160 75L82 30\"/><path class=\"accent\" d=\"M90.00 30.19L82 30L86.16 36.83\"/><path class=\"accent\" d=\"M160 75L212 105\"/><path class=\"accent\" d=\"M204.00 104.81L212 105L207.84 98.17\"/><path class=\"dash\" d=\"M160 75V140\"/><text x=\"56\" y=\"26\" text-anchor=\"middle\">u</text><text x=\"245\" y=\"112\" text-anchor=\"middle\">g cos θ</text><text x=\"177\" y=\"136\" text-anchor=\"middle\">g</text>"
  ],
  [
   "Split acceleration into two axes",
   "solve2_3",
   "At speed 6 m/s on a 9 m radius, speed increases at 3 m/s². Net acceleration?",
   "The inward component is 4 and the tangential component is 3. Add at 90° to get 5 m/s².",
   "<circle cx=\"111\" cy=\"76\" r=\"56\" class=\"\"/><path class=\"accent\" d=\"M167 76L111 76\"/><path class=\"accent\" d=\"M118.02 72.16L111 76L118.02 79.84\"/><path class=\"accent\" d=\"M167 76L167 34\"/><path class=\"accent\" d=\"M170.84 41.02L167 34L163.16 41.02\"/><path class=\"dash\" d=\"M111 76V34H167\"/><path class=\"\" d=\"M167 76L111 34\"/><text x=\"141\" y=\"94\" text-anchor=\"middle\">4</text><text x=\"197\" y=\"53\" text-anchor=\"middle\">3</text><text x=\"247\" y=\"95\" text-anchor=\"middle\">a = ?</text>"
  ],
  [
   "Separate the two flight clocks",
   "solve2_4",
   "Two stones are dropped 1 s apart. Relative speed after both are falling for g=10?",
   "The first already has 10 m/s when the second starts. Equal acceleration preserves the difference.",
   "<path class=\"\" d=\"M20 24H300\"/><circle cx=\"100\" cy=\"57\" r=\"4\" class=\"head\"/><circle cx=\"220\" cy=\"24\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M100 57L100 117\"/><path class=\"accent\" d=\"M96.16 109.98L100 117L103.84 109.98\"/><text x=\"64\" y=\"88\" text-anchor=\"middle\">10</text><text x=\"221\" y=\"49\" text-anchor=\"middle\">just released</text><text x=\"160\" y=\"140\" text-anchor=\"middle\">relative acceleration = 0</text>"
  ]
 ],
 "Newton’s laws and friction": [
  [
   "Choose the lighter hanging mass",
   "solve3_0",
   "Masses 2 and 3 kg share an ideal pulley. Tension for g=10?",
   "The 2 kg side rises at (3−2)g/5=2. Hence T=2(g+a)=24 N.",
   "<circle cx=\"160\" cy=\"35\" r=\"22\" class=\"\"/><path class=\"\" d=\"M138 35V82M182 35V106\"/><rect x=\"117\" y=\"82\" width=\"42\" height=\"30\" rx=\"3\" class=\"fill-soft\"/><text x=\"138.0\" y=\"101.0\" text-anchor=\"middle\">2</text><rect x=\"161\" y=\"106\" width=\"42\" height=\"30\" rx=\"3\" class=\"fill-soft\"/><text x=\"182.0\" y=\"125.0\" text-anchor=\"middle\">3</text><path class=\"accent\" d=\"M91 102L91 51\"/><path class=\"accent\" d=\"M94.84 58.02L91 51L87.16 58.02\"/><path class=\"accent\" d=\"M226 69L226 120\"/><path class=\"accent\" d=\"M222.16 112.98L226 120L229.84 112.98\"/>"
  ],
  [
   "Friction follows impending slip",
   "solve3_1",
   "A 10 kg box rests on a 30° slope, μₛ=0.7. Friction for g=10?",
   "Downslope demand is 50 N, below the limit 60.6 N. Static friction is 50 N uphill.",
   "<path class=\"\" d=\"M40 134L240 18\"/><g transform=\"translate(140 76) rotate(-30)\"><rect x=\"-25\" y=\"-30\" width=\"50\" height=\"30\" rx=\"3\" class=\"fill-soft\"/><path class=\"accent\" d=\"M25 -12L87 -12\"/><path class=\"accent\" d=\"M79.98 -8.16L87 -12L79.98 -15.84\"/></g><path class=\"accent\" d=\"M140 59L140 132\"/><path class=\"accent\" d=\"M136.16 124.98L140 132L143.84 124.98\"/><text x=\"200\" y=\"18\" text-anchor=\"middle\">f</text><text x=\"170\" y=\"134\" text-anchor=\"middle\">mg</text><text x=\"86\" y=\"48\" text-anchor=\"middle\">10 kg</text>"
  ],
  [
   "Find the tension inside a rope",
   "solve3_2",
   "A uniform 6 kg rope is pulled by 18 N on a smooth floor. Tension 1/3 from the free end?",
   "Cut there. Only 2 kg trails the cut. Its acceleration is 3 m/s², so the tension is 6 N.",
   "<rect x=\"29\" y=\"67\" width=\"201\" height=\"15\" rx=\"3\" class=\"fill-soft\"/><path class=\"accent\" d=\"M29 74H96\"/><path class=\"dash\" d=\"M96 32V119\"/><path class=\"accent\" d=\"M230 74L298 74\"/><path class=\"accent\" d=\"M290.98 77.84L298 74L290.98 70.16\"/><text x=\"61\" y=\"57\" text-anchor=\"middle\">2 kg</text><text x=\"96\" y=\"135\" text-anchor=\"middle\">cut</text><text x=\"264\" y=\"58\" text-anchor=\"middle\">18 N</text>"
  ],
  [
   "Treat the corner as a pulley",
   "solve3_3",
   "A 4 kg block on a smooth table is connected to a hanging 1 kg mass via an ideal string. Acceleration for g=10?",
   "Straighten the string mentally. The driving force is 10 N and the total inertia is 5 kg. Both accelerate at 2 m/s² in magnitude.",
   "<path class=\"\" d=\"M27 65H206V138M111 49H206Q222 49 222 65V100\"/><circle cx=\"206\" cy=\"65\" r=\"16\" class=\"\"/><rect x=\"51\" y=\"33\" width=\"60\" height=\"32\" rx=\"3\" class=\"fill-soft\"/><text x=\"81.0\" y=\"53.0\" text-anchor=\"middle\">4 kg</text><rect x=\"201\" y=\"100\" width=\"42\" height=\"32\" rx=\"3\" class=\"fill-soft\"/><text x=\"222.0\" y=\"120.0\" text-anchor=\"middle\">1 kg</text><path class=\"accent\" d=\"M115 27L176 27\"/><path class=\"accent\" d=\"M168.98 30.84L176 27L168.98 23.16\"/><path class=\"accent\" d=\"M266 75L266 126\"/><path class=\"accent\" d=\"M262.16 118.98L266 126L269.84 118.98\"/>"
  ],
  [
   "Resolve a symmetric suspension",
   "solve3_4",
   "A 100 N lamp hangs from two strings at 30° to horizontal. Tension in each?",
   "Horizontal components cancel. Two vertical components give 2T sin 30°=100, so T=100 N.",
   "<path class=\"dash\" d=\"M28 89H292\"/><path class=\"accent\" d=\"M160 89L50 25\"/><path class=\"accent\" d=\"M58.00 25.22L50 25L54.14 31.85\"/><path class=\"accent\" d=\"M160 89L270 25\"/><path class=\"accent\" d=\"M265.86 31.85L270 25L262.00 25.22\"/><path class=\"accent\" d=\"M160 89L160 141\"/><path class=\"accent\" d=\"M156.16 133.98L160 141L163.84 133.98\"/><text x=\"79\" y=\"78\" text-anchor=\"middle\">30°</text><text x=\"241\" y=\"78\" text-anchor=\"middle\">30°</text><text x=\"200\" y=\"135\" text-anchor=\"middle\">100 N</text>"
  ]
 ],
 "Circular dynamics": [
  [
   "Find the instant of slack",
   "solve4_0",
   "A bob at the top of a vertical string circle of radius 2 m just stays taut. Minimum speed for g=10?",
   "Set top tension to zero. Weight alone supplies mv²/r, giving √20 m/s.",
   "<circle cx=\"151\" cy=\"82\" r=\"54\" class=\"\"/><circle cx=\"151\" cy=\"28\" r=\"6\" class=\"head\"/><path class=\"accent\" d=\"M151 28L151 81\"/><path class=\"accent\" d=\"M147.16 73.98L151 81L154.84 73.98\"/><path class=\"accent\" d=\"M151 28L230 28\"/><path class=\"accent\" d=\"M222.98 31.84L230 28L222.98 24.16\"/><text x=\"124\" y=\"57\" text-anchor=\"middle\">mg</text><text x=\"257\" y=\"32\" text-anchor=\"middle\">v</text><text x=\"242\" y=\"100\" text-anchor=\"middle\">T = 0</text>"
  ],
  [
   "Normal reaction points inward",
   "solve4_1",
   "A 50 kg rider crosses the bottom of a 20 m dip at 10 m/s. Scale reading for g=10?",
   "Take upward as positive. N−mg=mv²/r, giving 750 N.",
   "<path class=\"\" d=\"M41 52Q160 174 279 52\"/><circle cx=\"160\" cy=\"113\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M160 113L160 22\"/><path class=\"accent\" d=\"M163.84 29.02L160 22L156.16 29.02\"/><path class=\"accent\" d=\"M179 113L179 144\"/><path class=\"accent\" d=\"M175.16 136.98L179 144L182.84 136.98\"/><text x=\"143\" y=\"27\" text-anchor=\"middle\">N</text><text x=\"208\" y=\"138\" text-anchor=\"middle\">mg</text>"
  ],
  [
   "Use the string angle from vertical",
   "solve4_2",
   "A conical pendulum has vertical drop 0.4 m. Angular speed for g=10?",
   "Divide horizontal by vertical force balance. The radius cancels because tan θ=r/h. Thus ω=√(g/h)=5 rad/s.",
   "<path class=\"\" d=\"M118 20L241 106\"/><path class=\"dash\" d=\"M118 20V106H241\"/><circle cx=\"241\" cy=\"106\" r=\"6\" class=\"head\"/><text x=\"102\" y=\"67\" text-anchor=\"middle\">h</text><text x=\"179\" y=\"122\" text-anchor=\"middle\">r</text><text x=\"133\" y=\"48\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Turn the friction limit into a speed",
   "solve4_3",
   "A flat bend has radius 40 m and μₛ=0.25. Maximum speed for g=10?",
   "Draw friction toward the centre. At the limit μₛmg=mv²/r, so v=10 m/s.",
   "<circle cx=\"126\" cy=\"81\" r=\"55\" class=\"\"/><rect x=\"166\" y=\"65\" width=\"30\" height=\"32\" rx=\"3\" class=\"fill-soft\"/><text x=\"181.0\" y=\"85.0\" text-anchor=\"middle\">car</text><path class=\"accent\" d=\"M165 81L104 81\"/><path class=\"accent\" d=\"M111.02 77.16L104 81L111.02 84.84\"/><path class=\"accent\" d=\"M181 64L181 15\"/><path class=\"accent\" d=\"M184.84 22.02L181 15L177.16 22.02\"/><text x=\"130\" y=\"66\" text-anchor=\"middle\">f</text><text x=\"211\" y=\"22\" text-anchor=\"middle\">v</text>"
  ],
  [
   "Subtract two centripetal equations",
   "solve4_4",
   "A bob completes a vertical circle. Bottom tension minus top tension?",
   "Energy gives vᵦ²−vₜ²=4gr. Subtract the inward equations and add the 2mg weight correction. Difference = 6mg.",
   "<circle cx=\"154\" cy=\"75\" r=\"57\" class=\"\"/><circle cx=\"154\" cy=\"18\" r=\"4\" class=\"head\"/><circle cx=\"154\" cy=\"132\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M154 18L154 55\"/><path class=\"accent\" d=\"M150.16 47.98L154 55L157.84 47.98\"/><path class=\"accent\" d=\"M154 132L154 95\"/><path class=\"accent\" d=\"M157.84 102.02L154 95L150.16 102.02\"/><text x=\"245\" y=\"25\" text-anchor=\"middle\">Tₜ + mg</text><text x=\"245\" y=\"131\" text-anchor=\"middle\">Tᵦ − mg</text>"
  ]
 ],
 "Work, energy and power": [
  [
   "Use signed triangular areas",
   "solve5_0",
   "F rises linearly from −2 to 4 N in 6 m. Net work?",
   "Zero at 2 m. Subtract the negative triangle from the positive one. 8−2=6 J.",
   "<path class=\"\" d=\"M50 14V135M27 94H290\"/><path class=\"accent\" d=\"M50 130L266 22\"/><path class=\"dash\" d=\"M266 22V94\"/><text x=\"28\" y=\"134\" text-anchor=\"middle\">−2</text><text x=\"123\" y=\"111\" text-anchor=\"middle\">2</text><text x=\"268\" y=\"110\" text-anchor=\"middle\">6</text><text x=\"286\" y=\"25\" text-anchor=\"middle\">4</text>"
  ],
  [
   "Stretch from an already loaded state",
   "solve5_1",
   "A 200 N/m spring goes from 2 to 5 cm stretch. Work?",
   "Subtract the two stored energies. 100(0.05²−0.02²)=0.21 J. Do not square just the extra stretch.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">F</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">x</text><path class=\"\" d=\"M38 124L263 24\"/><path class=\"fill-warn\" d=\"M128 84L263 24V124H128Z\"/><text x=\"128\" y=\"141\" text-anchor=\"middle\">2</text><text x=\"263\" y=\"141\" text-anchor=\"middle\">5</text>"
  ],
  [
   "Identify the height lost by the centre",
   "solve5_2",
   "A uniform 2 m rod pivots from horizontal to vertically down. Speed of its free tip for g=10?",
   "Centre drops L/2. Set mgL/2=½(mL²/3)ω². Tip speed is √(3gL)=√60 m/s.",
   "<path class=\"\" d=\"M92 25H199\"/><path class=\"accent\" d=\"M92 25L92 132\"/><circle cx=\"92\" cy=\"25\" r=\"4\" class=\"head\"/><circle cx=\"145\" cy=\"25\" r=\"4\" class=\"head\"/><circle cx=\"92\" cy=\"78\" r=\"4\" class=\"head\"/><path class=\"dash\" d=\"M199 25A107 107 0 0 1 92 132\"/><path class=\"accent\" d=\"M145 25L145 78\"/><path class=\"accent\" d=\"M141.16 70.98L145 78L148.84 70.98\"/><text x=\"173\" y=\"55\" text-anchor=\"middle\">L/2</text>"
  ],
  [
   "Project force onto velocity",
   "solve5_3",
   "A 10 N force acts at 60° to a 4 m/s velocity. Instantaneous power?",
   "Drop a perpendicular to the velocity axis. P=(10 cos 60°)4=20 W.",
   "<path class=\"accent\" d=\"M65 120L282 120\"/><path class=\"accent\" d=\"M274.98 123.84L282 120L274.98 116.16\"/><path class=\"accent\" d=\"M65 120L120 25\"/><path class=\"accent\" d=\"M119.80 33.00L120 25L113.16 29.15\"/><path class=\"dash\" d=\"M120 25V120\"/><text x=\"68\" y=\"57\" text-anchor=\"middle\">10 N</text><text x=\"112\" y=\"104\" text-anchor=\"middle\">60°</text><text x=\"242\" y=\"140\" text-anchor=\"middle\">4 m/s</text>"
  ],
  [
   "Turn a rough patch into a toll",
   "solve5_4",
   "A block enters a 3 m patch at 5 m/s, μ=0.2. Exit speed for g=10?",
   "Subtract 2μgL from speed squared. √(25−12)=√13 m/s. Check it reaches the far side.",
   "<path class=\"\" d=\"M20 120H300\"/><rect x=\"113\" y=\"120\" width=\"122\" height=\"15\" rx=\"3\" class=\"fill-warn\"/><rect x=\"46\" y=\"86\" width=\"49\" height=\"34\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.5\" y=\"107.0\" text-anchor=\"middle\">m</text><path class=\"accent\" d=\"M70 71L132 71\"/><path class=\"accent\" d=\"M124.98 74.84L132 71L124.98 67.16\"/><text x=\"100\" y=\"58\" text-anchor=\"middle\">5 m/s</text><text x=\"177\" y=\"109\" text-anchor=\"middle\">3 m</text><text x=\"263\" y=\"74\" text-anchor=\"middle\">v ?</text>"
  ]
 ],
 "Collisions and momentum": [
  [
   "Split velocity at the wall",
   "solve6_0",
   "A ball arrives with components 4 along and 3 into a smooth wall. For e=½, rebound speed?",
   "Keep 4 tangential. Reverse and halve 3 normal. Magnitude √(16+2.25) ≈ 4.27.",
   "<path class=\"\" d=\"M20 120H300\"/><path class=\"dash\" d=\"M157 18V125\"/><path class=\"accent\" d=\"M37 30L157 120\"/><path class=\"accent\" d=\"M149.08 118.86L157 120L153.68 112.72\"/><path class=\"accent\" d=\"M157 120L277 75\"/><path class=\"accent\" d=\"M271.77 81.06L277 75L269.08 73.87\"/><path class=\"dash\" d=\"M37 30H157M277 75V120\"/><text x=\"96\" y=\"20\" text-anchor=\"middle\">4</text><text x=\"142\" y=\"66\" text-anchor=\"middle\">3</text><text x=\"219\" y=\"135\" text-anchor=\"middle\">4</text><text x=\"298\" y=\"100\" text-anchor=\"middle\">1.5</text>"
  ],
  [
   "Draw the closing speed",
   "solve6_1",
   "Equal masses approach at 6 and 2 m/s. For e=½, find final velocities.",
   "Take right positive. Momentum gives v₁+v₂=4 and separation gives v₂−v₁=4. Hence 0 and 4 m/s.",
   "<circle cx=\"56\" cy=\"49\" r=\"13\" class=\"\"/><text x=\"56\" y=\"53\" text-anchor=\"middle\">m</text><circle cx=\"250\" cy=\"49\" r=\"13\" class=\"\"/><text x=\"250\" y=\"53\" text-anchor=\"middle\">m</text><path class=\"accent\" d=\"M70 49L160 49\"/><path class=\"accent\" d=\"M152.98 52.84L160 49L152.98 45.16\"/><path class=\"accent\" d=\"M236 49L206 49\"/><path class=\"accent\" d=\"M213.02 45.16L206 49L213.02 52.84\"/><text x=\"110\" y=\"36\" text-anchor=\"middle\">6</text><text x=\"221\" y=\"36\" text-anchor=\"middle\">2</text><text x=\"160\" y=\"111\" text-anchor=\"middle\">closing speed = 6 + 2</text>"
  ],
  [
   "Complete the momentum triangle",
   "solve6_2",
   "An object at rest explodes. Two fragments have perpendicular momenta 3 and 4. Third magnitude?",
   "Close the triangle back to the origin. The third momentum has magnitude 5.",
   "<path class=\"accent\" d=\"M88 124L208 124\"/><path class=\"accent\" d=\"M200.98 127.84L208 124L200.98 120.16\"/><path class=\"accent\" d=\"M208 124L208 34\"/><path class=\"accent\" d=\"M211.84 41.02L208 34L204.16 41.02\"/><path class=\"accent\" d=\"M208 34L88 124\"/><path class=\"accent\" d=\"M91.32 116.72L88 124L95.92 122.86\"/><text x=\"149\" y=\"141\" text-anchor=\"middle\">4</text><text x=\"227\" y=\"85\" text-anchor=\"middle\">3</text><text x=\"122\" y=\"70\" text-anchor=\"middle\">p₃</text>"
  ],
  [
   "Separate impact and climb",
   "solve6_3",
   "A 10 g pellet embeds in a 990 g block. Together they rise 0.2 m. Pellet speed for g=10?",
   "After impact V=√(2gh)=2 m/s. During impact conserve horizontal momentum. u=1×2/0.01=200 m/s.",
   "<rect x=\"110\" y=\"88\" width=\"58\" height=\"42\" rx=\"3\" class=\"fill-soft\"/><text x=\"139.0\" y=\"113.0\" text-anchor=\"middle\">block</text><path class=\"accent\" d=\"M29 109L108 109\"/><path class=\"accent\" d=\"M100.98 112.84L108 109L100.98 105.16\"/><path class=\"\" d=\"M139 88V18L218 63\"/><path class=\"dash\" d=\"M139 109A91 91 0 0 0 218 63\"/><text x=\"65\" y=\"95\" text-anchor=\"middle\">10 g</text><text x=\"257\" y=\"54\" text-anchor=\"middle\">rise</text><text x=\"257\" y=\"73\" text-anchor=\"middle\">0.2 m</text>"
  ],
  [
   "Count rebounds by energy",
   "solve6_4",
   "A ball falls from 16 m with e=½. Peak height after two bounces?",
   "Each height gets a factor e². Read 16 → 4 → 1 m.",
   "<path class=\"\" d=\"M20 132H300\"/><path class=\"accent\" d=\"M48 20V132Q120 76 192 132Q228 118 264 132\"/><text x=\"80\" y=\"24\" text-anchor=\"middle\">16 m</text><text x=\"120\" y=\"92\" text-anchor=\"middle\">4 m</text><text x=\"229\" y=\"111\" text-anchor=\"middle\">?</text>"
  ]
 ],
 "Centre of mass and rotation": [
  [
   "Move the axis to a fixed hinge",
   "solve7_0",
   "A 3 kg uniform rod of length 2 m pivots at one end. Moment of inertia?",
   "Shift from centre by L/2. Add 3×1² to ML²/12=1. Result 4 kg m².",
   "<rect x=\"50\" y=\"64\" width=\"220\" height=\"25\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"80.5\" text-anchor=\"middle\"></text><circle cx=\"50\" cy=\"76\" r=\"4\" class=\"head\"/><circle cx=\"160\" cy=\"76\" r=\"4\" class=\"head\"/><path class=\"dash\" d=\"M50 30V125M160 30V125\"/><text x=\"50\" y=\"21\" text-anchor=\"middle\">hinge</text><text x=\"160\" y=\"21\" text-anchor=\"middle\">CM</text><text x=\"104\" y=\"118\" text-anchor=\"middle\">1 m</text>"
  ],
  [
   "Erase the hinge reaction",
   "solve7_1",
   "A horizontal 4 m light beam carries 60 N at 1 m from the hinge. Vertical support at the far end?",
   "Take moments about the hinge. 4R=60×1 gives R=15 N.",
   "<rect x=\"40\" y=\"74\" width=\"240\" height=\"13\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"84.5\" text-anchor=\"middle\"></text><circle cx=\"40\" cy=\"80\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M100 80L100 135\"/><path class=\"accent\" d=\"M96.16 127.98L100 135L103.84 127.98\"/><path class=\"accent\" d=\"M280 80L280 22\"/><path class=\"accent\" d=\"M283.84 29.02L280 22L276.16 29.02\"/><text x=\"69\" y=\"63\" text-anchor=\"middle\">1 m</text><text x=\"131\" y=\"127\" text-anchor=\"middle\">60 N</text><text x=\"258\" y=\"26\" text-anchor=\"middle\">R</text>"
  ],
  [
   "Use negative mass",
   "solve7_2",
   "A uniform disc of radius R loses a hole of radius R/2 centred at x=R/2. New centre?",
   "The hole removes 1/4 of the original mass. Divide its negative moment by 3M/4 to get x=−R/6.",
   "<circle cx=\"150\" cy=\"75\" r=\"64\" class=\"\"/><circle cx=\"182\" cy=\"75\" r=\"32\" class=\"fill-warn\"/><circle cx=\"150\" cy=\"75\" r=\"4\" class=\"head\"/><circle cx=\"182\" cy=\"75\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M149 75L101 75\"/><path class=\"accent\" d=\"M108.02 71.16L101 75L108.02 78.84\"/><text x=\"183\" y=\"66\" text-anchor=\"middle\">hole</text><text x=\"91\" y=\"98\" text-anchor=\"middle\">shift</text>"
  ],
  [
   "Add spin and translation about contact",
   "solve7_3",
   "A solid cylinder rolls at v. Angular momentum magnitude about the ground contact?",
   "Both terms point the same way. Add mRv and ½mR²(v/R) to get 3mRv/2.",
   "<circle cx=\"130\" cy=\"76\" r=\"51\" class=\"\"/><path class=\"\" d=\"M20 127H300\"/><path class=\"accent\" d=\"M130 76L228 76\"/><path class=\"accent\" d=\"M220.98 79.84L228 76L220.98 72.16\"/><path class=\"dash\" d=\"M130 76V127\"/><circle cx=\"130\" cy=\"127\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M97 62A36 36 0 0 1 158 53l-10 -2m10 2l1 -9\"/><text x=\"245\" y=\"80\" text-anchor=\"middle\">v</text><text x=\"114\" y=\"105\" text-anchor=\"middle\">R</text><text x=\"130\" y=\"143\" text-anchor=\"middle\">P</text>"
  ],
  [
   "Equate two contact speeds",
   "solve7_4",
   "A nonspinning solid sphere slides at 7 m/s. Speed when pure rolling begins?",
   "Friction impulse J gives v=7−J/m and Rω=5J/(2m). Their intersection gives 5 m/s.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">v</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">t</text><path class=\"accent\" d=\"M38 26L214 54H279\"/><path class=\"\" d=\"M38 124L214 54\"/><circle cx=\"214\" cy=\"54\" r=\"4\" class=\"head\"/><text x=\"66\" y=\"19\" text-anchor=\"middle\">7</text><text x=\"111\" y=\"108\" text-anchor=\"middle\">Rω</text><text x=\"245\" y=\"41\" text-anchor=\"middle\">no slip</text>"
  ]
 ],
 "Gravitation": [
  [
   "Locate the zero field",
   "solve8_0",
   "Masses M and 9M are 12 m apart. Where does gravity cancel?",
   "Inside the gap, distances must be in ratio 1:3. Measure 3 m from M.",
   "<circle cx=\"40\" cy=\"72\" r=\"13\" class=\"\"/><text x=\"40\" y=\"76\" text-anchor=\"middle\">M</text><circle cx=\"280\" cy=\"72\" r=\"25\" class=\"\"/><text x=\"280\" y=\"76\" text-anchor=\"middle\">9M</text><circle cx=\"100\" cy=\"72\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M100 72L66 72\"/><path class=\"accent\" d=\"M73.02 68.16L66 72L73.02 75.84\"/><path class=\"accent\" d=\"M100 72L134 72\"/><path class=\"accent\" d=\"M126.98 75.84L134 72L126.98 68.16\"/><text x=\"70\" y=\"108\" text-anchor=\"middle\">x</text><text x=\"190\" y=\"108\" text-anchor=\"middle\">12−x</text>"
  ],
  [
   "Read a transfer orbit by its ends",
   "solve8_1",
   "An ellipse reaches radii R and 3R. Period relative to a circular orbit of radius R?",
   "The major axis is their sum, so a=2R. Kepler gives a period ratio 2√2.",
   "<path class=\"\" d=\"M90 76H230\"/><ellipse cx=\"160\" cy=\"76\" rx=\"70\" ry=\"60.62\"/><circle cx=\"125\" cy=\"76\" r=\"5\" class=\"head\"/><text x=\"105\" y=\"66\" text-anchor=\"middle\">R</text><text x=\"174\" y=\"66\" text-anchor=\"middle\">3R</text><text x=\"125\" y=\"103\" text-anchor=\"middle\">focus</text>"
  ],
  [
   "Add potentials, not field vectors",
   "solve8_2",
   "Two equal masses M sit at opposite ends of a 2a segment. Escape speed from midpoint?",
   "Field cancels but potential is −2GM/a. Setting total energy to zero gives 2√(GM/a).",
   "<circle cx=\"50\" cy=\"86\" r=\"13\" class=\"\"/><text x=\"50\" y=\"90\" text-anchor=\"middle\">M</text><circle cx=\"270\" cy=\"86\" r=\"13\" class=\"\"/><text x=\"270\" y=\"90\" text-anchor=\"middle\">M</text><path class=\"dash\" d=\"M64 86H256\"/><path class=\"accent\" d=\"M160 86L160 21\"/><path class=\"accent\" d=\"M163.84 28.02L160 21L156.16 28.02\"/><text x=\"105\" y=\"106\" text-anchor=\"middle\">a</text><text x=\"215\" y=\"106\" text-anchor=\"middle\">a</text><text x=\"201\" y=\"29\" text-anchor=\"middle\">escape</text>"
  ],
  [
   "Compare radii from the centre",
   "solve8_3",
   "Where above Earth is g one ninth of its surface value?",
   "Set R+h=3R from inverse square scaling. Height is 2R.",
   "<circle cx=\"82\" cy=\"76\" r=\"44\" class=\"\"/><circle cx=\"82\" cy=\"76\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M82 76L214 76\"/><path class=\"accent\" d=\"M206.98 79.84L214 76L206.98 72.16\"/><circle cx=\"126\" cy=\"76\" r=\"4\" class=\"head\"/><circle cx=\"214\" cy=\"76\" r=\"4\" class=\"head\"/><text x=\"104\" y=\"63\" text-anchor=\"middle\">R</text><text x=\"171\" y=\"62\" text-anchor=\"middle\">h</text><text x=\"249\" y=\"80\" text-anchor=\"middle\">g/9</text>"
  ],
  [
   "Cut the orbit energy in half",
   "solve8_4",
   "What energy must be added to escape from a circular orbit of radius r?",
   "Initial total energy is −GMm/(2r). Raise it to zero, so the required energy equals the current kinetic energy.",
   "<path class=\"\" d=\"M45 27L209 27\"/><text x=\"258\" y=\"31\" text-anchor=\"middle\">escape 0</text><path class=\"\" d=\"M45 69L209 69\"/><text x=\"258\" y=\"73\" text-anchor=\"middle\">−K</text><path class=\"\" d=\"M45 111L209 111\"/><text x=\"258\" y=\"115\" text-anchor=\"middle\">−2K</text><path class=\"accent\" d=\"M86 69L86 27\"/><path class=\"accent\" d=\"M89.84 34.02L86 27L82.16 34.02\"/><text x=\"151\" y=\"58\" text-anchor=\"middle\">add K</text><text x=\"154\" y=\"132\" text-anchor=\"middle\">U = −2K</text>"
  ]
 ],
 "Elasticity and fluid mechanics": [
  [
   "Match pressure at one level",
   "solve9_0",
   "An open U-tube has 10 cm oil of density 0.8 g/cm³ above the interface. Water head?",
   "Draw a horizontal through the interface. Equate ρh on both sides. Water rises 8 cm above that level.",
   "<path class=\"\" d=\"M70 16V131H250V16M99 16V103H221V16\"/><rect x=\"70\" y=\"24\" width=\"29\" height=\"70\" rx=\"3\" class=\"fill-warn\"/><rect x=\"221\" y=\"38\" width=\"29\" height=\"56\" rx=\"3\" class=\"fill-soft\"/><path class=\"dash\" d=\"M42 94H276\"/><text x=\"137\" y=\"50\" text-anchor=\"middle\">10 cm</text><text x=\"186\" y=\"72\" text-anchor=\"middle\">h</text>"
  ],
  [
   "Push a floating cube down",
   "solve9_1",
   "A cube of side 10 cm is depressed 2 cm while still partly submerged. Extra buoyancy in water for g=10?",
   "Highlight only the additional volume. 1000×10×0.1²×0.02=2 N.",
   "<path class=\"\" d=\"M20 72H300\"/><rect x=\"111\" y=\"31\" width=\"98\" height=\"98\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"84.0\" text-anchor=\"middle\"></text><rect x=\"111\" y=\"72\" width=\"98\" height=\"20\" rx=\"3\" class=\"fill-warn\"/><path class=\"accent\" d=\"M160 13L160 59\"/><path class=\"accent\" d=\"M156.16 51.98L160 59L163.84 51.98\"/><text x=\"244\" y=\"87\" text-anchor=\"middle\">2 cm</text><text x=\"160\" y=\"119\" text-anchor=\"middle\">cube</text>"
  ],
  [
   "Find the limiting capillary height",
   "solve9_2",
   "A tube would draw water up 8 cm but is only 5 cm above the reservoir. Does it overflow?",
   "At equilibrium it rises to the rim and the meniscus flattens. Its curvature radius increases by 8/5.",
   "<path class=\"\" d=\"M112 44V136M154 44V136M24 120H292\"/><path class=\"accent\" d=\"M112 45Q133 56 154 45\"/><path class=\"dash\" d=\"M112 44V12H154V44\"/><text x=\"208\" y=\"23\" text-anchor=\"middle\">ideal rise</text><text x=\"191\" y=\"82\" text-anchor=\"middle\">5 cm</text>"
  ],
  [
   "Square the pipe diameter ratio",
   "solve9_3",
   "Diameter narrows from 6 cm to 2 cm. Inlet speed 2 m/s. Outlet speed?",
   "Use continuity for steady incompressible flow. Area ratio 9 gives 18 m/s.",
   "<path class=\"\" d=\"M30 30H108L204 60H290M30 120H108L204 90H290\"/><path class=\"accent\" d=\"M48 75L81 75\"/><path class=\"accent\" d=\"M73.98 78.84L81 75L73.98 71.16\"/><path class=\"accent\" d=\"M195 75L287 75\"/><path class=\"accent\" d=\"M279.98 78.84L287 75L279.98 71.16\"/><text x=\"70\" y=\"20\" text-anchor=\"middle\">6 cm</text><text x=\"248\" y=\"48\" text-anchor=\"middle\">2 cm</text>"
  ],
  [
   "Separate gauge and absolute pressure",
   "solve9_4",
   "At 20 m depth in water, what is absolute pressure? Take g=10 and atmosphere 100 kPa.",
   "Start at atmospheric pressure. Add ρgh=200 kPa for a total of 300 kPa.",
   "<rect x=\"40\" y=\"44\" width=\"240\" height=\"84\" rx=\"3\" class=\"fill-soft\"/><path class=\"accent\" d=\"M70 15L70 43\"/><path class=\"accent\" d=\"M66.16 35.98L70 43L73.84 35.98\"/><path class=\"accent\" d=\"M130 15L130 43\"/><path class=\"accent\" d=\"M126.16 35.98L130 43L133.84 35.98\"/><path class=\"accent\" d=\"M190 15L190 43\"/><path class=\"accent\" d=\"M186.16 35.98L190 43L193.84 35.98\"/><path class=\"accent\" d=\"M250 15L250 43\"/><path class=\"accent\" d=\"M246.16 35.98L250 43L253.84 35.98\"/><path class=\"dash\" d=\"M123 44V122\"/><circle cx=\"123\" cy=\"122\" r=\"4\" class=\"head\"/><text x=\"154\" y=\"78\" text-anchor=\"middle\">20 m</text><text x=\"220\" y=\"115\" text-anchor=\"middle\">P ?</text>"
  ]
 ],
 "Thermal expansion and heat": [
  [
   "Check for leftover ice",
   "solve10_0",
   "Mix 100 g water at 40°C with 100 g ice at 0°C. Use c=1 and L=80 in calories.",
   "Cooling gives 4000 cal. Melting all needs 8000 cal. Only 50 g melts, so final temperature is 0°C.",
   "<text x=\"62\" y=\"48\" text-anchor=\"middle\">available</text><text x=\"62\" y=\"108\" text-anchor=\"middle\">needed</text><rect x=\"107\" y=\"28\" width=\"92\" height=\"27\" rx=\"3\" class=\"fill-warn\"/><rect x=\"107\" y=\"88\" width=\"184\" height=\"27\" rx=\"3\" class=\"fill-soft\"/><path class=\"dash\" d=\"M107 17V131\"/><text x=\"152\" y=\"46\" text-anchor=\"middle\">4000</text><text x=\"199\" y=\"106\" text-anchor=\"middle\">8000</text>"
  ],
  [
   "Replace the vessel by water",
   "solve10_1",
   "A calorimeter has water equivalent 20 g. It contains 80 g water at 20°C. Add 100 g water at 60°C. Final temperature?",
   "Group the vessel with the cold side. Equal effective masses give 40°C if insulated.",
   "<rect x=\"29\" y=\"51\" width=\"104\" height=\"63\" rx=\"3\" class=\"fill-soft\"/><text x=\"81.0\" y=\"86.5\" text-anchor=\"middle\">80 g water</text><rect x=\"29\" y=\"114\" width=\"104\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"81.0\" y=\"130.0\" text-anchor=\"middle\">20 g vessel</text><rect x=\"184\" y=\"51\" width=\"104\" height=\"87\" rx=\"3\" class=\"fill-soft\"/><text x=\"236.0\" y=\"98.5\" text-anchor=\"middle\">100 g hot</text><text x=\"80\" y=\"33\" text-anchor=\"middle\">20°C</text><text x=\"236\" y=\"33\" text-anchor=\"middle\">60°C</text>"
  ],
  [
   "Draw a thermal voltage divider",
   "solve10_2",
   "Slabs have thermal resistances 2 and 3 K/W between 100°C and 0°C. Junction temperature?",
   "Steady heat rate 100/5=20 W. First drop 40 K, leaving 60°C.",
   "<rect x=\"36\" y=\"53\" width=\"98\" height=\"43\" rx=\"3\" class=\"fill-soft\"/><text x=\"85.0\" y=\"78.5\" text-anchor=\"middle\">2 K/W</text><rect x=\"134\" y=\"53\" width=\"147\" height=\"43\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.5\" y=\"78.5\" text-anchor=\"middle\">3 K/W</text><text x=\"41\" y=\"37\" text-anchor=\"middle\">100°C</text><text x=\"134\" y=\"119\" text-anchor=\"middle\">T ?</text><text x=\"275\" y=\"37\" text-anchor=\"middle\">0°C</text><path class=\"accent\" d=\"M67 137L258 137\"/><path class=\"accent\" d=\"M250.98 140.84L258 137L250.98 133.16\"/>"
  ],
  [
   "Subtract expansion of the flask",
   "solve10_3",
   "Liquid and vessel volume coefficients are 9 and 3 ×10⁻⁴/K. Overflow for 1 L heated by 10 K?",
   "Use relative expansion (9−3)×10⁻⁴×1000×10=6 mL.",
   "<text x=\"62\" y=\"48\" text-anchor=\"middle\">liquid</text><text x=\"62\" y=\"108\" text-anchor=\"middle\">vessel</text><rect x=\"107\" y=\"28\" width=\"171\" height=\"27\" rx=\"3\" class=\"fill-warn\"/><rect x=\"107\" y=\"88\" width=\"57\" height=\"27\" rx=\"3\" class=\"fill-soft\"/><path class=\"dash\" d=\"M107 17V131\"/><path class=\"dash\" d=\"M164 65V82H278V65\"/><text x=\"222\" y=\"77\" text-anchor=\"middle\">spill</text>"
  ],
  [
   "Count only net radiation",
   "solve10_4",
   "A body at 600 K faces surroundings at 300 K. What fraction of emitted power is net loss?",
   "For a grey body in a large black enclosure, subtract incoming radiation. 1−(300/600)⁴=15/16.",
   "<circle cx=\"147\" cy=\"77\" r=\"38\" class=\"\"/><path class=\"accent\" d=\"M185 65L285 65\"/><path class=\"accent\" d=\"M277.98 68.84L285 65L277.98 61.16\"/><path class=\"accent\" d=\"M243 97L186 97\"/><path class=\"accent\" d=\"M193.02 93.16L186 97L193.02 100.84\"/><text x=\"147\" y=\"82\" text-anchor=\"middle\">600 K</text><text x=\"250\" y=\"49\" text-anchor=\"middle\">out</text><text x=\"248\" y=\"119\" text-anchor=\"middle\">in · 300 K</text>"
  ]
 ],
 "Thermodynamics": [
  [
   "Close the PV triangle",
   "solve11_0",
   "A clockwise triangular cycle spans 3 L and 200 kPa. Net work by the gas?",
   "Use enclosed area, not the bounding box. ½×3×200=300 J since kPa·L is J.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">P</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">V</text><path class=\"fill-warn\" d=\"M76 105V29L259 105Z\"/><path class=\"accent\" d=\"M76 90L76 43\"/><path class=\"accent\" d=\"M79.84 50.02L76 43L72.16 50.02\"/><path class=\"accent\" d=\"M238 105L134 105\"/><path class=\"accent\" d=\"M141.02 101.16L134 105L141.02 108.84\"/><text x=\"169\" y=\"118\" text-anchor=\"middle\">3 L</text><text x=\"135\" y=\"41\" text-anchor=\"middle\">200 kPa</text>"
  ],
  [
   "Mirror the heat-engine arrows",
   "solve11_1",
   "An engine takes 800 J and rejects 500 J. Efficiency?",
   "Find work from the difference, then divide by input. 300/800=37.5%.",
   "<rect x=\"108\" y=\"52\" width=\"100\" height=\"42\" rx=\"3\" class=\"fill-soft\"/><text x=\"158.0\" y=\"77.0\" text-anchor=\"middle\">engine</text><path class=\"accent\" d=\"M158 12L158 51\"/><path class=\"accent\" d=\"M154.16 43.98L158 51L161.84 43.98\"/><path class=\"accent\" d=\"M158 95L158 139\"/><path class=\"accent\" d=\"M154.16 131.98L158 139L161.84 131.98\"/><path class=\"accent\" d=\"M208 73L281 73\"/><path class=\"accent\" d=\"M273.98 76.84L281 73L273.98 69.16\"/><text x=\"196\" y=\"26\" text-anchor=\"middle\">800 J</text><text x=\"196\" y=\"128\" text-anchor=\"middle\">500 J</text><text x=\"253\" y=\"56\" text-anchor=\"middle\">W</text>"
  ],
  [
   "Compare PV products",
   "solve11_2",
   "One mole goes from (2 L, 300 kPa) to (6 L, 100 kPa). Internal energy change for an ideal gas?",
   "Equal PV means equal endpoint temperature. ΔU=0 even if the path is not isothermal.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">P</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">V</text><circle cx=\"110\" cy=\"28\" r=\"4\" class=\"head\"/><circle cx=\"254\" cy=\"92\" r=\"4\" class=\"head\"/><path class=\"dash\" d=\"M38 28H110V124M38 92H254V124\"/><text x=\"132\" y=\"25\" text-anchor=\"middle\">A</text><text x=\"272\" y=\"91\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Read heat from two signed transfers",
   "solve11_3",
   "A gas loses 40 J heat and receives 70 J work. Change in U?",
   "Mark arrows into the system positive. ΔU=70−40=30 J.",
   "<rect x=\"111\" y=\"42\" width=\"98\" height=\"71\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"81.5\" text-anchor=\"middle\">gas</text><path class=\"accent\" d=\"M22 78L110 78\"/><path class=\"accent\" d=\"M102.98 81.84L110 78L102.98 74.16\"/><path class=\"accent\" d=\"M209 78L290 78\"/><path class=\"accent\" d=\"M282.98 81.84L290 78L282.98 74.16\"/><text x=\"67\" y=\"61\" text-anchor=\"middle\">70 J work</text><text x=\"254\" y=\"61\" text-anchor=\"middle\">40 J heat</text>"
  ],
  [
   "Use absolute temperatures",
   "solve11_4",
   "Ideal refrigerator between 250 K and 300 K. Heat removed for 20 J work?",
   "COP=250/(300−250)=5. Cold-side heat is 100 J.",
   "<path class=\"\" d=\"M45 27L209 27\"/><text x=\"258\" y=\"31\" text-anchor=\"middle\">300 K</text><path class=\"\" d=\"M45 69L209 69\"/><text x=\"258\" y=\"73\" text-anchor=\"middle\">250 K</text><path class=\"accent\" d=\"M114 69L114 27\"/><path class=\"accent\" d=\"M117.84 34.02L114 27L110.16 34.02\"/><path class=\"accent\" d=\"M41 113L114 70\"/><path class=\"accent\" d=\"M109.90 76.87L114 70L106.00 70.26\"/><text x=\"154\" y=\"53\" text-anchor=\"middle\">lift</text><text x=\"114\" y=\"123\" text-anchor=\"middle\">20 J</text>"
  ]
 ],
 "Kinetic theory of gases": [
  [
   "Count molecules before comparing energy",
   "solve12_0",
   "Equal masses of H₂ and O₂ at equal T. Ratio of total translational kinetic energies?",
   "Energy per molecule is equal. Molecule counts vary inversely with molar mass. Ratio 16:1.",
   "<path class=\"dash\" d=\"M160 12V139\"/><text x=\"80\" y=\"20\" text-anchor=\"middle\">H₂</text><text x=\"240\" y=\"20\" text-anchor=\"middle\">O₂</text><circle cx=\"49\" cy=\"45\" r=\"5\" class=\"head\"/><circle cx=\"70\" cy=\"45\" r=\"5\" class=\"head\"/><circle cx=\"91\" cy=\"45\" r=\"5\" class=\"head\"/><circle cx=\"112\" cy=\"45\" r=\"5\" class=\"head\"/><circle cx=\"49\" cy=\"68\" r=\"5\" class=\"head\"/><circle cx=\"70\" cy=\"68\" r=\"5\" class=\"head\"/><circle cx=\"91\" cy=\"68\" r=\"5\" class=\"head\"/><circle cx=\"112\" cy=\"68\" r=\"5\" class=\"head\"/><circle cx=\"49\" cy=\"91\" r=\"5\" class=\"head\"/><circle cx=\"70\" cy=\"91\" r=\"5\" class=\"head\"/><circle cx=\"91\" cy=\"91\" r=\"5\" class=\"head\"/><circle cx=\"112\" cy=\"91\" r=\"5\" class=\"head\"/><circle cx=\"49\" cy=\"114\" r=\"5\" class=\"head\"/><circle cx=\"70\" cy=\"114\" r=\"5\" class=\"head\"/><circle cx=\"91\" cy=\"114\" r=\"5\" class=\"head\"/><circle cx=\"112\" cy=\"114\" r=\"5\" class=\"head\"/><circle cx=\"240\" cy=\"80\" r=\"5\" class=\"head\"/>"
  ],
  [
   "Match molecular speeds",
   "solve12_1",
   "At what temperature does O₂ match the RMS speed of H₂ at 300 K?",
   "Set T/M equal. Multiply 300 by 32/2 to get 4800 K in the ideal molecular model.",
   "<path class=\"\" d=\"M48 18V126H279\"/><path class=\"accent\" d=\"M48 126L264 18\"/><circle cx=\"61.5\" cy=\"119.25\" r=\"4\" class=\"head\"/><circle cx=\"264\" cy=\"18\" r=\"4\" class=\"head\"/><text x=\"32\" y=\"26\" text-anchor=\"middle\">T</text><text x=\"294\" y=\"139\" text-anchor=\"middle\">M</text><text x=\"102\" y=\"127\" text-anchor=\"middle\">H₂</text><text x=\"280\" y=\"32\" text-anchor=\"middle\">O₂</text><text x=\"117\" y=\"51\" text-anchor=\"middle\">same T/M</text><text x=\"156\" y=\"31\" text-anchor=\"middle\">speed fixed</text>"
  ],
  [
   "Free path scales with area",
   "solve12_2",
   "At fixed number density, double the hard-sphere diameter. Mean free path factor?",
   "The collision target is a disc of radius d. Its area quadruples, so the path becomes one quarter.",
   "<path class=\"dash\" d=\"M160 12V139\"/><text x=\"80\" y=\"20\" text-anchor=\"middle\">diameter d</text><text x=\"240\" y=\"20\" text-anchor=\"middle\">diameter 2d</text><circle cx=\"80\" cy=\"82\" r=\"24\" class=\"\"/><circle cx=\"240\" cy=\"82\" r=\"48\" class=\"\"/><path class=\"accent\" d=\"M80 82L104 82\"/><path class=\"accent\" d=\"M240 82L288 82\"/>"
  ],
  [
   "Separate random motion from drift",
   "solve12_3",
   "Every molecule has speed 300 m/s in isotropic directions. RMS x component?",
   "Equal mean squares divide v² into three, not v into three. Result 300/√3 m/s.",
   "<rect x=\"23\" y=\"52\" width=\"91\" height=\"46\" rx=\"3\" class=\"fill-soft\"/><text x=\"68.5\" y=\"79.0\" text-anchor=\"middle\">⟨vₓ²⟩</text><rect x=\"114\" y=\"52\" width=\"91\" height=\"46\" rx=\"3\" class=\"fill-soft\"/><text x=\"159.5\" y=\"79.0\" text-anchor=\"middle\">⟨vᵧ²⟩</text><rect x=\"205\" y=\"52\" width=\"91\" height=\"46\" rx=\"3\" class=\"fill-soft\"/><text x=\"250.5\" y=\"79.0\" text-anchor=\"middle\">⟨vz²⟩</text><text x=\"160\" y=\"29\" text-anchor=\"middle\">90 000 m²/s²</text><text x=\"160\" y=\"126\" text-anchor=\"middle\">three equal shares</text>"
  ],
  [
   "Mix gases by heat capacity",
   "solve12_4",
   "Equal moles of monatomic gas at 500 K and rigid diatomic gas at 300 K mix in an insulated rigid vessel. Final T?",
   "Weight temperatures by constant-volume capacities 3:5. (1500+1500)/8=375 K.",
   "<rect x=\"36\" y=\"44\" width=\"93\" height=\"67\" rx=\"3\" class=\"fill-soft\"/><text x=\"82.5\" y=\"81.5\" text-anchor=\"middle\">500 K</text><rect x=\"129\" y=\"44\" width=\"155\" height=\"67\" rx=\"3\" class=\"fill-soft\"/><text x=\"206.5\" y=\"81.5\" text-anchor=\"middle\">300 K</text><text x=\"82\" y=\"131\" text-anchor=\"middle\">3 parts</text><text x=\"207\" y=\"131\" text-anchor=\"middle\">5 parts</text>"
  ]
 ],
 "Simple harmonic motion": [
  [
   "Shift the equilibrium first",
   "solve13_0",
   "A mass stretches a spring by 10 cm at rest. Released from natural length. Maximum extension?",
   "Motion is symmetric about the new equilibrium. Amplitude is 10 cm so the bottom lies 20 cm below natural length.",
   "<path class=\"\" d=\"M45 27L209 27\"/><text x=\"258\" y=\"31\" text-anchor=\"middle\">natural</text><path class=\"\" d=\"M45 69L209 69\"/><text x=\"258\" y=\"73\" text-anchor=\"middle\">balance</text><path class=\"\" d=\"M45 111L209 111\"/><text x=\"258\" y=\"115\" text-anchor=\"middle\">bottom</text><path class=\"accent\" d=\"M81 27L81 69\"/><path class=\"accent\" d=\"M77.16 61.98L81 69L84.84 61.98\"/><path class=\"accent\" d=\"M81 69L81 111\"/><path class=\"accent\" d=\"M77.16 103.98L81 111L84.84 103.98\"/><text x=\"122\" y=\"51\" text-anchor=\"middle\">10 cm</text><text x=\"122\" y=\"96\" text-anchor=\"middle\">A</text>"
  ],
  [
   "Read phase from direction",
   "solve13_1",
   "At x=A/2 moving left, what is the phase for x=A cos θ in one cycle?",
   "Leftward velocity requires sin θ positive. Choose π/3, not 5π/3.",
   "<circle cx=\"150\" cy=\"75\" r=\"58\" class=\"\"/><path class=\"\" d=\"M75 75H239\"/><path class=\"accent\" d=\"M150 75L179 24.77\"/><path class=\"dash\" d=\"M179 25V125\"/><path class=\"accent\" d=\"M179 25L134 25\"/><path class=\"accent\" d=\"M141.02 21.16L134 25L141.02 28.84\"/><text x=\"211\" y=\"43\" text-anchor=\"middle\">left</text><text x=\"197\" y=\"92\" text-anchor=\"middle\">A/2</text>"
  ],
  [
   "Combine two perpendicular phasors",
   "solve13_2",
   "Two same-frequency collinear SHMs have amplitudes 3 and 4 cm, phase difference π/2. Net amplitude?",
   "Draw phasors at right angles. Their resultant has amplitude 5 cm.",
   "<path class=\"accent\" d=\"M84 122L204 122\"/><path class=\"accent\" d=\"M196.98 125.84L204 122L196.98 118.16\"/><path class=\"accent\" d=\"M204 122L204 32\"/><path class=\"accent\" d=\"M207.84 39.02L204 32L200.16 39.02\"/><path class=\"dash\" d=\"M84 122L204 32\"/><text x=\"144\" y=\"140\" text-anchor=\"middle\">4</text><text x=\"222\" y=\"81\" text-anchor=\"middle\">3</text><text x=\"117\" y=\"68\" text-anchor=\"middle\">A ?</text>"
  ],
  [
   "Remove gravity with the static stretch",
   "solve13_3",
   "Vertical spring extends 0.1 m under its mass. Find period for g=10.",
   "k/m=g/extension. Period is 2π√(0.1/10)=0.2π s.",
   "<path class=\"\" d=\"M55 17H239\"/><g transform=\"translate(107 17) rotate(90)\"><path class=\"\" d=\"M0 0h10l6 -10 12 20 6 -10l6 -10 12 20 6 -10l6 -10 12 20 6 -10h10\"/></g><rect x=\"84\" y=\"109\" width=\"46\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"107.0\" y=\"127.0\" text-anchor=\"middle\">m</text><path class=\"dash\" d=\"M126 60H192M130 109H192\"/><path class=\"accent\" d=\"M181 60L181 109\"/><path class=\"accent\" d=\"M177.16 101.98L181 109L184.84 101.98\"/><text x=\"240\" y=\"88\" text-anchor=\"middle\">0.1 m</text>"
  ],
  [
   "Read speed from remaining energy",
   "solve13_4",
   "At x=0.6A, what fraction of maximum speed remains?",
   "Potential fraction is 0.36. Speed ratio is √0.64=0.8.",
   "<rect x=\"35\" y=\"52\" width=\"250\" height=\"42\" rx=\"3\" class=\"fill-soft\"/><rect x=\"35\" y=\"52\" width=\"90\" height=\"42\" rx=\"3\" class=\"fill-warn\"/><text x=\"80\" y=\"78\" text-anchor=\"middle\">U</text><text x=\"206\" y=\"78\" text-anchor=\"middle\">K</text><text x=\"160\" y=\"122\" text-anchor=\"middle\">U + K = constant</text>"
  ]
 ],
 "Waves and sound": [
  [
   "Count loops between fixed ends",
   "solve14_0",
   "A 1.2 m string has three loops at 150 Hz. Wave speed?",
   "Each loop is λ/2. Thus λ=0.8 m and v=120 m/s.",
   "<path class=\"\" d=\"M20 77H300\"/><path class=\"accent\" d=\"M31.00,77.00 35.03,70.25 39.06,63.65 43.09,57.33 47.12,51.44 51.16,46.11 55.19,41.44 59.22,37.54 63.25,34.50 67.28,32.38 71.31,31.22 75.34,31.06 79.38,31.88 83.41,33.69 87.44,36.43 91.47,40.05 95.50,44.47 99.53,49.60 103.56,55.32 107.59,61.50 111.62,68.03 115.66,74.74 119.69,81.51 123.72,88.18 127.75,94.60 131.78,100.65 135.81,106.18 139.84,111.08 143.88,115.25 147.91,118.58 151.94,121.02 155.97,122.50 160.00,123.00 164.03,122.50 168.06,121.02 172.09,118.58 176.12,115.25 180.16,111.08 184.19,106.18 188.22,100.65 192.25,94.60 196.28,88.18 200.31,81.51 204.34,74.74 208.38,68.03 212.41,61.50 216.44,55.32 220.47,49.60 224.50,44.47 228.53,40.05 232.56,36.43 236.59,33.69 240.62,31.88 244.66,31.06 248.69,31.22 252.72,32.38 256.75,34.50 260.78,37.54 264.81,41.44 268.84,46.11 272.88,51.44 276.91,57.33 280.94,63.65 284.97,70.25 289.00,77.00\"/><path class=\"dash\" d=\"M31.00,77.00 35.03,83.75 39.06,90.35 43.09,96.67 47.12,102.56 51.16,107.89 55.19,112.56 59.22,116.46 63.25,119.50 67.28,121.62 71.31,122.78 75.34,122.94 79.38,122.12 83.41,120.31 87.44,117.57 91.47,113.95 95.50,109.53 99.53,104.40 103.56,98.68 107.59,92.50 111.62,85.97 115.66,79.26 119.69,72.49 123.72,65.82 127.75,59.40 131.78,53.35 135.81,47.82 139.84,42.92 143.88,38.75 147.91,35.42 151.94,32.98 155.97,31.50 160.00,31.00 164.03,31.50 168.06,32.98 172.09,35.42 176.12,38.75 180.16,42.92 184.19,47.82 188.22,53.35 192.25,59.40 196.28,65.82 200.31,72.49 204.34,79.26 208.38,85.97 212.41,92.50 216.44,98.68 220.47,104.40 224.50,109.53 228.53,113.95 232.56,117.57 236.59,120.31 240.62,122.12 244.66,122.94 248.69,122.78 252.72,121.62 256.75,119.50 260.78,116.46 264.81,112.56 268.84,107.89 272.88,102.56 276.91,96.67 280.94,90.35 284.97,83.75 289.00,77.00\"/><circle cx=\"31\" cy=\"77\" r=\"4\" class=\"head\"/><circle cx=\"117\" cy=\"77\" r=\"4\" class=\"head\"/><circle cx=\"203\" cy=\"77\" r=\"4\" class=\"head\"/><circle cx=\"289\" cy=\"77\" r=\"4\" class=\"head\"/><text x=\"160\" y=\"142\" text-anchor=\"middle\">1.2 m</text>"
  ],
  [
   "Read motion from local slope",
   "solve14_1",
   "A right-moving wave rises with x at P. Which way is P moving?",
   "Use ∂y/∂t=−v ∂y/∂x. Positive slope means downward motion.",
   "<path class=\"accent\" d=\"M28.05,78.00 32.18,82.31 36.30,86.58 40.42,90.77 44.55,94.84 48.67,98.74 52.79,102.45 56.92,105.91 61.04,109.11 65.16,112.01 69.29,114.58 73.41,116.80 77.53,118.65 81.66,120.11 85.78,121.15 89.90,121.79 94.03,122.00 98.15,121.79 102.27,121.15 106.40,120.11 110.52,118.65 114.64,116.80 118.77,114.58 122.89,112.01 127.01,109.11 131.14,105.91 135.26,102.45 139.38,98.74 143.51,94.84 147.63,90.77 151.75,86.58 155.88,82.31 160.00,78.00 164.12,73.69 168.25,69.42 172.37,65.23 176.49,61.16 180.62,57.26 184.74,53.55 188.86,50.09 192.99,46.89 197.11,43.99 201.23,41.42 205.36,39.20 209.48,37.35 213.60,35.89 217.73,34.85 221.85,34.21 225.97,34.00 230.10,34.21 234.22,34.85 238.34,35.89 242.47,37.35 246.59,39.20 250.71,41.42 254.84,43.99 258.96,46.89 263.08,50.09 267.21,53.55 271.33,57.26 275.45,61.16 279.58,65.23 283.70,69.42 287.82,73.69 291.95,78.00\"/><circle cx=\"160\" cy=\"78\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M160 78L160 132\"/><path class=\"accent\" d=\"M156.16 124.98L160 132L163.84 124.98\"/><path class=\"accent\" d=\"M54 19L142 19\"/><path class=\"accent\" d=\"M134.98 22.84L142 19L134.98 15.16\"/><text x=\"177\" y=\"78\" text-anchor=\"middle\">P</text><text x=\"193\" y=\"23\" text-anchor=\"middle\">wave</text>"
  ],
  [
   "Subtract consecutive resonances",
   "solve14_2",
   "Closed pipe resonates at 17 and 51 cm successively. Frequency 500 Hz. Speed?",
   "Same end correction cancels. Difference is λ/2=34 cm. Speed 340 m/s.",
   "<path class=\"\" d=\"M116 26H33V59H116M282 84H33V117H282\"/><path class=\"dash\" d=\"M116 36V137M282 86V137\"/><text x=\"75\" y=\"47\" text-anchor=\"middle\">17 cm</text><text x=\"157\" y=\"105\" text-anchor=\"middle\">51 cm</text><text x=\"199\" y=\"139\" text-anchor=\"middle\">extra λ/2</text>"
  ],
  [
   "Use path difference at a point",
   "solve14_3",
   "Coherent in-phase sources are 5 m and 8 m from P. Wavelength 2 m. Maximum or minimum?",
   "Subtract paths. 3 m is 1.5 wavelengths, giving a minimum. Complete silence requires equal amplitudes.",
   "<circle cx=\"118\" cy=\"29\" r=\"4\" class=\"head\"/><circle cx=\"90\" cy=\"125\" r=\"4\" class=\"head\"/><circle cx=\"218\" cy=\"29\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M118 29L218 29\"/><path class=\"accent\" d=\"M90 125L218 29\"/><text x=\"94\" y=\"32\" text-anchor=\"middle\">S₁</text><text x=\"68\" y=\"129\" text-anchor=\"middle\">S₂</text><text x=\"236\" y=\"32\" text-anchor=\"middle\">P</text><text x=\"167\" y=\"19\" text-anchor=\"middle\">5 m</text><text x=\"169\" y=\"88\" text-anchor=\"middle\">8 m</text>"
  ],
  [
   "Use the direction of the beat change",
   "solve14_4",
   "A fork beats 4 times/s with 256 Hz. Adding wax reduces beats to 2. Original frequency?",
   "Wax lowers frequency. The fork must have started above 256 Hz, so 260 Hz.",
   "<path class=\"\" d=\"M20 81H300\"/><circle cx=\"60\" cy=\"81\" r=\"4\" class=\"head\"/><circle cx=\"160\" cy=\"81\" r=\"4\" class=\"head\"/><circle cx=\"260\" cy=\"81\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M260 52L210 52\"/><path class=\"accent\" d=\"M217.02 48.16L210 52L217.02 55.84\"/><text x=\"60\" y=\"103\" text-anchor=\"middle\">252</text><text x=\"160\" y=\"103\" text-anchor=\"middle\">256</text><text x=\"260\" y=\"103\" text-anchor=\"middle\">260</text><text x=\"233\" y=\"35\" text-anchor=\"middle\">wax</text>"
  ]
 ],
 "Electric charge, field and potential": [
  [
   "Complete a cube at the corner",
   "solve15_0",
   "Charge q at one corner of a cube. Flux through one opposite face?",
   "Join eight cubes. Each large face gets q/(6ε₀). The requested small face is one quarter of that, q/(24ε₀).",
   "<rect x=\"92\" y=\"15\" width=\"120\" height=\"120\" rx=\"3\" class=\"fill-soft\"/><path class=\"\" d=\"M152 15V135M92 75H212\"/><rect x=\"152\" y=\"15\" width=\"60\" height=\"60\" rx=\"3\" class=\"fill-warn\"/><text x=\"258\" y=\"49\" text-anchor=\"middle\">¼ face</text><text x=\"55\" y=\"83\" text-anchor=\"middle\">face</text>"
  ],
  [
   "Subtract a missing arc",
   "solve15_1",
   "A uniformly positive ring lacks a 60° arc. Direction of E at the centre?",
   "Full ring gives zero. Reverse the field of the absent arc. The remaining field points into the gap.",
   "<path class=\"accent\" d=\"M202 45A60 60 0 1 0 202 105\"/><path class=\"dash\" d=\"M202 45A60 60 0 0 1 202 105M202 45L150 75L202 105\"/><path class=\"accent\" d=\"M150 75L248 75\"/><path class=\"accent\" d=\"M240.98 78.84L248 75L240.98 71.16\"/><text x=\"265\" y=\"79\" text-anchor=\"middle\">E</text>"
  ],
  [
   "Cancel a dipole pair at a square centre",
   "solve15_2",
   "Three corners of a square carry identical positive charges. Field direction at centre?",
   "The two occupied opposite corners cancel. The remaining charge pushes toward the empty corner.",
   "<path class=\"\" d=\"M101 22H211V132H101Z\"/><circle cx=\"101\" cy=\"22\" r=\"4\" class=\"head\"/><circle cx=\"101\" cy=\"132\" r=\"4\" class=\"head\"/><circle cx=\"211\" cy=\"132\" r=\"4\" class=\"head\"/><path class=\"dash\" d=\"M101 22L211 132\"/><path class=\"accent\" d=\"M156 77L211 22\"/><path class=\"accent\" d=\"M208.75 29.68L211 22L203.32 24.25\"/><text x=\"250\" y=\"24\" text-anchor=\"middle\">empty</text>"
  ],
  [
   "Use perpendicular plate separation",
   "solve15_3",
   "A charge of 2 μC moves 3 cm along a 100 V/m field and 4 cm across it. Field work?",
   "Only the parallel displacement matters. qEΔx=6 μJ.",
   "<path class=\"accent\" d=\"M35 32L285 32\"/><path class=\"accent\" d=\"M277.98 35.84L285 32L277.98 28.16\"/><path class=\"accent\" d=\"M35 76L285 76\"/><path class=\"accent\" d=\"M277.98 79.84L285 76L277.98 72.16\"/><path class=\"accent\" d=\"M35 120L285 120\"/><path class=\"accent\" d=\"M277.98 123.84L285 120L277.98 116.16\"/><path class=\"\" d=\"M105 120L171 32\"/><path class=\"dash\" d=\"M171 32V120\"/><text x=\"136\" y=\"140\" text-anchor=\"middle\">3 cm</text><text x=\"207\" y=\"62\" text-anchor=\"middle\">4 cm</text>"
  ],
  [
   "Measure slope on a potential map",
   "solve15_4",
   "Parallel equipotentials 12 V and 4 V are 2 cm apart. Uniform field?",
   "Point from high V to low V. Divide the 8 V drop by 0.02 m to obtain 400 V/m.",
   "<path class=\"\" d=\"M71 32V131M249 32V131\"/><path class=\"accent\" d=\"M71 77L249 77\"/><path class=\"accent\" d=\"M241.98 80.84L249 77L241.98 73.16\"/><text x=\"71\" y=\"23\" text-anchor=\"middle\">12 V</text><text x=\"249\" y=\"23\" text-anchor=\"middle\">4 V</text><text x=\"160\" y=\"103\" text-anchor=\"middle\">2 cm</text>"
  ]
 ],
 "Capacitance and dielectrics": [
  [
   "Trace a floating middle plate",
   "solve16_0",
   "Three equally spaced plates have both outer plates joined. Each gap gives C. Equivalent?",
   "Colour the two outer plates as one node. Both gaps span the same two nodes, so 2C.",
   "<path class=\"accent\" d=\"M78 105V25H242V105\"/><path class=\"\" d=\"M160 47V135\"/><text x=\"160\" y=\"17\" text-anchor=\"middle\">A</text><text x=\"160\" y=\"144\" text-anchor=\"middle\">B</text><text x=\"119\" y=\"83\" text-anchor=\"middle\">C</text><text x=\"201\" y=\"83\" text-anchor=\"middle\">C</text>"
  ],
  [
   "Choose the breakdown bottleneck",
   "solve16_1",
   "2 μF and 4 μF initially uncharged in series each withstand 100 V. Maximum total?",
   "Equal charge makes the smaller capacitor reach 100 V first. The other has 50 V. Limit 150 V.",
   "<path class=\"\" d=\"M22 77H80M80 46V108M94 46V108M94 77H213M213 46V108M227 46V108M227 77H295\"/><text x=\"87\" y=\"29\" text-anchor=\"middle\">2 μF</text><text x=\"220\" y=\"29\" text-anchor=\"middle\">4 μF</text><text x=\"87\" y=\"130\" text-anchor=\"middle\">2V</text><text x=\"220\" y=\"130\" text-anchor=\"middle\">V</text>"
  ],
  [
   "Replace a metal insert by zero thickness",
   "solve16_2",
   "A 2 mm isolated conducting slab is placed inside a 6 mm air gap. Capacitance factor?",
   "Field inside metal vanishes. Keep only the two air thicknesses, 4 mm total. C increases by 6/4=1.5.",
   "<path class=\"\" d=\"M48 17V132M270 17V132\"/><rect x=\"110\" y=\"26\" width=\"74\" height=\"99\" rx=\"3\" class=\"fill-soft\"/><text x=\"147.0\" y=\"79.5\" text-anchor=\"middle\">E = 0</text><path class=\"accent\" d=\"M48 72L108 72\"/><path class=\"accent\" d=\"M100.98 75.84L108 72L100.98 68.16\"/><path class=\"accent\" d=\"M184 72L270 72\"/><path class=\"accent\" d=\"M262.98 75.84L270 72L262.98 68.16\"/><text x=\"147\" y=\"143\" text-anchor=\"middle\">2 mm</text>"
  ],
  [
   "Read charge from a C–V rectangle",
   "solve16_3",
   "A 3 μF capacitor at 12 V is connected in parallel to an uncharged 6 μF capacitor. Final V?",
   "Keep rectangle area CV constant. Height falls to 36/9=4 V.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">V</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">C</text><rect x=\"38\" y=\"28\" width=\"78\" height=\"96\" rx=\"3\" class=\"fill-warn\"/><rect x=\"38\" y=\"92\" width=\"234\" height=\"32\" rx=\"3\" class=\"fill-soft\"/><text x=\"77\" y=\"51\" text-anchor=\"middle\">12 V</text><text x=\"196\" y=\"113\" text-anchor=\"middle\">4 V</text><text x=\"116\" y=\"141\" text-anchor=\"middle\">3</text><text x=\"272\" y=\"141\" text-anchor=\"middle\">9</text>"
  ],
  [
   "Divide a dielectric by field direction",
   "solve16_4",
   "Half the plate area is filled across the full gap with K=5. Capacitance factor?",
   "Split along field lines into parallel patches. Add C₀/2 and 5C₀/2 to get 3C₀.",
   "<path class=\"\" d=\"M34 31H286M34 121H286\"/><rect x=\"35\" y=\"33\" width=\"125\" height=\"86\" rx=\"3\" class=\"fill-soft\"/><text x=\"97.5\" y=\"80.0\" text-anchor=\"middle\">K = 5</text><path class=\"accent\" d=\"M181 35L181 116\"/><path class=\"accent\" d=\"M177.16 108.98L181 116L184.84 108.98\"/><path class=\"accent\" d=\"M220 35L220 116\"/><path class=\"accent\" d=\"M216.16 108.98L220 116L223.84 108.98\"/><path class=\"accent\" d=\"M259 35L259 116\"/><path class=\"accent\" d=\"M255.16 108.98L259 116L262.84 108.98\"/><text x=\"160\" y=\"140\" text-anchor=\"middle\">same potential difference</text>"
  ]
 ],
 "Current electricity": [
  [
   "Fold a uniform wire into a ring",
   "solve17_0",
   "A 12 Ω ring is tapped 90° apart. Equivalent resistance?",
   "The arc lengths give 3 Ω and 9 Ω in parallel. Result 27/12=2.25 Ω.",
   "<circle cx=\"152\" cy=\"75\" r=\"55\" class=\"\"/><path class=\"accent\" d=\"M152 20A55 55 0 0 1 207 75\"/><circle cx=\"152\" cy=\"20\" r=\"4\" class=\"head\"/><circle cx=\"207\" cy=\"75\" r=\"4\" class=\"head\"/><text x=\"214\" y=\"30\" text-anchor=\"middle\">3 Ω</text><text x=\"74\" y=\"110\" text-anchor=\"middle\">9 Ω</text>"
  ],
  [
   "Recognise the same two nodes",
   "solve17_1",
   "A 6 Ω resistor and a 3 Ω resistor carry 9 A total in parallel. Current through 3 Ω?",
   "Currents divide inversely. The 3 Ω branch carries two thirds, 6 A.",
   "<path class=\"\" d=\"M44 72V28H93M148 28H275V117H148M93 117H44V72\"/><rect x=\"93\" y=\"16\" width=\"55\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"120.5\" y=\"32.0\" text-anchor=\"middle\">6 Ω</text><rect x=\"93\" y=\"105\" width=\"55\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"120.5\" y=\"121.0\" text-anchor=\"middle\">3 Ω</text><path class=\"accent\" d=\"M10 72L44 72\"/><path class=\"accent\" d=\"M36.98 75.84L44 72L36.98 68.16\"/><text x=\"26\" y=\"58\" text-anchor=\"middle\">9 A</text><text x=\"213\" y=\"74\" text-anchor=\"middle\">same V</text>"
  ],
  [
   "Null the middle link",
   "solve17_2",
   "A bridge has upper arms 2 and 4 Ω and lower arms 3 and 6 Ω. Equivalent across left and right?",
   "Ratios match, so ignore the middle link. Combine 6 Ω and 9 Ω in parallel to get 3.6 Ω.",
   "<path class=\"\" d=\"M25 76L160 19L295 76L160 133Z\"/><path class=\"dash\" d=\"M160 19V133\"/><text x=\"80\" y=\"36\" text-anchor=\"middle\">2</text><text x=\"240\" y=\"36\" text-anchor=\"middle\">4</text><text x=\"80\" y=\"123\" text-anchor=\"middle\">3</text><text x=\"240\" y=\"123\" text-anchor=\"middle\">6</text><text x=\"190\" y=\"80\" text-anchor=\"middle\">I = 0</text>"
  ],
  [
   "Read a cell graph backwards",
   "solve17_3",
   "Terminal voltage falls from 12 V to 8 V as current rises from 0 to 2 A. Internal resistance?",
   "V=E−Ir. The negative slope has magnitude 4/2=2 Ω.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\"></text><text x=\"296\" y=\"141\" text-anchor=\"middle\">I</text><text x=\"54\" y=\"16\" text-anchor=\"middle\">V</text><path class=\"accent\" d=\"M38 28L252 60\"/><path class=\"dash\" d=\"M38 60H252V124\"/><text x=\"20\" y=\"32\" text-anchor=\"middle\">12</text><text x=\"21\" y=\"65\" text-anchor=\"middle\">8</text><text x=\"252\" y=\"141\" text-anchor=\"middle\">2</text>"
  ],
  [
   "Use balancing lengths before currents",
   "solve17_4",
   "A cell balances at 80 cm open and 60 cm across 6 Ω. Internal resistance?",
   "Same potential gradient gives E/V=80/60. Use r=R(E/V−1)=2 Ω.",
   "<text x=\"62\" y=\"48\" text-anchor=\"middle\">open</text><text x=\"62\" y=\"108\" text-anchor=\"middle\">loaded</text><rect x=\"107\" y=\"28\" width=\"184\" height=\"27\" rx=\"3\" class=\"fill-warn\"/><rect x=\"107\" y=\"88\" width=\"138\" height=\"27\" rx=\"3\" class=\"fill-soft\"/><path class=\"dash\" d=\"M107 17V131\"/><text x=\"196\" y=\"46\" text-anchor=\"middle\">80 cm</text><text x=\"175\" y=\"106\" text-anchor=\"middle\">60 cm</text>"
  ]
 ],
 "Magnetic effects of current": [
  [
   "Fix the direction before adding",
   "solve18_0",
   "Parallel wires carry equal upward currents. What happens to B midway?",
   "Right-hand rule gives into the page from the left wire and out from the right. Equal magnitudes cancel.",
   "<path class=\"accent\" d=\"M60 127L60 21\"/><path class=\"accent\" d=\"M63.84 28.02L60 21L56.16 28.02\"/><path class=\"accent\" d=\"M260 127L260 21\"/><path class=\"accent\" d=\"M263.84 28.02L260 21L256.16 28.02\"/><circle cx=\"145\" cy=\"76\" r=\"8\" class=\"\"/><path class=\"\" d=\"M141 72l8 8m0 -8l-8 8\"/><circle cx=\"175\" cy=\"76\" r=\"8\" class=\"\"/><circle cx=\"175\" cy=\"76\" r=\"3\" class=\"head\"/><text x=\"160\" y=\"109\" text-anchor=\"middle\">midpoint</text>"
  ],
  [
   "Cut the velocity into pitch and radius",
   "solve18_1",
   "A particle enters at 30° to B. What is pitch divided by radius?",
   "Use parallel velocity for pitch and perpendicular for radius. Ratio 2π cot 30° = 2π√3.",
   "<path class=\"accent\" d=\"M55 123L285 123\"/><path class=\"accent\" d=\"M277.98 126.84L285 123L277.98 119.16\"/><path class=\"accent\" d=\"M55 123L211 33\"/><path class=\"accent\" d=\"M206.84 39.83L211 33L203.00 33.19\"/><path class=\"dash\" d=\"M211 33V123\"/><text x=\"275\" y=\"141\" text-anchor=\"middle\">B</text><text x=\"238\" y=\"77\" text-anchor=\"middle\">v⊥</text><text x=\"136\" y=\"139\" text-anchor=\"middle\">v∥</text><text x=\"109\" y=\"112\" text-anchor=\"middle\">30°</text>"
  ],
  [
   "Spot radial leads",
   "solve18_2",
   "A semicircular wire has two radial leads. Field at its centre?",
   "The leads have dl parallel to the radius, so their contributions vanish. The arc gives μ₀I/(4R).",
   "<path class=\"\" d=\"M15 115H82M238 115H305\"/><path class=\"accent\" d=\"M82 115A78 78 0 0 1 238 115\"/><path class=\"dash\" d=\"M82 115H238\"/><circle cx=\"160\" cy=\"115\" r=\"4\" class=\"head\"/><text x=\"121\" y=\"132\" text-anchor=\"middle\">R</text><text x=\"160\" y=\"23\" text-anchor=\"middle\">semicircle</text>"
  ],
  [
   "Read a semicircular track as a diameter",
   "solve18_3",
   "A positive ion returns to the boundary 12 cm from entry in uniform perpendicular B. Radius?",
   "Join entry and exit. Normal incidence makes the separation 2r. Radius 6 cm.",
   "<text x=\"42\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"42\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"42\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"96\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"96\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"96\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"204\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"204\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"204\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"258\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"258\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"258\" y=\"100\" text-anchor=\"middle\">×</text><path class=\"\" d=\"M16 124H302\"/><path class=\"accent\" d=\"M72 124A88 88 0 0 1 248 124\"/><path class=\"accent\" d=\"M248 144L248 105\"/><path class=\"accent\" d=\"M251.84 112.02L248 105L244.16 112.02\"/><text x=\"160\" y=\"141\" text-anchor=\"middle\">12 cm</text>"
  ],
  [
   "Balance two wire forces",
   "solve18_4",
   "Three parallel wires carry equal same-direction currents, separated successively by d and 2d. Middle force direction?",
   "Both neighbours attract. The nearer wire pulls twice as hard. Net force points left.",
   "<path class=\"accent\" d=\"M48 125L48 28\"/><path class=\"accent\" d=\"M51.84 35.02L48 28L44.16 35.02\"/><path class=\"accent\" d=\"M119 125L119 28\"/><path class=\"accent\" d=\"M122.84 35.02L119 28L115.16 35.02\"/><path class=\"accent\" d=\"M261 125L261 28\"/><path class=\"accent\" d=\"M264.84 35.02L261 28L257.16 35.02\"/><path class=\"accent\" d=\"M119 80L57 80\"/><path class=\"accent\" d=\"M64.02 76.16L57 80L64.02 83.84\"/><path class=\"accent\" d=\"M119 80L150 80\"/><path class=\"accent\" d=\"M142.98 83.84L150 80L142.98 76.16\"/><text x=\"84\" y=\"141\" text-anchor=\"middle\">d</text><text x=\"190\" y=\"141\" text-anchor=\"middle\">2d</text>"
  ]
 ],
 "Magnetism and matter": [
  [
   "Find the compass resultant",
   "solve19_0",
   "Earth’s horizontal field is 30 μT north and a wire gives 40 μT east. Compass deflection from north?",
   "Measure from north, so tan θ=40/30. Deflection ≈53.1° east of north.",
   "<path class=\"accent\" d=\"M76 121L76 31\"/><path class=\"accent\" d=\"M79.84 38.02L76 31L72.16 38.02\"/><path class=\"accent\" d=\"M76 121L196 121\"/><path class=\"accent\" d=\"M188.98 124.84L196 121L188.98 117.16\"/><path class=\"\" d=\"M76 121L196 31\"/><text x=\"50\" y=\"35\" text-anchor=\"middle\">N</text><text x=\"219\" y=\"125\" text-anchor=\"middle\">E</text><text x=\"98\" y=\"80\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Split Earth’s field at the dip angle",
   "solve19_1",
   "At dip 60°, total field is 40 μT. Horizontal component?",
   "Dip is measured from horizontal. Bₕ=B cos 60°=20 μT.",
   "<path class=\"\" d=\"M80 20H285\"/><path class=\"accent\" d=\"M80 20L145 133\"/><path class=\"accent\" d=\"M138.17 128.83L145 133L144.82 125.00\"/><path class=\"dash\" d=\"M145 133V20\"/><text x=\"118\" y=\"40\" text-anchor=\"middle\">60°</text><text x=\"216\" y=\"93\" text-anchor=\"middle\">downward</text>"
  ],
  [
   "Read work from dipole orientation",
   "solve19_2",
   "A magnetic moment m is rotated slowly from parallel to antiparallel. External work?",
   "Read U=−mB cos θ at both ends. Increase is 2mB.",
   "<path class=\"\" d=\"M45 27L209 27\"/><text x=\"258\" y=\"31\" text-anchor=\"middle\">+mB</text><path class=\"\" d=\"M45 69L209 69\"/><text x=\"258\" y=\"73\" text-anchor=\"middle\">0</text><path class=\"\" d=\"M45 111L209 111\"/><text x=\"258\" y=\"115\" text-anchor=\"middle\">−mB</text><path class=\"accent\" d=\"M90 111L90 27\"/><path class=\"accent\" d=\"M93.84 34.02L90 27L86.16 34.02\"/><text x=\"154\" y=\"47\" text-anchor=\"middle\">opposed</text><text x=\"152\" y=\"133\" text-anchor=\"middle\">aligned</text>"
  ],
  [
   "Compare two far-field positions",
   "solve19_3",
   "A short magnet gives B on its axis at r. Equatorial magnitude at 2r?",
   "Equatorial coefficient is half. Doubling distance supplies another 1/8. Result B/16.",
   "<rect x=\"99\" y=\"96\" width=\"76\" height=\"23\" rx=\"3\" class=\"fill-soft\"/><text x=\"137.0\" y=\"111.5\" text-anchor=\"middle\">S     N</text><path class=\"dash\" d=\"M137 107H184M137 107V13\"/><circle cx=\"184\" cy=\"107\" r=\"4\" class=\"head\"/><circle cx=\"137\" cy=\"13\" r=\"4\" class=\"head\"/><text x=\"206\" y=\"111\" text-anchor=\"middle\">r</text><text x=\"163\" y=\"53\" text-anchor=\"middle\">2r</text>"
  ],
  [
   "Read susceptibility from the origin",
   "solve19_4",
   "A material has M=−12 A/m at H=3000 A/m. What does the sign imply?",
   "χ=M/H=−0.004. The induced magnetisation opposes the field, indicating diamagnetism.",
   "<path class=\"accent\" d=\"M37 48L285 48\"/><path class=\"accent\" d=\"M277.98 51.84L285 48L277.98 44.16\"/><path class=\"accent\" d=\"M180 98L118 98\"/><path class=\"accent\" d=\"M125.02 94.16L118 98L125.02 101.84\"/><text x=\"156\" y=\"33\" text-anchor=\"middle\">H</text><text x=\"145\" y=\"123\" text-anchor=\"middle\">M · enlarged</text>"
  ]
 ],
 "Electromagnetic induction": [
  [
   "Project a moving rod",
   "solve20_0",
   "A 2 m rod makes 30° with velocity 4 m/s in perpendicular B=0.5 T. Motional emf?",
   "Use the span perpendicular to motion, L sin 30°=1 m. Bv times span gives 2 V.",
   "<text x=\"42\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"42\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"42\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"96\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"96\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"96\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"204\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"204\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"204\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"258\" y=\"22\" text-anchor=\"middle\">×</text><text x=\"258\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"258\" y=\"100\" text-anchor=\"middle\">×</text><path class=\"accent\" d=\"M72 119L228 29\"/><path class=\"accent\" d=\"M72 119L170 119\"/><path class=\"accent\" d=\"M162.98 122.84L170 119L162.98 115.16\"/><path class=\"dash\" d=\"M228 29V119H170\"/><text x=\"274\" y=\"80\" text-anchor=\"middle\">span</text><text x=\"127\" y=\"114\" text-anchor=\"middle\">30°</text>"
  ],
  [
   "Read flux slope, not height",
   "solve20_1",
   "Flux through one turn drops from 6 to −2 mWb in 4 ms. Mean emf?",
   "Keep the minus sign. −ΔΦ/Δt=−(−8)/4=+2 V with the chosen orientation.",
   "<path class=\"\" d=\"M48 14V137M28 98H290\"/><path class=\"accent\" d=\"M48 26L248 122\"/><path class=\"dash\" d=\"M248 98V122H48\"/><text x=\"27\" y=\"30\" text-anchor=\"middle\">6</text><text x=\"26\" y=\"127\" text-anchor=\"middle\">−2</text><text x=\"249\" y=\"88\" text-anchor=\"middle\">4 ms</text>"
  ],
  [
   "Integrate over the full flip",
   "solve20_2",
   "A 10-turn coil of area 0.02 m² flips by 180° in B=0.5 T from maximum flux. R=2 Ω. Charge?",
   "Flux changes from +BA to −BA. Total charge magnitude 2NBA/R=0.1 C after transients die.",
   "<path class=\"dash\" d=\"M160 12V139\"/><text x=\"80\" y=\"20\" text-anchor=\"middle\">before</text><text x=\"240\" y=\"20\" text-anchor=\"middle\">after</text><path class=\"\" d=\"M80 36V130\"/><path class=\"accent\" d=\"M22 114L135 114\"/><path class=\"accent\" d=\"M127.98 117.84L135 114L127.98 110.16\"/><path class=\"\" d=\"M240 36V130\"/><path class=\"accent\" d=\"M182 114L295 114\"/><path class=\"accent\" d=\"M287.98 117.84L295 114L287.98 110.16\"/><path class=\"accent\" d=\"M80 64L133 64\"/><path class=\"accent\" d=\"M125.98 67.84L133 64L125.98 60.16\"/><path class=\"accent\" d=\"M240 64L187 64\"/><path class=\"accent\" d=\"M194.02 60.16L187 64L194.02 67.84\"/><text x=\"97\" y=\"51\" text-anchor=\"middle\">n</text><text x=\"217\" y=\"51\" text-anchor=\"middle\">n</text><text x=\"80\" y=\"133\" text-anchor=\"middle\">B</text><text x=\"240\" y=\"133\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Use the swept sector",
   "solve20_3",
   "A 1 m rod rotates about one end at 6 rad/s in axial B=2 T. Emf?",
   "Area swept per second is ωL²/2. Multiply by B for 6 V.",
   "<path class=\"fill-warn\" d=\"M80 126H209A129 129 0 0 0 144.5 14.3Z\"/><circle cx=\"80\" cy=\"126\" r=\"4\" class=\"head\"/><text x=\"145\" y=\"142\" text-anchor=\"middle\">L</text><text x=\"155\" y=\"94\" text-anchor=\"middle\">sector</text>"
  ],
  [
   "Extract L from a ramp",
   "solve20_4",
   "Current through a coil rises 1 to 5 A in 20 ms. Opposing emf magnitude is 8 V. Inductance?",
   "Use the ramp slope 200 A/s, so L=8/200=0.04 H.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\"></text><text x=\"296\" y=\"141\" text-anchor=\"middle\">ms</text><text x=\"52\" y=\"16\" text-anchor=\"middle\">I</text><path class=\"accent\" d=\"M38 104L248 24\"/><path class=\"dash\" d=\"M38 24H248V124\"/><text x=\"20\" y=\"29\" text-anchor=\"middle\">5</text><text x=\"20\" y=\"108\" text-anchor=\"middle\">1</text><text x=\"248\" y=\"141\" text-anchor=\"middle\">20</text>"
  ]
 ],
 "Alternating current": [
  [
   "Cancel opposite phasors first",
   "solve21_0",
   "Series RLC voltages are 30, 90 and 50 V RMS respectively. Supply voltage?",
   "Subtract 50 from 90 before combining with 30. Supply is √(30²+40²)=50 V.",
   "<path class=\"accent\" d=\"M132 107L162 107\"/><path class=\"accent\" d=\"M154.98 110.84L162 107L154.98 103.16\"/><path class=\"accent\" d=\"M162 107L162 17\"/><path class=\"accent\" d=\"M165.84 24.02L162 17L158.16 24.02\"/><path class=\"accent\" d=\"M184 17L184 67\"/><path class=\"accent\" d=\"M180.16 59.98L184 67L187.84 59.98\"/><text x=\"131\" y=\"128\" text-anchor=\"middle\">30</text><text x=\"143\" y=\"45\" text-anchor=\"middle\">90</text><text x=\"204\" y=\"45\" text-anchor=\"middle\">50</text>"
  ],
  [
   "Square a pulsed waveform",
   "solve21_1",
   "A current is 6 A for one quarter cycle and zero otherwise. RMS?",
   "Use squared height times duty fraction. √(36/4)=3 A.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\"></text><text x=\"296\" y=\"141\" text-anchor=\"middle\">t</text><text x=\"56\" y=\"17\" text-anchor=\"middle\">I</text><rect x=\"38\" y=\"28\" width=\"60\" height=\"96\" rx=\"3\" class=\"fill-warn\"/><path class=\"accent\" d=\"M38 28H98V124H278\"/><text x=\"19\" y=\"31\" text-anchor=\"middle\">6</text><text x=\"98\" y=\"141\" text-anchor=\"middle\">T/4</text><text x=\"278\" y=\"141\" text-anchor=\"middle\">T</text>"
  ],
  [
   "Compare source and reflected load",
   "solve21_2",
   "An ideal transformer has Nₚ:Nₛ=3:1 and a 4 Ω load. Input resistance?",
   "Voltage ratio is 3 and current ratio 1/3. Resistance scales by 9 to 36 Ω.",
   "<rect x=\"98\" y=\"31\" width=\"116\" height=\"87\" rx=\"3\" class=\"fill-soft\"/><text x=\"156.0\" y=\"78.5\" text-anchor=\"middle\">3 : 1</text><path class=\"\" d=\"M28 46H98M28 102H98M214 46H264V63M264 87V102H214\"/><rect x=\"239\" y=\"63\" width=\"50\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"264.0\" y=\"79.0\" text-anchor=\"middle\">4 Ω</text><text x=\"56\" y=\"79\" text-anchor=\"middle\">R in</text>"
  ],
  [
   "Read phase from time delay",
   "solve21_3",
   "Current peaks 5 ms after voltage at 50 Hz. Phase difference?",
   "A period is 20 ms. Delay is one quarter cycle, so current lags by 90°.",
   "<path class=\"accent\" d=\"M36.00,42.00 39.83,42.17 43.66,42.69 47.49,43.55 51.32,44.74 55.14,46.25 58.97,48.07 62.80,50.17 66.63,52.54 70.46,55.16 74.29,58.00 78.12,61.03 81.95,64.22 85.77,67.55 89.60,70.98 93.43,74.47 97.26,78.00 101.09,81.53 104.92,85.02 108.75,88.45 112.58,91.78 116.41,94.97 120.23,98.00 124.06,100.84 127.89,103.46 131.72,105.83 135.55,107.93 139.38,109.75 143.21,111.26 147.04,112.45 150.86,113.31 154.69,113.83 158.52,114.00 162.35,113.83 166.18,113.31 170.01,112.45 173.84,111.26 177.67,109.75 181.50,107.93 185.32,105.83 189.15,103.46 192.98,100.84 196.81,98.00 200.64,94.97 204.47,91.78 208.30,88.45 212.13,85.02 215.95,81.53 219.78,78.00 223.61,74.47 227.44,70.98 231.27,67.55 235.10,64.22 238.93,61.03 242.76,58.00 246.58,55.16 250.41,52.54 254.24,50.17 258.07,48.07 261.90,46.25 265.73,44.74 269.56,43.55 273.39,42.69 277.22,42.17 281.04,42.00\"/><path class=\"\" d=\"M36.00,78.00 39.83,74.47 43.66,70.98 47.49,67.55 51.32,64.22 55.14,61.03 58.97,58.00 62.80,55.16 66.63,52.54 70.46,50.17 74.29,48.07 78.12,46.25 81.95,44.74 85.77,43.55 89.60,42.69 93.43,42.17 97.26,42.00 101.09,42.17 104.92,42.69 108.75,43.55 112.58,44.74 116.41,46.25 120.23,48.07 124.06,50.17 127.89,52.54 131.72,55.16 135.55,58.00 139.38,61.03 143.21,64.22 147.04,67.55 150.86,70.98 154.69,74.47 158.52,78.00 162.35,81.53 166.18,85.02 170.01,88.45 173.84,91.78 177.67,94.97 181.50,98.00 185.32,100.84 189.15,103.46 192.98,105.83 196.81,107.93 200.64,109.75 204.47,111.26 208.30,112.45 212.13,113.31 215.95,113.83 219.78,114.00 223.61,113.83 227.44,113.31 231.27,112.45 235.10,111.26 238.93,109.75 242.76,107.93 246.58,105.83 250.41,103.46 254.24,100.84 258.07,98.00 261.90,94.97 265.73,91.78 269.56,88.45 273.39,85.02 277.22,81.53 281.04,78.00\"/><path class=\"dash\" d=\"M36 42V22H97V42\"/><text x=\"67\" y=\"16\" text-anchor=\"middle\">5 ms</text><text x=\"35\" y=\"123\" text-anchor=\"middle\">V first</text><text x=\"240\" y=\"132\" text-anchor=\"middle\">I later</text>"
  ],
  [
   "Separate real power from VA",
   "solve21_4",
   "A 220 V, 2 A device draws 264 W on sinusoidal AC. Power factor?",
   "Compare real power to apparent power, 264/440=0.6.",
   "<path class=\"\" d=\"M97 126H178V18Z\"/><text x=\"136\" y=\"142\" text-anchor=\"middle\">264 W</text><text x=\"196\" y=\"75\" text-anchor=\"middle\">Q</text><text x=\"101\" y=\"63\" text-anchor=\"middle\">440 VA</text>"
  ]
 ],
 "Electromagnetic waves": [
  [
   "Turn the cross product around",
   "solve22_0",
   "An EM wave travels in +x with E along +z. Direction of B?",
   "Choose B such that E × B points along +x. Since z × y = −x, choose −y.",
   "<path class=\"accent\" d=\"M99 76L263 76\"/><path class=\"accent\" d=\"M255.98 79.84L263 76L255.98 72.16\"/><path class=\"accent\" d=\"M99 76L99 135\"/><path class=\"accent\" d=\"M95.16 127.98L99 135L102.84 127.98\"/><circle cx=\"99\" cy=\"76\" r=\"10\" class=\"\"/><circle cx=\"99\" cy=\"76\" r=\"4\" class=\"head\"/><text x=\"99\" y=\"50\" text-anchor=\"middle\">E out</text><text x=\"262\" y=\"61\" text-anchor=\"middle\">+x</text><text x=\"126\" y=\"128\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Convert travel time to wavelengths",
   "solve22_1",
   "How many cycles of 100 MHz fit along 15 m in vacuum?",
   "Compute λ=c/f=3 m. Divide the path length by λ to get five.",
   "<path class=\"accent\" d=\"M28.00,78.00 32.12,62.44 36.25,50.56 40.37,45.16 44.49,47.51 48.62,57.07 52.74,71.56 56.86,87.58 60.99,101.33 65.11,109.58 69.23,110.37 73.36,103.51 77.48,90.63 81.60,74.77 85.73,59.67 89.85,48.90 93.97,45.00 98.10,48.90 102.22,59.67 106.34,74.77 110.47,90.63 114.59,103.51 118.71,110.37 122.84,109.58 126.96,101.33 131.08,87.58 135.21,71.56 139.33,57.07 143.45,47.51 147.58,45.16 151.70,50.56 155.82,62.44 159.95,78.00 164.07,93.56 168.19,105.44 172.32,110.84 176.44,108.49 180.56,98.93 184.69,84.44 188.81,68.42 192.93,54.67 197.06,46.42 201.18,45.63 205.30,52.49 209.43,65.37 213.55,81.23 217.67,96.33 221.80,107.10 225.92,111.00 230.04,107.10 234.17,96.33 238.29,81.23 242.41,65.37 246.54,52.49 250.66,45.63 254.78,46.42 258.91,54.67 263.03,68.42 267.15,84.44 271.28,98.93 275.40,108.49 279.52,110.84 283.65,105.44 287.77,93.56 291.89,78.00\"/><path class=\"dash\" d=\"M28 116V130H292V116\"/><text x=\"160\" y=\"144\" text-anchor=\"middle\">15 m</text>"
  ],
  [
   "Track the reflected momentum",
   "solve22_2",
   "A normally incident light pulse of energy U is perfectly reflected. Mirror impulse?",
   "Light momentum reverses from +U/c to −U/c. Mirror receives +2U/c.",
   "<path class=\"\" d=\"M254 17V132\"/><path class=\"\" d=\"M254 25l-8 8\"/><path class=\"\" d=\"M254 40l-8 8\"/><path class=\"\" d=\"M254 55l-8 8\"/><path class=\"\" d=\"M254 70l-8 8\"/><path class=\"\" d=\"M254 85l-8 8\"/><path class=\"\" d=\"M254 100l-8 8\"/><path class=\"\" d=\"M254 115l-8 8\"/><path class=\"accent\" d=\"M46 44L249 44\"/><path class=\"accent\" d=\"M241.98 47.84L249 44L241.98 40.16\"/><path class=\"accent\" d=\"M249 103L46 103\"/><path class=\"accent\" d=\"M53.02 99.16L46 103L53.02 106.84\"/><text x=\"135\" y=\"30\" text-anchor=\"middle\">incident</text><text x=\"135\" y=\"125\" text-anchor=\"middle\">reflected</text>"
  ],
  [
   "Spread power over the sphere",
   "solve22_3",
   "Distance from an isotropic source triples. What happens to electric field amplitude?",
   "Intensity falls to 1/9. Field amplitude follows the square root and becomes 1/3.",
   "<circle cx=\"150\" cy=\"77\" r=\"20\" class=\"\"/><circle cx=\"150\" cy=\"77\" r=\"60\" class=\"\"/><circle cx=\"150\" cy=\"77\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M150 77L210 77\"/><path class=\"accent\" d=\"M202.98 80.84L210 77L202.98 73.16\"/><text x=\"150\" y=\"47\" text-anchor=\"middle\">r</text><text x=\"234\" y=\"81\" text-anchor=\"middle\">3r</text>"
  ],
  [
   "Read both energy halves",
   "solve22_4",
   "Peak electric energy density is 4 μJ/m³ in a vacuum plane wave. Mean total density?",
   "Magnetic and electric parts peak together. Double to 8, then average sinusoidal square to get 4 μJ/m³.",
   "<path class=\"accent\" d=\"M32.00,125.00 35.93,124.08 39.85,121.35 43.78,116.91 47.71,110.94 51.63,103.67 55.56,95.37 59.49,86.36 63.42,77.00 67.34,67.64 71.27,58.63 75.20,50.33 79.12,43.06 83.05,37.09 86.98,32.65 90.90,29.92 94.83,29.00 98.76,29.92 102.69,32.65 106.61,37.09 110.54,43.06 114.47,50.33 118.39,58.63 122.32,67.64 126.25,77.00 130.17,86.36 134.10,95.37 138.03,103.67 141.96,110.94 145.88,116.91 149.81,121.35 153.74,124.08 157.66,125.00 161.59,124.08 165.52,121.35 169.44,116.91 173.37,110.94 177.30,103.67 181.23,95.37 185.15,86.36 189.08,77.00 193.01,67.64 196.93,58.63 200.86,50.33 204.79,43.06 208.71,37.09 212.64,32.65 216.57,29.92 220.50,29.00 224.42,29.92 228.35,32.65 232.28,37.09 236.20,43.06 240.13,50.33 244.06,58.63 247.98,67.64 251.91,77.00 255.84,86.36 259.77,95.37 263.69,103.67 267.62,110.94 271.55,116.91 275.47,121.35 279.40,124.08 283.33,125.00\"/><path class=\"\" d=\"M32.00,125.00 35.93,124.54 39.85,123.17 43.78,120.96 47.71,117.97 51.63,114.33 55.56,110.18 59.49,105.68 63.42,101.00 67.34,96.32 71.27,91.82 75.20,87.67 79.12,84.03 83.05,81.04 86.98,78.83 90.90,77.46 94.83,77.00 98.76,77.46 102.69,78.83 106.61,81.04 110.54,84.03 114.47,87.67 118.39,91.82 122.32,96.32 126.25,101.00 130.17,105.68 134.10,110.18 138.03,114.33 141.96,117.97 145.88,120.96 149.81,123.17 153.74,124.54 157.66,125.00 161.59,124.54 165.52,123.17 169.44,120.96 173.37,117.97 177.30,114.33 181.23,110.18 185.15,105.68 189.08,101.00 193.01,96.32 196.93,91.82 200.86,87.67 204.79,84.03 208.71,81.04 212.64,78.83 216.57,77.46 220.50,77.00 224.42,77.46 228.35,78.83 232.28,81.04 236.20,84.03 240.13,87.67 244.06,91.82 247.98,96.32 251.91,101.00 255.84,105.68 259.77,110.18 263.69,114.33 267.62,117.97 271.55,120.96 275.47,123.17 279.40,124.54 283.33,125.00\"/><path class=\"dash\" d=\"M32 77H287\"/><text x=\"97\" y=\"22\" text-anchor=\"middle\">total</text><text x=\"164\" y=\"66\" text-anchor=\"middle\">mean</text>"
  ]
 ],
 "Ray optics and instruments": [
  [
   "Unfold a reflection",
   "solve23_0",
   "A and B are 3 and 5 m above a mirror, separated horizontally by 6 m. Shortest reflected path?",
   "Reflect A through the mirror. Straight distance from A′ to B is √(8²+6²)=10 m.",
   "<path class=\"\" d=\"M20 91H300\"/><circle cx=\"106\" cy=\"52\" r=\"4\" class=\"head\"/><circle cx=\"106\" cy=\"130\" r=\"4\" class=\"head\"/><circle cx=\"184\" cy=\"26\" r=\"4\" class=\"head\"/><path class=\"dash\" d=\"M106 52V130L184 26\"/><path class=\"accent\" d=\"M106 52L135.25 91L184 26\"/><text x=\"90\" y=\"51\" text-anchor=\"middle\">A</text><text x=\"88\" y=\"134\" text-anchor=\"middle\">A′</text><text x=\"199\" y=\"26\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Stack apparent depths",
   "solve23_1",
   "A coin is below 6 cm water of index 4/3 and 3 cm oil of index 1.5. Apparent depth near normal from air?",
   "Add each thickness divided by its own index. 4.5+2=6.5 cm.",
   "<rect x=\"51\" y=\"27\" width=\"218\" height=\"33\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"47.5\" text-anchor=\"middle\">oil · 3 cm</text><rect x=\"51\" y=\"60\" width=\"218\" height=\"66\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.0\" y=\"97.0\" text-anchor=\"middle\">water · 6 cm</text><circle cx=\"160\" cy=\"126\" r=\"4\" class=\"head\"/><text x=\"160\" y=\"143\" text-anchor=\"middle\">coin</text>"
  ],
  [
   "Reflect twice between mirrors",
   "solve23_2",
   "Two plane mirrors meet at 35°. How much does the ray direction rotate after two reflections?",
   "Compose the two reflections. Net rotation magnitude is twice the mirror angle, 70°.",
   "<path class=\"\" d=\"M44 130H277M44 130L215 10\"/><path class=\"accent\" d=\"M155 130A111 111 0 0 0 135 66\"/><text x=\"113\" y=\"111\" text-anchor=\"middle\">35°</text><text x=\"236\" y=\"49\" text-anchor=\"middle\">2θ</text>"
  ],
  [
   "Transfer the first image",
   "solve23_3",
   "Two thin converging lenses f=10 cm are 30 cm apart. Parallel input. Where is the final image?",
   "First focus lies 10 cm after lens 1, hence 20 cm before lens 2. A 2f object forms its image 20 cm beyond lens 2.",
   "<path class=\"\" d=\"M20 77H300\"/><path class=\"\" d=\"M52 22V132M202 22V132\"/><path class=\"accent\" d=\"M20 57H52L202 117L302 77M20 97H52L202 37L302 77\"/><circle cx=\"102\" cy=\"77\" r=\"4\" class=\"head\"/><circle cx=\"302\" cy=\"77\" r=\"4\" class=\"head\"/><text x=\"102\" y=\"54\" text-anchor=\"middle\">I₁</text><text x=\"278\" y=\"59\" text-anchor=\"middle\">I₂</text><text x=\"127\" y=\"141\" text-anchor=\"middle\">30 cm</text>"
  ],
  [
   "Use the parallel slab offset",
   "solve23_4",
   "A slab has thickness 4 cm and internal angle 30°. Path inside?",
   "Thickness is adjacent to the angle from the normal. Divide by cos 30° for 8/√3 cm.",
   "<rect x=\"34\" y=\"27\" width=\"252\" height=\"96\" rx=\"3\" class=\"fill-soft\"/><path class=\"dash\" d=\"M118 10V138\"/><path class=\"accent\" d=\"M118 27L173.43 123\"/><text x=\"150\" y=\"59\" text-anchor=\"middle\">30°</text><text x=\"236\" y=\"81\" text-anchor=\"middle\">4 cm</text>"
  ]
 ],
 "Wave optics": [
  [
   "Follow the delayed slit",
   "solve24_0",
   "In YDSE a sheet adds optical path 3λ in front of the upper slit. Central fringe shift?",
   "Move toward the covered slit to shorten its geometric path. Shift is three fringe widths upward.",
   "<circle cx=\"53\" cy=\"44\" r=\"4\" class=\"head\"/><circle cx=\"53\" cy=\"106\" r=\"4\" class=\"head\"/><rect x=\"68\" y=\"21\" width=\"12\" height=\"46\" rx=\"3\" class=\"fill-warn\"/><path class=\"\" d=\"M273 12V140\"/><path class=\"dash\" d=\"M53 44L273 75L53 106\"/><path class=\"accent\" d=\"M273 75L273 30\"/><path class=\"accent\" d=\"M276.84 37.02L273 30L269.16 37.02\"/><text x=\"184\" y=\"25\" text-anchor=\"middle\">toward sheet</text><text x=\"296\" y=\"76\" text-anchor=\"middle\">O</text>"
  ],
  [
   "Find a common bright fringe",
   "solve24_1",
   "Wavelengths 500 and 600 nm share one YDSE setup. First noncentral coincidence?",
   "Match path differences. 6×500=5×600=3000 nm.",
   "<circle cx=\"38\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"78\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"118\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"158\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"198\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"238\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"278\" cy=\"51\" r=\"4\" class=\"head\"/><circle cx=\"38\" cy=\"99\" r=\"4\" class=\"head\"/><circle cx=\"86\" cy=\"99\" r=\"4\" class=\"head\"/><circle cx=\"134\" cy=\"99\" r=\"4\" class=\"head\"/><circle cx=\"182\" cy=\"99\" r=\"4\" class=\"head\"/><circle cx=\"230\" cy=\"99\" r=\"4\" class=\"head\"/><circle cx=\"278\" cy=\"99\" r=\"4\" class=\"head\"/><path class=\"dash\" d=\"M38 28V121M278 28V121\"/><text x=\"160\" y=\"27\" text-anchor=\"middle\">500 nm</text><text x=\"160\" y=\"132\" text-anchor=\"middle\">600 nm</text>"
  ],
  [
   "Count missing orders",
   "solve24_2",
   "Double slit spacing is 4 times slit width. First missing bright order?",
   "Set mλ/d=λ/a. The fourth order meets the first single-slit minimum.",
   "<path class=\"accent\" d=\"M40 110L40 110.0\"/><path class=\"accent\" d=\"M70 110L70 91.0\"/><path class=\"accent\" d=\"M100 110L100 72.0\"/><path class=\"accent\" d=\"M130 110L130 53.0\"/><path class=\"accent\" d=\"M160 110L160 34.0\"/><path class=\"accent\" d=\"M190 110L190 53.0\"/><path class=\"accent\" d=\"M220 110L220 72.0\"/><path class=\"accent\" d=\"M250 110L250 91.0\"/><path class=\"accent\" d=\"M280 110L280 110.0\"/><path class=\"\" d=\"M20 110H300\"/><path class=\"dash\" d=\"M40 25V123M280 25V123\"/><text x=\"40\" y=\"139\" text-anchor=\"middle\">−4</text><text x=\"160\" y=\"139\" text-anchor=\"middle\">0</text><text x=\"280\" y=\"139\" text-anchor=\"middle\">4</text>"
  ],
  [
   "Insert the middle polarizer",
   "solve24_3",
   "Unpolarised intensity I passes axes at 0°,45°,90°. Output?",
   "First halve I. Apply cos²45° twice, using adjacent axes. Final I/8.",
   "<circle cx=\"62\" cy=\"75\" r=\"33\" class=\"\"/><circle cx=\"160\" cy=\"75\" r=\"33\" class=\"\"/><circle cx=\"258\" cy=\"75\" r=\"33\" class=\"\"/><path class=\"accent\" d=\"M62 42V108M137 98L183 52M225 75H291\"/><text x=\"62\" y=\"132\" text-anchor=\"middle\">0°</text><text x=\"160\" y=\"132\" text-anchor=\"middle\">45°</text><text x=\"258\" y=\"132\" text-anchor=\"middle\">90°</text>"
  ],
  [
   "Count phase reversals",
   "solve24_4",
   "Air–film–air in the normal-incidence limit (rays spread for clarity). Least nonzero thickness for bright reflected light?",
   "One reflection adds π. The round trip must add another π, so 2nt=λ/2 and t=λ/(4n).",
   "<rect x=\"35\" y=\"51\" width=\"249\" height=\"56\" rx=\"3\" class=\"fill-soft\"/><path class=\"\" d=\"M55 14L92 51L129 14\"/><path class=\"accent\" d=\"M92 51L124 107L156 51L193 14\"/><text x=\"93\" y=\"39\" text-anchor=\"middle\">π</text><text x=\"229\" y=\"82\" text-anchor=\"middle\">n</text><text x=\"124\" y=\"126\" text-anchor=\"middle\">no flip</text>"
  ]
 ],
 "Dual nature": [
  [
   "Subtract the threshold first",
   "solve25_0",
   "Photons of 5 eV strike a surface of work function 2 eV. Stopping potential?",
   "Remove 2 eV before converting kinetic energy to voltage. 3 eV means a stopping magnitude of 3 V.",
   "<rect x=\"38\" y=\"40\" width=\"98\" height=\"51\" rx=\"3\" class=\"fill-soft\"/><text x=\"87.0\" y=\"69.5\" text-anchor=\"middle\">work 2</text><rect x=\"136\" y=\"40\" width=\"147\" height=\"51\" rx=\"3\" class=\"fill-soft\"/><text x=\"209.5\" y=\"69.5\" text-anchor=\"middle\">kinetic ?</text><path class=\"dash\" d=\"M38 96V112H283V96\"/><text x=\"160\" y=\"131\" text-anchor=\"middle\">5 eV</text>"
  ],
  [
   "Read h from a voltage plot",
   "solve25_1",
   "Stopping potential increases by 0.8 V for a frequency rise of 2×10¹⁴ Hz. Estimate h.",
   "The slope is h/e. Multiply 4×10⁻¹⁵ V s by 1.6×10⁻¹⁹ C for 6.4×10⁻³⁴ J s.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">Vₛ</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">ν</text><path class=\"accent\" d=\"M78 124L265 24\"/><path class=\"dash\" d=\"M116 104H265V24\"/><text x=\"186\" y=\"119\" text-anchor=\"middle\">Δν</text><text x=\"290\" y=\"68\" text-anchor=\"middle\">ΔV</text>"
  ],
  [
   "Compare equal accelerating voltages",
   "solve25_2",
   "A proton and alpha particle start from rest across the same voltage. Wavelength ratio λₚ/λₐ?",
   "For nonrelativistic particles λ ∝ 1/√(mqV). Alpha has mass 4m and charge 2e. Ratio √8.",
   "<path class=\"dash\" d=\"M160 12V139\"/><text x=\"80\" y=\"20\" text-anchor=\"middle\">proton</text><text x=\"240\" y=\"20\" text-anchor=\"middle\">alpha</text><circle cx=\"80\" cy=\"73\" r=\"13\" class=\"\"/><text x=\"80\" y=\"77\" text-anchor=\"middle\">+e</text><circle cx=\"240\" cy=\"73\" r=\"26\" class=\"\"/><text x=\"240\" y=\"77\" text-anchor=\"middle\">+2e</text><text x=\"80\" y=\"125\" text-anchor=\"middle\">m</text><text x=\"240\" y=\"125\" text-anchor=\"middle\">4m</text>"
  ],
  [
   "Count photons by energy",
   "solve25_3",
   "At equal power, compare photon rates at 600 and 400 nm.",
   "Rate=Pλ/(hc). Longer wavelength gives more photons, ratio 3:2.",
   "<circle cx=\"75\" cy=\"49\" r=\"9\" class=\"head\"/><circle cx=\"158\" cy=\"49\" r=\"9\" class=\"head\"/><circle cx=\"241\" cy=\"49\" r=\"9\" class=\"head\"/><circle cx=\"116\" cy=\"108\" r=\"13\" class=\"head\"/><circle cx=\"199\" cy=\"108\" r=\"13\" class=\"head\"/><text x=\"160\" y=\"26\" text-anchor=\"middle\">600 nm</text><text x=\"160\" y=\"141\" text-anchor=\"middle\">400 nm</text>"
  ],
  [
   "Read a diffraction voltage ratio",
   "solve25_4",
   "Electron accelerating voltage quadruples. What happens to the first-order small Bragg angle?",
   "Nonrelativistic λ halves. Since 2d sin θ=λ and θ is small, θ approximately halves.",
   "<path class=\"\" d=\"M38 86H282M38 119H282\"/><path class=\"accent\" d=\"M62 35L160 86L258 35\"/><path class=\"dash\" d=\"M62 60L160 86L258 60\"/><text x=\"160\" y=\"23\" text-anchor=\"middle\">smaller angle at higher V</text><text x=\"299\" y=\"108\" text-anchor=\"middle\">d</text>"
  ]
 ],
 "Atoms and nuclei": [
  [
   "Work with reciprocal levels",
   "solve26_0",
   "Hydrogen drops from n=4 to n=2. Photon energy?",
   "Subtract binding magnitudes. 13.6(1/4−1/16)=2.55 eV.",
   "<path class=\"\" d=\"M45 27L209 27\"/><text x=\"258\" y=\"31\" text-anchor=\"middle\">n = 4</text><path class=\"\" d=\"M45 69L209 69\"/><text x=\"258\" y=\"73\" text-anchor=\"middle\">n = 2</text><path class=\"\" d=\"M45 111L209 111\"/><text x=\"258\" y=\"115\" text-anchor=\"middle\">n = 1</text><path class=\"accent\" d=\"M119 27L119 69\"/><path class=\"accent\" d=\"M115.16 61.98L119 69L122.84 61.98\"/><text x=\"157\" y=\"54\" text-anchor=\"middle\">hν</text>"
  ],
  [
   "Match hydrogen-like radii",
   "solve26_1",
   "Which He⁺ orbit matches the radius of hydrogen n=1?",
   "Set n²/Z=1. For Z=2 this needs n=√2, which is not allowed. No exact match.",
   "<circle cx=\"93\" cy=\"75\" r=\"6\" class=\"\"/><circle cx=\"93\" cy=\"75\" r=\"24\" class=\"\"/><circle cx=\"93\" cy=\"75\" r=\"54\" class=\"\"/><circle cx=\"231\" cy=\"75\" r=\"12\" class=\"\"/><text x=\"93\" y=\"140\" text-anchor=\"middle\">He⁺ · n = 1,2,3</text><text x=\"231\" y=\"109\" text-anchor=\"middle\">H · n = 1</text>"
  ],
  [
   "Count half-lives from what remains",
   "solve26_2",
   "87.5% decays in 18 days. Half-life?",
   "Remaining fraction 1/8 corresponds to three halvings, so six days each.",
   "<rect x=\"37\" y=\"26.0\" width=\"42\" height=\"96.0\" rx=\"3\" class=\"fill-soft\"/><text x=\"58\" y=\"140\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"74.0\" width=\"42\" height=\"48.0\" rx=\"3\" class=\"fill-soft\"/><text x=\"125\" y=\"140\" text-anchor=\"middle\">½</text><rect x=\"171\" y=\"98.0\" width=\"42\" height=\"24.0\" rx=\"3\" class=\"fill-soft\"/><text x=\"192\" y=\"140\" text-anchor=\"middle\">¼</text><rect x=\"238\" y=\"110.0\" width=\"42\" height=\"12.0\" rx=\"3\" class=\"fill-soft\"/><text x=\"259\" y=\"140\" text-anchor=\"middle\">⅛</text>"
  ],
  [
   "Balance a decay chain",
   "solve26_3",
   "A nucleus goes from (238,92) to (206,82) by α and β⁻ decay. How many of each?",
   "Mass drops 32, so eight α. Charge becomes 76, requiring six β⁻ to reach 82.",
   "<rect x=\"18\" y=\"51\" width=\"80\" height=\"44\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.0\" y=\"77.0\" text-anchor=\"middle\">238 · 92</text><rect x=\"119\" y=\"51\" width=\"80\" height=\"44\" rx=\"3\" class=\"fill-soft\"/><text x=\"159.0\" y=\"77.0\" text-anchor=\"middle\">206 · 76</text><rect x=\"220\" y=\"51\" width=\"80\" height=\"44\" rx=\"3\" class=\"fill-soft\"/><text x=\"260.0\" y=\"77.0\" text-anchor=\"middle\">206 · 82</text><text x=\"106\" y=\"37\" text-anchor=\"middle\">α</text><text x=\"210\" y=\"37\" text-anchor=\"middle\">β⁻</text><text x=\"160\" y=\"127\" text-anchor=\"middle\">mass number · atomic number</text>"
  ],
  [
   "Scale a nucleus by volume",
   "solve26_4",
   "Mass number rises from 27 to 216. Radius factor?",
   "Use R proportional to A^(1/3). Eight times the nucleons gives twice the radius, with nearly unchanged density.",
   "<circle cx=\"76\" cy=\"76\" r=\"26\" class=\"\"/><circle cx=\"231\" cy=\"76\" r=\"52\" class=\"\"/><text x=\"76\" y=\"80\" text-anchor=\"middle\">27</text><text x=\"231\" y=\"80\" text-anchor=\"middle\">216</text>"
  ]
 ],
 "Semiconductors and logic": [
  [
   "Test diode polarity before Ohm’s law",
   "solve27_0",
   "Ideal diode anode at 5 V, cathode connected through 1 kΩ to 2 V. Current?",
   "The anode is higher. Short the conducting diode and divide 3 V by 1 kΩ for 3 mA.",
   "<path class=\"\" d=\"M42 72H171M103 50L140 72L103 94ZM140 50V94M226 72H278\"/><rect x=\"171\" y=\"60\" width=\"55\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"198.5\" y=\"76.0\" text-anchor=\"middle\">1 kΩ</text><text x=\"40\" y=\"56\" text-anchor=\"middle\">5 V</text><text x=\"278\" y=\"56\" text-anchor=\"middle\">2 V</text><text x=\"140\" y=\"116\" text-anchor=\"middle\">cathode</text>"
  ],
  [
   "Budget the Zener current",
   "solve27_1",
   "12 V supply, 350 Ω series resistor, 5 V regulating Zener and 1 kΩ load. Zener current?",
   "Series current 20 mA divides at the output. Subtract load current 5 mA to get 15 mA, assuming regulation.",
   "<path class=\"\" d=\"M36 42H67M136 42H257V74M183 42V74M183 105V126H257V105M183 126H36\"/><rect x=\"67\" y=\"30\" width=\"69\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"101.5\" y=\"46.0\" text-anchor=\"middle\">350 Ω</text><rect x=\"161\" y=\"74\" width=\"44\" height=\"31\" rx=\"3\" class=\"fill-soft\"/><text x=\"183.0\" y=\"93.5\" text-anchor=\"middle\">5 V</text><rect x=\"229\" y=\"74\" width=\"56\" height=\"31\" rx=\"3\" class=\"fill-soft\"/><text x=\"257.0\" y=\"93.5\" text-anchor=\"middle\">1 kΩ</text><circle cx=\"183\" cy=\"42\" r=\"4\" class=\"head\"/><text x=\"36\" y=\"24\" text-anchor=\"middle\">12 V</text><text x=\"207\" y=\"31\" text-anchor=\"middle\">split</text>"
  ],
  [
   "Count output pulses",
   "solve27_2",
   "A 50 Hz supply feeds an ideal full-wave rectifier without a filter. Time between peaks?",
   "Fold each negative half upward. Two peaks per 20 ms, so 10 ms apart.",
   "<path class=\"accent\" d=\"M32.00,119.00 35.93,103.59 39.85,88.77 43.78,75.11 47.71,63.14 51.63,53.31 55.56,46.01 59.49,41.52 63.42,40.00 67.34,41.52 71.27,46.01 75.20,53.31 79.12,63.14 83.05,75.11 86.98,88.77 90.90,103.59 94.83,119.00 98.76,103.59 102.69,88.77 106.61,75.11 110.54,63.14 114.47,53.31 118.39,46.01 122.32,41.52 126.25,40.00 130.17,41.52 134.10,46.01 138.03,53.31 141.96,63.14 145.88,75.11 149.81,88.77 153.74,103.59 157.66,119.00 161.59,103.59 165.52,88.77 169.44,75.11 173.37,63.14 177.30,53.31 181.23,46.01 185.15,41.52 189.08,40.00 193.01,41.52 196.93,46.01 200.86,53.31 204.79,63.14 208.71,75.11 212.64,88.77 216.57,103.59 220.50,119.00 224.42,103.59 228.35,88.77 232.28,75.11 236.20,63.14 240.13,53.31 244.06,46.01 247.98,41.52 251.91,40.00 255.84,41.52 259.77,46.01 263.69,53.31 267.62,63.14 271.55,75.11 275.47,88.77 279.40,103.59 283.33,119.00\"/><path class=\"\" d=\"M20 119H300\"/><path class=\"dash\" d=\"M63 40V23H126V40\"/><text x=\"95\" y=\"16\" text-anchor=\"middle\">gap</text>"
  ],
  [
   "Join the two NAND inputs",
   "solve27_3",
   "A NAND receives A on both terminals. Equivalent gate?",
   "A·A=A. Inverting it produces NOT A.",
   "<path class=\"\" d=\"M37 74H83V51H143M83 74V97H143M143 33V115H187A41 41 0 0 0 187 33ZM243 74H290\"/><circle cx=\"235\" cy=\"74\" r=\"7\" class=\"\"/><circle cx=\"83\" cy=\"74\" r=\"4\" class=\"head\"/><text x=\"23\" y=\"78\" text-anchor=\"middle\">A</text><text x=\"273\" y=\"61\" text-anchor=\"middle\">Y</text>"
  ],
  [
   "Compare photon energy and band gap",
   "solve27_4",
   "Can a 620 nm photon bridge an ideal 2.2 eV gap?",
   "1240/620=2.0 eV. The photon falls short of the gap for direct band-to-band excitation.",
   "<path class=\"\" d=\"M45 27H209M45 111H209\"/><text x=\"254\" y=\"31\" text-anchor=\"middle\">CB</text><text x=\"254\" y=\"115\" text-anchor=\"middle\">VB</text><path class=\"accent\" d=\"M114 111L114 35\"/><path class=\"accent\" d=\"M117.84 42.02L114 35L110.16 42.02\"/><text x=\"149\" y=\"65\" text-anchor=\"middle\">2 eV</text><text x=\"241\" y=\"76\" text-anchor=\"middle\">2.2 eV</text>"
  ]
 ],
 "Experimental skills": [
  [
   "Double the pendulum timing baseline",
   "solve28_0",
   "A pendulum takes 40.0 ± 0.2 s for 20 periods. Percentage error in g from timing alone?",
   "Since g varies as 1/T², double the relative time uncertainty. 2×0.2/40=1%.",
   "<path class=\"\" d=\"M34 76H286\"/><path class=\"\" d=\"M40 66V86\"/><path class=\"\" d=\"M52 66V86\"/><path class=\"\" d=\"M64 66V86\"/><path class=\"\" d=\"M76 66V86\"/><path class=\"\" d=\"M88 66V86\"/><path class=\"\" d=\"M100 66V86\"/><path class=\"\" d=\"M112 66V86\"/><path class=\"\" d=\"M124 66V86\"/><path class=\"\" d=\"M136 66V86\"/><path class=\"\" d=\"M148 66V86\"/><path class=\"\" d=\"M160 66V86\"/><path class=\"\" d=\"M172 66V86\"/><path class=\"\" d=\"M184 66V86\"/><path class=\"\" d=\"M196 66V86\"/><path class=\"\" d=\"M208 66V86\"/><path class=\"\" d=\"M220 66V86\"/><path class=\"\" d=\"M232 66V86\"/><path class=\"\" d=\"M244 66V86\"/><path class=\"\" d=\"M256 66V86\"/><path class=\"\" d=\"M268 66V86\"/><path class=\"\" d=\"M280 66V86\"/><path class=\"dash\" d=\"M40 57V39H280V57\"/><text x=\"160\" y=\"27\" text-anchor=\"middle\">40.0 s</text><text x=\"40\" y=\"107\" text-anchor=\"middle\">0</text><text x=\"280\" y=\"107\" text-anchor=\"middle\">20</text>"
  ],
  [
   "Use the two bridge arms",
   "solve28_1",
   "A metre bridge balances at 40 cm from the left with 6 Ω on the right. Left resistance?",
   "Match left to left. X/6=40/60, hence 4 Ω.",
   "<path class=\"\" d=\"M35 108V35H72M119 35H216M266 35H285V108H35M160 35L135 108\"/><rect x=\"72\" y=\"23\" width=\"47\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"39.0\" text-anchor=\"middle\">X</text><rect x=\"216\" y=\"23\" width=\"50\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"241.0\" y=\"39.0\" text-anchor=\"middle\">6</text><circle cx=\"135\" cy=\"108\" r=\"4\" class=\"head\"/><text x=\"85\" y=\"128\" text-anchor=\"middle\">40</text><text x=\"210\" y=\"128\" text-anchor=\"middle\">60</text>"
  ],
  [
   "Plot V against I with the right axes",
   "solve28_2",
   "V rises by 1.8 V as I changes from 20 to 50 mA. Resistance?",
   "Convert the horizontal run to 0.030 A. Slope ΔV/ΔI is 60 Ω.",
   "<path class=\"\" d=\"M38 16V124H293\"/><text x=\"22\" y=\"22\" text-anchor=\"middle\">V</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">mA</text><path class=\"accent\" d=\"M38 124L258 24\"/><path class=\"dash\" d=\"M126 84H258V24\"/><text x=\"126\" y=\"101\" text-anchor=\"middle\">20</text><text x=\"258\" y=\"139\" text-anchor=\"middle\">50</text><text x=\"288\" y=\"57\" text-anchor=\"middle\">1.8 V</text>"
  ],
  [
   "Use the lens bench separation",
   "solve28_3",
   "Object and screen are 100 cm apart. Two sharp lens positions differ by 60 cm. Focal length?",
   "The two distances swap. Solve u+v=100 and v−u=60 in magnitudes. f=uv/(u+v)=16 cm.",
   "<path class=\"\" d=\"M32 39V128M288 39V128M32 83H288\"/><path class=\"accent\" d=\"M83 51V115M237 51V115\"/><path class=\"dash\" d=\"M83 47V27H237V47\"/><text x=\"160\" y=\"18\" text-anchor=\"middle\">60 cm</text><text x=\"160\" y=\"141\" text-anchor=\"middle\">100 cm</text>"
  ],
  [
   "Correct a screw gauge zero",
   "solve28_4",
   "Pitch 0.5 mm, 50 divisions, main reading 4 mm, circular reading 23. Positive zero error 3 divisions. Correct reading?",
   "Least count 0.01 mm. Subtract 3 before multiplying. 4+20×0.01=4.20 mm.",
   "<rect x=\"26\" y=\"52\" width=\"119\" height=\"56\" rx=\"3\" class=\"fill-soft\"/><text x=\"85.5\" y=\"84.0\" text-anchor=\"middle\">4 mm</text><rect x=\"145\" y=\"23\" width=\"115\" height=\"112\" rx=\"3\" class=\"fill-soft\"/><path class=\"\" d=\"M145 31h27\"/><path class=\"\" d=\"M145 47h27\"/><path class=\"\" d=\"M145 63h27\"/><path class=\"\" d=\"M145 79h27\"/><path class=\"\" d=\"M145 95h27\"/><path class=\"\" d=\"M145 111h27\"/><path class=\"\" d=\"M145 127h27\"/><path class=\"accent\" d=\"M107 79L173 79\"/><text x=\"202\" y=\"83\" text-anchor=\"middle\">23</text><text x=\"224\" y=\"17\" text-anchor=\"middle\">zero +3</text>"
  ]
 ]
};
