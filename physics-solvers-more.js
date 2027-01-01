// Additional original diagram-solving questions, loaded after physics-solvers.js.
// Keep stable IDs so existing recall ratings remain valid.
const physicsSolverExpansion={
 "Units and measurements": [
  [
   "Read a direct vernier coincidence",
   "solve_new_m_0_0",
   "A direct vernier has 10 VSD = 9 MSD, 1 MSD = 1 mm. Its zero lies between 12 and 13 mm and the seventh vernier line coincides. Reading?",
   "LC = 1 MSD − 1 VSD = 0.1 mm. Reading = 12 + 7×0.1 = 12.7 mm (zero error absent).",
   "<path d=\"M22 40H298M22 82H298\"/><path d=\"M22 40v18\"/><path d=\"M44 40v18\"/><path d=\"M66 40v18\"/><path d=\"M88 40v18\"/><path d=\"M110 40v18\"/><path d=\"M132 40v18\"/><path d=\"M154 40v18\"/><path d=\"M176 40v18\"/><path d=\"M198 40v18\"/><path d=\"M220 40v18\"/><path d=\"M242 40v18\"/><path d=\"M264 40v18\"/><path d=\"M286 40v18\"/><path d=\"M37.4 82v-15\"/><path d=\"M57.2 82v-15\"/><path d=\"M77 82v-15\"/><path d=\"M96.80000000000001 82v-15\"/><path d=\"M116.6 82v-15\"/><path d=\"M136.4 82v-15\"/><path d=\"M156.20000000000002 82v-15\"/><path d=\"M176 82v-15\"/><path d=\"M195.8 82v-15\"/><path d=\"M215.60000000000002 82v-15\"/><path d=\"M235.4 82v-15\"/><text x=\"22\" y=\"32\" text-anchor=\"middle\">12</text><text x=\"44\" y=\"32\" text-anchor=\"middle\">13</text><text x=\"37\" y=\"101\" text-anchor=\"middle\">0</text><text x=\"176\" y=\"101\" text-anchor=\"middle\">7</text><path d=\"M176 28V109\" class=\"dash\"/><text x=\"160\" y=\"133\" text-anchor=\"middle\">1 MSD = 1 mm</text>"
  ],
  [
   "Correct negative zero error on a vernier",
   "solve_new_m_0_1",
   "The zero of a 0.01 cm vernier lies to the left of the main-scale zero when closed. Eighth of ten vernier divisions coincides. Observed reading is 1.24 cm. Correct reading?",
   "Negative error = −(10−8)×0.01 = −0.02 cm. Correct reading = observed − error = 1.26 cm.",
   "<path d=\"M20 40H300M20 84H300\"/><path d=\"M48 40v17\"/><path d=\"M72 40v17\"/><path d=\"M96 40v17\"/><path d=\"M120 40v17\"/><path d=\"M144 40v17\"/><path d=\"M168 40v17\"/><path d=\"M192 40v17\"/><path d=\"M216 40v17\"/><path d=\"M240 40v17\"/><path d=\"M264 40v17\"/><path d=\"M288 40v17\"/><path d=\"M43.2 84v-15\"/><path d=\"M64.80000000000001 84v-15\"/><path d=\"M86.4 84v-15\"/><path d=\"M108.00000000000001 84v-15\"/><path d=\"M129.60000000000002 84v-15\"/><path d=\"M151.2 84v-15\"/><path d=\"M172.8 84v-15\"/><path d=\"M194.40000000000003 84v-15\"/><path d=\"M216 84v-15\"/><path d=\"M237.60000000000002 84v-15\"/><path d=\"M259.2 84v-15\"/><text x=\"48\" y=\"30\" text-anchor=\"middle\">MS 0</text><text x=\"43\" y=\"103\" text-anchor=\"middle\">VS 0</text><path d=\"M216 28V110\" class=\"dash\"/><text x=\"216\" y=\"103\" text-anchor=\"middle\">8</text><text x=\"160\" y=\"135\" text-anchor=\"middle\">VS zero left of MS zero</text>"
  ],
  [
   "Translate screw rotation into axial travel",
   "solve_new_m_0_2",
   "A screw advances 2 mm in 4 complete rotations. The head has 100 equal divisions. What is the least count?",
   "Pitch = axial advance/revolutions = 0.5 mm. One head division gives 0.5/100 = 0.005 mm.",
   "<circle cx=\"73\" cy=\"75\" r=\"38\"/><path d=\"M105 75L111 75\"/><path d=\"M102.56414504036118 87.24586983568287L108.1074222354289 89.54197042987342\"/><path d=\"M95.62741699796952 97.62741699796952L99.87005768508881 101.8700576850888\"/><path d=\"M85.24586983568287 104.56414504036118L87.54197042987342 110.1074222354289\"/><path d=\"M73 107L73 113\"/><path d=\"M60.75413016431713 104.56414504036118L58.45802957012659 110.1074222354289\"/><path d=\"M50.37258300203048 97.62741699796952L46.1299423149112 101.87005768508881\"/><path d=\"M43.435854959638824 87.24586983568288L37.8925777645711 89.54197042987342\"/><path d=\"M41 75L35 75\"/><path d=\"M43.43585495963882 62.75413016431713L37.8925777645711 60.45802957012659\"/><path d=\"M50.372583002030474 52.37258300203048L46.12994231491119 48.1299423149112\"/><path d=\"M60.75413016431711 45.43585495963883L58.45802957012657 39.892577764571115\"/><path d=\"M73 43L73 37\"/><path d=\"M85.24586983568288 45.43585495963883L87.54197042987342 39.89257776457111\"/><path d=\"M95.62741699796952 52.372583002030474L99.8700576850888 48.12994231491119\"/><path d=\"M102.56414504036117 62.754130164317104L108.10742223542888 60.45802957012656\"/><path d=\"M73 75L103 75\" class=\"accent\"/><path d=\"M96.8569220667674 78.35597877022943L103 75L96.8569220667674 71.64402122977057\" class=\"accent\"/><text x=\"73\" y=\"24\" text-anchor=\"middle\">100 divisions</text><path d=\"M141 59H293M141 91H293\"/><path d=\"M141 59l16 32\"/><path d=\"M160 59l16 32\"/><path d=\"M179 59l16 32\"/><path d=\"M198 59l16 32\"/><path d=\"M217 59l16 32\"/><path d=\"M236 59l16 32\"/><path d=\"M255 59l16 32\"/><path d=\"M274 59l16 32\"/><path d=\"M142 122L293 122\" class=\"dash\"/><text x=\"217.5\" y=\"116\" text-anchor=\"middle\">2 mm over 4 turns</text>"
  ],
  [
   "Use small-angle parallax geometry",
   "solve_new_m_0_3",
   "A star has total angular shift 0.4 arcsec between observations 6 months apart. Earth orbital radius is 1 AU. Distance in parsecs?",
   "Parallax angle is half the total shift = 0.2 arcsec. d(pc)=1/p=5 pc. Draw the half-baseline triangle.",
   "<circle cx=\"25\" cy=\"25\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"286\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M25 25L286 75L25 125V25\"/><path d=\"M25 75H286\" class=\"dash\"/><text x=\"49\" y=\"21\" text-anchor=\"middle\">Earth A</text><text x=\"49\" y=\"141\" text-anchor=\"middle\">Earth B</text><text x=\"284\" y=\"63\" text-anchor=\"middle\">Star</text><text x=\"57\" y=\"70\" text-anchor=\"middle\">1 AU</text><text x=\"237\" y=\"85\" text-anchor=\"middle\">p</text><text x=\"153\" y=\"68\" text-anchor=\"middle\">d</text>"
  ],
  [
   "Density sensitivity to a hollow sphere",
   "solve_new_m_0_4",
   "A thin spherical shell has radius R and uniform surface mass density σ. Find the dimensions of σ and the average volume density in terms of σ and R.",
   "Mass=4πR²σ. Divide by the whole sphere volume 4πR³/3: average density=3σ/R. [σ]=ML⁻².",
   "<circle cx=\"89\" cy=\"75\" r=\"50\"/><circle cx=\"89\" cy=\"75\" r=\"46\"/><circle cx=\"89\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M89 75L137 75\" class=\"accent\"/><path d=\"M130.8569220667674 78.35597877022943L137 75L130.8569220667674 71.64402122977057\" class=\"accent\"/><text x=\"113\" y=\"67\" text-anchor=\"middle\">R</text><path d=\"M89 25Q143 32 139 75Q139 124 89 125\" class=\"accent\"/><text x=\"234\" y=\"48\" text-anchor=\"middle\">surface mass σ</text><text x=\"234\" y=\"70\" text-anchor=\"middle\">area 4πR²</text><text x=\"234\" y=\"104\" text-anchor=\"middle\">whole sphere volume</text><text x=\"234\" y=\"122\" text-anchor=\"middle\">4πR³/3</text>"
  ],
  [
   "Slope and intercept carry different units",
   "solve_new_m_0_5",
   "A measured graph of displacement y against t² is straight: y = A + Bt². Find the dimensions of A, B and the acceleration for this relation.",
   "Intercept A has [L]. Slope B has [LT⁻²]. Comparing y=A+at²/2 gives a=2B.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">y</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">t²</text><path d=\"M32 97L274 26\" class=\"accent\"/><text x=\"48\" y=\"95\" text-anchor=\"middle\">A</text><path d=\"M75 84H237V37\" class=\"dash\"/><text x=\"157\" y=\"100\" text-anchor=\"middle\">Δ(t²)</text><text x=\"263\" y=\"64\" text-anchor=\"middle\">Δy</text>"
  ],
  [
   "Recover power exponent from a log graph",
   "solve_new_m_0_6",
   "A fit of log₁₀ y against log₁₀ x passes through (0,1) and (2,5). What power-law relation is supported if x and y are numerical values in fixed units?",
   "Slope = (5−1)/2 = 2. Intercept = log₁₀ C = 1. Thus y=10x².",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">log y</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">log x</text><path d=\"M32 103L248 28\" class=\"accent\"/><path d=\"M32 103H248V28\" class=\"dash\"/><text x=\"21\" y=\"105\" text-anchor=\"middle\">1</text><text x=\"21\" y=\"29\" text-anchor=\"middle\">5</text><path d=\"M248 118v8\"/><text x=\"248\" y=\"140\" text-anchor=\"middle\">2</text><text x=\"141\" y=\"94\" text-anchor=\"middle\">run 2</text><text x=\"277\" y=\"68\" text-anchor=\"middle\">rise 4</text>"
  ],
  [
   "Bracket slope with endpoint error bars",
   "solve_new_m_0_7",
   "A straight-line fit through two endpoint measurements (x₁=1, y₁=4±1) and (x₂=5, y₂=10±1). Estimate the extreme possible slopes from endpoint errors alone.",
   "Slope extremes join opposite ends of the error bars. m_max=(11−3)/4=2 and m_min=(9−5)/4=1.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">y</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">x</text><path d=\"M79 86V108M72 86H86M72 108H86M257 17V39M250 17H264M250 39H264\"/><path d=\"M79 108L257 17\" class=\"accent\"/><path d=\"M79 86L257 39\" class=\"dash\"/><circle cx=\"79\" cy=\"97\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"257\" cy=\"28\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M79 118v8\"/><text x=\"79\" y=\"140\" text-anchor=\"middle\">1</text><path d=\"M257 118v8\"/><text x=\"257\" y=\"140\" text-anchor=\"middle\">5</text><text x=\"55\" y=\"83\" text-anchor=\"middle\">5</text><text x=\"55\" y=\"111\" text-anchor=\"middle\">3</text><text x=\"280\" y=\"20\" text-anchor=\"middle\">11</text><text x=\"278\" y=\"42\" text-anchor=\"middle\">9</text>"
  ],
  [
   "Visualize mean absolute error",
   "solve_new_m_0_8",
   "Three lengths measured as 9.8, 10.0 and 10.2 cm. Report the mean and mean absolute error.",
   "Mean=10.0 cm. Absolute deviations are 0.2, 0 and 0.2. Mean absolute error=0.4/3≈0.13 cm.",
   "<path d=\"M30 78H290\"/><circle cx=\"66\" cy=\"78\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"160\" cy=\"78\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"254\" cy=\"78\" r=\"2.5\" fill=\"currentColor\"/><text x=\"66\" y=\"100\" text-anchor=\"middle\">9.8</text><text x=\"160\" y=\"100\" text-anchor=\"middle\">10.0</text><text x=\"254\" y=\"100\" text-anchor=\"middle\">10.2</text><path d=\"M66 54L160 54\" class=\"dash\"/><text x=\"113\" y=\"48\" text-anchor=\"middle\">0.2</text><path d=\"M160 54L254 54\" class=\"dash\"/><text x=\"207\" y=\"48\" text-anchor=\"middle\">0.2</text><path d=\"M160 45V111\" class=\"accent\"/><text x=\"160\" y=\"132\" text-anchor=\"middle\">mean</text>"
  ],
  [
   "Dimensional scaling of a pendulum",
   "solve_new_m_0_9",
   "For small oscillations assume T∝lᵃgᵇ. If a similar pendulum is four times longer at the same g, find the period ratio.",
   "Dimensions T = Lᵃ(LT⁻²)ᵇ imply b=−1/2 and a=1/2. Hence T₂/T₁=√4=2.",
   "<path d=\"M25 14H120M185 14H280\"/><circle cx=\"70\" cy=\"14\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M70 14L89 56\"/><circle cx=\"89\" cy=\"56\" r=\"8\"/><path d=\"M70 14V66\" class=\"dash\"/><circle cx=\"230\" cy=\"14\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M230 14L280 124\"/><circle cx=\"280\" cy=\"124\" r=\"8\"/><path d=\"M230 14V134\" class=\"dash\"/><text x=\"110\" y=\"46\" text-anchor=\"middle\">l</text><text x=\"263\" y=\"74\" text-anchor=\"middle\">4l</text><text x=\"72\" y=\"102\" text-anchor=\"middle\">same g</text>"
  ]
 ],
 "Linear motion and vectors": [
  [
   "Turn river crossing into two component motions",
   "solve_new_m_1_0",
   "A swimmer moves at 5 m/s relative to water, perpendicular to a 120 m wide river. Current is 3 m/s. Find crossing time and downstream drift.",
   "Across-bank motion gives 120/5=24 s. Along-bank drift=3×24=72 m. The diagonal velocity is not used for the crossing time.",
   "<path d=\"M15 24H305M15 126H305\"/><path d=\"M48 126L48 24\" class=\"accent\"/><path d=\"M51.35597877022942 30.14307793323261L48 24L44.64402122977058 30.143077933232608\" class=\"accent\"/><text x=\"35\" y=\"72\" text-anchor=\"middle\">5</text><path d=\"M48 24L109 24\" class=\"accent\"/><path d=\"M102.8569220667674 27.35597877022942L109 24L102.8569220667674 20.64402122977058\" class=\"accent\"/><text x=\"78\" y=\"15\" text-anchor=\"middle\">3</text><path d=\"M48 126L109 24\" class=\"accent\"/><path d=\"M108.72723357642113 30.99468358670841L109 24L102.96680038624977 27.549718639645146\" class=\"accent\"/><path d=\"M109 24V126\" class=\"dash\"/><text x=\"176\" y=\"74\" text-anchor=\"middle\">width 120 m</text><path d=\"M48 139L109 139\" class=\"dash\"/><text x=\"79\" y=\"148\" text-anchor=\"middle\">drift</text>"
  ],
  [
   "Cancel current for least drift",
   "solve_new_m_1_1",
   "A boat speed in still water is 5 m/s. River current is 3 m/s. What crossing time for arriving directly opposite on a 160 m wide river?",
   "Choose heading with upstream component 3. Cross component =√(25−9)=4 m/s. Time=160/4=40 s.",
   "<path d=\"M20 25H300M20 125H300\"/><path d=\"M160 125L100 45\" class=\"accent\"/><path d=\"M106.3706297761231 47.90087508444844L100 45L101.00106374375602 51.92804960872374\" class=\"accent\"/><text x=\"112\" y=\"100\" text-anchor=\"middle\">5</text><path d=\"M100 45L160 45\" class=\"accent\"/><path d=\"M153.8569220667674 48.35597877022942L160 45L153.8569220667674 41.64402122977058\" class=\"accent\"/><text x=\"130\" y=\"35\" text-anchor=\"middle\">3</text><path d=\"M160 125L160 45\" class=\"accent\"/><path d=\"M163.35597877022943 51.14307793323261L160 45L156.64402122977057 51.14307793323261\" class=\"accent\"/><text x=\"179\" y=\"86\" text-anchor=\"middle\">4</text><path d=\"M160 45V25\" class=\"dash\"/><text x=\"236\" y=\"83\" text-anchor=\"middle\">160 m</text>"
  ],
  [
   "Find minimum separation with a perpendicular",
   "solve_new_m_1_2",
   "At t=0, A is at (0,0) moving east 4 m/s; B is at (100,100) moving south 3 m/s. Find time and distance of closest approach.",
   "Relative position r=(100,100), relative v=(−4,−3). Minimum at r+vt perpendicular to v, t=700/25=28 s, distance=√(12²+16²)=20 m.",
   "<path d=\"M100 15V130M25 125H295\"/><circle cx=\"100\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><text x=\"116\" y=\"141\" text-anchor=\"middle\">A frame</text><circle cx=\"200\" cy=\"25\" r=\"2.5\" fill=\"currentColor\"/><text x=\"220\" y=\"21\" text-anchor=\"middle\">B₀</text><path d=\"M200 25L52 136\" class=\"accent\"/><path d=\"M54.90087508444844 129.6293702238769L52 136L58.92804960872374 134.99893625624398\" class=\"accent\"/><text x=\"166\" y=\"67\" text-anchor=\"middle\">vᵣₑₗ</text><path d=\"M100 125L200 25M100 125L88 109\" class=\"dash\"/><circle cx=\"88\" cy=\"109\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M96 103L102 111L94 117\" class=\"accent\"/><text x=\"64\" y=\"101\" text-anchor=\"middle\">closest</text>"
  ],
  [
   "Use rain velocity relative to moving observer",
   "solve_new_m_1_3",
   "Rain falls vertically at 12 m/s. A cyclist moves east at 5 m/s. At what angle from vertical should the umbrella be tilted?",
   "Relative velocity = (−5,−12) m/s in east/up coordinates. Tilt the top toward east; tan θ=5/12, θ≈22.6°.",
   "<path d=\"M96 29L96 125\" class=\"accent\"/><path d=\"M92.64402122977057 118.8569220667674L96 125L99.35597877022943 118.8569220667674\" class=\"accent\"/><text x=\"77\" y=\"75\" text-anchor=\"middle\">12</text><path d=\"M96 125L56 125\" class=\"accent\"/><path d=\"M62.14307793323261 121.64402122977057L56 125L62.14307793323261 128.35597877022943\" class=\"accent\"/><text x=\"76\" y=\"140\" text-anchor=\"middle\">5</text><path d=\"M96 29L56 125\" class=\"accent\"/><path d=\"M55.26489572487769 118.03870545769705L56 125L61.46054883914739 120.62022758864275\" class=\"accent\"/><text x=\"53\" y=\"77\" text-anchor=\"middle\">13</text><path d=\"M96 29L136 5\" class=\"dash\"/><path d=\"M96 29V48Q90 47 88 45\" class=\"accent\"/><text x=\"105\" y=\"55\" text-anchor=\"middle\">θ</text><text x=\"229\" y=\"50\" text-anchor=\"middle\">windless rain</text><path d=\"M190 95L260 95\" class=\"accent\"/><path d=\"M253.8569220667674 98.35597877022943L260 95L253.8569220667674 91.64402122977057\" class=\"accent\"/><text x=\"225\" y=\"85\" text-anchor=\"middle\">cyclist</text>"
  ],
  [
   "Compute distance from a velocity sign change",
   "solve_new_m_1_4",
   "Velocity falls linearly from +6 m/s at t=0 to −6 m/s at t=6 s. Find displacement and distance.",
   "Two signed equal triangular areas cancel, displacement zero. Distance sums magnitudes, 2×(3×6/2)=18 m.",
   "<path d=\"M35 18V126M35 73H298\"/><path d=\"M35 18L275 128\" class=\"accent\"/><path d=\"M35 18V73H155Z\" class=\"fill-soft\"/><path d=\"M155 73H275V128Z\" class=\"fill-soft\"/><text x=\"20\" y=\"20\" text-anchor=\"middle\">+6</text><text x=\"18\" y=\"130\" text-anchor=\"middle\">−6</text><text x=\"155\" y=\"67\" text-anchor=\"middle\">3</text><text x=\"275\" y=\"67\" text-anchor=\"middle\">6 s</text><text x=\"70\" y=\"58\" text-anchor=\"middle\">+</text><text x=\"226\" y=\"96\" text-anchor=\"middle\">−</text>"
  ],
  [
   "Accumulate velocity from piecewise a–t graph",
   "solve_new_m_1_5",
   "A body has v₀=3 m/s. Acceleration +2 m/s² for 4 s then −1 m/s² for 6 s. Final velocity?",
   "Areas under a–t: +8 and −6 m/s. v=3+8−6=5 m/s.",
   "<path d=\"M35 18V130M35 82H300\"/><path d=\"M35 30H139V109H295\" class=\"accent\"/><rect x=\"35\" y=\"30\" width=\"104\" height=\"52\" rx=\"2\" class=\"fill-soft\"/><rect x=\"139\" y=\"82\" width=\"156\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"17\" y=\"32\" text-anchor=\"middle\">2</text><text x=\"16\" y=\"112\" text-anchor=\"middle\">−1</text><text x=\"139\" y=\"76\" text-anchor=\"middle\">4</text><text x=\"295\" y=\"76\" text-anchor=\"middle\">10</text><text x=\"87\" y=\"57\" text-anchor=\"middle\">+8</text><text x=\"217\" y=\"103\" text-anchor=\"middle\">−6</text><text x=\"300\" y=\"129\" text-anchor=\"middle\">t</text>"
  ],
  [
   "Infer acceleration from a curved x–t graph",
   "solve_new_m_1_6",
   "A position curve has a horizontal tangent at t₀ and is concave downward near t₀. What are the signs of v and a at t₀?",
   "Velocity is tangent slope, zero at the vertex. Acceleration is rate of change of that slope, negative for this downward concavity.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">x</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">t</text><path d=\"M44 106Q160 -52 276 106\" class=\"accent\"/><path d=\"M85 27H235M160 27V122\" class=\"dash\"/><text x=\"160\" y=\"17\" text-anchor=\"middle\">horizontal tangent</text><text x=\"160\" y=\"140\" text-anchor=\"middle\">t₀</text><path d=\"M54 96L90 55M231 55L267 96\"/>"
  ],
  [
   "Subtract vectors by joining their tips",
   "solve_new_m_1_7",
   "Two vectors A and B have magnitudes 6 and 8 and make 90°. Find |A−B| and sketch its direction.",
   "Place tails together. A−B points from tip of B to tip of A. Length=√(6²+8²)=10.",
   "<path d=\"M63 123L159 123\" class=\"accent\"/><path d=\"M152.8569220667674 126.35597877022943L159 123L152.8569220667674 119.64402122977057\" class=\"accent\"/><text x=\"111\" y=\"140\" text-anchor=\"middle\">A=6</text><path d=\"M63 123L63 19\" class=\"accent\"/><path d=\"M66.35597877022943 25.14307793323261L63 19L59.64402122977058 25.143077933232608\" class=\"accent\"/><text x=\"41\" y=\"70\" text-anchor=\"middle\">B=8</text><path d=\"M63 19L159 123\" class=\"accent\"/><path d=\"M152.36728770788847 120.76233879908676L159 123L157.29925722881106 116.20975154900437\" class=\"accent\"/><text x=\"136\" y=\"64\" text-anchor=\"middle\">A−B</text><path d=\"M63 107H79V123\"/><text x=\"227\" y=\"78\" text-anchor=\"middle\">tip of B → tip of A</text>"
  ],
  [
   "Find magnitude from a 120° vector angle",
   "solve_new_m_1_8",
   "Two displacements of 10 m each enclose 120° when drawn tail-to-tail. Find magnitude of their resultant.",
   "Rhombus diagonal lies on the angle bisector. R=2×10 cos 60°=10 m.",
   "<path d=\"M160 125L91 85\" class=\"accent\"/><path d=\"M97.9977479467611 85.17754907378198L91 85L94.63149695755202 90.98433203016765\" class=\"accent\"/><text x=\"110\" y=\"115\" text-anchor=\"middle\">10</text><path d=\"M160 125L229 85\" class=\"accent\"/><path d=\"M225.368503042448 90.98433203016765L229 85L222.0022520532389 85.17754907378198\" class=\"accent\"/><text x=\"218\" y=\"116\" text-anchor=\"middle\">10</text><path d=\"M91 85L160 45L229 85\" class=\"dash\"/><path d=\"M160 125L160 45\" class=\"accent\"/><path d=\"M163.35597877022943 51.14307793323261L160 45L156.64402122977057 51.14307793323261\" class=\"accent\"/><text x=\"176\" y=\"72\" text-anchor=\"middle\">R</text><text x=\"160\" y=\"114\" text-anchor=\"middle\">120°</text>"
  ],
  [
   "Compare time and distance averages",
   "solve_new_m_1_9",
   "A car drives first half of total time at 20 m/s and second half at 40 m/s. What is average speed?",
   "Equal-width rectangles on v–t have heights 20 and 40. Divide total area by total time: (20+40)/2=30 m/s. Distances are in 1:2 ratio.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">v</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">t</text><rect x=\"32\" y=\"72\" width=\"130\" height=\"50\" rx=\"2\" class=\"fill-soft\"/><rect x=\"162\" y=\"22\" width=\"130\" height=\"100\" rx=\"2\" class=\"fill-soft\"/><path d=\"M32 72H162V22H292\" class=\"accent\"/><text x=\"17\" y=\"75\" text-anchor=\"middle\">20</text><text x=\"17\" y=\"25\" text-anchor=\"middle\">40</text><path d=\"M162 118v8\"/><text x=\"162\" y=\"140\" text-anchor=\"middle\">T/2</text><path d=\"M292 118v8\"/><text x=\"292\" y=\"140\" text-anchor=\"middle\">T</text><text x=\"97\" y=\"105\" text-anchor=\"middle\">d</text><text x=\"227\" y=\"87\" text-anchor=\"middle\">2d</text>"
  ]
 ],
 "Projectiles and circular motion": [
  [
   "Complementary trajectories reach the same range",
   "solve_new_m_2_0",
   "Two particles launch from the same ground point with identical speed u at 25° and 65°. Compare ranges and maximum heights.",
   "Ranges are equal since sin 50°=sin 130°. Heights scale with sin² angle, so H₆₅/H₂₅=tan²65°.",
   "<path d=\"M15 124H305\"/><path d=\"M30 124Q160 63 290 124\" class=\"accent\"/><path d=\"M30 124Q160 -82 290 124\"/><path d=\"M160 124V21\" class=\"dash\"/><text x=\"169\" y=\"22\" text-anchor=\"middle\">65° shot</text><text x=\"185\" y=\"83\" text-anchor=\"middle\">25° shot</text><path d=\"M30 141L290 141\" class=\"dash\"/><text x=\"160\" y=\"135\" text-anchor=\"middle\">same R</text>"
  ],
  [
   "Aim at a falling target",
   "solve_new_m_2_1",
   "A shooter aims directly at a target initially 30 m horizontally away and 40 m above the muzzle. The target is released simultaneously. Neglect drag. What is the minimum projectile speed for contact before target hits muzzle level?",
   "Both fall by gt²/2 relative to gravitational-free trajectories. Aim along initial line (distance 50 m). Require t=50/u≤√(80/g), so u≥50√(g/80). Equality gives contact at muzzle level.",
   "<path d=\"M25 125H295\"/><circle cx=\"74\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"146\" cy=\"29\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M74 125L146 29\" class=\"dash\"/><path d=\"M74 125L111 76\" class=\"accent\"/><path d=\"M109.97637474982363 82.92475207839252L111 76L104.61995496602938 78.88010856818053\" class=\"accent\"/><text x=\"77\" y=\"75\" text-anchor=\"middle\">u</text><path d=\"M146 29L146 109\" class=\"accent\"/><path d=\"M142.64402122977057 102.8569220667674L146 109L149.35597877022943 102.8569220667674\" class=\"accent\"/><text x=\"161\" y=\"65\" text-anchor=\"middle\">g</text><path d=\"M74 125Q110 77 146 109\" class=\"accent\"/><circle cx=\"146\" cy=\"109\" r=\"2.5\" fill=\"currentColor\"/><text x=\"175\" y=\"22\" text-anchor=\"middle\">release</text><path d=\"M74 140L146 140\" class=\"dash\"/><text x=\"110\" y=\"134\" text-anchor=\"middle\">30 m</text><path d=\"M217 29L217 125\" class=\"dash\"/><text x=\"239\" y=\"74\" text-anchor=\"middle\">40 m</text><path d=\"M146 29H217\" class=\"dash\"/>"
  ],
  [
   "Mid-time position from two equal-height crossings",
   "solve_new_m_2_2",
   "Projectile passes a horizontal line at t=2 s and t=6 s. Find time and height above that line at apex (g=10 m/s²).",
   "Equal-height times are symmetric about the apex. t_apex=4 s. Rise from line =g(2)²/2=20 m.",
   "<path d=\"M15 115H305\"/><path d=\"M40 115Q160 -45 280 115\" class=\"accent\"/><circle cx=\"40\" cy=\"115\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"280\" cy=\"115\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 35V115\" class=\"dash\"/><text x=\"40\" y=\"132\" text-anchor=\"middle\">2 s</text><text x=\"280\" y=\"132\" text-anchor=\"middle\">6 s</text><text x=\"160\" y=\"25\" text-anchor=\"middle\">4 s</text><text x=\"186\" y=\"76\" text-anchor=\"middle\">20 m</text>"
  ],
  [
   "Find launch direction that just clears a wall",
   "solve_new_m_2_3",
   "A projectile is launched at speed 10 m/s toward a wall 6 m away. Find maximum possible height reached at wall (g=10 m/s²).",
   "At fixed x use y=x tanθ−gx²(1+tan²θ)/(2u²). Here y=6T−1.8(1+T²), maximum at T=5/3, y_max=3.2 m.",
   "<path d=\"M20 125H306M250 125V23\"/><path d=\"M20 125Q139 12 250 70\" class=\"accent\"/><path d=\"M20 125Q127 75 250 98\"/><path d=\"M20 125Q120 -40 250 86\"/><path d=\"M20 70H250\" class=\"dash\"/><path d=\"M20 140L250 140\" class=\"dash\"/><text x=\"135\" y=\"134\" text-anchor=\"middle\">6 m</text><text x=\"272\" y=\"72\" text-anchor=\"middle\">ymax</text><circle cx=\"250\" cy=\"70\" r=\"2.5\" fill=\"currentColor\"/>"
  ],
  [
   "Split a circular chord into velocity components",
   "solve_new_m_2_4",
   "A particle in uniform circular motion with speed v turns through 90°. Find |Δv| and magnitude of average acceleration if this takes Δt.",
   "Draw initial and final equal tangent vectors tail-to-tail. Their tips form a right triangle: |Δv|=√2 v, |a_avg|=√2 v/Δt.",
   "<circle cx=\"68\" cy=\"84\" r=\"43\"/><circle cx=\"68\" cy=\"41\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"111\" cy=\"84\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M68 41L107 41\" class=\"accent\"/><path d=\"M100.8569220667674 44.35597877022942L107 41L100.8569220667674 37.64402122977058\" class=\"accent\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\">v</text><path d=\"M111 84L111 123\" class=\"accent\"/><path d=\"M107.64402122977057 116.8569220667674L111 123L114.35597877022943 116.8569220667674\" class=\"accent\"/><text x=\"126\" y=\"106\" text-anchor=\"middle\">v</text><path d=\"M210 40L250 40\" class=\"accent\"/><path d=\"M243.8569220667674 43.35597877022942L250 40L243.8569220667674 36.64402122977058\" class=\"accent\"/><path d=\"M210 40L210 80\" class=\"accent\"/><path d=\"M206.64402122977057 73.8569220667674L210 80L213.35597877022943 73.8569220667674\" class=\"accent\"/><path d=\"M250 40L210 80\" class=\"accent\"/><path d=\"M211.97077671799892 73.28315259010647L210 80L216.71684740989355 78.0292232820011\" class=\"accent\"/><text x=\"257\" y=\"75\" text-anchor=\"middle\">Δv</text><path d=\"M210 54H224V40\"/><text x=\"227\" y=\"118\" text-anchor=\"middle\">velocity triangle</text>"
  ],
  [
   "Chord gives average velocity across a circle",
   "solve_new_m_2_5",
   "A particle moves uniformly at 4 m/s on a circle of radius 2 m. Magnitude of average velocity over a semicircle?",
   "Displacement is diameter 4 m. Time is arc length πR divided by v=π/2 s. Magnitude=8/π m/s.",
   "<circle cx=\"157\" cy=\"75\" r=\"53\"/><path d=\"M104 75A53 53 0 0 1 210 75\" class=\"accent\"/><path d=\"M104 75L210 75\" class=\"accent\"/><path d=\"M203.8569220667674 78.35597877022943L210 75L203.8569220667674 71.64402122977057\" class=\"accent\"/><text x=\"157\" y=\"64\" text-anchor=\"middle\">2R</text><text x=\"157\" y=\"15\" text-anchor=\"middle\">path length πR</text><text x=\"157\" y=\"143\" text-anchor=\"middle\">displacement is chord</text>"
  ],
  [
   "Derive minimum launch speed from range ellipse",
   "solve_new_m_2_6",
   "A target is 45 m from a cannon on the same horizontal ground. What is minimum speed to hit it, g=10 m/s²?",
   "At fixed u, R=(u²/g)sin2θ≤u²/g. Minimum u=√(gR)=15√2 m/s, θ=45°.",
   "<path d=\"M20 124H302\"/><path d=\"M32 124Q160 -4 288 124\" class=\"accent\"/><path d=\"M32 124L74 82\"/><path d=\"M32 124H92\"/><text x=\"75\" y=\"116\" text-anchor=\"middle\">45°</text><path d=\"M32 141L288 141\" class=\"dash\"/><text x=\"160\" y=\"135\" text-anchor=\"middle\">45 m</text>"
  ],
  [
   "Relative acceleration cancels for simultaneous projectiles",
   "solve_new_m_2_7",
   "Two bodies are launched toward one another from points 60 m apart at the same height, with speeds 20 m/s each and angles 30° above horizontal. Where do they meet?",
   "Equal vertical velocities give equal y at every time. Horizontal closing speed=40 cos30°; meet halfway after √3 s, provided before landing. With g=10, height=10√3−15 m.",
   "<path d=\"M15 125H305\"/><circle cx=\"35\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"285\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M35 125L105 85\" class=\"accent\"/><path d=\"M101.33134645714439 90.96162571640428L105 85L98.001282968725 85.13401461167035\" class=\"accent\"/><text x=\"70\" y=\"99\" text-anchor=\"middle\">20</text><path d=\"M285 125L215 85\" class=\"accent\"/><path d=\"M221.99871703127502 85.13401461167035L215 85L218.66865354285562 90.96162571640428\" class=\"accent\"/><text x=\"250\" y=\"99\" text-anchor=\"middle\">20</text><path d=\"M35 125Q100 40 160 91Q220 135 270 141\" class=\"dash\"/><path d=\"M285 125Q220 40 160 91Q100 135 50 141\" class=\"dash\"/><circle cx=\"160\" cy=\"91\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 91V125\" class=\"dash\"/><text x=\"160\" y=\"82\" text-anchor=\"middle\">meet</text><path d=\"M35 141L285 141\" class=\"dash\"/><text x=\"160\" y=\"135\" text-anchor=\"middle\">60 m</text>"
  ],
  [
   "Find velocity when projectile direction is horizontal minus 45°",
   "solve_new_m_2_8",
   "A projectile starts at 20 m/s, 60° above horizontal. When is its velocity directed 45° below horizontal (g=10 m/s²)?",
   "vₓ=10 remains fixed. At −45°, vᵧ=−10. Since vᵧ=10√3−10t, t=1+√3 s.",
   "<path d=\"M18 120Q140 -64 292 120\" class=\"accent\"/><circle cx=\"236\" cy=\"56\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M236 56L278 98\" class=\"accent\"/><path d=\"M271.28315259010645 96.0292232820011L278 98L276.0292232820011 91.28315259010647\" class=\"accent\"/><text x=\"285\" y=\"81\" text-anchor=\"middle\">v</text><path d=\"M236 56L278 56\" class=\"accent\"/><path d=\"M271.85692206676737 59.35597877022942L278 56L271.85692206676737 52.64402122977058\" class=\"accent\"/><text x=\"257\" y=\"46\" text-anchor=\"middle\">10</text><path d=\"M278 56L278 98\" class=\"accent\"/><path d=\"M274.6440212297706 91.8569220667674L278 98L281.3559787702294 91.8569220667674\" class=\"accent\"/><text x=\"300\" y=\"81\" text-anchor=\"middle\">−10</text><text x=\"251\" y=\"72\" text-anchor=\"middle\">45°</text>"
  ],
  [
   "Recover speed from curvature at projectile apex",
   "solve_new_m_2_9",
   "At the apex of a projectile, radius of curvature is 10 m (g=10 m/s²). Find horizontal speed.",
   "At apex velocity is horizontal and gravity is entirely normal. Thus g=v²/ρ, so v=√(10×10)=10 m/s.",
   "<path d=\"M28 120Q160 -68 292 120\"/><circle cx=\"160\" cy=\"26\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 26L246 26\" class=\"accent\"/><path d=\"M239.8569220667674 29.35597877022942L246 26L239.8569220667674 22.64402122977058\" class=\"accent\"/><text x=\"203\" y=\"16\" text-anchor=\"middle\">v</text><path d=\"M160 26L160 82\" class=\"accent\"/><path d=\"M156.64402122977057 75.8569220667674L160 82L163.35597877022943 75.8569220667674\" class=\"accent\"/><text x=\"177\" y=\"64\" text-anchor=\"middle\">g</text><path d=\"M95 93A65 65 0 0 1 225 93\" class=\"dash\"/><circle cx=\"160\" cy=\"91\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 26L160 91\" class=\"dash\"/><text x=\"143\" y=\"64\" text-anchor=\"middle\">ρ</text>"
  ]
 ],
 "Newton’s laws and friction": [
  [
   "Resolve gravity along an inclined plane",
   "solve_new_m_3_0",
   "A 5 kg block slides on a smooth incline of 37°. Find acceleration and normal force (g=10, sin37°=0.6, cos37°=0.8).",
   "Draw axes along and normal to slope. a=g sinθ=6 m/s² downhill. N=mg cosθ=40 N.",
   "<path d=\"M30 132L227 28H290V132Z\"/><rect x=\"125\" y=\"61\" width=\"34\" height=\"30\" rx=\"2\" class=\"fill-soft\" transform=\"rotate(-27.8 142 91)\"/><circle cx=\"137\" cy=\"77\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M137 77L137 128\" class=\"accent\"/><path d=\"M133.64402122977057 121.8569220667674L137 128L140.35597877022943 121.8569220667674\" class=\"accent\"/><text x=\"153\" y=\"116\" text-anchor=\"middle\">mg</text><path d=\"M137 77L106 18\" class=\"accent\"/><path d=\"M111.82817541928502 21.877160208456953L106 18L105.88645879917544 24.999079110548422\" class=\"accent\"/><text x=\"106\" y=\"13\" text-anchor=\"middle\">N</text><path d=\"M137 77L80 107\" class=\"accent\"/><path d=\"M83.87308646373383 101.16911659828102L80 107L86.99915674552655 107.1086501336872\" class=\"accent\"/><text x=\"88\" y=\"93\" text-anchor=\"middle\">a</text><text x=\"71\" y=\"125\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Keep a block stationary on an accelerating wedge",
   "solve_new_m_3_1",
   "A smooth wedge slopes downward to the right at angle θ. Find horizontal acceleration needed to prevent a block sliding relative to the wedge.",
   "In wedge frame pseudo force acts left when wedge accelerates right. Along plane m g sinθ = ma cosθ, so a=g tanθ to the right.",
   "<path d=\"M25 132V33L250 132Z\"/><rect x=\"103\" y=\"60\" width=\"36\" height=\"28\" rx=\"2\" class=\"fill-soft\" transform=\"rotate(23.75 121 88)\"/><circle cx=\"127\" cy=\"74\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M127 74L127 122\" class=\"accent\"/><path d=\"M123.64402122977057 115.8569220667674L127 122L130.35597877022943 115.8569220667674\" class=\"accent\"/><text x=\"145\" y=\"103\" text-anchor=\"middle\">mg</text><path d=\"M127 74L64 74\" class=\"accent\"/><path d=\"M70.1430779332326 70.64402122977057L64 74L70.1430779332326 77.35597877022943\" class=\"accent\"/><text x=\"88\" y=\"64\" text-anchor=\"middle\">ma</text><path d=\"M127 74L155 10\" class=\"accent\"/><path d=\"M155.61234323163123 16.973165405085084L155 10L149.4631340993878 14.282886409728587\" class=\"accent\"/><text x=\"156\" y=\"18\" text-anchor=\"middle\">N</text><path d=\"M217 105L281 105\" class=\"accent\"/><path d=\"M274.85692206676737 108.35597877022943L281 105L274.85692206676737 101.64402122977057\" class=\"accent\"/><text x=\"249\" y=\"95\" text-anchor=\"middle\">a wedge</text><text x=\"208\" y=\"123\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Constraint from a movable pulley",
   "solve_new_m_3_2",
   "A light rope is fixed to the ceiling on the left, passes under a pulley carrying mass M, and goes over an ideal fixed pulley on the right to mass m. If M rises x, how far does m move downward?",
   "Two rope segments shorten by x each. Free segment must lengthen by 2x, hence a_m=2a_M in opposite directions.",
   "<path d=\"M25 14H295M96 14V83A13 13 0 0 0 122 83V32A13 13 0 0 1 148 32V112\"/><circle cx=\"109\" cy=\"83\" r=\"13\"/><circle cx=\"109\" cy=\"83\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"135\" cy=\"32\" r=\"13\"/><circle cx=\"135\" cy=\"32\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M135 19V14M109 96V106\"/><rect x=\"92\" y=\"106\" width=\"34\" height=\"25\" rx=\"2\" class=\"fill-soft\"/><text x=\"109\" y=\"123\" text-anchor=\"middle\">M</text><rect x=\"134\" y=\"112\" width=\"28\" height=\"24\" rx=\"2\" class=\"fill-soft\"/><text x=\"148\" y=\"128\" text-anchor=\"middle\">m</text><path d=\"M68 124L68 91\" class=\"accent\"/><path d=\"M71.35597877022943 97.1430779332326L68 91L64.64402122977057 97.1430779332326\" class=\"accent\"/><text x=\"55\" y=\"110\" text-anchor=\"middle\">x</text><path d=\"M179 62L179 110\" class=\"accent\"/><path d=\"M175.64402122977057 103.8569220667674L179 110L182.35597877022943 103.8569220667674\" class=\"accent\"/><text x=\"196\" y=\"91\" text-anchor=\"middle\">2x</text>"
  ],
  [
   "Use the top block alone to test friction limit",
   "solve_new_m_3_3",
   "A 2 kg block rests on a 3 kg block on a smooth floor. A horizontal force F pulls the lower block. μs=0.4 between blocks. Maximum F for motion together (g=10)?",
   "For common acceleration A=F/5, friction on upper block must be 2A≤μs×2g=8 N. A≤4, so F≤20 N.",
   "<rect x=\"67\" y=\"26\" width=\"65\" height=\"41\" rx=\"2\" class=\"fill-soft\"/><text x=\"100\" y=\"51\" text-anchor=\"middle\">2 kg</text><rect x=\"35\" y=\"67\" width=\"132\" height=\"46\" rx=\"2\" class=\"fill-soft\"/><text x=\"100\" y=\"93\" text-anchor=\"middle\">3 kg</text><path d=\"M15 113H305\"/><path d=\"M167 88L268 88\" class=\"accent\"/><path d=\"M261.85692206676737 91.35597877022943L268 88L261.85692206676737 84.64402122977057\" class=\"accent\"/><text x=\"217.5\" y=\"82\" text-anchor=\"middle\">F</text><path d=\"M101 40L155 40\" class=\"accent\"/><path d=\"M148.8569220667674 43.35597877022942L155 40L148.8569220667674 36.64402122977058\" class=\"accent\"/><text x=\"146\" y=\"28\" text-anchor=\"middle\">f</text><path d=\"M102 82L48 82\" class=\"accent\"/><path d=\"M54.14307793323261 78.64402122977057L48 82L54.14307793323261 85.35597877022943\" class=\"accent\"/><text x=\"56\" y=\"71\" text-anchor=\"middle\">f</text>"
  ],
  [
   "Pulling at an angle changes the normal force",
   "solve_new_m_3_4",
   "A 10 kg block lies on rough ground, μs=0.5. Force F acts 30° above horizontal. Minimum F to initiate sliding? Use g=10.",
   "N=mg−F sin30°. At threshold F cos30°=μs N. Thus F=50/(√3/2+1/4)=200/(2√3+1) N.",
   "<rect x=\"94\" y=\"76\" width=\"64\" height=\"38\" rx=\"2\" class=\"fill-soft\"/><path d=\"M15 114H305\"/><path d=\"M126 76L126 20\" class=\"accent\"/><path d=\"M129.35597877022943 26.14307793323261L126 20L122.64402122977057 26.143077933232608\" class=\"accent\"/><text x=\"111\" y=\"40\" text-anchor=\"middle\">N</text><path d=\"M126 95L126 143\" class=\"accent\"/><path d=\"M122.64402122977057 136.8569220667674L126 143L129.35597877022943 136.8569220667674\" class=\"accent\"/><text x=\"144\" y=\"137\" text-anchor=\"middle\">mg</text><path d=\"M158 92L259 34\" class=\"accent\"/><path d=\"M255.34405256824073 39.96942613458051L259 34L252.00158428428432 34.14892101941501\" class=\"accent\"/><text x=\"208.5\" y=\"57\" text-anchor=\"middle\">F</text><path d=\"M94 103L47 103\" class=\"accent\"/><path d=\"M53.14307793323261 99.64402122977057L47 103L53.14307793323261 106.35597877022943\" class=\"accent\"/><text x=\"70.5\" y=\"97\" text-anchor=\"middle\">f</text><path d=\"M158 92H260\" class=\"dash\"/><text x=\"199\" y=\"85\" text-anchor=\"middle\">30°</text>"
  ],
  [
   "Scale reads normal force, not weight",
   "solve_new_m_3_5",
   "A 60 kg person stands on a scale in an elevator accelerating downward at 2 m/s². What force does the scale register (g=10)?",
   "Draw N upward, mg downward. mg−N=ma. N=m(g−a)=480 N.",
   "<rect x=\"95\" y=\"98\" width=\"122\" height=\"15\" rx=\"2\" class=\"fill-soft\"/><circle cx=\"156\" cy=\"29\" r=\"10\"/><path d=\"M156 39V76M156 49L128 61M156 49L184 61M156 76L137 98M156 76L175 98\"/><path d=\"M156 67L156 7\" class=\"accent\"/><path d=\"M159.35597877022943 13.14307793323261L156 7L152.64402122977057 13.143077933232608\" class=\"accent\"/><text x=\"175\" y=\"20\" text-anchor=\"middle\">N</text><path d=\"M156 67L156 124\" class=\"accent\"/><path d=\"M152.64402122977057 117.8569220667674L156 124L159.35597877022943 117.8569220667674\" class=\"accent\"/><text x=\"181\" y=\"119\" text-anchor=\"middle\">mg</text><path d=\"M251 41L251 100\" class=\"accent\"/><path d=\"M247.64402122977057 93.8569220667674L251 100L254.35597877022943 93.8569220667674\" class=\"accent\"/><text x=\"267\" y=\"72\" text-anchor=\"middle\">a</text>"
  ],
  [
   "Find tension gradient in a massive vertical rope",
   "solve_new_m_3_6",
   "A uniform rope of mass 4 kg is held at its top and stationary. Find tension at a point one-quarter of its length from the bottom (g=10).",
   "Cut at the point and isolate lower quarter. T=(M/4)g=10 N. Tension equals weight below cut.",
   "<path d=\"M103 15H216M160 15V132\" class=\"accent\"/><path d=\"M104 103H215\" class=\"dash\"/><path d=\"M160 103L160 73\" class=\"accent\"/><path d=\"M163.35597877022943 79.1430779332326L160 73L156.64402122977057 79.1430779332326\" class=\"accent\"/><text x=\"173\" y=\"86\" text-anchor=\"middle\">T</text><path d=\"M160 118L160 147\" class=\"accent\"/><path d=\"M156.64402122977057 140.8569220667674L160 147L163.35597877022943 140.8569220667674\" class=\"accent\"/><text x=\"190\" y=\"142\" text-anchor=\"middle\">Mg/4</text><text x=\"216\" y=\"113\" text-anchor=\"middle\">cut at L/4</text><text x=\"94\" y=\"68\" text-anchor=\"middle\">whole rope L</text>"
  ],
  [
   "Accelerate a hanging mass with a horizontal force",
   "solve_new_m_3_7",
   "A pendulum hangs inside a car accelerating horizontally at 6 m/s². At steady inclination θ from vertical, find tanθ (g=10).",
   "In ground frame T sinθ=ma and T cosθ=mg. Ratio tanθ=a/g=3/5.",
   "<path d=\"M55 18H250\"/><circle cx=\"150\" cy=\"18\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M150 18L86 115\"/><path d=\"M150 18V130\" class=\"dash\"/><circle cx=\"86\" cy=\"115\" r=\"10\"/><path d=\"M86 115L130 49\" class=\"accent\"/><path d=\"M129.38477658856993 55.972911884860466L130 49L123.80009034144805 52.24978772011254\" class=\"accent\"/><text x=\"115\" y=\"76\" text-anchor=\"middle\">T</text><path d=\"M86 115L86 145\" class=\"accent\"/><path d=\"M82.64402122977057 138.8569220667674L86 145L89.35597877022943 138.8569220667674\" class=\"accent\"/><text x=\"65\" y=\"140\" text-anchor=\"middle\">mg</text><path d=\"M190 49L266 49\" class=\"accent\"/><path d=\"M259.85692206676737 52.35597877022942L266 49L259.85692206676737 45.64402122977058\" class=\"accent\"/><text x=\"228\" y=\"43\" text-anchor=\"middle\">a</text><text x=\"138\" y=\"57\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Resultant force exerted by a right-angle pulley",
   "solve_new_m_3_8",
   "An ideal fixed pulley bends a rope by 90°. Tension is 50 N. What is the magnitude of force the rope exerts on the pulley?",
   "The two rope branches pull at right angles, each with T. Net force =√2T=50√2 N, directed along their bisector.",
   "<circle cx=\"160\" cy=\"45\" r=\"13\"/><circle cx=\"160\" cy=\"45\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M147 45V125M160 32H280\"/><path d=\"M160 45L160 112\" class=\"accent\"/><path d=\"M156.64402122977057 105.8569220667674L160 112L163.35597877022943 105.8569220667674\" class=\"accent\"/><text x=\"178\" y=\"82\" text-anchor=\"middle\">T</text><path d=\"M160 45L249 45\" class=\"accent\"/><path d=\"M242.8569220667674 48.35597877022942L249 45L242.8569220667674 41.64402122977058\" class=\"accent\"/><text x=\"204.5\" y=\"39\" text-anchor=\"middle\">T</text><path d=\"M160 45L224 109\" class=\"accent\"/><path d=\"M217.28315259010645 107.0292232820011L224 109L222.02922328200108 102.28315259010647\" class=\"accent\"/><text x=\"231\" y=\"100\" text-anchor=\"middle\">R</text><path d=\"M160 59H174V45\"/>"
  ],
  [
   "At impending sliding down a tilted surface",
   "solve_new_m_3_9",
   "A block rests on rough incline, μs=0.75. At what minimum incline angle does it begin sliding?",
   "Impending downhill slip means friction uphill. mg sinθ=μs mg cosθ, tanθ=0.75 ⇒ θ≈36.87°.",
   "<path d=\"M30 132L222 24H294V132Z\"/><rect x=\"120\" y=\"61\" width=\"35\" height=\"30\" rx=\"2\" class=\"fill-soft\" transform=\"rotate(-29.4 137 91)\"/><path d=\"M137 76L137 123\" class=\"accent\"/><path d=\"M133.64402122977057 116.8569220667674L137 123L140.35597877022943 116.8569220667674\" class=\"accent\"/><text x=\"151\" y=\"112\" text-anchor=\"middle\">mg</text><path d=\"M137 76L108 22\" class=\"accent\"/><path d=\"M113.8630524106745 25.8242144853138L108 22L107.94985520783956 28.999820390539973\" class=\"accent\"/><text x=\"122.5\" y=\"43\" text-anchor=\"middle\">N</text><path d=\"M137 76L184 49\" class=\"accent\"/><path d=\"M180.34499819086338 54.97000517380077L184 49L177.0016079616649 49.15002958964044\" class=\"accent\"/><text x=\"184\" y=\"36\" text-anchor=\"middle\">f</text><text x=\"72\" y=\"125\" text-anchor=\"middle\">θ</text>"
  ]
 ],
 "Circular dynamics": [
  [
   "Vertical loop minimum launch energy",
   "solve_new_m_4_0",
   "A bead slides inside a frictionless circular loop radius R. Find the minimum speed at the lowest point to complete the loop while remaining in contact.",
   "At top contact limit N=0, mg=mv_top²/R ⇒ v_top²=gR. Energy from bottom to top adds 4gR, so v_bottom,min=√(5gR).",
   "<circle cx=\"160\" cy=\"75\" r=\"55\"/><circle cx=\"160\" cy=\"20\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"160\" cy=\"130\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 20L160 56\" class=\"accent\"/><path d=\"M156.64402122977057 49.85692206676739L160 56L163.35597877022943 49.85692206676739\" class=\"accent\"/><text x=\"177\" y=\"40\" text-anchor=\"middle\">mg</text><path d=\"M160 130L236 130\" class=\"accent\"/><path d=\"M229.8569220667674 133.35597877022943L236 130L229.8569220667674 126.64402122977057\" class=\"accent\"/><text x=\"201\" y=\"120\" text-anchor=\"middle\">v bottom</text><path d=\"M97 20L97 130\" class=\"dash\"/><text x=\"76\" y=\"77\" text-anchor=\"middle\">2R</text><text x=\"240\" y=\"45\" text-anchor=\"middle\">N=0 at top</text>"
  ],
  [
   "Bead leaving the outside of a sphere",
   "solve_new_m_4_1",
   "A bead starts from rest at the top of a smooth fixed sphere. At what angle θ from upward vertical does it lose contact?",
   "Radial inward equation mg cosθ−N=mv²/R. At loss of contact N=0 and v²=2gR(1−cosθ). Therefore cosθ=2/3.",
   "<circle cx=\"130\" cy=\"85\" r=\"54\"/><circle cx=\"130\" cy=\"85\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M130 85V20\" class=\"dash\"/><path d=\"M130 85L170 49\"/><circle cx=\"170\" cy=\"49\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M170 49L170 108\" class=\"accent\"/><path d=\"M166.64402122977057 101.8569220667674L170 108L173.35597877022943 101.8569220667674\" class=\"accent\"/><text x=\"190\" y=\"78\" text-anchor=\"middle\">mg</text><path d=\"M170 49L205 18\" class=\"accent\"/><path d=\"M202.62649667642748 24.585323224640554L205 18L198.17623226217148 19.560831144028928\" class=\"accent\"/><text x=\"222\" y=\"16\" text-anchor=\"middle\">N=0</text><text x=\"145\" y=\"62\" text-anchor=\"middle\">θ</text><path d=\"M130 31L170 31\" class=\"dash\"/><text x=\"150\" y=\"20\" text-anchor=\"middle\"></text><text x=\"231\" y=\"45\" text-anchor=\"middle\">drop R(1−cosθ)</text>"
  ],
  [
   "Banking with friction at high speed",
   "solve_new_m_4_2",
   "A road of bank angle θ and radius R has friction coefficient μ. Derive maximum speed before outward slipping.",
   "At high speed friction acts down the bank. Inward: N sinθ+μN cosθ=mv²/R. Up: N cosθ−μN sinθ=mg. v_max²=Rg(tanθ+μ)/(1−μ tanθ), if denominator >0.",
   "<path d=\"M26 130L265 54\"/><rect x=\"140\" y=\"65\" width=\"44\" height=\"27\" rx=\"2\" class=\"fill-soft\" transform=\"rotate(-17.64 162 92)\"/><path d=\"M158 76L139 17\" class=\"accent\"/><path d=\"M144.07746989525373 21.81864083147854L139 17L137.68862224648186 23.876066345489818\" class=\"accent\"/><text x=\"131\" y=\"24\" text-anchor=\"middle\">N</text><path d=\"M158 76L86 99\" class=\"accent\"/><path d=\"M90.83054900423816 93.93385784667923L86 99L92.87296839253055 100.3275185404641\" class=\"accent\"/><text x=\"92\" y=\"86\" text-anchor=\"middle\">f</text><path d=\"M158 76L158 135\" class=\"accent\"/><path d=\"M154.64402122977057 128.8569220667674L158 135L161.35597877022943 128.8569220667674\" class=\"accent\"/><text x=\"175\" y=\"130\" text-anchor=\"middle\">mg</text><path d=\"M116 21L43 21\" class=\"accent\"/><path d=\"M49.14307793323261 17.64402122977058L43 21L49.14307793323261 24.35597877022942\" class=\"accent\"/><text x=\"74\" y=\"14\" text-anchor=\"middle\">inward</text><path d=\"M26 130H115\" class=\"dash\"/><text x=\"78\" y=\"122\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Banking with friction at low speed",
   "solve_new_m_4_3",
   "A banked circular road radius R is rough. If tanθ>μ, find minimum speed to prevent inward slip.",
   "At low speed friction acts up the bank. Inward: N sinθ−μN cosθ=mv²/R. Up: N cosθ+μN sinθ=mg. Hence v_min²=Rg(tanθ−μ)/(1+μ tanθ).",
   "<path d=\"M26 130L265 54\"/><rect x=\"140\" y=\"65\" width=\"44\" height=\"27\" rx=\"2\" class=\"fill-soft\" transform=\"rotate(-17.64 162 92)\"/><path d=\"M158 76L139 17\" class=\"accent\"/><path d=\"M144.07746989525373 21.81864083147854L139 17L137.68862224648186 23.876066345489818\" class=\"accent\"/><text x=\"131\" y=\"24\" text-anchor=\"middle\">N</text><path d=\"M158 76L230 53\" class=\"accent\"/><path d=\"M225.16945099576182 58.066142153320776L230 53L223.12703160746943 51.6724814595359\" class=\"accent\"/><text x=\"231\" y=\"43\" text-anchor=\"middle\">f</text><path d=\"M158 76L158 135\" class=\"accent\"/><path d=\"M154.64402122977057 128.8569220667674L158 135L161.35597877022943 128.8569220667674\" class=\"accent\"/><text x=\"175\" y=\"130\" text-anchor=\"middle\">mg</text><path d=\"M116 21L43 21\" class=\"accent\"/><path d=\"M49.14307793323261 17.64402122977058L43 21L49.14307793323261 24.35597877022942\" class=\"accent\"/><text x=\"74\" y=\"14\" text-anchor=\"middle\">inward</text><path d=\"M26 130H115\" class=\"dash\"/><text x=\"78\" y=\"122\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Read conical pendulum period from vertical height",
   "solve_new_m_4_4",
   "A conical pendulum bob describes a horizontal circle. Vertical distance from suspension point to plane of motion is h=0.45 m. Find period (g=10).",
   "T cosθ=mg; T sinθ=mω²r. Since r=h tanθ, ω²=g/h. Period=2π√(h/g)≈1.33 s.",
   "<path d=\"M100 15H220M160 15L234 102\"/><path d=\"M160 15V102\" class=\"dash\"/><path d=\"M86 102a74 20 0 1 0 148 0a74 20 0 1 0 -148 0\"/><circle cx=\"234\" cy=\"102\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M234 102L198 60\" class=\"accent\"/><path d=\"M204.54591116410995 62.48013044648474L198 60L199.44981308672104 66.84821451281809\" class=\"accent\"/><text x=\"216\" y=\"71\" text-anchor=\"middle\">T</text><path d=\"M234 102L234 144\" class=\"accent\"/><path d=\"M230.64402122977057 137.8569220667674L234 144L237.35597877022943 137.8569220667674\" class=\"accent\"/><text x=\"253\" y=\"139\" text-anchor=\"middle\">mg</text><path d=\"M142 15L142 102\" class=\"dash\"/><text x=\"131\" y=\"60\" text-anchor=\"middle\">h</text><text x=\"199\" y=\"117\" text-anchor=\"middle\">r</text>"
  ],
  [
   "Find reaction at crest and dip",
   "solve_new_m_4_5",
   "A 60 kg cyclist travels at 8 m/s on a road whose crest and dip have radius 16 m. Find N at each (g=10).",
   "Crest centre down: mg−N=mv²/R, N=360 N. Dip centre up: N−mg=mv²/R, N=840 N.",
   "<path d=\"M15 95Q80 12 145 95M175 30Q240 113 305 30\"/><circle cx=\"80\" cy=\"53\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"240\" cy=\"72\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M80 53L80 15\" class=\"accent\"/><path d=\"M83.35597877022943 21.14307793323261L80 15L76.64402122977057 21.143077933232608\" class=\"accent\"/><text x=\"62\" y=\"19\" text-anchor=\"middle\">N</text><path d=\"M80 53L80 129\" class=\"accent\"/><path d=\"M76.64402122977057 122.8569220667674L80 129L83.35597877022943 122.8569220667674\" class=\"accent\"/><text x=\"61\" y=\"118\" text-anchor=\"middle\">mg</text><path d=\"M240 72L240 10\" class=\"accent\"/><path d=\"M243.35597877022943 16.14307793323261L240 10L236.64402122977057 16.143077933232608\" class=\"accent\"/><text x=\"256\" y=\"20\" text-anchor=\"middle\">N</text><path d=\"M240 72L240 125\" class=\"accent\"/><path d=\"M236.64402122977057 118.8569220667674L240 125L243.35597877022943 118.8569220667674\" class=\"accent\"/><text x=\"258\" y=\"118\" text-anchor=\"middle\">mg</text><text x=\"80\" y=\"143\" text-anchor=\"middle\">crest</text><text x=\"240\" y=\"143\" text-anchor=\"middle\">dip</text>"
  ],
  [
   "Wall of death friction sets rotation speed",
   "solve_new_m_4_6",
   "A rider circles inside a vertical cylindrical wall of radius R, friction μ. Find minimum tangential speed without sliding down.",
   "N=mv²/R toward the cylinder axis. Vertical static friction ≤μN supports mg. Thus v_min=√(gR/μ).",
   "<path d=\"M37 27H283M37 128H283M37 27V128M283 27V128\"/><rect x=\"246\" y=\"63\" width=\"35\" height=\"40\" rx=\"2\" class=\"fill-soft\"/><path d=\"M263 83L181 83\" class=\"accent\"/><path d=\"M187.1430779332326 79.64402122977057L181 83L187.1430779332326 86.35597877022943\" class=\"accent\"/><text x=\"222\" y=\"77\" text-anchor=\"middle\">N</text><path d=\"M263 83L263 36\" class=\"accent\"/><path d=\"M266.3559787702294 42.14307793323261L263 36L259.6440212297706 42.14307793323261\" class=\"accent\"/><text x=\"279\" y=\"44\" text-anchor=\"middle\">f</text><path d=\"M263 83L263 125\" class=\"accent\"/><path d=\"M259.6440212297706 118.8569220667674L263 125L266.3559787702294 118.8569220667674\" class=\"accent\"/><text x=\"284\" y=\"119\" text-anchor=\"middle\">mg</text><path d=\"M160 27V128\" class=\"dash\"/><path d=\"M160 59L263 59\" class=\"dash\"/><text x=\"211.5\" y=\"53\" text-anchor=\"middle\">R</text>"
  ],
  [
   "Rotating turntable two radii",
   "solve_new_m_4_7",
   "Two blocks lie on a horizontal turntable at radii R and 2R with same μ. Compare critical angular speeds before slip.",
   "Friction provides centripetal force mω²r. At limit ω_max=√(μg/r), so ω_R/ω_2R=√2.",
   "<circle cx=\"160\" cy=\"75\" r=\"64\"/><circle cx=\"160\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><rect x=\"181\" y=\"68\" width=\"14\" height=\"14\" rx=\"2\" class=\"fill-soft\"/><rect x=\"213\" y=\"68\" width=\"14\" height=\"14\" rx=\"2\" class=\"fill-soft\"/><path d=\"M188 75L161 75\" class=\"accent\"/><path d=\"M167.1430779332326 71.64402122977057L161 75L167.1430779332326 78.35597877022943\" class=\"accent\"/><path d=\"M220 75L190 75\" class=\"accent\"/><path d=\"M196.1430779332326 71.64402122977057L190 75L196.1430779332326 78.35597877022943\" class=\"accent\"/><text x=\"188\" y=\"59\" text-anchor=\"middle\">R</text><text x=\"220\" y=\"59\" text-anchor=\"middle\">2R</text><path d=\"M96 75A64 64 0 0 1 160 11\" class=\"accent\"/><text x=\"102\" y=\"28\" text-anchor=\"middle\">ω</text>"
  ],
  [
   "Use radial projection at side of vertical circle",
   "solve_new_m_4_8",
   "A mass on a string of radius 2 m moves at 6 m/s when string is horizontal. Find tension for m=1.5 kg.",
   "At horizontal side gravity is tangent, not radial. T=mv²/R=27 N. Tangential acceleration is g downward.",
   "<circle cx=\"137\" cy=\"75\" r=\"55\"/><circle cx=\"137\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M137 75H192\"/><circle cx=\"192\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M192 75L140 75\" class=\"accent\"/><path d=\"M146.1430779332326 71.64402122977057L140 75L146.1430779332326 78.35597877022943\" class=\"accent\"/><text x=\"170\" y=\"64\" text-anchor=\"middle\">T</text><path d=\"M192 75L192 135\" class=\"accent\"/><path d=\"M188.64402122977057 128.8569220667674L192 135L195.35597877022943 128.8569220667674\" class=\"accent\"/><text x=\"212\" y=\"120\" text-anchor=\"middle\">mg</text><path d=\"M192 75L192 21\" class=\"accent\"/><path d=\"M195.35597877022943 27.14307793323261L192 21L188.64402122977057 27.143077933232608\" class=\"accent\"/><text x=\"174\" y=\"29\" text-anchor=\"middle\">v</text><text x=\"137\" y=\"92\" text-anchor=\"middle\">R=2 m</text>"
  ],
  [
   "Find equilibrium on rotating vertical hoop",
   "solve_new_m_4_9",
   "A bead slides without friction on a vertical circular hoop of radius R rotating about its vertical diameter at angular speed ω. For an equilibrium displaced by θ from bottom, find cosθ.",
   "In rotating frame tangential force balance: mω² R sinθ cosθ = mg sinθ. Non-bottom equilibrium obeys cosθ=g/(ω²R), possible for ω²R≥g.",
   "<circle cx=\"140\" cy=\"72\" r=\"57\"/><path d=\"M140 10V142\" class=\"dash\"/><circle cx=\"140\" cy=\"72\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M140 72L192 96\"/><circle cx=\"192\" cy=\"96\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M192 96L266 96\" class=\"accent\"/><path d=\"M259.85692206676737 99.35597877022943L266 96L259.85692206676737 92.64402122977057\" class=\"accent\"/><text x=\"238\" y=\"85\" text-anchor=\"middle\">mω²r</text><path d=\"M192 96L192 142\" class=\"accent\"/><path d=\"M188.64402122977057 135.8569220667674L192 142L195.35597877022943 135.8569220667674\" class=\"accent\"/><text x=\"211\" y=\"136\" text-anchor=\"middle\">mg</text><text x=\"155\" y=\"101\" text-anchor=\"middle\">θ</text><path d=\"M140 118L192 118\" class=\"dash\"/><text x=\"166\" y=\"111\" text-anchor=\"middle\">r</text><path d=\"M104 14Q140 -1 176 14\" class=\"accent\"/><text x=\"192\" y=\"16\" text-anchor=\"middle\">ω</text>"
  ]
 ],
 "Work, energy and power": [
  [
   "Find work under a nonlinear force curve",
   "solve_new_m_5_0",
   "A force F=3x² N acts along x in metres from x=0 to x=2 m. Find work done.",
   "Graph area under parabola, not triangle. W=∫₀²3x² dx=[x³]₀²=8 J.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">F</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">x</text><path d=\"M32 122Q157 122 282 22\" class=\"accent\"/><path d=\"M32 122Q157 122 282 22V122Z\" class=\"fill-soft\"/><path d=\"M282 118v8\"/><text x=\"282\" y=\"140\" text-anchor=\"middle\">2</text><text x=\"18\" y=\"25\" text-anchor=\"middle\">12</text><text x=\"210\" y=\"104\" text-anchor=\"middle\">area = ∫Fdx</text>"
  ],
  [
   "Find turning points on a potential-energy graph",
   "solve_new_m_5_1",
   "A particle has total energy E=5 J and U=x² J with x in metres. Bound region and turning points?",
   "K=E−U≥0. Therefore −√5≤x≤√5. At both intersections U=E, v=0.",
   "<path d=\"M20 125H300M160 125V12\"/><path d=\"M45 24Q160 226 275 24\" class=\"accent\"/><path d=\"M28 71H292\" class=\"dash\"/><circle cx=\"78\" cy=\"71\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"242\" cy=\"71\" r=\"2.5\" fill=\"currentColor\"/><text x=\"278\" y=\"62\" text-anchor=\"middle\">E=5</text><text x=\"160\" y=\"17\" text-anchor=\"middle\">U</text><text x=\"78\" y=\"143\" text-anchor=\"middle\">−√5</text><text x=\"242\" y=\"143\" text-anchor=\"middle\">√5</text><text x=\"160\" y=\"95\" text-anchor=\"middle\">allowed</text>"
  ],
  [
   "Read equilibrium from potential curvature",
   "solve_new_m_5_2",
   "A U(x) graph has local minimum at A, local maximum at B, and nonzero slope at C. Classify the equilibria.",
   "F=−dU/dx. Both extrema have F=0. Near A restoring force points toward A (stable); near B force points away (unstable). C is not equilibrium.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">U</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">x</text><path d=\"M36 38Q65 137 105 113Q130 113 168 36Q192 -4 218 28Q249 67 284 99\" class=\"accent\"/><circle cx=\"105\" cy=\"113\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"204\" cy=\"21\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"267\" cy=\"84\" r=\"2.5\" fill=\"currentColor\"/><text x=\"105\" y=\"103\" text-anchor=\"middle\">A</text><text x=\"204\" y=\"14\" text-anchor=\"middle\">B</text><text x=\"279\" y=\"83\" text-anchor=\"middle\">C</text><path d=\"M55 141L87 141\" class=\"accent\"/><path d=\"M80.8569220667674 144.35597877022943L87 141L80.8569220667674 137.64402122977057\" class=\"accent\"/><path d=\"M143 141L122 141\" class=\"accent\"/><path d=\"M128.1430779332326 137.64402122977057L122 141L128.1430779332326 144.35597877022943\" class=\"accent\"/><path d=\"M199 56L173 56\" class=\"accent\"/><path d=\"M179.1430779332326 52.64402122977058L173 56L179.1430779332326 59.35597877022942\" class=\"accent\"/><path d=\"M210 56L248 56\" class=\"accent\"/><path d=\"M241.8569220667674 59.35597877022942L248 56L241.8569220667674 52.64402122977058\" class=\"accent\"/>"
  ],
  [
   "Energy path independence on a height map",
   "solve_new_m_5_3",
   "A 2 kg object moves from height 7 m to 3 m along a long curved smooth track. What work does gravity do (g=10)?",
   "Gravity depends only on vertical height change: W=mg(7−3)=80 J. Curve length and shape do not enter.",
   "<path d=\"M24 25Q120 126 280 95\" class=\"accent\"/><circle cx=\"24\" cy=\"25\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"280\" cy=\"95\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M24 25H307M24 95H307\" class=\"dash\"/><path d=\"M300 25L300 95\" class=\"dash\"/><text x=\"280\" y=\"62\" text-anchor=\"middle\">4 m</text><text x=\"38\" y=\"15\" text-anchor=\"middle\">7 m</text><text x=\"268\" y=\"111\" text-anchor=\"middle\">3 m</text>"
  ],
  [
   "Falling block compresses a vertical spring",
   "solve_new_m_5_4",
   "A 1 kg block is released 0.3 m above an uncompressed vertical spring of k=200 N/m. Find maximum compression (g=10).",
   "During compression gravity continues doing work. mg(0.3+x)=½kx² ⇒ 100x²−10x−3=0. Positive root x=(1+√13)/20 m.",
   "<rect x=\"75\" y=\"15\" width=\"45\" height=\"25\" rx=\"2\" class=\"fill-soft\"/><text x=\"98\" y=\"32\" text-anchor=\"middle\">m</text><path d=\"M120 40H175M120 75H175M120 111H175\" class=\"dash\"/><path d=\"M160 40L160 75\" class=\"dash\"/><text x=\"185\" y=\"59\" text-anchor=\"middle\">0.3 m</text><path d=\"M160 75L160 111\" class=\"dash\"/><text x=\"176\" y=\"97\" text-anchor=\"middle\">x</text><path d=\"M97 75L89 80L105 85L89 90L105 95L89 100L105 105L89 110L105 115L97 121\"/><path d=\"M61 121H136\"/><rect x=\"211\" y=\"86\" width=\"45\" height=\"25\" rx=\"2\" class=\"fill-soft\"/><path d=\"M234 111l-8 3l16 3l-8 4M204 121H263\"/><text x=\"233\" y=\"82\" text-anchor=\"middle\">stop</text>"
  ],
  [
   "Spring work pays both kinetic and friction costs",
   "solve_new_m_5_5",
   "A block initially moving at 4 m/s (mass 2 kg) compresses a horizontal spring k=100 N/m on rough surface μk=0.25. Find maximum compression, g=10.",
   "K₀=16 J. At max compression, 16=50x²+5x. Solve positive root x=(√129−1)/20 m.",
   "<path d=\"M14 112H305M285 44V112\"/><path d=\"M155 80L164.28571428571428 86L173.57142857142858 74L182.85714285714286 86L192.14285714285714 74L201.42857142857144 86L210.71428571428572 74L220 86L229.28571428571428 74L238.57142857142856 86L247.85714285714286 74L257.1428571428571 86L266.42857142857144 74L275.7142857142857 86L285 80\"/><rect x=\"106\" y=\"58\" width=\"49\" height=\"52\" rx=\"2\" class=\"fill-soft\"/><path d=\"M70 82L105 82\" class=\"accent\"/><path d=\"M98.8569220667674 85.35597877022943L105 82L98.8569220667674 78.64402122977057\" class=\"accent\"/><text x=\"87.5\" y=\"76\" text-anchor=\"middle\">v</text><path d=\"M106 97L55 97\" class=\"accent\"/><path d=\"M61.14307793323261 93.64402122977057L55 97L61.14307793323261 100.35597877022943\" class=\"accent\"/><text x=\"80.5\" y=\"91\" text-anchor=\"middle\">f</text><path d=\"M155 57V132M206 58V132\" class=\"dash\"/><path d=\"M155 137L206 137\" class=\"dash\"/><text x=\"180.5\" y=\"131\" text-anchor=\"middle\">x</text><text x=\"241\" y=\"43\" text-anchor=\"middle\">spring</text>"
  ],
  [
   "Power sets growth of kinetic energy",
   "solve_new_m_5_6",
   "A 2 kg particle starts at rest. A machine delivers constant net power 9 W. Speed after 4 s?",
   "Area under P–t is work=36 J. K=½×2×v²=36, so v=6 m/s. Acceleration is not constant.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">P</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">t</text><rect x=\"32\" y=\"31\" width=\"244\" height=\"91\" rx=\"2\" class=\"fill-soft\"/><path d=\"M32 31H276\" class=\"accent\"/><text x=\"18\" y=\"34\" text-anchor=\"middle\">9</text><path d=\"M276 118v8\"/><text x=\"276\" y=\"140\" text-anchor=\"middle\">4</text><text x=\"152\" y=\"80\" text-anchor=\"middle\">W=36 J</text>"
  ],
  [
   "Read stopping distance from kinetic energy graph",
   "solve_new_m_5_7",
   "A 4 kg block has speed 10 m/s on level rough ground with μk=0.5. Draw K(x) and find stopping distance (g=10).",
   "K₀=200 J. Net resisting force=20 N, so dK/dx=−20 J/m. Intersect x axis at x=10 m.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">K</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">x</text><path d=\"M32 20L281 122\" class=\"accent\"/><path d=\"M32 20V122H281Z\" class=\"fill-soft\"/><text x=\"18\" y=\"23\" text-anchor=\"middle\">200</text><path d=\"M281 118v8\"/><text x=\"281\" y=\"140\" text-anchor=\"middle\">10</text><text x=\"165\" y=\"65\" text-anchor=\"middle\">slope −20</text>"
  ],
  [
   "Compare work by a position-dependent force along two paths",
   "solve_new_m_5_8",
   "Let F=(2xy)i+x²j N. Move from (0,0) to (2,3) metres via either x-then-y or y-then-x. Find work on each path.",
   "On x-axis y=0 so W₁ along x=0; at x=2, ∫4dy=12 J. On y-axis x=0 gives 0; at y=3, ∫6x dx=12 J. Both equal 12 J since F=∇(x²y).",
   "<path d=\"M36 126H291M36 126V15\"/><path d=\"M36 126L244 126\" class=\"accent\"/><path d=\"M237.8569220667674 129.35597877022943L244 126L237.8569220667674 122.64402122977057\" class=\"accent\"/><text x=\"140\" y=\"142\" text-anchor=\"middle\">x first</text><path d=\"M244 126L244 25\" class=\"accent\"/><path d=\"M247.35597877022943 31.14307793323261L244 25L240.64402122977057 31.143077933232608\" class=\"accent\"/><text x=\"259\" y=\"80\" text-anchor=\"middle\">y</text><path d=\"M36 126V25H244\" class=\"dash\"/><circle cx=\"36\" cy=\"126\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"244\" cy=\"25\" r=\"2.5\" fill=\"currentColor\"/><text x=\"258\" y=\"17\" text-anchor=\"middle\">(2,3)</text><text x=\"19\" y=\"142\" text-anchor=\"middle\">O</text><text x=\"138\" y=\"18\" text-anchor=\"middle\">y first then x</text>"
  ],
  [
   "Separate radial force from work",
   "solve_new_m_5_9",
   "A bob on a fixed-length pendulum drops through vertical height h. Neglect resistance. Why is tension work zero and what is speed from rest?",
   "At every point tension is radial, instantaneous displacement is tangential, so T·ds=0. Gravity gives mgh=½mv² ⇒ v=√(2gh).",
   "<path d=\"M60 14H260\"/><circle cx=\"160\" cy=\"14\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 14L71 75M160 14V123\"/><path d=\"M71 75A109 109 0 0 0 160 123\" class=\"accent\"/><circle cx=\"71\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M71 75L129 35\" class=\"accent\"/><path d=\"M125.84823944732543 41.25031242567957L129 35L122.03763995365206 35.7249431598532\" class=\"accent\"/><text x=\"98\" y=\"42\" text-anchor=\"middle\">T</text><path d=\"M71 75L100 118\" class=\"accent\"/><path d=\"M93.78280069272401 114.7834128686437L100 118L99.34749761937978 111.03047773206191\" class=\"accent\"/><text x=\"69\" y=\"112\" text-anchor=\"middle\">ds</text><path d=\"M71 75H254M160 123H254\" class=\"dash\"/><path d=\"M252 75L252 123\" class=\"dash\"/><text x=\"270\" y=\"101\" text-anchor=\"middle\">h</text>"
  ]
 ],
 "Collisions and momentum": [
  [
   "Use centre-of-mass frame for elastic collision",
   "solve_new_m_6_0",
   "A 3 kg mass moves right at 4 m/s toward a 1 kg mass at rest. One-dimensional elastic collision. Final velocities?",
   "V_CM=3 m/s. Initial velocities in CM frame are +1 and −3. Reverse both, then add +3: v₁=2 m/s, v₂=6 m/s to right.",
   "<path d=\"M20 75H300\"/><circle cx=\"67\" cy=\"48\" r=\"22\"/><text x=\"67\" y=\"52\" text-anchor=\"middle\">3</text><circle cx=\"225\" cy=\"48\" r=\"13\"/><text x=\"225\" y=\"52\" text-anchor=\"middle\">1</text><path d=\"M89 48L157 48\" class=\"accent\"/><path d=\"M150.8569220667674 51.35597877022942L157 48L150.8569220667674 44.64402122977058\" class=\"accent\"/><text x=\"123\" y=\"42\" text-anchor=\"middle\">+4</text><text x=\"225\" y=\"28\" text-anchor=\"middle\">0</text><path d=\"M126 92L176 92\" class=\"accent\"/><path d=\"M169.8569220667674 95.35597877022943L176 92L169.8569220667674 88.64402122977057\" class=\"accent\"/><text x=\"151\" y=\"84\" text-anchor=\"middle\">+3 CM</text><path d=\"M92 126L52 126\" class=\"accent\"/><path d=\"M58.14307793323261 122.64402122977057L52 126L58.14307793323261 129.35597877022943\" class=\"accent\"/><text x=\"72\" y=\"116\" text-anchor=\"middle\">−1</text><path d=\"M191 126L274 126\" class=\"accent\"/><path d=\"M267.85692206676737 129.35597877022943L274 126L267.85692206676737 122.64402122977057\" class=\"accent\"/><text x=\"233\" y=\"116\" text-anchor=\"middle\">+3</text><text x=\"156\" y=\"144\" text-anchor=\"middle\">after in CM frame</text>"
  ],
  [
   "Rebound after inelastic two-body impact",
   "solve_new_m_6_1",
   "A 1 kg object approaches a stationary 2 kg object at 6 m/s. Coefficient of restitution is 0.5. Find final velocities.",
   "Momentum gives v₁+2v₂=6. Separation speed =0.5×6=3 ⇒ v₂−v₁=3. Solving v₁=0, v₂=3 m/s.",
   "<path d=\"M15 75H305\"/><circle cx=\"65\" cy=\"43\" r=\"15\"/><text x=\"65\" y=\"47\" text-anchor=\"middle\">1</text><path d=\"M80 43L143 43\" class=\"accent\"/><path d=\"M136.8569220667674 46.35597877022942L143 43L136.8569220667674 39.64402122977058\" class=\"accent\"/><text x=\"111.5\" y=\"37\" text-anchor=\"middle\">6</text><circle cx=\"238\" cy=\"43\" r=\"22\"/><text x=\"238\" y=\"47\" text-anchor=\"middle\">2</text><text x=\"238\" y=\"16\" text-anchor=\"middle\">at rest</text><circle cx=\"65\" cy=\"112\" r=\"15\"/><text x=\"65\" y=\"116\" text-anchor=\"middle\">0</text><circle cx=\"210\" cy=\"112\" r=\"22\"/><text x=\"210\" y=\"116\" text-anchor=\"middle\">2</text><path d=\"M232 112L293 112\" class=\"accent\"/><path d=\"M286.85692206676737 115.35597877022943L293 112L286.85692206676737 108.64402122977057\" class=\"accent\"/><text x=\"262.5\" y=\"106\" text-anchor=\"middle\">3</text>"
  ],
  [
   "Use impulse area from a triangular collision graph",
   "solve_new_m_6_2",
   "During a collision a force rises uniformly from zero to 100 N at 0.02 s and returns uniformly to zero at 0.06 s. Find impulse.",
   "Net impulse equals triangular area regardless of peak location. J=½(0.06)(100)=3 N s.",
   "<path d=\"M32 16V122H296\"/><text x=\"16\" y=\"19\" text-anchor=\"middle\">F</text><text x=\"300\" y=\"140\" text-anchor=\"middle\">t</text><path d=\"M32 122L118 22L290 122Z\" class=\"fill-soft\"/><path d=\"M32 122L118 22L290 122\" class=\"accent\"/><text x=\"15\" y=\"24\" text-anchor=\"middle\">100</text><path d=\"M118 118v8\"/><text x=\"118\" y=\"140\" text-anchor=\"middle\">0.02</text><path d=\"M290 118v8\"/><text x=\"290\" y=\"140\" text-anchor=\"middle\">0.06</text><text x=\"151\" y=\"101\" text-anchor=\"middle\">area = J</text>"
  ],
  [
   "Reflect velocity from a moving massive wall",
   "solve_new_m_6_3",
   "A ball travels east at 8 m/s toward a massive wall moving west at 2 m/s. Elastic impact with wall. Final velocity?",
   "Wall-frame approach speed=8−(−2)=10 east. Reverse to −10 relative to wall and add wall velocity −2. Result −12 m/s, west.",
   "<path d=\"M237 12V138M247 12V138\"/><circle cx=\"62\" cy=\"43\" r=\"13\"/><path d=\"M75 43L153 43\" class=\"accent\"/><path d=\"M146.8569220667674 46.35597877022942L153 43L146.8569220667674 39.64402122977058\" class=\"accent\"/><text x=\"114\" y=\"37\" text-anchor=\"middle\">+8</text><path d=\"M237 43L183 43\" class=\"accent\"/><path d=\"M189.1430779332326 39.64402122977058L183 43L189.1430779332326 46.35597877022942\" class=\"accent\"/><text x=\"210\" y=\"37\" text-anchor=\"middle\">−2</text><circle cx=\"158\" cy=\"103\" r=\"13\"/><path d=\"M145 103L42 103\" class=\"accent\"/><path d=\"M48.14307793323261 99.64402122977057L42 103L48.14307793323261 106.35597877022943\" class=\"accent\"/><text x=\"93.5\" y=\"97\" text-anchor=\"middle\">−12</text><text x=\"252\" y=\"145\" text-anchor=\"middle\">wall</text>"
  ],
  [
   "Fixed wall changes only normal momentum",
   "solve_new_m_6_4",
   "A smooth fixed vertical wall is hit by a 2 kg particle at 10 m/s making 60° with wall normal. Elastic impact. Magnitude of impulse?",
   "Normal speed magnitude 10 cos60°=5 m/s reverses. Tangential component is unchanged. J=2mv_n=20 N s.",
   "<path d=\"M238 11V141\"/><path d=\"M205 18L238 75\" class=\"accent\"/><path d=\"M232.01774290141293 71.36508596987431L238 75L237.82644738395925 68.00215179576854\" class=\"accent\"/><text x=\"202\" y=\"26\" text-anchor=\"middle\">in</text><path d=\"M238 75L205 132\" class=\"accent\"/><path d=\"M205.17355261604075 125.00215179576854L205 132L210.98225709858707 128.36508596987431\" class=\"accent\"/><text x=\"201\" y=\"140\" text-anchor=\"middle\">out</text><path d=\"M115 75H238\" class=\"dash\"/><text x=\"213\" y=\"70\" text-anchor=\"middle\">60°</text><path d=\"M238 75L126 75\" class=\"accent\"/><path d=\"M132.1430779332326 71.64402122977057L126 75L132.1430779332326 78.35597877022943\" class=\"accent\"/><text x=\"178\" y=\"65\" text-anchor=\"middle\">J</text>"
  ],
  [
   "Equal mass elastic collision perpendicular outcome",
   "solve_new_m_6_5",
   "An identical smooth ball hits a stationary ball in an oblique elastic collision. If both final speeds are nonzero, show the angle between final velocities.",
   "Momentum triangle gives v₀=v₁+v₂. Energy gives v₀²=v₁²+v₂². Dot product v₁·v₂=0, so angle is 90°.",
   "<path d=\"M65 95L215 95\" class=\"accent\"/><path d=\"M208.8569220667674 98.35597877022943L215 95L208.8569220667674 91.64402122977057\" class=\"accent\"/><text x=\"140\" y=\"85\" text-anchor=\"middle\">v₀</text><path d=\"M65 95L140 20\" class=\"accent\"/><path d=\"M138.02922328200108 26.716847409893532L140 20L133.28315259010645 21.970776717998906\" class=\"accent\"/><text x=\"90\" y=\"42\" text-anchor=\"middle\">v₁</text><path d=\"M140 20L215 95\" class=\"accent\"/><path d=\"M208.28315259010645 93.0292232820011L215 95L213.02922328200108 88.28315259010647\" class=\"accent\"/><text x=\"198\" y=\"44\" text-anchor=\"middle\">v₂</text><path d=\"M130 30L140 40L150 30\"/><text x=\"160\" y=\"123\" text-anchor=\"middle\">momentum triangle</text><text x=\"160\" y=\"142\" text-anchor=\"middle\">right angle from energy</text>"
  ],
  [
   "Find recoil by closing momentum polygon",
   "solve_new_m_6_6",
   "A stationary body explodes into two pieces of masses 2 kg and 3 kg. First flies east at 9 m/s. Find second velocity and recoil kinetic energy ratio.",
   "Initial total momentum zero. Second has 18 kg m/s west, v₂=6 m/s west. Since both have same |p|, K₁/K₂=m₂/m₁=3/2.",
   "<circle cx=\"160\" cy=\"75\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M150 65L170 85M170 65L150 85\"/><path d=\"M160 75L280 75\" class=\"accent\"/><path d=\"M273.85692206676737 78.35597877022943L280 75L273.85692206676737 71.64402122977057\" class=\"accent\"/><text x=\"238\" y=\"64\" text-anchor=\"middle\">p₁=18</text><path d=\"M160 75L40 75\" class=\"accent\"/><path d=\"M46.14307793323261 71.64402122977057L40 75L46.14307793323261 78.35597877022943\" class=\"accent\"/><text x=\"82\" y=\"64\" text-anchor=\"middle\">p₂=18</text><text x=\"247\" y=\"100\" text-anchor=\"middle\">2 kg</text><text x=\"72\" y=\"100\" text-anchor=\"middle\">3 kg</text>"
  ],
  [
   "Perfectly inelastic collision loses relative KE",
   "solve_new_m_6_7",
   "A 2 kg mass moving at 5 m/s hits and sticks to a stationary 3 kg block. Find kinetic energy lost.",
   "System momentum gives common speed 2 m/s. Initial KE=25 J, final=10 J, loss=15 J. Equivalent to ½ reduced mass × closing speed².",
   "<rect x=\"44\" y=\"25\" width=\"42\" height=\"35\" rx=\"2\" class=\"fill-soft\"/><text x=\"65\" y=\"47\" text-anchor=\"middle\">2</text><path d=\"M86 42L146 42\" class=\"accent\"/><path d=\"M139.8569220667674 45.35597877022942L146 42L139.8569220667674 38.64402122977058\" class=\"accent\"/><text x=\"116\" y=\"36\" text-anchor=\"middle\">5</text><rect x=\"215\" y=\"20\" width=\"52\" height=\"45\" rx=\"2\" class=\"fill-soft\"/><text x=\"241\" y=\"47\" text-anchor=\"middle\">3</text><path d=\"M20 75H300\"/><rect x=\"124\" y=\"88\" width=\"42\" height=\"35\" rx=\"2\" class=\"fill-soft\"/><rect x=\"166\" y=\"78\" width=\"52\" height=\"45\" rx=\"2\" class=\"fill-soft\"/><text x=\"145\" y=\"109\" text-anchor=\"middle\">2</text><text x=\"192\" y=\"105\" text-anchor=\"middle\">3</text><path d=\"M218 106L292 106\" class=\"accent\"/><path d=\"M285.85692206676737 109.35597877022943L292 106L285.85692206676737 102.64402122977057\" class=\"accent\"/><text x=\"255\" y=\"100\" text-anchor=\"middle\">2</text><text x=\"65\" y=\"108\" text-anchor=\"middle\">after</text>"
  ],
  [
   "Impulse vector from a right-angle velocity change",
   "solve_new_m_6_8",
   "A 0.5 kg ball moving east at 12 m/s leaves a collision moving north at 5 m/s. Find impulse magnitude.",
   "Δp=m(v_f−v_i). Draw from tip of initial velocity to tip of final velocity. Magnitude=0.5√(12²+5²)=6.5 N s.",
   "<path d=\"M58 113L250 113\" class=\"accent\"/><path d=\"M243.8569220667674 116.35597877022943L250 113L243.8569220667674 109.64402122977057\" class=\"accent\"/><text x=\"155\" y=\"133\" text-anchor=\"middle\">12</text><path d=\"M58 113L58 33\" class=\"accent\"/><path d=\"M61.35597877022942 39.14307793323261L58 33L54.64402122977058 39.14307793323261\" class=\"accent\"/><text x=\"41\" y=\"71\" text-anchor=\"middle\">5</text><path d=\"M250 113L58 33\" class=\"accent\"/><path d=\"M64.96129454230295 32.26489572487769L58 33L62.379772411357244 38.46054883914739\" class=\"accent\"/><text x=\"165\" y=\"58\" text-anchor=\"middle\">Δv</text><path d=\"M58 97H74V113\"/><text x=\"201\" y=\"20\" text-anchor=\"middle\">Δp = mΔv</text>"
  ],
  [
   "Track centre of mass during a midair explosion",
   "solve_new_m_6_9",
   "A projectile explodes in midair into multiple fragments. Neglect drag. How does the centre of mass move before the fragments hit the ground?",
   "Internal impulses cancel and only gravity acts externally. The centre of mass follows exactly the original projectile parabola until additional external forces act.",
   "<path d=\"M18 132Q160 -76 302 132\" class=\"accent\"/><circle cx=\"160\" cy=\"28\" r=\"2.5\" fill=\"currentColor\"/><path d=\"M160 28Q206 -12 260 34M160 28Q196 59 224 121M160 28Q115 59 92 118\" class=\"dash\"/><circle cx=\"260\" cy=\"34\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"224\" cy=\"121\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"92\" cy=\"118\" r=\"2.5\" fill=\"currentColor\"/><text x=\"160\" y=\"14\" text-anchor=\"middle\">explosion</text><text x=\"229\" y=\"86\" text-anchor=\"middle\">COM path</text>"
  ]
 ],
 "Centre of mass and rotation": [
  [
   "Pulley inertia creates two tensions",
   "solve_new_t_0",
   "Masses 3m and m hang from a uniform disk pulley of mass 2m. Find acceleration when the string does not slip.",
   "The pulley has I/R²=m. Draw each tension separately and subtract the two mass equations. a=(3m−m)g/(4m+I/R²)=2g/5.",
   "<circle cx=\"160\" cy=\"44\" r=\"28\"/><circle cx=\"160\" cy=\"44\" r=\"3\" fill=\"currentColor\"/><path d=\"M132 44L132 95\"/><path d=\"M188 44L188 111\"/><rect x=\"114\" y=\"95\" width=\"36\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><rect x=\"170\" y=\"111\" width=\"36\" height=\"19\" rx=\"2\" class=\"fill-soft\"/><text x=\"132\" y=\"112\" text-anchor=\"middle\">m</text><text x=\"188\" y=\"125\" text-anchor=\"middle\">3m</text><path d=\"M132 92L132 65\" class=\"accent\"/><path d=\"M135.8 72.0L132 65L128.2 72.0\" class=\"accent\"/><text x=\"115\" y=\"78\" text-anchor=\"middle\">T₁</text><path d=\"M188 108L188 80\" class=\"accent\"/><path d=\"M191.8 87.0L188 80L184.2 87.0\" class=\"accent\"/><text x=\"206\" y=\"87\" text-anchor=\"middle\">T₂</text><path d=\"M237 92L237 127\" class=\"accent\"/><path d=\"M233.2 120.0L237 127L240.8 120.0\" class=\"accent\"/><text x=\"250\" y=\"112\" text-anchor=\"middle\">a</text><text x=\"160\" y=\"14\" text-anchor=\"middle\">I = mR²</text>"
  ],
  [
   "Rolling races by angular inertia",
   "solve_new_t_1",
   "A ring and a uniform solid sphere roll without slipping down the same incline of vertical height h. Find their speeds at the bottom.",
   "At the same height mgh feeds translation and rotation. v²=2gh/(1+I/mR²). Ring: v=√(gh). Sphere: v=√(10gh/7).",
   "<path d=\"M35 29L275 127H35Z\"/><circle cx=\"91\" cy=\"32\" r=\"20\"/><circle cx=\"91\" cy=\"32\" r=\"14\"/><circle cx=\"166\" cy=\"62\" r=\"20\" class=\"fill-soft\"/><path d=\"M106 53L142 68\" class=\"accent\"/><path d=\"M134.0 68.8L142 68L137.0 61.8\" class=\"accent\"/><path d=\"M180 82L219 98\" class=\"accent\"/><path d=\"M211.0 98.9L219 98L214.0 91.8\" class=\"accent\"/><text x=\"85\" y=\"10\" text-anchor=\"middle\">ring</text><text x=\"177\" y=\"38\" text-anchor=\"middle\">sphere</text><path d=\"M24 127L24 29\"/><path d=\"M27.8 36.0L24 29L20.2 36.0\"/><path d=\"M24 29L24 127\"/><path d=\"M20.2 120.0L24 127L27.8 120.0\"/><text x=\"14\" y=\"82\" text-anchor=\"middle\">h</text><text x=\"260\" y=\"143\" text-anchor=\"middle\">same end</text>"
  ],
  [
   "The yo-yo acceleration partition",
   "solve_new_t_2",
   "A solid cylindrical yo-yo unwinds from a fixed vertical string tangent to its rim. Find its downward acceleration.",
   "Translation: mg−T=ma. Torque: TR=Iα and a=αR. With I=mR²/2, T=ma/2, hence a=2g/3 and T=mg/3.",
   "<path d=\"M100 12L191 12\"/><path d=\"M100 12L94 19\"/><path d=\"M112 12L106 19\"/><path d=\"M124 12L118 19\"/><path d=\"M136 12L130 19\"/><path d=\"M148 12L142 19\"/><path d=\"M160 12L154 19\"/><path d=\"M172 12L166 19\"/><path d=\"M190 12L190 69\"/><circle cx=\"155\" cy=\"69\" r=\"35\" class=\"fill-soft\"/><circle cx=\"155\" cy=\"69\" r=\"3\" fill=\"currentColor\"/><path d=\"M155 75L155 126\" class=\"accent\"/><path d=\"M151.2 119.0L155 126L158.8 119.0\" class=\"accent\"/><text x=\"171\" y=\"119\" text-anchor=\"middle\">mg</text><path d=\"M190 69L190 30\" class=\"accent\"/><path d=\"M193.8 37.0L190 30L186.2 37.0\" class=\"accent\"/><text x=\"207\" y=\"42\" text-anchor=\"middle\">T</text><path d=\"M229 72L229 116\" class=\"accent\"/><path d=\"M225.2 109.0L229 116L232.8 109.0\" class=\"accent\"/><text x=\"241\" y=\"100\" text-anchor=\"middle\">a</text><path d=\"M155 69L190 69\"/><text x=\"172\" y=\"60\" text-anchor=\"middle\">R</text>"
  ],
  [
   "Oppositely spinning disk settles into rolling",
   "solve_new_t_3",
   "A solid disk is projected on a rough floor with v₀=6 m/s and initial counterclockwise angular speed ω₀=6/R. What is its speed when pure rolling starts?",
   "Take clockwise positive. Initially contact slip speed is rightward 12 m/s, so friction acts left. About a fixed point on the floor along the path, external torque vanishes (N=mg, friction’s line of action lies on floor). Thus mRv + Iω = mRv₀ + I(−6/R), and final v=Rω gives v=2 m/s.",
   "<path d=\"M32 110L291 110\"/><path d=\"M32 110L26 117\"/><path d=\"M44 110L38 117\"/><path d=\"M56 110L50 117\"/><path d=\"M68 110L62 117\"/><path d=\"M80 110L74 117\"/><path d=\"M92 110L86 117\"/><path d=\"M104 110L98 117\"/><path d=\"M116 110L110 117\"/><path d=\"M128 110L122 117\"/><path d=\"M140 110L134 117\"/><path d=\"M152 110L146 117\"/><path d=\"M164 110L158 117\"/><path d=\"M176 110L170 117\"/><path d=\"M188 110L182 117\"/><path d=\"M200 110L194 117\"/><path d=\"M212 110L206 117\"/><path d=\"M224 110L218 117\"/><path d=\"M236 110L230 117\"/><path d=\"M248 110L242 117\"/><path d=\"M260 110L254 117\"/><path d=\"M272 110L266 117\"/><circle cx=\"139\" cy=\"70\" r=\"40\"/><circle cx=\"139\" cy=\"70\" r=\"3\" fill=\"currentColor\"/><path d=\"M139 70L210 70\" class=\"accent\"/><path d=\"M203.0 73.8L210 70L203.0 66.2\" class=\"accent\"/><text x=\"178\" y=\"59\" text-anchor=\"middle\">v₀</text><path d=\"M148.6 43.7A28 28 0 1 0 161.9 86.1\"/><path d=\"M164 85L169 76\" class=\"accent\"/><path d=\"M168.9 84.0L169 76L162.2 80.3\" class=\"accent\"/><path d=\"M139 110L82 110\" class=\"accent\"/><path d=\"M89.0 106.2L82 110L89.0 113.8\" class=\"accent\"/><text x=\"91\" y=\"97\" text-anchor=\"middle\">f</text><text x=\"80\" y=\"41\" text-anchor=\"middle\">ω₀ CCW</text><text x=\"235\" y=\"137\" text-anchor=\"middle\">v = Rω</text>"
  ],
  [
   "Rolling after top impulse",
   "solve_new_t_4",
   "A horizontal impulse J is applied at the top of a stationary solid cylinder on a smooth horizontal floor. It subsequently rolls on a rough floor. Find final CM speed.",
   "Immediately v₀=J/m, clockwise ω₀=JR/I=2J/(mR). Contact initially moves left relative to ground so friction acts right. Conserved mRv+Iω about the floor gives v=(mRv₀+Iω₀)/(3mR/2)=4J/(3m).",
   "<path d=\"M24 114L290 114\"/><path d=\"M24 114L18 121\"/><path d=\"M36 114L30 121\"/><path d=\"M48 114L42 121\"/><path d=\"M60 114L54 121\"/><path d=\"M72 114L66 121\"/><path d=\"M84 114L78 121\"/><path d=\"M96 114L90 121\"/><path d=\"M108 114L102 121\"/><path d=\"M120 114L114 121\"/><path d=\"M132 114L126 121\"/><path d=\"M144 114L138 121\"/><path d=\"M156 114L150 121\"/><path d=\"M168 114L162 121\"/><path d=\"M180 114L174 121\"/><path d=\"M192 114L186 121\"/><path d=\"M204 114L198 121\"/><path d=\"M216 114L210 121\"/><path d=\"M228 114L222 121\"/><path d=\"M240 114L234 121\"/><path d=\"M252 114L246 121\"/><path d=\"M264 114L258 121\"/><path d=\"M276 114L270 121\"/><circle cx=\"155\" cy=\"73\" r=\"40\"/><circle cx=\"155\" cy=\"73\" r=\"3\" fill=\"currentColor\"/><path d=\"M155 33L240 33\" class=\"accent\"/><path d=\"M233.0 36.8L240 33L233.0 29.2\" class=\"accent\"/><text x=\"206\" y=\"20\" text-anchor=\"middle\">J</text><path d=\"M155 114L222 114\" class=\"accent\"/><path d=\"M215.0 117.8L222 114L215.0 110.2\" class=\"accent\"/><text x=\"221\" y=\"102\" text-anchor=\"middle\">f</text><path d=\"M155 73L201 73\" class=\"accent\"/><path d=\"M194.0 76.8L201 73L194.0 69.2\" class=\"accent\"/><text x=\"187\" y=\"62\" text-anchor=\"middle\">v₀</text><path d=\"M128.4 68.3A27 27 0 0 1 164.2 47.6\"/>"
  ],
  [
   "Hinge impulse using momentum after torque",
   "solve_new_t_5",
   "A uniform rod length L, mass M pivots about its end on a frictionless horizontal table. An impulse J strikes perpendicular at its free end. Find hinge impulse magnitude and direction.",
   "Angular impulse JL=Iω=(ML²/3)ω. CM momentum Mω L/2=3J/2 along J. Therefore hinge impulse J/2 also acts along J.",
   "<rect x=\"46\" y=\"67\" width=\"214\" height=\"9\" rx=\"2\" class=\"fill-soft\"/><circle cx=\"46\" cy=\"72\" r=\"5\" fill=\"currentColor\"/><circle cx=\"153\" cy=\"72\" r=\"3\" fill=\"currentColor\"/><path d=\"M260 72L260 19\" class=\"accent\"/><path d=\"M263.8 26.0L260 19L256.2 26.0\" class=\"accent\"/><text x=\"275\" y=\"30\" text-anchor=\"middle\">J</text><path d=\"M46 72L46 39\" class=\"accent\"/><path d=\"M49.8 46.0L46 39L42.2 46.0\" class=\"accent\"/><text x=\"30\" y=\"48\" text-anchor=\"middle\">Jₕ</text><path d=\"M153 72L153 29\" class=\"accent\"/><path d=\"M156.8 36.0L153 29L149.2 36.0\" class=\"accent\"/><text x=\"153\" y=\"18\" text-anchor=\"middle\">vCM</text><path d=\"M260 100L46 100\"/><path d=\"M53.0 96.2L46 100L53.0 103.8\"/><path d=\"M46 100L260 100\"/><path d=\"M253.0 103.8L260 100L253.0 96.2\"/><text x=\"153\" y=\"94\" text-anchor=\"middle\">L</text>"
  ],
  [
   "Bullet lodges at a rotating radius",
   "solve_new_t_6",
   "A bullet of mass m moving at speed u tangentially embeds in the rim of a disk of mass 2m, radius R, freely mounted about its fixed axis. Find angular speed.",
   "Conserve angular momentum about the axis. muR=(mR²+mR²)ω. Thus ω=u/(2R). Mechanical energy is not conserved.",
   "<circle cx=\"151\" cy=\"75\" r=\"46\" class=\"fill-soft\"/><circle cx=\"151\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><path d=\"M151 75L197 75\"/><text x=\"173\" y=\"68\" text-anchor=\"middle\">R</text><circle cx=\"197\" cy=\"128\" r=\"5\" fill=\"currentColor\"/><path d=\"M197 124L197 77\" class=\"accent\"/><path d=\"M200.8 84.0L197 77L193.2 84.0\" class=\"accent\"/><text x=\"217\" y=\"107\" text-anchor=\"middle\">u</text><text x=\"197\" y=\"141\" text-anchor=\"middle\">m</text><path d=\"M178.7 91A32 32 0 0 1 124.8 93.4\"/><text x=\"106\" y=\"17\" text-anchor=\"middle\">disk 2m</text>"
  ],
  [
   "Applied force at centre and rolling friction",
   "solve_new_t_7",
   "A cylinder with I= mR²/2 rolls on a rough horizontal floor under a horizontal force F at its centre. Find acceleration and friction.",
   "Force equation F−f=ma. Torque fR=I a/R. Thus f=ma/2 and a=2F/(3m). Friction points opposite F here.",
   "<path d=\"M25 117L295 117\"/><path d=\"M25 117L19 124\"/><path d=\"M37 117L31 124\"/><path d=\"M49 117L43 124\"/><path d=\"M61 117L55 124\"/><path d=\"M73 117L67 124\"/><path d=\"M85 117L79 124\"/><path d=\"M97 117L91 124\"/><path d=\"M109 117L103 124\"/><path d=\"M121 117L115 124\"/><path d=\"M133 117L127 124\"/><path d=\"M145 117L139 124\"/><path d=\"M157 117L151 124\"/><path d=\"M169 117L163 124\"/><path d=\"M181 117L175 124\"/><path d=\"M193 117L187 124\"/><path d=\"M205 117L199 124\"/><path d=\"M217 117L211 124\"/><path d=\"M229 117L223 124\"/><path d=\"M241 117L235 124\"/><path d=\"M253 117L247 124\"/><path d=\"M265 117L259 124\"/><path d=\"M277 117L271 124\"/><circle cx=\"153\" cy=\"77\" r=\"40\" class=\"fill-soft\"/><circle cx=\"153\" cy=\"77\" r=\"3\" fill=\"currentColor\"/><path d=\"M153 77L252 77\" class=\"accent\"/><path d=\"M245.0 80.8L252 77L245.0 73.2\" class=\"accent\"/><text x=\"228\" y=\"65\" text-anchor=\"middle\">F</text><path d=\"M153 117L83 117\" class=\"accent\"/><path d=\"M90.0 113.2L83 117L90.0 120.8\" class=\"accent\"/><text x=\"89\" y=\"104\" text-anchor=\"middle\">f</text><path d=\"M127.6 65.2A28 28 0 0 1 167 52.8\"/><text x=\"44\" y=\"35\" text-anchor=\"middle\">No slip</text>"
  ],
  [
   "Person walks inward on spinning platform",
   "solve_new_t_8",
   "A platform with moment of inertia I=2mr² rotates freely. A person of mass m stands at radius 2r, then walks to radius r. What is final angular speed relative to initial?",
   "Total initial inertia is 2mr²+4mr²=6mr². Final 3mr². No external torque, so ωf=2ωi.",
   "<circle cx=\"160\" cy=\"75\" r=\"60\"/><circle cx=\"160\" cy=\"75\" r=\"30\" class=\"dash\"/><circle cx=\"160\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"220\" cy=\"75\" r=\"6\" fill=\"currentColor\"/><circle cx=\"190\" cy=\"75\" r=\"6\" fill=\"currentColor\"/><path d=\"M216 75L195 75\" class=\"accent\"/><path d=\"M202.0 71.2L195 75L202.0 78.8\" class=\"accent\"/><text x=\"248\" y=\"67\" text-anchor=\"middle\">2r</text><text x=\"178\" y=\"59\" text-anchor=\"middle\">r</text><path d=\"M111.7 66.5A49 49 0 0 1 184.5 32.6\"/><text x=\"160\" y=\"12\" text-anchor=\"middle\">top view</text>"
  ],
  [
   "Two masses and the balance point",
   "solve_new_t_9",
   "A light horizontal rod carries point masses m and 4m at its ends, distance L apart. Find its moment of inertia about the perpendicular axis through its centre of mass.",
   "CM is at 4L/5 from m. Use the distance squares: I=m(4L/5)²+4m(L/5)²=(4/5)mL².",
   "<path d=\"M38 74L282 74\"/><circle cx=\"38\" cy=\"74\" r=\"10\" class=\"fill-soft\"/><circle cx=\"282\" cy=\"74\" r=\"18\" class=\"fill-soft\"/><circle cx=\"233\" cy=\"74\" r=\"4\" fill=\"currentColor\"/><path d=\"M233 25L233 125\" class=\"dash\"/><text x=\"38\" y=\"50\" text-anchor=\"middle\">m</text><text x=\"282\" y=\"43\" text-anchor=\"middle\">4m</text><text x=\"233\" y=\"20\" text-anchor=\"middle\">COM</text><path d=\"M233 107L38 107\"/><path d=\"M45.0 103.2L38 107L45.0 110.8\"/><path d=\"M38 107L233 107\"/><path d=\"M226.0 110.8L233 107L226.0 103.2\"/><text x=\"135.5\" y=\"101\" text-anchor=\"middle\">4L/5</text><path d=\"M282 107L233 107\"/><path d=\"M240.0 103.2L233 107L240.0 110.8\"/><path d=\"M233 107L282 107\"/><path d=\"M275.0 110.8L282 107L275.0 103.2\"/><text x=\"257.5\" y=\"101\" text-anchor=\"middle\">L/5</text>"
  ]
 ],
 "Gravitation": [
  [
   "One tangent changes circular into escape",
   "solve_new_t_10",
   "At radius r in a circular orbit, a satellite receives an instantaneous tangential velocity increase. Minimum Δv for escape?",
   "At radius r, circular v=√(GM/r), escape v=√2 v. Aligned velocity increment is Δv=(√2−1)√(GM/r).",
   "<circle cx=\"117\" cy=\"80\" r=\"48\"/><circle cx=\"117\" cy=\"80\" r=\"17\" class=\"fill-soft\"/><circle cx=\"165\" cy=\"80\" r=\"4\" fill=\"currentColor\"/><path d=\"M165 80L165 33\" class=\"accent\"/><path d=\"M168.8 40.0L165 33L161.2 40.0\" class=\"accent\"/><path d=\"M165 80L165 8\" class=\"accent\"/><path d=\"M168.8 15.0L165 8L161.2 15.0\" class=\"accent\"/><text x=\"184\" y=\"34\" text-anchor=\"middle\">v</text><text x=\"210\" y=\"12\" text-anchor=\"middle\">√2v</text><path d=\"M165 80Q165 30 262 4\" class=\"dash\"/><path d=\"M117 80L165 80\"/><text x=\"142\" y=\"72\" text-anchor=\"middle\">r</text>"
  ],
  [
   "A tunnel through Earth",
   "solve_new_t_11",
   "Assume a uniform Earth of radius R and surface gravity g. A particle is released from rest at Earth’s surface into a diameter tunnel. Find the time to reach the centre.",
   "Inside, g(r)=gr/R toward centre. Motion is SHM, ω=√(g/R), centre reached at T/4=(π/2)√(R/g).",
   "<circle cx=\"160\" cy=\"75\" r=\"62\" class=\"fill-soft\"/><rect x=\"151\" y=\"13\" width=\"18\" height=\"124\" rx=\"2\" class=\"\"/><circle cx=\"160\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"160\" cy=\"16\" r=\"4\" fill=\"currentColor\"/><path d=\"M160 22L160 58\" class=\"accent\"/><path d=\"M156.2 51.0L160 58L163.8 51.0\" class=\"accent\"/><text x=\"190\" y=\"40\" text-anchor=\"middle\">release</text><text x=\"192\" y=\"79\" text-anchor=\"middle\">centre</text><path d=\"M151 75L99 75\"/><path d=\"M106.0 71.2L99 75L106.0 78.8\"/><path d=\"M99 75L151 75\"/><path d=\"M144.0 78.8L151 75L144.0 71.2\"/><text x=\"122\" y=\"67\" text-anchor=\"middle\">R</text><text x=\"160\" y=\"145\" text-anchor=\"middle\">diameter tunnel</text>"
  ],
  [
   "Earth tunnel off centre",
   "solve_new_t_12",
   "Under the uniform Earth model, a smooth straight tunnel is dug along a chord, closest distance d from centre. Is oscillation period changed?",
   "Gravity vector is −GM r⃗/R³. Projection on chord is −GM x/R³ independent of d, so period remains 2π√(R/g).",
   "<circle cx=\"156\" cy=\"76\" r=\"61\"/><circle cx=\"156\" cy=\"76\" r=\"3\" fill=\"currentColor\"/><path d=\"M109 37L203 37\"/><circle cx=\"188\" cy=\"37\" r=\"4\" fill=\"currentColor\"/><path d=\"M156 76L156 37\" class=\"dash\"/><path d=\"M188 37L166 64\" class=\"accent\"/><path d=\"M167.5 56.1L166 64L173.4 61.0\" class=\"accent\"/><text x=\"191\" y=\"57\" text-anchor=\"middle\">g</text><path d=\"M188 37L156 37\" class=\"accent\"/><path d=\"M163.0 33.2L156 37L163.0 40.8\" class=\"accent\"/><text x=\"172\" y=\"28\" text-anchor=\"middle\">gₓ</text><text x=\"145\" y=\"56\" text-anchor=\"middle\">d</text><text x=\"175\" y=\"97\" text-anchor=\"middle\">O</text>"
  ],
  [
   "Field of a hollow spherical cavity",
   "solve_new_t_13",
   "A uniform sphere of density ρ contains an off-centre spherical cavity whose centre is displaced by vector a⃗ from the original centre. Find gravitational field inside cavity.",
   "Superpose full sphere and a negative-density sphere. g=−(4πGρ/3)r⃗+(4πGρ/3)(r⃗−a⃗)=−(4πGρ/3)a⃗, uniform throughout cavity.",
   "<circle cx=\"141\" cy=\"76\" r=\"64\" class=\"fill-soft\"/><circle cx=\"166\" cy=\"55\" r=\"32\"/><circle cx=\"141\" cy=\"76\" r=\"3\" fill=\"currentColor\"/><circle cx=\"166\" cy=\"55\" r=\"3\" fill=\"currentColor\"/><circle cx=\"185\" cy=\"42\" r=\"3\" fill=\"currentColor\"/><path d=\"M141 76L166 55\" class=\"accent\"/><path d=\"M163.1 62.5L166 55L158.2 56.6\" class=\"accent\"/><text x=\"142\" y=\"52\" text-anchor=\"middle\">a</text><path d=\"M141 76L185 42\"/><text x=\"120\" y=\"101\" text-anchor=\"middle\">O</text><text x=\"187\" y=\"32\" text-anchor=\"middle\">P</text><path d=\"M185 42L158 65\" class=\"accent\"/><path d=\"M160.9 57.5L158 65L165.8 63.4\" class=\"accent\"/><text x=\"213\" y=\"84\" text-anchor=\"middle\">g ∥ −a</text>"
  ],
  [
   "Opposite slopes in a field–radius graph",
   "solve_new_t_14",
   "A uniform spherical planet has mass M and radius R. At what radius above the surface does its gravity equal gravity at r=R/4 inside?",
   "Interior field magnitude is g₀/4 at R/4. Exterior g=g₀(R/r)². Thus r=2R, altitude R.",
   "<path d=\"M32 128L303 128\"/><path d=\"M296.0 131.8L303 128L296.0 124.2\"/><path d=\"M32 128L32 15\"/><path d=\"M35.8 22.0L32 15L28.2 22.0\"/><text x=\"303\" y=\"142\" text-anchor=\"middle\">r</text><text x=\"34\" y=\"11\" text-anchor=\"middle\">g</text><path d=\"M32 128L140 24\" class=\"accent\"/><path d=\"M140.0 24.0L142.2 28.2L144.5 32.1L146.7 35.8L148.9 39.3L151.2 42.6L153.4 45.7L155.7 48.7L157.9 51.5L160.1 54.1L162.4 56.6L164.6 59.0L166.8 61.3L169.1 63.4L171.3 65.5L173.6 67.5L175.8 69.3L178.0 71.1L180.3 72.8L182.5 74.4L184.7 76.0L187.0 77.5L189.2 78.9L191.5 80.3L193.7 81.6L195.9 82.9L198.2 84.1L200.4 85.2L202.6 86.3L204.9 87.4L207.1 88.4L209.4 89.4L211.6 90.4L213.8 91.3L216.1 92.2L218.3 93.0L220.5 93.9L222.8 94.7L225.0 95.4L227.2 96.2L229.5 96.9L231.7 97.6L234.0 98.3L236.2 98.9L238.4 99.5L240.7 100.1L242.9 100.7L245.1 101.3L247.4 101.9L249.6 102.4L251.9 102.9L254.1 103.4L256.3 103.9L258.6 104.4L260.8 104.8L263.0 105.3L265.3 105.7L267.5 106.1L269.8 106.5L272.0 106.9L274.2 107.3L276.5 107.7L278.7 108.1L280.9 108.4L283.2 108.8L285.4 109.1L287.7 109.4L289.9 109.8L292.1 110.1L294.4 110.4L296.6 110.7\" class=\"accent\"/><path d=\"M32 102L248 102\" class=\"dash\"/><path d=\"M59 102L59 128\" class=\"dash\"/><path d=\"M248 102L248 128\" class=\"dash\"/><text x=\"59\" y=\"142\" text-anchor=\"middle\">R/4</text><path d=\"M140 24L140 128\" class=\"dash\"/><text x=\"140\" y=\"142\" text-anchor=\"middle\">R</text><text x=\"248\" y=\"142\" text-anchor=\"middle\">2R</text><text x=\"57\" y=\"96\" text-anchor=\"middle\">g₀/4</text>"
  ],
  [
   "Two equal stars orbit their midpoint",
   "solve_new_t_15",
   "Two stars each mass M remain separated by d in a circular binary orbit. Find their common angular speed.",
   "Each moves in radius d/2 and attraction is GM²/d². Set Mω²d/2=GM²/d², so ω=√(2GM/d³).",
   "<circle cx=\"160\" cy=\"75\" r=\"70\" class=\"dash\"/><circle cx=\"160\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"90\" cy=\"75\" r=\"13\" class=\"fill-soft\"/><circle cx=\"230\" cy=\"75\" r=\"13\" class=\"fill-soft\"/><path d=\"M104 75L143 75\" class=\"accent\"/><path d=\"M136.0 78.8L143 75L136.0 71.2\" class=\"accent\"/><path d=\"M216 75L177 75\" class=\"accent\"/><path d=\"M184.0 71.2L177 75L184.0 78.8\" class=\"accent\"/><path d=\"M90 62L90 25\" class=\"accent\"/><path d=\"M93.8 32.0L90 25L86.2 32.0\" class=\"accent\"/><path d=\"M230 88L230 125\" class=\"accent\"/><path d=\"M226.2 118.0L230 125L233.8 118.0\" class=\"accent\"/><text x=\"76\" y=\"108\" text-anchor=\"middle\">M</text><text x=\"244\" y=\"52\" text-anchor=\"middle\">M</text><path d=\"M230 102L90 102\"/><path d=\"M97.0 98.2L90 102L97.0 105.8\"/><path d=\"M90 102L230 102\"/><path d=\"M223.0 105.8L230 102L223.0 98.2\"/><text x=\"160\" y=\"116\" text-anchor=\"middle\">d</text>"
  ],
  [
   "Apsides give the speed ratio",
   "solve_new_t_16",
   "An elliptical Earth satellite has closest and farthest distances R and 4R. Find ratio of speeds at those apsides.",
   "At both apsides velocity is perpendicular to radius vector. Conserved angular momentum gives Rvₚ=4Rvₐ, hence vₚ/vₐ=4.",
   "<ellipse cx=\"160\" cy=\"75\" rx=\"110\" ry=\"58\"/><circle cx=\"94\" cy=\"75\" r=\"10\" fill=\"currentColor\"/><circle cx=\"50\" cy=\"75\" r=\"4\" fill=\"currentColor\"/><circle cx=\"270\" cy=\"75\" r=\"4\" fill=\"currentColor\"/><path d=\"M50 75L50 20\" class=\"accent\"/><path d=\"M53.8 27.0L50 20L46.2 27.0\" class=\"accent\"/><path d=\"M270 75L270 100\" class=\"accent\"/><path d=\"M266.2 93.0L270 100L273.8 93.0\" class=\"accent\"/><text x=\"31\" y=\"32\" text-anchor=\"middle\">vₚ</text><text x=\"286\" y=\"108\" text-anchor=\"middle\">vₐ</text><path d=\"M94 89L50 89\"/><path d=\"M57.0 85.2L50 89L57.0 92.8\"/><path d=\"M50 89L94 89\"/><path d=\"M87.0 92.8L94 89L87.0 85.2\"/><text x=\"73\" y=\"104\" text-anchor=\"middle\">R</text><path d=\"M270 89L94 89\"/><path d=\"M101.0 85.2L94 89L101.0 92.8\"/><path d=\"M94 89L270 89\"/><path d=\"M263.0 92.8L270 89L263.0 85.2\"/><text x=\"183\" y=\"104\" text-anchor=\"middle\">4R</text>"
  ],
  [
   "Equatorial apparent weight",
   "solve_new_t_17",
   "A planet of radius R rotates at angular speed Ω. Compare apparent weights of a mass m at pole and equator, neglect oblateness.",
   "At pole no centrifugal reduction, Nₚ=mg. Equatorial normal force Nₑ=m(g−Ω²R). Weight difference mΩ²R.",
   "<circle cx=\"154\" cy=\"78\" r=\"58\" class=\"fill-soft\"/><path d=\"M154 10L154 142\" class=\"dash\"/><circle cx=\"154\" cy=\"20\" r=\"3\" fill=\"currentColor\"/><circle cx=\"212\" cy=\"78\" r=\"3\" fill=\"currentColor\"/><path d=\"M212 78L274 78\" class=\"accent\"/><path d=\"M267.0 81.8L274 78L267.0 74.2\" class=\"accent\"/><text x=\"259\" y=\"66\" text-anchor=\"middle\">Ω²R</text><path d=\"M154 20L154 3\" class=\"accent\"/><path d=\"M157.8 10.0L154 3L150.2 10.0\" class=\"accent\"/><text x=\"192\" y=\"16\" text-anchor=\"middle\">pole</text><text x=\"236\" y=\"101\" text-anchor=\"middle\">equator</text><text x=\"121\" y=\"79\" text-anchor=\"middle\">R</text><circle cx=\"154\" cy=\"78\" r=\"3\" fill=\"currentColor\"/>"
  ],
  [
   "Near-surface satellite period for equal-density planets",
   "solve_new_t_18",
   "Two uniform spherical planets have radii R and 2R but the same density ρ. Compare the periods of satellites orbiting just above their surfaces.",
   "Orbital period T=2π√(r³/GM). For r≈R and M=4πρR³/3, T=√(3π/Gρ), independent of radius. Periods are equal.",
   "<circle cx=\"75\" cy=\"73\" r=\"26\" class=\"fill-soft\"/><circle cx=\"75\" cy=\"73\" r=\"31\" class=\"dash\"/><circle cx=\"106\" cy=\"73\" r=\"3\" fill=\"currentColor\"/><circle cx=\"222\" cy=\"73\" r=\"52\" class=\"fill-soft\"/><circle cx=\"222\" cy=\"73\" r=\"58\" class=\"dash\"/><circle cx=\"280\" cy=\"73\" r=\"3\" fill=\"currentColor\"/><path d=\"M75 73L101 73\"/><path d=\"M222 73L274 73\"/><text x=\"86\" y=\"65\" text-anchor=\"middle\">R</text><text x=\"248\" y=\"65\" text-anchor=\"middle\">2R</text><text x=\"75\" y=\"119\" text-anchor=\"middle\">density ρ</text><text x=\"222\" y=\"145\" text-anchor=\"middle\">density ρ</text><text x=\"75\" y=\"17\" text-anchor=\"middle\">T₁</text><text x=\"222\" y=\"10\" text-anchor=\"middle\">T₂</text>"
  ],
  [
   "Small altitude expansion",
   "solve_new_t_19",
   "At what small height above Earth does g drop by 0.2%, to first order? R=6400 km.",
   "From g(h)/g₀=(1+h/R)⁻²≈1−2h/R. 2h/R=0.002, so h=6.4 km.",
   "<path d=\"M15 125A95 95 0 0 1 205 125\"/><path d=\"M6 125A104 104 0 0 1 214 125\" class=\"dash\"/><circle cx=\"110\" cy=\"125\" r=\"3\" fill=\"currentColor\"/><path d=\"M110 125L110 30\"/><path d=\"M110 30L110 21\"/><text x=\"128\" y=\"82\" text-anchor=\"middle\">R</text><path d=\"M121 26L141 26\" class=\"accent\"/><path d=\"M134.0 29.8L141 26L134.0 22.2\" class=\"accent\"/><text x=\"153\" y=\"27\" text-anchor=\"middle\">h</text><text x=\"208\" y=\"72\" text-anchor=\"middle\">g(h)</text><path d=\"M188 56L153 88\" class=\"accent\"/><path d=\"M155.6 80.4L153 88L160.8 86.1\" class=\"accent\"/>"
  ]
 ],
 "Elasticity and fluid mechanics": [
  [
   "Stress sharing in parallel wires",
   "solve_new_t_20",
   "Two equal-length wires of areas A and 2A and identical Young modulus Y suspend a load 3F from a rigid horizontal crossbar constrained to stay horizontal. Find tension in each.",
   "Same extension means identical strain and stress. T₁/T₂=A/(2A). So T₁=F and T₂=2F.",
   "<path d=\"M55 16L265 16\"/><path d=\"M55 16L49 23\"/><path d=\"M67 16L61 23\"/><path d=\"M79 16L73 23\"/><path d=\"M91 16L85 23\"/><path d=\"M103 16L97 23\"/><path d=\"M115 16L109 23\"/><path d=\"M127 16L121 23\"/><path d=\"M139 16L133 23\"/><path d=\"M151 16L145 23\"/><path d=\"M163 16L157 23\"/><path d=\"M175 16L169 23\"/><path d=\"M187 16L181 23\"/><path d=\"M199 16L193 23\"/><path d=\"M211 16L205 23\"/><path d=\"M223 16L217 23\"/><path d=\"M235 16L229 23\"/><path d=\"M247 16L241 23\"/><path d=\"M99 18L99 93\"/><path d=\"M220 18L220 93\"/><path d=\"M224 18L224 93\"/><rect x=\"74\" y=\"93\" width=\"171\" height=\"12\" rx=\"2\" class=\"fill-soft\"/><path d=\"M160 106L160 138\" class=\"accent\"/><path d=\"M156.2 131.0L160 138L163.8 131.0\" class=\"accent\"/><text x=\"180\" y=\"131\" text-anchor=\"middle\">3F</text><text x=\"83\" y=\"56\" text-anchor=\"middle\">A</text><text x=\"240\" y=\"56\" text-anchor=\"middle\">2A</text><path d=\"M99 93L99 64\" class=\"accent\"/><path d=\"M102.8 71.0L99 64L95.2 71.0\" class=\"accent\"/><path d=\"M222 93L222 57\" class=\"accent\"/><path d=\"M225.8 64.0L222 57L218.2 64.0\" class=\"accent\"/>"
  ],
  [
   "Series wire extensions add",
   "solve_new_t_21",
   "A wire is formed by joining two equal lengths L of same material and cross sections A and A/2. Under force F, find extension.",
   "Tension is common. ΔL=FL/(AY)+FL/[(A/2)Y]=3FL/(AY). Thin half stretches twice as much.",
   "<path d=\"M115 13L205 13\"/><path d=\"M115 13L109 20\"/><path d=\"M127 13L121 20\"/><path d=\"M139 13L133 20\"/><path d=\"M151 13L145 20\"/><path d=\"M163 13L157 20\"/><path d=\"M175 13L169 20\"/><path d=\"M187 13L181 20\"/><rect x=\"145\" y=\"13\" width=\"30\" height=\"55\" rx=\"2\" class=\"fill-soft\"/><rect x=\"153\" y=\"68\" width=\"14\" height=\"53\" rx=\"2\" class=\"fill-soft\"/><path d=\"M160 121L160 143\" class=\"accent\"/><path d=\"M156.2 136.0L160 143L163.8 136.0\" class=\"accent\"/><text x=\"178\" y=\"138\" text-anchor=\"middle\">F</text><path d=\"M124 68L124 13\"/><path d=\"M127.8 20.0L124 13L120.2 20.0\"/><path d=\"M124 13L124 68\"/><path d=\"M120.2 61.0L124 68L127.8 61.0\"/><text x=\"112\" y=\"42\" text-anchor=\"middle\">L</text><path d=\"M124 121L124 68\"/><path d=\"M127.8 75.0L124 68L120.2 75.0\"/><path d=\"M124 68L124 121\"/><path d=\"M120.2 114.0L124 121L127.8 114.0\"/><text x=\"112\" y=\"96\" text-anchor=\"middle\">L</text><text x=\"205\" y=\"39\" text-anchor=\"middle\">A</text><text x=\"205\" y=\"92\" text-anchor=\"middle\">A/2</text>"
  ],
  [
   "Tether tension balances excess buoyancy",
   "solve_new_t_22",
   "A rigid hollow ball of fixed volume V and mean density ρ/4 stays submerged by a tether to the floor of a liquid of density ρ. Find tether tension.",
   "Archimedes gives ρVg upward. Both weight ρVg/4 and tension act downward, so T=3ρVg/4.",
   "<path d=\"M33 32L287 32\"/><path d=\"M33 137L287 137\"/><path d=\"M33 137L27 144\"/><path d=\"M45 137L39 144\"/><path d=\"M57 137L51 144\"/><path d=\"M69 137L63 144\"/><path d=\"M81 137L75 144\"/><path d=\"M93 137L87 144\"/><path d=\"M105 137L99 144\"/><path d=\"M117 137L111 144\"/><path d=\"M129 137L123 144\"/><path d=\"M141 137L135 144\"/><path d=\"M153 137L147 144\"/><path d=\"M165 137L159 144\"/><path d=\"M177 137L171 144\"/><path d=\"M189 137L183 144\"/><path d=\"M201 137L195 144\"/><path d=\"M213 137L207 144\"/><path d=\"M225 137L219 144\"/><path d=\"M237 137L231 144\"/><path d=\"M249 137L243 144\"/><path d=\"M261 137L255 144\"/><path d=\"M273 137L267 144\"/><circle cx=\"160\" cy=\"76\" r=\"26\" class=\"fill-soft\"/><path d=\"M160 102L160 137\"/><path d=\"M160 73L160 39\" class=\"accent\"/><path d=\"M163.8 46.0L160 39L156.2 46.0\" class=\"accent\"/><text x=\"180\" y=\"41\" text-anchor=\"middle\">ρVg</text><path d=\"M153 80L153 111\" class=\"accent\"/><path d=\"M149.2 104.0L153 111L156.8 104.0\" class=\"accent\"/><text x=\"132\" y=\"109\" text-anchor=\"middle\">mg</text><path d=\"M167 102L167 129\" class=\"accent\"/><path d=\"M163.2 122.0L167 129L170.8 122.0\" class=\"accent\"/><text x=\"184\" y=\"125\" text-anchor=\"middle\">T</text>"
  ],
  [
   "Jet hits farthest halfway down",
   "solve_new_t_23",
   "Water surface stands height H above ground. A small hole is at depth x below the surface. Find x for maximum horizontal range.",
   "Torricelli v=√(2gx), fall time √(2(H−x)/g). Range=2√(x(H−x)), maximum at x=H/2; range H.",
   "<path d=\"M37 16V130H140V16\"/><path d=\"M37 20L140 20\"/><path d=\"M140 77L292 77\" class=\"dash\"/><circle cx=\"140\" cy=\"77\" r=\"3\" fill=\"currentColor\"/><path d=\"M140 77Q220 77 269 130\" class=\"accent\"/><path d=\"M30 130L298 130\"/><path d=\"M30 130L24 137\"/><path d=\"M42 130L36 137\"/><path d=\"M54 130L48 137\"/><path d=\"M66 130L60 137\"/><path d=\"M78 130L72 137\"/><path d=\"M90 130L84 137\"/><path d=\"M102 130L96 137\"/><path d=\"M114 130L108 137\"/><path d=\"M126 130L120 137\"/><path d=\"M138 130L132 137\"/><path d=\"M150 130L144 137\"/><path d=\"M162 130L156 137\"/><path d=\"M174 130L168 137\"/><path d=\"M186 130L180 137\"/><path d=\"M198 130L192 137\"/><path d=\"M210 130L204 137\"/><path d=\"M222 130L216 137\"/><path d=\"M234 130L228 137\"/><path d=\"M246 130L240 137\"/><path d=\"M258 130L252 137\"/><path d=\"M270 130L264 137\"/><path d=\"M282 130L276 137\"/><path d=\"M23 130L23 20\"/><path d=\"M26.8 27.0L23 20L19.2 27.0\"/><path d=\"M23 20L23 130\"/><path d=\"M19.2 123.0L23 130L26.8 123.0\"/><text x=\"13\" y=\"77\" text-anchor=\"middle\">H</text><path d=\"M155 77L155 20\"/><path d=\"M158.8 27.0L155 20L151.2 27.0\"/><path d=\"M155 20L155 77\"/><path d=\"M151.2 70.0L155 77L158.8 70.0\"/><text x=\"168\" y=\"49\" text-anchor=\"middle\">x</text><path d=\"M269 142L140 142\"/><path d=\"M147.0 138.2L140 142L147.0 145.8\"/><path d=\"M140 142L269 142\"/><path d=\"M262.0 145.8L269 142L262.0 138.2\"/><text x=\"205\" y=\"139\" text-anchor=\"middle\">range</text>"
  ],
  [
   "Torricelli speed in an accelerating tank",
   "solve_new_t_24",
   "Water tank accelerates vertically upward with a. A small opening is at depth h. Neglect tank speed relative to exiting fluid. Find exit speed relative to tank.",
   "Effective gravity in the tank frame is g+a downward. Therefore pressure head ρ(g+a)h and relative exit speed √[2(g+a)h].",
   "<path d=\"M54 23V127H187V23\"/><path d=\"M54 36L187 36\"/><circle cx=\"187\" cy=\"97\" r=\"3\" fill=\"currentColor\"/><path d=\"M187 97L269 97\" class=\"accent\"/><path d=\"M262.0 100.8L269 97L262.0 93.2\" class=\"accent\"/><text x=\"239\" y=\"86\" text-anchor=\"middle\">v</text><path d=\"M222 66L222 20\" class=\"accent\"/><path d=\"M225.8 27.0L222 20L218.2 27.0\" class=\"accent\"/><text x=\"239\" y=\"31\" text-anchor=\"middle\">a</text><path d=\"M171 97L171 36\"/><path d=\"M174.8 43.0L171 36L167.2 43.0\"/><path d=\"M171 36L171 97\"/><path d=\"M167.2 90.0L171 97L174.8 90.0\"/><text x=\"157\" y=\"69\" text-anchor=\"middle\">h</text><path d=\"M113 45L113 105\" class=\"accent\"/><path d=\"M109.2 98.0L113 105L116.8 98.0\" class=\"accent\"/><text x=\"91\" y=\"78\" text-anchor=\"middle\">g+a</text>"
  ],
  [
   "Connected vessels on an accelerating cart",
   "solve_new_t_25",
   "A U-tube containing water is accelerated horizontally at a=3g/4. Horizontal distance between vertical limbs is 40 cm. Find their steady free-surface height difference.",
   "Free surface is normal to effective gravity (g down, pseudo a left). The surface rises toward the left, Δh=(a/g)L=30 cm.",
   "<path d=\"M64 19V112Q64 132 85 132H235Q256 132 256 112V19\"/><path d=\"M88 19V100Q88 108 98 108H222Q232 108 232 100V19\"/><path d=\"M64 38L88 38\" class=\"accent\"/><path d=\"M232 93L256 93\" class=\"accent\"/><path d=\"M78 38L244 93\" class=\"dash\"/><path d=\"M123 18L213 18\" class=\"accent\"/><path d=\"M206.0 21.8L213 18L206.0 14.2\" class=\"accent\"/><text x=\"170\" y=\"12\" text-anchor=\"middle\">a</text><path d=\"M244 145L78 145\"/><path d=\"M85.0 141.2L78 145L85.0 148.8\"/><path d=\"M78 145L244 145\"/><path d=\"M237.0 148.8L244 145L237.0 141.2\"/><text x=\"160\" y=\"142\" text-anchor=\"middle\">40 cm</text><path d=\"M273 93L273 38\"/><path d=\"M276.8 45.0L273 38L269.2 45.0\"/><path d=\"M273 38L273 93\"/><path d=\"M269.2 86.0L273 93L276.8 86.0\"/><text x=\"290\" y=\"66\" text-anchor=\"middle\">Δh</text>"
  ],
  [
   "Narrow pipe pressure drop",
   "solve_new_t_26",
   "Water flows steadily in a horizontal pipe between sections A and A/2. Wide-section velocity u=2 m/s. Find pressure drop.",
   "Continuity: narrow speed 4 m/s. Bernoulli: Pwide−Pnarrow=ρ(4²−2²)/2=6000 Pa for ρ=1000 kg/m³.",
   "<path d=\"M25 45H112L167 65H295M25 105H112L167 85H295\"/><path d=\"M40 75L93 75\" class=\"accent\"/><path d=\"M86.0 78.8L93 75L86.0 71.2\" class=\"accent\"/><path d=\"M195 75L282 75\" class=\"accent\"/><path d=\"M275.0 78.8L282 75L275.0 71.2\" class=\"accent\"/><text x=\"67\" y=\"34\" text-anchor=\"middle\">A</text><text x=\"222\" y=\"53\" text-anchor=\"middle\">A/2</text><text x=\"66\" y=\"91\" text-anchor=\"middle\">2 m/s</text><text x=\"228\" y=\"102\" text-anchor=\"middle\">4 m/s</text>"
  ],
  [
   "Stokes velocities by size",
   "solve_new_t_27",
   "Two small spheres of the same material fall at terminal speeds in the same viscous liquid. Their radii are r and 2r. Find speed ratio.",
   "Effective weight ∝r³ and Stokes drag 6πηrv. At terminal motion v∝r², so v₂/v₁=4.",
   "<circle cx=\"106\" cy=\"74\" r=\"15\" class=\"fill-soft\"/><circle cx=\"208\" cy=\"74\" r=\"30\" class=\"fill-soft\"/><path d=\"M106 93L106 116\" class=\"accent\"/><path d=\"M102.2 109.0L106 116L109.8 109.0\" class=\"accent\"/><path d=\"M208 105L208 143\" class=\"accent\"/><path d=\"M204.2 136.0L208 143L211.8 136.0\" class=\"accent\"/><path d=\"M106 57L106 35\" class=\"accent\"/><path d=\"M109.8 42.0L106 35L102.2 42.0\" class=\"accent\"/><path d=\"M208 42L208 9\" class=\"accent\"/><path d=\"M211.8 16.0L208 9L204.2 16.0\" class=\"accent\"/><text x=\"85\" y=\"69\" text-anchor=\"middle\">r</text><text x=\"255\" y=\"68\" text-anchor=\"middle\">2r</text><text x=\"72\" y=\"125\" text-anchor=\"middle\">v₁</text><text x=\"250\" y=\"133\" text-anchor=\"middle\">4v₁</text>"
  ],
  [
   "Soap bubble versus liquid drop",
   "solve_new_t_28",
   "A soap bubble and water drop have the same radius R and same surface tension S. Compare excess pressures.",
   "A liquid drop has one surface, ΔP=2S/R. Soap bubble has two, ΔP=4S/R. Ratio 2:1.",
   "<circle cx=\"84\" cy=\"77\" r=\"40\" class=\"fill-soft\"/><circle cx=\"236\" cy=\"77\" r=\"40\"/><circle cx=\"236\" cy=\"77\" r=\"35\"/><path d=\"M84 77L124 77\"/><path d=\"M236 77L271 77\"/><text x=\"104\" y=\"68\" text-anchor=\"middle\">R</text><text x=\"255\" y=\"68\" text-anchor=\"middle\">R</text><text x=\"84\" y=\"21\" text-anchor=\"middle\">drop</text><text x=\"236\" y=\"21\" text-anchor=\"middle\">bubble</text><text x=\"84\" y=\"136\" text-anchor=\"middle\">1 interface</text><text x=\"236\" y=\"136\" text-anchor=\"middle\">2 interfaces</text>"
  ],
  [
   "Energy cost of splitting drops",
   "solve_new_t_29",
   "A spherical liquid drop of radius R breaks into eight equal spherical drops without volume loss. Find increase in surface energy at surface tension S.",
   "Each radius is R/2 by volume conservation. Initial area 4πR², final 8×4π(R/2)²=8πR². Required extra surface energy=4πSR².",
   "<circle cx=\"72\" cy=\"76\" r=\"39\" class=\"fill-soft\"/><path d=\"M119 76L162 76\" class=\"accent\"/><path d=\"M155.0 79.8L162 76L155.0 72.2\" class=\"accent\"/><circle cx=\"190\" cy=\"60\" r=\"13\" class=\"fill-soft\"/><circle cx=\"220\" cy=\"60\" r=\"13\" class=\"fill-soft\"/><circle cx=\"250\" cy=\"60\" r=\"13\" class=\"fill-soft\"/><circle cx=\"280\" cy=\"60\" r=\"13\" class=\"fill-soft\"/><circle cx=\"190\" cy=\"93\" r=\"13\" class=\"fill-soft\"/><circle cx=\"220\" cy=\"93\" r=\"13\" class=\"fill-soft\"/><circle cx=\"250\" cy=\"93\" r=\"13\" class=\"fill-soft\"/><circle cx=\"280\" cy=\"93\" r=\"13\" class=\"fill-soft\"/><text x=\"73\" y=\"19\" text-anchor=\"middle\">R</text><text x=\"239\" y=\"28\" text-anchor=\"middle\">each R/2</text><text x=\"72\" y=\"133\" text-anchor=\"middle\">one drop</text><text x=\"236\" y=\"133\" text-anchor=\"middle\">8 drops</text>"
  ]
 ],
 "Thermal expansion and heat": [
  [
   "Bimetal strip bends toward smaller expansion",
   "solve_new_t_30",
   "A bimetal strip consists of brass above steel, bonded at room temperature. Brass has larger expansion coefficient. Which side is concave on heating?",
   "Both bonded lengths bend together. Brass seeks the longer arc and becomes convex (outer); steel is concave (inner).",
   "<rect x=\"26\" y=\"46\" width=\"100\" height=\"12\" rx=\"2\" class=\"fill-soft\"/><rect x=\"26\" y=\"58\" width=\"100\" height=\"12\" rx=\"2\" class=\"\"/><text x=\"76\" y=\"38\" text-anchor=\"middle\">brass</text><text x=\"76\" y=\"85\" text-anchor=\"middle\">steel</text><path d=\"M137 58L166 58\" class=\"accent\"/><path d=\"M159.0 61.8L166 58L159.0 54.2\" class=\"accent\"/><path d=\"M179.1 68.9A75 75 0 0 1 288.9 68.9\"/><path d=\"M186.5 75.7A65 65 0 0 1 281.5 75.7\"/><path d=\"M193.8 82.5A55 55 0 0 1 274.2 82.5\"/><text x=\"234\" y=\"24\" text-anchor=\"middle\">brass outer</text><text x=\"234\" y=\"77\" text-anchor=\"middle\">steel inner</text><text x=\"234\" y=\"138\" text-anchor=\"middle\">heated</text>"
  ],
  [
   "Hole expands with the plate",
   "solve_new_t_31",
   "A metal sheet with a circular hole of diameter 10 cm is heated through 100 K. Linear expansion coefficient α=2×10⁻⁵ K⁻¹. Find new diameter.",
   "Imagine the hole filled with identical metal. Every length scales by 1+αΔT. Diameter=10(1.002)=10.02 cm; the hole grows.",
   "<rect x=\"65\" y=\"25\" width=\"115\" height=\"100\" rx=\"2\" class=\"fill-soft\"/><circle cx=\"122\" cy=\"75\" r=\"27\"/><rect x=\"185\" y=\"15\" width=\"120\" height=\"120\" rx=\"2\" class=\"dash\"/><circle cx=\"245\" cy=\"75\" r=\"31\" class=\"dash\"/><path d=\"M149 75L95 75\"/><path d=\"M102.0 71.2L95 75L102.0 78.8\"/><path d=\"M95 75L149 75\"/><path d=\"M142.0 78.8L149 75L142.0 71.2\"/><text x=\"122\" y=\"68\" text-anchor=\"middle\">D</text><path d=\"M276 75L214 75\"/><path d=\"M221.0 71.2L214 75L221.0 78.8\"/><path d=\"M214 75L276 75\"/><path d=\"M269.0 78.8L276 75L269.0 71.2\"/><text x=\"245\" y=\"68\" text-anchor=\"middle\">D′</text><text x=\"122\" y=\"139\" text-anchor=\"middle\">before</text><text x=\"245\" y=\"149\" text-anchor=\"middle\">after</text>"
  ],
  [
   "Thermal stress between rigid walls",
   "solve_new_t_32",
   "A metal rod at reference temperature exactly fills a rigid gap. On heating by ΔT, find compressive stress if expansion is prevented.",
   "Free thermal strain would be αΔT. Mechanical compressive strain must cancel it. Magnitude σ=YαΔT as long as linear elasticity holds.",
   "<path d=\"M35 24V126M285 24V126\"/><rect x=\"35\" y=\"63\" width=\"250\" height=\"24\" rx=\"2\" class=\"fill-soft\"/><path d=\"M35 24l-9 9m9 5l-9 9m9 5l-9 9m9 5l-9 9M285 24l9 9m-9 5l9 9m-9 5l9 9m-9 5l9 9\"/><path d=\"M36 75L96 75\" class=\"accent\"/><path d=\"M89.0 78.8L96 75L89.0 71.2\" class=\"accent\"/><path d=\"M284 75L224 75\" class=\"accent\"/><path d=\"M231.0 71.2L224 75L231.0 78.8\" class=\"accent\"/><text x=\"160\" y=\"47\" text-anchor=\"middle\">rigid gap</text><text x=\"160\" y=\"113\" text-anchor=\"middle\">ΔL = 0</text>"
  ],
  [
   "Pendulum clock after heating",
   "solve_new_t_33",
   "A pendulum clock with brass rod (α=2×10⁻⁵ K⁻¹) is accurate before a 50 K rise. How much time does it lose in one real day?",
   "The longer rod increases period by fraction αΔT/2=0.0005. Time lost≈86400×0.0005=43.2 s per day.",
   "<path d=\"M60 16L260 16\"/><path d=\"M60 16L54 23\"/><path d=\"M72 16L66 23\"/><path d=\"M84 16L78 23\"/><path d=\"M96 16L90 23\"/><path d=\"M108 16L102 23\"/><path d=\"M120 16L114 23\"/><path d=\"M132 16L126 23\"/><path d=\"M144 16L138 23\"/><path d=\"M156 16L150 23\"/><path d=\"M168 16L162 23\"/><path d=\"M180 16L174 23\"/><path d=\"M192 16L186 23\"/><path d=\"M204 16L198 23\"/><path d=\"M216 16L210 23\"/><path d=\"M228 16L222 23\"/><path d=\"M240 16L234 23\"/><circle cx=\"160\" cy=\"16\" r=\"3\" fill=\"currentColor\"/><path d=\"M160 16L145 119\"/><circle cx=\"145\" cy=\"119\" r=\"9\" class=\"fill-soft\"/><path d=\"M160 16L208 115\" class=\"dash\"/><circle cx=\"208\" cy=\"115\" r=\"9\" class=\"dash\"/><path d=\"M119 117L119 16\"/><path d=\"M122.8 23.0L119 16L115.2 23.0\"/><path d=\"M119 16L119 117\"/><path d=\"M115.2 110.0L119 117L122.8 110.0\"/><text x=\"106\" y=\"69\" text-anchor=\"middle\">L</text><text x=\"218\" y=\"87\" text-anchor=\"middle\">L+ΔL</text><path d=\"M168 61.3A46 46 0 0 1 154.4 61.7\"/>"
  ],
  [
   "Parallel thermal paths add conductances",
   "solve_new_t_34",
   "Two insulating rods connect the same 100°C and 0°C reservoirs in parallel. Their thermal conductances are 2 W/K and 3 W/K. Find total heat current.",
   "Each path has the same ΔT=100 K. Heat currents 200 and 300 W add, so 500 W total.",
   "<rect x=\"24\" y=\"22\" width=\"43\" height=\"105\" rx=\"2\" class=\"fill-soft\"/><rect x=\"252\" y=\"22\" width=\"43\" height=\"105\" rx=\"2\" class=\"fill-soft\"/><rect x=\"67\" y=\"39\" width=\"185\" height=\"18\" rx=\"2\" class=\"fill-soft\"/><rect x=\"67\" y=\"93\" width=\"185\" height=\"18\" rx=\"2\" class=\"fill-soft\"/><path d=\"M84 48L236 48\" class=\"accent\"/><path d=\"M229.0 51.8L236 48L229.0 44.2\" class=\"accent\"/><path d=\"M84 102L236 102\" class=\"accent\"/><path d=\"M229.0 105.8L236 102L229.0 98.2\" class=\"accent\"/><text x=\"45\" y=\"17\" text-anchor=\"middle\">100°C</text><text x=\"273\" y=\"17\" text-anchor=\"middle\">0°C</text><text x=\"160\" y=\"35\" text-anchor=\"middle\">2 W/K</text><text x=\"160\" y=\"89\" text-anchor=\"middle\">3 W/K</text><text x=\"160\" y=\"136\" text-anchor=\"middle\">500 W</text>"
  ],
  [
   "Transient cooling difference halves",
   "solve_new_t_35",
   "A body cools in a room at 20°C from 80°C to 50°C in 10 min under Newton’s law. When does it reach 35°C?",
   "Temperature excess halves from 60 to 30 K in 10 min. It halves again from 30 to 15 K in another 10 min. Total 20 min.",
   "<path d=\"M35 129L295 129\"/><path d=\"M288.0 132.8L295 129L288.0 125.2\"/><path d=\"M35 129L35 12\"/><path d=\"M38.8 19.0L35 12L31.2 19.0\"/><text x=\"295\" y=\"143\" text-anchor=\"middle\">t</text><text x=\"37\" y=\"8\" text-anchor=\"middle\">T</text><path d=\"M35.0 26.0L38.6 28.3L42.2 30.6L45.9 32.9L49.5 35.0L53.1 37.1L56.7 39.2L60.4 41.2L64.0 43.2L67.6 45.1L71.2 46.9L74.9 48.7L78.5 50.5L82.1 52.2L85.7 53.8L89.4 55.5L93.0 57.0L96.6 58.6L100.2 60.1L103.8 61.5L107.5 63.0L111.1 64.3L114.7 65.7L118.3 67.0L122.0 68.3L125.6 69.5L129.2 70.7L132.8 71.9L136.5 73.1L140.1 74.2L143.7 75.3L147.3 76.3L151.0 77.4L154.6 78.4L158.2 79.4L161.8 80.3L165.4 81.3L169.1 82.2L172.7 83.0L176.3 83.9L179.9 84.7L183.6 85.6L187.2 86.4L190.8 87.1L194.4 87.9L198.1 88.6L201.7 89.3L205.3 90.0L208.9 90.7L212.6 91.4L216.2 92.0L219.8 92.6L223.4 93.2L227.0 93.8L230.7 94.4L234.3 95.0L237.9 95.5L241.5 96.1L245.2 96.6L248.8 97.1L252.4 97.6L256.0 98.1L259.7 98.5L263.3 99.0L266.9 99.4L270.5 99.9L274.2 100.3L277.8 100.7L281.4 101.1L285.0 101.5L288.6 101.9\" class=\"accent\"/><path d=\"M35 116L295 116\" class=\"dash\"/><text x=\"293\" y=\"113\" text-anchor=\"middle\">20°C</text><path d=\"M130 71L130 129\" class=\"dash\"/><path d=\"M225 93.5L225 129\" class=\"dash\"/><circle cx=\"130\" cy=\"71\" r=\"3\" fill=\"currentColor\"/><circle cx=\"225\" cy=\"93.5\" r=\"3\" fill=\"currentColor\"/><text x=\"24\" y=\"26\" text-anchor=\"middle\">80</text><text x=\"122\" y=\"63\" text-anchor=\"middle\">50</text><text x=\"218\" y=\"85\" text-anchor=\"middle\">35</text><text x=\"130\" y=\"143\" text-anchor=\"middle\">10</text><text x=\"225\" y=\"143\" text-anchor=\"middle\">20</text>"
  ],
  [
   "Calorimetry after steam condenses",
   "solve_new_t_36",
   "10 g of steam at 100°C enters 100 g water at 20°C in an insulated vessel. Find final temperature using L=540 cal/g, c=1 cal/(g·°C).",
   "First test if condensation releases enough to raise water to 100°C: 5400<8000, so all steam condenses. Heat loss 5400+10(100−T)=100(T−20), T=76.36°C.",
   "<path d=\"M74 29V133H241V29\"/><rect x=\"74\" y=\"82\" width=\"167\" height=\"51\" rx=\"2\" class=\"fill-soft\"/><path d=\"M158 10L158 72\" class=\"accent\"/><path d=\"M154.2 65.0L158 72L161.8 65.0\" class=\"accent\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\">10 g steam</text><text x=\"158\" y=\"103\" text-anchor=\"middle\">100 g water</text><text x=\"158\" y=\"119\" text-anchor=\"middle\">20°C</text><path d=\"M48 32Q22 52 48 72T48 112\" class=\"dash\"/><text x=\"41\" y=\"133\" text-anchor=\"middle\">insul.</text>"
  ],
  [
   "Expansion gap in railroad",
   "solve_new_t_37",
   "A steel rail length 20 m at 15°C must safely reach 65°C without touching adjacent rails laid identically. Given α=1.2×10⁻⁵/K, minimum joint gap?",
   "Each rail expands by αLΔT=1.2 cm. If centres are effectively fixed, two half-expansions occupy gap; minimum gap 1.2 cm.",
   "<rect x=\"25\" y=\"63\" width=\"126\" height=\"23\" rx=\"2\" class=\"fill-soft\"/><rect x=\"169\" y=\"63\" width=\"126\" height=\"23\" rx=\"2\" class=\"fill-soft\"/><circle cx=\"88\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"232\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><path d=\"M120 75L158 75\" class=\"accent\"/><path d=\"M151.0 78.8L158 75L151.0 71.2\" class=\"accent\"/><path d=\"M200 75L162 75\" class=\"accent\"/><path d=\"M169.0 71.2L162 75L169.0 78.8\" class=\"accent\"/><path d=\"M169 46L151 46\"/><path d=\"M158.0 42.2L151 46L158.0 49.8\"/><path d=\"M151 46L169 46\"/><path d=\"M162.0 49.8L169 46L162.0 42.2\"/><text x=\"160\" y=\"37\" text-anchor=\"middle\">gap</text><path d=\"M151 111L25 111\"/><path d=\"M32.0 107.2L25 111L32.0 114.8\"/><path d=\"M25 111L151 111\"/><path d=\"M144.0 114.8L151 111L144.0 107.2\"/><text x=\"88\" y=\"105\" text-anchor=\"middle\">20 m</text><text x=\"160\" y=\"137\" text-anchor=\"middle\">two half expansions</text>"
  ],
  [
   "Area expansion from a scaled grid",
   "solve_new_t_38",
   "A square plate of area 0.50 m² is heated by 100 K. α=10⁻⁵ K⁻¹. Find first-order increase in area.",
   "Each side scales by 1+αΔT, so area scales by 1+2αΔT to first order. ΔA=0.50×0.002=0.001 m².",
   "<rect x=\"73\" y=\"36\" width=\"95\" height=\"95\" rx=\"2\" class=\"fill-soft\"/><path d=\"M73 22H182V131M168 36H182M168 56H182\" class=\"dash\"/><rect x=\"168\" y=\"36\" width=\"14\" height=\"95\" rx=\"2\" class=\"dash\"/><rect x=\"73\" y=\"22\" width=\"109\" height=\"14\" rx=\"2\" class=\"dash\"/><text x=\"115\" y=\"80\" text-anchor=\"middle\">A</text><text x=\"227\" y=\"27\" text-anchor=\"middle\">L+ΔL</text><path d=\"M218 30L182 30\" class=\"accent\"/><path d=\"M189.0 26.2L182 30L189.0 33.8\" class=\"accent\"/><text x=\"240\" y=\"92\" text-anchor=\"middle\">2LΔL</text><path d=\"M216 88L183 88\" class=\"accent\"/><path d=\"M190.0 84.2L183 88L190.0 91.8\" class=\"accent\"/>"
  ],
  [
   "Thermal balance with unknown emissivity",
   "solve_new_t_39",
   "Two small grey spheres at same temperature T in a black enclosure at T₀<T have equal net radiated power. Radii r and 2r. If smaller sphere emissivity e, find larger one.",
   "Net radiation eσ4πr²(T⁴−T₀⁴). Large sphere area is 4×, so its emissivity must be e/4.",
   "<rect x=\"24\" y=\"15\" width=\"273\" height=\"120\" rx=\"2\" class=\"\"/><circle cx=\"90\" cy=\"74\" r=\"20\" class=\"fill-soft\"/><circle cx=\"222\" cy=\"74\" r=\"40\" class=\"fill-soft\"/><path d=\"M110 74L150 74\" class=\"accent\"/><path d=\"M143.0 77.8L150 74L143.0 70.2\" class=\"accent\"/><path d=\"M182 74L151 74\" class=\"accent\"/><path d=\"M158.0 70.2L151 74L158.0 77.8\" class=\"accent\"/><text x=\"90\" y=\"48\" text-anchor=\"middle\">r</text><text x=\"222\" y=\"29\" text-anchor=\"middle\">2r</text><text x=\"160\" y=\"13\" text-anchor=\"middle\">T₀</text><text x=\"90\" y=\"117\" text-anchor=\"middle\">e</text><text x=\"222\" y=\"129\" text-anchor=\"middle\">e/4</text>"
  ]
 ],
 "Thermodynamics": [
  [
   "Same endpoints, different PV work",
   "solve_new_t_40",
   "Gas expands from (V₀,P₀) to (2V₀,2P₀). Path A raises pressure at V₀ first, then expands. Path B expands at P₀ first, then raises pressure. Compare work done by gas.",
   "Vertical PV segments have zero work; horizontal work is PΔV. W_A=2P₀V₀ and W_B=P₀V₀. Difference P₀V₀, the rectangle between paths.",
   "<path d=\"M38 126L300 126\"/><path d=\"M293.0 129.8L300 126L293.0 122.2\"/><path d=\"M38 126L38 17\"/><path d=\"M41.8 24.0L38 17L34.2 24.0\"/><text x=\"300\" y=\"140\" text-anchor=\"middle\">V</text><text x=\"40\" y=\"13\" text-anchor=\"middle\">P</text><rect x=\"101\" y=\"38\" width=\"153\" height=\"62\" rx=\"2\" class=\"fill-soft\"/><path d=\"M101 100L101 38\" class=\"accent\"/><path d=\"M104.8 45.0L101 38L97.2 45.0\" class=\"accent\"/><path d=\"M101 38L254 38\" class=\"accent\"/><path d=\"M247.0 41.8L254 38L247.0 34.2\" class=\"accent\"/><path d=\"M101 100L254 100\"/><path d=\"M247.0 103.8L254 100L247.0 96.2\"/><path d=\"M254 100L254 38\"/><path d=\"M257.8 45.0L254 38L250.2 45.0\"/><circle cx=\"101\" cy=\"100\" r=\"3\" fill=\"currentColor\"/><circle cx=\"254\" cy=\"38\" r=\"3\" fill=\"currentColor\"/><text x=\"101\" y=\"141\" text-anchor=\"middle\">V₀</text><text x=\"254\" y=\"141\" text-anchor=\"middle\">2V₀</text><text x=\"63\" y=\"100\" text-anchor=\"middle\">P₀</text><text x=\"63\" y=\"38\" text-anchor=\"middle\">2P₀</text>"
  ],
  [
   "Clockwise rectangle engine",
   "solve_new_t_41",
   "A gas follows a clockwise rectangular PV cycle between pressures P and 3P and volumes V and 2V. What is net work by gas?",
   "Net work is signed enclosed area. Clockwise gives positive, ΔPΔV=2PV.",
   "<path d=\"M39 127L296 127\"/><path d=\"M289.0 130.8L296 127L289.0 123.2\"/><path d=\"M39 127L39 17\"/><path d=\"M42.8 24.0L39 17L35.2 24.0\"/><text x=\"296\" y=\"141\" text-anchor=\"middle\">V</text><text x=\"41\" y=\"13\" text-anchor=\"middle\">P</text><rect x=\"100\" y=\"35\" width=\"140\" height=\"71\" rx=\"2\" class=\"fill-soft\"/><path d=\"M100 106L100 35\" class=\"accent\"/><path d=\"M103.8 42.0L100 35L96.2 42.0\" class=\"accent\"/><path d=\"M100 35L240 35\" class=\"accent\"/><path d=\"M233.0 38.8L240 35L233.0 31.2\" class=\"accent\"/><path d=\"M240 35L240 106\" class=\"accent\"/><path d=\"M236.2 99.0L240 106L243.8 99.0\" class=\"accent\"/><path d=\"M240 106L100 106\" class=\"accent\"/><path d=\"M107.0 102.2L100 106L107.0 109.8\" class=\"accent\"/><text x=\"100\" y=\"142\" text-anchor=\"middle\">V</text><text x=\"240\" y=\"142\" text-anchor=\"middle\">2V</text><text x=\"62\" y=\"35\" text-anchor=\"middle\">3P</text><text x=\"63\" y=\"106\" text-anchor=\"middle\">P</text>"
  ],
  [
   "Adiabatic curve falls below isotherm",
   "solve_new_t_42",
   "An ideal gas expands from the same initial state to the same larger volume along reversible adiabatic or isothermal paths. Which does more work?",
   "At the same V, P_ad=P₀(V₀/V)^γ<P_iso=P₀(V₀/V). Area under isothermal curve is larger, thus W_iso>W_ad.",
   "<path d=\"M36 127L297 127\"/><path d=\"M290.0 130.8L297 127L290.0 123.2\"/><path d=\"M36 127L36 17\"/><path d=\"M39.8 24.0L36 17L32.2 24.0\"/><text x=\"297\" y=\"141\" text-anchor=\"middle\">V</text><text x=\"38\" y=\"13\" text-anchor=\"middle\">P</text><circle cx=\"75\" cy=\"28\" r=\"3\" fill=\"currentColor\"/><path d=\"M75 28Q127 76 262 93\" class=\"accent\"/><path d=\"M75 28Q128 103 262 118\"/><path d=\"M262 85L262 126\" class=\"dash\"/><text x=\"222\" y=\"72\" text-anchor=\"middle\">isothermal</text><text x=\"224\" y=\"112\" text-anchor=\"middle\">adiabatic</text><text x=\"262\" y=\"142\" text-anchor=\"middle\">Vf</text>"
  ],
  [
   "Vertical line on a temperature–volume graph",
   "solve_new_t_43",
   "A monatomic ideal gas of n moles in a rigid vessel is heated so that pressure doubles. Initially T₀. Find heat absorbed.",
   "The vessel fixes V. By P/T constant, T_f=2T₀. Work zero; Q=ΔU=(3/2)nRT₀.",
   "<path d=\"M38 126L298 126\"/><path d=\"M291.0 129.8L298 126L291.0 122.2\"/><path d=\"M38 126L38 16\"/><path d=\"M41.8 23.0L38 16L34.2 23.0\"/><text x=\"298\" y=\"140\" text-anchor=\"middle\">V</text><text x=\"40\" y=\"12\" text-anchor=\"middle\">T</text><path d=\"M38 93L168 93\" class=\"dash\"/><path d=\"M38 41L168 41\" class=\"dash\"/><path d=\"M168 93L168 41\" class=\"accent\"/><path d=\"M171.8 48.0L168 41L164.2 48.0\" class=\"accent\"/><circle cx=\"168\" cy=\"93\" r=\"3\" fill=\"currentColor\"/><circle cx=\"168\" cy=\"41\" r=\"3\" fill=\"currentColor\"/><text x=\"64\" y=\"89\" text-anchor=\"middle\">T₀</text><text x=\"65\" y=\"36\" text-anchor=\"middle\">2T₀</text><text x=\"169\" y=\"142\" text-anchor=\"middle\">V₀</text><text x=\"236\" y=\"70\" text-anchor=\"middle\">W=0</text>"
  ],
  [
   "Linear pressure–volume segment",
   "solve_new_t_44",
   "One mole of ideal monatomic gas expands along a straight line from (V₀,P₀) to (2V₀,3P₀). Find heat absorbed in terms of P₀V₀.",
   "Area under line gives W=(P₀+3P₀)V₀/2=2P₀V₀. ΔU=3/2(6−1)P₀V₀=7.5P₀V₀; Q=9.5P₀V₀.",
   "<path d=\"M38 128L298 128\"/><path d=\"M291.0 131.8L298 128L291.0 124.2\"/><path d=\"M38 128L38 17\"/><path d=\"M41.8 24.0L38 17L34.2 24.0\"/><text x=\"298\" y=\"142\" text-anchor=\"middle\">V</text><text x=\"40\" y=\"13\" text-anchor=\"middle\">P</text><path d=\"M100 96L244 33V128H100Z\" class=\"fill-soft\"/><path d=\"M100 96L244 33\" class=\"accent\"/><path d=\"M239.1 39.3L244 33L236.0 32.3\" class=\"accent\"/><circle cx=\"100\" cy=\"96\" r=\"3\" fill=\"currentColor\"/><circle cx=\"244\" cy=\"33\" r=\"3\" fill=\"currentColor\"/><text x=\"66\" y=\"96\" text-anchor=\"middle\">P₀</text><text x=\"66\" y=\"33\" text-anchor=\"middle\">3P₀</text><text x=\"100\" y=\"142\" text-anchor=\"middle\">V₀</text><text x=\"244\" y=\"142\" text-anchor=\"middle\">2V₀</text>"
  ],
  [
   "Vacuum chamber free expansion",
   "solve_new_t_45",
   "An insulated vessel has an ideal gas occupying half its total volume and vacuum in the rest. A partition opens. Find Q, W and ΔT.",
   "Free expansion into vacuum has no boundary work; insulation means Q=0. Thus ΔU=0 and ideal gas temperature unchanged.",
   "<rect x=\"32\" y=\"30\" width=\"256\" height=\"90\" rx=\"2\" class=\"\"/><path d=\"M160 30L160 120\" class=\"dash\"/><circle cx=\"44\" cy=\"50\" r=\"2\" fill=\"currentColor\"/><circle cx=\"64\" cy=\"50\" r=\"2\" fill=\"currentColor\"/><circle cx=\"84\" cy=\"50\" r=\"2\" fill=\"currentColor\"/><circle cx=\"104\" cy=\"50\" r=\"2\" fill=\"currentColor\"/><circle cx=\"124\" cy=\"50\" r=\"2\" fill=\"currentColor\"/><circle cx=\"44\" cy=\"72\" r=\"2\" fill=\"currentColor\"/><circle cx=\"64\" cy=\"72\" r=\"2\" fill=\"currentColor\"/><circle cx=\"84\" cy=\"72\" r=\"2\" fill=\"currentColor\"/><circle cx=\"104\" cy=\"72\" r=\"2\" fill=\"currentColor\"/><circle cx=\"124\" cy=\"72\" r=\"2\" fill=\"currentColor\"/><circle cx=\"44\" cy=\"94\" r=\"2\" fill=\"currentColor\"/><circle cx=\"64\" cy=\"94\" r=\"2\" fill=\"currentColor\"/><circle cx=\"84\" cy=\"94\" r=\"2\" fill=\"currentColor\"/><circle cx=\"104\" cy=\"94\" r=\"2\" fill=\"currentColor\"/><path d=\"M131 75L225 75\" class=\"accent\"/><path d=\"M218.0 78.8L225 75L218.0 71.2\" class=\"accent\"/><text x=\"93\" y=\"18\" text-anchor=\"middle\">gas</text><text x=\"225\" y=\"18\" text-anchor=\"middle\">vacuum</text><text x=\"160\" y=\"140\" text-anchor=\"middle\">partition removed</text>"
  ],
  [
   "Isothermal compression heat sign",
   "solve_new_t_46",
   "One mole of ideal gas at T is compressed isothermally and quasistatically from volume 2V to V. Find heat exchanged.",
   "ΔU=0. Work by gas RT ln(V/2V)=−RT ln2. Thus Q=W=−RT ln2; heat leaves gas.",
   "<path d=\"M39 127L298 127\"/><path d=\"M291.0 130.8L298 127L291.0 123.2\"/><path d=\"M39 127L39 16\"/><path d=\"M42.8 23.0L39 16L35.2 23.0\"/><text x=\"298\" y=\"141\" text-anchor=\"middle\">V</text><text x=\"41\" y=\"12\" text-anchor=\"middle\">P</text><path d=\"M91 31Q127 71 239 100\" class=\"accent\"/><path d=\"M165 81L121 60\" class=\"accent\"/><path d=\"M129.0 59.6L121 60L125.7 66.5\" class=\"accent\"/><circle cx=\"91\" cy=\"31\" r=\"3\" fill=\"currentColor\"/><circle cx=\"239\" cy=\"100\" r=\"3\" fill=\"currentColor\"/><path d=\"M91 31L91 127\" class=\"dash\"/><path d=\"M239 100L239 127\" class=\"dash\"/><text x=\"91\" y=\"142\" text-anchor=\"middle\">V</text><text x=\"239\" y=\"142\" text-anchor=\"middle\">2V</text><text x=\"192\" y=\"45\" text-anchor=\"middle\">T constant</text>"
  ],
  [
   "Carnot refrigerator work budget",
   "solve_new_t_47",
   "A Carnot refrigerator maintains 270 K against room at 300 K and extracts 900 J per cycle. Find minimum work input.",
   "W/Qc=(Th−Tc)/Tc. Hence W=900×30/270=100 J. Hot reservoir receives Qh=1000 J.",
   "<rect x=\"88\" y=\"15\" width=\"144\" height=\"25\" rx=\"2\" class=\"fill-soft\"/><rect x=\"88\" y=\"110\" width=\"144\" height=\"25\" rx=\"2\" class=\"fill-soft\"/><rect x=\"133\" y=\"59\" width=\"54\" height=\"34\" rx=\"2\" class=\"\"/><text x=\"160\" y=\"31\" text-anchor=\"middle\">300 K</text><text x=\"160\" y=\"126\" text-anchor=\"middle\">270 K</text><path d=\"M160 110L160 93\" class=\"accent\"/><path d=\"M163.8 100.0L160 93L156.2 100.0\" class=\"accent\"/><path d=\"M160 59L160 40\" class=\"accent\"/><path d=\"M163.8 47.0L160 40L156.2 47.0\" class=\"accent\"/><path d=\"M55 76L133 76\" class=\"accent\"/><path d=\"M126.0 79.8L133 76L126.0 72.2\" class=\"accent\"/><text x=\"96\" y=\"65\" text-anchor=\"middle\">W</text><text x=\"202\" y=\"103\" text-anchor=\"middle\">900 J</text><text x=\"204\" y=\"50\" text-anchor=\"middle\">1000 J</text>"
  ],
  [
   "Piston with an added load",
   "solve_new_t_48",
   "A frictionless piston of area A initially balances gas pressure P₀. A mass m is gently added and then remains at equilibrium. Find final gas pressure.",
   "The extra weight increases pressure by mg/A. Equilibrium final P=P₀+mg/A, independent of path. Temperature/volume may change.",
   "<path d=\"M72 27V135H248V27\"/><rect x=\"73\" y=\"75\" width=\"174\" height=\"10\" rx=\"2\" class=\"fill-soft\"/><rect x=\"129\" y=\"44\" width=\"62\" height=\"31\" rx=\"2\" class=\"fill-soft\"/><text x=\"160\" y=\"64\" text-anchor=\"middle\">m</text><path d=\"M160 47L160 74\" class=\"accent\"/><path d=\"M156.2 67.0L160 74L163.8 67.0\" class=\"accent\"/><path d=\"M160 124L160 85\" class=\"accent\"/><path d=\"M163.8 92.0L160 85L156.2 92.0\" class=\"accent\"/><text x=\"180\" y=\"114\" text-anchor=\"middle\">P A</text><text x=\"223\" y=\"68\" text-anchor=\"middle\">A</text><text x=\"229\" y=\"15\" text-anchor=\"middle\">P₀ load</text>"
  ],
  [
   "Mix two portions in adiabatic vessel",
   "solve_new_t_49",
   "An insulated rigid vessel has 2 mol helium at 300 K and 1 mol helium at 600 K separated by a partition. Find equilibrium temperature after removing partition.",
   "Isolated total U constant. Same molar Cv, hence Tf=(2×300+1×600)/3=400 K.",
   "<rect x=\"30\" y=\"27\" width=\"260\" height=\"103\" rx=\"2\" class=\"\"/><path d=\"M186 27L186 130\" class=\"dash\"/><text x=\"108\" y=\"53\" text-anchor=\"middle\">2 mol He</text><text x=\"108\" y=\"75\" text-anchor=\"middle\">300 K</text><text x=\"238\" y=\"53\" text-anchor=\"middle\">1 mol He</text><text x=\"238\" y=\"75\" text-anchor=\"middle\">600 K</text><path d=\"M139 103L225 103\" class=\"accent\"/><path d=\"M218.0 106.8L225 103L218.0 99.2\" class=\"accent\"/><text x=\"160\" y=\"144\" text-anchor=\"middle\">no external heat/work</text>"
  ]
 ],
 "Kinetic theory of gases": [
  [
   "Rebound doubles normal molecular impulse",
   "solve_new_t_50",
   "A molecule of mass m with speed v strikes a smooth rigid wall at angle θ to the normal and rebounds elastically. Find normal impulse on wall.",
   "Only normal component reverses: Δp_wall=2mv cosθ toward wall. Tangential component unchanged.",
   "<path d=\"M243 12V137M251 12V137\"/><path d=\"M74 75L243 75\" class=\"dash\"/><path d=\"M137 22L237 75\" class=\"accent\"/><path d=\"M229.0 75.1L237 75L232.6 68.3\" class=\"accent\"/><path d=\"M237 75L137 128\" class=\"accent\"/><path d=\"M141.4 121.3L137 128L145.0 128.1\" class=\"accent\"/><path d=\"M203 75A34 34 0 0 1 207 59\"/><text x=\"196\" y=\"62\" text-anchor=\"middle\">θ</text><text x=\"137\" y=\"15\" text-anchor=\"middle\">v</text><text x=\"137\" y=\"142\" text-anchor=\"middle\">v</text><path d=\"M243 75L286 75\" class=\"accent\"/><path d=\"M279.0 78.8L286 75L279.0 71.2\" class=\"accent\"/><text x=\"285\" y=\"64\" text-anchor=\"middle\">J</text>"
  ],
  [
   "Momentum flux across piston",
   "solve_new_t_51",
   "A beam of identical molecules, number flux Φ (number per m² per second), hits a wall normally at speed v and reflects elastically. Find pressure.",
   "Each transfers momentum 2mv. Per unit area and time Φ molecules collide. Pressure=2mΦv.",
   "<path d=\"M254 16V134M263 16V134\"/><path d=\"M75 43L248 43\" class=\"accent\"/><path d=\"M241.0 46.8L248 43L241.0 39.2\" class=\"accent\"/><circle cx=\"83\" cy=\"43\" r=\"3\" fill=\"currentColor\"/><path d=\"M75 75L248 75\" class=\"accent\"/><path d=\"M241.0 78.8L248 75L241.0 71.2\" class=\"accent\"/><circle cx=\"83\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><path d=\"M75 107L248 107\" class=\"accent\"/><path d=\"M241.0 110.8L248 107L241.0 103.2\" class=\"accent\"/><circle cx=\"83\" cy=\"107\" r=\"3\" fill=\"currentColor\"/><text x=\"165\" y=\"30\" text-anchor=\"middle\">v</text><text x=\"165\" y=\"126\" text-anchor=\"middle\">Φ per area/s</text><text x=\"280\" y=\"142\" text-anchor=\"middle\">wall</text>"
  ],
  [
   "Cube impact interval from velocity component",
   "solve_new_t_52",
   "A molecule travels inside a cube of side L with velocity components (u,v,w). Find average force on one x-normal wall due to this molecule.",
   "Time between successive hits on this wall=2L/|u|. Impulse=2m|u|. Average force m u²/L.",
   "<path d=\"M64 42H229V127H64ZM64 42L89 17H254V102L229 127M229 42L254 17\"/><circle cx=\"117\" cy=\"81\" r=\"4\" fill=\"currentColor\"/><path d=\"M117 81L201 81\" class=\"accent\"/><path d=\"M194.0 84.8L201 81L194.0 77.2\" class=\"accent\"/><text x=\"159\" y=\"72\" text-anchor=\"middle\">u</text><path d=\"M201 87L76 87\"/><path d=\"M83.0 83.2L76 87L83.0 90.8\"/><path d=\"M229 141L64 141\"/><path d=\"M71.0 137.2L64 141L71.0 144.8\"/><path d=\"M64 141L229 141\"/><path d=\"M222.0 144.8L229 141L222.0 137.2\"/><text x=\"146\" y=\"137\" text-anchor=\"middle\">L</text><text x=\"262\" y=\"55\" text-anchor=\"middle\">x-wall</text>"
  ],
  [
   "Anisotropic molecular motion",
   "solve_new_t_53",
   "In a rectangular box equal numbers of molecules move along the three coordinate axes with speeds 2v, v and v respectively. Compare pressures on x-, y- and z-normal faces.",
   "P_i=nm⟨v_i²⟩. Here each axis population is one-third. Thus pressure ratio 4:1:1.",
   "<circle cx=\"160\" cy=\"78\" r=\"3\" fill=\"currentColor\"/><path d=\"M160 78L282 78\" class=\"accent\"/><path d=\"M275.0 81.8L282 78L275.0 74.2\" class=\"accent\"/><path d=\"M160 78L160 18\" class=\"accent\"/><path d=\"M163.8 25.0L160 18L156.2 25.0\" class=\"accent\"/><path d=\"M160 78L105 118\" class=\"accent\"/><path d=\"M108.4 110.8L105 118L112.9 117.0\" class=\"accent\"/><path d=\"M160 78L38 78\" class=\"accent\"/><path d=\"M45.0 74.2L38 78L45.0 81.8\" class=\"accent\"/><path d=\"M160 78L160 137\" class=\"accent\"/><path d=\"M156.2 130.0L160 137L163.8 130.0\" class=\"accent\"/><path d=\"M160 78L215 38\" class=\"accent\"/><path d=\"M211.6 45.2L215 38L207.1 39.0\" class=\"accent\"/><text x=\"284\" y=\"65\" text-anchor=\"middle\">2v x</text><text x=\"160\" y=\"12\" text-anchor=\"middle\">v y</text><text x=\"95\" y=\"134\" text-anchor=\"middle\">v z</text><text x=\"69\" y=\"66\" text-anchor=\"middle\">2v</text>"
  ],
  [
   "Maxwell peak shifts with temperature",
   "solve_new_t_54",
   "The speed distribution curves of one gas are measured at T and 4T. How does the most probable speed change?",
   "Maxwell peak occurs at vmp=√(2kT/m). At 4T the peak is twice as far right; distribution is wider and its peak lower.",
   "<path d=\"M36 126L298 126\"/><path d=\"M291.0 129.8L298 126L291.0 122.2\"/><path d=\"M36 126L36 15\"/><path d=\"M39.8 22.0L36 15L32.2 22.0\"/><text x=\"298\" y=\"140\" text-anchor=\"middle\">v</text><text x=\"38\" y=\"11\" text-anchor=\"middle\">f(v)</text><path d=\"M36.0 126.0L39.6 125.1L43.3 122.5L46.9 118.4L50.5 112.7L54.2 105.9L57.8 98.1L61.4 89.7L65.1 81.0L68.7 72.2L72.3 63.8L75.9 56.0L79.6 49.0L83.2 43.0L86.8 38.3L90.5 34.9L94.1 32.8L97.7 32.0L101.4 32.5L105.0 34.3L108.6 37.1L112.3 40.8L115.9 45.4L119.5 50.5L123.2 56.0L126.8 61.8L130.4 67.7L134.0 73.6L137.7 79.3L141.3 84.8L144.9 90.0L148.6 94.8L152.2 99.2L155.8 103.2L159.5 106.8L163.1 109.9L166.7 112.7L170.4 115.0L174.0 117.1L177.6 118.8L181.3 120.2L184.9 121.4L188.5 122.4L192.2 123.1L195.8 123.8L199.4 124.3L203.0 124.7L206.7 125.0L210.3 125.3L213.9 125.4L217.6 125.6L221.2 125.7L224.8 125.8L228.5 125.8L232.1 125.9L235.7 125.9L239.4 125.9L243.0 126.0L246.6 126.0L250.3 126.0L253.9 126.0L257.5 126.0L261.1 126.0L264.8 126.0L268.4 126.0L272.0 126.0L275.7 126.0L279.3 126.0L282.9 126.0L286.6 126.0L290.2 126.0\" class=\"accent\"/><path d=\"M36.0 126.0L39.4 125.9L42.8 125.6L46.2 125.1L49.6 124.5L52.9 123.7L56.3 122.7L59.7 121.5L63.1 120.2L66.5 118.7L69.9 117.1L73.3 115.4L76.7 113.7L80.1 111.8L83.5 109.8L86.8 107.8L90.2 105.8L93.6 103.8L97.0 101.7L100.4 99.7L103.8 97.7L107.2 95.7L110.6 93.8L114.0 92.0L117.3 90.2L120.7 88.6L124.1 87.1L127.5 85.6L130.9 84.3L134.3 83.2L137.7 82.1L141.1 81.3L144.5 80.5L147.8 79.9L151.2 79.5L154.6 79.2L158.0 79.0L161.4 79.0L164.8 79.1L168.2 79.4L171.6 79.8L175.0 80.3L178.4 80.9L181.7 81.7L185.1 82.5L188.5 83.4L191.9 84.4L195.3 85.5L198.7 86.7L202.1 87.9L205.5 89.1L208.9 90.4L212.2 91.8L215.6 93.1L219.0 94.5L222.4 95.9L225.8 97.3L229.2 98.6L232.6 100.0L236.0 101.3L239.4 102.7L242.7 104.0L246.1 105.2L249.5 106.5L252.9 107.7L256.3 108.8L259.7 109.9L263.1 111.0L266.5 112.1L269.9 113.0L273.3 114.0L276.6 114.9L280.0 115.7L283.4 116.5L286.8 117.3L290.2 118.0\"/><path d=\"M98 32L98 126\" class=\"dash\"/><path d=\"M160 79L160 126\" class=\"dash\"/><circle cx=\"98\" cy=\"32\" r=\"3\" fill=\"currentColor\"/><circle cx=\"160\" cy=\"79\" r=\"3\" fill=\"currentColor\"/><text x=\"98\" y=\"142\" text-anchor=\"middle\">vmp</text><text x=\"160\" y=\"142\" text-anchor=\"middle\">2vmp</text><text x=\"81\" y=\"22\" text-anchor=\"middle\">T</text><text x=\"191\" y=\"69\" text-anchor=\"middle\">4T</text>"
  ],
  [
   "Equal pressure with different molecular masses",
   "solve_new_t_55",
   "Two sealed equal-volume bulbs at same temperature contain equal number of ideal He and Ne atoms respectively. Ne atoms are five times as massive. Compare pressure and rms speed.",
   "Pressure NkT/V is independent of molecular mass. v_rms∝1/√m, so pressure ratio 1:1; v_He/v_Ne=√5.",
   "<circle cx=\"91\" cy=\"75\" r=\"54\"/><circle cx=\"229\" cy=\"75\" r=\"54\"/><circle cx=\"65\" cy=\"58\" r=\"3\" fill=\"currentColor\"/><circle cx=\"90\" cy=\"58\" r=\"3\" fill=\"currentColor\"/><circle cx=\"115\" cy=\"58\" r=\"3\" fill=\"currentColor\"/><circle cx=\"65\" cy=\"93\" r=\"3\" fill=\"currentColor\"/><circle cx=\"90\" cy=\"93\" r=\"3\" fill=\"currentColor\"/><circle cx=\"115\" cy=\"93\" r=\"3\" fill=\"currentColor\"/><circle cx=\"203\" cy=\"58\" r=\"5\" fill=\"currentColor\"/><circle cx=\"228\" cy=\"58\" r=\"5\" fill=\"currentColor\"/><circle cx=\"253\" cy=\"58\" r=\"5\" fill=\"currentColor\"/><circle cx=\"203\" cy=\"93\" r=\"5\" fill=\"currentColor\"/><circle cx=\"228\" cy=\"93\" r=\"5\" fill=\"currentColor\"/><circle cx=\"253\" cy=\"93\" r=\"5\" fill=\"currentColor\"/><path d=\"M65 58L91 58\" class=\"accent\"/><path d=\"M84.0 61.8L91 58L84.0 54.2\" class=\"accent\"/><path d=\"M203 58L215 58\" class=\"accent\"/><path d=\"M208.0 61.8L215 58L208.0 54.2\" class=\"accent\"/><text x=\"91\" y=\"14\" text-anchor=\"middle\">He</text><text x=\"229\" y=\"14\" text-anchor=\"middle\">Ne</text><text x=\"91\" y=\"141\" text-anchor=\"middle\">same N,V,T</text><text x=\"229\" y=\"141\" text-anchor=\"middle\">m'=5m</text>"
  ],
  [
   "Internal energy from pressure and volume",
   "solve_new_t_56",
   "Two identical containers hold ideal monatomic gas at the same pressure, but the second has twice as many atoms. Find ratio of total translational kinetic energy.",
   "U=(3/2)PV for ideal monatomic gas. Same P and V imply equal total kinetic energies; second has half temperature and mean energy per atom.",
   "<rect x=\"37\" y=\"28\" width=\"113\" height=\"90\" rx=\"2\" class=\"\"/><rect x=\"170\" y=\"28\" width=\"113\" height=\"90\" rx=\"2\" class=\"\"/><circle cx=\"52\" cy=\"56\" r=\"3\" fill=\"currentColor\"/><circle cx=\"87\" cy=\"56\" r=\"3\" fill=\"currentColor\"/><circle cx=\"122\" cy=\"56\" r=\"3\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"94\" r=\"3\" fill=\"currentColor\"/><circle cx=\"87\" cy=\"94\" r=\"3\" fill=\"currentColor\"/><circle cx=\"122\" cy=\"94\" r=\"3\" fill=\"currentColor\"/><circle cx=\"183\" cy=\"48\" r=\"3\" fill=\"currentColor\"/><circle cx=\"210\" cy=\"48\" r=\"3\" fill=\"currentColor\"/><circle cx=\"237\" cy=\"48\" r=\"3\" fill=\"currentColor\"/><circle cx=\"264\" cy=\"48\" r=\"3\" fill=\"currentColor\"/><circle cx=\"183\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"210\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"237\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"264\" cy=\"75\" r=\"3\" fill=\"currentColor\"/><circle cx=\"183\" cy=\"102\" r=\"3\" fill=\"currentColor\"/><circle cx=\"210\" cy=\"102\" r=\"3\" fill=\"currentColor\"/><circle cx=\"237\" cy=\"102\" r=\"3\" fill=\"currentColor\"/><circle cx=\"264\" cy=\"102\" r=\"3\" fill=\"currentColor\"/><text x=\"94\" y=\"18\" text-anchor=\"middle\">N atoms</text><text x=\"226\" y=\"18\" text-anchor=\"middle\">2N atoms</text><text x=\"94\" y=\"138\" text-anchor=\"middle\">T</text><text x=\"226\" y=\"138\" text-anchor=\"middle\">T/2</text>"
  ],
  [
   "Degrees of freedom count energy modes",
   "solve_new_t_57",
   "At a temperature where vibrational modes are frozen, equal molar amounts of He and N₂ receive equal heat at constant volume. Compare temperature increases.",
   "He has 3 translational modes, N₂ has 3 translational and 2 rotational modes. Cv ratio=3:5, so ΔT_He/ΔT_N₂=5/3.",
   "<circle cx=\"85\" cy=\"72\" r=\"12\" fill=\"currentColor\"/><path d=\"M85 72L85 26\" class=\"accent\"/><path d=\"M88.8 33.0L85 26L81.2 33.0\" class=\"accent\"/><path d=\"M85 72L130 72\" class=\"accent\"/><path d=\"M123.0 75.8L130 72L123.0 68.2\" class=\"accent\"/><path d=\"M85 72L52 105\" class=\"accent\"/><path d=\"M54.3 97.3L52 105L59.7 102.7\" class=\"accent\"/><text x=\"85\" y=\"12\" text-anchor=\"middle\">He</text><circle cx=\"211\" cy=\"72\" r=\"12\" fill=\"currentColor\"/><circle cx=\"247\" cy=\"72\" r=\"12\" fill=\"currentColor\"/><path d=\"M211 72L247 72\"/><path d=\"M197.1 69.2A32 32 0 0 1 259.1 61.1\"/><path d=\"M229 72L229 24\" class=\"accent\"/><path d=\"M232.8 31.0L229 24L225.2 31.0\" class=\"accent\"/><text x=\"229\" y=\"12\" text-anchor=\"middle\">N₂</text><text x=\"85\" y=\"136\" text-anchor=\"middle\">3 modes</text><text x=\"229\" y=\"136\" text-anchor=\"middle\">5 modes</text>"
  ],
  [
   "Speed-square averaging",
   "solve_new_t_58",
   "A distribution contains three equally numerous groups of molecules with speeds 0, v and 2v. Find RMS speed.",
   "Mean square=(0²+v²+4v²)/3=5v²/3, hence vrms=v√(5/3). Averaging speeds first would give v, which is not RMS.",
   "<path d=\"M38 126L297 126\"/><path d=\"M290.0 129.8L297 126L290.0 122.2\"/><path d=\"M38 126L38 10\"/><path d=\"M41.8 17.0L38 10L34.2 17.0\"/><text x=\"297\" y=\"140\" text-anchor=\"middle\">speed</text><text x=\"40\" y=\"6\" text-anchor=\"middle\">N</text><path d=\"M73 126L73 43\" class=\"accent\"/><path d=\"M153 126L153 43\" class=\"accent\"/><path d=\"M233 126L233 43\" class=\"accent\"/><circle cx=\"73\" cy=\"43\" r=\"3\" fill=\"currentColor\"/><circle cx=\"153\" cy=\"43\" r=\"3\" fill=\"currentColor\"/><circle cx=\"233\" cy=\"43\" r=\"3\" fill=\"currentColor\"/><text x=\"73\" y=\"141\" text-anchor=\"middle\">0</text><text x=\"153\" y=\"141\" text-anchor=\"middle\">v</text><text x=\"233\" y=\"141\" text-anchor=\"middle\">2v</text><text x=\"153\" y=\"31\" text-anchor=\"middle\">equal populations</text>"
  ],
  [
   "Partial pressures in shared volume",
   "solve_new_t_59",
   "An ideal gas mixture contains 2 mol N₂ and 3 mol O₂ in one rigid vessel at temperature T. Total pressure 5 atm. Find partial pressures.",
   "Each species independently contributes n_iRT/V. P_i/Ptotal=n_i/ntotal. N₂: 2 atm; O₂: 3 atm.",
   "<rect x=\"56\" y=\"25\" width=\"208\" height=\"105\" rx=\"2\" class=\"\"/><circle cx=\"82\" cy=\"54\" r=\"7\"/><circle cx=\"142\" cy=\"54\" r=\"7\"/><circle cx=\"82\" cy=\"98\" r=\"7\"/><circle cx=\"142\" cy=\"98\" r=\"7\"/><circle cx=\"168\" cy=\"54\" r=\"7\" fill=\"currentColor\"/><circle cx=\"202\" cy=\"54\" r=\"7\" fill=\"currentColor\"/><circle cx=\"236\" cy=\"54\" r=\"7\" fill=\"currentColor\"/><circle cx=\"168\" cy=\"98\" r=\"7\" fill=\"currentColor\"/><circle cx=\"202\" cy=\"98\" r=\"7\" fill=\"currentColor\"/><circle cx=\"236\" cy=\"98\" r=\"7\" fill=\"currentColor\"/><text x=\"103\" y=\"16\" text-anchor=\"middle\">○ N₂</text><text x=\"216\" y=\"16\" text-anchor=\"middle\">● O₂</text><text x=\"160\" y=\"144\" text-anchor=\"middle\">2 : 3 mole ratio</text>"
  ]
 ],
 "Simple harmonic motion": [
  [
   "Opposite springs both restore",
   "solve_new_t_60",
   "A mass m on a smooth table lies between two identical springs of stiffness k connected to opposite walls. Find period of small horizontal oscillations.",
   "Shift right by x. The left spring lengthens and right spring shortens, both give restoring change −kx. Hence effective k=2k and T=2π√(m/2k).",
   "<path d=\"M27 115L293 115\"/><path d=\"M27 115L21 122\"/><path d=\"M39 115L33 122\"/><path d=\"M51 115L45 122\"/><path d=\"M63 115L57 122\"/><path d=\"M75 115L69 122\"/><path d=\"M87 115L81 122\"/><path d=\"M99 115L93 122\"/><path d=\"M111 115L105 122\"/><path d=\"M123 115L117 122\"/><path d=\"M135 115L129 122\"/><path d=\"M147 115L141 122\"/><path d=\"M159 115L153 122\"/><path d=\"M171 115L165 122\"/><path d=\"M183 115L177 122\"/><path d=\"M195 115L189 122\"/><path d=\"M207 115L201 122\"/><path d=\"M219 115L213 122\"/><path d=\"M231 115L225 122\"/><path d=\"M243 115L237 122\"/><path d=\"M255 115L249 122\"/><path d=\"M267 115L261 122\"/><path d=\"M279 115L273 122\"/><path d=\"M27 29V115M293 29V115\"/><path d=\"M27 80L33.6 87L40.2 73L46.8 87L53.4 73L59.9 87L66.5 73L73.1 87L79.7 73L86.3 87L92.9 73L99.5 87L106.1 73L112.6 87L119.2 73L125.8 87L132.4 73L139 80\"/><path d=\"M181 80L187.6 87L194.2 73L200.8 87L207.4 73L213.9 87L220.5 73L227.1 87L233.7 73L240.3 87L246.9 73L253.5 87L260.1 73L266.6 87L273.2 73L279.8 87L286.4 73L293 80\"/><rect x=\"139\" y=\"59\" width=\"42\" height=\"42\" rx=\"2\" class=\"fill-soft\"/><text x=\"160\" y=\"83\" text-anchor=\"middle\">m</text><path d=\"M146 40L146 111\" class=\"dash\"/><path d=\"M146 47L181 47\" class=\"accent\"/><path d=\"M174.0 50.8L181 47L174.0 43.2\" class=\"accent\"/><text x=\"163\" y=\"36\" text-anchor=\"middle\">x</text><path d=\"M143 95L105 95\" class=\"accent\"/><path d=\"M112.0 91.2L105 95L112.0 98.8\" class=\"accent\"/><path d=\"M181 95L143 95\" class=\"accent\"/><path d=\"M150.0 91.2L143 95L150.0 98.8\" class=\"accent\"/><text x=\"84\" y=\"64\" text-anchor=\"middle\">k</text><text x=\"236\" y=\"64\" text-anchor=\"middle\">k</text>"
  ],
  [
   "Series spring extension divides",
   "solve_new_t_61",
   "A mass m is suspended by two massless springs of stiffness k and 2k connected in series. Find small-oscillation period.",
   "Both springs carry the same force; their extensions add. k_eq=(1/k+1/2k)⁻¹=2k/3. T=2π√(3m/2k).",
   "<path d=\"M102 14L218 14\"/><path d=\"M102 14L96 21\"/><path d=\"M114 14L108 21\"/><path d=\"M126 14L120 21\"/><path d=\"M138 14L132 21\"/><path d=\"M150 14L144 21\"/><path d=\"M162 14L156 21\"/><path d=\"M174 14L168 21\"/><path d=\"M186 14L180 21\"/><path d=\"M198 14L192 21\"/><path d=\"M160 14L151 17.8L169 21.5L151 25.3L169 29.1L151 32.8L169 36.6L151 40.4L169 44.2L151 47.9L169 51.7L151 55.5L169 59.2L160 63\"/><path d=\"M160 63L151 66.8L169 70.5L151 74.3L169 78.1L151 81.8L169 85.6L151 89.4L169 93.2L151 96.9L169 100.7L151 104.5L169 108.2L160 112\"/><rect x=\"142\" y=\"112\" width=\"36\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"160\" y=\"129\" text-anchor=\"middle\">m</text><text x=\"191\" y=\"42\" text-anchor=\"middle\">k</text><text x=\"191\" y=\"89\" text-anchor=\"middle\">2k</text><path d=\"M129 113L129 15\"/><path d=\"M132.8 22.0L129 15L125.2 22.0\"/><path d=\"M129 15L129 113\"/><path d=\"M125.2 106.0L129 113L132.8 106.0\"/><text x=\"114\" y=\"65\" text-anchor=\"middle\">Δl</text>"
  ],
  [
   "Cut a spring into two unequal parts",
   "solve_new_t_62",
   "Uniform spring of stiffness k is cut in length ratio 1:2. Attach the shorter part to mass m. Compare periods with uncut spring.",
   "For same material and coil geometry, stiffness is inverse length. Short piece has k′=3k, hence T_short=T/√3.",
   "<path d=\"M35 45L45 52L55 38L65 52L75 38L85 52L95 38L105 52L115 38L125 52L135 38L145 52L155 38L165 52L175 38L185 52L195 38L205 52L215 38L225 52L235 38L245 52L255 38L265 52L275 38L285 45\"/><path d=\"M285 25L35 25\"/><path d=\"M42.0 21.2L35 25L42.0 28.8\"/><path d=\"M35 25L285 25\"/><path d=\"M278.0 28.8L285 25L278.0 21.2\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\">L</text><path d=\"M118 29L118 61\" class=\"dash\"/><text x=\"76\" y=\"70\" text-anchor=\"middle\">L/3</text><text x=\"199\" y=\"70\" text-anchor=\"middle\">2L/3</text><path d=\"M50 90V138\"/><path d=\"M50 115L57.5 122L64.9 108L72.4 122L79.8 108L87.3 122L94.7 108L102.2 122L109.6 108L117.1 122L124.5 108L132 115\"/><rect x=\"132\" y=\"98\" width=\"38\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"151\" y=\"119\" text-anchor=\"middle\">m</text><text x=\"220\" y=\"115\" text-anchor=\"middle\">k′ = 3k</text>"
  ],
  [
   "Pendulum in accelerating elevator",
   "solve_new_t_63",
   "A simple pendulum of length L hangs in an elevator accelerating downward at g/4. Find its small-angle period.",
   "Effective gravity is g−g/4=3g/4. Therefore T=2π√(4L/3g). If g_eff goes to zero, ordinary pendulum restoring torque vanishes.",
   "<path d=\"M96 17L224 17\"/><path d=\"M96 17L90 24\"/><path d=\"M108 17L102 24\"/><path d=\"M120 17L114 24\"/><path d=\"M132 17L126 24\"/><path d=\"M144 17L138 24\"/><path d=\"M156 17L150 24\"/><path d=\"M168 17L162 24\"/><path d=\"M180 17L174 24\"/><path d=\"M192 17L186 24\"/><path d=\"M204 17L198 24\"/><circle cx=\"160\" cy=\"17\" r=\"3\" fill=\"currentColor\"/><path d=\"M160 17L160 132\" class=\"dash\"/><path d=\"M160 17L203 114\"/><circle cx=\"203\" cy=\"114\" r=\"10\" class=\"fill-soft\"/><path d=\"M249 35L249 91\" class=\"accent\"/><path d=\"M245.2 84.0L249 91L252.8 84.0\" class=\"accent\"/><text x=\"271\" y=\"60\" text-anchor=\"middle\">g/4</text><path d=\"M203 124L203 146\" class=\"accent\"/><path d=\"M199.2 139.0L203 146L206.8 139.0\" class=\"accent\"/><text x=\"244\" y=\"138\" text-anchor=\"middle\">3g/4</text><text x=\"191\" y=\"63\" text-anchor=\"middle\">L</text><path d=\"M175.9 52.6A39 39 0 0 1 160 56\"/>"
  ],
  [
   "Pendulum in horizontally accelerating cart",
   "solve_new_t_64",
   "A pendulum of length L hangs inside a cart accelerating right at √3g. Find the equilibrium deflection and small oscillation period about it.",
   "Effective acceleration is the vector sum of gravity down and pseudo acceleration left. tanθ=√3 so θ=60° left. Magnitude 2g, T=2π√(L/2g).",
   "<path d=\"M94 18L227 18\"/><path d=\"M94 18L88 25\"/><path d=\"M106 18L100 25\"/><path d=\"M118 18L112 25\"/><path d=\"M130 18L124 25\"/><path d=\"M142 18L136 25\"/><path d=\"M154 18L148 25\"/><path d=\"M166 18L160 25\"/><path d=\"M178 18L172 25\"/><path d=\"M190 18L184 25\"/><path d=\"M202 18L196 25\"/><path d=\"M214 18L208 25\"/><circle cx=\"160\" cy=\"18\" r=\"3\" fill=\"currentColor\"/><path d=\"M160 18L160 137\" class=\"dash\"/><path d=\"M160 18L66 72\"/><circle cx=\"66\" cy=\"72\" r=\"8\" class=\"fill-soft\"/><path d=\"M66 72L66 110\" class=\"accent\"/><path d=\"M62.2 103.0L66 110L69.8 103.0\" class=\"accent\"/><text x=\"54\" y=\"115\" text-anchor=\"middle\">g</text><path d=\"M66 72L14 72\" class=\"accent\"/><path d=\"M21.0 68.2L14 72L21.0 75.8\" class=\"accent\"/><text x=\"37\" y=\"62\" text-anchor=\"middle\">a</text><path d=\"M66 72L14 102\" class=\"accent\"/><path d=\"M18.2 95.2L14 102L22.0 101.8\" class=\"accent\"/><text x=\"25\" y=\"119\" text-anchor=\"middle\">g_eff</text><path d=\"M160 49A31 31 0 0 1 133.2 33.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\">60°</text><path d=\"M226 48L294 48\" class=\"accent\"/><path d=\"M287.0 51.8L294 48L287.0 44.2\" class=\"accent\"/><text x=\"260\" y=\"38\" text-anchor=\"middle\">cart a</text>"
  ],
  [
   "Floating cylinder as a vertical oscillator",
   "solve_new_t_65",
   "A rigid cylinder of mass m and cross-sectional area A floats upright in liquid density ρ. Find small vertical oscillation frequency if it stays partly immersed.",
   "A downward displacement x increases submerged volume by Ax. Incremental buoyancy ρgAx is restoring, so k_eff=ρgA and ω=√(ρgA/m).",
   "<path d=\"M24 46V137H296V46\"/><path d=\"M24 73L296 73\"/><rect x=\"127\" y=\"29\" width=\"66\" height=\"85\" rx=\"2\" class=\"fill-soft\"/><path d=\"M127 44L193 44\" class=\"dash\"/><path d=\"M127 129L193 129\" class=\"dash\"/><path d=\"M160 113L160 57\" class=\"accent\"/><path d=\"M163.8 64.0L160 57L156.2 64.0\" class=\"accent\"/><text x=\"208\" y=\"105\" text-anchor=\"middle\">ΔB</text><path d=\"M212 44L212 29\"/><path d=\"M215.8 36.0L212 29L208.2 36.0\"/><path d=\"M212 29L212 44\"/><path d=\"M208.2 37.0L212 44L215.8 37.0\"/><text x=\"229\" y=\"41\" text-anchor=\"middle\">x</text><text x=\"160\" y=\"18\" text-anchor=\"middle\">area A</text>"
  ],
  [
   "U-tube sloshing",
   "solve_new_t_66",
   "An inviscid liquid of density ρ fills a uniform U-tube of cross section A, total liquid column length L. One limb is displaced upward x while the other falls x. Find angular frequency.",
   "Level difference 2x causes pressure head 2ρgx. Restoring force 2ρgAx acts on total mass ρAL, so ω=√(2g/L).",
   "<path d=\"M64 14V112Q64 134 90 134H231Q257 134 257 112V14M87 14V100Q87 112 99 112H224Q234 112 234 100V14\"/><path d=\"M64 57L257 57\" class=\"dash\"/><path d=\"M64 27L87 27\" class=\"accent\"/><path d=\"M234 87L257 87\" class=\"accent\"/><path d=\"M278 87L278 27\"/><path d=\"M281.8 34.0L278 27L274.2 34.0\"/><path d=\"M278 27L278 87\"/><path d=\"M274.2 80.0L278 87L281.8 80.0\"/><text x=\"296\" y=\"59\" text-anchor=\"middle\">2x</text><text x=\"160\" y=\"50\" text-anchor=\"middle\">mean level</text><text x=\"160\" y=\"148\" text-anchor=\"middle\">total length L</text>"
  ],
  [
   "Pendulum with a peg changes period",
   "solve_new_t_67",
   "A pendulum length L swings through small angles. A peg directly below its suspension point at distance 3L/4 catches string on one side, shortening effective length there to L/4. Find full period.",
   "Motion uses half the long pendulum period plus half the short one. T_total=π√(L/g)+π√(L/4g)=(3π/2)√(L/g).",
   "<path d=\"M106 12L214 12\"/><path d=\"M106 12L100 19\"/><path d=\"M118 12L112 19\"/><path d=\"M130 12L124 19\"/><path d=\"M142 12L136 19\"/><path d=\"M154 12L148 19\"/><path d=\"M166 12L160 19\"/><path d=\"M178 12L172 19\"/><path d=\"M190 12L184 19\"/><path d=\"M202 12L196 19\"/><circle cx=\"160\" cy=\"12\" r=\"3\" fill=\"currentColor\"/><path d=\"M160 12L160 140\" class=\"dash\"/><circle cx=\"160\" cy=\"99\" r=\"5\" fill=\"currentColor\"/><path d=\"M160 12L117 128\"/><circle cx=\"117\" cy=\"128\" r=\"7\" class=\"fill-soft\"/><path d=\"M160 99L178 128\"/><circle cx=\"178\" cy=\"128\" r=\"7\" class=\"fill-soft\"/><text x=\"190\" y=\"95\" text-anchor=\"middle\">peg</text><text x=\"101\" y=\"70\" text-anchor=\"middle\">L</text><text x=\"219\" y=\"120\" text-anchor=\"middle\">L/4</text>"
  ],
  [
   "Phase space ellipse fixes amplitude",
   "solve_new_t_68",
   "An oscillator has maximum speed 12 cm/s and maximum acceleration 48 cm/s². Find its amplitude and angular frequency.",
   "v_max=ωA; a_max=ω²A. Their ratio gives ω=4 s⁻¹ and A=v_max/ω=3 cm. The ellipse intercepts on displacement and velocity axes are A and ωA.",
   "<path d=\"M28 76L296 76\"/><path d=\"M289.0 79.8L296 76L289.0 72.2\"/><path d=\"M160 137L160 12\"/><path d=\"M163.8 19.0L160 12L156.2 19.0\"/><ellipse cx=\"160\" cy=\"76\" rx=\"95\" ry=\"47\"/><circle cx=\"160\" cy=\"29\" r=\"3\" fill=\"currentColor\"/><circle cx=\"255\" cy=\"76\" r=\"3\" fill=\"currentColor\"/><text x=\"172\" y=\"22\" text-anchor=\"middle\">12 cm/s</text><text x=\"275\" y=\"65\" text-anchor=\"middle\">A</text><text x=\"297\" y=\"89\" text-anchor=\"middle\">x</text><text x=\"172\" y=\"11\" text-anchor=\"middle\">v</text>"
  ],
  [
   "Potential curvature decides SHM frequency",
   "solve_new_t_69",
   "A particle of mass m is near stable equilibrium in potential U(x)=U₀+ax² with a>0. Find its small-oscillation angular frequency.",
   "Gradient gives F=−dU/dx=−2ax. Thus effective spring constant 2a and ω=√(2a/m). The force points toward the bottom on both sides.",
   "<path d=\"M33 130L297 130\"/><path d=\"M290.0 133.8L297 130L290.0 126.2\"/><path d=\"M33 130L33 13\"/><path d=\"M36.8 20.0L33 13L29.2 20.0\"/><text x=\"297\" y=\"144\" text-anchor=\"middle\">x</text><text x=\"35\" y=\"9\" text-anchor=\"middle\">U</text><path d=\"M61 30Q160 187 259 30\" class=\"accent\"/><path d=\"M160 111L160 130\" class=\"dash\"/><circle cx=\"160\" cy=\"109\" r=\"3\" fill=\"currentColor\"/><path d=\"M111 80L143 80\" class=\"accent\"/><path d=\"M136.0 83.8L143 80L136.0 76.2\" class=\"accent\"/><path d=\"M209 80L177 80\" class=\"accent\"/><path d=\"M184.0 76.2L177 80L184.0 83.8\" class=\"accent\"/><text x=\"160\" y=\"145\" text-anchor=\"middle\">0</text><text x=\"85\" y=\"20\" text-anchor=\"middle\">U₀+ax²</text>"
  ]
 ],
 "Waves and sound": [
  [
   "Echo Doppler: two shifts at a moving wall",
   "solve_new_e_1_0",
   "A fixed source emits frequency f in still air. A wall approaches at speed u (less than sound speed v). What frequency returns to the source?",
   "The wall first receives f(v+u)/v. The reflected wave behaves like a source moving toward the observer at speed u, so multiply again by v/(v−u). Echo f′ = f(v+u)/(v−u).",
   "<rect x=\"224\" y=\"26\" width=\"19\" height=\"97\" rx=\"2\" class=\"fill-soft\"/><path d=\"M221 40L173 40M180.0 36.2L173 40L180.0 43.8\" class=\"accent\"/><path d=\"M45 65L211 65M204.0 68.8L211 65L204.0 61.2\" class=\"accent\"/><path d=\"M214 98L49 98M56.0 94.2L49 98L56.0 101.8\" class=\"accent\"/><circle cx=\"40\" cy=\"81\" r=\"8\"/><text x=\"44\" y=\"113\" text-anchor=\"middle\">source + ear</text><text x=\"140\" y=\"54\" text-anchor=\"middle\">incident f</text><text x=\"137\" y=\"118\" text-anchor=\"middle\">return f′</text><text x=\"188\" y=\"29\" text-anchor=\"middle\">u</text><text x=\"256\" y=\"47\" text-anchor=\"middle\">wall</text>"
  ],
  [
   "Moving source leaves unequal wavefront gaps",
   "solve_new_e_1_1",
   "A source emits sound at 500 Hz while moving at 20 m/s toward a stationary observer; sound speed is 340 m/s. Find the wavelength ahead and the observed frequency.",
   "During one period T, the front advances vT and the source advances uT. Ahead spacing = (v−u)/f = 0.64 m. The observer receives 340/0.64 = 531.25 Hz.",
   "<circle cx=\"124\" cy=\"77\" r=\"13\"/><circle cx=\"122.6\" cy=\"77\" r=\"33\"/><circle cx=\"121.2\" cy=\"77\" r=\"53\"/><circle cx=\"119.8\" cy=\"77\" r=\"73\"/><circle cx=\"125\" cy=\"77\" r=\"4\" class=\"head\"/><path d=\"M125 77L167 77M160.0 80.8L167 77L160.0 73.2\" class=\"accent\"/><circle cx=\"280\" cy=\"77\" r=\"4\"/><text x=\"151\" y=\"65\" text-anchor=\"middle\">u</text><text x=\"280\" y=\"97\" text-anchor=\"middle\">ear</text><text x=\"139\" y=\"148\" text-anchor=\"middle\">centres shift left</text><path d=\"M155.6 77L174.2 77\" class=\"dash\"/><text x=\"192\" y=\"130\" text-anchor=\"middle\">λ ahead</text>"
  ],
  [
   "Wind changes wavelength before frequency",
   "solve_new_e_1_2",
   "A stationary 340 Hz source and observer lie along a wind of speed 20 m/s. Speed of sound relative to air is 340 m/s. What wavelength reaches the downstream observer?",
   "Use ground-frame propagation speed 360 m/s. Stationary source emits one crest per period and stationary observer receives the same rate. λ = 360/340 = 18/17 m.",
   "<path d=\"M80 42Q92 75 80 110\"/><path d=\"M120 42Q132 75 120 110\"/><path d=\"M160 42Q172 75 160 110\"/><path d=\"M200 42Q212 75 200 110\"/><circle cx=\"37\" cy=\"76\" r=\"6\"/><circle cx=\"265\" cy=\"76\" r=\"6\"/><path d=\"M53 23L250 23M243.0 26.8L250 23L243.0 19.2\" class=\"accent\"/><path d=\"M120 120L160 120\" class=\"dash\"/><text x=\"155\" y=\"14\" text-anchor=\"middle\">wind 20</text><text x=\"38\" y=\"98\" text-anchor=\"middle\">source</text><text x=\"265\" y=\"98\" text-anchor=\"middle\">ear</text><text x=\"140\" y=\"138\" text-anchor=\"middle\">λ</text>"
  ],
  [
   "String junction: reflected pulse sign",
   "solve_new_e_1_3",
   "A positive pulse travels from a light string into a heavier string across a junction; tension is equal. Which way does the reflected pulse point?",
   "Wave speed drops in the heavier string. The displacement reflection coefficient is (v₂−v₁)/(v₂+v₁), negative here. The reflection inverts while the transmitted displacement is upright.",
   "<path d=\"M18 76H58Q78 76 89 46Q100 76 120 76H170\"/><path d=\"M170 76H302\" class=\"accent\"/><path d=\"M170 20L170 125\" class=\"dash\"/><path d=\"M88 30L145 30M138.0 33.8L145 30L138.0 26.2\" class=\"accent\"/><path d=\"M25 115H51Q67 115 77 138Q87 115 104 115H138\" class=\"accent\"/><path d=\"M194 115H215Q229 115 238 96Q247 115 262 115H297\" class=\"accent\"/><text x=\"77\" y=\"16\" text-anchor=\"middle\">light</text><text x=\"249\" y=\"16\" text-anchor=\"middle\">heavy</text><text x=\"88\" y=\"104\" text-anchor=\"middle\">reflected</text><text x=\"258\" y=\"104\" text-anchor=\"middle\">transmitted</text>"
  ],
  [
   "Open and closed pipes share selected harmonics",
   "solve_new_e_1_4",
   "An open pipe has length 60 cm. A closed pipe has length 45 cm. What is their lowest common resonant frequency if v = 360 m/s?",
   "Open pipe fundamental = 300 Hz; closed pipe fundamental = 200 Hz with only odd multiples. 300n = 200(2m−1). For n=2, m=2 both give 600 Hz. Compare length by quarter-wave segments.",
   "<path d=\"M30 20H290M30 75H290\"/><path d=\"M30.0 25.0L33.3 25.1L36.5 25.3L39.8 25.6L43.0 26.1L46.3 26.8L49.5 27.5L52.8 28.4L56.0 29.4L59.3 30.5L62.5 31.7L65.8 33.1L69.0 34.5L72.3 36.0L75.5 37.6L78.8 39.2L82.0 40.9L85.3 42.6L88.5 44.4L91.8 46.2L95.0 48.0L98.3 49.8L101.5 51.6L104.8 53.4L108.0 55.1L111.3 56.8L114.5 58.4L117.8 60.0L121.0 61.5L124.3 62.9L127.5 64.3L130.8 65.5L134.0 66.6L137.3 67.6L140.5 68.5L143.8 69.2L147.0 69.9L150.3 70.4L153.5 70.7L156.8 70.9L160.0 71.0L163.3 70.9L166.5 70.7L169.8 70.4L173.0 69.9L176.3 69.2L179.5 68.5L182.8 67.6L186.0 66.6L189.3 65.5L192.5 64.3L195.8 62.9L199.0 61.5L202.3 60.0L205.5 58.4L208.8 56.8L212.0 55.1L215.3 53.4L218.5 51.6L221.8 49.8L225.0 48.0L228.3 46.2L231.5 44.4L234.8 42.6L238.0 40.9L241.3 39.2L244.5 37.6L247.8 36.0L251.0 34.5L254.3 33.1L257.5 31.7L260.8 30.5L264.0 29.4L267.3 28.4L270.5 27.5L273.8 26.8L277.0 26.1L280.3 25.6L283.5 25.3L286.8 25.1L290.0 25.0\" class=\"accent\"/><path d=\"M30 92H225M30 132H225M225 92V132\"/><path d=\"M30.0 97.0L32.4 97.0L34.9 97.1L37.3 97.2L39.8 97.4L42.2 97.6L44.6 97.9L47.1 98.3L49.5 98.6L51.9 99.1L54.4 99.5L56.8 100.0L59.3 100.6L61.7 101.2L64.1 101.8L66.6 102.5L69.0 103.2L71.4 103.9L73.9 104.7L76.3 105.5L78.8 106.3L81.2 107.1L83.6 107.9L86.1 108.8L88.5 109.7L90.9 110.5L93.4 111.4L95.8 112.3L98.3 113.2L100.7 114.1L103.1 114.9L105.6 115.8L108.0 116.6L110.4 117.5L112.9 118.3L115.3 119.1L117.8 119.8L120.2 120.6L122.6 121.3L125.1 122.0L127.5 122.6L129.9 123.2L132.4 123.8L134.8 124.3L137.3 124.8L139.7 125.2L142.1 125.6L144.6 126.0L147.0 126.3L149.4 126.5L151.9 126.7L154.3 126.9L156.8 127.0L159.2 127.0L161.6 127.0L164.1 126.9L166.5 126.8L168.9 126.7L171.4 126.4L173.8 126.2L176.3 125.9L178.7 125.5L181.1 125.1L183.6 124.6L186.0 124.1L188.4 123.6L190.9 123.0L193.3 122.4L195.8 121.7L198.2 121.1L200.6 120.3L203.1 119.6L205.5 118.8L207.9 118.0L210.4 117.2L212.8 116.4L215.3 115.5L217.7 114.6L220.1 113.8L222.6 112.9L225.0 112.0\" class=\"accent\"/><text x=\"160\" y=\"13\" text-anchor=\"middle\">open: 2nd harmonic</text><text x=\"123\" y=\"87\" text-anchor=\"middle\">closed: 3rd harmonic</text><text x=\"262\" y=\"104\" text-anchor=\"middle\">closed</text><text x=\"259\" y=\"120\" text-anchor=\"middle\">end</text>"
  ],
  [
   "Sound intensity levels from unequal sources",
   "solve_new_e_1_5",
   "At one location incoherent sources produce levels 60 dB and 70 dB. Find their combined level.",
   "Use intensity bars on the linear scale. I₆₀=10⁶I₀, I₇₀=10⁷I₀. I=1.1×10⁷I₀, so level = 70+10 log₁₀(1.1) ≈ 70.41 dB.",
   "<path d=\"M35 120L302 120M295.0 123.8L302 120L295.0 116.2\"/><path d=\"M35 120L35 14M38.8 21.0L35 14L31.2 21.0\"/><rect x=\"61\" y=\"110\" width=\"48\" height=\"10\" rx=\"2\" class=\"fill-soft\"/><rect x=\"137\" y=\"30\" width=\"48\" height=\"90\" rx=\"2\" class=\"fill-soft\"/><rect x=\"214\" y=\"20\" width=\"48\" height=\"100\" rx=\"2\"/><text x=\"85\" y=\"136\" text-anchor=\"middle\">60 dB</text><text x=\"161\" y=\"136\" text-anchor=\"middle\">70 dB</text><text x=\"238\" y=\"136\" text-anchor=\"middle\">sum</text><text x=\"85\" y=\"103\" text-anchor=\"middle\">1</text><text x=\"161\" y=\"24\" text-anchor=\"middle\">10</text><text x=\"238\" y=\"14\" text-anchor=\"middle\">11</text><text x=\"16\" y=\"78\" text-anchor=\"middle\">I</text>"
  ],
  [
   "Node antinode phase across adjacent loops",
   "solve_new_e_1_6",
   "Two points on a standing string lie on opposite sides of one node, each λ/8 from it. When p is at maximum positive displacement, where is q?",
   "The signs of sin(kx) reverse across the node. Equal distances give equal amplitude magnitudes and phase difference π. Thus q is at its own maximum negative displacement.",
   "<path d=\"M23 75L297 75\" class=\"dash\"/><path d=\"M23.0 75.0L26.4 71.2L29.9 67.3L33.3 63.6L36.7 59.9L40.1 56.2L43.5 52.8L47.0 49.4L50.4 46.2L53.8 43.2L57.3 40.4L60.7 37.7L64.1 35.4L67.5 33.2L71.0 31.3L74.4 29.7L77.8 28.4L81.2 27.4L84.7 26.6L88.1 26.2L91.5 26.0L94.9 26.2L98.3 26.6L101.8 27.4L105.2 28.4L108.6 29.7L112.0 31.3L115.5 33.2L118.9 35.4L122.3 37.7L125.8 40.4L129.2 43.2L132.6 46.2L136.0 49.4L139.4 52.8L142.9 56.2L146.3 59.9L149.7 63.6L153.2 67.3L156.6 71.2L160.0 75.0L163.4 78.8L166.8 82.7L170.3 86.4L173.7 90.1L177.1 93.8L180.6 97.2L184.0 100.6L187.4 103.8L190.8 106.8L194.3 109.6L197.7 112.3L201.1 114.6L204.5 116.8L207.9 118.7L211.4 120.3L214.8 121.6L218.2 122.6L221.7 123.4L225.1 123.8L228.5 124.0L231.9 123.8L235.3 123.4L238.8 122.6L242.2 121.6L245.6 120.3L249.1 118.7L252.5 116.8L255.9 114.6L259.3 112.3L262.8 109.6L266.2 106.8L269.6 103.8L273.0 100.6L276.4 97.2L279.9 93.8L283.3 90.1L286.7 86.4L290.1 82.7L293.6 78.8L297.0 75.0\" class=\"accent\"/><path d=\"M23.0 75.0L26.4 78.8L29.9 82.7L33.3 86.4L36.7 90.1L40.1 93.8L43.5 97.2L47.0 100.6L50.4 103.8L53.8 106.8L57.3 109.6L60.7 112.3L64.1 114.6L67.5 116.8L71.0 118.7L74.4 120.3L77.8 121.6L81.2 122.6L84.7 123.4L88.1 123.8L91.5 124.0L94.9 123.8L98.3 123.4L101.8 122.6L105.2 121.6L108.6 120.3L112.0 118.7L115.5 116.8L118.9 114.6L122.3 112.3L125.8 109.6L129.2 106.8L132.6 103.8L136.0 100.6L139.4 97.2L142.9 93.8L146.3 90.1L149.7 86.4L153.2 82.7L156.6 78.8L160.0 75.0L163.4 71.2L166.8 67.3L170.3 63.6L173.7 59.9L177.1 56.2L180.6 52.8L184.0 49.4L187.4 46.2L190.8 43.2L194.3 40.4L197.7 37.7L201.1 35.4L204.5 33.2L207.9 31.3L211.4 29.7L214.8 28.4L218.2 27.4L221.7 26.6L225.1 26.2L228.5 26.0L231.9 26.2L235.3 26.6L238.8 27.4L242.2 28.4L245.6 29.7L249.1 31.3L252.5 33.2L255.9 35.4L259.3 37.7L262.8 40.4L266.2 43.2L269.6 46.2L273.0 49.4L276.4 52.8L279.9 56.2L283.3 59.9L286.7 63.6L290.1 67.3L293.6 71.2L297.0 75.0\" class=\"dash\"/><circle cx=\"23\" cy=\"75\" r=\"2.4\" class=\"head\"/><circle cx=\"160\" cy=\"75\" r=\"2.4\" class=\"head\"/><circle cx=\"297\" cy=\"75\" r=\"2.4\" class=\"head\"/><path d=\"M126 75L126 40\" class=\"dash\"/><path d=\"M194 75L194 110\" class=\"dash\"/><circle cx=\"126\" cy=\"40\" r=\"2.4\" class=\"head\"/><circle cx=\"194\" cy=\"110\" r=\"2.4\" class=\"head\"/><text x=\"126\" y=\"27\" text-anchor=\"middle\">p</text><text x=\"194\" y=\"127\" text-anchor=\"middle\">q</text><text x=\"160\" y=\"93\" text-anchor=\"middle\">node</text>"
  ],
  [
   "Two sound paths: move one reflector",
   "solve_new_e_1_7",
   "An interferometer has a direct path and a reflected path. Moving the reflector away by x increases the reflected path by 2x. Starting from a maximum, find the smallest x for a minimum.",
   "The extra path is twice the motion because the wave travels to and from the reflector. Minimum requires added λ/2, so x=λ/4.",
   "<circle cx=\"35\" cy=\"75\" r=\"6\"/><circle cx=\"35\" cy=\"112\" r=\"6\"/><path d=\"M41 75H241V112H41\" class=\"accent\"/><rect x=\"242\" y=\"60\" width=\"10\" height=\"64\" rx=\"2\" class=\"fill-soft\"/><rect x=\"268\" y=\"60\" width=\"10\" height=\"64\" rx=\"2\" class=\"dash\"/><path d=\"M254 43L276 43M269.0 46.8L276 43L269.0 39.2\" class=\"accent\"/><path d=\"M140 75L178 75M171.0 78.8L178 75L171.0 71.2\" class=\"accent\"/><path d=\"M178 112L140 112M147.0 108.2L140 112L147.0 115.8\" class=\"accent\"/><text x=\"35\" y=\"62\" text-anchor=\"middle\">send</text><text x=\"35\" y=\"132\" text-anchor=\"middle\">receive</text><text x=\"265\" y=\"34\" text-anchor=\"middle\">x</text><text x=\"145\" y=\"64\" text-anchor=\"middle\">out</text><text x=\"145\" y=\"132\" text-anchor=\"middle\">back</text>"
  ],
  [
   "Harmonics and plucking position",
   "solve_new_e_1_8",
   "A string fixed at both ends is plucked exactly at one-third of its length. Which harmonics are absent in the ideal model?",
   "Any mode having a node where the string is plucked has zero contribution from a point excitation there. sin(nπ/3)=0 gives n=3,6,9,… .",
   "<path d=\"M28 80L292 80\" class=\"dash\"/><path d=\"M28.0 80.0L31.3 74.7L34.6 69.5L37.9 64.4L41.2 59.6L44.5 55.0L47.8 50.8L51.1 47.0L54.4 43.6L57.7 40.7L61.0 38.4L64.3 36.7L67.6 35.6L70.9 35.0L74.2 35.1L77.5 35.9L80.8 37.2L84.1 39.1L87.4 41.6L90.7 44.7L94.0 48.2L97.3 52.1L100.6 56.5L103.9 61.2L107.2 66.1L110.5 71.2L113.8 76.5L117.1 81.8L120.4 87.0L123.7 92.2L127.0 97.2L130.3 102.0L133.6 106.5L136.9 110.5L140.2 114.2L143.5 117.4L146.8 120.1L150.1 122.2L153.4 123.8L156.7 124.7L160.0 125.0L163.3 124.7L166.6 123.8L169.9 122.2L173.2 120.1L176.5 117.4L179.8 114.2L183.1 110.5L186.4 106.5L189.7 102.0L193.0 97.2L196.3 92.2L199.6 87.0L202.9 81.8L206.2 76.5L209.5 71.2L212.8 66.1L216.1 61.2L219.4 56.5L222.7 52.1L226.0 48.2L229.3 44.7L232.6 41.6L235.9 39.1L239.2 37.2L242.5 35.9L245.8 35.1L249.1 35.0L252.4 35.6L255.7 36.7L259.0 38.4L262.3 40.7L265.6 43.6L268.9 47.0L272.2 50.8L275.5 55.0L278.8 59.6L282.1 64.4L285.4 69.5L288.7 74.7L292.0 80.0\" class=\"accent\"/><path d=\"M116 22L116 135\" class=\"dash\"/><circle cx=\"28\" cy=\"80\" r=\"2.4\" class=\"head\"/><circle cx=\"116\" cy=\"80\" r=\"2.4\" class=\"head\"/><circle cx=\"204\" cy=\"80\" r=\"2.4\" class=\"head\"/><circle cx=\"292\" cy=\"80\" r=\"2.4\" class=\"head\"/><path d=\"M116 17L116 65M112.2 58.0L116 65L119.8 58.0\" class=\"accent\"/><text x=\"116\" y=\"12\" text-anchor=\"middle\">pluck at L/3</text><text x=\"160\" y=\"141\" text-anchor=\"middle\">third harmonic: node at pluck</text>"
  ],
  [
   "Stretch a string at constant tension",
   "solve_new_e_1_9",
   "A string of mass M and length L vibrates in its fundamental. It is stretched to 4L while tension is maintained by an external system. What is the frequency ratio?",
   "Mass remains M so μ becomes μ/4 and v doubles. Fundamental f=v/(2L); length quadruples, so f′/f=2/4=1/2.",
   "<path d=\"M26 40L92 40\"/><path d=\"M26.0 40.0L26.8 39.1L27.6 38.1L28.5 37.2L29.3 36.2L30.1 35.3L30.9 34.4L31.8 33.5L32.6 32.6L33.4 31.7L34.3 30.8L35.1 30.0L35.9 29.1L36.7 28.3L37.5 27.5L38.4 26.7L39.2 25.9L40.0 25.1L40.9 24.4L41.7 23.7L42.5 23.0L43.3 22.4L44.1 21.8L45.0 21.2L45.8 20.6L46.6 20.0L47.5 19.5L48.3 19.1L49.1 18.6L49.9 18.2L50.8 17.8L51.6 17.5L52.4 17.2L53.2 16.9L54.0 16.7L54.9 16.5L55.7 16.3L56.5 16.2L57.4 16.1L58.2 16.0L59.0 16.0L59.8 16.0L60.6 16.1L61.5 16.2L62.3 16.3L63.1 16.5L64.0 16.7L64.8 16.9L65.6 17.2L66.4 17.5L67.3 17.8L68.1 18.2L68.9 18.6L69.7 19.1L70.5 19.5L71.4 20.0L72.2 20.6L73.0 21.2L73.8 21.8L74.7 22.4L75.5 23.0L76.3 23.7L77.2 24.4L78.0 25.1L78.8 25.9L79.6 26.7L80.5 27.5L81.3 28.3L82.1 29.1L82.9 30.0L83.8 30.8L84.6 31.7L85.4 32.6L86.2 33.5L87.0 34.4L87.9 35.3L88.7 36.2L89.5 37.2L90.3 38.1L91.2 39.1L92.0 40.0\" class=\"accent\"/><path d=\"M26 106L290 106\"/><path d=\"M26.0 106.0L29.3 105.0L32.6 104.0L35.9 103.1L39.2 102.1L42.5 101.1L45.8 100.2L49.1 99.2L52.4 98.3L55.7 97.3L59.0 96.4L62.3 95.5L65.6 94.7L68.9 93.8L72.2 92.9L75.5 92.1L78.8 91.3L82.1 90.5L85.4 89.8L88.7 89.0L92.0 88.3L95.3 87.6L98.6 87.0L101.9 86.4L105.2 85.8L108.5 85.2L111.8 84.7L115.1 84.2L118.4 83.7L121.7 83.3L125.0 82.9L128.3 82.5L131.6 82.2L134.9 81.9L138.2 81.7L141.5 81.5L144.8 81.3L148.1 81.2L151.4 81.1L154.7 81.0L158.0 81.0L161.3 81.0L164.6 81.1L167.9 81.2L171.2 81.3L174.5 81.5L177.8 81.7L181.1 81.9L184.4 82.2L187.7 82.5L191.0 82.9L194.3 83.3L197.6 83.7L200.9 84.2L204.2 84.7L207.5 85.2L210.8 85.8L214.1 86.4L217.4 87.0L220.7 87.6L224.0 88.3L227.3 89.0L230.6 89.8L233.9 90.5L237.2 91.3L240.5 92.1L243.8 92.9L247.1 93.8L250.4 94.7L253.7 95.5L257.0 96.4L260.3 97.3L263.6 98.3L266.9 99.2L270.2 100.2L273.5 101.1L276.8 102.1L280.1 103.1L283.4 104.0L286.7 105.0L290.0 106.0\" class=\"accent\"/><text x=\"59\" y=\"69\" text-anchor=\"middle\">L</text><text x=\"159\" y=\"137\" text-anchor=\"middle\">4L</text><text x=\"203\" y=\"35\" text-anchor=\"middle\">same M, same T</text><text x=\"202\" y=\"53\" text-anchor=\"middle\">μ becomes μ/4</text>"
  ]
 ],
 "Electric charge, field and potential": [
  [
   "Zero field outside an unlike-charge pair",
   "solve_new_e_2_0",
   "Charges +4q and −q are separated by d. Locate the point of zero electric field on their line.",
   "Between unlike charges both fields point right. Beyond −q, equate 4q/(d+x)²=q/x², giving d+x=2x and x=d beyond −q.",
   "<circle cx=\"36\" cy=\"78\" r=\"8\"/><circle cx=\"151\" cy=\"78\" r=\"7\"/><circle cx=\"266\" cy=\"78\" r=\"2.4\" class=\"head\"/><path d=\"M36 78L266 78\" class=\"dash\"/><path d=\"M266 60L308 60M301.0 63.8L308 60L301.0 56.2\" class=\"accent\"/><path d=\"M266 96L224 96M231.0 92.2L224 96L231.0 99.8\" class=\"accent\"/><text x=\"36\" y=\"58\" text-anchor=\"middle\">+4q</text><text x=\"151\" y=\"58\" text-anchor=\"middle\">−q</text><text x=\"94\" y=\"96\" text-anchor=\"middle\">d</text><text x=\"208\" y=\"122\" text-anchor=\"middle\">x=d</text><text x=\"289\" y=\"49\" text-anchor=\"middle\">E+</text><text x=\"244\" y=\"112\" text-anchor=\"middle\">E−</text>"
  ],
  [
   "Charge ring to disk by stacking radii",
   "solve_new_e_2_1",
   "A uniformly charged thin annulus has radii a and b (a<b), surface density σ. Find its axial electric field a distance z>0 above the centre.",
   "Subtract concentric disk fields or integrate rings dQ=2πσr dr. E_z=σz/(2ε₀)[1/√(z²+a²)−1/√(z²+b²)].",
   "<path d=\"M26 105a116 35 0 1 0 232 0a116 35 0 1 0 -232 0M78 105a64 19 0 1 1 128 0a64 19 0 1 1 -128 0\"/><path d=\"M142 105L142 28\" class=\"dash\"/><circle cx=\"142\" cy=\"28\" r=\"2.4\" class=\"head\"/><circle cx=\"142\" cy=\"105\" r=\"2.4\" class=\"head\"/><path d=\"M142 28L142 9M145.8 16.0L142 9L138.2 16.0\" class=\"accent\"/><path d=\"M142 105L206 105\"/><path d=\"M142 110L258 110\"/><text x=\"158\" y=\"65\" text-anchor=\"middle\">z</text><text x=\"177\" y=\"99\" text-anchor=\"middle\">a</text><text x=\"235\" y=\"125\" text-anchor=\"middle\">b</text><text x=\"218\" y=\"25\" text-anchor=\"middle\">axis P</text>"
  ],
  [
   "Symmetric finite rod: end angles",
   "solve_new_e_2_2",
   "A rod of length 2a carries uniform positive linear density λ. Find electric field at P on its perpendicular bisector, distance b from midpoint.",
   "Horizontal components cancel. Integrating the vertical components gives E=2kλ sinθ/b, where tanθ=a/b. Hence E=2kλa/(b√(a²+b²)), upward.",
   "<path d=\"M36 122L284 122\" class=\"accent\"/><circle cx=\"160\" cy=\"37\" r=\"2.4\" class=\"head\"/><circle cx=\"160\" cy=\"122\" r=\"2.4\" class=\"head\"/><path d=\"M160 37L160 122\" class=\"dash\"/><path d=\"M160 37L36 122\" class=\"dash\"/><path d=\"M160 37L284 122\" class=\"dash\"/><path d=\"M160 67Q137 67 135 54\"/><path d=\"M160 37L160 10M163.8 17.0L160 10L156.2 17.0\" class=\"accent\"/><text x=\"148\" y=\"90\" text-anchor=\"middle\">b</text><text x=\"98\" y=\"141\" text-anchor=\"middle\">a</text><text x=\"222\" y=\"141\" text-anchor=\"middle\">a</text><text x=\"136\" y=\"77\" text-anchor=\"middle\">θ</text><text x=\"173\" y=\"33\" text-anchor=\"middle\">P</text>"
  ],
  [
   "Flux through curved hemisphere by closure",
   "solve_new_e_2_3",
   "A uniform electric field E points vertically upward. A hemisphere bulges upward from a horizontal circular base of radius R. Find flux through its curved surface.",
   "Close it with a flat disk. No enclosed charge gives total flux zero. Disk outward normal points down, flux −EπR². Curved flux is +EπR².",
   "<path d=\"M43 111A117 86 0 0 1 277 111M43 111Q160 142 277 111M43 111Q160 80 277 111\"/><path d=\"M160 114L160 144M156.2 137.0L160 144L163.8 137.0\" class=\"accent\"/><path d=\"M95 73L95 18M98.8 25.0L95 18L91.2 25.0\" class=\"accent\"/><path d=\"M160 65L160 10M163.8 17.0L160 10L156.2 17.0\" class=\"accent\"/><path d=\"M225 73L225 18M228.8 25.0L225 18L221.2 25.0\" class=\"accent\"/><path d=\"M160 111L277 111\" class=\"dash\"/><text x=\"174\" y=\"100\" text-anchor=\"middle\">R</text><text x=\"179\" y=\"140\" text-anchor=\"middle\">n disk</text><text x=\"56\" y=\"22\" text-anchor=\"middle\">E</text>"
  ],
  [
   "Spherical shell potential has a plateau",
   "solve_new_e_2_4",
   "A shell of radius R bears charge Q>0. How much work does an external agent do moving a test charge q slowly from r=R/2 to r=2R?",
   "Inside the shell V=kQ/R, including r=R/2. At r=2R, V=kQ/(2R). W_ext=qΔV=−kQq/(2R). No radial field inside.",
   "<path d=\"M30 126L302 126M295.0 129.8L302 126L295.0 122.2\"/><path d=\"M30 126L30 14M33.8 21.0L30 14L26.2 21.0\"/><path d=\"M30 35H126\" class=\"accent\"/><path d=\"M126.00 35.00L128.10 36.95L130.20 38.81L132.30 40.60L134.40 42.32L136.50 43.97L138.60 45.56L140.70 47.08L142.80 48.55L144.90 49.97L147.00 51.33L149.10 52.65L151.20 53.92L153.30 55.15L155.40 56.33L157.50 57.48L159.60 58.59L161.70 59.67L163.80 60.71L165.90 61.72L168.00 62.70L170.10 63.64L172.20 64.57L174.30 65.46L176.40 66.33L178.50 67.17L180.60 67.99L182.70 68.79L184.80 69.57L186.90 70.32L189.00 71.06L191.10 71.77L193.20 72.47L195.30 73.15L197.40 73.81L199.50 74.46L201.60 75.09L203.70 75.71L205.80 76.31L207.90 76.89L210.00 77.47L212.10 78.03L214.20 78.57L216.30 79.11L218.40 79.63L220.50 80.14L222.60 80.64L224.70 81.13L226.80 81.61L228.90 82.08L231.00 82.54L233.10 82.99L235.20 83.43L237.30 83.86L239.40 84.28L241.50 84.70L243.60 85.10L245.70 85.50L247.80 85.89L249.90 86.27L252.00 86.65L254.10 87.02L256.20 87.38L258.30 87.73L260.40 88.08L262.50 88.43L264.60 88.76L266.70 89.09L268.80 89.42L270.90 89.74L273.00 90.05L275.10 90.36L277.20 90.66L279.30 90.96L281.40 91.25L283.50 91.54L285.60 91.82L287.70 92.10L289.80 92.37L291.90 92.64L294.00 92.91\" class=\"accent\"/><path d=\"M126 35L126 126\" class=\"dash\"/><path d=\"M222 80.5L222 126\" class=\"dash\"/><circle cx=\"78\" cy=\"35\" r=\"2.4\" class=\"head\"/><circle cx=\"222\" cy=\"80.5\" r=\"2.4\" class=\"head\"/><text x=\"80\" y=\"24\" text-anchor=\"middle\">kQ/R</text><text x=\"78\" y=\"141\" text-anchor=\"middle\">R/2</text><text x=\"126\" y=\"141\" text-anchor=\"middle\">R</text><text x=\"222\" y=\"141\" text-anchor=\"middle\">2R</text><text x=\"298\" y=\"140\" text-anchor=\"middle\">r</text><text x=\"18\" y=\"30\" text-anchor=\"middle\">V</text>"
  ],
  [
   "Conductor cavity charges by Gauss surfaces",
   "solve_new_e_2_5",
   "A conducting shell has net charge +3q and a point charge −2q inside its cavity, without contact. Find total charge on inner and outer surfaces.",
   "A closed Gaussian surface wholly in metal encloses zero net charge, so inner surface carries +2q. Shell total +3q means outer surface +q.",
   "<circle cx=\"160\" cy=\"77\" r=\"65\" class=\"fill-soft\"/><circle cx=\"160\" cy=\"77\" r=\"37\"/><circle cx=\"160\" cy=\"77\" r=\"47\" class=\"dash\"/><circle cx=\"143\" cy=\"73\" r=\"2.4\" class=\"head\"/><text x=\"133\" y=\"67\" text-anchor=\"middle\">−2q</text><text x=\"137\" y=\"24\" text-anchor=\"middle\">metal</text><text x=\"248\" y=\"80\" text-anchor=\"middle\">outer +q</text><text x=\"65\" y=\"56\" text-anchor=\"middle\">inner +2q</text><path d=\"M208 77L228 77\"/><path d=\"M98 55L129 64\"/>"
  ],
  [
   "Field components add while potential cancels",
   "solve_new_e_2_6",
   "Charges +q and −q lie at x=−a and x=+a. Find potential and field at P on perpendicular bisector, height b.",
   "Distances are equal r=√(a²+b²), so V=0. Vertical field components cancel while horizontal components add toward −q: E=2kqa/(a²+b²)^(3/2), along +x.",
   "<circle cx=\"73\" cy=\"113\" r=\"2.4\" class=\"head\"/><circle cx=\"247\" cy=\"113\" r=\"2.4\" class=\"head\"/><circle cx=\"160\" cy=\"41\" r=\"2.4\" class=\"head\"/><path d=\"M73 113L160 41\" class=\"dash\"/><path d=\"M247 113L160 41\" class=\"dash\"/><path d=\"M160 41L160 113\" class=\"dash\"/><path d=\"M160 41L204 10M200.5 17.2L204 10L196.1 10.9\" class=\"accent\"/><path d=\"M160 41L204 72M196.1 71.1L204 72L200.5 64.8\" class=\"accent\"/><path d=\"M160 41L242 41M235.0 44.8L242 41L235.0 37.2\" class=\"accent\"/><text x=\"73\" y=\"132\" text-anchor=\"middle\">+q</text><text x=\"247\" y=\"132\" text-anchor=\"middle\">−q</text><text x=\"143\" y=\"80\" text-anchor=\"middle\">b</text><text x=\"116\" y=\"108\" text-anchor=\"middle\">a</text><text x=\"204\" y=\"108\" text-anchor=\"middle\">a</text><text x=\"255\" y=\"27\" text-anchor=\"middle\">net E</text>"
  ],
  [
   "Three nested regions around a charged sphere",
   "solve_new_e_2_7",
   "A nonconducting sphere of radius R has uniform volume charge density ρ. Compare E at R/2 and 2R.",
   "For r<R, enclosed charge ∝r³ and E∝r. Outside E∝1/r². E(R/2)=E(R)/2, E(2R)=E(R)/4. Ratio=2.",
   "<path d=\"M30 125L302 125M295.0 128.8L302 125L295.0 121.2\"/><path d=\"M30 125L30 14M33.8 21.0L30 14L26.2 21.0\"/><path d=\"M30 125L123 29\" class=\"accent\"/><path d=\"M123.00 29.00L125.04 33.07L127.08 36.89L129.11 40.48L131.15 43.85L133.19 47.02L135.22 50.01L137.26 52.83L139.30 55.50L141.34 58.02L143.38 60.40L145.41 62.67L147.45 64.81L149.49 66.84L151.53 68.78L153.56 70.62L155.60 72.37L157.64 74.03L159.68 75.62L161.71 77.14L163.75 78.59L165.79 79.97L167.82 81.29L169.86 82.55L171.90 83.76L173.94 84.92L175.97 86.03L178.01 87.10L180.05 88.12L182.09 89.10L184.13 90.05L186.16 90.95L188.20 91.82L190.24 92.66L192.28 93.47L194.31 94.25L196.35 95.00L198.39 95.72L200.43 96.41L202.46 97.08L204.50 97.73L206.54 98.36L208.57 98.96L210.61 99.55L212.65 100.11L214.69 100.66L216.72 101.19L218.76 101.70L220.80 102.19L222.84 102.67L224.88 103.14L226.91 103.59L228.95 104.02L230.99 104.45L233.03 104.86L235.06 105.25L237.10 105.64L239.14 106.02L241.18 106.38L243.21 106.74L245.25 107.08L247.29 107.41L249.32 107.74L251.36 108.06L253.40 108.36L255.44 108.66L257.48 108.95L259.51 109.24L261.55 109.51L263.59 109.78L265.63 110.04L267.66 110.30L269.70 110.55L271.74 110.79L273.77 111.03L275.81 111.26L277.85 111.48L279.89 111.70L281.93 111.92L283.96 112.13L286.00 112.33\" class=\"accent\"/><path d=\"M123 29L123 125\" class=\"dash\"/><path d=\"M76.5 77L76.5 125\" class=\"dash\"/><path d=\"M216 101L216 125\" class=\"dash\"/><circle cx=\"76.5\" cy=\"77\" r=\"2.4\" class=\"head\"/><circle cx=\"123\" cy=\"29\" r=\"2.4\" class=\"head\"/><circle cx=\"216\" cy=\"101\" r=\"2.4\" class=\"head\"/><text x=\"76.5\" y=\"141\" text-anchor=\"middle\">R/2</text><text x=\"123\" y=\"141\" text-anchor=\"middle\">R</text><text x=\"216\" y=\"141\" text-anchor=\"middle\">2R</text><text x=\"22\" y=\"15\" text-anchor=\"middle\">E</text><text x=\"296\" y=\"141\" text-anchor=\"middle\">r</text>"
  ],
  [
   "Connect far-apart charged metal spheres",
   "solve_new_e_2_8",
   "Two conducting spheres far apart have radii R and 2R and carry charges 6q and zero. They are joined briefly by a thin wire. Find the final charge on each.",
   "Equal potential gives Q₁/R=Q₂/(2R). Charge is conserved, Q₁+Q₂=6q. Thus Q₁=2q and Q₂=4q; larger radius has larger charge.",
   "<circle cx=\"69\" cy=\"76\" r=\"26\"/><circle cx=\"223\" cy=\"76\" r=\"52\"/><path d=\"M95 76L171 76\"/><path d=\"M111 60L157 60M150.0 63.8L157 60L150.0 56.2\" class=\"accent\"/><text x=\"69\" y=\"77\" text-anchor=\"middle\">2q</text><text x=\"223\" y=\"77\" text-anchor=\"middle\">4q</text><text x=\"69\" y=\"124\" text-anchor=\"middle\">R</text><text x=\"223\" y=\"137\" text-anchor=\"middle\">2R</text><text x=\"133\" y=\"48\" text-anchor=\"middle\">flow</text>"
  ],
  [
   "Field from a charged sheet with circular hole",
   "solve_new_e_2_9",
   "An infinite insulating sheet carries uniform +σ except for a circular hole of radius a. Find E along its axis at height z>0.",
   "Superpose full sheet and a disk of −σ. E=σ/(2ε₀)−σ/(2ε₀)(1−z/√(z²+a²))=σz/(2ε₀√(z²+a²)), away from sheet.",
   "<path d=\"M20 78H300V132H20Z\"/><path d=\"M94 106a66 23 0 1 0 132 0a66 23 0 1 0 -132 0\"/><path d=\"M160 106L160 24\" class=\"dash\"/><path d=\"M160 24L160 8M163.8 15.0L160 8L156.2 15.0\" class=\"accent\"/><path d=\"M160 106L226 106\"/><text x=\"196\" y=\"99\" text-anchor=\"middle\">a</text><text x=\"178\" y=\"64\" text-anchor=\"middle\">z</text><text x=\"55\" y=\"98\" text-anchor=\"middle\">+σ</text><text x=\"55\" y=\"124\" text-anchor=\"middle\">+σ</text><text x=\"267\" y=\"98\" text-anchor=\"middle\">+σ</text><text x=\"267\" y=\"124\" text-anchor=\"middle\">+σ</text><text x=\"176\" y=\"25\" text-anchor=\"middle\">P</text>"
  ]
 ],
 "Capacitance and dielectrics": [
  [
   "Isolated capacitor: dielectric lowers stored energy",
   "solve_new_e_3_0",
   "A charged capacitor C has voltage V and is disconnected. A dielectric K completely fills the gap. What happens to voltage and stored energy?",
   "Charge stays Q=CV. C′=KC; V′=V/K; energy Q²/(2C′)=U/K. Attraction comes from falling energy at fixed Q.",
   "<path d=\"M47 28V124M88 28V124M232 28V124M273 28V124\"/><rect x=\"235\" y=\"28\" width=\"35\" height=\"96\" rx=\"2\" class=\"fill-soft\"/><path d=\"M108 75L209 75M202.0 78.8L209 75L202.0 71.2\" class=\"accent\"/><text x=\"31\" y=\"42\" text-anchor=\"middle\">+Q</text><text x=\"104\" y=\"42\" text-anchor=\"middle\">−Q</text><text x=\"215\" y=\"42\" text-anchor=\"middle\">+Q</text><text x=\"290\" y=\"42\" text-anchor=\"middle\">−Q</text><text x=\"68\" y=\"143\" text-anchor=\"middle\">C</text><text x=\"253\" y=\"143\" text-anchor=\"middle\">KC</text><text x=\"159\" y=\"63\" text-anchor=\"middle\">K inserted</text>"
  ],
  [
   "Field pulls a slab into a partly filled capacitor",
   "solve_new_e_3_1",
   "A parallel-plate capacitor has width w and length L, separation d. A dielectric K is inserted distance x while voltage V is maintained. Find the ideal insertion force (ignore fringe effects).",
   "At fixed voltage use F=(V²/2)dC/dx. Filled and empty areas are in parallel: C=ε₀w[L+(K−1)x]/d. F=ε₀w(K−1)V²/(2d) inward.",
   "<path d=\"M43 38L277 38\"/><path d=\"M43 112L277 112\"/><rect x=\"21\" y=\"45\" width=\"114\" height=\"60\" rx=\"2\" class=\"fill-soft\"/><path d=\"M43 129L135 129\" class=\"dash\"/><path d=\"M84 76L180 76M173.0 79.8L180 76L173.0 72.2\" class=\"accent\"/><text x=\"91\" y=\"140\" text-anchor=\"middle\">x</text><text x=\"75\" y=\"69\" text-anchor=\"middle\">K</text><text x=\"189\" y=\"25\" text-anchor=\"middle\">plate L</text><text x=\"267\" y=\"79\" text-anchor=\"middle\">d</text><text x=\"179\" y=\"65\" text-anchor=\"middle\">F</text>"
  ],
  [
   "Capacitors oppositely charged: signed sharing",
   "solve_new_e_3_2",
   "Two identical capacitors C are charged to V and 2V. They are isolated and connected with opposing polarity. Find final voltage magnitude and energy lost.",
   "Net signed charge = 2CV−CV=CV. Parallel total 2C gives V_f=V/2. Initial energy (1/2)C(V²+4V²)=(5/2)CV²; final CV²/4. Loss=(9/4)CV².",
   "<path d=\"M55 30V59M43 59H67M43 73H67M55 73V118M265 30V59M253 59H277M253 73H277M265 73V118M55 30H265M55 118H265\"/><text x=\"35\" y=\"56\" text-anchor=\"middle\">−</text><text x=\"35\" y=\"80\" text-anchor=\"middle\">+</text><text x=\"285\" y=\"56\" text-anchor=\"middle\">+</text><text x=\"285\" y=\"80\" text-anchor=\"middle\">−</text><text x=\"83\" y=\"56\" text-anchor=\"middle\">V</text><text x=\"238\" y=\"56\" text-anchor=\"middle\">2V</text><text x=\"160\" y=\"20\" text-anchor=\"middle\">join like wires</text>"
  ],
  [
   "Two capacitor branches with equal midpoint potential",
   "solve_new_e_3_3",
   "Between terminals 0 and V, two parallel branches are each made of two identical C capacitors in series. A fifth capacitor 3C bridges the midpoints. Find C_eq.",
   "Both midpoint potentials are V/2 by symmetry, so the bridge has zero voltage and contributes no charge. Each branch is C/2; total C.",
   "<path d=\"M32 75V35H65M135 35H185M255 35H288V115H255M185 115H135M65 115H32V75M160 35V63M149 63H171M149 75H171M160 75V115\"/><path d=\"M65 35h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"100\" y=\"16\" text-anchor=\"middle\">C</text><path d=\"M185 35h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"220\" y=\"16\" text-anchor=\"middle\">C</text><path d=\"M65 115h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\">C</text><path d=\"M185 115h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"220\" y=\"96\" text-anchor=\"middle\">C</text><circle cx=\"160\" cy=\"35\" r=\"2.4\" class=\"head\"/><circle cx=\"160\" cy=\"115\" r=\"2.4\" class=\"head\"/><text x=\"19\" y=\"78\" text-anchor=\"middle\">0</text><text x=\"303\" y=\"78\" text-anchor=\"middle\">V</text><text x=\"185\" y=\"73\" text-anchor=\"middle\">3C</text><text x=\"160\" y=\"90\" text-anchor=\"middle\">V/2</text>"
  ],
  [
   "Three capacitors around a triangle",
   "solve_new_e_3_4",
   "Three capacitors of capacitance C, 2C, 3C connect nodes A-B, B-D, and D-A respectively. Find equivalent capacitance across A and B.",
   "Direct A-B branch C is in parallel with the path A-D-B. Series branch has (3C×2C)/(3C+2C)=6C/5. Total 11C/5.",
   "<path d=\"M36 104V35H125M195 35H284V104M36 104H74M144 104H176M246 104H284\"/><path d=\"M125 35h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"160\" y=\"16\" text-anchor=\"middle\">C</text><path d=\"M74 104h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"109\" y=\"85\" text-anchor=\"middle\">3C</text><path d=\"M176 104h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"211\" y=\"85\" text-anchor=\"middle\">2C</text><circle cx=\"36\" cy=\"104\" r=\"2.4\" class=\"head\"/><circle cx=\"160\" cy=\"104\" r=\"2.4\" class=\"head\"/><circle cx=\"284\" cy=\"104\" r=\"2.4\" class=\"head\"/><text x=\"36\" y=\"128\" text-anchor=\"middle\">A</text><text x=\"160\" y=\"128\" text-anchor=\"middle\">D</text><text x=\"284\" y=\"128\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Charge disappears from outer branch after shorting",
   "solve_new_e_3_5",
   "Two capacitors 2C and C are in series across V. With battery still connected, a conducting wire shorts the C capacitor. Find charge on 2C.",
   "The short fixes both plates of C at the same potential. 2C now lies directly across V, carrying 2CV instead of initially (2/3)CV.",
   "<path d=\"M29 78H55M125 78H195M265 78H291M160 78V118H291V78\"/><path d=\"M55 78h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"90\" y=\"59\" text-anchor=\"middle\">2C</text><path d=\"M195 78h29m0 -13v26m12 -26v26m0 -13h29\"/><text x=\"230\" y=\"59\" text-anchor=\"middle\">C</text><circle cx=\"160\" cy=\"78\" r=\"2.4\" class=\"head\"/><circle cx=\"291\" cy=\"78\" r=\"2.4\" class=\"head\"/><text x=\"28\" y=\"64\" text-anchor=\"middle\">+V</text><text x=\"291\" y=\"64\" text-anchor=\"middle\">0</text><text x=\"226\" y=\"136\" text-anchor=\"middle\">short wire</text><text x=\"230\" y=\"100\" text-anchor=\"middle\">ΔV=0</text>"
  ],
  [
   "Battery connected: plate separation doubles",
   "solve_new_e_3_6",
   "A parallel-plate capacitor stays connected to a battery V while separation increases from d to 2d. Find change in charge and work done by the battery.",
   "C′=C/2. Net charge supplied by battery ΔQ=CV/2−CV=−CV/2. Battery work on capacitor system VΔQ=−CV²/2. Negative means charge and energy return to battery.",
   "<path d=\"M46 24V112M92 24V112M200 24V112M292 24V112\"/><path d=\"M92 67L129 67M122.0 70.8L129 67L122.0 63.2\" class=\"accent\"/><path d=\"M200 67L169 67M176.0 63.2L169 67L176.0 70.8\" class=\"accent\"/><path d=\"M46 128L92 128\" class=\"dash\"/><path d=\"M200 128L292 128\" class=\"dash\"/><text x=\"69\" y=\"143\" text-anchor=\"middle\">d</text><text x=\"246\" y=\"143\" text-anchor=\"middle\">2d</text><text x=\"46\" y=\"16\" text-anchor=\"middle\">+</text><text x=\"92\" y=\"16\" text-anchor=\"middle\">−</text><text x=\"200\" y=\"16\" text-anchor=\"middle\">+</text><text x=\"292\" y=\"16\" text-anchor=\"middle\">−</text><text x=\"158\" y=\"35\" text-anchor=\"middle\">V fixed</text>"
  ],
  [
   "Battery disconnected: plate separation doubles",
   "solve_new_e_3_7",
   "An isolated capacitor holds fixed charge Q while its plate separation increases from d to 2d. Find external work, ignoring edge effects.",
   "C→C/2 at fixed Q. Energy Q²/(2C) doubles, so external work = Q²/(2C). Attractive force is constant in the ideal model: F=Q²/(2ε₀A).",
   "<path d=\"M35 125L302 125M295.0 128.8L302 125L295.0 121.2\"/><path d=\"M35 125L35 14M38.8 21.0L35 14L31.2 21.0\"/><path d=\"M35 125L267 26\" class=\"accent\"/><path d=\"M151 75L151 125\" class=\"dash\"/><path d=\"M267 26L267 125\" class=\"dash\"/><circle cx=\"151\" cy=\"75\" r=\"2.4\" class=\"head\"/><circle cx=\"267\" cy=\"26\" r=\"2.4\" class=\"head\"/><text x=\"151\" y=\"140\" text-anchor=\"middle\">d</text><text x=\"267\" y=\"140\" text-anchor=\"middle\">2d</text><text x=\"21\" y=\"22\" text-anchor=\"middle\">U</text><text x=\"132\" y=\"68\" text-anchor=\"middle\">U₀</text><text x=\"246\" y=\"21\" text-anchor=\"middle\">2U₀</text>"
  ],
  [
   "Capacitance by field-energy slicing",
   "solve_new_e_3_8",
   "Two parallel plates have area A and gap d, filled by a dielectric whose permittivity varies as ε(x)=ε₀(1+x/d) from one plate to the other. Find capacitance.",
   "Treat layers normal to field in series. D=Q/A, E=D/ε(x), V=(Q/A)∫₀ᵈdx/ε(x)=Qd ln2/(Aε₀). C=Aε₀/(d ln2).",
   "<path d=\"M43 22V115M277 22V115\"/><rect x=\"44\" y=\"23\" width=\"46.6\" height=\"91\" fill=\"currentColor\" opacity=\"0.060\"/><rect x=\"90.6\" y=\"23\" width=\"46.6\" height=\"91\" fill=\"currentColor\" opacity=\"0.115\"/><rect x=\"137.2\" y=\"23\" width=\"46.6\" height=\"91\" fill=\"currentColor\" opacity=\"0.170\"/><rect x=\"183.8\" y=\"23\" width=\"46.6\" height=\"91\" fill=\"currentColor\" opacity=\"0.225\"/><rect x=\"230.4\" y=\"23\" width=\"46.6\" height=\"91\" fill=\"currentColor\" opacity=\"0.280\"/><path d=\"M72 73L240 73M233.0 76.8L240 73L233.0 69.2\" class=\"accent\"/><text x=\"160\" y=\"13\" text-anchor=\"middle\">graded dielectric</text><text x=\"160\" y=\"64\" text-anchor=\"middle\">D constant</text><text x=\"43\" y=\"135\" text-anchor=\"middle\">x=0</text><text x=\"277\" y=\"135\" text-anchor=\"middle\">x=d</text><text x=\"90\" y=\"43\" text-anchor=\"middle\">ε₀</text><text x=\"244\" y=\"43\" text-anchor=\"middle\">2ε₀</text>"
  ],
  [
   "Four parallel plates: identify intervening gaps",
   "solve_new_e_3_9",
   "Four equally spaced conducting plates of area A are connected alternately to nodes X,Y,X,Y. Each adjacent gap has capacitance C. Find total capacitance.",
   "Every adjacent gap lies between the same two terminals. The three gaps are in parallel (including the middle with reversed field). Total 3C.",
   "<path d=\"M62 44V114M126 44V114M190 44V114M254 44V114M62 44V20H190V44M126 114V136H254V114\"/><path d=\"M70 74L117 74M110.0 77.8L117 74L110.0 70.2\" class=\"accent\"/><path d=\"M182 74L135 74M142.0 70.2L135 74L142.0 77.8\" class=\"accent\"/><path d=\"M198 74L245 74M238.0 77.8L245 74L238.0 70.2\" class=\"accent\"/><text x=\"128\" y=\"13\" text-anchor=\"middle\">X</text><text x=\"191\" y=\"149\" text-anchor=\"middle\">Y</text><text x=\"94\" y=\"60\" text-anchor=\"middle\">C</text><text x=\"158\" y=\"60\" text-anchor=\"middle\">C</text><text x=\"222\" y=\"60\" text-anchor=\"middle\">C</text>"
  ]
 ],
 "Current electricity": [
  [
   "Cube resistor: merge equipotential corners",
   "solve_new_e_4_0",
   "Every edge of a cube has resistance R. Find equivalent resistance between opposite body-diagonal vertices.",
   "By threefold symmetry, the first three neighbours are equipotential, as are the last three. Network reduces to R/3 + R/6 + R/3 = 5R/6.",
   "<path d=\"M62 52H162V127H62ZM110 18H210V93H110ZM62 52L110 18M162 52L210 18M162 127L210 93M62 127L110 93\"/><circle cx=\"62\" cy=\"127\" r=\"2.4\" class=\"head\"/><circle cx=\"210\" cy=\"18\" r=\"2.4\" class=\"head\"/><text x=\"45\" y=\"140\" text-anchor=\"middle\">A</text><text x=\"231\" y=\"19\" text-anchor=\"middle\">B</text><text x=\"248\" y=\"60\" text-anchor=\"middle\">3 edges</text><text x=\"248\" y=\"76\" text-anchor=\"middle\">6 edges</text><text x=\"248\" y=\"92\" text-anchor=\"middle\">3 edges</text>"
  ],
  [
   "Infinite ladder: replace tail by itself",
   "solve_new_e_4_1",
   "An infinite ladder starts with series R, then a shunt R to the return rail, repeated forever. Find the input resistance X.",
   "After the first series R, the remaining infinite ladder is again X. Thus X=R+RX/(R+X). Positive solution X=(1+√5)R/2.",
   "<path d=\"M20 47H44M104 47H136M196 47H226M20 115H304M104 47V72M104 72l-6 5l12 7l-12 7l6 5V115M196 47V72M196 72l-6 5l12 7l-12 7l6 5V115\"/><path d=\"M44 47h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H104\"/><text x=\"74\" y=\"35\" text-anchor=\"middle\">R</text><path d=\"M136 47h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H196\"/><text x=\"166\" y=\"35\" text-anchor=\"middle\">R</text><path d=\"M226 47h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H296\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\">R</text><text x=\"87\" y=\"88\" text-anchor=\"middle\">R</text><text x=\"179\" y=\"88\" text-anchor=\"middle\">R</text><text x=\"291\" y=\"70\" text-anchor=\"middle\">…</text><text x=\"28\" y=\"91\" text-anchor=\"middle\">X</text><path d=\"M121 22H303V138H121Z\" class=\"dash\"/>"
  ],
  [
   "Voltmeter loading changes the divider",
   "solve_new_e_4_2",
   "Two 10 kΩ resistors in series across 12 V form a voltage divider. A voltmeter of 10 kΩ connects across the lower resistor. What does it read?",
   "Parallel lower branch is 5 kΩ, not 10 kΩ. Divider reading =12×5/(10+5)=4 V.",
   "<path d=\"M26 40H45M105 40H175M235 40H291M140 40V122H202M228 122H291V40\"/><path d=\"M45 40h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H105\"/><text x=\"75\" y=\"28\" text-anchor=\"middle\">10kΩ</text><path d=\"M175 40h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H235\"/><text x=\"205\" y=\"28\" text-anchor=\"middle\">10kΩ</text><circle cx=\"215\" cy=\"122\" r=\"13\"/><text x=\"215\" y=\"126\" text-anchor=\"middle\">V</text><circle cx=\"140\" cy=\"40\" r=\"2.4\" class=\"head\"/><circle cx=\"291\" cy=\"40\" r=\"2.4\" class=\"head\"/><text x=\"26\" y=\"24\" text-anchor=\"middle\">12 V</text><text x=\"291\" y=\"24\" text-anchor=\"middle\">0</text><text x=\"215\" y=\"99\" text-anchor=\"middle\">10kΩ meter</text>"
  ],
  [
   "Ammeter burden in a low-resistance circuit",
   "solve_new_e_4_3",
   "A 1 Ω ideal load is connected to an ideal 2 V battery using a real ammeter of internal resistance 0.2 Ω. Find measured current and percentage reduction.",
   "Ammeter adds in series. I=2/1.2=5/3 A. Without meter I₀=2 A. Reduction (2−5/3)/2×100=16.67%.",
   "<path d=\"M33 34H90M150 34H220M246 34H287V112H33V82M33 62V34M19 62H47M25 82H41\"/><path d=\"M90 34h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H150\"/><text x=\"120\" y=\"22\" text-anchor=\"middle\">1Ω</text><circle cx=\"233\" cy=\"34\" r=\"13\"/><text x=\"233\" y=\"38\" text-anchor=\"middle\">A</text><text x=\"66\" y=\"76\" text-anchor=\"middle\">2 V</text><text x=\"234\" y=\"58\" text-anchor=\"middle\">0.2Ω</text><text x=\"160\" y=\"105\" text-anchor=\"middle\">series circuit</text>"
  ],
  [
   "One galvanometer converted two ways",
   "solve_new_e_4_4",
   "A galvanometer with G=100 Ω reaches full scale at 1 mA. Find shunt for a 1 A ammeter and series resistor for a 10 V voltmeter.",
   "For ammeter, 0.1 V across shunt at 0.999 A, so S=0.1/0.999≈0.1001 Ω. For voltmeter, total R=10/0.001=10 kΩ, series resistance 9900 Ω.",
   "<path d=\"M20 50H35V28H60M86 28H111V50H126M35 50V91H53M93 91H111V50M166 60H188M214 60H231M291 60H307\"/><circle cx=\"73\" cy=\"28\" r=\"13\"/><text x=\"73\" y=\"32\" text-anchor=\"middle\">G</text><path d=\"M53 91h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H93\"/><text x=\"73\" y=\"79\" text-anchor=\"middle\">S</text><circle cx=\"201\" cy=\"60\" r=\"13\"/><text x=\"201\" y=\"64\" text-anchor=\"middle\">G</text><path d=\"M231 60h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H291\"/><text x=\"261\" y=\"48\" text-anchor=\"middle\">R</text><text x=\"73\" y=\"120\" text-anchor=\"middle\">ammeter</text><text x=\"239\" y=\"120\" text-anchor=\"middle\">voltmeter</text><text x=\"73\" y=\"16\" text-anchor=\"middle\">1 mA</text>"
  ],
  [
   "Battery internal resistance from terminal voltage",
   "solve_new_e_4_5",
   "A battery produces terminal voltage 9 V with 3 Ω load and 10 V with 5 Ω load. Find emf and internal resistance.",
   "Currents are 3 A and 2 A. The line V=E−Ir passes through (3,9),(2,10), so slope −1 Ω and intercept E=12 V.",
   "<path d=\"M34 126L302 126M295.0 129.8L302 126L295.0 122.2\"/><path d=\"M34 126L34 14M37.8 21.0L34 14L30.2 21.0\"/><path d=\"M34 20L284 112\" class=\"accent\"/><circle cx=\"159\" cy=\"66\" r=\"2.4\" class=\"head\"/><circle cx=\"221\" cy=\"89\" r=\"2.4\" class=\"head\"/><path d=\"M159 66L159 126\" class=\"dash\"/><path d=\"M221 89L221 126\" class=\"dash\"/><text x=\"159\" y=\"142\" text-anchor=\"middle\">2 A</text><text x=\"221\" y=\"142\" text-anchor=\"middle\">3 A</text><text x=\"131\" y=\"56\" text-anchor=\"middle\">10 V</text><text x=\"250\" y=\"82\" text-anchor=\"middle\">9 V</text><text x=\"68\" y=\"17\" text-anchor=\"middle\">12 V</text><text x=\"301\" y=\"143\" text-anchor=\"middle\">I</text>"
  ],
  [
   "Equal-volume wires stretched by different factors",
   "solve_new_e_4_6",
   "A wire resistance R is stretched uniformly to twice its length at constant volume. Then it is cut into two equal pieces joined in parallel. Find new resistance.",
   "Length doubles and area halves, so total becomes 4R. Each half has 2R. Parallel pair gives R.",
   "<rect x=\"27\" y=\"24\" width=\"104\" height=\"13\" rx=\"2\" class=\"fill-soft\"/><rect x=\"27\" y=\"52\" width=\"208\" height=\"6\" rx=\"2\" class=\"fill-soft\"/><path d=\"M36 86V112H64M166 112H227V86M36 86H64M166 86H227\"/><path d=\"M64 86h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H166\"/><text x=\"115\" y=\"74\" text-anchor=\"middle\">2R</text><path d=\"M64 112h5l5 -6l7 12l7 -12l7 12l7 -12l5 6H166\"/><text x=\"115\" y=\"100\" text-anchor=\"middle\">2R</text><text x=\"172\" y=\"35\" text-anchor=\"middle\">R</text><text x=\"265\" y=\"61\" text-anchor=\"middle\">4R</text><text x=\"252\" y=\"100\" text-anchor=\"middle\">R eq</text>"
  ],
  [
   "Variable resistor by circular frustum slicing",
   "solve_new_e_4_7",
   "A conductor of resistivity ρ is a truncated cone of length L, end radii a,b. Find its resistance between plane ends (one-dimensional approximation).",
   "r(x)=a+(b−a)x/L. R=∫₀ᴸρ dx/[πr(x)²]=ρL/(πab). Note geometric mean ab replaces r².",
   "<path d=\"M45 51L270 21V129L45 99Z\"/><path d=\"M45 51Q23 75 45 99M270 21Q297 75 270 129\"/><path d=\"M45 75L270 75\" class=\"dash\"/><path d=\"M144 38V112M154 37V113\" class=\"accent\"/><text x=\"46\" y=\"42\" text-anchor=\"middle\">a</text><text x=\"271\" y=\"14\" text-anchor=\"middle\">b</text><text x=\"150\" y=\"133\" text-anchor=\"middle\">dx</text><text x=\"110\" y=\"149\" text-anchor=\"middle\">L</text>"
  ],
  [
   "Series cells or parallel cells for a matched load",
   "solve_new_e_4_8",
   "Four identical cells each emf E and internal resistance r are available. Compare load current for all-series and all-parallel when external R=r.",
   "Series: I=4E/(r+4r)=4E/(5r). Parallel: I=E/(r+r/4)=4E/(5r), equal. In general series favours large R, parallel small R.",
   "<path d=\"M22 39H49M61 39H88M100 39H127M139 39H166M178 39H219M22 78H52M52 78V142M52 78H97M109 78H220M52 98H97M109 98H220M52 120H97M109 120H220M52 142H97M109 142H220M220 78V142\"/><path d=\"M49 29v20M61 34v10\"/><path d=\"M88 29v20M100 34v10\"/><path d=\"M127 29v20M139 34v10\"/><path d=\"M166 29v20M178 34v10\"/><path d=\"M97 71v14M109 74v8\"/><path d=\"M97 91v14M109 94v8\"/><path d=\"M97 113v14M109 116v8\"/><path d=\"M97 135v14M109 138v8\"/><text x=\"251\" y=\"40\" text-anchor=\"middle\">4E, 4r</text><text x=\"262\" y=\"112\" text-anchor=\"middle\">E, r/4</text>"
  ],
  [
   "Potentiometer null shifts when a load is connected",
   "solve_new_e_4_9",
   "A cell balances at length 80 cm on a potentiometer. With 6 Ω across it, balance shifts to 60 cm. Find internal resistance.",
   "Balance lengths are proportional to emf and terminal voltage. E/V=80/60=4/3. Internal r=R(E/V−1)=6/3=2 Ω.",
   "<path d=\"M24 58L296 58\"/><circle cx=\"24\" cy=\"58\" r=\"2.4\" class=\"head\"/><circle cx=\"204\" cy=\"58\" r=\"2.4\" class=\"head\"/><circle cx=\"264\" cy=\"58\" r=\"2.4\" class=\"head\"/><path d=\"M24 35L264 35M257.0 38.8L264 35L257.0 31.2\" class=\"accent\"/><path d=\"M24 93L204 93M197.0 96.8L204 93L197.0 89.2\" class=\"accent\"/><text x=\"144\" y=\"27\" text-anchor=\"middle\">open: 80 cm</text><text x=\"112\" y=\"114\" text-anchor=\"middle\">loaded: 60 cm</text><text x=\"204\" y=\"75\" text-anchor=\"middle\">V</text><text x=\"264\" y=\"75\" text-anchor=\"middle\">E</text><text x=\"24\" y=\"75\" text-anchor=\"middle\">0</text>"
  ]
 ],
 "Magnetic effects of current": [
  [
   "Long wire attracts nearest loop segment more",
   "solve_new_e_5_0",
   "A square loop of side a carries I₂ and lies in the plane of a long straight wire carrying I₁, nearest side distance d. Currents on the nearest parallel sides are in the same direction. Find net magnetic force.",
   "For top and bottom sides forces cancel. Near side attracts with μ₀I₁I₂a/(2πd), far side repels with μ₀I₁I₂a/[2π(d+a)]. Net attractive difference.",
   "<path d=\"M53 15L53 138\"/><path d=\"M53 104L53 37M56.8 44.0L53 37L49.2 44.0\" class=\"accent\"/><path d=\"M116 30H252V120H116Z\"/><path d=\"M116 96L116 48M119.8 55.0L116 48L112.2 55.0\" class=\"accent\"/><path d=\"M252 48L252 96M248.2 89.0L252 96L255.8 89.0\" class=\"accent\"/><path d=\"M116 76L67 76M74.0 72.2L67 76L74.0 79.8\" class=\"accent\"/><path d=\"M252 76L285 76M278.0 79.8L285 76L278.0 72.2\" class=\"accent\"/><text x=\"35\" y=\"65\" text-anchor=\"middle\">I₁</text><text x=\"133\" y=\"46\" text-anchor=\"middle\">I₂</text><text x=\"85\" y=\"139\" text-anchor=\"middle\">d</text><text x=\"184\" y=\"138\" text-anchor=\"middle\">a</text>"
  ],
  [
   "Velocity selector: electric and magnetic forces cancel",
   "solve_new_e_5_1",
   "A positive ion crosses mutually perpendicular E and B without deflection. B points into page and E downward. What velocity direction and speed are required?",
   "For rightward velocity, q(v×B) points upward and balances qE downward. v=E/B. Negative ions moving at this velocity also remain undeflected.",
   "<text x=\"68\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"98\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"128\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"158\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"218\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"248\" y=\"34\" text-anchor=\"middle\">×</text><text x=\"68\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"98\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"128\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"158\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"218\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"248\" y=\"61\" text-anchor=\"middle\">×</text><text x=\"68\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"98\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"128\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"158\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"218\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"248\" y=\"88\" text-anchor=\"middle\">×</text><text x=\"68\" y=\"115\" text-anchor=\"middle\">×</text><text x=\"98\" y=\"115\" text-anchor=\"middle\">×</text><text x=\"128\" y=\"115\" text-anchor=\"middle\">×</text><text x=\"158\" y=\"115\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"115\" text-anchor=\"middle\">×</text><text x=\"218\" y=\"115\" text-anchor=\"middle\">×</text><text x=\"248\" y=\"115\" text-anchor=\"middle\">×</text><path d=\"M54 12H280M54 135H280\"/><circle cx=\"158\" cy=\"75\" r=\"2.4\" class=\"head\"/><path d=\"M158 75L244 75M237.0 78.8L244 75L237.0 71.2\" class=\"accent\"/><path d=\"M158 75L158 35M161.8 42.0L158 35L154.2 42.0\" class=\"accent\"/><path d=\"M158 75L158 119M154.2 112.0L158 119L161.8 112.0\" class=\"accent\"/><text x=\"244\" y=\"65\" text-anchor=\"middle\">v</text><text x=\"184\" y=\"32\" text-anchor=\"middle\">qvB</text><text x=\"184\" y=\"126\" text-anchor=\"middle\">qE</text><text x=\"42\" y=\"27\" text-anchor=\"middle\">+</text><text x=\"42\" y=\"133\" text-anchor=\"middle\">−</text>"
  ],
  [
   "Magnetic force on curved conductor equals endpoint chord",
   "solve_new_e_5_2",
   "A semicircular conducting wire of radius R carries current I from its left endpoint to right endpoint in a uniform field B into the page. Find net force.",
   "Integrate dF=I dℓ×B. B is constant, so ∫dℓ is the endpoint displacement 2R right. Net force 2IBR upward.",
   "<text x=\"28\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"58\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"88\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"118\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"148\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"178\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"208\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"238\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"268\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"298\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"28\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"58\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"88\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"118\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"148\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"178\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"208\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"238\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"268\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"298\" y=\"45\" text-anchor=\"middle\">×</text><text x=\"28\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"58\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"88\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"118\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"148\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"178\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"208\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"238\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"268\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"298\" y=\"70\" text-anchor=\"middle\">×</text><text x=\"28\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"58\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"88\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"118\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"148\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"178\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"208\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"238\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"268\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"298\" y=\"95\" text-anchor=\"middle\">×</text><text x=\"28\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"58\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"88\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"118\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"148\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"178\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"208\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"238\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"268\" y=\"120\" text-anchor=\"middle\">×</text><text x=\"298\" y=\"120\" text-anchor=\"middle\">×</text><path d=\"M55 111A105 82 0 0 1 265 111\" class=\"accent\"/><path d=\"M55 111L265 111M258.0 114.8L265 111L258.0 107.2\" class=\"dash\"/><path d=\"M160 75L160 20M163.8 27.0L160 20L156.2 27.0\" class=\"accent\"/><text x=\"160\" y=\"132\" text-anchor=\"middle\">chord 2R</text><text x=\"160\" y=\"16\" text-anchor=\"middle\">F net</text><text x=\"45\" y=\"107\" text-anchor=\"middle\">A</text><text x=\"276\" y=\"107\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Mass spectrometer: measure two radii",
   "solve_new_e_5_3",
   "Singly charged ions with masses m and 4m enter at equal kinetic energy into a uniform magnetic field perpendicular to velocity. Compare radii.",
   "Radius p/qB and p=√(2mK) at fixed K. Radius ratio 1:2. If speeds had been equal, ratio would instead be 1:4.",
   "<path d=\"M38 107H279\" class=\"dash\"/><path d=\"M53 107A53 53 0 0 1 159 107M53 107A105 105 0 0 1 263 107\" class=\"accent\"/><path d=\"M53 127L53 94M56.8 101.0L53 94L49.2 101.0\" class=\"accent\"/><text x=\"104\" y=\"30\" text-anchor=\"middle\">×</text><text x=\"134\" y=\"30\" text-anchor=\"middle\">×</text><text x=\"164\" y=\"30\" text-anchor=\"middle\">×</text><text x=\"194\" y=\"30\" text-anchor=\"middle\">×</text><text x=\"224\" y=\"30\" text-anchor=\"middle\">×</text><text x=\"104\" y=\"58\" text-anchor=\"middle\">×</text><text x=\"134\" y=\"58\" text-anchor=\"middle\">×</text><text x=\"164\" y=\"58\" text-anchor=\"middle\">×</text><text x=\"194\" y=\"58\" text-anchor=\"middle\">×</text><text x=\"224\" y=\"58\" text-anchor=\"middle\">×</text><text x=\"106\" y=\"124\" text-anchor=\"middle\">2r</text><text x=\"225\" y=\"124\" text-anchor=\"middle\">4r</text><text x=\"54\" y=\"143\" text-anchor=\"middle\">entry</text><text x=\"188\" y=\"14\" text-anchor=\"middle\">same K</text>"
  ],
  [
   "Cylinder carrying current: choose Ampere radius",
   "solve_new_e_5_4",
   "A solid long cylindrical wire radius R carries uniformly distributed current I. Compare B at R/2 and 2R.",
   "Inside I_enc=I(r/R)², so B=μ₀Ir/(2πR²). Outside B=μ₀I/(2πr). Both at R/2 and 2R give μ₀I/(4πR).",
   "<circle cx=\"150\" cy=\"75\" r=\"33\" class=\"fill-soft\"/><circle cx=\"150\" cy=\"75\" r=\"16.5\" class=\"dash\"/><circle cx=\"150\" cy=\"75\" r=\"66\" class=\"dash\"/><text x=\"135\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"165\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"135\" y=\"75\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"75\" text-anchor=\"middle\">×</text><text x=\"165\" y=\"75\" text-anchor=\"middle\">×</text><text x=\"135\" y=\"91\" text-anchor=\"middle\">×</text><text x=\"150\" y=\"91\" text-anchor=\"middle\">×</text><text x=\"165\" y=\"91\" text-anchor=\"middle\">×</text><path d=\"M150 75L183 75\"/><text x=\"173\" y=\"70\" text-anchor=\"middle\">R</text><text x=\"248\" y=\"76\" text-anchor=\"middle\">r=2R</text><text x=\"50\" y=\"44\" text-anchor=\"middle\">inside</text><text x=\"50\" y=\"59\" text-anchor=\"middle\">r=R/2</text>"
  ],
  [
   "Two-wire neutral point for opposite currents",
   "solve_new_e_5_5",
   "Parallel wires separated by d carry currents 3I and I in opposite directions. Locate the point where magnetic field is zero along the connecting line.",
   "Between wires the fields add. Beyond weaker wire at distance x, μ₀3I/(2π(d+x))=μ₀I/(2πx) gives x=d/2.",
   "<circle cx=\"58\" cy=\"73\" r=\"11\"/><text x=\"58\" y=\"77\" text-anchor=\"middle\">•</text><circle cx=\"206\" cy=\"73\" r=\"11\"/><text x=\"206\" y=\"77\" text-anchor=\"middle\">×</text><path d=\"M58 73L280 73\" class=\"dash\"/><circle cx=\"280\" cy=\"73\" r=\"2.4\" class=\"head\"/><path d=\"M280 71L280 28M283.8 35.0L280 28L276.2 35.0\" class=\"accent\"/><path d=\"M280 76L280 119M276.2 112.0L280 119L283.8 112.0\" class=\"accent\"/><text x=\"58\" y=\"52\" text-anchor=\"middle\">3I</text><text x=\"206\" y=\"52\" text-anchor=\"middle\">I</text><text x=\"132\" y=\"96\" text-anchor=\"middle\">d</text><text x=\"243\" y=\"96\" text-anchor=\"middle\">d/2</text><text x=\"294\" y=\"20\" text-anchor=\"middle\">B₁</text><text x=\"294\" y=\"133\" text-anchor=\"middle\">B₂</text>"
  ],
  [
   "Square loop centre: sum four finite-wire fields",
   "solve_new_e_5_6",
   "A square wire loop has side 2a and carries current I. Find magnetic field at centre.",
   "Each side distance a and end angles both 45°. B_side=μ₀I(2 sin45°)/(4πa). All four add perpendicular to square: B=√2 μ₀I/(πa).",
   "<path d=\"M90 15H230V135H90Z\"/><path d=\"M112 15L203 15M196.0 18.8L203 15L196.0 11.2\" class=\"accent\"/><path d=\"M230 32L230 110M226.2 103.0L230 110L233.8 103.0\" class=\"accent\"/><path d=\"M208 135L117 135M124.0 131.2L117 135L124.0 138.8\" class=\"accent\"/><path d=\"M90 112L90 31M93.8 38.0L90 31L86.2 38.0\" class=\"accent\"/><circle cx=\"160\" cy=\"75\" r=\"2.4\" class=\"head\"/><path d=\"M160 75L160 15\" class=\"dash\"/><path d=\"M160 75L90 15\" class=\"dash\"/><path d=\"M160 75L230 15\" class=\"dash\"/><text x=\"170\" y=\"47\" text-anchor=\"middle\">a</text><text x=\"125\" y=\"56\" text-anchor=\"middle\">45°</text><text x=\"160\" y=\"93\" text-anchor=\"middle\">×</text>"
  ],
  [
   "Cyclotron: radius grows but period stays fixed",
   "solve_new_e_5_7",
   "A nonrelativistic ion gains fixed kinetic energy ΔK each time it crosses a cyclotron gap. Compare orbital radii after 1 and 9 gap crossings, starting with negligible kinetic energy.",
   "Kₙ=nΔK, and r=√(2mK)/(qB), so r₉/r₁=3. The half-turn time πm/(qB) stays constant.",
   "<path d=\"M20 28H151V122H20M169 28H300V122H169M151 15V135M169 15V135\"/><path d=\"M160 75A14 14 0 0 1 188 75A28 28 0 0 1 132 75A42 42 0 0 1 216 75A56 56 0 0 1 104 75\" class=\"accent\"/><text x=\"160\" y=\"12\" text-anchor=\"middle\">gap</text><text x=\"70\" y=\"142\" text-anchor=\"middle\">D₁</text><text x=\"258\" y=\"142\" text-anchor=\"middle\">D₂</text>"
  ],
  [
   "Use the perpendicular velocity component",
   "solve_new_e_5_8",
   "A particle of charge q moves with velocity v making 30° with B. Compare magnetic force and centripetal acceleration to those with perpendicular launch.",
   "v_perp=v sin30°=v/2. Force magnitude |q|vB/2, acceleration |q|vB/(2m), and helix radius mv/(2|q|B). The parallel component does not bend.",
   "<path d=\"M42 116L278 116M271.0 119.8L278 116L271.0 112.2\" class=\"accent\"/><path d=\"M42 116L229 8M224.8 14.8L229 8L221.0 8.2\" class=\"accent\"/><path d=\"M229 116L229 8M232.8 15.0L229 8L225.2 15.0\" class=\"accent\"/><path d=\"M42 116L229 116\" class=\"dash\"/><path d=\"M77 116Q73 104 71 99\"/><text x=\"75\" y=\"93\" text-anchor=\"middle\">30°</text><text x=\"126\" y=\"54\" text-anchor=\"middle\">v</text><text x=\"254\" y=\"70\" text-anchor=\"middle\">v⊥</text><text x=\"155\" y=\"135\" text-anchor=\"middle\">B and v∥</text>"
  ],
  [
   "Magnetic moment from a split conducting loop",
   "solve_new_e_5_9",
   "A rectangular loop of sides a and b carries current I. A diagonal wire also joins opposite corners, but carries no current. Find torque when field lies in the loop plane.",
   "Net moment from circulating current is Iab normal to the plane. Torque magnitude IabB because B is perpendicular to μ. A zero-current diagonal contributes nothing.",
   "<path d=\"M83 31L249 31L249 117L83 117Z\"/><path d=\"M83 31L249 117\" class=\"dash\"/><path d=\"M96 31L225 31M218.0 34.8L225 31L218.0 27.2\" class=\"accent\"/><path d=\"M249 54L249 102M245.2 95.0L249 102L252.8 95.0\" class=\"accent\"/><path d=\"M226 117L104 117M111.0 113.2L104 117L111.0 120.8\" class=\"accent\"/><path d=\"M83 101L83 47M86.8 54.0L83 47L79.2 54.0\" class=\"accent\"/><path d=\"M118 72L282 72M275.0 75.8L282 72L275.0 68.2\" class=\"accent\"/><text x=\"160\" y=\"23\" text-anchor=\"middle\">a</text><text x=\"68\" y=\"78\" text-anchor=\"middle\">b</text><text x=\"280\" y=\"63\" text-anchor=\"middle\">B</text><text x=\"156\" y=\"106\" text-anchor=\"middle\">I diag=0</text><text x=\"160\" y=\"89\" text-anchor=\"middle\">μ into page</text>"
  ]
 ],
 "Magnetism and matter": [
  [
   "Cut a bar magnet along its length",
   "solve_new_e_6_0",
   "A uniform bar magnet of magnetic moment M, pole strength m and length 2l is sliced lengthwise into two identical parallel pieces. What are moment and pole strength per piece?",
   "Length and separation remain same while cross-sectional area halves. Pole strength m/2, moment M/2. Each piece still contains both poles.",
   "<rect x=\"40\" y=\"28\" width=\"240\" height=\"91\" rx=\"2\" class=\"fill-soft\"/><path d=\"M40 74L280 74\" class=\"dash\"/><text x=\"55\" y=\"57\" text-anchor=\"middle\">S</text><text x=\"266\" y=\"57\" text-anchor=\"middle\">N</text><text x=\"55\" y=\"104\" text-anchor=\"middle\">S</text><text x=\"266\" y=\"104\" text-anchor=\"middle\">N</text><text x=\"160\" y=\"18\" text-anchor=\"middle\">2l</text><text x=\"160\" y=\"144\" text-anchor=\"middle\">longitudinal cut</text>"
  ],
  [
   "Cut a bar magnet across its length",
   "solve_new_e_6_1",
   "A uniform bar magnet of pole strength m and moment M is cut transversely into two identical pieces. What are moments and pole strengths?",
   "Pole strength remains m because cross-sectional area is unchanged; length halves. Moment of each =M/2. New poles appear at the two cut faces.",
   "<rect x=\"36\" y=\"48\" width=\"111\" height=\"58\" rx=\"2\" class=\"fill-soft\"/><rect x=\"173\" y=\"48\" width=\"111\" height=\"58\" rx=\"2\" class=\"fill-soft\"/><text x=\"48\" y=\"80\" text-anchor=\"middle\">S</text><text x=\"135\" y=\"80\" text-anchor=\"middle\">N</text><text x=\"185\" y=\"80\" text-anchor=\"middle\">S</text><text x=\"272\" y=\"80\" text-anchor=\"middle\">N</text><text x=\"92\" y=\"124\" text-anchor=\"middle\">length l</text><text x=\"229\" y=\"124\" text-anchor=\"middle\">length l</text><text x=\"160\" y=\"28\" text-anchor=\"middle\">cut</text>"
  ],
  [
   "Dipole energy wells locate stable orientation",
   "solve_new_e_6_2",
   "A magnetic dipole of moment M in uniform B is turned slowly from θ=0 to θ=120°. Find external work.",
   "U=−MB cosθ. Initial −MB; final +MB/2. Work=3MB/2. The torque vanishes in parallel and antiparallel positions but only parallel is stable.",
   "<path d=\"M35 77L302 77M295.0 80.8L302 77L295.0 73.2\"/><path d=\"M35 77L35 14M38.8 21.0L35 14L31.2 21.0\"/><path d=\"M35 131C78 131 87 110 119 77S160 23 203 23S246 48 287 77\" class=\"accent\"/><circle cx=\"35\" cy=\"131\" r=\"2.4\" class=\"head\"/><circle cx=\"147\" cy=\"49\" r=\"2.4\" class=\"head\"/><circle cx=\"203\" cy=\"23\" r=\"2.4\" class=\"head\"/><path d=\"M147 49L147 77\" class=\"dash\"/><text x=\"36\" y=\"143\" text-anchor=\"middle\">0</text><text x=\"147\" y=\"94\" text-anchor=\"middle\">120°</text><text x=\"203\" y=\"15\" text-anchor=\"middle\">180°</text><text x=\"19\" y=\"28\" text-anchor=\"middle\">U</text><text x=\"293\" y=\"93\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Finite magnet pole model axial field vs far field",
   "solve_new_e_6_3",
   "An idealized magnet is made of poles +m and −m separated by 2l. At point P on the N side, distance x>l from centre, find axial field.",
   "N contributes outward, S inward. B=(μ₀m/4π)[1/(x−l)²−1/(x+l)²]=(μ₀/4π)(2Mx)/(x²−l²)², M=2ml. For x≫l this tends to μ₀2M/(4πx³).",
   "<rect x=\"49\" y=\"63\" width=\"137\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"60\" y=\"83\" text-anchor=\"middle\">S</text><text x=\"175\" y=\"83\" text-anchor=\"middle\">N</text><text x=\"117\" y=\"57\" text-anchor=\"middle\">O</text><text x=\"248\" y=\"59\" text-anchor=\"middle\">P</text><text x=\"161\" y=\"130\" text-anchor=\"middle\">x</text><circle cx=\"117\" cy=\"80\" r=\"2.4\" class=\"head\"/><circle cx=\"247\" cy=\"80\" r=\"2.4\" class=\"head\"/><path d=\"M247 80L305 80M298.0 83.8L305 80L298.0 76.2\" class=\"accent\"/><path d=\"M247 107L227 107M234.0 103.2L227 107L234.0 110.8\" class=\"accent\"/><path d=\"M117 118L247 118\" class=\"dash\"/>"
  ],
  [
   "Tangent rule with a perpendicular field",
   "solve_new_e_6_4",
   "Earth’s horizontal field is H. A small compass experiences an added horizontal field 3H at right angles. Find resultant and deflection.",
   "Draw a right triangle. B_res=√10 H, tanθ=3, angle θ≈71.6° measured from Earth’s horizontal direction.",
   "<path d=\"M51 126L113 126M106.0 129.8L113 126L106.0 122.2\" class=\"accent\"/><path d=\"M113 126L113 15M116.8 22.0L113 15L109.2 22.0\" class=\"accent\"/><path d=\"M51 126L113 15M112.9 23.0L113 15L106.2 19.3\" class=\"accent\"/><text x=\"80\" y=\"140\" text-anchor=\"middle\">H</text><text x=\"140\" y=\"65\" text-anchor=\"middle\">3H</text><text x=\"82\" y=\"62\" text-anchor=\"middle\">√10 H</text><path d=\"M72 126Q72 109 61 107\"/><text x=\"84\" y=\"112\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Declination and inclination rebuild Earth field",
   "solve_new_e_6_5",
   "At a place, Earth field has horizontal component H; compass declination is 30° east of true north and dip is 60° below horizontal. Find geographic north, east and downward components.",
   "Horizontal projection gives B_N=H cos30°=√3H/2, B_E=H sin30°=H/2. Downward B_D=H tan60°=√3H.",
   "<path d=\"M37 119L37 20M40.8 27.0L37 20L33.2 27.0\" class=\"accent\"/><path d=\"M37 119L111 119M104.0 122.8L111 119L104.0 115.2\" class=\"accent\"/><path d=\"M37 119L82 41M81.8 49.0L82 41L75.2 45.2\" class=\"accent\"/><path d=\"M82 41L82 119\" class=\"dash\"/><path d=\"M37 94Q44 93 49 97\"/><path d=\"M167 41L219 41M212.0 44.8L219 41L212.0 37.2\" class=\"accent\"/><path d=\"M219 41L219 131M215.2 124.0L219 131L222.8 124.0\" class=\"accent\"/><path d=\"M167 41L219 131M212.2 126.8L219 131L218.8 123.0\" class=\"accent\"/><path d=\"M187 41Q187 51 177 58\"/><text x=\"37\" y=\"14\" text-anchor=\"middle\">north</text><text x=\"110\" y=\"133\" text-anchor=\"middle\">east</text><text x=\"73\" y=\"74\" text-anchor=\"middle\">H</text><text x=\"58\" y=\"91\" text-anchor=\"middle\">30°</text><text x=\"193\" y=\"28\" text-anchor=\"middle\">H</text><text x=\"240\" y=\"88\" text-anchor=\"middle\">Bᴅ</text><text x=\"206\" y=\"71\" text-anchor=\"middle\">B</text><text x=\"181\" y=\"68\" text-anchor=\"middle\">60°</text>"
  ],
  [
   "Needle oscillation compares two fields",
   "solve_new_e_6_6",
   "A short magnet oscillates in Earth’s horizontal field H with period T. A uniform extra field H points perpendicular to H in the horizontal plane. Find new period.",
   "Resultant field √2H. Magnetic torsional restoring coefficient MB for small angles. T′/T=√(H/(√2H))=2^(−1/4).",
   "<path d=\"M57 124L158 124M151.0 127.8L158 124L151.0 120.2\" class=\"accent\"/><path d=\"M158 124L158 23M161.8 30.0L158 23L154.2 30.0\" class=\"accent\"/><path d=\"M57 124L158 23M155.7 30.7L158 23L150.3 25.3\" class=\"accent\"/><path d=\"M89 84L124 49L131 56L96 91Z\" class=\"fill-soft\"/><text x=\"108\" y=\"140\" text-anchor=\"middle\">H</text><text x=\"177\" y=\"74\" text-anchor=\"middle\">H</text><text x=\"83\" y=\"52\" text-anchor=\"middle\">√2 H</text><text x=\"226\" y=\"45\" text-anchor=\"middle\">needle aligns</text><text x=\"225\" y=\"62\" text-anchor=\"middle\">with resultant</text>"
  ],
  [
   "Axial dipole interaction: count factor 2",
   "solve_new_e_6_7",
   "Two short bar magnets lie collinearly, magnetic moments M₁ and M₂ parallel, centre distance r much larger than either length. Find interaction energy.",
   "At the second magnet B from first is μ₀2M₁/(4πr³) in moment direction. U=−M₂B=−μ₀2M₁M₂/(4πr³); attraction.",
   "<rect x=\"28\" y=\"56\" width=\"77\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><rect x=\"215\" y=\"56\" width=\"77\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><path d=\"M28 38L105 38M98.0 41.8L105 38L98.0 34.2\" class=\"accent\"/><path d=\"M215 38L292 38M285.0 41.8L292 38L285.0 34.2\" class=\"accent\"/><path d=\"M66 110L253 110\" class=\"dash\"/><text x=\"66\" y=\"30\" text-anchor=\"middle\">M₁</text><text x=\"253\" y=\"30\" text-anchor=\"middle\">M₂</text><text x=\"160\" y=\"124\" text-anchor=\"middle\">r</text><text x=\"40\" y=\"72\" text-anchor=\"middle\">S</text><text x=\"93\" y=\"72\" text-anchor=\"middle\">N</text><text x=\"227\" y=\"72\" text-anchor=\"middle\">S</text><text x=\"280\" y=\"72\" text-anchor=\"middle\">N</text>"
  ],
  [
   "Different materials inside the same magnetizing field",
   "solve_new_e_6_8",
   "Three long samples are placed in the same weak uniform magnetizing field H: diamagnetic χ=−0.001, paramagnetic χ=0.01, and vacuum χ=0. Compare induction B.",
   "B=μ₀(H+M)=μ₀(1+χ)H. Hence ratios 0.999:1.01:1. Diamagnet opposes magnetizing field, paramagnet reinforces it.",
   "<path d=\"M20 22L294 22M287.0 25.8L294 22L287.0 18.2\" class=\"accent\"/><rect x=\"24\" y=\"48\" width=\"80\" height=\"50\" rx=\"2\" class=\"fill-soft\"/><rect x=\"120\" y=\"48\" width=\"80\" height=\"50\" rx=\"2\" class=\"fill-soft\"/><rect x=\"216\" y=\"48\" width=\"80\" height=\"50\" rx=\"2\" class=\"fill-soft\"/><path d=\"M88 73L40 73M47.0 69.2L40 73L47.0 76.8\" class=\"accent\"/><path d=\"M135 73L185 73M178.0 76.8L185 73L178.0 69.2\" class=\"accent\"/><text x=\"161\" y=\"14\" text-anchor=\"middle\">H</text><text x=\"64\" y=\"115\" text-anchor=\"middle\">dia: M ←</text><text x=\"160\" y=\"115\" text-anchor=\"middle\">para: M →</text><text x=\"256\" y=\"115\" text-anchor=\"middle\">vacuum</text><text x=\"256\" y=\"77\" text-anchor=\"middle\">M=0</text>"
  ],
  [
   "Hysteresis loops compare heat losses",
   "solve_new_e_6_9",
   "Two ferromagnetic cores of equal volume undergo equal cycles per second. The area of B-H loop of core X is three times that of core Y. Compare average hysteresis power loss.",
   "Energy per unit volume per cycle = enclosed area ∮H dB (positive loss magnitude). Equal volumes and frequencies mean P_X/P_Y=3. Narrow loops favour transformer cores.",
   "<path d=\"M16 75H304M160 12V138\" class=\"dash\"/><path d=\"M280 28C230 28 202 39 192 65C174 112 116 132 40 122C90 122 118 111 128 85C146 38 204 18 280 28Z\" class=\"accent\"/><path d=\"M242 45C208 45 188 52 180 69C165 99 131 109 78 105C112 105 132 98 140 81C155 51 189 41 242 45Z\"/><text x=\"57\" y=\"137\" text-anchor=\"middle\">X</text><text x=\"230\" y=\"58\" text-anchor=\"middle\">Y</text><text x=\"301\" y=\"90\" text-anchor=\"middle\">H</text><text x=\"171\" y=\"18\" text-anchor=\"middle\">B</text>"
  ]
 ],
 "Electromagnetic induction": [
  [
   "Rectangular loop crosses a sharp field strip",
   "solve_new_e_7_0",
   "A square loop side a, resistance R enters a wide uniform field B at speed v and later leaves it. Find induced current in each stage.",
   "During entry and exit |dA/dt|=av, giving |I|=Bav/R. Inside field entirely, constant flux means I=0. Entry field into page increases, so current anticlockwise; exit clockwise.",
   "<rect x=\"110\" y=\"20\" width=\"118\" height=\"109\" rx=\"2\"/><text x=\"120\" y=\"35\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"35\" text-anchor=\"middle\">×</text><text x=\"168\" y=\"35\" text-anchor=\"middle\">×</text><text x=\"192\" y=\"35\" text-anchor=\"middle\">×</text><text x=\"216\" y=\"35\" text-anchor=\"middle\">×</text><text x=\"120\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"168\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"192\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"216\" y=\"59\" text-anchor=\"middle\">×</text><text x=\"120\" y=\"83\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"83\" text-anchor=\"middle\">×</text><text x=\"168\" y=\"83\" text-anchor=\"middle\">×</text><text x=\"192\" y=\"83\" text-anchor=\"middle\">×</text><text x=\"216\" y=\"83\" text-anchor=\"middle\">×</text><text x=\"120\" y=\"107\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"107\" text-anchor=\"middle\">×</text><text x=\"168\" y=\"107\" text-anchor=\"middle\">×</text><text x=\"192\" y=\"107\" text-anchor=\"middle\">×</text><text x=\"216\" y=\"107\" text-anchor=\"middle\">×</text><rect x=\"63\" y=\"49\" width=\"79\" height=\"67\" rx=\"2\"/><path d=\"M20 82L61 82M54.0 85.8L61 82L54.0 78.2\" class=\"accent\"/><path d=\"M74 101L74 65M77.8 72.0L74 65L70.2 72.0\" class=\"accent\"/><text x=\"43\" y=\"68\" text-anchor=\"middle\">v</text><text x=\"168\" y=\"14\" text-anchor=\"middle\">B into page</text><text x=\"103\" y=\"140\" text-anchor=\"middle\">a</text><text x=\"271\" y=\"82\" text-anchor=\"middle\">exit</text>"
  ],
  [
   "Moving bar on diverging rails",
   "solve_new_e_7_1",
   "Two conducting rails meet at an angle 2θ. A perpendicular conducting rod is moved along the bisector from the vertex with speed v in a uniform perpendicular magnetic field B. Find emf after time t.",
   "Rail separation at position x=vt is ℓ=2x tanθ. Motional emf magnitude Bℓv=2Bv²t tanθ. Area method gives same result A=x²tanθ.",
   "<text x=\"129\" y=\"26\" text-anchor=\"middle\">×</text><text x=\"162\" y=\"26\" text-anchor=\"middle\">×</text><text x=\"195\" y=\"26\" text-anchor=\"middle\">×</text><text x=\"228\" y=\"26\" text-anchor=\"middle\">×</text><text x=\"261\" y=\"26\" text-anchor=\"middle\">×</text><text x=\"129\" y=\"51\" text-anchor=\"middle\">×</text><text x=\"162\" y=\"51\" text-anchor=\"middle\">×</text><text x=\"195\" y=\"51\" text-anchor=\"middle\">×</text><text x=\"228\" y=\"51\" text-anchor=\"middle\">×</text><text x=\"261\" y=\"51\" text-anchor=\"middle\">×</text><text x=\"129\" y=\"76\" text-anchor=\"middle\">×</text><text x=\"162\" y=\"76\" text-anchor=\"middle\">×</text><text x=\"195\" y=\"76\" text-anchor=\"middle\">×</text><text x=\"228\" y=\"76\" text-anchor=\"middle\">×</text><text x=\"261\" y=\"76\" text-anchor=\"middle\">×</text><text x=\"129\" y=\"101\" text-anchor=\"middle\">×</text><text x=\"162\" y=\"101\" text-anchor=\"middle\">×</text><text x=\"195\" y=\"101\" text-anchor=\"middle\">×</text><text x=\"228\" y=\"101\" text-anchor=\"middle\">×</text><text x=\"261\" y=\"101\" text-anchor=\"middle\">×</text><text x=\"129\" y=\"126\" text-anchor=\"middle\">×</text><text x=\"162\" y=\"126\" text-anchor=\"middle\">×</text><text x=\"195\" y=\"126\" text-anchor=\"middle\">×</text><text x=\"228\" y=\"126\" text-anchor=\"middle\">×</text><text x=\"261\" y=\"126\" text-anchor=\"middle\">×</text><path d=\"M37 77L299 14M37 77L299 140\"/><path d=\"M213 35L213 120\" class=\"accent\"/><path d=\"M37 77L213 77\" class=\"dash\"/><path d=\"M213 77L276 77M269.0 80.8L276 77L269.0 73.2\" class=\"accent\"/><path d=\"M71 77Q71 70 69 69\"/><text x=\"79\" y=\"62\" text-anchor=\"middle\">θ</text><text x=\"143\" y=\"93\" text-anchor=\"middle\">x=vt</text><text x=\"225\" y=\"60\" text-anchor=\"middle\">ℓ</text><text x=\"257\" y=\"66\" text-anchor=\"middle\">v</text>"
  ],
  [
   "Rotating spoke: speed grows from centre",
   "solve_new_e_7_2",
   "A metal rod of length L rotates with angular speed ω about one end in a magnetic field B perpendicular to rotation plane. Find potential difference between its ends.",
   "At radius r, v=ωr. Slice dr contributes Bωr dr. Integrating 0 to L gives (1/2)BωL². Outer end at higher potential when ω is parallel to B.",
   "<text x=\"39\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"74\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"109\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"179\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"214\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"249\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"284\" y=\"20\" text-anchor=\"middle\">×</text><text x=\"39\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"74\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"109\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"179\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"214\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"249\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"284\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"39\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"74\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"109\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"179\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"214\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"249\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"284\" y=\"72\" text-anchor=\"middle\">×</text><text x=\"39\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"74\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"109\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"179\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"214\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"249\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"284\" y=\"98\" text-anchor=\"middle\">×</text><text x=\"39\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"74\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"109\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"144\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"179\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"214\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"249\" y=\"124\" text-anchor=\"middle\">×</text><text x=\"284\" y=\"124\" text-anchor=\"middle\">×</text><circle cx=\"54\" cy=\"110\" r=\"2.4\" class=\"head\"/><circle cx=\"266\" cy=\"110\" r=\"2.4\" class=\"head\"/><path d=\"M54 110L266 110\" class=\"accent\"/><path d=\"M114 110L114 90M117.8 97.0L114 90L110.2 97.0\" class=\"accent\"/><path d=\"M192 110L192 61M195.8 68.0L192 61L188.2 68.0\" class=\"accent\"/><path d=\"M266 110L266 34M269.8 41.0L266 34L262.2 41.0\" class=\"accent\"/><text x=\"54\" y=\"126\" text-anchor=\"middle\">pivot</text><text x=\"266\" y=\"126\" text-anchor=\"middle\">L</text><text x=\"203\" y=\"48\" text-anchor=\"middle\">ωr</text><text x=\"163\" y=\"142\" text-anchor=\"middle\">integrate along rod</text>"
  ],
  [
   "Flux peak corresponds to zero emf",
   "solve_new_e_7_3",
   "A single loop of area A rotates uniformly in B. At t=0 area vector is parallel to B. At which times in the first period are flux and emf magnitudes maximum?",
   "Φ=BA cosωt; emf=BAω sinωt. |Φ| peaks at t=0,T/2 (again T); |emf| peaks at T/4,3T/4. They differ by a quarter period.",
   "<path d=\"M27 76L300 76\" class=\"dash\"/><path d=\"M27.0 28.0L30.4 28.1L33.8 28.6L37.1 29.3L40.5 30.3L43.9 31.7L47.3 33.2L50.6 35.1L54.0 37.2L57.4 39.5L60.8 42.1L64.1 44.8L67.5 47.8L70.9 50.9L74.3 54.2L77.6 57.6L81.0 61.2L84.4 64.8L87.8 68.5L91.1 72.2L94.5 76.0L97.9 79.8L101.3 83.5L104.6 87.2L108.0 90.8L111.4 94.4L114.8 97.8L118.1 101.1L121.5 104.2L124.9 107.2L128.3 109.9L131.6 112.5L135.0 114.8L138.4 116.9L141.8 118.8L145.1 120.3L148.5 121.7L151.9 122.7L155.3 123.4L158.6 123.9L162.0 124.0L165.4 123.9L168.8 123.4L172.1 122.7L175.5 121.7L178.9 120.3L182.3 118.8L185.6 116.9L189.0 114.8L192.4 112.5L195.8 109.9L199.1 107.2L202.5 104.2L205.9 101.1L209.3 97.8L212.6 94.4L216.0 90.8L219.4 87.2L222.8 83.5L226.1 79.8L229.5 76.0L232.9 72.2L236.3 68.5L239.6 64.8L243.0 61.2L246.4 57.6L249.8 54.2L253.1 50.9L256.5 47.8L259.9 44.8L263.3 42.1L266.6 39.5L270.0 37.2L273.4 35.1L276.8 33.2L280.1 31.7L283.5 30.3L286.9 29.3L290.3 28.6L293.6 28.1L297.0 28.0\"/><path d=\"M27.0 76.0L30.4 72.2L33.8 68.5L37.1 64.8L40.5 61.2L43.9 57.6L47.3 54.2L50.6 50.9L54.0 47.8L57.4 44.8L60.8 42.1L64.1 39.5L67.5 37.2L70.9 35.1L74.3 33.2L77.6 31.7L81.0 30.3L84.4 29.3L87.8 28.6L91.1 28.1L94.5 28.0L97.9 28.1L101.3 28.6L104.6 29.3L108.0 30.3L111.4 31.7L114.8 33.2L118.1 35.1L121.5 37.2L124.9 39.5L128.3 42.1L131.6 44.8L135.0 47.8L138.4 50.9L141.8 54.2L145.1 57.6L148.5 61.2L151.9 64.8L155.3 68.5L158.6 72.2L162.0 76.0L165.4 79.8L168.8 83.5L172.1 87.2L175.5 90.8L178.9 94.4L182.3 97.8L185.6 101.1L189.0 104.2L192.4 107.2L195.8 109.9L199.1 112.5L202.5 114.8L205.9 116.9L209.3 118.8L212.6 120.3L216.0 121.7L219.4 122.7L222.8 123.4L226.1 123.9L229.5 124.0L232.9 123.9L236.3 123.4L239.6 122.7L243.0 121.7L246.4 120.3L249.8 118.8L253.1 116.9L256.5 114.8L259.9 112.5L263.3 109.9L266.6 107.2L270.0 104.2L273.4 101.1L276.8 97.8L280.1 94.4L283.5 90.8L286.9 87.2L290.3 83.5L293.6 79.8L297.0 76.0\" class=\"accent\"/><path d=\"M27 72L27 82\"/><path d=\"M94.5 72L94.5 82\"/><path d=\"M162 72L162 82\"/><path d=\"M229.5 72L229.5 82\"/><path d=\"M297 72L297 82\"/><text x=\"27\" y=\"143\" text-anchor=\"middle\">0</text><text x=\"94\" y=\"143\" text-anchor=\"middle\">T/4</text><text x=\"162\" y=\"143\" text-anchor=\"middle\">T/2</text><text x=\"230\" y=\"143\" text-anchor=\"middle\">3T/4</text><text x=\"297\" y=\"143\" text-anchor=\"middle\">T</text><text x=\"43\" y=\"19\" text-anchor=\"middle\">Φ</text><text x=\"93\" y=\"20\" text-anchor=\"middle\">emf</text>"
  ],
  [
   "RL circuit: initial and final states by substitution",
   "solve_new_e_7_4",
   "An ideal battery E, R and initially unenergized L are connected in series at t=0. Find current at t=L/R and describe voltage division.",
   "I=(E/R)(1−e^(−Rt/L)). At τ=L/R current is 0.632 E/R; V_R=0.632E and V_L=0.368E. At switch-on L blocks changes of current; in DC steady state its voltage is zero.",
   "<path d=\"M35 127L302 127M295.0 130.8L302 127L295.0 123.2\"/><path d=\"M35 127L35 14M38.8 21.0L35 14L31.2 21.0\"/><path d=\"M35 127C78 57 125 34 173 25S260 20 294 20\" class=\"accent\"/><path d=\"M35 20L294 20\" class=\"dash\"/><path d=\"M118 59L118 127\" class=\"dash\"/><circle cx=\"118\" cy=\"59\" r=\"2.4\" class=\"head\"/><text x=\"164\" y=\"14\" text-anchor=\"middle\">E/R</text><text x=\"117\" y=\"143\" text-anchor=\"middle\">τ=L/R</text><text x=\"166\" y=\"56\" text-anchor=\"middle\">0.632 E/R</text><text x=\"19\" y=\"20\" text-anchor=\"middle\">I</text><text x=\"300\" y=\"143\" text-anchor=\"middle\">t</text>"
  ],
  [
   "Induced charge from total flux change",
   "solve_new_e_7_5",
   "A coil resistance R and N turns has area vector initially parallel to uniform field B. It rotates through 90° in time Δt. Find total charge through the coil, independent of speed profile.",
   "Integrate I=−(N/R)dΦ/dt. Net charge magnitude =N|ΔΦ|/R=NBA/R. Reversal by 180° would give 2NBA/R.",
   "<path d=\"M38 33H128V116H38ZM214 33L247 56V105L214 116Z\"/><path d=\"M83 75L160 75M153.0 78.8L160 75L153.0 71.2\" class=\"accent\"/><path d=\"M230 75L230 24M233.8 31.0L230 24L226.2 31.0\" class=\"accent\"/><path d=\"M30 22L153 22M146.0 25.8L153 22L146.0 18.2\" class=\"accent\"/><path d=\"M167 22L291 22M284.0 25.8L291 22L284.0 18.2\" class=\"accent\"/><text x=\"151\" y=\"15\" text-anchor=\"middle\">B →</text><text x=\"83\" y=\"134\" text-anchor=\"middle\">initial Φ=BA</text><text x=\"232\" y=\"134\" text-anchor=\"middle\">final Φ=0</text><text x=\"175\" y=\"63\" text-anchor=\"middle\">90°</text>"
  ],
  [
   "Loop pulled away from a long current-carrying wire",
   "solve_new_e_7_6",
   "A rectangular loop moves directly away from a long straight wire carrying upward current I in the plane of the loop, on the right side of the wire. Find induced current direction.",
   "To the right of upward current, B is into page and decreases as loop recedes. Lenz law requires an into-page induced field, so clockwise current.",
   "<path d=\"M55 14L55 135\"/><path d=\"M55 108L55 34M58.8 41.0L55 34L51.2 41.0\" class=\"accent\"/><rect x=\"127\" y=\"32\" width=\"105\" height=\"85\" rx=\"2\"/><text x=\"139\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"163\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"187\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"211\" y=\"46\" text-anchor=\"middle\">×</text><text x=\"139\" y=\"73\" text-anchor=\"middle\">×</text><text x=\"163\" y=\"73\" text-anchor=\"middle\">×</text><text x=\"187\" y=\"73\" text-anchor=\"middle\">×</text><text x=\"211\" y=\"73\" text-anchor=\"middle\">×</text><text x=\"139\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"163\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"187\" y=\"100\" text-anchor=\"middle\">×</text><text x=\"211\" y=\"100\" text-anchor=\"middle\">×</text><path d=\"M232 71L294 71M287.0 74.8L294 71L287.0 67.2\" class=\"accent\"/><path d=\"M147 32L207 32M200.0 35.8L207 32L200.0 28.2\" class=\"accent\"/><path d=\"M232 44L232 102M228.2 95.0L232 102L235.8 95.0\" class=\"accent\"/><text x=\"37\" y=\"66\" text-anchor=\"middle\">I</text><text x=\"263\" y=\"59\" text-anchor=\"middle\">v</text><text x=\"180\" y=\"133\" text-anchor=\"middle\">clockwise</text>"
  ],
  [
   "Mutual induction at switch-on and switch-off",
   "solve_new_e_7_7",
   "Two nearby coaxial coils are wound in the same sense; current in primary rises then becomes constant and later falls to zero. Describe secondary current direction relative to primary.",
   "With increasing primary flux, induced current opposes that flux (opposite to primary). At constant current no emf. On decreasing flux, secondary reinforces original flux (same as primary).",
   "<path d=\"M35 86H55Q55 45 65 45T75 86Q75 45 85 45T95 86Q95 45 105 45T115 86Q115 45 125 45T135 86H150M170 86H185Q185 45 195 45T205 86Q205 45 215 45T225 86Q225 45 235 45T245 86Q245 45 255 45T265 86H285\"/><path d=\"M95 105L225 105M218.0 108.8L225 105L218.0 101.2\" class=\"accent\"/><text x=\"92\" y=\"31\" text-anchor=\"middle\">primary</text><text x=\"225\" y=\"31\" text-anchor=\"middle\">secondary</text><text x=\"160\" y=\"122\" text-anchor=\"middle\">common flux</text><text x=\"92\" y=\"141\" text-anchor=\"middle\">rising → opposed</text>"
  ],
  [
   "Magnetic braking on sliding rails: terminal speed",
   "solve_new_e_7_8",
   "A rod of mass m and length ℓ slides down frictionless inclined conducting rails, closed by resistance R. A magnetic field B is perpendicular to the rail plane. Incline angle θ. Find terminal speed.",
   "emf=Bℓv and I=Bℓv/R. Magnetic drag B Iℓ=B²ℓ²v/R. Along rails terminal when mg sinθ equals drag: v_t=mgR sinθ/(B²ℓ²).",
   "<path d=\"M27 24L286 102M27 66L286 144\"/><path d=\"M180 70L180 112\" class=\"accent\"/><text x=\"77\" y=\"39\" text-anchor=\"middle\">×</text><text x=\"114\" y=\"39\" text-anchor=\"middle\">×</text><text x=\"151\" y=\"39\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"39\" text-anchor=\"middle\">×</text><text x=\"77\" y=\"63\" text-anchor=\"middle\">×</text><text x=\"114\" y=\"63\" text-anchor=\"middle\">×</text><text x=\"151\" y=\"63\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"63\" text-anchor=\"middle\">×</text><text x=\"77\" y=\"87\" text-anchor=\"middle\">×</text><text x=\"114\" y=\"87\" text-anchor=\"middle\">×</text><text x=\"151\" y=\"87\" text-anchor=\"middle\">×</text><text x=\"188\" y=\"87\" text-anchor=\"middle\">×</text><path d=\"M190 93L270 117M262.2 118.7L270 117L264.4 111.3\" class=\"accent\"/><path d=\"M174 89L112 70M119.8 68.4L112 70L117.6 75.7\" class=\"accent\"/><text x=\"259\" y=\"109\" text-anchor=\"middle\">v</text><text x=\"111\" y=\"59\" text-anchor=\"middle\">BIL</text><text x=\"196\" y=\"67\" text-anchor=\"middle\">rod ℓ</text><text x=\"53\" y=\"91\" text-anchor=\"middle\">rail plane</text>"
  ],
  [
   "Triangular current ramp: inductor power signs",
   "solve_new_e_7_9",
   "An inductor L carries current rising linearly from 0 to I₀ over time T, then falling linearly back to zero over time T. Determine induced emf and net energy transfer.",
   "e=−L dI/dt equals −LI₀/T on rising ramp, +LI₀/T on falling ramp. Energy stored at peak is LI₀²/2 and returned during fall; net work over whole ideal cycle is zero.",
   "<path d=\"M30 122L302 122M295.0 125.8L302 122L295.0 118.2\"/><path d=\"M30 122L30 14M33.8 21.0L30 14L26.2 21.0\"/><path d=\"M30 122L160 22L290 122\" class=\"accent\"/><path d=\"M160 22L160 122\" class=\"dash\"/><path d=\"M60 93L110 54M106.8 61.3L110 54L102.1 55.3\" class=\"accent\"/><path d=\"M210 60L260 99M252.1 97.7L260 99L256.8 91.7\" class=\"accent\"/><text x=\"160\" y=\"14\" text-anchor=\"middle\">I₀</text><text x=\"160\" y=\"142\" text-anchor=\"middle\">T</text><text x=\"290\" y=\"142\" text-anchor=\"middle\">2T</text><text x=\"19\" y=\"17\" text-anchor=\"middle\">I</text><text x=\"84\" y=\"43\" text-anchor=\"middle\">e &lt; 0</text><text x=\"239\" y=\"43\" text-anchor=\"middle\">e &gt; 0</text>"
  ]
 ],
 "Alternating current": [
  [
   "Read the half-power frequencies",
   "solve_new_r_0",
   "A series RLC has half-power frequencies 40 Hz and 90 Hz. Find resonance frequency and bandwidth.",
   "At either half-power point |Xₗ−X꜀|=R. The two frequencies multiply to f₀². f₀=√(40×90)=60 Hz; Δf=50 Hz.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">I²</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">f</text><path d=\"M34 119Q55 118 85 101T120 45Q146 2 172 32T215 90Q250 111 300 119\" class=\"accent\"/><path d=\"M34 78L300 78\" class=\"dash\"/><path d=\"M102 78L102 124\" class=\"dash\"/><path d=\"M146 24L146 124\" class=\"dash\"/><path d=\"M203 78L203 124\" class=\"dash\"/><text x=\"102\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">40</text><text x=\"146\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">f₀</text><text x=\"203\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">90</text><text x=\"55\" y=\"72\" text-anchor=\"middle\" style=\"font-size:11.5px\">½ max</text>"
  ],
  [
   "Recover L and C by swapping frequency",
   "solve_new_r_1",
   "At ω=100 rad/s, Xₗ=3 Ω and X꜀=12 Ω. What is the resonant angular frequency?",
   "Xₗ scales with ω while X꜀ scales as 1/ω. Their intersection satisfies ω/100=√(12/3)=2, so ω₀=200 rad/s.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">X</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">ω</text><path d=\"M34 122L290 20\" class=\"accent\"/><path d=\"M52 12Q75 72 120 91T290 112\"/><path d=\"M162 71L162 124\" class=\"dash\"/><text x=\"162\" y=\"139\" text-anchor=\"middle\" style=\"font-size:11.5px\">ω₀</text><text x=\"247\" y=\"35\" text-anchor=\"middle\" style=\"font-size:11.5px\">Xₗ ∝ ω</text><text x=\"251\" y=\"102\" text-anchor=\"middle\" style=\"font-size:11.5px\">X꜀ ∝ 1/ω</text>"
  ],
  [
   "Recover component voltages from vectors",
   "solve_new_r_2",
   "R, L and C in series have RMS voltages 12 V, 30 V and 14 V. Find source voltage and tan φ.",
   "Net reactive voltage = 30−14=16 V upward. Right triangle gives V=20 V and tan φ=16/12=4/3.",
   "<path d=\"M50 116L146 116\" class=\"accent\"/><path d=\"M139.8 119.2L146 116L139.8 112.8\" class=\"accent\"/><path d=\"M146 116L146 22\" class=\"accent\"/><path d=\"M149.2 28.2L146 22L142.8 28.2\" class=\"accent\"/><path d=\"M146 22L146 66\"/><path d=\"M142.8 59.8L146 66L149.2 59.8\"/><path d=\"M50 116L146 66\"/><path d=\"M141.9 71.7L146 66L139.0 66.1\"/><text x=\"98\" y=\"132\" text-anchor=\"middle\" style=\"font-size:11.5px\">12 V</text><text x=\"178\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11.5px\">30 V</text><text x=\"112\" y=\"30\" text-anchor=\"middle\" style=\"font-size:11.5px\">14 V down</text><text x=\"93\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><text x=\"174\" y=\"102\" text-anchor=\"middle\" style=\"font-size:11.5px\">net 16 V</text>"
  ],
  [
   "Series capacitor for unity power factor",
   "solve_new_r_3",
   "A coil has R=6 Ω and L=0.08 H on 50 rad/s AC. Find series C that makes current in phase.",
   "Draw the upward inductive voltage and equal downward capacitive voltage: ωL=1/(ωC), so C=1/(2500×0.08)=5 mF.",
   "<path d=\"M20 50H29M91 50H129M191 50H229M291 50H300V120H184M136 120H20V50\"/><rect x=\"29\" y=\"39\" width=\"62\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"60\" y=\"54\" text-anchor=\"middle\" style=\"font-size:11.5px\">6 Ω</text><rect x=\"129\" y=\"39\" width=\"62\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"54\" text-anchor=\"middle\" style=\"font-size:11.5px\">L=0.08 H</text><rect x=\"229\" y=\"39\" width=\"62\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"260\" y=\"54\" text-anchor=\"middle\" style=\"font-size:11.5px\">C=?</text><rect x=\"136\" y=\"108\" width=\"48\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"124\" text-anchor=\"middle\" style=\"font-size:11.5px\">~</text><text x=\"160\" y=\"25\" text-anchor=\"middle\" style=\"font-size:11.5px\">ω=50 rad/s</text><path d=\"M95 96L145 96\" class=\"accent\"/><path d=\"M138.8 99.2L145 96L138.8 92.8\" class=\"accent\"/><path d=\"M145 96L145 64\" class=\"accent\"/><path d=\"M148.2 70.2L145 64L141.8 70.2\" class=\"accent\"/><path d=\"M145 64L145 96\"/><path d=\"M141.8 89.8L145 96L148.2 89.8\"/><text x=\"197\" y=\"86\" text-anchor=\"middle\" style=\"font-size:11.5px\">Xₗ=X꜀</text>"
  ],
  [
   "Find total current of a parallel RC",
   "solve_new_r_4",
   "A 100 V RMS source supplies 50 Ω in parallel with a capacitor of reactance 25 Ω. Find source current.",
   "The branch currents are 2 A along V and 4 A ahead by 90°. Vector sum =√(2²+4²)=2√5 A, leading.",
   "<path d=\"M25 20H139M139 126H25V88M25 62V20M83 20V48M83 70V126M139 20V58M139 78V126\"/><circle cx=\"25\" cy=\"75\" r=\"13\"/><text x=\"25\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11.5px\">~</text><rect x=\"70\" y=\"48\" width=\"26\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"83\" y=\"63\" text-anchor=\"middle\" style=\"font-size:10px\">50Ω</text><path d=\"M125 58H153M125 78H153\"/><text x=\"139\" y=\"96\" text-anchor=\"middle\" style=\"font-size:11.5px\">25 Ω</text><path d=\"M182 119L220 119\" class=\"accent\"/><path d=\"M213.8 122.2L220 119L213.8 115.8\" class=\"accent\"/><path d=\"M220 119L220 43\" class=\"accent\"/><path d=\"M223.2 49.2L220 43L216.8 49.2\" class=\"accent\"/><path d=\"M182 119L220 43\"/><path d=\"M220.0 50.0L220 43L214.4 47.2\"/><text x=\"202\" y=\"138\" text-anchor=\"middle\" style=\"font-size:11.5px\">2 A</text><text x=\"244\" y=\"85\" text-anchor=\"middle\" style=\"font-size:11.5px\">4 A</text><text x=\"195\" y=\"72\" text-anchor=\"middle\" style=\"font-size:11.5px\">I</text>"
  ],
  [
   "Estimate RMS of a triangular waveform",
   "solve_new_r_5",
   "A symmetric triangular AC voltage has peak 12 V. Find RMS.",
   "Over each straight ramp voltage is uniformly distributed from 0 to 12 in magnitude. Mean v²=Vₘ²/3, so Vᵣₘₛ=4√3 V.",
   "<path d=\"M22 73H305M35 12V134\"/><path d=\"M35 73L100 18L165 73L230 128L295 73\" class=\"accent\"/><path d=\"M35 18L100 18\" class=\"dash\"/><text x=\"21\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">12</text><text x=\"11\" y=\"133\" text-anchor=\"middle\" style=\"font-size:11.5px\">−12</text><text x=\"100\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">T/4</text><text x=\"165\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">T/2</text><text x=\"295\" y=\"63\" text-anchor=\"middle\" style=\"font-size:11.5px\">T</text>"
  ],
  [
   "Electrothermal comparison of waveforms",
   "solve_new_r_6",
   "A resistor gets a 10 V sinusoid (peak) for one half of each period and zero for the rest. What DC voltage heats it equally?",
   "Full sine gives mean V²=Vₘ²/2. Half-wave conduction halves this to Vₘ²/4, giving RMS=5 V.",
   "<path d=\"M32 18V122H302\"/><path d=\"M35.0 122.0 L36.6 118.5 L38.1 114.9 L39.7 111.4 L41.3 107.9 L42.8 104.4 L44.4 101.0 L45.9 97.6 L47.5 94.2 L49.1 90.8 L50.6 87.6 L52.2 84.3 L53.8 81.1 L55.3 78.0 L56.9 75.0 L58.4 72.0 L60.0 69.1 L61.6 66.3 L63.1 63.5 L64.7 60.9 L66.3 58.4 L67.8 55.9 L69.4 53.6 L70.9 51.3 L72.5 49.2 L74.1 47.2 L75.6 45.3 L77.2 43.5 L78.8 41.8 L80.3 40.3 L81.9 38.9 L83.4 37.6 L85.0 36.4 L86.6 35.4 L88.1 34.5 L89.7 33.7 L91.3 33.1 L92.8 32.6 L94.4 32.3 L95.9 32.1 L97.5 32.0 L99.1 32.1 L100.6 32.3 L102.2 32.6 L103.8 33.1 L105.3 33.7 L106.9 34.5 L108.4 35.4 L110.0 36.4 L111.6 37.6 L113.1 38.9 L114.7 40.3 L116.3 41.8 L117.8 43.5 L119.4 45.3 L120.9 47.2 L122.5 49.2 L124.1 51.3 L125.6 53.6 L127.2 55.9 L128.8 58.4 L130.3 60.9 L131.9 63.5 L133.4 66.3 L135.0 69.1 L136.6 72.0 L138.1 75.0 L139.7 78.0 L141.3 81.1 L142.8 84.3 L144.4 87.6 L145.9 90.8 L147.5 94.2 L149.1 97.6 L150.6 101.0 L152.2 104.4 L153.8 107.9 L155.3 111.4 L156.9 114.9 L158.4 118.5 L160.0 122.0\" class=\"accent\"/><path d=\"M160 122L285 122\" class=\"accent\"/><path d=\"M35 32L97 32\" class=\"dash\"/><text x=\"15\" y=\"36\" text-anchor=\"middle\" style=\"font-size:11.5px\">10</text><text x=\"160\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">T/2</text><text x=\"280\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">T</text>"
  ],
  [
   "Read current from a cut-off phase",
   "solve_new_r_7",
   "For a lossless inductive load, v=V₀cosωt. Which current waveform represents it?",
   "Voltage leads current by π/2; i=I₀sinωt. At maximum voltage on the rising-current branch current is zero.",
   "<path d=\"M20 77H300M35 12V140\"/><path d=\"M35.0 77.0 L38.1 73.3 L41.3 69.6 L44.4 66.0 L47.5 62.5 L50.6 59.0 L53.8 55.7 L56.9 52.4 L60.0 49.4 L63.1 46.5 L66.3 43.8 L69.4 41.3 L72.5 39.0 L75.6 36.9 L78.8 35.1 L81.9 33.6 L85.0 32.3 L88.1 31.3 L91.3 30.6 L94.4 30.1 L97.5 30.0 L100.6 30.1 L103.8 30.6 L106.9 31.3 L110.0 32.3 L113.1 33.6 L116.3 35.1 L119.4 36.9 L122.5 39.0 L125.6 41.3 L128.8 43.8 L131.9 46.5 L135.0 49.4 L138.1 52.4 L141.3 55.7 L144.4 59.0 L147.5 62.5 L150.6 66.0 L153.8 69.6 L156.9 73.3 L160.0 77.0 L163.1 80.7 L166.3 84.4 L169.4 88.0 L172.5 91.5 L175.6 95.0 L178.8 98.3 L181.9 101.6 L185.0 104.6 L188.1 107.5 L191.3 110.2 L194.4 112.7 L197.5 115.0 L200.6 117.1 L203.8 118.9 L206.9 120.4 L210.0 121.7 L213.1 122.7 L216.3 123.4 L219.4 123.9 L222.5 124.0 L225.6 123.9 L228.8 123.4 L231.9 122.7 L235.0 121.7 L238.1 120.4 L241.3 118.9 L244.4 117.1 L247.5 115.0 L250.6 112.7 L253.8 110.2 L256.9 107.5 L260.0 104.6 L263.1 101.6 L266.3 98.3 L269.4 95.0 L272.5 91.5 L275.6 88.0 L278.8 84.4 L281.9 80.7 L285.0 77.0\" class=\"accent\"/><path d=\"M35.0 30.0 L38.1 30.1 L41.3 30.6 L44.4 31.3 L47.5 32.3 L50.6 33.6 L53.8 35.1 L56.9 36.9 L60.0 39.0 L63.1 41.3 L66.3 43.8 L69.4 46.5 L72.5 49.4 L75.6 52.4 L78.8 55.7 L81.9 59.0 L85.0 62.5 L88.1 66.0 L91.3 69.6 L94.4 73.3 L97.5 77.0 L100.6 80.7 L103.8 84.4 L106.9 88.0 L110.0 91.5 L113.1 95.0 L116.3 98.3 L119.4 101.6 L122.5 104.6 L125.6 107.5 L128.8 110.2 L131.9 112.7 L135.0 115.0 L138.1 117.1 L141.3 118.9 L144.4 120.4 L147.5 121.7 L150.6 122.7 L153.8 123.4 L156.9 123.9 L160.0 124.0 L163.1 123.9 L166.3 123.4 L169.4 122.7 L172.5 121.7 L175.6 120.4 L178.8 118.9 L181.9 117.1 L185.0 115.0 L188.1 112.7 L191.3 110.2 L194.4 107.5 L197.5 104.6 L200.6 101.6 L203.8 98.3 L206.9 95.0 L210.0 91.5 L213.1 88.0 L216.3 84.4 L219.4 80.7 L222.5 77.0 L225.6 73.3 L228.8 69.6 L231.9 66.0 L235.0 62.5 L238.1 59.0 L241.3 55.7 L244.4 52.4 L247.5 49.4 L250.6 46.5 L253.8 43.8 L256.9 41.3 L260.0 39.0 L263.1 36.9 L266.3 35.1 L269.4 33.6 L272.5 32.3 L275.6 31.3 L278.8 30.6 L281.9 30.1 L285.0 30.0\"/><text x=\"47\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><text x=\"105\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">i</text><path d=\"M35 25L35 127\" class=\"dash\"/><text x=\"285\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">t</text>"
  ],
  [
   "Voltage magnification at series resonance",
   "solve_new_r_8",
   "At series resonance, R=4 Ω, Xₗ=X꜀=60 Ω and source RMS voltage is 12 V. Find RMS voltage across L and C.",
   "The net reactance cancels, so I=V/R=3 A. Individual reactive voltages are each 3×60=180 V RMS, equal and opposite. Source voltage is only 12 V.",
   "<path d=\"M43 75L76 75\" class=\"accent\"/><path d=\"M69.8 78.2L76 75L69.8 71.8\" class=\"accent\"/><path d=\"M76 75L76 10\" class=\"accent\"/><path d=\"M79.2 16.2L76 10L72.8 16.2\" class=\"accent\"/><path d=\"M76 10L76 75\"/><path d=\"M72.8 68.8L76 75L79.2 68.8\"/><text x=\"60\" y=\"91\" text-anchor=\"middle\" style=\"font-size:11.5px\">12 V</text><text x=\"126\" y=\"26\" text-anchor=\"middle\" style=\"font-size:11.5px\">Vₗ=180 V</text><text x=\"132\" y=\"58\" text-anchor=\"middle\" style=\"font-size:11.5px\">V꜀=180 V</text><text x=\"230\" y=\"112\" text-anchor=\"middle\" style=\"font-size:11.5px\">Vₗ + V꜀ = 0</text>"
  ],
  [
   "Use transformer ampere-turn balance",
   "solve_new_r_9",
   "Ideal transformer has 500 primary turns, 100 secondary turns and a 4 Ω secondary load. Find primary input current when primary is 100 V RMS.",
   "Vₛ=20 V and Iₛ=5 A. Compare NₚIₚ=NₛIₛ, so Iₚ=1 A (neglect magnetising current).",
   "<rect x=\"117\" y=\"25\" width=\"86\" height=\"100\" rx=\"3\" class=\"fill-soft\"/><rect x=\"135\" y=\"45\" width=\"50\" height=\"60\" rx=\"3\" class=\"\"/><path d=\"M42 45H102Q130 45 102 55Q130 55 102 65Q130 65 102 75Q130 75 102 85Q130 85 102 95H42V45\"/><path d=\"M215 53Q190 53 215 67Q190 67 215 81H279V53Z\"/><text x=\"73\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">500 turns</text><text x=\"245\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">100 turns</text><text x=\"269\" y=\"107\" text-anchor=\"middle\" style=\"font-size:11.5px\">4 Ω</text><text x=\"63\" y=\"125\" text-anchor=\"middle\" style=\"font-size:11.5px\">100 V</text>"
  ]
 ],
 "Electromagnetic waves": [
  [
   "Recover propagation from component signs",
   "solve_new_r_10",
   "At one point in vacuum an EM wave has E along +y and B along −z. Which direction is propagation?",
   "Use E×B. y×(−z)=−x. Draw the mutually perpendicular axes before choosing sign.",
   "<path d=\"M160 80L270 80\"/><path d=\"M263.8 83.2L270 80L263.8 76.8\"/><path d=\"M160 80L160 15\" class=\"accent\"/><path d=\"M163.2 21.2L160 15L156.8 21.2\" class=\"accent\"/><path d=\"M160 80L98 123\" class=\"accent\"/><path d=\"M101.3 116.8L98 123L104.9 122.0\" class=\"accent\"/><path d=\"M160 80L41 80\"/><path d=\"M47.2 76.8L41 80L47.2 83.2\"/><text x=\"281\" y=\"84\" text-anchor=\"middle\" style=\"font-size:11.5px\">+x</text><text x=\"160\" y=\"10\" text-anchor=\"middle\" style=\"font-size:11.5px\">E,+y</text><text x=\"80\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">B,−z</text><text x=\"28\" y=\"84\" text-anchor=\"middle\" style=\"font-size:11.5px\">−x</text>"
  ],
  [
   "Follow the moving crest at two instants",
   "solve_new_r_11",
   "E=E₀sin(kx+ωt). Which way does the wave move?",
   "Track fixed phase kx+ωt=constant; increasing t means decreasing x. Wave travels in −x.",
   "<path d=\"M22 79H301\"/><path d=\"M35.0 79.0 L38.1 75.5 L41.3 72.1 L44.4 68.7 L47.5 65.4 L50.6 62.2 L53.8 59.0 L56.9 56.0 L60.0 53.1 L63.1 50.4 L66.3 47.9 L69.4 45.5 L72.5 43.4 L75.6 41.5 L78.8 39.8 L81.9 38.3 L85.0 37.2 L88.1 36.2 L91.3 35.5 L94.4 35.1 L97.5 35.0 L100.6 35.1 L103.8 35.5 L106.9 36.2 L110.0 37.2 L113.1 38.3 L116.3 39.8 L119.4 41.5 L122.5 43.4 L125.6 45.5 L128.8 47.9 L131.9 50.4 L135.0 53.1 L138.1 56.0 L141.3 59.0 L144.4 62.2 L147.5 65.4 L150.6 68.7 L153.8 72.1 L156.9 75.5 L160.0 79.0 L163.1 82.5 L166.3 85.9 L169.4 89.3 L172.5 92.6 L175.6 95.8 L178.8 99.0 L181.9 102.0 L185.0 104.9 L188.1 107.6 L191.3 110.1 L194.4 112.5 L197.5 114.6 L200.6 116.5 L203.8 118.2 L206.9 119.7 L210.0 120.8 L213.1 121.8 L216.3 122.5 L219.4 122.9 L222.5 123.0 L225.6 122.9 L228.8 122.5 L231.9 121.8 L235.0 120.8 L238.1 119.7 L241.3 118.2 L244.4 116.5 L247.5 114.6 L250.6 112.5 L253.8 110.1 L256.9 107.6 L260.0 104.9 L263.1 102.0 L266.3 99.0 L269.4 95.8 L272.5 92.6 L275.6 89.3 L278.8 85.9 L281.9 82.5 L285.0 79.0\" class=\"accent\"/><path d=\"M5.0 79.0 L8.1 76.2 L11.3 73.4 L14.4 70.6 L17.5 67.9 L20.6 65.2 L23.8 62.7 L26.9 60.2 L30.0 57.8 L33.1 55.6 L36.3 53.5 L39.4 51.6 L42.5 49.9 L45.6 48.3 L48.8 46.9 L51.9 45.7 L55.0 44.8 L58.1 44.0 L61.3 43.4 L64.4 43.1 L67.5 43.0 L70.6 43.1 L73.8 43.4 L76.9 44.0 L80.0 44.8 L83.1 45.7 L86.3 46.9 L89.4 48.3 L92.5 49.9 L95.6 51.6 L98.8 53.5 L101.9 55.6 L105.0 57.8 L108.1 60.2 L111.3 62.7 L114.4 65.2 L117.5 67.9 L120.6 70.6 L123.8 73.4 L126.9 76.2 L130.0 79.0 L133.1 81.8 L136.3 84.6 L139.4 87.4 L142.5 90.1 L145.6 92.8 L148.8 95.3 L151.9 97.8 L155.0 100.2 L158.1 102.4 L161.3 104.5 L164.4 106.4 L167.5 108.1 L170.6 109.7 L173.8 111.1 L176.9 112.3 L180.0 113.2 L183.1 114.0 L186.3 114.6 L189.4 114.9 L192.5 115.0 L195.6 114.9 L198.8 114.6 L201.9 114.0 L205.0 113.2 L208.1 112.3 L211.3 111.1 L214.4 109.7 L217.5 108.1 L220.6 106.4 L223.8 104.5 L226.9 102.4 L230.0 100.2 L233.1 97.8 L236.3 95.3 L239.4 92.8 L242.5 90.1 L245.6 87.4 L248.8 84.6 L251.9 81.8 L255.0 79.0\"/><path d=\"M99 18L68 18\" class=\"accent\"/><path d=\"M74.2 14.8L68 18L74.2 21.2\" class=\"accent\"/><text x=\"130\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">later crest shifts left</text>"
  ],
  [
   "Count field antinodes in a standing EM wave",
   "solve_new_r_12",
   "Two counterpropagating equal waves form E=2E₀sin(kx)cosωt. Where are the electric nodes in 0≤x≤λ?",
   "Node means sin(kx)=0 independently of time. x=0, λ/2, λ. Magnetic nodes are displaced by λ/4.",
   "<path d=\"M28 77H296\"/><path d=\"M28.0 77.0 L31.4 73.5 L34.7 70.0 L38.0 66.5 L41.4 63.1 L44.8 59.8 L48.1 56.6 L51.5 53.5 L54.8 50.5 L58.1 47.8 L61.5 45.2 L64.8 42.8 L68.2 40.6 L71.5 38.6 L74.9 36.9 L78.3 35.4 L81.6 34.2 L85.0 33.2 L88.3 32.6 L91.7 32.1 L95.0 32.0 L98.3 32.1 L101.7 32.6 L105.0 33.2 L108.4 34.2 L111.8 35.4 L115.1 36.9 L118.5 38.6 L121.8 40.6 L125.2 42.8 L128.5 45.2 L131.8 47.8 L135.2 50.5 L138.6 53.5 L141.9 56.6 L145.3 59.8 L148.6 63.1 L151.9 66.5 L155.3 70.0 L158.7 73.5 L162.0 77.0 L165.3 80.5 L168.7 84.0 L172.1 87.5 L175.4 90.9 L178.8 94.2 L182.1 97.4 L185.4 100.5 L188.8 103.5 L192.2 106.2 L195.5 108.8 L198.8 111.2 L202.2 113.4 L205.6 115.4 L208.9 117.1 L212.3 118.6 L215.6 119.8 L218.9 120.8 L222.3 121.4 L225.7 121.9 L229.0 122.0 L232.3 121.9 L235.7 121.4 L239.1 120.8 L242.4 119.8 L245.8 118.6 L249.1 117.1 L252.4 115.4 L255.8 113.4 L259.1 111.2 L262.5 108.8 L265.9 106.2 L269.2 103.5 L272.6 100.5 L275.9 97.4 L279.3 94.2 L282.6 90.9 L285.9 87.5 L289.3 84.0 L292.6 80.5 L296.0 77.0\" class=\"accent\"/><path d=\"M28.0 77.0 L31.4 80.5 L34.7 84.0 L38.0 87.5 L41.4 90.9 L44.8 94.2 L48.1 97.4 L51.5 100.5 L54.8 103.5 L58.1 106.2 L61.5 108.8 L64.8 111.2 L68.2 113.4 L71.5 115.4 L74.9 117.1 L78.3 118.6 L81.6 119.8 L85.0 120.8 L88.3 121.4 L91.7 121.9 L95.0 122.0 L98.3 121.9 L101.7 121.4 L105.0 120.8 L108.4 119.8 L111.8 118.6 L115.1 117.1 L118.5 115.4 L121.8 113.4 L125.2 111.2 L128.5 108.8 L131.8 106.2 L135.2 103.5 L138.6 100.5 L141.9 97.4 L145.3 94.2 L148.6 90.9 L151.9 87.5 L155.3 84.0 L158.7 80.5 L162.0 77.0 L165.3 73.5 L168.7 70.0 L172.1 66.5 L175.4 63.1 L178.8 59.8 L182.1 56.6 L185.4 53.5 L188.8 50.5 L192.2 47.8 L195.5 45.2 L198.8 42.8 L202.2 40.6 L205.6 38.6 L208.9 36.9 L212.3 35.4 L215.6 34.2 L218.9 33.2 L222.3 32.6 L225.7 32.1 L229.0 32.0 L232.3 32.1 L235.7 32.6 L239.1 33.2 L242.4 34.2 L245.8 35.4 L249.1 36.9 L252.4 38.6 L255.8 40.6 L259.1 42.8 L262.5 45.2 L265.9 47.8 L269.2 50.5 L272.6 53.5 L275.9 56.6 L279.3 59.8 L282.6 63.1 L285.9 66.5 L289.3 70.0 L292.6 73.5 L296.0 77.0\"/><circle cx=\"28\" cy=\"77\" r=\"2\" class=\"fill-soft\"/><circle cx=\"162\" cy=\"77\" r=\"2\" class=\"fill-soft\"/><circle cx=\"296\" cy=\"77\" r=\"2\" class=\"fill-soft\"/><text x=\"28\" y=\"136\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"162\" y=\"136\" text-anchor=\"middle\" style=\"font-size:11.5px\">λ/2</text><text x=\"296\" y=\"136\" text-anchor=\"middle\" style=\"font-size:11.5px\">λ</text>"
  ],
  [
   "Use projected area for intercepted light",
   "solve_new_r_13",
   "Intensity 600 W/m² hits a 0.2 m² flat absorbing surface whose normal makes 60° with the beam. What power is absorbed?",
   "Project onto a plane perpendicular to the rays. P=IAcos60°=60 W.",
   "<path d=\"M150 105L243 51\" class=\"accent\"/><path d=\"M195 79L149 0\"/><path d=\"M154.9 3.8L149 0L149.4 7.0\"/><text x=\"141\" y=\"12\" text-anchor=\"middle\" style=\"font-size:11.5px\">normal</text><path d=\"M25 55L236 55\" class=\"accent\"/><path d=\"M229.8 58.2L236 55L229.8 51.8\" class=\"accent\"/><path d=\"M25 75L202 75\" class=\"accent\"/><path d=\"M195.8 78.2L202 75L195.8 71.8\" class=\"accent\"/><path d=\"M25 95L167 95\" class=\"accent\"/><path d=\"M160.8 98.2L167 95L160.8 91.8\" class=\"accent\"/><text x=\"75\" y=\"43\" text-anchor=\"middle\" style=\"font-size:11.5px\">I</text><text x=\"260\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">A cos θ</text>"
  ],
  [
   "Oblique reflection transfers normal momentum",
   "solve_new_r_14",
   "A perfectly reflecting mirror intercepts 10 W of light at 60° to its normal. Find force magnitude.",
   "Tangential momentum cancels; each photon reverses its normal component. F=2Pcos60°/c=10/c N≈3.33×10⁻⁸ N.",
   "<path d=\"M180 12L180 140\"/><path d=\"M32 76L295 76\" class=\"dash\"/><path d=\"M143 140L180 76\" class=\"accent\"/><path d=\"M179.6 83.0L180 76L174.1 79.8\" class=\"accent\"/><path d=\"M180 76L143 12\" class=\"accent\"/><path d=\"M148.9 15.8L143 12L143.4 19.0\" class=\"accent\"/><path d=\"M180 76L272 76\"/><path d=\"M265.8 79.2L272 76L265.8 72.8\"/><text x=\"241\" y=\"64\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"112\" y=\"89\" text-anchor=\"middle\" style=\"font-size:11.5px\">60°</text><text x=\"226\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">mirror</text>"
  ],
  [
   "Net flux of two opposing beams",
   "solve_new_r_15",
   "Two independent light beams of intensities 500 and 200 W/m² travel in opposite directions. What is the net average energy flux?",
   "Poynting vectors subtract. Net flux=300 W/m² in direction of stronger beam. Energy densities add; assume incoherent beams.",
   "<path d=\"M26 47L286 47\" class=\"accent\"/><path d=\"M279.8 50.2L286 47L279.8 43.8\" class=\"accent\"/><path d=\"M286 95L26 95\"/><path d=\"M32.2 91.8L26 95L32.2 98.2\"/><text x=\"160\" y=\"34\" text-anchor=\"middle\" style=\"font-size:11.5px\">500 W/m²</text><text x=\"160\" y=\"119\" text-anchor=\"middle\" style=\"font-size:11.5px\">200 W/m²</text><path d=\"M160 15L160 134\" class=\"dash\"/>"
  ],
  [
   "Use wavelength change across an interface",
   "solve_new_r_16",
   "Visible light of vacuum wavelength 600 nm enters glass with n=1.5. Find its new wavelength.",
   "The interface fixes frequency, while speed is c/n. λglass=λvac/n=400 nm. Draw closer crests in the glass.",
   "<rect x=\"160\" y=\"15\" width=\"145\" height=\"115\" rx=\"3\" class=\"fill-soft\"/><path d=\"M12.0 75.0 L13.8 70.8 L15.7 66.7 L17.6 62.7 L19.4 59.1 L21.3 55.9 L23.1 53.2 L24.9 50.9 L26.8 49.3 L28.6 48.3 L30.5 48.0 L32.4 48.3 L34.2 49.3 L36.0 50.9 L37.9 53.2 L39.8 55.9 L41.6 59.1 L43.5 62.7 L45.3 66.7 L47.1 70.8 L49.0 75.0 L50.9 79.2 L52.7 83.3 L54.5 87.3 L56.4 90.9 L58.3 94.1 L60.1 96.8 L62.0 99.1 L63.8 100.7 L65.7 101.7 L67.5 102.0 L69.3 101.7 L71.2 100.7 L73.0 99.1 L74.9 96.8 L76.8 94.1 L78.6 90.9 L80.5 87.3 L82.3 83.3 L84.2 79.2 L86.0 75.0 L87.8 70.8 L89.7 66.7 L91.5 62.7 L93.4 59.1 L95.3 55.9 L97.1 53.2 L99.0 50.9 L100.8 49.3 L102.7 48.3 L104.5 48.0 L106.3 48.3 L108.2 49.3 L110.0 50.9 L111.9 53.2 L113.8 55.9 L115.6 59.1 L117.5 62.7 L119.3 66.7 L121.2 70.8 L123.0 75.0 L124.8 79.2 L126.7 83.3 L128.6 87.3 L130.4 90.9 L132.3 94.1 L134.1 96.8 L135.9 99.1 L137.8 100.7 L139.7 101.7 L141.5 102.0 L143.3 101.7 L145.2 100.7 L147.1 99.1 L148.9 96.8 L150.8 94.1 L152.6 90.9 L154.4 87.3 L156.3 83.3 L158.2 79.2 L160.0 75.0\" class=\"accent\"/><path d=\"M160.0 75.0 L161.8 68.7 L163.6 62.7 L165.4 57.5 L167.2 53.2 L169.0 50.1 L170.8 48.3 L172.6 48.1 L174.4 49.3 L176.2 52.0 L178.0 55.9 L179.8 60.9 L181.6 66.7 L183.4 72.9 L185.2 79.2 L187.0 85.3 L188.8 90.9 L190.6 95.5 L192.4 99.1 L194.2 101.3 L196.0 102.0 L197.8 101.3 L199.6 99.1 L201.4 95.5 L203.2 90.9 L205.0 85.3 L206.8 79.2 L208.6 72.9 L210.4 66.7 L212.2 60.9 L214.0 55.9 L215.8 52.0 L217.6 49.3 L219.4 48.1 L221.2 48.3 L223.0 50.1 L224.8 53.2 L226.6 57.5 L228.4 62.7 L230.2 68.7 L232.0 75.0 L233.8 81.3 L235.6 87.3 L237.4 92.5 L239.2 96.8 L241.0 99.9 L242.8 101.7 L244.6 101.9 L246.4 100.7 L248.2 98.0 L250.0 94.1 L251.8 89.1 L253.6 83.3 L255.4 77.1 L257.2 70.8 L259.0 64.7 L260.8 59.1 L262.6 54.5 L264.4 50.9 L266.2 48.7 L268.0 48.0 L269.8 48.7 L271.6 50.9 L273.4 54.5 L275.2 59.1 L277.0 64.7 L278.8 70.8 L280.6 77.1 L282.4 83.3 L284.2 89.1 L286.0 94.1 L287.8 98.0 L289.6 100.7 L291.4 101.9 L293.2 101.7 L295.0 99.9 L296.8 96.8 L298.6 92.5 L300.4 87.3 L302.2 81.3 L304.0 75.0\"/><path d=\"M160 15L160 130\" class=\"dash\"/><text x=\"80\" y=\"29\" text-anchor=\"middle\" style=\"font-size:11.5px\">vacuum</text><text x=\"233\" y=\"29\" text-anchor=\"middle\" style=\"font-size:11.5px\">glass</text><text x=\"79\" y=\"117\" text-anchor=\"middle\" style=\"font-size:11.5px\">600 nm</text><text x=\"232\" y=\"118\" text-anchor=\"middle\" style=\"font-size:11.5px\">λ/n</text>"
  ],
  [
   "Estimate satellite signal intensity ratio",
   "solve_new_r_17",
   "An isotropic transmitter is observed first at distance r and then at 3r. Find E₀ at the second observer relative to the first.",
   "Power spreads as 4πr², intensity ∝1/r² and field amplitude ∝√I. Thus E₂/E₁=1/3.",
   "<circle cx=\"74\" cy=\"78\" r=\"5\" class=\"fill-soft\"/><circle cx=\"74\" cy=\"78\" r=\"24\"/><circle cx=\"74\" cy=\"78\" r=\"72\"/><path d=\"M74 78L146 78\" class=\"accent\"/><path d=\"M139.8 81.2L146 78L139.8 74.8\" class=\"accent\"/><text x=\"100\" y=\"68\" text-anchor=\"middle\" style=\"font-size:11.5px\">r</text><text x=\"144\" y=\"96\" text-anchor=\"middle\" style=\"font-size:11.5px\">3r</text><text x=\"234\" y=\"51\" text-anchor=\"middle\" style=\"font-size:11.5px\">I₂ = I₁/9</text><text x=\"234\" y=\"65\" text-anchor=\"middle\" style=\"font-size:11.5px\">E₂ = E₁/3</text>"
  ],
  [
   "Pulse width as spatial length",
   "solve_new_r_18",
   "A radar sends a 2 μs pulse. What is the length of the pulse in vacuum, and minimum range separation for nonoverlapping echoes?",
   "Spatial length cΔt=600 m. Echo travel differs by twice range difference, so range resolution=300 m.",
   "<path d=\"M15 90H305 M50 90V32H190V90\" class=\"accent\"/><path d=\"M50 26L50 115\" class=\"dash\"/><path d=\"M190 26L190 115\" class=\"dash\"/><text x=\"120\" y=\"22\" text-anchor=\"middle\" style=\"font-size:11.5px\">cΔt</text><text x=\"120\" y=\"108\" text-anchor=\"middle\" style=\"font-size:11.5px\">600 m</text><path d=\"M200 60L288 60\"/><path d=\"M281.8 63.2L288 60L281.8 56.8\"/><text x=\"250\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11.5px\">travel</text>"
  ],
  [
   "Electric field enhancement from fourfold power",
   "solve_new_r_19",
   "An EM beam increases its intensity from I to 4I while cross-section is unchanged. How do peak E and B change?",
   "Intensity is proportional to the square of peak field. Both amplitudes double; E₀/B₀=c remains fixed.",
   "<path d=\"M20 75H301\"/><path d=\"M25.0 75.0 L28.4 71.4 L31.8 67.9 L35.1 64.6 L38.5 61.5 L41.9 58.7 L45.3 56.4 L48.6 54.5 L52.0 53.1 L55.4 52.3 L58.8 52.0 L62.1 52.3 L65.5 53.1 L68.9 54.5 L72.3 56.4 L75.6 58.7 L79.0 61.5 L82.4 64.6 L85.8 67.9 L89.1 71.4 L92.5 75.0 L95.9 78.6 L99.3 82.1 L102.6 85.4 L106.0 88.5 L109.4 91.3 L112.8 93.6 L116.1 95.5 L119.5 96.9 L122.9 97.7 L126.3 98.0 L129.6 97.7 L133.0 96.9 L136.4 95.5 L139.8 93.6 L143.1 91.3 L146.5 88.5 L149.9 85.4 L153.3 82.1 L156.6 78.6 L160.0 75.0 L163.4 71.4 L166.8 67.9 L170.1 64.6 L173.5 61.5 L176.9 58.7 L180.3 56.4 L183.6 54.5 L187.0 53.1 L190.4 52.3 L193.8 52.0 L197.1 52.3 L200.5 53.1 L203.9 54.5 L207.3 56.4 L210.6 58.7 L214.0 61.5 L217.4 64.6 L220.8 67.9 L224.1 71.4 L227.5 75.0 L230.9 78.6 L234.3 82.1 L237.6 85.4 L241.0 88.5 L244.4 91.3 L247.8 93.6 L251.1 95.5 L254.5 96.9 L257.9 97.7 L261.3 98.0 L264.6 97.7 L268.0 96.9 L271.4 95.5 L274.8 93.6 L278.1 91.3 L281.5 88.5 L284.9 85.4 L288.3 82.1 L291.6 78.6 L295.0 75.0\"/><path d=\"M25.0 75.0 L28.4 67.8 L31.8 60.8 L35.1 54.1 L38.5 48.0 L41.9 42.5 L45.3 37.8 L48.6 34.0 L52.0 31.3 L55.4 29.6 L58.8 29.0 L62.1 29.6 L65.5 31.3 L68.9 34.0 L72.3 37.8 L75.6 42.5 L79.0 48.0 L82.4 54.1 L85.8 60.8 L89.1 67.8 L92.5 75.0 L95.9 82.2 L99.3 89.2 L102.6 95.9 L106.0 102.0 L109.4 107.5 L112.8 112.2 L116.1 116.0 L119.5 118.7 L122.9 120.4 L126.3 121.0 L129.6 120.4 L133.0 118.7 L136.4 116.0 L139.8 112.2 L143.1 107.5 L146.5 102.0 L149.9 95.9 L153.3 89.2 L156.6 82.2 L160.0 75.0 L163.4 67.8 L166.8 60.8 L170.1 54.1 L173.5 48.0 L176.9 42.5 L180.3 37.8 L183.6 34.0 L187.0 31.3 L190.4 29.6 L193.8 29.0 L197.1 29.6 L200.5 31.3 L203.9 34.0 L207.3 37.8 L210.6 42.5 L214.0 48.0 L217.4 54.1 L220.8 60.8 L224.1 67.8 L227.5 75.0 L230.9 82.2 L234.3 89.2 L237.6 95.9 L241.0 102.0 L244.4 107.5 L247.8 112.2 L251.1 116.0 L254.5 118.7 L257.9 120.4 L261.3 121.0 L264.6 120.4 L268.0 118.7 L271.4 116.0 L274.8 112.2 L278.1 107.5 L281.5 102.0 L284.9 95.9 L288.3 89.2 L291.6 82.2 L295.0 75.0\" class=\"accent\"/><text x=\"50\" y=\"32\" text-anchor=\"middle\" style=\"font-size:11.5px\">2E₀</text><text x=\"53\" y=\"58\" text-anchor=\"middle\" style=\"font-size:11.5px\">E₀</text><path d=\"M59 29L59 75\" class=\"dash\"/><text x=\"260\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">I → 4I</text>"
  ]
 ],
 "Ray optics and instruments": [
  [
   "Find the contact power of opposite lenses",
   "solve_new_r_20",
   "A +20 cm convex lens touches a −30 cm concave lens. Find equivalent focal length.",
   "At contact the deflections add. P=5−10/3=5/3 D, so convex combination f=60 cm.",
   "<path d=\"M12 76H310\"/><path d=\"M146 15Q169 75 146 135Q123 75 146 15Z\"/><path d=\"M166 15Q147 75 166 135L184 135Q203 75 184 15Z\"/><path d=\"M18 40L153 40\" class=\"accent\"/><path d=\"M146.8 43.2L153 40L146.8 36.8\" class=\"accent\"/><path d=\"M153 40L287 76\" class=\"accent\"/><path d=\"M280.2 77.4L287 76L281.8 71.3\" class=\"accent\"/><text x=\"145\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">+20</text><text x=\"180\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">−30</text>"
  ],
  [
   "Place an object at the former image",
   "solve_new_r_21",
   "A convex lens f=20 cm first forms a real image 60 cm to its right. A second convex lens f=10 cm is placed 40 cm to the right of the first. Find final image distance from lens 2.",
   "Incident rays converge to a point 20 cm to the right of lens 2: virtual object u=+20. 1/v=1/10+1/20 gives v=20/3 cm.",
   "<path d=\"M10 81H309\"/><path d=\"M75 15Q98 75 75 135Q52 75 75 15Z\"/><path d=\"M185 15Q208 75 185 135Q162 75 185 15Z\"/><path d=\"M75 30L240 81\" class=\"dash\"/><path d=\"M75 30L185 64\"/><path d=\"M185 64L203 81\" class=\"accent\"/><path d=\"M196.3 79.0L203 81L200.6 74.4\" class=\"accent\"/><path d=\"M75 132L185 98\"/><path d=\"M185 98L203 81\" class=\"accent\"/><path d=\"M200.6 87.6L203 81L196.3 83.0\" class=\"accent\"/><text x=\"74\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">L₁</text><text x=\"185\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">L₂</text><text x=\"242\" y=\"97\" text-anchor=\"middle\" style=\"font-size:11.5px\">old I</text><text x=\"203\" y=\"70\" text-anchor=\"middle\" style=\"font-size:11.5px\">I</text>"
  ],
  [
   "Lens in water changes sign test",
   "solve_new_r_22",
   "A glass lens of refractive index 1.5 has focal length 30 cm in air. Find its focal length in water of n=4/3.",
   "Shape factor is unchanged; power scales by (n_l/n_m−1). fwater/fair=(.5)/(.125)=4, giving 120 cm.",
   "<path d=\"M10 76H310\"/><rect x=\"145\" y=\"15\" width=\"160\" height=\"120\" rx=\"3\" class=\"fill-soft\"/><path d=\"M76 15Q99 75 76 135Q53 75 76 15Z\"/><path d=\"M220 15Q243 75 220 135Q197 75 220 15Z\"/><path d=\"M15 34L76 34\" class=\"accent\"/><path d=\"M69.8 37.2L76 34L69.8 30.8\" class=\"accent\"/><path d=\"M76 34L120 76\" class=\"accent\"/><path d=\"M113.3 74.0L120 76L117.7 69.4\" class=\"accent\"/><path d=\"M155 34L220 34\" class=\"accent\"/><path d=\"M213.8 37.2L220 34L213.8 30.8\" class=\"accent\"/><path d=\"M220 34L304 51\" class=\"accent\"/><path d=\"M297.3 52.9L304 51L298.5 46.7\" class=\"accent\"/><text x=\"75\" y=\"25\" text-anchor=\"middle\" style=\"font-size:11.5px\">air</text><text x=\"220\" y=\"25\" text-anchor=\"middle\" style=\"font-size:11.5px\">water</text><text x=\"75\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">f</text><text x=\"220\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">4f</text>"
  ],
  [
   "Minimum height of a plane mirror",
   "solve_new_r_23",
   "A person is 1.8 m tall, with eyes 1.65 m above the floor. Find the smallest vertical mirror that shows the full body.",
   "Each reflection point is midway in height between eye and target. Mirror top=(1.8+1.65)/2=1.725 m, bottom=0.825 m; length=0.9 m.",
   "<path d=\"M40 20V135H270M260 20V135\"/><path d=\"M260 25V83\" class=\"accent\"/><circle cx=\"40\" cy=\"30\" r=\"3\" class=\"fill-soft\"/><path d=\"M40 30L260 25\"/><path d=\"M260 25L40 20\"/><path d=\"M40 30L260 83\"/><path d=\"M260 83L40 135\"/><text x=\"92\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">head</text><text x=\"70\" y=\"45\" text-anchor=\"middle\" style=\"font-size:11.5px\">eye</text><text x=\"290\" y=\"50\" text-anchor=\"middle\" style=\"font-size:11.5px\">mirror</text>"
  ],
  [
   "Receding interface changes apparent separation",
   "solve_new_r_24",
   "A point object is 12 cm below a water surface (n=4/3). Observer moves up vertically by 5 cm in air. How much does apparent image distance from observer increase?",
   "Apparent depth=12/(4/3)=9 cm below fixed interface. Raising observer 5 cm increases separation by 5 cm.",
   "<rect x=\"15\" y=\"65\" width=\"290\" height=\"73\" rx=\"3\" class=\"fill-soft\"/><path d=\"M15 65H305\"/><circle cx=\"160\" cy=\"132\" r=\"3\" class=\"fill-soft\"/><circle cx=\"160\" cy=\"115\" r=\"3\" class=\"accent\"/><circle cx=\"160\" cy=\"29\" r=\"3\" class=\"fill-soft\"/><path d=\"M160 29L160 10\" class=\"accent\"/><path d=\"M163.2 16.2L160 10L156.8 16.2\" class=\"accent\"/><path d=\"M160 115L160 29\" class=\"dash\"/><text x=\"203\" y=\"42\" text-anchor=\"middle\" style=\"font-size:11.5px\">observer</text><text x=\"209\" y=\"112\" text-anchor=\"middle\" style=\"font-size:11.5px\">apparent</text><text x=\"203\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">object</text>"
  ],
  [
   "Critical-angle triangle in a prism",
   "solve_new_r_25",
   "A ray inside a 45°–45°–90° prism (n=1.5) hits its hypotenuse at 45°. Does total internal reflection occur in air?",
   "sin C=1/1.5=2/3, C≈41.8°. Incidence 45° exceeds C, so ray reflects through 90°.",
   "<path d=\"M55 130V20H165Z\"/><path d=\"M14 75L110 75\" class=\"accent\"/><path d=\"M103.8 78.2L110 75L103.8 71.8\" class=\"accent\"/><path d=\"M110 75L110 130\" class=\"accent\"/><path d=\"M106.8 123.8L110 130L113.2 123.8\" class=\"accent\"/><path d=\"M75 110L145 40\" class=\"dash\"/><text x=\"147\" y=\"91\" text-anchor=\"middle\" style=\"font-size:11.5px\">45°</text><text x=\"196\" y=\"30\" text-anchor=\"middle\" style=\"font-size:11.5px\">45° prism</text><text x=\"206\" y=\"111\" text-anchor=\"middle\" style=\"font-size:11.5px\">TIR</text>"
  ],
  [
   "Measure angular change when mirror rotates",
   "solve_new_r_26",
   "A fixed incident ray reflects from a plane mirror. Mirror turns anticlockwise by 12° about the incidence point in its plane of incidence. By how much does reflected ray turn?",
   "Normal turns 12°. With incidence direction fixed, reflected direction turns 2×12°=24° anticlockwise.",
   "<path d=\"M70 110L250 110\"/><path d=\"M73 129L249 91\" class=\"accent\"/><path d=\"M160 110L160 15\" class=\"dash\"/><path d=\"M160 110L139 13\" class=\"dash\"/><path d=\"M48 25L160 110\"/><path d=\"M153.1 108.8L160 110L156.9 103.7\"/><path d=\"M160 110L272 25\"/><path d=\"M268.9 31.3L272 25L265.1 26.2\"/><path d=\"M160 110L237 7\" class=\"accent\"/><path d=\"M235.8 13.9L237 7L230.7 10.1\" class=\"accent\"/><text x=\"263\" y=\"59\" text-anchor=\"middle\" style=\"font-size:11.5px\">2θ</text><text x=\"151\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">θ</text>"
  ],
  [
   "Prism symmetric deviation",
   "solve_new_r_27",
   "At minimum deviation, a 60° prism in air has refractive index √2. Find minimum deviation.",
   "Symmetry gives r₁=r₂=A/2=30°. sin i=√2/2 so i=45°. δmin=2i−A=30°.",
   "<path d=\"M160 15L88 140H232Z\"/><path d=\"M16 111L121 83\" class=\"accent\"/><path d=\"M115.8 87.7L121 83L114.2 81.5\" class=\"accent\"/><path d=\"M121 83L199 83\" class=\"accent\"/><path d=\"M192.8 86.2L199 83L192.8 79.8\" class=\"accent\"/><path d=\"M199 83L304 111\" class=\"accent\"/><path d=\"M297.2 112.5L304 111L298.8 106.3\" class=\"accent\"/><path d=\"M80 59L162 107\" class=\"dash\"/><path d=\"M240 59L158 107\" class=\"dash\"/><text x=\"160\" y=\"98\" text-anchor=\"middle\" style=\"font-size:11.5px\">r₁ = r₂ = 30°</text><text x=\"160\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">60°</text>"
  ],
  [
   "Use tube length for a telescope out of adjustment",
   "solve_new_r_28",
   "An astronomical telescope has fₒ=100 cm, fₑ=5 cm. Final image at infinity. Find tube length and angular magnification magnitude.",
   "Objective focuses at the eyepiece front focal plane. L=fₒ+fₑ=105 cm; |M|=100/5=20.",
   "<path d=\"M12 76H310\"/><path d=\"M44 15Q67 75 44 135Q21 75 44 15Z\"/><path d=\"M266 15Q289 75 266 135Q243 75 266 15Z\"/><path d=\"M12 32L44 32\"/><path d=\"M44 32L252 76\"/><path d=\"M44 120L252 76\"/><path d=\"M266 73L307 64\" class=\"accent\"/><path d=\"M301.6 68.4L307 64L300.2 62.2\" class=\"accent\"/><path d=\"M266 79L307 70\" class=\"accent\"/><path d=\"M301.6 74.4L307 70L300.2 68.2\" class=\"accent\"/><path d=\"M252 20L252 135\" class=\"dash\"/><text x=\"152\" y=\"139\" text-anchor=\"middle\" style=\"font-size:11.5px\">fₒ</text><text x=\"259\" y=\"139\" text-anchor=\"middle\" style=\"font-size:11.5px\">fₑ</text><text x=\"252\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">common focus</text>"
  ],
  [
   "Magnify with a mirror underwater",
   "solve_new_r_29",
   "A concave spherical mirror immersed in water has radius of curvature 40 cm. What is its focal length for paraxial rays?",
   "Reflection law does not depend on refractive index; focus remains at R/2 in water =20 cm.",
   "<path d=\"M20 77H302\"/><path d=\"M258 18Q287 77 258 136\"/><path d=\"M20 50L270 50\" class=\"accent\"/><path d=\"M263.8 53.2L270 50L263.8 46.8\" class=\"accent\"/><path d=\"M270 50L191 77\" class=\"accent\"/><path d=\"M195.9 72.0L191 77L197.9 78.0\" class=\"accent\"/><path d=\"M20 104L270 104\" class=\"accent\"/><path d=\"M263.8 107.2L270 104L263.8 100.8\" class=\"accent\"/><path d=\"M270 104L191 77\" class=\"accent\"/><path d=\"M197.9 76.0L191 77L195.9 82.0\" class=\"accent\"/><text x=\"191\" y=\"95\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"111\" y=\"95\" text-anchor=\"middle\" style=\"font-size:11.5px\">C</text><text x=\"268\" y=\"147\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><circle cx=\"111\" cy=\"77\" r=\"2\" class=\"fill-soft\"/>"
  ]
 ],
 "Wave optics": [
  [
   "Locate fringes after opposite transparent sheets",
   "solve_new_r_30",
   "Young double slits have d=0.4 mm, D=1 m. A 4 μm sheet of n=1.5 covers upper slit; lower slit gets a 2 μm sheet of n=1.5. Find central fringe displacement magnitude.",
   "Compare added optical paths: (n−1)(4−2) μm=1 μm. To compensate, upper geometric path must be shorter. y=DΔ/d=2.5 mm toward upper slit.",
   "<path d=\"M30 15V49M30 53V97M30 101V137M280 12V138\"/><rect x=\"35\" y=\"43\" width=\"19\" height=\"17\" rx=\"3\" class=\"fill-soft\"/><rect x=\"35\" y=\"92\" width=\"10\" height=\"17\" rx=\"3\" class=\"fill-soft\"/><path d=\"M54 51L280 55\"/><path d=\"M45 101L280 55\"/><path d=\"M30 76L280 76\" class=\"dash\"/><text x=\"70\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">4 μm</text><text x=\"70\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">2 μm</text><text x=\"268\" y=\"43\" text-anchor=\"middle\" style=\"font-size:11.5px\">new O</text>"
  ],
  [
   "Find intensity from unequal slit amplitudes",
   "solve_new_r_31",
   "Two coherent slits produce intensities 9I and I on screen separately. Find maximum and minimum resulting intensities.",
   "Add field amplitudes at a maximum, subtract at a minimum. A₁:A₂=3:1. Imax=16I, Imin=4I.",
   "<path d=\"M20 45L152 45\" class=\"accent\"/><path d=\"M145.8 48.2L152 45L145.8 41.8\" class=\"accent\"/><path d=\"M152 45L196 45\"/><path d=\"M189.8 48.2L196 45L189.8 41.8\"/><text x=\"82\" y=\"31\" text-anchor=\"middle\" style=\"font-size:11.5px\">3A</text><text x=\"174\" y=\"31\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><path d=\"M20 100L152 100\" class=\"accent\"/><path d=\"M145.8 103.2L152 100L145.8 96.8\" class=\"accent\"/><path d=\"M152 100L108 100\"/><path d=\"M114.2 96.8L108 100L114.2 103.2\"/><text x=\"81\" y=\"88\" text-anchor=\"middle\" style=\"font-size:11.5px\">3A</text><text x=\"130\" y=\"123\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"245\" y=\"49\" text-anchor=\"middle\" style=\"font-size:11.5px\">max 4A</text><text x=\"245\" y=\"104\" text-anchor=\"middle\" style=\"font-size:11.5px\">min 2A</text>"
  ],
  [
   "Use phase triangle for equal beams",
   "solve_new_r_32",
   "Two coherent waves of equal intensity I arrive with optical path difference λ/3. Find resultant intensity.",
   "Angle between field phasors is 120°. Their vector sum has amplitude A. Iresult=I (or 4Icos²60°).",
   "<path d=\"M70 114L150 114\" class=\"accent\"/><path d=\"M143.8 117.2L150 114L143.8 110.8\" class=\"accent\"/><path d=\"M70 114L30 45\" class=\"accent\"/><path d=\"M35.9 48.8L30 45L30.4 52.0\" class=\"accent\"/><path d=\"M70 114L110 45\"/><path d=\"M109.6 52.0L110 45L104.1 48.8\"/><path d=\"M150 114L110 45\" class=\"dash\"/><path d=\"M30 45L110 45\" class=\"dash\"/><text x=\"107\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"35\" y=\"87\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"117\" y=\"40\" text-anchor=\"middle\" style=\"font-size:11.5px\">result</text><text x=\"83\" y=\"95\" text-anchor=\"middle\" style=\"font-size:11.5px\">120°</text>"
  ],
  [
   "Rescale the whole fringe pattern in a liquid",
   "solve_new_r_33",
   "Young fringes are 1.2 mm apart in air. Apparatus immersed in water (n=4/3) without geometry change. Find fringe spacing.",
   "In medium wavelength decreases by n. Since β=λD/d, spacing=1.2×3/4=0.9 mm.",
   "<path d=\"M12 48H308M12 106H308\"/><path d=\"M30 30L30 66\" class=\"accent\"/><path d=\"M90 30L90 66\" class=\"accent\"/><path d=\"M150 30L150 66\" class=\"accent\"/><path d=\"M210 30L210 66\" class=\"accent\"/><path d=\"M270 30L270 66\" class=\"accent\"/><path d=\"M30 88L30 124\"/><path d=\"M75 88L75 124\"/><path d=\"M120 88L120 124\"/><path d=\"M165 88L165 124\"/><path d=\"M210 88L210 124\"/><path d=\"M255 88L255 124\"/><path d=\"M300 88L300 124\"/><text x=\"157\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">air: 1.2 mm</text><text x=\"160\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">water: 0.9 mm</text>"
  ],
  [
   "Change slit separation to merge maxima",
   "solve_new_r_34",
   "Two double-slit experiments use equal screen distance. λ₁=600 nm, d₁=0.3 mm. For λ₂=450 nm, what d₂ gives the same β?",
   "Match λ/d ratios. d₂=d₁λ₂/λ₁=0.225 mm.",
   "<path d=\"M36 20V49M36 53V107M36 111V140M72 20V58M72 62V98M72 102V140M289 12V138\"/><path d=\"M36 51L289 55\"/><path d=\"M36 109L289 55\"/><path d=\"M72 60L289 55\" class=\"accent\"/><path d=\"M72 100L289 55\" class=\"accent\"/><text x=\"33\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">d₁</text><text x=\"75\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">d₂</text><text x=\"275\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11.5px\">same Δy</text>"
  ],
  [
   "Central diffraction width ratio",
   "solve_new_r_35",
   "A slit width a produces central maximum width 4 mm at a screen. What is width if slit is made 2a and the screen distance is tripled?",
   "Minima at a sinθ=±λ. Small-angle central width 2Dλ/a. New width=4×3/2=6 mm.",
   "<path d=\"M28 12V62M28 88V140M267 12V140\"/><path d=\"M28 75L267 30\" class=\"accent\"/><path d=\"M28 75L267 120\" class=\"accent\"/><path d=\"M28 75L267 75\"/><path d=\"M267 30L292 30\" class=\"dash\"/><path d=\"M267 120L292 120\" class=\"dash\"/><path d=\"M292 30L292 120\"/><text x=\"284\" y=\"75\" text-anchor=\"middle\" style=\"font-size:11.5px\">w</text><text x=\"14\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11.5px\">a</text><text x=\"147\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">D</text>"
  ],
  [
   "Find Brewster angle from a right triangle",
   "solve_new_r_36",
   "Light goes from air into glass with n=√3. Find Brewster angle and refracted angle.",
   "At Brewster incidence reflected and refracted rays are perpendicular. tan iB=n, iB=60°, r=30°.",
   "<rect x=\"16\" y=\"78\" width=\"290\" height=\"66\" rx=\"3\" class=\"fill-soft\"/><path d=\"M160 10L160 144\" class=\"dash\"/><path d=\"M43 10L160 78\" class=\"accent\"/><path d=\"M153.0 77.6L160 78L156.2 72.1\" class=\"accent\"/><path d=\"M160 78L277 10\" class=\"accent\"/><path d=\"M273.2 15.9L277 10L270.0 10.4\" class=\"accent\"/><path d=\"M160 78L196 140\"/><path d=\"M190.1 136.2L196 140L195.6 133.0\"/><text x=\"108\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">60°</text><text x=\"180\" y=\"126\" text-anchor=\"middle\" style=\"font-size:11.5px\">30°</text><path d=\"M174 70L182 84L168 92\"/>"
  ],
  [
   "Unequal intensities after two polarizers",
   "solve_new_r_37",
   "Unpolarized light I₀ hits ideal polarizer then analyzer at 60°. Find emerging intensity.",
   "First polarizer transmits I₀/2; project electric field by cos60° at analyzer. I=I₀/8.",
   "<circle cx=\"77\" cy=\"75\" r=\"42\"/><path d=\"M77 34L77 116\" class=\"accent\"/><circle cx=\"235\" cy=\"75\" r=\"42\"/><path d=\"M199 54L271 96\" class=\"accent\"/><path d=\"M235 33L235 117\" class=\"dash\"/><text x=\"77\" y=\"22\" text-anchor=\"middle\" style=\"font-size:11.5px\">P₁</text><text x=\"235\" y=\"22\" text-anchor=\"middle\" style=\"font-size:11.5px\">P₂</text><text x=\"214\" y=\"67\" text-anchor=\"middle\" style=\"font-size:11.5px\">60°</text><path d=\"M127 75L180 75\"/><path d=\"M173.8 78.2L180 75L173.8 71.8\"/>"
  ],
  [
   "Recover thickness from a fringe shift count",
   "solve_new_r_38",
   "A sheet of index 1.5 shifts Young fringes by exactly 5 spacings at λ=600 nm. Find thickness.",
   "Each spacing means one λ of optical delay. (n−1)t=5λ gives t=6 μm.",
   "<path d=\"M20 44H299M20 105H299\"/><path d=\"M25 26L25 62\" class=\"accent\"/><path d=\"M57 26L57 62\" class=\"accent\"/><path d=\"M89 26L89 62\" class=\"accent\"/><path d=\"M121 26L121 62\" class=\"accent\"/><path d=\"M153 26L153 62\" class=\"accent\"/><path d=\"M185 26L185 62\" class=\"accent\"/><path d=\"M217 26L217 62\" class=\"accent\"/><path d=\"M249 26L249 62\" class=\"accent\"/><path d=\"M281 26L281 62\" class=\"accent\"/><path d=\"M25 87L25 123\"/><path d=\"M57 87L57 123\"/><path d=\"M89 87L89 123\"/><path d=\"M121 87L121 123\"/><path d=\"M153 87L153 123\"/><path d=\"M185 87L185 123\"/><path d=\"M217 87L217 123\"/><path d=\"M249 87L249 123\"/><path d=\"M281 87L281 123\"/><circle cx=\"25\" cy=\"44\" r=\"5\" class=\"accent\"/><circle cx=\"185\" cy=\"105\" r=\"5\"/><path d=\"M25 69L185 69\" class=\"accent\"/><path d=\"M178.8 72.2L185 69L178.8 65.8\" class=\"accent\"/><text x=\"105\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">5 β</text>"
  ],
  [
   "Locate first dark point without paraxial approximation",
   "solve_new_r_39",
   "Slits are 2λ apart. In far field, where is first dark fringe relative to central direction?",
   "Path difference=d sinθ. For first dark, d sinθ=λ/2. sinθ=1/4, θ≈14.48°.",
   "<path d=\"M47 15V46M47 50V100M47 104V136\"/><path d=\"M47 48L280 17\" class=\"accent\"/><path d=\"M274.2 21.0L280 17L273.4 14.7\" class=\"accent\"/><path d=\"M47 102L280 71\" class=\"accent\"/><path d=\"M274.2 75.0L280 71L273.4 68.7\" class=\"accent\"/><path d=\"M47 75L293 75\" class=\"dash\"/><path d=\"M47 48L55 101\" class=\"dash\"/><text x=\"21\" y=\"75\" text-anchor=\"middle\" style=\"font-size:11.5px\">d</text><text x=\"210\" y=\"95\" text-anchor=\"middle\" style=\"font-size:11.5px\">θ</text><text x=\"145\" y=\"51\" text-anchor=\"middle\" style=\"font-size:11.5px\">parallel rays</text>"
  ]
 ],
 "Dual nature": [
  [
   "Identify stopping and saturation effects",
   "solve_new_r_40",
   "At fixed above-threshold frequency incident intensity doubles. What happens to stopping potential and saturation current?",
   "Each photon energy remains fixed, so Kmax and Vstop stay unchanged. Photon flux doubles; saturation current doubles if quantum efficiency unchanged.",
   "<path d=\"M30 10V128H302\"/><path d=\"M50 128Q85 45 148 44H292\" class=\"accent\"/><path d=\"M50 128Q90 87 148 86H292\"/><text x=\"15\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">I</text><text x=\"296\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><text x=\"50\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">−Vₛ</text><text x=\"237\" y=\"38\" text-anchor=\"middle\" style=\"font-size:11.5px\">2Iₛ</text><text x=\"235\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">Iₛ</text>"
  ],
  [
   "Read threshold from parallel photoelectric lines",
   "solve_new_r_41",
   "Two metals show parallel Kmax versus frequency graphs, with threshold frequencies ν₁ and 2ν₁. Compare their work functions.",
   "Slope h is universal. Intercepts are set by hν₀=φ. Thus φ₂=2φ₁.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">K</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">ν</text><path d=\"M89 124L204 22\"/><path d=\"M148 124L263 22\" class=\"accent\"/><text x=\"89\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">ν₁</text><text x=\"151\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">2ν₁</text><text x=\"183\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">h</text><text x=\"247\" y=\"59\" text-anchor=\"middle\" style=\"font-size:11.5px\">h</text>"
  ],
  [
   "Infer frequency using equal kinetic energies",
   "solve_new_r_42",
   "Metal A has φA=2 eV, metal B φB=3 eV. The same Kmax=2 eV is produced. What are photon energies?",
   "Stack work function below kinetic energy. Eγ=φ+Kmax; A needs 4 eV and B needs 5 eV.",
   "<rect x=\"55\" y=\"78\" width=\"75\" height=\"48\" rx=\"3\" class=\"fill-soft\"/><rect x=\"55\" y=\"30\" width=\"75\" height=\"48\" rx=\"3\" class=\"fill-warn\"/><rect x=\"190\" y=\"54\" width=\"75\" height=\"72\" rx=\"3\" class=\"fill-soft\"/><rect x=\"190\" y=\"6\" width=\"75\" height=\"48\" rx=\"3\" class=\"fill-warn\"/><text x=\"93\" y=\"106\" text-anchor=\"middle\" style=\"font-size:11.5px\">φ=2</text><text x=\"93\" y=\"58\" text-anchor=\"middle\" style=\"font-size:11.5px\">K=2</text><text x=\"228\" y=\"93\" text-anchor=\"middle\" style=\"font-size:11.5px\">φ=3</text><text x=\"228\" y=\"32\" text-anchor=\"middle\" style=\"font-size:11.5px\">K=2</text><text x=\"93\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"228\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">B</text>"
  ],
  [
   "Find momentum transferred by absorption",
   "solve_new_r_43",
   "A 400 nm photon is absorbed by a free-moving system. Find photon momentum magnitude.",
   "Draw the photon momentum along its travel direction: p=h/λ=(6.626×10⁻³⁴)/(4×10⁻⁷)=1.66×10⁻²⁷ kg·m/s. Total momentum transfer is this value if no outgoing radiation.",
   "<path d=\"M10.0 69.0 L11.9 63.9 L13.8 59.0 L15.7 54.7 L17.6 51.2 L19.4 48.7 L21.3 47.3 L23.2 47.1 L25.1 48.1 L27.0 50.2 L28.9 53.4 L30.8 57.5 L32.6 62.2 L34.5 67.3 L36.4 72.4 L38.3 77.4 L40.2 81.9 L42.1 85.7 L44.0 88.6 L45.9 90.4 L47.8 91.0 L49.6 90.4 L51.5 88.6 L53.4 85.7 L55.3 81.9 L57.2 77.4 L59.1 72.4 L61.0 67.3 L62.9 62.2 L64.7 57.5 L66.6 53.4 L68.5 50.2 L70.4 48.1 L72.3 47.1 L74.2 47.3 L76.1 48.7 L78.0 51.2 L79.8 54.7 L81.7 59.0 L83.6 63.9 L85.5 69.0 L87.4 74.1 L89.3 79.0 L91.2 83.3 L93.0 86.8 L94.9 89.3 L96.8 90.7 L98.7 90.9 L100.6 89.9 L102.5 87.8 L104.4 84.6 L106.3 80.5 L108.2 75.8 L110.0 70.7 L111.9 65.6 L113.8 60.6 L115.7 56.1 L117.6 52.3 L119.5 49.4 L121.4 47.6 L123.3 47.0 L125.1 47.6 L127.0 49.4 L128.9 52.3 L130.8 56.1 L132.7 60.6 L134.6 65.6 L136.5 70.7 L138.3 75.8 L140.2 80.5 L142.1 84.6 L144.0 87.8 L145.9 89.9 L147.8 90.9 L149.7 90.7 L151.6 89.3 L153.4 86.8 L155.3 83.3 L157.2 79.0 L159.1 74.1 L161.0 69.0\" class=\"accent\"/><path d=\"M15 104L157 104\" class=\"accent\"/><path d=\"M150.8 107.2L157 104L150.8 100.8\" class=\"accent\"/><circle cx=\"185\" cy=\"69\" r=\"21\" class=\"fill-soft\"/><path d=\"M209 69L301 69\" class=\"accent\"/><path d=\"M294.8 72.2L301 69L294.8 65.8\" class=\"accent\"/><text x=\"84\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11.5px\">p=h/λ</text><text x=\"259\" y=\"54\" text-anchor=\"middle\" style=\"font-size:11.5px\">system</text>"
  ],
  [
   "Rescale de Broglie wavelength after a speed change",
   "solve_new_r_44",
   "A nonrelativistic electron doubles its speed. Compare wavelength and kinetic energy.",
   "λ=h/mv halves. K=½mv² quadruples. Draw twice the number of waves over the same distance.",
   "<path d=\"M21.0 42.0 L24.5 37.8 L27.9 33.8 L31.4 30.3 L34.9 27.4 L38.4 25.4 L41.9 24.2 L45.3 24.1 L48.8 24.9 L52.3 26.7 L55.8 29.3 L59.2 32.6 L62.7 36.4 L66.2 40.6 L69.7 44.8 L73.1 48.9 L76.6 52.6 L80.1 55.7 L83.5 58.0 L87.0 59.5 L90.5 60.0 L94.0 59.5 L97.5 58.0 L100.9 55.7 L104.4 52.6 L107.9 48.9 L111.3 44.8 L114.8 40.6 L118.3 36.4 L121.8 32.6 L125.3 29.3 L128.7 26.7 L132.2 24.9 L135.7 24.1 L139.2 24.2 L142.6 25.4 L146.1 27.4 L149.6 30.3 L153.1 33.8 L156.5 37.8 L160.0 42.0 L163.5 46.2 L166.9 50.2 L170.4 53.7 L173.9 56.6 L177.4 58.6 L180.8 59.8 L184.3 59.9 L187.8 59.1 L191.3 57.3 L194.8 54.7 L198.2 51.4 L201.7 47.6 L205.2 43.4 L208.7 39.2 L212.1 35.1 L215.6 31.4 L219.1 28.3 L222.6 26.0 L226.0 24.5 L229.5 24.0 L233.0 24.5 L236.4 26.0 L239.9 28.3 L243.4 31.4 L246.9 35.1 L250.3 39.2 L253.8 43.4 L257.3 47.6 L260.8 51.4 L264.3 54.7 L267.7 57.3 L271.2 59.1 L274.7 59.9 L278.1 59.8 L281.6 58.6 L285.1 56.6 L288.6 53.7 L292.1 50.2 L295.5 46.2 L299.0 42.0\" class=\"accent\"/><path d=\"M21.0 103.0 L24.5 94.8 L27.9 88.4 L31.4 85.2 L34.9 85.9 L38.4 90.3 L41.9 97.4 L45.3 105.8 L48.8 113.6 L52.3 119.0 L55.8 121.0 L59.2 119.0 L62.7 113.6 L66.2 105.8 L69.7 97.4 L73.1 90.3 L76.6 85.9 L80.1 85.2 L83.5 88.4 L87.0 94.8 L90.5 103.0 L94.0 111.2 L97.5 117.6 L100.9 120.8 L104.4 120.1 L107.9 115.7 L111.3 108.6 L114.8 100.2 L118.3 92.4 L121.8 87.0 L125.3 85.0 L128.7 87.0 L132.2 92.4 L135.7 100.2 L139.2 108.6 L142.6 115.7 L146.1 120.1 L149.6 120.8 L153.1 117.6 L156.5 111.2 L160.0 103.0 L163.5 94.8 L166.9 88.4 L170.4 85.2 L173.9 85.9 L177.4 90.3 L180.8 97.4 L184.3 105.8 L187.8 113.6 L191.3 119.0 L194.8 121.0 L198.2 119.0 L201.7 113.6 L205.2 105.8 L208.7 97.4 L212.1 90.3 L215.6 85.9 L219.1 85.2 L222.6 88.4 L226.0 94.8 L229.5 103.0 L233.0 111.2 L236.4 117.6 L239.9 120.8 L243.4 120.1 L246.9 115.7 L250.3 108.6 L253.8 100.2 L257.3 92.4 L260.8 87.0 L264.3 85.0 L267.7 87.0 L271.2 92.4 L274.7 100.2 L278.1 108.6 L281.6 115.7 L285.1 120.1 L288.6 120.8 L292.1 117.6 L295.5 111.2 L299.0 103.0\"/><text x=\"160\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><text x=\"160\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">2v</text>"
  ],
  [
   "Compare electron and alpha wavelengths at equal kinetic energy",
   "solve_new_r_45",
   "Electron and alpha particle have equal nonrelativistic kinetic energy. Which has longer wavelength and by what approximate ratio?",
   "p=√(2mK) so λ∝1/√m. Electron wavelength/alpha wavelength≈√(4×1836)≈85.7.",
   "<path d=\"M15 43H305M15 107H305\"/><path d=\"M15.0 43.0 L18.6 41.4 L22.3 39.9 L25.9 38.3 L29.5 36.8 L33.1 35.3 L36.8 33.9 L40.4 32.6 L44.0 31.2 L47.6 30.0 L51.3 28.9 L54.9 27.8 L58.5 26.8 L62.1 25.9 L65.8 25.2 L69.4 24.5 L73.0 24.0 L76.6 23.6 L80.3 23.2 L83.9 23.1 L87.5 23.0 L91.1 23.1 L94.8 23.2 L98.4 23.6 L102.0 24.0 L105.6 24.5 L109.3 25.2 L112.9 25.9 L116.5 26.8 L120.1 27.8 L123.8 28.9 L127.4 30.0 L131.0 31.2 L134.6 32.6 L138.3 33.9 L141.9 35.3 L145.5 36.8 L149.1 38.3 L152.8 39.9 L156.4 41.4 L160.0 43.0 L163.6 44.6 L167.3 46.1 L170.9 47.7 L174.5 49.2 L178.1 50.7 L181.8 52.1 L185.4 53.4 L189.0 54.8 L192.6 56.0 L196.3 57.1 L199.9 58.2 L203.5 59.2 L207.1 60.1 L210.8 60.8 L214.4 61.5 L218.0 62.0 L221.6 62.4 L225.3 62.8 L228.9 62.9 L232.5 63.0 L236.1 62.9 L239.8 62.8 L243.4 62.4 L247.0 62.0 L250.6 61.5 L254.3 60.8 L257.9 60.1 L261.5 59.2 L265.1 58.2 L268.8 57.1 L272.4 56.0 L276.0 54.8 L279.6 53.4 L283.3 52.1 L286.9 50.7 L290.5 49.2 L294.1 47.7 L297.8 46.1 L301.4 44.6 L305.0 43.0\" class=\"accent\"/><path d=\"M15.0 107.0 L18.6 95.0 L22.3 90.0 L25.9 95.0 L29.5 107.0 L33.1 119.0 L36.8 124.0 L40.4 119.0 L44.0 107.0 L47.6 95.0 L51.3 90.0 L54.9 95.0 L58.5 107.0 L62.1 119.0 L65.8 124.0 L69.4 119.0 L73.0 107.0 L76.6 95.0 L80.3 90.0 L83.9 95.0 L87.5 107.0 L91.1 119.0 L94.8 124.0 L98.4 119.0 L102.0 107.0 L105.6 95.0 L109.3 90.0 L112.9 95.0 L116.5 107.0 L120.1 119.0 L123.8 124.0 L127.4 119.0 L131.0 107.0 L134.6 95.0 L138.3 90.0 L141.9 95.0 L145.5 107.0 L149.1 119.0 L152.8 124.0 L156.4 119.0 L160.0 107.0 L163.6 95.0 L167.3 90.0 L170.9 95.0 L174.5 107.0 L178.1 119.0 L181.8 124.0 L185.4 119.0 L189.0 107.0 L192.6 95.0 L196.3 90.0 L199.9 95.0 L203.5 107.0 L207.1 119.0 L210.8 124.0 L214.4 119.0 L218.0 107.0 L221.6 95.0 L225.3 90.0 L228.9 95.0 L232.5 107.0 L236.1 119.0 L239.8 124.0 L243.4 119.0 L247.0 107.0 L250.6 95.0 L254.3 90.0 L257.9 95.0 L261.5 107.0 L265.1 119.0 L268.8 124.0 L272.4 119.0 L276.0 107.0 L279.6 95.0 L283.3 90.0 L286.9 95.0 L290.5 107.0 L294.1 119.0 L297.8 124.0 L301.4 119.0 L305.0 107.0\"/><text x=\"160\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">electron: long λ</text><text x=\"160\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">alpha: short λ (schematic)</text>"
  ],
  [
   "Retarding potential clips electron energy",
   "solve_new_r_46",
   "Photoelectrons leave a metal with Kmax=4 eV. A collector is held 3 V negative relative to emitter. What maximum kinetic energy reaches it?",
   "An electron climbs an electric potential-energy barrier of 3 eV. Kfinal=Kinitial−3 eV=1 eV.",
   "<path d=\"M20 124H302M35 8V124\"/><path d=\"M40 112H111L215 40H286\" class=\"accent\"/><path d=\"M35 16L285 16\" class=\"dash\"/><path d=\"M95 16L95 112\"/><path d=\"M91.8 105.8L95 112L98.2 105.8\"/><path d=\"M245 16L245 40\"/><path d=\"M241.8 33.8L245 40L248.2 33.8\"/><text x=\"75\" y=\"67\" text-anchor=\"middle\" style=\"font-size:11.5px\">4 eV</text><text x=\"270\" y=\"32\" text-anchor=\"middle\" style=\"font-size:11.5px\">1 eV</text><text x=\"170\" y=\"96\" text-anchor=\"middle\" style=\"font-size:11.5px\">3 eV barrier</text>"
  ],
  [
   "Use two photoelectric filters with a common lamp",
   "solve_new_r_47",
   "A lamp emits photons of 3 eV and 5 eV onto a metal of work function 2 eV. What stopping potential removes all current, and what changes if the 5 eV line is blocked?",
   "The most energetic electrons decide stopping voltage. Kmax=5−2=3 eV → 3 V. With only the 3 eV line, Kmax=1 eV → 1 V.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">I</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M40 124Q65 45 123 36H290\" class=\"accent\"/><path d=\"M130 124Q147 74 202 69H290\"/><text x=\"42\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">−3 V</text><text x=\"130\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">−1 V</text><text x=\"231\" y=\"29\" text-anchor=\"middle\" style=\"font-size:11.5px\">both lines</text><text x=\"232\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">3 eV only</text>"
  ],
  [
   "Use two spectral lines to bracket work function",
   "solve_new_r_48",
   "Photoemission occurs for λ=400 nm but not for 600 nm. Bound metal work function using hc≈1240 eV·nm.",
   "At threshold Eγ=φ. 600 nm gives 2.067 eV; 400 nm gives 3.10 eV. Thus 2.067<φ≤3.10 eV.",
   "<path d=\"M30 74H297\"/><circle cx=\"109\" cy=\"74\" r=\"5\"/><circle cx=\"241\" cy=\"74\" r=\"5\" class=\"fill-soft\"/><path d=\"M110 74H241\" class=\"accent\"/><text x=\"109\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">2.07 eV</text><text x=\"241\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">3.10 eV</text><text x=\"173\" y=\"100\" text-anchor=\"middle\" style=\"font-size:11.5px\">possible φ</text><text x=\"109\" y=\"129\" text-anchor=\"middle\" style=\"font-size:11.5px\">600 nm</text><text x=\"241\" y=\"129\" text-anchor=\"middle\" style=\"font-size:11.5px\">400 nm</text>"
  ],
  [
   "Photoelectric current via photon arrival rate",
   "solve_new_r_49",
   "A 2 mW monochromatic beam of 500 nm produces one collected electron for every 100 incident photons. Find saturation current.",
   "Photon rate Pλ/(hc)≈5.03×10¹⁵ s⁻¹. Multiply by efficiency 0.01 and e: I≈8.05 μA.",
   "<path d=\"M15.0 40.0 L16.5 36.0 L18.1 32.3 L19.6 29.0 L21.1 26.2 L22.7 24.3 L24.2 23.2 L25.8 23.1 L27.3 23.8 L28.8 25.5 L30.4 28.0 L31.9 31.1 L33.5 34.7 L35.0 38.7 L36.5 42.7 L38.1 46.5 L39.6 50.0 L41.1 52.9 L42.7 55.1 L44.2 56.5 L45.8 57.0 L47.3 56.5 L48.8 55.1 L50.4 52.9 L51.9 50.0 L53.4 46.5 L55.0 42.7 L56.5 38.7 L58.0 34.7 L59.6 31.1 L61.1 28.0 L62.7 25.5 L64.2 23.8 L65.7 23.1 L67.3 23.2 L68.8 24.3 L70.3 26.2 L71.9 29.0 L73.4 32.3 L75.0 36.0 L76.5 40.0 L78.0 44.0 L79.6 47.7 L81.1 51.0 L82.7 53.8 L84.2 55.7 L85.7 56.8 L87.3 56.9 L88.8 56.2 L90.3 54.5 L91.9 52.0 L93.4 48.9 L95.0 45.3 L96.5 41.3 L98.0 37.3 L99.6 33.5 L101.1 30.0 L102.6 27.1 L104.2 24.9 L105.7 23.5 L107.3 23.0 L108.8 23.5 L110.3 24.9 L111.9 27.1 L113.4 30.0 L114.9 33.5 L116.5 37.3 L118.0 41.3 L119.5 45.3 L121.1 48.9 L122.6 52.0 L124.2 54.5 L125.7 56.2 L127.2 56.9 L128.8 56.8 L130.3 55.7 L131.8 53.8 L133.4 51.0 L134.9 47.7 L136.5 44.0 L138.0 40.0\" class=\"accent\"/><path d=\"M75 66L139 66\" class=\"accent\"/><path d=\"M132.8 69.2L139 66L132.8 62.8\" class=\"accent\"/><rect x=\"143\" y=\"18\" width=\"13\" height=\"111\" rx=\"3\" class=\"fill-soft\"/><path d=\"M157 35L290 35\" class=\"accent\"/><path d=\"M283.8 38.2L290 35L283.8 31.8\" class=\"accent\"/><path d=\"M157 72L290 72\" class=\"accent\"/><path d=\"M283.8 75.2L290 72L283.8 68.8\" class=\"accent\"/><text x=\"75\" y=\"21\" text-anchor=\"middle\" style=\"font-size:11.5px\">2 mW</text><text x=\"224\" y=\"110\" text-anchor=\"middle\" style=\"font-size:11.5px\">1/100 collected</text>"
  ]
 ],
 "Atoms and nuclei": [
  [
   "Energy level steps versus single jump",
   "solve_new_r_50",
   "Hydrogen goes from n=3 to n=1 either directly or through n=2. Compare the total photon energies.",
   "Each emitted energy is a level difference. Intermediate energy cancels, so E₃₁=E₃₂+E₂₁=13.6(1−1/9)=12.09 eV.",
   "<path d=\"M35 25L287 25\"/><path d=\"M35 49L287 49\"/><path d=\"M35 134L287 134\"/><path d=\"M102 25L102 134\" class=\"accent\"/><path d=\"M98.8 127.8L102 134L105.2 127.8\" class=\"accent\"/><path d=\"M207 25L207 49\" class=\"accent\"/><path d=\"M203.8 42.8L207 49L210.2 42.8\" class=\"accent\"/><path d=\"M207 49L207 134\" class=\"accent\"/><path d=\"M203.8 127.8L207 134L210.2 127.8\" class=\"accent\"/><text x=\"18\" y=\"29\" text-anchor=\"middle\" style=\"font-size:11.5px\">3</text><text x=\"18\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11.5px\">2</text><text x=\"18\" y=\"138\" text-anchor=\"middle\" style=\"font-size:11.5px\">1</text><text x=\"69\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">direct</text><text x=\"247\" y=\"85\" text-anchor=\"middle\" style=\"font-size:11.5px\">cascade</text>"
  ],
  [
   "Count distinct spectral lines by connecting levels",
   "solve_new_r_51",
   "An isolated group of excited hydrogen atoms starts at n=4 and all downward transitions are possible. Maximum distinct emission wavelengths?",
   "Draw all unordered pairs of four levels. 4C2=6 (all differences distinct here).",
   "<path d=\"M20 20L300 20\"/><text x=\"10\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">4</text><path d=\"M20 56L300 56\"/><text x=\"10\" y=\"60\" text-anchor=\"middle\" style=\"font-size:11.5px\">3</text><path d=\"M20 92L300 92\"/><text x=\"10\" y=\"96\" text-anchor=\"middle\" style=\"font-size:11.5px\">2</text><path d=\"M20 128L300 128\"/><text x=\"10\" y=\"132\" text-anchor=\"middle\" style=\"font-size:11.5px\">1</text><path d=\"M45 20L45 56\" class=\"accent\"/><path d=\"M41.8 49.8L45 56L48.2 49.8\" class=\"accent\"/><path d=\"M88 20L88 92\" class=\"accent\"/><path d=\"M84.8 85.8L88 92L91.2 85.8\" class=\"accent\"/><path d=\"M131 20L131 128\" class=\"accent\"/><path d=\"M127.8 121.8L131 128L134.2 121.8\" class=\"accent\"/><path d=\"M174 56L174 92\" class=\"accent\"/><path d=\"M170.8 85.8L174 92L177.2 85.8\" class=\"accent\"/><path d=\"M217 56L217 128\" class=\"accent\"/><path d=\"M213.8 121.8L217 128L220.2 121.8\" class=\"accent\"/><path d=\"M260 92L260 128\" class=\"accent\"/><path d=\"M256.8 121.8L260 128L263.2 121.8\" class=\"accent\"/>"
  ],
  [
   "Compare orbital speeds in H and He⁺",
   "solve_new_r_52",
   "Hydrogen in n=1 and He⁺ in n=2: compare orbital speeds.",
   "Bohr speed ∝Z/n, so both have equal speed. He⁺ radius ∝n²/Z=2a₀, double hydrogen radius.",
   "<circle cx=\"83\" cy=\"75\" r=\"22\"/><circle cx=\"236\" cy=\"75\" r=\"44\"/><circle cx=\"83\" cy=\"75\" r=\"4\" class=\"fill-soft\"/><circle cx=\"236\" cy=\"75\" r=\"4\" class=\"fill-soft\"/><path d=\"M105 75L105 34\" class=\"accent\"/><path d=\"M108.2 40.2L105 34L101.8 40.2\" class=\"accent\"/><path d=\"M280 75L280 34\" class=\"accent\"/><path d=\"M283.2 40.2L280 34L276.8 40.2\" class=\"accent\"/><text x=\"83\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">H n=1</text><text x=\"236\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">He⁺ n=2</text><text x=\"83\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">a₀</text><text x=\"236\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">2a₀</text>"
  ],
  [
   "Read ionization from negative-energy line",
   "solve_new_r_53",
   "Hydrogen is initially in n=2. What minimum energy is required to ionize it?",
   "Continuum begins at zero. Level n=2 lies at −13.6/4=−3.4 eV; gap=3.4 eV.",
   "<path d=\"M43 22L290 22\"/><path d=\"M43 59L290 59\"/><path d=\"M43 132L290 132\"/><path d=\"M160 59L160 22\" class=\"accent\"/><path d=\"M163.2 28.2L160 22L156.8 28.2\" class=\"accent\"/><text x=\"23\" y=\"25\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"25\" y=\"63\" text-anchor=\"middle\" style=\"font-size:11.5px\">−3.4</text><text x=\"25\" y=\"136\" text-anchor=\"middle\" style=\"font-size:11.5px\">−13.6</text><text x=\"234\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">continuum</text><text x=\"232\" y=\"55\" text-anchor=\"middle\" style=\"font-size:11.5px\">n=2</text><text x=\"232\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11.5px\">n=1</text>"
  ],
  [
   "Electron angular momentum step",
   "solve_new_r_54",
   "An electron in the n=4 Bohr orbit falls to n=2. What is the magnitude of change in orbital angular momentum?",
   "Bohr magnitudes L=nℏ. The magnitude decreases from 4ℏ to 2ℏ; difference in magnitudes =2ℏ=h/π.",
   "<circle cx=\"104\" cy=\"75\" r=\"51\"/><circle cx=\"104\" cy=\"75\" r=\"13\"/><circle cx=\"104\" cy=\"75\" r=\"3\" class=\"fill-soft\"/><path d=\"M154 75L154 30\" class=\"accent\"/><path d=\"M157.2 36.2L154 30L150.8 36.2\" class=\"accent\"/><path d=\"M117 75L117 52\" class=\"accent\"/><path d=\"M120.2 58.2L117 52L113.8 58.2\" class=\"accent\"/><text x=\"104\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">n=4</text><text x=\"104\" y=\"105\" text-anchor=\"middle\" style=\"font-size:11.5px\">n=2</text><text x=\"246\" y=\"54\" text-anchor=\"middle\" style=\"font-size:11.5px\">4ℏ → 2ℏ</text><text x=\"246\" y=\"68\" text-anchor=\"middle\" style=\"font-size:11.5px\">decrease 2ℏ</text>"
  ],
  [
   "Activity from a logarithmic decay plot",
   "solve_new_r_55",
   "A straight graph of ln N versus time falls by 2.079 in 12 h. Find half-life.",
   "ln N=ln N₀−λt. Slope magnitude λ=2.079/12; T½=ln2/λ=4 h.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">ln N</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">t/h</text><path d=\"M34 21L283 110\" class=\"accent\"/><path d=\"M34 48L110 48\" class=\"dash\"/><path d=\"M110 48L110 124\" class=\"dash\"/><path d=\"M34 76L187 76\" class=\"dash\"/><path d=\"M187 76L187 124\" class=\"dash\"/><text x=\"110\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">4</text><text x=\"187\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">8</text><text x=\"278\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">12</text><text x=\"95\" y=\"35\" text-anchor=\"middle\" style=\"font-size:11.5px\">ln2 per step</text>"
  ],
  [
   "Distinguish decay constant and sample size",
   "solve_new_r_56",
   "Two samples of the same radioactive isotope initially contain N and 3N nuclei. Compare initial activities and half-lives.",
   "A=λN: activities differ by factor 3. Half-life is isotope-specific, so both have same half-life.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">N</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">t</text><path d=\"M34 18Q100 55 150 72T300 110\" class=\"accent\"/><path d=\"M34 89Q100 100 150 106T300 119\"/><path d=\"M34 71L150 71\" class=\"dash\"/><path d=\"M150 71L150 124\" class=\"dash\"/><text x=\"57\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">3N</text><text x=\"53\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">N</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">T½</text>"
  ],
  [
   "Use nuclear binding-energy curve",
   "solve_new_r_57",
   "Nuclei of mass numbers 2 and 3 fuse into mass number 4 and one free neutron. Binding energies per nucleon are 1.1, 2.8 and 7.1 MeV respectively. Estimate energy released.",
   "Use total binding energies, not BE/A directly. Q=4×7.1−2×1.1−3×2.8=17.8 MeV. Free neutron has zero binding.",
   "<circle cx=\"55\" cy=\"43\" r=\"19\"/><circle cx=\"100\" cy=\"43\" r=\"23\"/><text x=\"55\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11.5px\">2</text><text x=\"100\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11.5px\">3</text><path d=\"M133 43L195 43\" class=\"accent\"/><path d=\"M188.8 46.2L195 43L188.8 39.8\" class=\"accent\"/><circle cx=\"230\" cy=\"43\" r=\"29\" class=\"fill-soft\"/><circle cx=\"279\" cy=\"83\" r=\"5\"/><text x=\"230\" y=\"47\" text-anchor=\"middle\" style=\"font-size:11.5px\">4</text><text x=\"279\" y=\"102\" text-anchor=\"middle\" style=\"font-size:11.5px\">n</text><text x=\"160\" y=\"113\" text-anchor=\"middle\" style=\"font-size:11.5px\">initial 10.6 MeV bound</text><text x=\"160\" y=\"127\" text-anchor=\"middle\" style=\"font-size:11.5px\">final 28.4 MeV bound</text>"
  ],
  [
   "Compare nuclear densities from radii",
   "solve_new_r_58",
   "A=27 and A=125 nuclei have radii ratio 3:5. Compare average mass densities under R=r₀A^(1/3).",
   "Mass ∝A, volume ∝R³∝A, so ratio of densities is approximately 1.",
   "<circle cx=\"79\" cy=\"74\" r=\"30\"/><circle cx=\"235\" cy=\"74\" r=\"50\"/><text x=\"79\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11.5px\">27</text><text x=\"235\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11.5px\">125</text><path d=\"M79 74L109 74\" class=\"accent\"/><path d=\"M235 74L285 74\" class=\"accent\"/><text x=\"79\" y=\"122\" text-anchor=\"middle\" style=\"font-size:11.5px\">3r₀</text><text x=\"235\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">5r₀</text>"
  ],
  [
   "Two-particle decay shares kinetic energy",
   "solve_new_r_59",
   "A stationary parent decays into an alpha (mass 4u) and daughter (mass 216u), releasing 5.5 MeV as kinetic energy. Find alpha kinetic energy.",
   "Momentum magnitudes equal and opposite. Kα/Kd=216/4=54. Kα=(216/220)×5.5=5.4 MeV.",
   "<circle cx=\"160\" cy=\"32\" r=\"25\" class=\"fill-soft\"/><text x=\"160\" y=\"36\" text-anchor=\"middle\" style=\"font-size:11.5px\">parent</text><circle cx=\"75\" cy=\"106\" r=\"10\"/><circle cx=\"249\" cy=\"106\" r=\"31\"/><path d=\"M65 106L15 106\" class=\"accent\"/><path d=\"M21.2 102.8L15 106L21.2 109.2\" class=\"accent\"/><path d=\"M280 106L310 106\" class=\"accent\"/><path d=\"M303.8 109.2L310 106L303.8 102.8\" class=\"accent\"/><text x=\"75\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11.5px\">4u</text><text x=\"249\" y=\"110\" text-anchor=\"middle\" style=\"font-size:11.5px\">216u</text><text x=\"160\" y=\"91\" text-anchor=\"middle\" style=\"font-size:11.5px\">|pα| = |pd|</text>"
  ]
 ],
 "Semiconductors and logic": [
  [
   "Two parallel diodes clamp at lower drop",
   "solve_new_r_60",
   "A 5 V supply feeds 1 kΩ into two parallel forward diodes to ground, one Si (0.7 V) and one Ge (0.3 V). Ideal constant-drop model. Find node voltage and resistor current.",
   "Ge clamps at 0.3 V, so Si is below its turn-on drop. I=(5−0.3)/1 kΩ=4.7 mA.",
   "<path d=\"M14 30H52M119 30H300V52M156 30V52M14 120H300V98M156 98V120\"/><rect x=\"52\" y=\"19\" width=\"67\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"85\" y=\"34\" text-anchor=\"middle\" style=\"font-size:11.5px\">1 kΩ</text><text x=\"24\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">+5 V</text><g transform=\"rotate(90 156 75)\"><g transform=\"translate(156 75)\"><path d=\"M-23 0H-10M-10 -11L10 0L-10 11ZM10 -13V13M10 0H23\"/></g></g><g transform=\"rotate(90 300 75)\"><g transform=\"translate(300 75)\"><path d=\"M-23 0H-10M-10 -11L10 0L-10 11ZM10 -13V13M10 0H23\"/></g></g><text x=\"128\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">Si</text><text x=\"273\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">Ge</text><text x=\"159\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">0 V</text>"
  ],
  [
   "Diode AND with pull-up",
   "solve_new_r_61",
   "Two ideal diodes connect an output Y at their anodes to inputs A and B at their cathodes. Y is pulled up to 5 V via a resistor. With A=5 V, B=0 V, find Y.",
   "The output would forward bias the lower-input diode, so it clamps to 0 V. Thus this positive-logic network implements AND.",
   "<path d=\"M160 13V28M160 56V120M20 70H84M130 70H191M237 70H300\"/><rect x=\"147\" y=\"28\" width=\"26\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"10\" text-anchor=\"middle\" style=\"font-size:11.5px\">5 V</text><g transform=\"translate(107 70) rotate(180)\"><path d=\"M-23 0H-10M-10 -11L10 0L-10 11ZM10 -13V13M10 0H23\"/></g><g transform=\"translate(214 70)\"><path d=\"M-23 0H-10M-10 -11L10 0L-10 11ZM10 -13V13M10 0H23\"/></g><circle cx=\"160\" cy=\"70\" r=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" style=\"font-size:11.5px\">Y</text><text x=\"24\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">A=5</text><text x=\"286\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">B=0</text>"
  ],
  [
   "Read a biased clipper output",
   "solve_new_r_62",
   "In a positive shunt clipper, an ideal diode conducts whenever output exceeds +2 V. Input is 5sinωt V through a series resistor. Find output range.",
   "Trace the waveform up to 2 V, then hold it there. Negative half unchanged, so range −5 to +2 V.",
   "<path d=\"M20 74H300M35 10V141\"/><path d=\"M35.0 74.0 L38.1 69.7 L41.3 65.4 L44.4 61.2 L47.5 57.0 L50.6 53.0 L53.8 49.0 L56.9 45.3 L60.0 41.7 L63.1 38.3 L66.3 35.1 L69.4 32.2 L72.5 29.5 L75.6 27.1 L78.8 25.0 L81.9 23.2 L85.0 21.7 L88.1 20.5 L91.3 19.7 L94.4 19.2 L97.5 19.0 L100.6 19.2 L103.8 19.7 L106.9 20.5 L110.0 21.7 L113.1 23.2 L116.3 25.0 L119.4 27.1 L122.5 29.5 L125.6 32.2 L128.8 35.1 L131.9 38.3 L135.0 41.7 L138.1 45.3 L141.3 49.0 L144.4 53.0 L147.5 57.0 L150.6 61.2 L153.8 65.4 L156.9 69.7 L160.0 74.0 L163.1 78.3 L166.3 82.6 L169.4 86.8 L172.5 91.0 L175.6 95.0 L178.8 99.0 L181.9 102.7 L185.0 106.3 L188.1 109.7 L191.3 112.9 L194.4 115.8 L197.5 118.5 L200.6 120.9 L203.8 123.0 L206.9 124.8 L210.0 126.3 L213.1 127.5 L216.3 128.3 L219.4 128.8 L222.5 129.0 L225.6 128.8 L228.8 128.3 L231.9 127.5 L235.0 126.3 L238.1 124.8 L241.3 123.0 L244.4 120.9 L247.5 118.5 L250.6 115.8 L253.8 112.9 L256.9 109.7 L260.0 106.3 L263.1 102.7 L266.3 99.0 L269.4 95.0 L272.5 91.0 L275.6 86.8 L278.8 82.6 L281.9 78.3 L285.0 74.0\"/><path d=\"M35.0 74.0 L38.1 69.7 L41.3 65.4 L44.4 61.2 L47.5 57.0 L50.6 53.0 L53.8 52.0 L56.9 52.0 L60.0 52.0 L63.1 52.0 L66.3 52.0 L69.4 52.0 L72.5 52.0 L75.6 52.0 L78.8 52.0 L81.9 52.0 L85.0 52.0 L88.1 52.0 L91.3 52.0 L94.4 52.0 L97.5 52.0 L100.6 52.0 L103.8 52.0 L106.9 52.0 L110.0 52.0 L113.1 52.0 L116.3 52.0 L119.4 52.0 L122.5 52.0 L125.6 52.0 L128.8 52.0 L131.9 52.0 L135.0 52.0 L138.1 52.0 L141.3 52.0 L144.4 53.0 L147.5 57.0 L150.6 61.2 L153.8 65.4 L156.9 69.7 L160.0 74.0 L163.1 78.3 L166.3 82.6 L169.4 86.8 L172.5 91.0 L175.6 95.0 L178.8 99.0 L181.9 102.7 L185.0 106.3 L188.1 109.7 L191.3 112.9 L194.4 115.8 L197.5 118.5 L200.6 120.9 L203.8 123.0 L206.9 124.8 L210.0 126.3 L213.1 127.5 L216.3 128.3 L219.4 128.8 L222.5 129.0 L225.6 128.8 L228.8 128.3 L231.9 127.5 L235.0 126.3 L238.1 124.8 L241.3 123.0 L244.4 120.9 L247.5 118.5 L250.6 115.8 L253.8 112.9 L256.9 109.7 L260.0 106.3 L263.1 102.7 L266.3 99.0 L269.4 95.0 L272.5 91.0 L275.6 86.8 L278.8 82.6 L281.9 78.3 L285.0 74.0\" class=\"accent\"/><path d=\"M35 52L290 52\" class=\"dash\"/><text x=\"16\" y=\"55\" text-anchor=\"middle\" style=\"font-size:11.5px\">+2</text><text x=\"16\" y=\"133\" text-anchor=\"middle\" style=\"font-size:11.5px\">−5</text>"
  ],
  [
   "Ripple period with full-wave rectification",
   "solve_new_r_63",
   "A bridge rectifier uses 60 Hz AC and a smoothing capacitor. How long between consecutive charging peaks?",
   "Both half cycles become positive. Charging peaks repeat twice per input cycle; Δt=1/(2×60)=8.33 ms.",
   "<path d=\"M16 123H306\"/><path d=\"M20.0 123.0 L22.3 116.5 L24.7 110.0 L27.0 103.6 L29.3 97.4 L31.7 91.2 L34.0 85.3 L36.3 79.6 L38.7 74.2 L41.0 69.1 L43.3 64.3 L45.7 59.9 L48.0 55.9 L50.3 52.2 L52.7 49.0 L55.0 46.3 L57.3 44.1 L59.7 42.3 L62.0 41.0 L64.3 40.3 L66.7 40.0 L69.0 40.3 L71.3 41.0 L73.7 42.3 L76.0 44.1 L78.3 46.3 L80.7 49.0 L83.0 52.2 L85.3 55.9 L87.7 59.9 L90.0 64.3 L92.3 69.1 L94.7 74.2 L97.0 79.6 L99.3 85.3 L101.7 91.2 L104.0 97.4 L106.3 103.6 L108.7 110.0 L111.0 116.5 L113.3 123.0 L115.7 116.5 L118.0 110.0 L120.3 103.6 L122.7 97.4 L125.0 91.2 L127.3 85.3 L129.7 79.6 L132.0 74.2 L134.3 69.1 L136.7 64.3 L139.0 59.9 L141.3 55.9 L143.7 52.2 L146.0 49.0 L148.3 46.3 L150.7 44.1 L153.0 42.3 L155.3 41.0 L157.7 40.3 L160.0 40.0 L162.3 40.3 L164.7 41.0 L167.0 42.3 L169.3 44.1 L171.7 46.3 L174.0 49.0 L176.3 52.2 L178.7 55.9 L181.0 59.9 L183.3 64.3 L185.7 69.1 L188.0 74.2 L190.3 79.6 L192.7 85.3 L195.0 91.2 L197.3 97.4 L199.7 103.6 L202.0 110.0 L204.3 116.5 L206.7 123.0 L209.0 116.5 L211.3 110.0 L213.7 103.6 L216.0 97.4 L218.3 91.2 L220.7 85.3 L223.0 79.6 L225.3 74.2 L227.7 69.1 L230.0 64.3 L232.3 59.9 L234.7 55.9 L237.0 52.2 L239.3 49.0 L241.7 46.3 L244.0 44.1 L246.3 42.3 L248.7 41.0 L251.0 40.3 L253.3 40.0 L255.7 40.3 L258.0 41.0 L260.3 42.3 L262.7 44.1 L265.0 46.3 L267.3 49.0 L269.7 52.2 L272.0 55.9 L274.3 59.9 L276.7 64.3 L279.0 69.1 L281.3 74.2 L283.7 79.6 L286.0 85.3 L288.3 91.2 L290.7 97.4 L293.0 103.6 L295.3 110.0 L297.7 116.5 L300.0 123.0\"/><path d=\"M66 40Q91 53 111 61L160 40Q185 53 205 61L253 40Q275 51 300 61\" class=\"accent\"/><path d=\"M66 34L160 34\" class=\"dash\"/><text x=\"113\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">8.33 ms</text><text x=\"254\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">ripple</text>"
  ],
  [
   "Recover unknown from common-emitter currents",
   "solve_new_r_64",
   "A transistor operates in active region with emitter current 5.1 mA, collector current 5.0 mA. Find DC current gains α and β.",
   "At the transistor node Iₑ=I꜀+Iᵦ; Iᵦ=0.1 mA. α=5/5.1≈0.9804 and β=5/0.1=50.",
   "<circle cx=\"160\" cy=\"75\" r=\"36\"/><path d=\"M130 48L130 102\"/><path d=\"M21 75L130 75\" class=\"accent\"/><path d=\"M123.8 78.2L130 75L123.8 71.8\" class=\"accent\"/><path d=\"M160 10L160 39\" class=\"accent\"/><path d=\"M156.8 32.8L160 39L163.2 32.8\" class=\"accent\"/><path d=\"M130 57L160 39\"/><path d=\"M130 92L181 112\"/><path d=\"M181 112L181 143\" class=\"accent\"/><path d=\"M177.8 136.8L181 143L184.2 136.8\" class=\"accent\"/><text x=\"67\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">Iᵦ</text><text x=\"206\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">5.0 mA</text><text x=\"232\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">5.1 mA</text>"
  ],
  [
   "Read reverse breakdown versus leakage",
   "solve_new_r_65",
   "A PN junction diode has reverse saturation current 10 μA at room temperature. Reverse bias increases from 2 to 4 V far below breakdown. What happens to current?",
   "Small reverse current is nearly constant in the saturation region. Magnitude remains approximately 10 μA; depletion width increases.",
   "<path d=\"M16 57H304M180 10V140\"/><path d=\"M22 139Q49 72 75 72H169Q181 70 180 57Q192 42 214 10\" class=\"accent\"/><path d=\"M100 57L100 72\" class=\"dash\"/><path d=\"M140 57L140 72\" class=\"dash\"/><text x=\"99\" y=\"49\" text-anchor=\"middle\" style=\"font-size:11.5px\">−4</text><text x=\"140\" y=\"49\" text-anchor=\"middle\" style=\"font-size:11.5px\">−2</text><text x=\"105\" y=\"90\" text-anchor=\"middle\" style=\"font-size:11.5px\">−10 μA</text><text x=\"288\" y=\"48\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text>"
  ],
  [
   "De Morgan via signal inversions",
   "solve_new_r_66",
   "A and B enter an OR gate whose output is inverted. What output occurs for A=0, B=1 and what equivalent gate network can replace it?",
   "NOR outputs 0 when any input is 1. De Morgan: NOT(A+B)=(NOT A)·(NOT B), equivalent to two inverters followed by AND.",
   "<path d=\"M20 53H87M20 100H87M80 34Q130 32 166 76Q130 120 80 118Q106 76 80 34Z\"/><circle cx=\"172\" cy=\"76\" r=\"6\"/><path d=\"M178 76L300 76\"/><text x=\"27\" y=\"43\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"27\" y=\"117\" text-anchor=\"middle\" style=\"font-size:11.5px\">1</text><text x=\"257\" y=\"65\" text-anchor=\"middle\" style=\"font-size:11.5px\">Y=0</text>"
  ],
  [
   "Read XOR using two input pulse traces",
   "solve_new_r_67",
   "A is high during intervals 1 and 2, B high during 2 and 3. What intervals have XOR high?",
   "Exclusive OR detects mismatch. High only during 1 and 3; both high in interval 2 cancels output.",
   "<path d=\"M44 11V138M112 11V138M180 11V138M248 11V138\" class=\"dash\"/><path d=\"M44 25H180V49H248\" class=\"accent\"/><path d=\"M44 89H112V65H248\"/><path d=\"M44 120H112V136H180V120H248\" class=\"accent\"/><text x=\"20\" y=\"35\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"20\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11.5px\">B</text><text x=\"20\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11.5px\">Y</text><text x=\"78\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">1</text><text x=\"146\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">2</text><text x=\"214\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">3</text>"
  ],
  [
   "Zener load change by current split",
   "solve_new_r_68",
   "A 12 V supply with 200 Ω series resistor regulates 6 V using a Zener. Load changes from 600 Ω to 300 Ω. Find new Zener current, assuming regulation holds.",
   "Series current remains (12−6)/200=30 mA. Load now draws 6/300=20 mA. Zener gets 10 mA, within regulation if above knee and below rating.",
   "<path d=\"M20 20H63M124 20H300V47M300 101V128H20V84M20 62V20M8 62H32M13 84H27M158 20V62M158 85V128\"/><rect x=\"63\" y=\"10\" width=\"61\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"93\" y=\"25\" text-anchor=\"middle\" style=\"font-size:11.5px\">200 Ω</text><rect x=\"287\" y=\"47\" width=\"26\" height=\"54\" rx=\"3\" class=\"fill-soft\"/><text x=\"270\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">Rₗ</text><path d=\"M146 85H170L158 62ZM146 62H170L174 56\"/><text x=\"195\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">6 V</text><text x=\"24\" y=\"14\" text-anchor=\"middle\" style=\"font-size:11.5px\">12 V</text><circle cx=\"158\" cy=\"20\" r=\"3\" class=\"fill-soft\"/>"
  ],
  [
   "Find majority and minority carrier change",
   "solve_new_r_69",
   "An n-type semiconductor with electron concentration 10¹⁵ cm⁻³ has intrinsic concentration 10¹⁰ cm⁻³ at equilibrium. Find hole concentration.",
   "At thermal equilibrium np=nᵢ². Thus p=10²⁰/10¹⁵=10⁵ cm⁻³; electron abundance does not eliminate minority holes.",
   "<rect x=\"16\" y=\"15\" width=\"288\" height=\"120\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"35\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"68\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"101\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"134\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"167\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"200\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"233\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"266\" cy=\"46\" r=\"4\" class=\"fill-soft\"/><circle cx=\"35\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"68\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"101\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"134\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"167\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"200\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"233\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><circle cx=\"266\" cy=\"93\" r=\"4\" class=\"fill-soft\"/><text x=\"37\" y=\"34\" text-anchor=\"middle\" style=\"font-size:11.5px\">e⁻</text><circle cx=\"274\" cy=\"114\" r=\"7\" class=\"accent\"/><text x=\"240\" y=\"124\" text-anchor=\"middle\" style=\"font-size:11.5px\">hole</text><text x=\"160\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">schematic: n ≫ p</text>"
  ]
 ],
 "Experimental skills": [
  [
   "Half-deflection method with finite series resistance",
   "solve_new_r_70",
   "A galvanometer G and series resistance R=900 Ω are connected to a cell. Shunt S=90 Ω reduces galvanometer current to half. Find G, neglect cell resistance.",
   "Before shunting, Ig=E/(R+G). Afterwards the parallel branch has G||S and currents divide. Ig′=Ig/2 yields G=RS/(R−S)=100 Ω. The approximation G≈S requires R≫G.",
   "<path d=\"M20 42H50M110 42H145V104H195M245 104H290V42H239M191 42H145M20 42V81M20 95V135H290V104M10 81H30M14 95H26\"/><rect x=\"50\" y=\"30\" width=\"60\" height=\"24\" rx=\"3\" class=\"fill-soft\"/><text x=\"80\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">900 Ω</text><circle cx=\"215\" cy=\"42\" r=\"24\"/><text x=\"215\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">G</text><rect x=\"195\" y=\"93\" width=\"50\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"220\" y=\"108\" text-anchor=\"middle\" style=\"font-size:11.5px\">90 Ω</text><circle cx=\"145\" cy=\"42\" r=\"3\" class=\"fill-soft\"/><circle cx=\"290\" cy=\"42\" r=\"3\" class=\"fill-soft\"/><text x=\"31\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">E</text>"
  ],
  [
   "Resonance tube end correction from two lengths",
   "solve_new_r_71",
   "First and second resonance lengths in a closed pipe are 17 cm and 53 cm. Find wavelength and end correction.",
   "Difference=λ/2=36 cm → λ=72 cm. L₁+e=λ/4=18 cm, e=1 cm.",
   "<path d=\"M51 20V82H103V20M199 20V132H251V20\"/><path d=\"M51 79L103 79\" class=\"accent\"/><path d=\"M199 129L251 129\" class=\"accent\"/><path d=\"M38 15L113 15\" class=\"dash\"/><path d=\"M186 15L261 15\" class=\"dash\"/><text x=\"77\" y=\"55\" text-anchor=\"middle\" style=\"font-size:11.5px\">17 cm</text><text x=\"225\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">53 cm</text><text x=\"160\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">same end correction</text>"
  ],
  [
   "Pendulum graph with origin offset",
   "solve_new_r_72",
   "A pendulum length is measured with a systematic offset. T² vs measured L crosses L-axis at 2 cm. What is the true length if measured L=32 cm?",
   "T²=4π²Ltrue/g. At T²=0 the true length is zero, so subtract the horizontal offset of 2 cm. True length=30 cm.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">T²</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">L/cm</text><path d=\"M68 124L289 18\" class=\"accent\"/><path d=\"M68 124L68 135\" class=\"dash\"/><text x=\"68\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">2</text><path d=\"M222 50L222 124\" class=\"dash\"/><text x=\"222\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">32</text><text x=\"146\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">slope 4π²/g</text>"
  ],
  [
   "Use diameter against screw-gauge uncertainty",
   "solve_new_r_73",
   "A wire diameter is 0.50 mm with absolute uncertainty 0.01 mm. Length and resistance uncertainty negligible. What is maximum first-order percentage error in resistivity?",
   "ρ=Rπd²/(4L). Two perpendicular factors of diameter: 2Δd/d=4%.",
   "<circle cx=\"91\" cy=\"76\" r=\"45\"/><path d=\"M46 76L136 76\" class=\"accent\"/><path d=\"M91 31L91 121\" class=\"dash\"/><text x=\"91\" y=\"69\" text-anchor=\"middle\" style=\"font-size:11.5px\">d</text><text x=\"104\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">d</text><path d=\"M181 39L287 39L287 109H181Z\"/><text x=\"235\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11.5px\">area ∝ d²</text><text x=\"235\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11.5px\">2×2%</text>"
  ],
  [
   "Determine focal length from lens graph intercept",
   "solve_new_r_74",
   "For a converging lens, graph of 1/v vs 1/uₘ (uₘ is positive object distance) has y-intercept 0.05 cm⁻¹. Find f.",
   "Lens equation in magnitudes 1/v=1/f−1/uₘ. Vertical intercept is 1/f=0.05, hence f=20 cm.",
   "<path d=\"M34 12V124H302\"/><text x=\"18\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">1/v</text><text x=\"299\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">1/uₘ</text><path d=\"M34 26L267 124\" class=\"accent\"/><text x=\"14\" y=\"35\" text-anchor=\"middle\" style=\"font-size:9px\">0.05</text><text x=\"267\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">0.05</text><text x=\"151\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">slope −1</text>"
  ],
  [
   "Metre bridge reversal checks end errors",
   "solve_new_r_75",
   "In an ideal metre bridge, unknown X in left gap balances at 40 cm with known resistance R on right. What is balance length after interchanging X and R?",
   "Resistance ratio is l/(100−l); swapping inverts the ratio. Hence new balance point 60 cm from left.",
   "<path d=\"M20 58H300M20 12V58M300 12V58M20 12H300\"/><rect x=\"58\" y=\"1\" width=\"57\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><rect x=\"205\" y=\"1\" width=\"57\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><text x=\"86\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">X</text><text x=\"233\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">R</text><circle cx=\"132\" cy=\"58\" r=\"4\" class=\"accent\"/><circle cx=\"188\" cy=\"58\" r=\"4\"/><path d=\"M132 63L132 101\" class=\"dash\"/><path d=\"M188 63L188 101\" class=\"dash\"/><text x=\"132\" y=\"115\" text-anchor=\"middle\" style=\"font-size:11.5px\">40</text><text x=\"188\" y=\"115\" text-anchor=\"middle\" style=\"font-size:11.5px\">60</text><path d=\"M132 91L188 91\" class=\"accent\"/><path d=\"M181.8 94.2L188 91L181.8 87.8\" class=\"accent\"/><text x=\"20\" y=\"77\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"300\" y=\"77\" text-anchor=\"middle\" style=\"font-size:11.5px\">100</text>"
  ],
  [
   "Find volume by displacement difference",
   "solve_new_r_76",
   "A cylinder reads 20.5 mL before a solid is immersed and 26.5 mL after full immersion. Solid mass 48 g. Find density.",
   "The volume displaced equals immersed solid volume (6.0 cm³). ρ=48/6=8 g/cm³.",
   "<path d=\"M39 10V131H111V10M204 10V131H276V10\"/><rect x=\"40\" y=\"79\" width=\"70\" height=\"51\" rx=\"3\" class=\"fill-soft\"/><rect x=\"205\" y=\"51\" width=\"70\" height=\"79\" rx=\"3\" class=\"fill-soft\"/><rect x=\"230\" y=\"92\" width=\"22\" height=\"26\" rx=\"3\" class=\"fill-warn\"/><text x=\"75\" y=\"73\" text-anchor=\"middle\" style=\"font-size:11.5px\">20.5 mL</text><text x=\"240\" y=\"45\" text-anchor=\"middle\" style=\"font-size:11.5px\">26.5 mL</text><path d=\"M131 76L184 76\" class=\"accent\"/><path d=\"M177.8 79.2L184 76L177.8 72.8\" class=\"accent\"/><text x=\"160\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">solid in</text>"
  ],
  [
   "Optical bench parallax correction",
   "solve_new_r_77",
   "When aligning a pin with its real image, observer moves eye to the right and the image appears to move left relative to the pin. Which is farther from the observer?",
   "The nearer object appears to shift opposite the observer more strongly. Since image shifts left relative to pin, image is nearer to eye. Move the pin toward observer until parallax vanishes.",
   "<circle cx=\"40\" cy=\"42\" r=\"5\"/><circle cx=\"40\" cy=\"95\" r=\"5\"/><path d=\"M40 42L40 95\" class=\"accent\"/><path d=\"M36.8 88.8L40 95L43.2 88.8\" class=\"accent\"/><circle cx=\"171\" cy=\"66\" r=\"4\" class=\"accent\"/><circle cx=\"267\" cy=\"66\" r=\"4\"/><path d=\"M40 42L171 66\"/><path d=\"M40 95L171 66\"/><path d=\"M40 42L267 66\" class=\"dash\"/><path d=\"M40 95L267 66\" class=\"dash\"/><text x=\"40\" y=\"124\" text-anchor=\"middle\" style=\"font-size:11.5px\">eye</text><text x=\"171\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11.5px\">image</text><text x=\"267\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11.5px\">pin</text>"
  ],
  [
   "Select voltage sensitivity on an analog scale",
   "solve_new_r_78",
   "A voltmeter has 50 equal divisions and full-scale deflection 10 V. Pointer at division 37. Find measured voltage and least count.",
   "One division=10/50=0.2 V. Count 37 divisions → 7.4 V.",
   "<path d=\"M62 92A110 110 0 0 1 258 92\"/><path d=\"M64.7 92.0L74.3 97.5\"/><path d=\"M78.3 73.4L86.4 80.8\"/><path d=\"M95.3 58.0L101.8 66.9\"/><path d=\"M115.3 46.5L119.7 56.6\"/><path d=\"M137.1 39.4L139.4 50.2\"/><path d=\"M160.0 37.0L160.0 48.0\"/><path d=\"M182.9 39.4L180.6 50.2\"/><path d=\"M204.7 46.5L200.3 56.6\"/><path d=\"M224.7 58.0L218.2 66.9\"/><path d=\"M241.7 73.4L233.6 80.8\"/><path d=\"M255.3 92.0L245.7 97.5\"/><path d=\"M160 147L213 55\" class=\"accent\"/><path d=\"M212.6 62.0L213 55L207.1 58.8\" class=\"accent\"/><text x=\"57\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"267\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">10 V</text><text x=\"160\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">37/50</text>"
  ],
  [
   "Measure glass refractive index with critical marks",
   "solve_new_r_79",
   "An apparent-depth experiment locates a glass slab top and bottom separated by 4.0 mm as seen normally, while true thickness is 6.0 mm. Find n.",
   "Use real depth/apparent depth; n=6/4=1.5. Keep the microscope focus changes as axial distances.",
   "<rect x=\"23\" y=\"40\" width=\"273\" height=\"99\" rx=\"3\" class=\"fill-soft\"/><path d=\"M23 40L296 40\"/><path d=\"M23 106L296 106\" class=\"dash\"/><path d=\"M23 139L296 139\"/><text x=\"163\" y=\"32\" text-anchor=\"middle\" style=\"font-size:11.5px\">top</text><text x=\"162\" y=\"100\" text-anchor=\"middle\" style=\"font-size:11.5px\">apparent bottom</text><text x=\"162\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11.5px\">real bottom</text><path d=\"M42 40L42 139\" class=\"accent\"/><path d=\"M38.8 132.8L42 139L45.2 132.8\" class=\"accent\"/><path d=\"M274 40L274 106\" class=\"accent\"/><path d=\"M270.8 99.8L274 106L277.2 99.8\" class=\"accent\"/><text x=\"63\" y=\"90\" text-anchor=\"middle\" style=\"font-size:11.5px\">6 mm</text><text x=\"249\" y=\"74\" text-anchor=\"middle\" style=\"font-size:11.5px\">4 mm</text>"
  ]
 ]
};
for(const [chapter, cards] of Object.entries(physicsSolverExpansion)){
  if(physicsSolvers[chapter]) physicsSolvers[chapter].unshift(...cards);
}
