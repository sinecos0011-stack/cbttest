// Original Physics image mnemonics, grouped by chapter.
const physicsMnemonicsThermal = {
 "Centre of mass and rotation": [
  [
   "Heavy seat hugs the balance point",
   "mn_t_0",
   "Seesaw ke heavy rider ka lever arm short rakho.",
   "For two point masses on a line, CM satisfies m₁d₁=m₂d₂, with distances from CM on opposite sides.",
   "<path d=\"M20 100L300 100\"/><circle cx=\"52\" cy=\"82\" r=\"17\" class=\"fill-warn\"/><circle cx=\"270\" cy=\"91\" r=\"9\" class=\"fill-soft\"/><path d=\"M125 103L109 133H141Z\"/><text x=\"50\" y=\"53\" text-anchor=\"middle\" style=\"font-size:11.5px\">heavy</text><text x=\"257\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">light</text><text x=\"124\" y=\"147\" text-anchor=\"middle\" style=\"font-size:11.5px\">CM</text>"
  ],
  [
   "Missing pie wedge counts as negative mass",
   "mn_t_1",
   "Full plate se cutout ko negative weight maan kar subtract karo.",
   "For a uniform body with a removed part, subtract that part’s mass and first moment: r_CM=(M r_full−m r_hole)/(M−m).",
   "<circle cx=\"92\" cy=\"75\" r=\"58\" class=\"fill-soft\"/><circle cx=\"115\" cy=\"67\" r=\"22\" class=\"dash\"/><text x=\"115\" y=\"71\" text-anchor=\"middle\" style=\"font-size:11.5px\">−m</text><circle cx=\"92\" cy=\"75\" r=\"3\" class=\"head\"/><path d=\"M164 75L197 75\" class=\"accent\"/><path d=\"M190.8 78.2L197 75L190.8 71.8\" class=\"accent\"/><circle cx=\"248\" cy=\"75\" r=\"43\"/><circle cx=\"263\" cy=\"68\" r=\"15\" class=\"dash\"/><circle cx=\"240\" cy=\"79\" r=\"4\" class=\"head\"/><text x=\"239\" y=\"136\" text-anchor=\"middle\" style=\"font-size:11.5px\">CM moves left</text>"
  ],
  [
   "Empty middle can still be CM",
   "mn_t_2",
   "Bangle ka centre hawa mein hai, phir bhi CM wahi.",
   "A uniform ring has CM at its geometric centre even though no material occupies that point.",
   "<circle cx=\"160\" cy=\"75\" r=\"57\" class=\"fill-soft\"/><circle cx=\"160\" cy=\"75\" r=\"37\"/><path d=\"M153 75L167 75\" class=\"accent\"/><path d=\"M160 68L160 82\" class=\"accent\"/><text x=\"160\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">empty centre</text>"
  ],
  [
   "External force steers only the group dot",
   "mn_t_3",
   "Group ke andar push-pull, CM coach par sirf external force.",
   "System equation: F_ext=M a_CM for constant total mass. Internal forces cancel in the vector sum.",
   "<rect x=\"68\" y=\"48\" width=\"180\" height=\"65\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"114\" cy=\"81\" r=\"13\"/><circle cx=\"203\" cy=\"81\" r=\"13\"/><path d=\"M123 80L153 80\" class=\"accent\"/><path d=\"M146.8 83.2L153 80L146.8 76.8\" class=\"accent\"/><path d=\"M192 80L162 80\" class=\"accent\"/><path d=\"M168.2 76.8L162 80L168.2 83.2\" class=\"accent\"/><path d=\"M251 81L297 81\" class=\"accent\"/><path d=\"M290.8 84.2L297 81L290.8 77.8\" class=\"accent\"/><text x=\"277\" y=\"68\" text-anchor=\"middle\" style=\"font-size:11.5px\">F_ext</text><text x=\"160\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">internal pair</text>"
  ],
  [
   "Suitcase mass far from axle multiplies inertia",
   "mn_t_4",
   "Same bag ko axle se double door rakho, resistance to angular acceleration fourfold.",
   "A point mass contributes mr² to moment of inertia about an axis, with r the perpendicular distance.",
   "<circle cx=\"67\" cy=\"75\" r=\"8\"/><path d=\"M67 75L277 75\" class=\"dash\"/><rect x=\"126\" y=\"57\" width=\"34\" height=\"36\" rx=\"3\" class=\"fill-soft\"/><rect x=\"246\" y=\"57\" width=\"34\" height=\"36\" rx=\"3\" class=\"fill-soft\"/><text x=\"143\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">m</text><text x=\"263\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">m</text><text x=\"108\" y=\"103\" text-anchor=\"middle\" style=\"font-size:11.5px\">r</text><text x=\"216\" y=\"103\" text-anchor=\"middle\" style=\"font-size:11.5px\">2r</text><text x=\"143\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11.5px\">mr²</text><text x=\"263\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11.5px\">4mr²</text>"
  ],
  [
   "Parallel-axis tax",
   "mn_t_5",
   "Axis ko CM se shift karo, mass distance-square ka extra toll.",
   "I=I_CM+Md² for parallel axes; d is their perpendicular separation.",
   "<rect x=\"61\" y=\"43\" width=\"147\" height=\"62\" rx=\"3\" class=\"fill-soft\"/><path d=\"M135 12L135 137\" class=\"dash\"/><path d=\"M261 12L261 137\" class=\"dash\"/><path d=\"M140 75L256 75\" class=\"accent\"/><path d=\"M249.8 78.2L256 75L249.8 71.8\" class=\"accent\"/><text x=\"199\" y=\"68\" text-anchor=\"middle\" style=\"font-size:11.5px\">d</text><text x=\"135\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">CM axis</text><text x=\"263\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">parallel</text>"
  ],
  [
   "Perpendicular-axis crosshair",
   "mn_t_6",
   "Thin lamina mein page-se-bahar axis ke liye two in-plane pieces add.",
   "For a plane lamina, I_z=I_x+I_y for mutually perpendicular axes intersecting at one point, with z normal to the lamina.",
   "<rect x=\"70\" y=\"22\" width=\"183\" height=\"107\" rx=\"3\" class=\"fill-soft\"/><path d=\"M154 75L278 75\" class=\"accent\"/><path d=\"M271.8 78.2L278 75L271.8 71.8\" class=\"accent\"/><path d=\"M154 75L154 12\" class=\"accent\"/><path d=\"M157.2 18.2L154 12L150.8 18.2\" class=\"accent\"/><circle cx=\"154\" cy=\"75\" r=\"12\"/><circle cx=\"154\" cy=\"75\" r=\"2\" class=\"head\"/><text x=\"286\" y=\"79\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><text x=\"170\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">y</text><text x=\"154\" y=\"105\" text-anchor=\"middle\" style=\"font-size:11.5px\">z out</text>"
  ],
  [
   "Solid disk versus hollow hoop",
   "mn_t_7",
   "Same mass, same radius: hoop mass edge par, isliye more inertia.",
   "About the central axis normal to the plane, I_hoop=MR² and I_uniform disk=MR²/2.",
   "<circle cx=\"79\" cy=\"73\" r=\"47\" class=\"fill-soft\"/><circle cx=\"79\" cy=\"73\" r=\"35\"/><circle cx=\"241\" cy=\"73\" r=\"47\" class=\"fill-warn\"/><circle cx=\"79\" cy=\"73\" r=\"3\" class=\"head\"/><circle cx=\"241\" cy=\"73\" r=\"3\" class=\"head\"/><text x=\"79\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">hoop MR²</text><text x=\"241\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">disk MR²/2</text>"
  ],
  [
   "Rod pivots at its middle or its door hinge",
   "mn_t_8",
   "End hinge par same rod ki rotational inertia centre wali se four times.",
   "For a uniform slender rod of length L, I_CM=ML²/12 and I_end=ML²/3 for transverse axes.",
   "<rect x=\"23\" y=\"35\" width=\"273\" height=\"14\" rx=\"3\" class=\"fill-soft\"/><text x=\"159.5\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\"></text><rect x=\"23\" y=\"102\" width=\"273\" height=\"14\" rx=\"3\" class=\"fill-soft\"/><text x=\"159.5\" y=\"113\" text-anchor=\"middle\" style=\"font-size:11.5px\"></text><path d=\"M160 18L160 44\" class=\"accent\"/><path d=\"M156.8 37.8L160 44L163.2 37.8\" class=\"accent\"/><path d=\"M23 84L23 110\" class=\"accent\"/><path d=\"M19.8 103.8L23 110L26.2 103.8\" class=\"accent\"/><text x=\"160\" y=\"76\" text-anchor=\"middle\" style=\"font-size:11.5px\">centre → 1/12</text><text x=\"160\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">end → 1/3</text>"
  ],
  [
   "Door handle is a longer lever",
   "mn_t_9",
   "Door ko far handle par perpendicular push karo, torque max.",
   "Torque magnitude τ=rF sinθ=F times perpendicular distance to the line of action.",
   "<rect x=\"33\" y=\"35\" width=\"206\" height=\"68\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"46\" cy=\"70\" r=\"6\" class=\"head\"/><circle cx=\"219\" cy=\"70\" r=\"7\"/><path d=\"M219 70L219 13\" class=\"accent\"/><path d=\"M222.2 19.2L219 13L215.8 19.2\" class=\"accent\"/><path d=\"M46 70L220 70\" class=\"dash\"/><text x=\"47\" y=\"123\" text-anchor=\"middle\" style=\"font-size:11.5px\">hinge</text><text x=\"219\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11.5px\">handle</text><text x=\"237\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text>"
  ],
  [
   "Force line hits hinge",
   "mn_t_10",
   "Door push ki line hinge se guzri, torque zero.",
   "A nonzero force can give zero torque about a pivot if its line of action passes through that pivot.",
   "<rect x=\"75\" y=\"58\" width=\"167\" height=\"36\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"81\" cy=\"76\" r=\"5\" class=\"head\"/><path d=\"M235 76L105 76\" class=\"accent\"/><path d=\"M111.2 72.8L105 76L111.2 79.2\" class=\"accent\"/><path d=\"M21 76L299 76\" class=\"dash\"/><text x=\"82\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">pivot</text><text x=\"207\" y=\"48\" text-anchor=\"middle\" style=\"font-size:11.5px\">line of action</text>"
  ],
  [
   "Steering wheel couple",
   "mn_t_11",
   "Opposite hands ki forces cancel, turning effects add.",
   "Two equal opposite parallel forces separated by perpendicular distance d form a couple with net force zero and torque magnitude Fd.",
   "<circle cx=\"160\" cy=\"75\" r=\"49\"/><path d=\"M111 75L111 20\" class=\"accent\"/><path d=\"M114.2 26.2L111 20L107.8 26.2\" class=\"accent\"/><path d=\"M209 75L209 130\" class=\"accent\"/><path d=\"M205.8 123.8L209 130L212.2 123.8\" class=\"accent\"/><path d=\"M111 75L209 75\" class=\"dash\"/><text x=\"96\" y=\"26\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"226\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"160\" y=\"69\" text-anchor=\"middle\" style=\"font-size:11.5px\">d</text>"
  ],
  [
   "Balanced ladder needs two locks",
   "mn_t_12",
   "Ladder ka sliding lock and turning lock dono lagao.",
   "Static equilibrium requires ΣF=0 and Στ=0. For a planar rigid body apply two force-component equations and one torque equation.",
   "<path d=\"M39 131H285V16\"/><path d=\"M74 131L278 28\" class=\"accent\"/><path d=\"M75 131L75 86\" class=\"accent\"/><path d=\"M78.2 92.2L75 86L71.8 92.2\" class=\"accent\"/><path d=\"M279 29L230 29\" class=\"accent\"/><path d=\"M236.2 25.8L230 29L236.2 32.2\" class=\"accent\"/><path d=\"M171 83L171 123\" class=\"accent\"/><path d=\"M167.8 116.8L171 123L174.2 116.8\" class=\"accent\"/><path d=\"M75 131L125 131\" class=\"accent\"/><path d=\"M118.8 134.2L125 131L118.8 127.8\" class=\"accent\"/><text x=\"177\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">ΣF = 0 and Στ = 0</text>"
  ],
  [
   "Skater pulls in their arms",
   "mn_t_13",
   "Arms tucked, inertia kam, spin tez.",
   "With negligible external torque about the rotation axis, angular momentum is conserved. For rotation about a fixed symmetry axis, Iω is constant.",
   "<circle cx=\"73\" cy=\"36\" r=\"10\"/><path d=\"M73 46V100M35 61H111M73 100L48 129M73 100L98 129\"/><circle cx=\"245\" cy=\"36\" r=\"10\"/><path d=\"M245 46V100M224 73L245 52L264 73M245 100L230 129M245 100L260 129\"/><path d=\"M119 75L203 75\" class=\"accent\"/><path d=\"M196.8 78.2L203 75L196.8 71.8\" class=\"accent\"/><text x=\"160\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">tuck</text><text x=\"245\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">ω ↑</text>"
  ],
  [
   "Spin stores energy in the flywheel",
   "mn_t_14",
   "Flywheel ki speed double toh rotational energy fourfold.",
   "K_rot=½Iω² about the chosen fixed rotation axis. At fixed I, doubling ω quadruples K_rot.",
   "<circle cx=\"93\" cy=\"74\" r=\"42\"/><path d=\"M51 74L135 74\"/><path d=\"M93 32L93 116\"/><circle cx=\"226\" cy=\"74\" r=\"42\"/><path d=\"M184 74L268 74\"/><path d=\"M226 32L226 116\"/><path d=\"M190 26Q226 5 262 26M198 18Q226 2 254 18\" class=\"accent\"/><text x=\"93\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">ω · K</text><text x=\"226\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">2ω · 4K</text>"
  ],
  [
   "Rolling wheel leaves a stationary footprint",
   "mn_t_15",
   "Touching point momentarily road ke saath stays put; top races twice as fast.",
   "For pure rolling on stationary ground, v_CM=ωR, contact velocity is zero and top-point speed is 2v_CM.",
   "<path d=\"M19 126L300 126\"/><circle cx=\"132\" cy=\"75\" r=\"51\"/><circle cx=\"132\" cy=\"75\" r=\"3\" class=\"head\"/><path d=\"M132 24L269 24\" class=\"accent\"/><path d=\"M262.8 27.2L269 24L262.8 20.8\" class=\"accent\"/><path d=\"M132 75L200 75\" class=\"accent\"/><path d=\"M193.8 78.2L200 75L193.8 71.8\" class=\"accent\"/><text x=\"265\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">2v</text><text x=\"201\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><text x=\"133\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text>"
  ],
  [
   "Rolling energy needs two money pockets",
   "mn_t_16",
   "Rolling body ki energy CM motion aur spin mein baant do.",
   "K_total=½Mv_CM²+½I_CMω². Use I about the CM axis in the second term.",
   "<circle cx=\"74\" cy=\"73\" r=\"37\"/><path d=\"M51 56Q88 31 104 65\" class=\"accent\"/><path d=\"M78 74L126 74\" class=\"accent\"/><path d=\"M119.8 77.2L126 74L119.8 70.8\" class=\"accent\"/><path d=\"M128 72L184 72\" class=\"accent\"/><path d=\"M177.8 75.2L184 72L177.8 68.8\" class=\"accent\"/><path d=\"M185 41H289V123H185Z M237 41V123\"/><text x=\"211\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">slide</text><text x=\"264\" y=\"83\" text-anchor=\"middle\" style=\"font-size:11.5px\">spin</text>"
  ],
  [
   "Incline race rewards smaller inertia fraction",
   "mn_t_17",
   "Same slope par sphere disk aur hoop se aage, because spin takes less relative energy.",
   "For pure rolling down the same incline from rest, a=g sinθ/[1+I_CM/(MR²)]. Uniform solid sphere beats uniform disk, which beats hoop.",
   "<path d=\"M21 30L294 130H21Z\"/><circle cx=\"74\" cy=\"38\" r=\"14\"/><circle cx=\"152\" cy=\"65\" r=\"15\" class=\"fill-soft\"/><circle cx=\"245\" cy=\"95\" r=\"16\" class=\"fill-warn\"/><text x=\"85\" y=\"94\" text-anchor=\"middle\" style=\"font-size:11.5px\">hoop</text><text x=\"157\" y=\"123\" text-anchor=\"middle\" style=\"font-size:11.5px\">disk</text><text x=\"252\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">sphere</text>"
  ],
  [
   "Point impulse gives a spin kick",
   "mn_t_18",
   "Impulse axle se offset lage toh distance times impulse counts.",
   "Angular impulse ∫τ dt=ΔL about a fixed inertial point. For an impulse J, ΔL=r×J if r is effectively fixed during impact.",
   "<rect x=\"48\" y=\"64\" width=\"196\" height=\"15\" rx=\"3\" class=\"fill-soft\"/><text x=\"146\" y=\"75.5\" text-anchor=\"middle\" style=\"font-size:11.5px\"></text><circle cx=\"56\" cy=\"71\" r=\"6\" class=\"head\"/><path d=\"M233 123L233 80\" class=\"accent\"/><path d=\"M236.2 86.2L233 80L229.8 86.2\" class=\"accent\"/><path d=\"M56 45L233 45\" class=\"dash\"/><text x=\"145\" y=\"37\" text-anchor=\"middle\" style=\"font-size:11.5px\">lever arm</text><text x=\"251\" y=\"117\" text-anchor=\"middle\" style=\"font-size:11.5px\">J</text>"
  ],
  [
   "Radius of gyration imagines all mass on one ring",
   "mn_t_19",
   "Distributed mass ko imaginary ring par rakho without changing I.",
   "Radius of gyration k=√(I/M); a thin ring of mass M and radius k has the same axial I.",
   "<rect x=\"32\" y=\"33\" width=\"96\" height=\"84\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"50\" cy=\"55\" r=\"2.2\" class=\"head\"/><circle cx=\"70\" cy=\"65\" r=\"2.2\" class=\"head\"/><circle cx=\"90\" cy=\"75\" r=\"2.2\" class=\"head\"/><circle cx=\"110\" cy=\"85\" r=\"2.2\" class=\"head\"/><circle cx=\"47\" cy=\"85\" r=\"2.2\" class=\"head\"/><circle cx=\"68\" cy=\"88\" r=\"2.2\" class=\"head\"/><circle cx=\"89\" cy=\"91\" r=\"2.2\" class=\"head\"/><circle cx=\"110\" cy=\"94\" r=\"2.2\" class=\"head\"/><path d=\"M136 75L183 75\" class=\"accent\"/><path d=\"M176.8 78.2L183 75L176.8 71.8\" class=\"accent\"/><circle cx=\"239\" cy=\"75\" r=\"44\"/><circle cx=\"239\" cy=\"75\" r=\"3\" class=\"head\"/><path d=\"M239 75L282 75\" class=\"accent\"/><text x=\"269\" y=\"64\" text-anchor=\"middle\" style=\"font-size:11.5px\">k</text>"
  ],
  [
   "Toppling starts at the base edge",
   "mn_t_20",
   "Block ka weight arrow edge cross kare toh block tip.",
   "For slow tilting under gravity with enough friction to avoid sliding, tipping begins when the vertical through CM reaches the downhill support edge.",
   "<path d=\"M25 123H295M159 123L100 67L156 8L215 64Z\"/><circle cx=\"158\" cy=\"66\" r=\"5\" class=\"head\"/><path d=\"M158 68L158 122\" class=\"accent\"/><path d=\"M154.8 115.8L158 122L161.2 115.8\" class=\"accent\"/><text x=\"173\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">support edge</text>"
  ]
 ],
 "Gravitation": [
  [
   "Gravity shares over bigger spherical shells",
   "mn_t_21",
   "Same source ka effect aur badi sphere par spread out hota hai.",
   "Outside a spherical mass, g=GM/r². Doubling distance from its centre divides g by four.",
   "<circle cx=\"96\" cy=\"75\" r=\"17\" class=\"fill-soft\"/><path d=\"M79 75Q96 82.14 113 75M96 58Q107.9 75 96 92\"/><circle cx=\"96\" cy=\"75\" r=\"41\"/><circle cx=\"96\" cy=\"75\" r=\"66\"/><path d=\"M115 75L160 75\" class=\"accent\"/><path d=\"M153.8 78.2L160 75L153.8 71.8\" class=\"accent\"/><text x=\"179\" y=\"71\" text-anchor=\"middle\" style=\"font-size:11.5px\">2r</text><text x=\"244\" y=\"72\" text-anchor=\"middle\" style=\"font-size:11.5px\">g / 4</text>"
  ],
  [
   "Gravity tug is mutual",
   "mn_t_22",
   "Heavy planet bhi same gravitational force feel karta hai; acceleration alag.",
   "Two masses attract with equal and opposite forces F=Gm₁m₂/r² along the joining line. Their accelerations generally differ.",
   "<circle cx=\"65\" cy=\"75\" r=\"35\" class=\"fill-soft\"/><path d=\"M30 75Q65 89.7 100 75M65 40Q89.5 75 65 110\"/><circle cx=\"260\" cy=\"75\" r=\"17\" class=\"fill-soft\"/><path d=\"M243 75Q260 82.14 277 75M260 58Q271.9 75 260 92\"/><path d=\"M107 75L151 75\" class=\"accent\"/><path d=\"M144.8 78.2L151 75L144.8 71.8\" class=\"accent\"/><path d=\"M235 75L191 75\" class=\"accent\"/><path d=\"M197.2 71.8L191 75L197.2 78.2\" class=\"accent\"/><text x=\"129\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"212\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"160\" y=\"127\" text-anchor=\"middle\" style=\"font-size:11.5px\">same force</text>"
  ],
  [
   "Gravity saddle between two mountains",
   "mn_t_23",
   "Pull cancel point lighter mass ke close hota hai.",
   "For two positive point masses, the zero-field point lies between them and satisfies M₁/r₁²=M₂/r₂².",
   "<circle cx=\"60\" cy=\"78\" r=\"30\" class=\"fill-warn\"/><circle cx=\"262\" cy=\"78\" r=\"14\" class=\"fill-soft\"/><circle cx=\"201\" cy=\"78\" r=\"3\" class=\"head\"/><path d=\"M195 78L143 78\" class=\"accent\"/><path d=\"M149.2 74.8L143 78L149.2 81.2\" class=\"accent\"/><path d=\"M207 78L249 78\" class=\"accent\"/><path d=\"M242.8 81.2L249 78L242.8 74.8\" class=\"accent\"/><text x=\"200\" y=\"112\" text-anchor=\"middle\" style=\"font-size:11.5px\">g = 0</text><text x=\"60\" y=\"125\" text-anchor=\"middle\" style=\"font-size:11.5px\">larger</text>"
  ],
  [
   "No field in the hollow shell cave",
   "mn_t_24",
   "Hollow spherical cave mein pulls perfectly cancel.",
   "A uniform spherical shell produces zero gravitational field everywhere in its interior. Potential there is constant, −GM/R.",
   "<circle cx=\"160\" cy=\"75\" r=\"59\" class=\"fill-soft\"/><circle cx=\"160\" cy=\"75\" r=\"49\"/><circle cx=\"181\" cy=\"57\" r=\"4\" class=\"head\"/><path d=\"M181 57L207 43\" class=\"accent\"/><path d=\"M203.1 48.8L207 43L200.0 43.1\" class=\"accent\"/><path d=\"M181 57L155 71\" class=\"accent\"/><path d=\"M158.9 65.2L155 71L162.0 70.9\" class=\"accent\"/><text x=\"160\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">field cancels</text>"
  ],
  [
   "Earth tunnel has a planetary swing clock",
   "mn_t_25",
   "Tunnel traveller’s swing period runs on Earth radius and GM. Surface to centre is a quarter turn.",
   "In a smooth evacuated diameter tunnel through a nonrotating uniform spherical planet, T=2π√[R³/(GM)]. Neglect drag and assume the tunnel leaves the gravitational field unchanged.",
   "<circle cx=\"104\" cy=\"75\" r=\"56\" class=\"fill-soft\"/><path d=\"M48 75Q104 98.52 160 75M104 19Q143.2 75 104 131\"/><path d=\"M48 75L160 75\" class=\"dash\"/><circle cx=\"149\" cy=\"75\" r=\"5\" class=\"head\"/><path d=\"M142 75L111 75\" class=\"accent\"/><path d=\"M117.2 71.8L111 75L117.2 78.2\" class=\"accent\"/><circle cx=\"240\" cy=\"73\" r=\"35\"/><path d=\"M240 73L260.3 73\"/><path d=\"M240 73L266.6 73\" class=\"accent\"/><circle cx=\"240\" cy=\"73\" r=\"2\" class=\"head\"/><text x=\"239\" y=\"129\" text-anchor=\"middle\" style=\"font-size:11.5px\">surface → centre T/4</text>"
  ],
  [
   "Same gravity has an inside and an outside address",
   "mn_t_26",
   "Find a half-height line on the gravity hill. It crosses once inside and once outside.",
   "For uniform spherical Earth, g=g_surface/2 at r=R/2 inside and r=√2 R outside.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">g</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">r</text><path d=\"M34 124L167 26\" class=\"accent\"/><path d=\"M167.0 26.0 L168.7 28.4 L170.3 30.7 L171.9 32.9 L173.6 35.0 L175.3 37.1 L176.9 39.1 L178.6 41.0 L180.2 42.9 L181.8 44.7 L183.5 46.4 L185.2 48.1 L186.8 49.8 L188.4 51.3 L190.1 52.9 L191.8 54.3 L193.4 55.8 L195.1 57.2 L196.7 58.5 L198.3 59.8 L200.0 61.1 L201.7 62.3 L203.3 63.5 L204.9 64.7 L206.6 65.8 L208.3 66.9 L209.9 68.0 L211.6 69.0 L213.2 70.0 L214.8 71.0 L216.5 72.0 L218.2 72.9 L219.8 73.8 L221.4 74.7 L223.1 75.5 L224.8 76.4 L226.4 77.2 L228.1 78.0 L229.7 78.7 L231.3 79.5 L233.0 80.2 L234.7 80.9 L236.3 81.6 L237.9 82.3 L239.6 83.0 L241.3 83.6 L242.9 84.3 L244.6 84.9 L246.2 85.5 L247.8 86.1 L249.5 86.7 L251.2 87.2 L252.8 87.8 L254.4 88.3 L256.1 88.9 L257.8 89.4 L259.4 89.9 L261.1 90.4 L262.7 90.9 L264.4 91.3 L266.0 91.8 L267.6 92.2 L269.3 92.7 L270.9 93.1 L272.6 93.5 L274.3 94.0 L275.9 94.4 L277.6 94.8 L279.2 95.2 L280.9 95.6 L282.5 95.9 L284.1 96.3 L285.8 96.7 L287.4 97.0 L289.1 97.4 L290.8 97.7 L292.4 98.0 L294.1 98.4 L295.7 98.7 L297.4 99.0 L299.0 99.3\" class=\"accent\"/><path d=\"M34 75L299 75\" class=\"dash\"/><path d=\"M100.5 75L100.5 124\" class=\"dash\"/><path d=\"M222 75L222 124\" class=\"dash\"/><text x=\"100\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">R/2</text><text x=\"167\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">R</text><text x=\"222\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">√2 R</text><text x=\"276\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">g/2</text>"
  ],
  [
   "Gravitational potential is a valley below zero",
   "mn_t_27",
   "As you climb out from Earth, potential rises toward zero.",
   "With zero reference at infinity, exterior gravitational potential V=−GM/r. PE of test mass m is mV.",
   "<path d=\"M32 26H304M36 13V126\"/><path d=\"M70 124Q90 70 127 54Q165 40 297 31\" class=\"accent\"/><text x=\"18\" y=\"29\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"302\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">r</text><text x=\"131\" y=\"98\" text-anchor=\"middle\" style=\"font-size:11.5px\">negative</text>"
  ],
  [
   "Potential slope points opposite field",
   "mn_t_28",
   "Valley ka steepness field strength, arrow downhill.",
   "In 1D, g_x=−dV/dx. In a conservative gravitational field, direction is toward decreasing potential.",
   "<path d=\"M20 111Q106 98 166 63T299 24\"/><path d=\"M183 52L122 84\" class=\"accent\"/><path d=\"M126.0 78.3L122 84L129.0 84.0\" class=\"accent\"/><path d=\"M105 84L184 84\" class=\"dash\"/><path d=\"M184 84L184 52\" class=\"dash\"/><text x=\"150\" y=\"111\" text-anchor=\"middle\" style=\"font-size:11.5px\">−slope</text><text x=\"261\" y=\"64\" text-anchor=\"middle\" style=\"font-size:11.5px\">V(x)</text>"
  ],
  [
   "Potential dots add unlike arrows",
   "mn_t_29",
   "Several masses ka potential ledger scalar, har term negative.",
   "Gravitational potentials add algebraically, V=−ΣGm_i/r_i. Field vectors add directionally.",
   "<circle cx=\"51\" cy=\"54\" r=\"17\"/><circle cx=\"140\" cy=\"39\" r=\"12\"/><circle cx=\"266\" cy=\"108\" r=\"23\"/><circle cx=\"166\" cy=\"92\" r=\"4\" class=\"head\"/><path d=\"M51 54L166 92\" class=\"dash\"/><path d=\"M140 39L166 92\" class=\"dash\"/><path d=\"M266 108L166 92\" class=\"dash\"/><text x=\"160\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11.5px\">add scalar terms</text>"
  ],
  [
   "Escape needs the energy debt paid",
   "mn_t_30",
   "Gravity well se just escape, infinity par speed zero.",
   "From outside a spherical body, minimum escape speed v_e=√(2GM/r), neglecting atmosphere, rotation and other bodies.",
   "<circle cx=\"68\" cy=\"102\" r=\"33\" class=\"fill-soft\"/><path d=\"M35 102Q68 115.86 101 102M68 69Q91.1 102 68 135\"/><path d=\"M68 72Q119 18 276 23\" class=\"accent\"/><path d=\"M237 23L290 23\" class=\"accent\"/><path d=\"M283.8 26.2L290 23L283.8 19.8\" class=\"accent\"/><text x=\"253\" y=\"13\" text-anchor=\"middle\" style=\"font-size:11.5px\">∞</text><text x=\"145\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">E_total = 0</text>"
  ],
  [
   "Circular orbit is perpetual sideways falling",
   "mn_t_31",
   "Satellite sideways moves while g keeps bending it inward.",
   "For a circular orbit about mass M, v=√(GM/r) from GM/r²=v²/r.",
   "<circle cx=\"105\" cy=\"80\" r=\"25\" class=\"fill-soft\"/><path d=\"M80 80Q105 90.5 130 80M105 55Q122.5 80 105 105\"/><circle cx=\"105\" cy=\"80\" r=\"53\"/><circle cx=\"158\" cy=\"80\" r=\"5\" class=\"head\"/><path d=\"M158 80L158 23\" class=\"accent\"/><path d=\"M161.2 29.2L158 23L154.8 29.2\" class=\"accent\"/><path d=\"M155 80L117 80\" class=\"accent\"/><path d=\"M123.2 76.8L117 80L123.2 83.2\" class=\"accent\"/><text x=\"159\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><text x=\"140\" y=\"104\" text-anchor=\"middle\" style=\"font-size:11.5px\">g</text>"
  ],
  [
   "Escape ladder has a √2 rung",
   "mn_t_32",
   "Same launch radius par escape speed circular speed se √2 times.",
   "At a given exterior radius r, v_escape/v_circular=√2.",
   "<circle cx=\"66\" cy=\"79\" r=\"37\" class=\"fill-soft\"/><path d=\"M29 79Q66 94.53999999999999 103 79M66 42Q91.9 79 66 116\"/><path d=\"M66 42Q116 28 138 82\"/><path d=\"M66 42L143 42\" class=\"accent\"/><path d=\"M136.8 45.2L143 42L136.8 38.8\" class=\"accent\"/><path d=\"M66 42L175 12\" class=\"accent\"/><path d=\"M169.9 16.8L175 12L168.2 10.5\" class=\"accent\"/><text x=\"200\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">v_escape</text><text x=\"177\" y=\"50\" text-anchor=\"middle\" style=\"font-size:11.5px\">v_orbit</text>"
  ],
  [
   "Orbit energy ledger: plus one, minus two",
   "mn_t_33",
   "Circular orbit mein U negative twice K; total half of U.",
   "For a circular orbit, K=GMm/(2r), U=−GMm/r and E=−GMm/(2r).",
   "<path d=\"M36 58L288 58\"/><rect x=\"58\" y=\"25\" width=\"49\" height=\"33\" rx=\"3\" class=\"fill-warn\"/><rect x=\"136\" y=\"58\" width=\"49\" height=\"66\" rx=\"3\" class=\"fill-soft\"/><rect x=\"213\" y=\"58\" width=\"49\" height=\"33\" rx=\"3\" class=\"fill-soft\"/><text x=\"82\" y=\"23\" text-anchor=\"middle\" style=\"font-size:11.5px\">K</text><text x=\"161\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">U</text><text x=\"238\" y=\"107\" text-anchor=\"middle\" style=\"font-size:11.5px\">E</text>"
  ],
  [
   "Kepler sun sits in one focus",
   "mn_t_34",
   "Ellipse ke centre ko Sun ka seat mat samjho; Sun focus mein.",
   "A planet in a bound two-body Kepler orbit follows an ellipse with the attracting body at one focus.",
   "<path d=\"M24 75A136 50 0 1 0 296 75A136 50 0 1 0 24 75Z\"/><circle cx=\"34\" cy=\"75\" r=\"8\" class=\"fill-warn\"/><circle cx=\"286\" cy=\"75\" r=\"4\"/><circle cx=\"160\" cy=\"75\" r=\"3\" class=\"head\"/><text x=\"36\" y=\"102\" text-anchor=\"middle\" style=\"font-size:11.5px\">focus</text><text x=\"160\" y=\"103\" text-anchor=\"middle\" style=\"font-size:11.5px\">centre</text>"
  ],
  [
   "Equal orbit slices equal clock time",
   "mn_t_35",
   "Sun ke close planet wide arc jaldi sweep karta hai.",
   "Equal areas are swept in equal times in a central gravitational field; consequence of angular-momentum conservation.",
   "<path d=\"M24 75A136 53 0 1 0 296 75A136 53 0 1 0 24 75Z\"/><path d=\"M34.75 75L44.06 102.70A136 53 0 0 1 44.06 47.30Z\" class=\"fill-warn\"/><path d=\"M34.75 75L295.91 73.11A136 53 0 0 1 295.91 76.89Z\" class=\"fill-soft\"/><circle cx=\"34.75\" cy=\"75\" r=\"5\" class=\"fill-warn\"/><text x=\"46\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">fast</text><text x=\"270\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">slow</text><text x=\"160\" y=\"134\" text-anchor=\"middle\" style=\"font-size:11.5px\">equal swept areas</text>"
  ],
  [
   "Orbit clock cube-square gear",
   "mn_t_36",
   "Orbital size ka cube pairs with period ka square.",
   "Kepler’s third law: T²=4π²a³/(GM) for negligible satellite mass; a is semi-major axis.",
   "<circle cx=\"71\" cy=\"66\" r=\"16\" class=\"fill-soft\"/><path d=\"M55 66Q71 72.72 87 66M71 50Q82.2 66 71 82\"/><circle cx=\"71\" cy=\"66\" r=\"31\"/><circle cx=\"71\" cy=\"66\" r=\"46\"/><circle cx=\"239\" cy=\"73\" r=\"37\"/><path d=\"M239 73L260.46 73\"/><path d=\"M239 73L258.1676819318562 52.424909007268155\" class=\"accent\"/><circle cx=\"239\" cy=\"73\" r=\"2\" class=\"head\"/><path d=\"M130 73L188 73\" class=\"accent\"/><path d=\"M181.8 76.2L188 73L181.8 69.8\" class=\"accent\"/><text x=\"155\" y=\"126\" text-anchor=\"middle\" style=\"font-size:11.5px\">a³ ↔ T²</text>"
  ],
  [
   "Geostationary is a fixed sky seat",
   "mn_t_37",
   "Earth aur satellite same spin; equator ke upar sky seat fixed.",
   "A geostationary orbit is circular, equatorial and prograde, with orbital period equal to Earth’s sidereal rotation period.",
   "<circle cx=\"99\" cy=\"78\" r=\"47\" class=\"fill-soft\"/><path d=\"M52 78Q99 97.74 146 78M99 31Q131.9 78 99 125\"/><circle cx=\"99\" cy=\"78\" r=\"69\"/><circle cx=\"168\" cy=\"78\" r=\"5\" class=\"head\"/><path d=\"M32 78L177 78\" class=\"dash\"/><path d=\"M166 72L163 46\" class=\"accent\"/><path d=\"M166.9 51.8L163 46L160.5 52.5\" class=\"accent\"/><circle cx=\"242\" cy=\"72\" r=\"30\"/><path d=\"M242 72L259.4 72\"/><path d=\"M242 72L242 49.2\" class=\"accent\"/><circle cx=\"242\" cy=\"72\" r=\"2\" class=\"head\"/><text x=\"242\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11.5px\">sidereal day</text>"
  ],
  [
   "Near-surface satellites keep a density clock",
   "mn_t_38",
   "Bigger same-density planet gives longer orbit and proportionally higher speed, so period same.",
   "For a negligible-mass satellite in a circular orbit just above a spherical planet, T≈√[3π/(Gρ)], where ρ is planet’s mean density. Ignore atmosphere and rotation effects.",
   "<circle cx=\"61\" cy=\"73\" r=\"26\" class=\"fill-soft\"/><path d=\"M35 73Q61 83.92 87 73M61 47Q79.2 73 61 99\"/><circle cx=\"61\" cy=\"73\" r=\"30\"/><circle cx=\"213\" cy=\"73\" r=\"50\" class=\"fill-soft\"/><path d=\"M163 73Q213 94 263 73M213 23Q248 73 213 123\"/><circle cx=\"213\" cy=\"73\" r=\"54\"/><circle cx=\"91\" cy=\"73\" r=\"4\" class=\"head\"/><circle cx=\"267\" cy=\"73\" r=\"4\" class=\"head\"/><text x=\"59\" y=\"122\" text-anchor=\"middle\" style=\"font-size:11.5px\">same ρ</text><text x=\"211\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">same T</text>"
  ],
  [
   "Altitude adds to centre distance",
   "mn_t_39",
   "Hilltop r = R+h; height itself denominator nahi.",
   "At altitude h above surface of a spherical Earth, g_h=g₀[R/(R+h)]²; for h≪R, g_h≈g₀(1−2h/R).",
   "<circle cx=\"75\" cy=\"77\" r=\"46\" class=\"fill-soft\"/><path d=\"M29 77Q75 96.32 121 77M75 31Q107.19999999999999 77 75 123\"/><path d=\"M75 77L238 77\" class=\"dash\"/><circle cx=\"122\" cy=\"77\" r=\"3\" class=\"head\"/><circle cx=\"191\" cy=\"77\" r=\"4\" class=\"head\"/><text x=\"100\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">R</text><text x=\"155\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">h</text><text x=\"131\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11.5px\">measure from centre</text>"
  ],
  [
   "Depth removes the outer shell layers",
   "mn_t_40",
   "Deep tunnel mein only enclosed mass ka net pull counts.",
   "In a uniform spherical Earth, g at depth d is g₀(1−d/R). This linear depth law assumes uniform density.",
   "<circle cx=\"114\" cy=\"75\" r=\"53\" class=\"fill-soft\"/><path d=\"M61 75Q114 97.25999999999999 167 75M114 22Q151.1 75 114 128\"/><circle cx=\"114\" cy=\"75\" r=\"32\" class=\"dash\"/><circle cx=\"145\" cy=\"75\" r=\"4\" class=\"head\"/><path d=\"M145 75L167 75\" class=\"dash\"/><text x=\"156\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">d</text><text x=\"225\" y=\"71\" text-anchor=\"middle\" style=\"font-size:11.5px\">outer shells</text><text x=\"225\" y=\"87\" text-anchor=\"middle\" style=\"font-size:11.5px\">cancel</text>"
  ],
  [
   "Equator carousel lightens the scale",
   "mn_t_41",
   "Equator ka rotation shelf outward acceleration badhata hai.",
   "Ignoring Earth’s oblateness, effective g at equator is g−ω²R. Rotation gives no reduction at the poles.",
   "<circle cx=\"139\" cy=\"74\" r=\"50\" class=\"fill-soft\"/><path d=\"M89 74Q139 95 189 74M139 24Q174 74 139 124\"/><path d=\"M139 8L139 140\" class=\"dash\"/><path d=\"M189 74L275 74\" class=\"accent\"/><path d=\"M268.8 77.2L275 74L268.8 70.8\" class=\"accent\"/><path d=\"M184 74L142 74\" class=\"accent\"/><path d=\"M148.2 70.8L142 74L148.2 77.2\" class=\"accent\"/><text x=\"251\" y=\"60\" text-anchor=\"middle\" style=\"font-size:11.5px\">ω²R</text><text x=\"170\" y=\"96\" text-anchor=\"middle\" style=\"font-size:11.5px\">g</text><text x=\"139\" y=\"17\" text-anchor=\"middle\" style=\"font-size:11.5px\">pole</text>"
  ]
 ],
 "Elasticity and fluid mechanics": [
  [
   "Same force under a needle or a thumb",
   "mn_t_42",
   "Contact area small, stress big.",
   "Average normal stress is F_perpendicular/A; SI unit Pa. Equal forces can give different stresses if contact areas differ.",
   "<rect x=\"26\" y=\"102\" width=\"268\" height=\"25\" rx=\"3\" class=\"fill-soft\"/><path d=\"M80 25L74 102H86Z\"/><rect x=\"208\" y=\"42\" width=\"65\" height=\"60\" rx=\"3\" class=\"fill-soft\"/><path d=\"M80 8L80 33\" class=\"accent\"/><path d=\"M76.8 26.8L80 33L83.2 26.8\" class=\"accent\"/><path d=\"M241 10L241 38\" class=\"accent\"/><path d=\"M237.8 31.8L241 38L244.2 31.8\" class=\"accent\"/><text x=\"80\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">small A</text><text x=\"240\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">large A</text>"
  ],
  [
   "Strain is a fraction of the original ruler",
   "mn_t_43",
   "Stretch ka ratio original length se, unit cancels.",
   "Longitudinal strain ε=ΔL/L₀, dimensionless for small deformations.",
   "<rect x=\"38\" y=\"38\" width=\"177\" height=\"15\" rx=\"3\" class=\"fill-soft\"/><rect x=\"38\" y=\"97\" width=\"228\" height=\"15\" rx=\"3\" class=\"fill-soft\"/><path d=\"M215 57L215 125\" class=\"dash\"/><path d=\"M219 121L264 121\" class=\"accent\"/><path d=\"M257.8 124.2L264 121L257.8 117.8\" class=\"accent\"/><text x=\"127\" y=\"31\" text-anchor=\"middle\" style=\"font-size:11.5px\">L₀</text><text x=\"242\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">ΔL</text>"
  ],
  [
   "Young modulus is the slope of a straight ramp",
   "mn_t_44",
   "Steeper stress–strain ramp means stiffer material.",
   "Young’s modulus Y=normal stress/longitudinal strain in the linear elastic region.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">stress</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">strain</text><path d=\"M34 124L137 18\" class=\"accent\"/><path d=\"M34 124L284 39\"/><text x=\"155\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">stiff</text><text x=\"264\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">less stiff</text>"
  ],
  [
   "Fine wire stretches more under the same weight",
   "mn_t_45",
   "Long thin wire needs less pull to extend a given amount.",
   "Uniform wire under axial force F extends ΔL=FL/(AY), in the linear elastic regime.",
   "<path d=\"M27 18H293\"/><path d=\"M79 18L79 106\" class=\"accent\"/><rect x=\"63\" y=\"103\" width=\"32\" height=\"25\" rx=\"3\" class=\"fill-soft\"/><rect x=\"213\" y=\"18\" width=\"14\" height=\"62\" rx=\"3\" class=\"fill-soft\"/><rect x=\"202\" y=\"80\" width=\"36\" height=\"26\" rx=\"3\" class=\"fill-soft\"/><text x=\"79\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">long / thin</text><text x=\"220\" y=\"127\" text-anchor=\"middle\" style=\"font-size:11.5px\">short / thick</text>"
  ],
  [
   "Bulk modulus squeezes a sealed ball from all sides",
   "mn_t_46",
   "Pressure all directions, volume shrinks.",
   "Bulk modulus B=−ΔP/(ΔV/V) for small hydrostatic compression. Minus sign makes B positive.",
   "<circle cx=\"160\" cy=\"75\" r=\"42\" class=\"fill-soft\"/><circle cx=\"160\" cy=\"75\" r=\"28\" class=\"dash\"/><path d=\"M160 10L160 32\" class=\"accent\"/><path d=\"M156.8 25.8L160 32L163.2 25.8\" class=\"accent\"/><path d=\"M160 139L160 116\" class=\"accent\"/><path d=\"M163.2 122.2L160 116L156.8 122.2\" class=\"accent\"/><path d=\"M69 75L116 75\" class=\"accent\"/><path d=\"M109.8 78.2L116 75L109.8 71.8\" class=\"accent\"/><path d=\"M250 75L204 75\" class=\"accent\"/><path d=\"M210.2 71.8L204 75L210.2 78.2\" class=\"accent\"/><text x=\"160\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">ΔV &lt; 0</text>"
  ],
  [
   "Shear makes a deck of cards slant",
   "mn_t_47",
   "Top slide, bottom fixed, shape changes.",
   "Shear modulus G=τ/γ, where γ≈Δx/h for a small shear angle.",
   "<rect x=\"70\" y=\"40\" width=\"107\" height=\"77\" rx=\"3\" class=\"fill-soft\"/><path d=\"M70 117L110 40H217L177 117Z\" class=\"accent\"/><path d=\"M165 27L217 27\" class=\"accent\"/><path d=\"M210.8 30.2L217 27L210.8 23.8\" class=\"accent\"/><text x=\"230\" y=\"27\" text-anchor=\"middle\" style=\"font-size:11.5px\">F</text><text x=\"84\" y=\"136\" text-anchor=\"middle\" style=\"font-size:11.5px\">fixed base</text>"
  ],
  [
   "Stress–strain triangle stores energy per volume",
   "mn_t_48",
   "Stress–strain area ko material ke each cubic metre ka energy receipt samjho.",
   "Elastic strain-energy density is the area under the stress–strain curve for reversible uniaxial loading. For a linear elastic material it equals ½σε.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">stress</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">strain</text><path d=\"M34 124L253 28V124Z\" class=\"fill-warn\"/><path d=\"M34 124L253 28\" class=\"accent\"/><text x=\"186\" y=\"103\" text-anchor=\"middle\" style=\"font-size:11.5px\">energy per volume</text>"
  ],
  [
   "Pressure depth elevator",
   "mn_t_49",
   "Niche jao, extra liquid column upar; pressure climbs with depth.",
   "In a static fluid of constant density, p=p_surface+ρgh at vertical depth h, independent of container shape.",
   "<path d=\"M48 21v108h224v-108\"/><path d=\"M50 35L270 35\"/><path d=\"M92 60L126 60\" class=\"accent\"/><path d=\"M119.8 63.2L126 60L119.8 56.8\" class=\"accent\"/><path d=\"M92 84L157 84\" class=\"accent\"/><path d=\"M150.8 87.2L157 84L150.8 80.8\" class=\"accent\"/><path d=\"M92 108L200 108\" class=\"accent\"/><path d=\"M193.8 111.2L200 108L193.8 104.8\" class=\"accent\"/><text x=\"229\" y=\"108\" text-anchor=\"middle\" style=\"font-size:11.5px\">deeper</text>"
  ],
  [
   "Level floor in connected vessels",
   "mn_t_50",
   "Same liquid + same pressure on top = same free surface level.",
   "A connected static uniform liquid open to the same ambient pressure has the same free-surface elevation in all arms.",
   "<path d=\"M35 16V132H286V17M63 16V103H242V17\"/><path d=\"M34 62L286 62\" class=\"dash\"/><path d=\"M35 62L63 62\" class=\"accent\"/><path d=\"M242 62L286 62\" class=\"accent\"/><text x=\"160\" y=\"52\" text-anchor=\"middle\" style=\"font-size:11.5px\">same level</text>"
  ],
  [
   "Pascal lift swaps distance for force",
   "mn_t_51",
   "Small piston long move, big piston gives big force.",
   "A pressure change is transmitted through a confined static fluid. F₁/A₁=F₂/A₂ for equal-height ideal pistons; volume displacement A₁x₁=A₂x₂.",
   "<path d=\"M42 31V131H286V31M88 31V103H178V31\"/><path d=\"M42 65L88 65\"/><path d=\"M178 64L286 64\"/><path d=\"M65 22L65 62\" class=\"accent\"/><path d=\"M61.8 55.8L65 62L68.2 55.8\" class=\"accent\"/><path d=\"M233 63L233 28\" class=\"accent\"/><path d=\"M236.2 34.2L233 28L229.8 34.2\" class=\"accent\"/><text x=\"65\" y=\"90\" text-anchor=\"middle\" style=\"font-size:11.5px\">small A</text><text x=\"233\" y=\"88\" text-anchor=\"middle\" style=\"font-size:11.5px\">large A</text>"
  ],
  [
   "Buoyancy replaces a volume of liquid",
   "mn_t_52",
   "Object jitna fluid displace kare, displaced fluid ka weight floats it up.",
   "Archimedes principle: upward buoyant force equals displaced-fluid weight, F_b=ρ_fluid g V_displaced in a uniform liquid.",
   "<path d=\"M39 25v106h241v-106\"/><path d=\"M40 55L279 55\"/><rect x=\"120\" y=\"65\" width=\"77\" height=\"49\" rx=\"3\" class=\"fill-warn\"/><path d=\"M159 92L159 23\" class=\"accent\"/><path d=\"M162.2 29.2L159 23L155.8 29.2\" class=\"accent\"/><text x=\"231\" y=\"89\" text-anchor=\"middle\" style=\"font-size:11.5px\">V displaced</text>"
  ],
  [
   "Floating ice has a hidden density fraction",
   "mn_t_53",
   "Iceberg ka submerged fraction density ratio reveals.",
   "For a body floating at rest in a uniform fluid, V_sub/V_total=ρ_body/ρ_fluid (without extra forces).",
   "<path d=\"M25 62L296 62\"/><path d=\"M91 62L115 24L157 31L185 62L216 108L146 135L82 108Z\" class=\"fill-soft\"/><path d=\"M91 62L185 62\" class=\"accent\"/><text x=\"237\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">above</text><text x=\"251\" y=\"98\" text-anchor=\"middle\" style=\"font-size:11.5px\">submerged</text>"
  ],
  [
   "Narrow hose lane speeds up",
   "mn_t_54",
   "Same volume per second, narrow lane mein speed larger.",
   "For steady incompressible flow, Av is constant along a streamtube, where v is cross-sectional average speed.",
   "<path d=\"M16 38H105L172 62H305M16 112H105L172 88H305\"/><path d=\"M38 75L91 75\" class=\"accent\"/><path d=\"M84.8 78.2L91 75L84.8 71.8\" class=\"accent\"/><path d=\"M178 75L294 75\" class=\"accent\"/><path d=\"M287.8 78.2L294 75L287.8 71.8\" class=\"accent\"/><text x=\"59\" y=\"131\" text-anchor=\"middle\" style=\"font-size:11.5px\">large A</text><text x=\"230\" y=\"110\" text-anchor=\"middle\" style=\"font-size:11.5px\">high v</text>"
  ],
  [
   "Bernoulli energy trades three wallets",
   "mn_t_55",
   "Pressure, speed and height same streamline budget share.",
   "For steady incompressible nonviscous flow along a streamline, p+½ρv²+ρgy=constant.",
   "<path d=\"M22 96Q111 96 178 38H289M22 122Q111 122 188 62H289\"/><path d=\"M47 110L104 108\" class=\"accent\"/><path d=\"M97.9 111.4L104 108L97.7 105.0\" class=\"accent\"/><path d=\"M196 51L275 51\" class=\"accent\"/><path d=\"M268.8 54.2L275 51L268.8 47.8\" class=\"accent\"/><path d=\"M33 127L287 127\" class=\"dash\"/><path d=\"M254 120L254 63\" class=\"accent\"/><path d=\"M257.2 69.2L254 63L250.8 69.2\" class=\"accent\"/><text x=\"243\" y=\"27\" text-anchor=\"middle\" style=\"font-size:11.5px\">elevated</text>"
  ],
  [
   "Hole jet draws a gravity payout",
   "mn_t_56",
   "Depth h wali pressure energy jet ki speed ban jati hai.",
   "Torricelli: v≈√(2gh) for a small hole a depth h below free surface of a large open tank, neglecting losses.",
   "<path d=\"M40 13v119h123v-119\"/><path d=\"M40 31L163 31\"/><path d=\"M107 31L107 92\" class=\"dash\"/><text x=\"95\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">h</text><circle cx=\"163\" cy=\"92\" r=\"3\" class=\"head\"/><path d=\"M163 92Q233 89 295 132\" class=\"accent\"/><path d=\"M168 91L217 91\" class=\"accent\"/><path d=\"M210.8 94.2L217 91L210.8 87.8\" class=\"accent\"/>"
  ],
  [
   "Milk skin pulls like a taut film",
   "mn_t_57",
   "Surface tension edge ko tangential pull deta hai.",
   "Surface tension S=F/L for a single interface; for a soap film with two surfaces and a movable edge of length L, F=2SL.",
   "<path d=\"M58 28H255V107H58Z\"/><path d=\"M60 29H251V104H60Z\" class=\"fill-soft\"/><path d=\"M254 24L254 114\" class=\"accent\"/><path d=\"M250 67L189 67\" class=\"accent\"/><path d=\"M195.2 63.8L189 67L195.2 70.2\" class=\"accent\"/><text x=\"277\" y=\"71\" text-anchor=\"middle\" style=\"font-size:11.5px\">edge</text><text x=\"154\" y=\"132\" text-anchor=\"middle\" style=\"font-size:11.5px\">two surfaces</text>"
  ],
  [
   "Bubble has two walls, droplet one",
   "mn_t_58",
   "Soap bubble double interface, pressure jump double the droplet formula.",
   "Spherical liquid drop: Δp=2S/R. Thin soap bubble with equal tension on both interfaces: Δp≈4S/R.",
   "<circle cx=\"73\" cy=\"71\" r=\"43\" class=\"fill-soft\"/><circle cx=\"248\" cy=\"71\" r=\"43\"/><circle cx=\"248\" cy=\"71\" r=\"36\" class=\"dash\"/><text x=\"74\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11.5px\">one interface</text><text x=\"248\" y=\"135\" text-anchor=\"middle\" style=\"font-size:11.5px\">two interfaces</text>"
  ],
  [
   "Capillary wetting climbs a narrow ladder",
   "mn_t_59",
   "Thin tube wears taller liquid boots.",
   "For circular capillary, h=2S cosθ/(ρgr) when gas density is negligible. Nonwetting cosθ<0 gives depression.",
   "<path d=\"M29 73v60h263v-60\"/><path d=\"M30 103L291 103\"/><path d=\"M77 14V125M103 14V125M203 14V125M253 14V125\"/><path d=\"M77 34Q90 47 103 34M203 63Q228 74 253 63\" class=\"accent\"/><text x=\"90\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">narrow</text><text x=\"228\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">wide</text>"
  ],
  [
   "Viscosity is a stack of sliding cards",
   "mn_t_60",
   "Adjacent layers different speeds, interlayer drag resists their relative slip.",
   "Newtonian shear stress magnitude is η|dv/dy|. Dynamic viscosity η has SI unit Pa·s.",
   "<path d=\"M46 31L272 31\" class=\"accent\"/><path d=\"M265.8 34.2L272 31L265.8 27.8\" class=\"accent\"/><path d=\"M46 64L222 64\" class=\"accent\"/><path d=\"M215.8 67.2L222 64L215.8 60.8\" class=\"accent\"/><path d=\"M46 97L169 97\" class=\"accent\"/><path d=\"M162.8 100.2L169 97L162.8 93.8\" class=\"accent\"/><path d=\"M46 130L109 130\" class=\"accent\"/><path d=\"M102.8 133.2L109 130L102.8 126.8\" class=\"accent\"/><path d=\"M37 19L37 137\" class=\"dash\"/><text x=\"268\" y=\"126\" text-anchor=\"middle\" style=\"font-size:11.5px\">slow layer</text>"
  ],
  [
   "Terminal-speed parachute for a tiny bead",
   "mn_t_61",
   "Weight down, buoyancy and viscous drag up; balance means constant speed.",
   "For a small sphere in creeping flow, drag=6πηrv. At terminal speed, v_t=2r²(ρ_s−ρ_f)g/(9η) for falling when ρ_s>ρ_f.",
   "<circle cx=\"158\" cy=\"72\" r=\"24\" class=\"fill-soft\"/><path d=\"M158 94L158 134\" class=\"accent\"/><path d=\"M154.8 127.8L158 134L161.2 127.8\" class=\"accent\"/><path d=\"M150 48L150 14\" class=\"accent\"/><path d=\"M153.2 20.2L150 14L146.8 20.2\" class=\"accent\"/><path d=\"M165 48L165 22\" class=\"accent\"/><path d=\"M168.2 28.2L165 22L161.8 28.2\" class=\"accent\"/><text x=\"217\" y=\"125\" text-anchor=\"middle\" style=\"font-size:11.5px\">weight</text><text x=\"216\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">drag + buoyancy</text>"
  ],
  [
   "Reynolds is the orderly-to-swirly traffic meter",
   "mn_t_62",
   "Inertia grows relative to viscosity and the flow can turn turbulent.",
   "Reynolds number Re=ρvL/η compares inertial with viscous effects; transition thresholds depend on geometry and conditions.",
   "<path d=\"M18 35L142 35\" class=\"accent\"/><path d=\"M135.8 38.2L142 35L135.8 31.8\" class=\"accent\"/><path d=\"M18 61L142 61\" class=\"accent\"/><path d=\"M135.8 64.2L142 61L135.8 57.8\" class=\"accent\"/><path d=\"M18 87L142 87\" class=\"accent\"/><path d=\"M135.8 90.2L142 87L135.8 83.8\" class=\"accent\"/><path d=\"M18 113L142 113\" class=\"accent\"/><path d=\"M135.8 116.2L142 113L135.8 109.8\" class=\"accent\"/><path d=\"M160 8L160 142\" class=\"dash\"/><path d=\"M178 35Q271 6 293 66T225 122Q182 98 214 64T283 87M174 110Q161 68 224 42Q268 32 270 62\" class=\"accent\"/><text x=\"82\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">ordered</text><text x=\"242\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">swirls</text>"
  ]
 ],
 "Thermal expansion and heat": [
  [
   "Train tracks leave a summer gap",
   "mn_t_63",
   "Rail warm ho kar long hoti hai; gap uski breathing space.",
   "For moderate temperature changes, linear expansion ΔL=αL₀ΔT for an unconstrained uniform rod.",
   "<rect x=\"19\" y=\"64\" width=\"126\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><rect x=\"174\" y=\"64\" width=\"126\" height=\"22\" rx=\"3\" class=\"fill-soft\"/><path d=\"M120 54L158 54\" class=\"accent\"/><path d=\"M151.8 57.2L158 54L151.8 50.8\" class=\"accent\"/><path d=\"M199 54L161 54\" class=\"accent\"/><path d=\"M167.2 50.8L161 54L167.2 57.2\" class=\"accent\"/><text x=\"160\" y=\"114\" text-anchor=\"middle\" style=\"font-size:11.5px\">expansion gap</text>"
  ],
  [
   "Heated washer hole also grows",
   "mn_t_64",
   "Washer ke hole ko imaginary same-metal plug samjho; plug expand karta.",
   "Uniform heating of a free isotropic plate enlarges a hole by the same linear fractional amount as the surrounding solid.",
   "<circle cx=\"76\" cy=\"75\" r=\"41\" class=\"fill-soft\"/><circle cx=\"76\" cy=\"75\" r=\"15\"/><path d=\"M127 75L185 75\" class=\"accent\"/><path d=\"M178.8 78.2L185 75L178.8 71.8\" class=\"accent\"/><circle cx=\"240\" cy=\"75\" r=\"56\" class=\"fill-warn\"/><circle cx=\"240\" cy=\"75\" r=\"21\"/><text x=\"161\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">hole grows</text>"
  ],
  [
   "Area expansion stretches two edges",
   "mn_t_65",
   "Square ka width aur height both change; first-order contributions add.",
   "For isotropic solids, ΔA/A≈2αΔT to first order in αΔT.",
   "<rect x=\"59\" y=\"25\" width=\"110\" height=\"100\" rx=\"3\" class=\"fill-soft\"/><rect x=\"59\" y=\"40\" width=\"95\" height=\"85\" rx=\"3\" class=\"fill-soft\"/><path d=\"M153 132L169 132\" class=\"accent\"/><path d=\"M162.8 135.2L169 132L162.8 128.8\" class=\"accent\"/><path d=\"M181 41L181 25\" class=\"accent\"/><path d=\"M184.2 31.2L181 25L177.8 31.2\" class=\"accent\"/><text x=\"247\" y=\"72\" text-anchor=\"middle\" style=\"font-size:11.5px\">two edges</text><text x=\"240\" y=\"92\" text-anchor=\"middle\" style=\"font-size:11.5px\">2αΔT</text>"
  ],
  [
   "Volume expansion stretches three cube edges",
   "mn_t_66",
   "Cube ke three perpendicular directions separately expand.",
   "For an isotropic solid, ΔV/V≈3αΔT, neglecting second and higher powers of αΔT.",
   "<path d=\"M67 58H168V135H67Z M67 58L105 26H207V105L168 135M168 58L207 26\"/><path d=\"M80 66L149 66\" class=\"accent\"/><path d=\"M142.8 69.2L149 66L142.8 62.8\" class=\"accent\"/><path d=\"M171 113L200 90\" class=\"accent\"/><path d=\"M197.1 96.4L200 90L193.1 91.3\" class=\"accent\"/><path d=\"M215 31L215 98\" class=\"accent\"/><path d=\"M211.8 91.8L215 98L218.2 91.8\" class=\"accent\"/><text x=\"259\" y=\"75\" text-anchor=\"middle\" style=\"font-size:11.5px\">3 axes</text>"
  ],
  [
   "Bimetal curls toward the shorter side",
   "mn_t_67",
   "On heating, high-α strip longer outer arc banati hai.",
   "A bonded bimetallic strip bends on heating toward the lower-expansion layer, which lies on the inner radius.",
   "<path d=\"M39 101Q153 6 281 95L281 111Q153 27 39 118Z\" class=\"fill-soft\"/><path d=\"M39 101Q153 6 281 95\" class=\"accent\"/><text x=\"153\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">large α outside</text><text x=\"153\" y=\"86\" text-anchor=\"middle\" style=\"font-size:11.5px\">small α inside</text>"
  ],
  [
   "Clamped rod builds thermal stress",
   "mn_t_68",
   "Expansion locked, rod walls ko push karta.",
   "For a uniform rod completely prevented from changing length, thermal-stress magnitude is Yα|ΔT| in the linear elastic regime; heating gives compression.",
   "<rect x=\"22\" y=\"25\" width=\"27\" height=\"100\" rx=\"3\" class=\"fill-soft\"/><rect x=\"271\" y=\"25\" width=\"27\" height=\"100\" rx=\"3\" class=\"fill-soft\"/><rect x=\"49\" y=\"61\" width=\"222\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><path d=\"M78 50L54 50\" class=\"accent\"/><path d=\"M60.2 46.8L54 50L60.2 53.2\" class=\"accent\"/><path d=\"M242 50L266 50\" class=\"accent\"/><path d=\"M259.8 53.2L266 50L259.8 46.8\" class=\"accent\"/><text x=\"160\" y=\"113\" text-anchor=\"middle\" style=\"font-size:11.5px\">no length change</text>"
  ],
  [
   "Liquid rise is a race against the flask",
   "mn_t_69",
   "Liquid expands, flask room also grows; visible spill is their difference.",
   "For a liquid-filled container initially at the brim, first-order apparent expansion β_app≈β_liquid−β_vessel.",
   "<path d=\"M49 26V129H130V26M184 18V135H277V18\"/><path d=\"M50 33L129 33\"/><path d=\"M185 28L276 28\"/><path d=\"M145 76L172 76\" class=\"accent\"/><path d=\"M165.8 79.2L172 76L165.8 72.8\" class=\"accent\"/><text x=\"231\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">liquid − vessel</text>"
  ],
  [
   "Four-degree water sinks below colder water",
   "mn_t_70",
   "Lake top can freeze while denser 4°C water settles lower.",
   "Liquid water has maximum density near 4°C at ordinary pressure, giving anomalous expansion on cooling below that temperature.",
   "<path d=\"M23 33H297L270 128H49Z\"/><path d=\"M24 33H296V49H24Z\" class=\"fill-soft\"/><text x=\"160\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">ice near 0°C</text><path d=\"M160 59L160 103\" class=\"accent\"/><path d=\"M156.8 96.8L160 103L163.2 96.8\" class=\"accent\"/><text x=\"160\" y=\"120\" text-anchor=\"middle\" style=\"font-size:11.5px\">denser water near 4°C</text>"
  ],
  [
   "Temperature scales share two landmarks",
   "mn_t_71",
   "Ice and boiling marks fixed points anchor the ruler conversion.",
   "Kelvin and Celsius use equal step sizes: T_K=T_°C+273.15. Fahrenheit F=9T_°C/5+32.",
   "<path d=\"M51 30H269M51 116H269M83 22V125M160 22V125M237 22V125\"/><text x=\"83\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">°C</text><text x=\"160\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">K</text><text x=\"237\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">°F</text><text x=\"83\" y=\"44\" text-anchor=\"middle\" style=\"font-size:11.5px\">100</text><text x=\"160\" y=\"44\" text-anchor=\"middle\" style=\"font-size:11.5px\">373.15</text><text x=\"237\" y=\"44\" text-anchor=\"middle\" style=\"font-size:11.5px\">212</text><text x=\"83\" y=\"108\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"160\" y=\"108\" text-anchor=\"middle\" style=\"font-size:11.5px\">273.15</text><text x=\"237\" y=\"108\" text-anchor=\"middle\" style=\"font-size:11.5px\">32</text>"
  ],
  [
   "Specific heat is the thermal mass tax",
   "mn_t_72",
   "Same heat: water warms less than a same-mass metal with smaller c.",
   "Without phase change and for approximately constant specific heat, Q=mcΔT. Larger mc gives smaller temperature rise for equal Q.",
   "<circle cx=\"77\" cy=\"119\" r=\"8\" class=\"fill-soft\"/><path d=\"M73 113V30q4 -7 8 0V113\"/><path d=\"M77 113L77 89.63\" class=\"accent\"/><circle cx=\"240\" cy=\"119\" r=\"8\" class=\"fill-warn\"/><path d=\"M236 113V30q4 -7 8 0V113\"/><path d=\"M240 113L240 43.35\" class=\"accent\"/><text x=\"77\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">larger mc</text><text x=\"240\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">smaller mc</text><text x=\"159\" y=\"73\" text-anchor=\"middle\" style=\"font-size:11.5px\">equal Q</text>"
  ],
  [
   "Water equivalent is a pretend extra water cup",
   "mn_t_73",
   "Calorimeter bhi heat leta hai, imaginary water mass jodo.",
   "An object of heat capacity C has water equivalent W=C/c_water. A calorimeter then gains heat W c_water ΔT.",
   "<path d=\"M38 47v77h92v-77\"/><path d=\"M190 47v77h92v-77\"/><path d=\"M39 81L129 81\"/><path d=\"M191 81L281 81\"/><path d=\"M140 74L179 74\" class=\"accent\"/><path d=\"M172.8 77.2L179 74L172.8 70.8\" class=\"accent\"/><text x=\"84\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">calorimeter C</text><text x=\"237\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">water mass W</text>"
  ],
  [
   "Hot-to-cold balance sheet",
   "mn_t_74",
   "Insulated cup mein one loses heat, others gain it.",
   "If there is no energy loss to the surroundings and no other work, ΣQ_i=0. Include calorimeter and any phase changes.",
   "<path d=\"M70 27v106h183v-106\"/><circle cx=\"104\" cy=\"96\" r=\"8\" class=\"fill-warn\"/><path d=\"M100 90V25q4 -7 8 0V90\"/><path d=\"M104 90L104 35.65\" class=\"accent\"/><circle cx=\"219\" cy=\"101\" r=\"8\" class=\"fill-soft\"/><path d=\"M215 95V30q4 -7 8 0V95\"/><path d=\"M219 95L219 77.57\" class=\"accent\"/><path d=\"M125 84L199 84\" class=\"accent\"/><path d=\"M192.8 87.2L199 84L192.8 80.8\" class=\"accent\"/><text x=\"161\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">heat exchange</text>"
  ],
  [
   "Phase-change flat terrace",
   "mn_t_75",
   "Heat plateau par bonds change, thermometer rests.",
   "During a pure substance’s equilibrium phase change at fixed pressure, Q=mL and temperature stays constant until the transition ends.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">T</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">Q</text><path d=\"M37 121L77 90H142L188 55H246L288 22\" class=\"accent\"/><text x=\"108\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">melting</text><text x=\"217\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">boiling</text>"
  ],
  [
   "Steam releases two heat packets if cooled",
   "mn_t_76",
   "Steam pehle condenses, phir water cools.",
   "Steam at its boiling point that condenses and cools releases mL_v+m c_water(T_b−T_f), assuming all steam condenses.",
   "<path d=\"M40 37Q58 17 76 37T112 37\"/><path d=\"M112 49L149 71\" class=\"accent\"/><path d=\"M142.0 70.6L149 71L145.3 65.0\" class=\"accent\"/><circle cx=\"163\" cy=\"75\" r=\"12\" class=\"fill-warn\"/><path d=\"M176 81L219 106\" class=\"accent\"/><path d=\"M212.0 105.7L219 106L215.3 100.1\" class=\"accent\"/><circle cx=\"250\" cy=\"118\" r=\"8\" class=\"fill-soft\"/><path d=\"M246 112V39q4 -7 8 0V112\"/><path d=\"M250 112L250 91.93\" class=\"accent\"/><text x=\"137\" y=\"42\" text-anchor=\"middle\" style=\"font-size:11.5px\">mL_v</text><text x=\"212\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">mcΔT</text>"
  ],
  [
   "Conduction is a thermal traffic lane",
   "mn_t_77",
   "Long wall slows heat flow; broad wall makes more lanes.",
   "For steady 1D conduction through a uniform slab, heat rate Q̇=kAΔT/L.",
   "<rect x=\"109\" y=\"21\" width=\"102\" height=\"108\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"53\" cy=\"109\" r=\"8\" class=\"fill-warn\"/><path d=\"M49 103V30q4 -7 8 0V103\"/><path d=\"M53 103L53 41.85\" class=\"accent\"/><circle cx=\"268\" cy=\"109\" r=\"8\" class=\"fill-soft\"/><path d=\"M264 103V30q4 -7 8 0V103\"/><path d=\"M268 103L268 82.93\" class=\"accent\"/><path d=\"M114 47L204 47\" class=\"accent\"/><path d=\"M197.8 50.2L204 47L197.8 43.8\" class=\"accent\"/><path d=\"M114 75L204 75\" class=\"accent\"/><path d=\"M197.8 78.2L204 75L197.8 71.8\" class=\"accent\"/><path d=\"M114 103L204 103\" class=\"accent\"/><path d=\"M197.8 106.2L204 103L197.8 99.8\" class=\"accent\"/><text x=\"160\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">slab L</text>"
  ],
  [
   "Layered wall is thermal resistors in series",
   "mn_t_78",
   "Every layer same heat rate, temperature drops split by thickness and k.",
   "For steady conduction in series, R_th=L/(kA) and total thermal resistance is ΣR_i; Q̇=ΔT_total/ΣR_i.",
   "<rect x=\"37\" y=\"23\" width=\"65\" height=\"107\" rx=\"3\" class=\"fill-warn\"/><rect x=\"102\" y=\"23\" width=\"109\" height=\"107\" rx=\"3\" class=\"fill-soft\"/><rect x=\"211\" y=\"23\" width=\"72\" height=\"107\" rx=\"3\" class=\"fill-soft\"/><path d=\"M36 34L102 54L211 91L284 111\" class=\"accent\"/><text x=\"66\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">R₁</text><text x=\"153\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">R₂</text><text x=\"248\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">R₃</text>"
  ],
  [
   "Convection makes a soup loop",
   "mn_t_79",
   "Heated soup rises, denser cool soup falls.",
   "In ordinary natural convection, temperature-related density differences drive bulk fluid circulation in gravity.",
   "<path d=\"M52 21v101h213v-101\"/><path d=\"M89 102L89 40\" class=\"accent\"/><path d=\"M92.2 46.2L89 40L85.8 46.2\" class=\"accent\"/><path d=\"M103 31L223 31\" class=\"accent\"/><path d=\"M216.8 34.2L223 31L216.8 27.8\" class=\"accent\"/><path d=\"M229 43L229 102\" class=\"accent\"/><path d=\"M225.8 95.8L229 102L232.2 95.8\" class=\"accent\"/><path d=\"M210 107L108 107\" class=\"accent\"/><path d=\"M114.2 103.8L108 107L114.2 110.2\" class=\"accent\"/><path d=\"M132 140q10 -19 20 0q10 -19 20 0q10 -19 20 0\" class=\"accent\"/><text x=\"159\" y=\"71\" text-anchor=\"middle\" style=\"font-size:11.5px\">convection</text>"
  ],
  [
   "Radiation crosses an empty bridge",
   "mn_t_80",
   "Sun ki heat ke liye air bridge nahi chahiye.",
   "Thermal radiation is electromagnetic and travels through vacuum. Every body above absolute zero emits radiation.",
   "<circle cx=\"52\" cy=\"75\" r=\"26\" class=\"fill-warn\"/><path d=\"M83.0 57.0 L84.9 54.5 L86.8 52.3 L88.6 50.5 L90.5 49.4 L92.4 49.0 L94.3 49.4 L96.1 50.5 L98.0 52.3 L99.9 54.5 L101.8 57.0 L103.6 59.5 L105.5 61.7 L107.4 63.5 L109.3 64.6 L111.1 65.0 L113.0 64.6 L114.9 63.5 L116.8 61.7 L118.6 59.5 L120.5 57.0 L122.4 54.5 L124.3 52.3 L126.1 50.5 L128.0 49.4 L129.9 49.0 L131.8 49.4 L133.6 50.5 L135.5 52.3 L137.4 54.5 L139.3 57.0 L141.1 59.5 L143.0 61.7 L144.9 63.5 L146.8 64.6 L148.6 65.0 L150.5 64.6 L152.4 63.5 L154.3 61.7 L156.1 59.5 L158.0 57.0 L159.9 54.5 L161.8 52.3 L163.6 50.5 L165.5 49.4 L167.4 49.0 L169.3 49.4 L171.1 50.5 L173.0 52.3 L174.9 54.5 L176.8 57.0 L178.6 59.5 L180.5 61.7 L182.4 63.5 L184.3 64.6 L186.1 65.0 L188.0 64.6 L189.9 63.5 L191.8 61.7 L193.6 59.5 L195.5 57.0 L197.4 54.5 L199.3 52.3 L201.1 50.5 L203.0 49.4 L204.9 49.0 L206.8 49.4 L208.6 50.5 L210.5 52.3 L212.4 54.5 L214.3 57.0 L216.1 59.5 L218.0 61.7 L219.9 63.5 L221.8 64.6 L223.6 65.0 L225.5 64.6 L227.4 63.5 L229.3 61.7 L231.1 59.5 L233.0 57.0\" class=\"accent\"/><path d=\"M83.0 91.0 L84.9 88.5 L86.8 86.3 L88.6 84.5 L90.5 83.4 L92.4 83.0 L94.3 83.4 L96.1 84.5 L98.0 86.3 L99.9 88.5 L101.8 91.0 L103.6 93.5 L105.5 95.7 L107.4 97.5 L109.3 98.6 L111.1 99.0 L113.0 98.6 L114.9 97.5 L116.8 95.7 L118.6 93.5 L120.5 91.0 L122.4 88.5 L124.3 86.3 L126.1 84.5 L128.0 83.4 L129.9 83.0 L131.8 83.4 L133.6 84.5 L135.5 86.3 L137.4 88.5 L139.3 91.0 L141.1 93.5 L143.0 95.7 L144.9 97.5 L146.8 98.6 L148.6 99.0 L150.5 98.6 L152.4 97.5 L154.3 95.7 L156.1 93.5 L158.0 91.0 L159.9 88.5 L161.8 86.3 L163.6 84.5 L165.5 83.4 L167.4 83.0 L169.3 83.4 L171.1 84.5 L173.0 86.3 L174.9 88.5 L176.8 91.0 L178.6 93.5 L180.5 95.7 L182.4 97.5 L184.3 98.6 L186.1 99.0 L188.0 98.6 L189.9 97.5 L191.8 95.7 L193.6 93.5 L195.5 91.0 L197.4 88.5 L199.3 86.3 L201.1 84.5 L203.0 83.4 L204.9 83.0 L206.8 83.4 L208.6 84.5 L210.5 86.3 L212.4 88.5 L214.3 91.0 L216.1 93.5 L218.0 95.7 L219.9 97.5 L221.8 98.6 L223.6 99.0 L225.5 98.6 L227.4 97.5 L229.3 95.7 L231.1 93.5 L233.0 91.0\" class=\"accent\"/><circle cx=\"262\" cy=\"75\" r=\"27\" class=\"fill-soft\"/><path d=\"M235 75Q262 86.34 289 75M262 48Q280.9 75 262 102\"/><text x=\"158\" y=\"129\" text-anchor=\"middle\" style=\"font-size:11.5px\">vacuum</text>"
  ],
  [
   "Radiation needs fourth powers in Kelvin",
   "mn_t_81",
   "Same size and emissivity, twice absolute temperature makes radiated power sixteenfold.",
   "Stefan–Boltzmann law P=εσAT⁴. Net exchange with large isothermal surroundings is εσA(T⁴−T_s⁴) under idealized gray-body assumptions.",
   "<circle cx=\"73\" cy=\"76\" r=\"25\" class=\"fill-soft\"/><circle cx=\"234\" cy=\"76\" r=\"25\" class=\"fill-warn\"/><path d=\"M262.0 76.0L281.0 76.0\" class=\"accent\"/><path d=\"M274.8 79.2L281.0 76.0L274.8 72.8\" class=\"accent\"/><path d=\"M253.8 95.8L267.2 109.2\" class=\"accent\"/><path d=\"M260.5 107.1L267.2 109.2L265.1 102.5\" class=\"accent\"/><path d=\"M234.0 104.0L234.0 123.0\" class=\"accent\"/><path d=\"M230.8 116.8L234.0 123.0L237.2 116.8\" class=\"accent\"/><path d=\"M214.2 95.8L200.8 109.2\" class=\"accent\"/><path d=\"M202.9 102.5L200.8 109.2L207.5 107.1\" class=\"accent\"/><path d=\"M206.0 76.0L187.0 76.0\" class=\"accent\"/><path d=\"M193.2 72.8L187.0 76.0L193.2 79.2\" class=\"accent\"/><path d=\"M214.2 56.2L200.8 42.8\" class=\"accent\"/><path d=\"M207.5 44.9L200.8 42.8L202.9 49.5\" class=\"accent\"/><path d=\"M234.0 48.0L234.0 29.0\" class=\"accent\"/><path d=\"M237.2 35.2L234.0 29.0L230.8 35.2\" class=\"accent\"/><path d=\"M253.8 56.2L267.2 42.8\" class=\"accent\"/><path d=\"M265.1 49.5L267.2 42.8L260.5 44.9\" class=\"accent\"/><text x=\"73\" y=\"126\" text-anchor=\"middle\" style=\"font-size:11.5px\">T</text><text x=\"235\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">2T → 16P</text>"
  ],
  [
   "Hotter glow peak slides left",
   "mn_t_82",
   "More temperature, shorter peak wavelength.",
   "Wien displacement: λ_maxT=b for the blackbody spectrum plotted per unit wavelength.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">I_λ</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">λ</text><path d=\"M35 124Q60 123 75 91Q104 1 131 46T300 119\" class=\"accent\"/><path d=\"M35 124Q92 122 121 102Q177 54 209 79T300 118\"/><text x=\"105\" y=\"22\" text-anchor=\"middle\" style=\"font-size:11.5px\">hotter</text><text x=\"192\" y=\"64\" text-anchor=\"middle\" style=\"font-size:11.5px\">cooler</text>"
  ],
  [
   "Cooling curve slows near room temperature",
   "mn_t_83",
   "Big temperature difference gives fast cooling; near room it crawls.",
   "For Newton cooling in its range of validity, dT/dt=−k(T−T_s) and excess temperature decays exponentially.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">T</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">t</text><path d=\"M34 104L300 104\" class=\"dash\"/><path d=\"M37 24Q81 82 139 92T299 104\" class=\"accent\"/><text x=\"209\" y=\"98\" text-anchor=\"middle\" style=\"font-size:11.5px\">room level</text>"
  ]
 ],
 "Thermodynamics": [
  [
   "Zeroth-law thermometer handshake",
   "mn_t_84",
   "A and B both match thermometer C, toh they match each other.",
   "If A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.",
   "<rect x=\"24\" y=\"49\" width=\"65\" height=\"45\" rx=\"3\" class=\"fill-soft\"/><text x=\"56.5\" y=\"75.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><rect x=\"128\" y=\"49\" width=\"65\" height=\"45\" rx=\"3\" class=\"fill-soft\"/><text x=\"160.5\" y=\"75.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">C</text><rect x=\"232\" y=\"49\" width=\"65\" height=\"45\" rx=\"3\" class=\"fill-soft\"/><text x=\"264.5\" y=\"75.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">B</text><path d=\"M96 72L123 72\" class=\"accent\"/><path d=\"M116.8 75.2L123 72L116.8 68.8\" class=\"accent\"/><path d=\"M225 72L199 72\" class=\"accent\"/><path d=\"M205.2 68.8L199 72L205.2 75.2\" class=\"accent\"/><path d=\"M56 119L266 119\" class=\"dash\"/><text x=\"159\" y=\"138\" text-anchor=\"middle\" style=\"font-size:11.5px\">same temperature</text>"
  ],
  [
   "Energy account receives heat, spends work",
   "mn_t_85",
   "Gas heat deposit leta hai, surroundings par work withdrawal karta hai.",
   "With Q positive into the system and W positive for work by the system, ΔU=Q−W.",
   "<rect x=\"101\" y=\"32\" width=\"118\" height=\"85\" rx=\"3\" class=\"fill-soft\"/><path d=\"M16 74L99 74\" class=\"accent\"/><path d=\"M92.8 77.2L99 74L92.8 70.8\" class=\"accent\"/><path d=\"M222 74L301 74\" class=\"accent\"/><path d=\"M294.8 77.2L301 74L294.8 70.8\" class=\"accent\"/><text x=\"53\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">Q in</text><text x=\"266\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">W out</text><text x=\"160\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">energy</text>"
  ],
  [
   "Pressure versus volume map makes work visible",
   "mn_t_86",
   "Piston expands to the right; shaded area counts work.",
   "For quasistatic volume change, work by the gas is W=∫P dV. For irreversible boundary work use external resisting pressure.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M74 116V43Q175 48 263 86V116Z\" class=\"fill-soft\"/><path d=\"M108 48L193 64\" class=\"accent\"/><path d=\"M186.3 66.0L193 64L187.5 59.7\" class=\"accent\"/><text x=\"180\" y=\"104\" text-anchor=\"middle\" style=\"font-size:11.5px\">work area</text>"
  ],
  [
   "Isochoric is a locked-volume piston",
   "mn_t_87",
   "Vertical PV line ka horizontal width zero.",
   "Isochoric: ΔV=0, volume work is zero, and Q=ΔU when no other work occurs.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M156 111L156 30\" class=\"accent\"/><path d=\"M159.2 36.2L156 30L152.8 36.2\" class=\"accent\"/><rect x=\"237\" y=\"67\" width=\"27\" height=\"25\" rx=\"3\" class=\"fill-soft\"/><path d=\"M241 67V57Q250 44 260 57V67\"/><text x=\"209\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">V fixed</text>"
  ],
  [
   "Isobaric rectangle under the plateau",
   "mn_t_88",
   "Pressure same, width is piston displacement in volume units.",
   "At constant pressure with quasistatic volume change, work by the gas is W=P(V_f−V_i). Expansion gives positive work, compression negative.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M79 124V48H267V124Z\" class=\"fill-warn\"/><path d=\"M80 48L268 48\" class=\"accent\"/><path d=\"M261.8 51.2L268 48L261.8 44.8\" class=\"accent\"/><text x=\"173\" y=\"88\" text-anchor=\"middle\" style=\"font-size:11.5px\">P × ΔV</text>"
  ],
  [
   "Isothermal ideal-gas heat pays all the work",
   "mn_t_89",
   "Thermometer locked, gas energy savings unchanged.",
   "For an ideal gas isothermal ΔU=0; reversible W=nRT ln(V_f/V_i) and Q=W.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M63 39Q100 69 156 90T294 110\" class=\"accent\"/><text x=\"204\" y=\"60\" text-anchor=\"middle\" style=\"font-size:11.5px\">PV = constant</text><circle cx=\"263\" cy=\"69\" r=\"8\" class=\"fill-soft\"/><path d=\"M259 63V21q4 -7 8 0V63\"/><path d=\"M263 63L263 53.160000000000004\" class=\"accent\"/>"
  ],
  [
   "Adiabatic thermos traps heat transfer",
   "mn_t_90",
   "Insulating jacket blocks Q, expansion spends internal energy.",
   "Adiabatic means Q=0. For a reversible ideal-gas adiabat with constant γ, PV^γ=constant. Expansion cools if work is done by the gas.",
   "<rect x=\"75\" y=\"27\" width=\"170\" height=\"104\" rx=\"3\" class=\"fill-soft\"/><rect x=\"87\" y=\"39\" width=\"146\" height=\"81\" rx=\"3\" class=\"fill-soft\"/><path d=\"M145 39V120\"/><path d=\"M146 76L198 76\" class=\"accent\"/><path d=\"M191.8 79.2L198 76L191.8 72.8\" class=\"accent\"/><text x=\"109\" y=\"84\" text-anchor=\"middle\" style=\"font-size:11.5px\">gas</text><text x=\"214\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">insulation</text>"
  ],
  [
   "Adiabatic slope is steeper at a crossing",
   "mn_t_91",
   "At same PV point, no heat reservoir to refill expansion work.",
   "For an ideal gas crossing the same P,V point, reversible adiabatic slope −γP/V is steeper in magnitude than isothermal −P/V.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M86.0 34.0 L88.5 36.6 L91.0 39.0 L93.5 41.3 L96.0 43.5 L98.5 45.6 L101.0 47.5 L103.5 49.4 L106.0 51.2 L108.5 52.9 L111.0 54.5 L113.5 56.1 L116.0 57.6 L118.5 59.0 L121.0 60.3 L123.5 61.6 L126.0 62.9 L128.5 64.1 L131.0 65.3 L133.5 66.4 L136.0 67.5 L138.5 68.5 L141.0 69.5 L143.5 70.5 L146.0 71.4 L148.5 72.3 L151.0 73.2 L153.5 74.0 L156.0 74.8 L158.5 75.6 L161.0 76.4 L163.5 77.1 L166.0 77.9 L168.5 78.6 L171.0 79.2 L173.5 79.9 L176.0 80.5 L178.5 81.2 L181.0 81.8 L183.5 82.4 L186.0 82.9 L188.5 83.5 L191.0 84.0 L193.5 84.6 L196.0 85.1 L198.5 85.6 L201.0 86.1 L203.5 86.6 L206.0 87.0 L208.5 87.5 L211.0 87.9 L213.5 88.4 L216.0 88.8 L218.5 89.2 L221.0 89.6 L223.5 90.0 L226.0 90.4 L228.5 90.8 L231.0 91.1 L233.5 91.5 L236.0 91.8 L238.5 92.2 L241.0 92.5 L243.5 92.9 L246.0 93.2 L248.5 93.5 L251.0 93.8 L253.5 94.1 L256.0 94.4 L258.5 94.7 L261.0 95.0 L263.5 95.3 L266.0 95.6 L268.5 95.9 L271.0 96.1 L273.5 96.4 L276.0 96.7 L278.5 96.9 L281.0 97.2 L283.5 97.4 L286.0 97.6 L288.5 97.9 L291.0 98.1 L293.5 98.3 L296.0 98.6\"/><path d=\"M105.0 36.2 L107.5 39.0 L110.0 41.8 L112.5 44.3 L115.0 46.8 L117.5 49.1 L120.0 51.3 L122.5 53.4 L125.0 55.4 L127.5 57.3 L130.0 59.1 L132.5 60.8 L135.0 62.5 L137.5 64.1 L140.0 65.6 L142.5 67.1 L145.0 68.5 L147.5 69.8 L150.0 71.1 L152.5 72.3 L155.0 73.5 L157.5 74.6 L160.0 75.7 L162.5 76.8 L165.0 77.8 L167.5 78.8 L170.0 79.7 L172.5 80.7 L175.0 81.5 L177.5 82.4 L180.0 83.2 L182.5 84.0 L185.0 84.8 L187.5 85.5 L190.0 86.3 L192.5 87.0 L195.0 87.7 L197.5 88.3 L200.0 89.0 L202.5 89.6 L205.0 90.2 L207.5 90.8 L210.0 91.3 L212.5 91.9 L215.0 92.4 L217.5 92.9 L220.0 93.5 L222.5 94.0 L225.0 94.4 L227.5 94.9 L230.0 95.4 L232.5 95.8 L235.0 96.2 L237.5 96.7 L240.0 97.1 L242.5 97.5 L245.0 97.9 L247.5 98.3 L250.0 98.6 L252.5 99.0 L255.0 99.3 L257.5 99.7 L260.0 100.0 L262.5 100.4 L265.0 100.7 L267.5 101.0 L270.0 101.3 L272.5 101.6 L275.0 101.9 L277.5 102.2 L280.0 102.5 L282.5 102.8 L285.0 103.0 L287.5 103.3 L290.0 103.6 L292.5 103.8 L295.0 104.1\" class=\"accent\"/><circle cx=\"163\" cy=\"77\" r=\"4\" class=\"head\"/><text x=\"267\" y=\"90\" text-anchor=\"middle\" style=\"font-size:11.5px\">isotherm</text><text x=\"257\" y=\"115\" text-anchor=\"middle\" style=\"font-size:11.5px\">adiabat</text>"
  ],
  [
   "Cycle returns to the same energy locker",
   "mn_t_92",
   "One loop ends on start dot, internal energy comes back.",
   "For a full cycle, ΔU=0 and Q_net=W_net with the work-by-system sign convention.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M86 93Q99 29 225 40Q289 59 231 103Q135 122 86 93Z\" class=\"accent\"/><path d=\"M144 42L203 40\" class=\"accent\"/><path d=\"M196.9 43.4L203 40L196.7 37.0\" class=\"accent\"/><circle cx=\"86\" cy=\"92\" r=\"4\" class=\"head\"/><text x=\"180\" y=\"77\" text-anchor=\"middle\" style=\"font-size:11.5px\">back to start</text>"
  ],
  [
   "Clockwise PV loop earns net work",
   "mn_t_93",
   "Expand at high pressure, compress at low pressure, positive net.",
   "A clockwise quasistatic PV cycle has positive work by system equal to enclosed area; counterclockwise work is negative.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M93 51H254V104H93Z\" class=\"fill-warn\"/><path d=\"M95 51L252 51\" class=\"accent\"/><path d=\"M245.8 54.2L252 51L245.8 47.8\" class=\"accent\"/><path d=\"M253 104L95 104\" class=\"accent\"/><path d=\"M101.2 100.8L95 104L101.2 107.2\" class=\"accent\"/><text x=\"174\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">net out</text>"
  ],
  [
   "State function cares about destination",
   "mn_t_94",
   "Same two endpoints, many work paths, one ΔU.",
   "Internal energy is a state function; heat and work depend on process path. A state change sets ΔU regardless of path.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">P</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">V</text><path d=\"M80 102V46H256M80 102H256V46\"/><path d=\"M80 102L256 46\" class=\"accent\"/><circle cx=\"80\" cy=\"102\" r=\"4\" class=\"head\"/><circle cx=\"256\" cy=\"46\" r=\"4\" class=\"head\"/><text x=\"80\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"257\" y=\"34\" text-anchor=\"middle\" style=\"font-size:11.5px\">B</text>"
  ],
  [
   "Piston city charges Cp extra rent",
   "mn_t_95",
   "At constant pressure, heat also funds expansion work.",
   "For an ideal gas, molar heat capacities obey C_P−C_V=R. At fixed volume no PV work occurs.",
   "<path d=\"M32 41v82h96v-82\"/><path d=\"M190 41v82h96v-82\"/><path d=\"M32 76L128 76\"/><path d=\"M190 76L286 76\"/><path d=\"M236 75L236 21\" class=\"accent\"/><path d=\"M239.2 27.2L236 21L232.8 27.2\" class=\"accent\"/><text x=\"80\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">fixed V</text><text x=\"239\" y=\"143\" text-anchor=\"middle\" style=\"font-size:11.5px\">fixed P</text>"
  ],
  [
   "Ideal free expansion into a vacuum",
   "mn_t_96",
   "Partition opens, no opposing piston or heat bath, so no boundary work or heating.",
   "Insulated free expansion into vacuum gives W=0 and Q=0. For an ideal gas this implies ΔU=0 and ΔT=0.",
   "<rect x=\"32\" y=\"33\" width=\"256\" height=\"92\" rx=\"3\" class=\"fill-soft\"/><path d=\"M156 33L156 125\" class=\"dash\"/><circle cx=\"55\" cy=\"50\" r=\"2.2\" class=\"head\"/><circle cx=\"72\" cy=\"63\" r=\"2.2\" class=\"head\"/><circle cx=\"89\" cy=\"76\" r=\"2.2\" class=\"head\"/><circle cx=\"106\" cy=\"89\" r=\"2.2\" class=\"head\"/><circle cx=\"123\" cy=\"102\" r=\"2.2\" class=\"head\"/><circle cx=\"58\" cy=\"105\" r=\"2.2\" class=\"head\"/><circle cx=\"80\" cy=\"95\" r=\"2.2\" class=\"head\"/><circle cx=\"102\" cy=\"85\" r=\"2.2\" class=\"head\"/><circle cx=\"124\" cy=\"75\" r=\"2.2\" class=\"head\"/><path d=\"M156 80L268 80\" class=\"accent\"/><path d=\"M261.8 83.2L268 80L261.8 76.8\" class=\"accent\"/><text x=\"217\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">vacuum</text>"
  ],
  [
   "Engine takes hot bucket, splits useful and waste",
   "mn_t_97",
   "Hot input ka hissa work, bacha heat cold sink ko.",
   "Cyclic heat engine: W_out=Q_H−Q_C with heat magnitudes, η=W_out/Q_H=1−Q_C/Q_H.",
   "<rect x=\"97\" y=\"13\" width=\"126\" height=\"27\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"30.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">hot reservoir</text><path d=\"M160 42L160 62\" class=\"accent\"/><path d=\"M156.8 55.8L160 62L163.2 55.8\" class=\"accent\"/><circle cx=\"160\" cy=\"78\" r=\"15\" class=\"fill-warn\"/><path d=\"M176 78L286 78\" class=\"accent\"/><path d=\"M279.8 81.2L286 78L279.8 74.8\" class=\"accent\"/><path d=\"M160 94L160 110\" class=\"accent\"/><path d=\"M156.8 103.8L160 110L163.2 103.8\" class=\"accent\"/><rect x=\"97\" y=\"112\" width=\"126\" height=\"27\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"129.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">cold reservoir</text><text x=\"246\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">work out</text>"
  ],
  [
   "Carnot ceiling is set by Kelvin reservoirs",
   "mn_t_98",
   "Cold/Hot Kelvin ratio tells the best possible efficiency.",
   "Maximum efficiency between absolute temperatures T_H>T_C is η_C=1−T_C/T_H, attained by a reversible engine.",
   "<circle cx=\"66\" cy=\"120\" r=\"8\" class=\"fill-warn\"/><path d=\"M62 114V25q4 -7 8 0V114\"/><path d=\"M66 114L66 39.25\" class=\"accent\"/><circle cx=\"256\" cy=\"120\" r=\"8\" class=\"fill-soft\"/><path d=\"M252 114V25q4 -7 8 0V114\"/><path d=\"M256 114L256 88.65\" class=\"accent\"/><path d=\"M88 54L232 90\" class=\"accent\"/><path d=\"M225.2 91.6L232 90L226.8 85.4\" class=\"accent\"/><text x=\"160\" y=\"37\" text-anchor=\"middle\" style=\"font-size:11.5px\">reversible</text><text x=\"66\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">T_H</text><text x=\"255\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">T_C</text>"
  ],
  [
   "Refrigerator is an uphill heat pump",
   "mn_t_99",
   "Cold side se heat upar hot side, work pays the lift.",
   "Refrigerator COP=Q_C/W_in. For reversible refrigerator COP=T_C/(T_H−T_C), temperatures in Kelvin.",
   "<rect x=\"102\" y=\"12\" width=\"116\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"30\" text-anchor=\"middle\" style=\"font-size:11.5px\">hot</text><rect x=\"102\" y=\"110\" width=\"116\" height=\"28\" rx=\"3\" class=\"fill-soft\"/><text x=\"160\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11.5px\">cold</text><circle cx=\"160\" cy=\"75\" r=\"14\" class=\"fill-soft\"/><path d=\"M160 107L160 90\" class=\"accent\"/><path d=\"M163.2 96.2L160 90L156.8 96.2\" class=\"accent\"/><path d=\"M160 59L160 43\" class=\"accent\"/><path d=\"M163.2 49.2L160 43L156.8 49.2\" class=\"accent\"/><path d=\"M20 75L143 75\" class=\"accent\"/><path d=\"M136.8 78.2L143 75L136.8 71.8\" class=\"accent\"/><text x=\"76\" y=\"64\" text-anchor=\"middle\" style=\"font-size:11.5px\">work in</text>"
  ],
  [
   "Heat pump values the hot-side delivery",
   "mn_t_100",
   "Same machine, warm room ko delivered heat counts.",
   "Heating COP=Q_H/W_in=COP_refrigerator+1 for the same cycle because Q_H=Q_C+W_in.",
   "<path d=\"M195 67L252 24L304 67V130H195Z\"/><rect x=\"239\" y=\"88\" width=\"26\" height=\"42\" rx=\"3\" class=\"fill-soft\"/><path d=\"M20 91L187 91\" class=\"accent\"/><path d=\"M180.8 94.2L187 91L180.8 87.8\" class=\"accent\"/><path d=\"M93 28L93 82\" class=\"accent\"/><path d=\"M89.8 75.8L93 82L96.2 75.8\" class=\"accent\"/><text x=\"91\" y=\"18\" text-anchor=\"middle\" style=\"font-size:11.5px\">W in</text><text x=\"58\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">Q_C</text><text x=\"253\" y=\"62\" text-anchor=\"middle\" style=\"font-size:11.5px\">warm room</text>"
  ],
  [
   "Heat has a natural downhill bias",
   "mn_t_101",
   "Heat apne aap hot se cold; reverse ke liye extra effect zaroori.",
   "Clausius statement: no cyclic device can have sole effect of transferring heat from colder to hotter body.",
   "<rect x=\"22\" y=\"47\" width=\"88\" height=\"55\" rx=\"3\" class=\"fill-soft\"/><text x=\"66\" y=\"78.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">hot</text><rect x=\"210\" y=\"47\" width=\"88\" height=\"55\" rx=\"3\" class=\"fill-soft\"/><text x=\"254\" y=\"78.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">cold</text><path d=\"M113 75L207 75\" class=\"accent\"/><path d=\"M200.8 78.2L207 75L200.8 71.8\" class=\"accent\"/><text x=\"160\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">natural</text>"
  ],
  [
   "Entropy counts spreading possibilities",
   "mn_t_102",
   "Perfume spreads into the available room, more configurations.",
   "In an isolated system, ΔS≥0. For reversible heat transfer, dS=δQ_rev/T; entropy is a state function.",
   "<rect x=\"22\" y=\"26\" width=\"114\" height=\"107\" rx=\"3\" class=\"fill-soft\"/><rect x=\"184\" y=\"26\" width=\"114\" height=\"107\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"41\" cy=\"52\" r=\"2.2\" class=\"head\"/><circle cx=\"43\" cy=\"66\" r=\"2.2\" class=\"head\"/><circle cx=\"45\" cy=\"80\" r=\"2.2\" class=\"head\"/><circle cx=\"47\" cy=\"94\" r=\"2.2\" class=\"head\"/><circle cx=\"62\" cy=\"50\" r=\"2.2\" class=\"head\"/><circle cx=\"60\" cy=\"68\" r=\"2.2\" class=\"head\"/><circle cx=\"58\" cy=\"86\" r=\"2.2\" class=\"head\"/><circle cx=\"56\" cy=\"104\" r=\"2.2\" class=\"head\"/><circle cx=\"203\" cy=\"49\" r=\"2.2\" class=\"head\"/><circle cx=\"225\" cy=\"66\" r=\"2.2\" class=\"head\"/><circle cx=\"247\" cy=\"83\" r=\"2.2\" class=\"head\"/><circle cx=\"269\" cy=\"100\" r=\"2.2\" class=\"head\"/><circle cx=\"206\" cy=\"112\" r=\"2.2\" class=\"head\"/><circle cx=\"227\" cy=\"103\" r=\"2.2\" class=\"head\"/><circle cx=\"248\" cy=\"94\" r=\"2.2\" class=\"head\"/><circle cx=\"269\" cy=\"85\" r=\"2.2\" class=\"head\"/><path d=\"M141 75L180 75\" class=\"accent\"/><path d=\"M173.8 78.2L180 75L173.8 71.8\" class=\"accent\"/><text x=\"159\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">spreading</text>"
  ],
  [
   "Quasistatic piston uses tiny weights",
   "mn_t_103",
   "Sand grain at a time keeps the gas near equilibrium.",
   "Quasistatic means proceeding through near-equilibrium states. Reversibility additionally requires no dissipative effects.",
   "<path d=\"M81 31v97h159v-97\"/><rect x=\"81\" y=\"72\" width=\"159\" height=\"8\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"111\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"129\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"147\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"165\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"183\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"201\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"159\" cy=\"20\" r=\"3\" class=\"fill-warn\"/><path d=\"M159 25L159 53\" class=\"accent\"/><path d=\"M155.8 46.8L159 53L162.2 46.8\" class=\"accent\"/><text x=\"161\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">tiny changes</text>"
  ],
  [
   "Piston enthalpy adds displacement energy",
   "mn_t_104",
   "State ledger combines internal energy with PV space cost.",
   "Enthalpy H=U+PV; for closed constant-pressure processes with only PV work, ΔH=Q_p under usual equilibrium conditions.",
   "<rect x=\"35\" y=\"44\" width=\"88\" height=\"69\" rx=\"3\" class=\"fill-soft\"/><rect x=\"123\" y=\"44\" width=\"88\" height=\"69\" rx=\"3\" class=\"fill-warn\"/><text x=\"78\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">U</text><text x=\"165\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">PV</text><path d=\"M215 78L283 78\" class=\"accent\"/><path d=\"M276.8 81.2L283 78L276.8 74.8\" class=\"accent\"/><text x=\"281\" y=\"66\" text-anchor=\"middle\" style=\"font-size:11.5px\">H</text>"
  ]
 ],
 "Kinetic theory of gases": [
  [
   "Gas is a room of flying dots",
   "mn_t_105",
   "Ideal gas particles occupy tiny space, mostly empty room.",
   "Ideal-gas kinetic model assumes negligible molecular volume and intermolecular forces except during collisions.",
   "<rect x=\"29\" y=\"23\" width=\"262\" height=\"106\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"53\" cy=\"44\" r=\"2.2\" class=\"head\"/><circle cx=\"87\" cy=\"49\" r=\"2.2\" class=\"head\"/><circle cx=\"121\" cy=\"54\" r=\"2.2\" class=\"head\"/><circle cx=\"155\" cy=\"59\" r=\"2.2\" class=\"head\"/><circle cx=\"189\" cy=\"64\" r=\"2.2\" class=\"head\"/><circle cx=\"223\" cy=\"69\" r=\"2.2\" class=\"head\"/><circle cx=\"257\" cy=\"74\" r=\"2.2\" class=\"head\"/><circle cx=\"68\" cy=\"108\" r=\"2.2\" class=\"head\"/><circle cx=\"98\" cy=\"100\" r=\"2.2\" class=\"head\"/><circle cx=\"128\" cy=\"92\" r=\"2.2\" class=\"head\"/><circle cx=\"158\" cy=\"84\" r=\"2.2\" class=\"head\"/><circle cx=\"188\" cy=\"76\" r=\"2.2\" class=\"head\"/><circle cx=\"218\" cy=\"68\" r=\"2.2\" class=\"head\"/><circle cx=\"248\" cy=\"60\" r=\"2.2\" class=\"head\"/><path d=\"M84 83L109 64\" class=\"accent\"/><path d=\"M106.0 70.3L109 64L102.1 65.2\" class=\"accent\"/><path d=\"M201 79L221 95\" class=\"accent\"/><path d=\"M214.1 93.6L221 95L218.2 88.6\" class=\"accent\"/><text x=\"160\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">mostly empty space</text>"
  ],
  [
   "The return trip to the same wall",
   "mn_t_106",
   "Cube ke same wall par dobara aane ke liye go-and-return, distance twice the side.",
   "For a rectangular box with side L_x and specular elastic wall collisions, the interval between hits on the same x-wall is 2L_x/|v_x|.",
   "<rect x=\"46\" y=\"20\" width=\"226\" height=\"107\" rx=\"3\" class=\"fill-soft\"/><path d=\"M49 47L269 47\" class=\"accent\"/><path d=\"M262.8 50.2L269 47L262.8 43.8\" class=\"accent\"/><path d=\"M269 95L49 95\" class=\"accent\"/><path d=\"M55.2 91.8L49 95L55.2 98.2\" class=\"accent\"/><path d=\"M49 71L269 71\" class=\"dash\"/><text x=\"160\" y=\"64\" text-anchor=\"middle\" style=\"font-size:11.5px\">L_x outward</text><text x=\"160\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">L_x return</text>"
  ],
  [
   "Pressure comes from repeated normal hits",
   "mn_t_107",
   "Fast particles hit harder and more often.",
   "Kinetic pressure in an isotropic ideal gas: p=⅓ρ⟨v²⟩=⅓ρv_rms².",
   "<rect x=\"47\" y=\"20\" width=\"225\" height=\"112\" rx=\"3\" class=\"fill-soft\"/><path d=\"M93 47L47 47\" class=\"accent\"/><path d=\"M53.2 43.8L47 47L53.2 50.2\" class=\"accent\"/><path d=\"M152 74L272 74\" class=\"accent\"/><path d=\"M265.8 77.2L272 74L265.8 70.8\" class=\"accent\"/><path d=\"M196 69L196 20\" class=\"accent\"/><path d=\"M199.2 26.2L196 20L192.8 26.2\" class=\"accent\"/><path d=\"M221 96L221 132\" class=\"accent\"/><path d=\"M217.8 125.8L221 132L224.2 125.8\" class=\"accent\"/><text x=\"159\" y=\"149\" text-anchor=\"middle\" style=\"font-size:11.5px\">random directions</text>"
  ],
  [
   "Temperature is the mean translation scoreboard",
   "mn_t_108",
   "Hotter means higher mean translational energy per molecule.",
   "Mean translational kinetic energy per molecule in a classical ideal gas is 3k_BT/2, independent of molecular mass.",
   "<circle cx=\"57\" cy=\"109\" r=\"8\" class=\"fill-warn\"/><path d=\"M53 103V30q4 -7 8 0V103\"/><path d=\"M57 103L57 41.85\" class=\"accent\"/><path d=\"M80 77L129 77\" class=\"accent\"/><path d=\"M122.8 80.2L129 77L122.8 73.8\" class=\"accent\"/><circle cx=\"180\" cy=\"80\" r=\"10\" class=\"fill-warn\"/><path d=\"M196 80L296 80\" class=\"accent\"/><path d=\"M289.8 83.2L296 80L289.8 76.8\" class=\"accent\"/><text x=\"221\" y=\"55\" text-anchor=\"middle\" style=\"font-size:11.5px\">mean K ∝ T</text>"
  ],
  [
   "Light runners win at equal temperature",
   "mn_t_109",
   "Same typical kinetic energy, lighter molecule moves faster statistically.",
   "At the same temperature, v_rms=√(3k_BT/m)=√(3RT/M), using molar mass M in kg/mol.",
   "<circle cx=\"64\" cy=\"45\" r=\"7\" class=\"fill-warn\"/><path d=\"M76 45L282 45\" class=\"accent\"/><path d=\"M275.8 48.2L282 45L275.8 41.8\" class=\"accent\"/><circle cx=\"64\" cy=\"109\" r=\"18\" class=\"fill-soft\"/><path d=\"M86 109L170 109\" class=\"accent\"/><path d=\"M163.8 112.2L170 109L163.8 105.8\" class=\"accent\"/><text x=\"100\" y=\"29\" text-anchor=\"middle\" style=\"font-size:11.5px\">small m</text><text x=\"132\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">large m</text>"
  ],
  [
   "RMS squares each runner before averaging",
   "mn_t_110",
   "Speed scoreboard mein squares then average then root.",
   "v_rms=√⟨v²⟩; it is generally greater than mean speed ⟨v⟩ in a thermal gas.",
   "<path d=\"M27 37L111 37\" class=\"accent\"/><path d=\"M104.8 40.2L111 37L104.8 33.8\" class=\"accent\"/><path d=\"M27 74L155 74\" class=\"accent\"/><path d=\"M148.8 77.2L155 74L148.8 70.8\" class=\"accent\"/><path d=\"M27 111L184 111\" class=\"accent\"/><path d=\"M177.8 114.2L184 111L177.8 107.8\" class=\"accent\"/><path d=\"M197 20H283L265 105H215Z\" class=\"fill-soft\"/><text x=\"240\" y=\"58\" text-anchor=\"middle\" style=\"font-size:11.5px\">square</text><text x=\"240\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11.5px\">average</text><text x=\"240\" y=\"132\" text-anchor=\"middle\" style=\"font-size:11.5px\">then √</text>"
  ],
  [
   "Three speed markers ascend in order",
   "mn_t_111",
   "Peak speed first, arithmetic mean next, RMS last.",
   "Maxwell distribution: v_mp=√(2RT/M), v_mean=√(8RT/πM), v_rms=√(3RT/M). Thus v_mp<v_mean<v_rms.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">f(v)</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><path d=\"M34 124Q70 123 101 67Q137 17 172 61T299 121\" class=\"accent\"/><path d=\"M131 46L131 124\" class=\"dash\"/><path d=\"M156 56L156 124\" class=\"dash\"/><path d=\"M184 74L184 124\" class=\"dash\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">mp</text><text x=\"158\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">mean</text><text x=\"202\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">rms</text>"
  ],
  [
   "Hot distribution spreads right",
   "mn_t_112",
   "Heating shifts speed peak right and lowers it if area is fixed.",
   "At higher T for the same species, the normalized Maxwell speed distribution is broader and v_mp increases as √T.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">f(v)</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><path d=\"M34 124Q61 123 90 54Q109 21 132 64T276 124\"/><path d=\"M34 124Q83 123 122 86Q163 48 202 73T302 122\" class=\"accent\"/><text x=\"112\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">cool</text><text x=\"195\" y=\"49\" text-anchor=\"middle\" style=\"font-size:11.5px\">hot</text>"
  ],
  [
   "Molecular energy has tiny equal drawers",
   "mn_t_113",
   "Each active quadratic degree of freedom gets half k_BT.",
   "Equipartition gives ½k_BT per independent quadratic energy term in classical thermal equilibrium.",
   "<rect x=\"15\" y=\"46\" width=\"52\" height=\"64\" rx=\"3\" class=\"fill-soft\"/><text x=\"41\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">½kT</text><rect x=\"74\" y=\"46\" width=\"52\" height=\"64\" rx=\"3\" class=\"fill-soft\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">½kT</text><rect x=\"133\" y=\"46\" width=\"52\" height=\"64\" rx=\"3\" class=\"fill-soft\"/><text x=\"159\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">½kT</text><rect x=\"192\" y=\"46\" width=\"52\" height=\"64\" rx=\"3\" class=\"fill-soft\"/><text x=\"218\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">½kT</text><rect x=\"251\" y=\"46\" width=\"52\" height=\"64\" rx=\"3\" class=\"fill-soft\"/><text x=\"277\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">½kT</text><text x=\"160\" y=\"134\" text-anchor=\"middle\" style=\"font-size:11.5px\">one share per term</text>"
  ],
  [
   "Monatomic point moves in three directions",
   "mn_t_114",
   "Tiny atom translates x,y,z; three energy drawers.",
   "Classical monatomic ideal gas: f=3, U=3nRT/2 and C_V=3R/2.",
   "<circle cx=\"147\" cy=\"75\" r=\"12\" class=\"fill-warn\"/><path d=\"M147 75L244 75\" class=\"accent\"/><path d=\"M237.8 78.2L244 75L237.8 71.8\" class=\"accent\"/><path d=\"M147 75L147 18\" class=\"accent\"/><path d=\"M150.2 24.2L147 18L143.8 24.2\" class=\"accent\"/><path d=\"M147 75L74 126\" class=\"accent\"/><path d=\"M77.2 119.8L74 126L80.9 125.1\" class=\"accent\"/><text x=\"256\" y=\"78\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><text x=\"148\" y=\"12\" text-anchor=\"middle\" style=\"font-size:11.5px\">y</text><text x=\"67\" y=\"139\" text-anchor=\"middle\" style=\"font-size:11.5px\">z</text>"
  ],
  [
   "Diatomic dumbbell rotates about two transverse axes",
   "mn_t_115",
   "Bond axis ke around negligible inertia in simple rigid model; two rotational freedoms.",
   "Rigid diatomic ideal gas in the range with rotations active and vibrations frozen has f=5, U=5nRT/2 and γ=7/5.",
   "<circle cx=\"106\" cy=\"74\" r=\"21\" class=\"fill-soft\"/><circle cx=\"215\" cy=\"74\" r=\"21\" class=\"fill-soft\"/><path d=\"M128 74L193 74\"/><path d=\"M87 46Q158 10 233 46M119 111Q161 139 203 111\" class=\"accent\"/><path d=\"M24 74L295 74\" class=\"dash\"/><text x=\"160\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">two transverse rotations</text>"
  ],
  [
   "Vibrating bond opens two drawers",
   "mn_t_116",
   "One oscillator stores both relative motion and spring energy.",
   "Classically, each active harmonic vibrational mode contributes k_BT per molecule, split between kinetic and potential terms.",
   "<circle cx=\"60\" cy=\"75\" r=\"16\"/><circle cx=\"260\" cy=\"75\" r=\"16\"/><path d=\"M76 75l21 -8 l21 16 l21 -16 l21 16 l21 -16 l21 16 l21 -16 l21 8\" class=\"accent\"/><path d=\"M65 39L123 39\" class=\"accent\"/><path d=\"M116.8 42.2L123 39L116.8 35.8\" class=\"accent\"/><path d=\"M251 39L193 39\" class=\"accent\"/><path d=\"M199.2 35.8L193 39L199.2 42.2\" class=\"accent\"/><text x=\"160\" y=\"134\" text-anchor=\"middle\" style=\"font-size:11.5px\">kinetic + potential</text>"
  ],
  [
   "Gamma builds from energy drawers",
   "mn_t_117",
   "More active modes raise C_V, so γ moves closer to one.",
   "For an ideal gas with f active quadratic degrees per molecule, C_V=fR/2 and γ=C_P/C_V=1+2/f.",
   "<rect x=\"37\" y=\"56\" width=\"36\" height=\"49\" rx=\"3\" class=\"fill-soft\"/><rect x=\"80\" y=\"56\" width=\"36\" height=\"49\" rx=\"3\" class=\"fill-soft\"/><rect x=\"123\" y=\"56\" width=\"36\" height=\"49\" rx=\"3\" class=\"fill-soft\"/><rect x=\"166\" y=\"56\" width=\"36\" height=\"49\" rx=\"3\" class=\"fill-soft\"/><rect x=\"210\" y=\"40\" width=\"68\" height=\"65\" rx=\"3\" class=\"fill-warn\"/><text x=\"268\" y=\"35\" text-anchor=\"middle\" style=\"font-size:11.5px\">+R</text><text x=\"145\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">C_P = C_V + R</text>"
  ],
  [
   "Mean free path is the gap between bumps",
   "mn_t_118",
   "Crowd gets denser or diameter larger, straight run shorter.",
   "For dilute hard spheres, mean free path ℓ=1/(√2 πd²n_N), with molecular diameter d and number density n_N.",
   "<circle cx=\"55\" cy=\"60\" r=\"12\"/><circle cx=\"134\" cy=\"86\" r=\"12\"/><circle cx=\"211\" cy=\"47\" r=\"12\"/><circle cx=\"280\" cy=\"95\" r=\"12\"/><path d=\"M24 81L55 60L134 86L211 47L280 95L306 80\" class=\"accent\"/><text x=\"93\" y=\"63\" text-anchor=\"middle\" style=\"font-size:11.5px\">ℓ</text>"
  ],
  [
   "Collision clock is path divided by speed",
   "mn_t_119",
   "Shorter between-hit run means shorter time between hits at the same mean speed.",
   "Mean collision frequency per molecule is z≈v_mean/ℓ when ℓ is the corresponding average free path; mean free time τ≈ℓ/v_mean.",
   "<circle cx=\"66\" cy=\"73\" r=\"36\"/><path d=\"M66 73L86.88 73\"/><path d=\"M66 73L87.43182424740795 55.992751268114624\" class=\"accent\"/><circle cx=\"66\" cy=\"73\" r=\"2\" class=\"head\"/><path d=\"M110 73L181 73\" class=\"accent\"/><path d=\"M174.8 76.2L181 73L174.8 69.8\" class=\"accent\"/><path d=\"M182 99L220 43L281 99\" class=\"accent\"/><circle cx=\"220\" cy=\"43\" r=\"7\" class=\"fill-warn\"/><text x=\"236\" y=\"126\" text-anchor=\"middle\" style=\"font-size:11.5px\">one free run</text>"
  ],
  [
   "Independent teams each push the same wall",
   "mn_t_120",
   "Ideal mixture mein each species contributes its own pressure.",
   "Dalton law for an ideal mixture: p_total=Σp_i, where p_i=N_i k_BT/V=x_i p_total.",
   "<rect x=\"40\" y=\"21\" width=\"240\" height=\"109\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"62\" cy=\"39\" r=\"2.2\" class=\"head\"/><circle cx=\"99\" cy=\"47\" r=\"2.2\" class=\"head\"/><circle cx=\"136\" cy=\"55\" r=\"2.2\" class=\"head\"/><circle cx=\"173\" cy=\"63\" r=\"2.2\" class=\"head\"/><circle cx=\"210\" cy=\"71\" r=\"2.2\" class=\"head\"/><circle cx=\"247\" cy=\"79\" r=\"2.2\" class=\"head\"/><circle cx=\"72\" cy=\"108\" r=\"6\" class=\"fill-soft\"/><circle cx=\"113\" cy=\"101\" r=\"6\" class=\"fill-soft\"/><circle cx=\"154\" cy=\"94\" r=\"6\" class=\"fill-soft\"/><circle cx=\"195\" cy=\"87\" r=\"6\" class=\"fill-soft\"/><circle cx=\"236\" cy=\"80\" r=\"6\" class=\"fill-soft\"/><text x=\"159\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">partial pressures add</text>"
  ],
  [
   "Molecule count uses Avogadro conversion",
   "mn_t_121",
   "Mole box has N_A molecules, convert microscope to lab scale.",
   "N=nN_A and R=N_A k_B, so PV=Nk_BT=nRT for an ideal gas.",
   "<rect x=\"20\" y=\"36\" width=\"90\" height=\"76\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"36\" cy=\"52\" r=\"2.2\" class=\"head\"/><circle cx=\"49\" cy=\"61\" r=\"2.2\" class=\"head\"/><circle cx=\"62\" cy=\"70\" r=\"2.2\" class=\"head\"/><circle cx=\"75\" cy=\"79\" r=\"2.2\" class=\"head\"/><circle cx=\"88\" cy=\"88\" r=\"2.2\" class=\"head\"/><circle cx=\"44\" cy=\"89\" r=\"2.2\" class=\"head\"/><circle cx=\"57\" cy=\"84\" r=\"2.2\" class=\"head\"/><circle cx=\"70\" cy=\"79\" r=\"2.2\" class=\"head\"/><circle cx=\"83\" cy=\"74\" r=\"2.2\" class=\"head\"/><path d=\"M117 74L191 74\" class=\"accent\"/><path d=\"M184.8 77.2L191 74L184.8 70.8\" class=\"accent\"/><rect x=\"198\" y=\"37\" width=\"102\" height=\"75\" rx=\"3\" class=\"fill-soft\"/><text x=\"249\" y=\"78.5\" text-anchor=\"middle\" style=\"font-size:11.5px\">1 mol</text><text x=\"160\" y=\"130\" text-anchor=\"middle\" style=\"font-size:11.5px\">N_A particles</text>"
  ],
  [
   "Volume crowded at fixed temperature",
   "mn_t_122",
   "Same temperature and particle count squeezed into fewer lanes, pressure rises.",
   "Ideal gas at fixed N,T follows Boyle’s law PV=constant.",
   "<rect x=\"21\" y=\"39\" width=\"111\" height=\"78\" rx=\"3\" class=\"fill-soft\"/><rect x=\"190\" y=\"52\" width=\"108\" height=\"52\" rx=\"3\" class=\"fill-soft\"/><path d=\"M243 52L243 104\" class=\"dash\"/><circle cx=\"37\" cy=\"52\" r=\"2.2\" class=\"head\"/><circle cx=\"53\" cy=\"63\" r=\"2.2\" class=\"head\"/><circle cx=\"69\" cy=\"74\" r=\"2.2\" class=\"head\"/><circle cx=\"85\" cy=\"85\" r=\"2.2\" class=\"head\"/><circle cx=\"101\" cy=\"96\" r=\"2.2\" class=\"head\"/><circle cx=\"203\" cy=\"59\" r=\"2.2\" class=\"head\"/><circle cx=\"210\" cy=\"68\" r=\"2.2\" class=\"head\"/><circle cx=\"217\" cy=\"77\" r=\"2.2\" class=\"head\"/><circle cx=\"224\" cy=\"86\" r=\"2.2\" class=\"head\"/><circle cx=\"231\" cy=\"95\" r=\"2.2\" class=\"head\"/><path d=\"M138 78L184 78\" class=\"accent\"/><path d=\"M177.8 81.2L184 78L177.8 74.8\" class=\"accent\"/><text x=\"242\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11.5px\">squeeze</text>"
  ],
  [
   "Constant pressure piston lifts on heating",
   "mn_t_123",
   "Faster collisions lift movable load until pressure returns to original.",
   "At fixed n and pressure, ideal-gas volume is proportional to absolute temperature, V/T=constant.",
   "<path d=\"M21 27v102h107v-102\"/><path d=\"M192 27v102h107v-102\"/><path d=\"M21 88L128 88\"/><path d=\"M192 59L299 59\"/><rect x=\"59\" y=\"70\" width=\"32\" height=\"18\" rx=\"3\" class=\"fill-soft\"/><rect x=\"231\" y=\"41\" width=\"32\" height=\"18\" rx=\"3\" class=\"fill-soft\"/><path d=\"M136 75L185 75\" class=\"accent\"/><path d=\"M178.8 78.2L185 75L178.8 71.8\" class=\"accent\"/><text x=\"74\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">cool</text><text x=\"245\" y=\"146\" text-anchor=\"middle\" style=\"font-size:11.5px\">hot</text>"
  ],
  [
   "Fixed container pressure climbs with Kelvin T",
   "mn_t_124",
   "Rigid jar cannot grow; heating means higher pressure.",
   "At fixed n,V, ideal-gas pressure is proportional to absolute temperature, P/T=constant.",
   "<rect x=\"33\" y=\"29\" width=\"92\" height=\"92\" rx=\"3\" class=\"fill-soft\"/><rect x=\"192\" y=\"29\" width=\"92\" height=\"92\" rx=\"3\" class=\"fill-soft\"/><path d=\"M66 77L40 77\" class=\"accent\"/><path d=\"M46.2 73.8L40 77L46.2 80.2\" class=\"accent\"/><path d=\"M209 76L277 76\" class=\"accent\"/><path d=\"M270.8 79.2L277 76L270.8 72.8\" class=\"accent\"/><circle cx=\"159\" cy=\"98\" r=\"8\" class=\"fill-warn\"/><path d=\"M155 92V44q4 -7 8 0V92\"/><path d=\"M159 92L159 52.1\" class=\"accent\"/><text x=\"79\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">lower P</text><text x=\"240\" y=\"141\" text-anchor=\"middle\" style=\"font-size:11.5px\">higher P</text>"
  ],
  [
   "Brownian dust gets random kicks",
   "mn_t_125",
   "Invisible molecules jostle visible suspended speck in a zigzag.",
   "Brownian motion results from fluctuating molecular impacts on a small suspended particle; evidence of thermal molecular motion.",
   "<circle cx=\"164\" cy=\"73\" r=\"22\" class=\"fill-soft\"/><path d=\"M100 44L146 62\" class=\"accent\"/><path d=\"M139.0 62.7L146 62L141.4 56.7\" class=\"accent\"/><path d=\"M225 79L186 75\" class=\"accent\"/><path d=\"M192.5 72.4L186 75L191.8 78.8\" class=\"accent\"/><path d=\"M170 123L164 96\" class=\"accent\"/><path d=\"M168.5 101.4L164 96L162.2 102.8\" class=\"accent\"/><path d=\"M30 106L59 94L78 114L101 95L124 102L144 86\" class=\"accent\"/><text x=\"216\" y=\"126\" text-anchor=\"middle\" style=\"font-size:11.5px\">random kicks</text>"
  ]
 ],
 "Simple harmonic motion": [
  [
   "Rubber arrow aims back to the centre",
   "mn_t_126",
   "Displacement right, restoring acceleration left; farther means stronger.",
   "SHM criterion: a=−ω²x with displacement x measured from equilibrium and constant ω>0.",
   "<path d=\"M160 25L160 130\" class=\"dash\"/><circle cx=\"73\" cy=\"75\" r=\"8\" class=\"fill-soft\"/><circle cx=\"257\" cy=\"75\" r=\"8\" class=\"fill-warn\"/><path d=\"M83 75L150 75\" class=\"accent\"/><path d=\"M143.8 78.2L150 75L143.8 71.8\" class=\"accent\"/><path d=\"M247 75L170 75\" class=\"accent\"/><path d=\"M176.2 71.8L170 75L176.2 78.2\" class=\"accent\"/><text x=\"160\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">equilibrium</text>"
  ],
  [
   "Shadow of the rotating wheel",
   "mn_t_127",
   "Uniform circle ka horizontal shadow executes SHM.",
   "Projection of uniform circular motion on a diameter: x=A cos(ωt+φ); radius is amplitude.",
   "<circle cx=\"113\" cy=\"73\" r=\"55\"/><path d=\"M48 73L169 73\"/><path d=\"M113 73L149 31\" class=\"accent\"/><circle cx=\"149\" cy=\"31\" r=\"4\" class=\"head\"/><path d=\"M149 31L149 121\" class=\"dash\"/><path d=\"M148 120L257 120\" class=\"accent\"/><path d=\"M250.8 123.2L257 120L250.8 116.8\" class=\"accent\"/><text x=\"114\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">diameter shadow</text>"
  ],
  [
   "Phase is the starting clock angle",
   "mn_t_128",
   "Same swings and speed, different start angle gives phase shift.",
   "For identical ω, phase difference Δφ corresponds to time shift magnitude |Δt|=|Δφ|/ω, modulo a period.",
   "<circle cx=\"75\" cy=\"72\" r=\"34\"/><path d=\"M75 72L94.72 72\"/><path d=\"M75 72L75 46.16\" class=\"accent\"/><circle cx=\"75\" cy=\"72\" r=\"2\" class=\"head\"/><circle cx=\"242\" cy=\"72\" r=\"34\"/><path d=\"M242 72L261.72 72\"/><path d=\"M242 72L267.84 72\" class=\"accent\"/><circle cx=\"242\" cy=\"72\" r=\"2\" class=\"head\"/><path d=\"M115 72L204 72\" class=\"accent\"/><path d=\"M197.8 75.2L204 72L197.8 68.8\" class=\"accent\"/><text x=\"160\" y=\"59\" text-anchor=\"middle\" style=\"font-size:11.5px\">phase offset</text><text x=\"242\" y=\"128\" text-anchor=\"middle\" style=\"font-size:11.5px\">quarter cycle</text>"
  ],
  [
   "Steeper bowl is a faster oscillator",
   "mn_t_129",
   "Potential minimum ke near tight bowl gives stronger restoring acceleration.",
   "Near a smooth nondegenerate stable equilibrium x_eq, small oscillations have ω≈√[U″(x_eq)/m].",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">U</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><path d=\"M57 32Q163 204 269 32\"/><path d=\"M110 22Q163 214 216 22\" class=\"accent\"/><circle cx=\"163\" cy=\"118\" r=\"4\" class=\"head\"/><text x=\"165\" y=\"137\" text-anchor=\"middle\" style=\"font-size:11.5px\">x_eq</text><text x=\"195\" y=\"15\" text-anchor=\"middle\" style=\"font-size:11.5px\">tighter bowl</text>"
  ],
  [
   "One-quarter run from centre to turnaround",
   "mn_t_130",
   "From centre to next extreme, circle shadow sweeps quarter turn.",
   "In SHM time from equilibrium to either adjacent turning point is T/4. Opposite turning points differ by T/2.",
   "<circle cx=\"111\" cy=\"75\" r=\"51\"/><path d=\"M111 75L111 24\" class=\"accent\"/><path d=\"M114.2 30.2L111 24L107.8 30.2\" class=\"accent\"/><path d=\"M111 75L162 75\" class=\"accent\"/><path d=\"M155.8 78.2L162 75L155.8 71.8\" class=\"accent\"/><path d=\"M111 33Q153 34 153 75\" class=\"accent\"/><text x=\"143\" y=\"28\" text-anchor=\"middle\" style=\"font-size:11.5px\">T/4</text><text x=\"243\" y=\"74\" text-anchor=\"middle\" style=\"font-size:11.5px\">centre → extreme</text>"
  ],
  [
   "Velocity triangle at chosen displacement",
   "mn_t_131",
   "Speed comes from remaining radius leg as x grows.",
   "SHM speed magnitude |v|=ω√(A²−x²). Sign of velocity is set by direction of motion.",
   "<path d=\"M56 120H235V27Z\"/><path d=\"M56 120L235 27\" class=\"accent\"/><text x=\"141\" y=\"70\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"142\" y=\"139\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><text x=\"273\" y=\"76\" text-anchor=\"middle\" style=\"font-size:11.5px\">|v|/ω</text>"
  ],
  [
   "Centre is speed trap, edge is acceleration trap",
   "mn_t_132",
   "Centre crossed fastest; at extreme stop but acceleration max.",
   "In SHM at x=0: |v|=ωA and a=0. At x=±A: v=0 and |a|=ω²A.",
   "<path d=\"M34 75L287 75\"/><circle cx=\"34\" cy=\"75\" r=\"5\" class=\"head\"/><circle cx=\"160\" cy=\"75\" r=\"5\" class=\"head\"/><circle cx=\"287\" cy=\"75\" r=\"5\" class=\"head\"/><path d=\"M160 60L222 60\" class=\"accent\"/><path d=\"M215.8 63.2L222 60L215.8 56.8\" class=\"accent\"/><path d=\"M33 94L85 94\" class=\"accent\"/><path d=\"M78.8 97.2L85 94L78.8 90.8\" class=\"accent\"/><path d=\"M287 94L236 94\" class=\"accent\"/><path d=\"M242.2 90.8L236 94L242.2 97.2\" class=\"accent\"/><text x=\"160\" y=\"37\" text-anchor=\"middle\" style=\"font-size:11.5px\">max speed</text><text x=\"160\" y=\"132\" text-anchor=\"middle\" style=\"font-size:11.5px\">edge arrows show a</text>"
  ],
  [
   "Acceleration waveform is upside down x",
   "mn_t_133",
   "Every displacement crest has acceleration trough simultaneously.",
   "In SHM a is π out of phase with x. v is π/2 ahead of x in a cosine convention.",
   "<path d=\"M22.0 43.0 L25.4 40.4 L28.9 37.9 L32.4 35.4 L35.8 33.0 L39.3 30.8 L42.7 28.7 L46.1 26.8 L49.6 25.2 L53.0 23.8 L56.5 22.7 L60.0 21.8 L63.4 21.3 L66.8 21.0 L70.3 21.1 L73.8 21.4 L77.2 22.1 L80.7 23.0 L84.1 24.2 L87.5 25.7 L91.0 27.4 L94.5 29.4 L97.9 31.5 L101.3 33.8 L104.8 36.2 L108.3 38.7 L111.7 41.3 L115.2 43.9 L118.6 46.4 L122.0 49.0 L125.5 51.4 L128.9 53.7 L132.4 55.9 L135.8 57.9 L139.3 59.7 L142.8 61.3 L146.2 62.6 L149.7 63.6 L153.1 64.4 L156.6 64.8 L160.0 65.0 L163.4 64.8 L166.9 64.4 L170.3 63.6 L173.8 62.6 L177.3 61.3 L180.7 59.7 L184.2 57.9 L187.6 55.9 L191.1 53.7 L194.5 51.4 L197.9 49.0 L201.4 46.4 L204.8 43.9 L208.3 41.3 L211.8 38.7 L215.2 36.2 L218.7 33.8 L222.1 31.5 L225.6 29.4 L229.0 27.4 L232.4 25.7 L235.9 24.2 L239.3 23.0 L242.8 22.1 L246.3 21.4 L249.7 21.1 L253.2 21.0 L256.6 21.3 L260.1 21.8 L263.5 22.7 L266.9 23.8 L270.4 25.2 L273.9 26.8 L277.3 28.7 L280.8 30.8 L284.2 33.0 L287.6 35.4 L291.1 37.9 L294.6 40.4 L298.0 43.0\" class=\"accent\"/><path d=\"M22.0 109.0 L25.4 111.6 L28.9 114.1 L32.4 116.6 L35.8 119.0 L39.3 121.2 L42.7 123.3 L46.1 125.2 L49.6 126.8 L53.0 128.2 L56.5 129.3 L60.0 130.2 L63.4 130.7 L66.8 131.0 L70.3 130.9 L73.8 130.6 L77.2 129.9 L80.7 129.0 L84.1 127.8 L87.5 126.3 L91.0 124.6 L94.5 122.6 L97.9 120.5 L101.3 118.2 L104.8 115.8 L108.3 113.3 L111.7 110.7 L115.2 108.1 L118.6 105.6 L122.0 103.0 L125.5 100.6 L128.9 98.3 L132.4 96.1 L135.8 94.1 L139.3 92.3 L142.8 90.7 L146.2 89.4 L149.7 88.4 L153.1 87.6 L156.6 87.2 L160.0 87.0 L163.4 87.2 L166.9 87.6 L170.3 88.4 L173.8 89.4 L177.3 90.7 L180.7 92.3 L184.2 94.1 L187.6 96.1 L191.1 98.3 L194.5 100.6 L197.9 103.0 L201.4 105.6 L204.8 108.1 L208.3 110.7 L211.8 113.3 L215.2 115.8 L218.7 118.2 L222.1 120.5 L225.6 122.6 L229.0 124.6 L232.4 126.3 L235.9 127.8 L239.3 129.0 L242.8 129.9 L246.3 130.6 L249.7 130.9 L253.2 131.0 L256.6 130.7 L260.1 130.2 L263.5 129.3 L266.9 128.2 L270.4 126.8 L273.9 125.2 L277.3 123.3 L280.8 121.2 L284.2 119.0 L287.6 116.6 L291.1 114.1 L294.6 111.6 L298.0 109.0\"/><path d=\"M67 12L67 137\" class=\"dash\"/><text x=\"17\" y=\"20\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><text x=\"17\" y=\"144\" text-anchor=\"middle\" style=\"font-size:11.5px\">a</text>"
  ],
  [
   "Phase portrait draws a closed ellipse",
   "mn_t_134",
   "Position and velocity are two gears on one closed track.",
   "For ideal SHM, (x/A)²+(v/ωA)²=1. One lap of the x–v phase trajectory corresponds to one period.",
   "<path d=\"M20 75H303M160 10V139\"/><path d=\"M48 75A112 51 0 1 0 272 75A112 51 0 1 0 48 75Z\" class=\"accent\"/><text x=\"303\" y=\"92\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><text x=\"175\" y=\"16\" text-anchor=\"middle\" style=\"font-size:11.5px\">v</text><text x=\"270\" y=\"68\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text>"
  ],
  [
   "Potential bowl holds the oscillator",
   "mn_t_135",
   "The farther up the bowl, more spring potential energy.",
   "Taking zero at equilibrium, U=½mω²x², with total energy E=½mω²A² in ideal SHM.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">U</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><path d=\"M54 27Q160 219 269 27\" class=\"accent\"/><path d=\"M64 53L257 53\"/><path d=\"M68 54L68 124\" class=\"dash\"/><path d=\"M254 54L254 124\" class=\"dash\"/><text x=\"280\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">E</text><text x=\"181\" y=\"116\" text-anchor=\"middle\" style=\"font-size:11.5px\">bowl</text>"
  ],
  [
   "Energy waves repeat every half swing",
   "mn_t_136",
   "Left edge aur right edge both spring wallet full. Shape repeats in half a displacement cycle.",
   "For nontrivial ideal SHM, kinetic and potential energies vary as sin² and cos², so each repeats after T/2 and oscillates at 2f.",
   "<path d=\"M22 43H297\"/><path d=\"M24.0 43.0 L27.4 41.4 L30.8 39.7 L34.2 38.1 L37.6 36.5 L41.0 35.0 L44.4 33.5 L47.8 32.0 L51.2 30.7 L54.6 29.4 L58.0 28.2 L61.4 27.0 L64.8 26.0 L68.2 25.1 L71.6 24.3 L75.0 23.6 L78.4 23.0 L81.8 22.6 L85.2 22.3 L88.6 22.1 L92.0 22.0 L95.4 22.1 L98.8 22.3 L102.2 22.6 L105.6 23.0 L109.0 23.6 L112.4 24.3 L115.8 25.1 L119.2 26.0 L122.6 27.0 L126.0 28.2 L129.4 29.4 L132.8 30.7 L136.2 32.0 L139.6 33.5 L143.0 35.0 L146.4 36.5 L149.8 38.1 L153.2 39.7 L156.6 41.4 L160.0 43.0 L163.4 44.6 L166.8 46.3 L170.2 47.9 L173.6 49.5 L177.0 51.0 L180.4 52.5 L183.8 54.0 L187.2 55.3 L190.6 56.6 L194.0 57.8 L197.4 59.0 L200.8 60.0 L204.2 60.9 L207.6 61.7 L211.0 62.4 L214.4 63.0 L217.8 63.4 L221.2 63.7 L224.6 63.9 L228.0 64.0 L231.4 63.9 L234.8 63.7 L238.2 63.4 L241.6 63.0 L245.0 62.4 L248.4 61.7 L251.8 60.9 L255.2 60.0 L258.6 59.0 L262.0 57.8 L265.4 56.6 L268.8 55.3 L272.2 54.0 L275.6 52.5 L279.0 51.0 L282.4 49.5 L285.8 47.9 L289.2 46.3 L292.6 44.6 L296.0 43.0\" class=\"accent\"/><path d=\"M24.0 131.0 L27.4 130.8 L30.8 130.1 L34.2 128.9 L37.6 127.4 L41.0 125.4 L44.4 123.2 L47.8 120.6 L51.2 117.9 L54.6 115.0 L58.0 112.0 L61.4 109.0 L64.8 106.1 L68.2 103.4 L71.6 100.8 L75.0 98.6 L78.4 96.6 L81.8 95.1 L85.2 93.9 L88.6 93.2 L92.0 93.0 L95.4 93.2 L98.8 93.9 L102.2 95.1 L105.6 96.6 L109.0 98.6 L112.4 100.8 L115.8 103.4 L119.2 106.1 L122.6 109.0 L126.0 112.0 L129.4 115.0 L132.8 117.9 L136.2 120.6 L139.6 123.2 L143.0 125.4 L146.4 127.4 L149.8 128.9 L153.2 130.1 L156.6 130.8 L160.0 131.0 L163.4 130.8 L166.8 130.1 L170.2 128.9 L173.6 127.4 L177.0 125.4 L180.4 123.2 L183.8 120.6 L187.2 117.9 L190.6 115.0 L194.0 112.0 L197.4 109.0 L200.8 106.1 L204.2 103.4 L207.6 100.8 L211.0 98.6 L214.4 96.6 L217.8 95.1 L221.2 93.9 L224.6 93.2 L228.0 93.0 L231.4 93.2 L234.8 93.9 L238.2 95.1 L241.6 96.6 L245.0 98.6 L248.4 100.8 L251.8 103.4 L255.2 106.1 L258.6 109.0 L262.0 112.0 L265.4 115.0 L268.8 117.9 L272.2 120.6 L275.6 123.2 L279.0 125.4 L282.4 127.4 L285.8 128.9 L289.2 130.1 L292.6 130.8 L296.0 131.0\" class=\"accent\"/><path d=\"M24 17L24 130\" class=\"dash\"/><path d=\"M160 17L160 130\" class=\"dash\"/><path d=\"M296 17L296 130\" class=\"dash\"/><text x=\"16\" y=\"22\" text-anchor=\"middle\" style=\"font-size:11.5px\">x</text><text x=\"15\" y=\"111\" text-anchor=\"middle\" style=\"font-size:11.5px\">U</text><text x=\"160\" y=\"145\" text-anchor=\"middle\" style=\"font-size:11.5px\">T/2</text>"
  ],
  [
   "Half-energy marker lies at A over root two",
   "mn_t_137",
   "Equal energy wallets at square-root-half displacement, not halfway.",
   "In ideal SHM, K=U=E/2 at |x|=A/√2.",
   "<path d=\"M23 81L296 81\"/><circle cx=\"23\" cy=\"81\" r=\"4\" class=\"head\"/><circle cx=\"296\" cy=\"81\" r=\"4\" class=\"head\"/><circle cx=\"63\" cy=\"81\" r=\"5\" class=\"fill-warn\"/><circle cx=\"256\" cy=\"81\" r=\"5\" class=\"fill-warn\"/><text x=\"23\" y=\"111\" text-anchor=\"middle\" style=\"font-size:11.5px\">−A</text><text x=\"296\" y=\"111\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"160\" y=\"69\" text-anchor=\"middle\" style=\"font-size:11.5px\">0</text><text x=\"64\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">K=U</text><text x=\"255\" y=\"57\" text-anchor=\"middle\" style=\"font-size:11.5px\">K=U</text>"
  ],
  [
   "Heavy mass and soft spring slow the clock",
   "mn_t_138",
   "Large m or small k means slower oscillation.",
   "Ideal spring–mass period T=2π√(m/k) and ω=√(k/m) for linear restoring force.",
   "<path d=\"M27 25V122H285\"/><path d=\"M27 76l17.25 -8 l17.25 16 l17.25 -16 l17.25 16 l17.25 -16 l17.25 16 l17.25 -16 l17.25 8\" class=\"accent\"/><rect x=\"165\" y=\"54\" width=\"74\" height=\"43\" rx=\"3\" class=\"fill-warn\"/><text x=\"202\" y=\"80\" text-anchor=\"middle\" style=\"font-size:11.5px\">m</text><circle cx=\"272\" cy=\"49\" r=\"26\"/><path d=\"M272 49L287.08 49\"/><path d=\"M272 49L272 29.24\" class=\"accent\"/><circle cx=\"272\" cy=\"49\" r=\"2\" class=\"head\"/><text x=\"151\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">spring k</text>"
  ],
  [
   "Series springs stretch in installments",
   "mn_t_139",
   "Same force, extension split; combo softer than either.",
   "For massless springs in series, 1/k_eq=1/k₁+1/k₂, hence k_eq=k₁k₂/(k₁+k₂).",
   "<path d=\"M21 22V126\"/><path d=\"M21 73l14.5 -8 l14.5 16 l14.5 -16 l14.5 16 l14.5 -16 l14.5 16 l14.5 -16 l14.5 8\" class=\"accent\"/><path d=\"M137 73l14 -8 l14 16 l14 -16 l14 16 l14 -16 l14 16 l14 -16 l14 8\" class=\"accent\"/><rect x=\"249\" y=\"59\" width=\"52\" height=\"30\" rx=\"3\" class=\"fill-soft\"/><text x=\"76\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">k₁</text><text x=\"193\" y=\"46\" text-anchor=\"middle\" style=\"font-size:11.5px\">k₂</text>"
  ],
  [
   "Parallel springs team up against the same stretch",
   "mn_t_140",
   "Equal extension, forces add.",
   "For parallel springs with the same extension, k_eq=k₁+k₂.",
   "<path d=\"M24 21V130\"/><path d=\"M24 51l24.125 -8 l24.125 16 l24.125 -16 l24.125 16 l24.125 -16 l24.125 16 l24.125 -16 l24.125 8\" class=\"accent\"/><path d=\"M24 107l24.125 -8 l24.125 16 l24.125 -16 l24.125 16 l24.125 -16 l24.125 16 l24.125 -16 l24.125 8\" class=\"accent\"/><rect x=\"217\" y=\"35\" width=\"71\" height=\"88\" rx=\"3\" class=\"fill-soft\"/><text x=\"248\" y=\"82\" text-anchor=\"middle\" style=\"font-size:11.5px\">mass</text><text x=\"112\" y=\"34\" text-anchor=\"middle\" style=\"font-size:11.5px\">k₁</text><text x=\"112\" y=\"140\" text-anchor=\"middle\" style=\"font-size:11.5px\">k₂</text>"
  ],
  [
   "Shorter piece of a uniform spring is stiffer",
   "mn_t_141",
   "Cut spring in two equal pieces, each half twice as stiff.",
   "For a uniform spring, stiffness scales inversely with active length. A cut piece of length l from original L has k_piece=k L/l.",
   "<path d=\"M24 43l34 -8 l34 16 l34 -16 l34 16 l34 -16 l34 16 l34 -16 l34 8\" class=\"accent\"/><path d=\"M24 107l16.25 -8 l16.25 16 l16.25 -16 l16.25 16 l16.25 -16 l16.25 16 l16.25 -16 l16.25 8\" class=\"accent\"/><path d=\"M165 107l16.25 -8 l16.25 16 l16.25 -16 l16.25 16 l16.25 -16 l16.25 16 l16.25 -16 l16.25 8\" class=\"accent\"/><text x=\"158\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">L, k</text><text x=\"85\" y=\"138\" text-anchor=\"middle\" style=\"font-size:11.5px\">L/2, 2k</text><text x=\"230\" y=\"138\" text-anchor=\"middle\" style=\"font-size:11.5px\">L/2, 2k</text>"
  ],
  [
   "Gravity shifts the spring parking spot",
   "mn_t_142",
   "Vertical spring ka equilibrium lower, small-oscillation clock unchanged.",
   "For ideal vertical spring, equilibrium stretch x₀=mg/k. About that point, period remains 2π√(m/k).",
   "<path d=\"M60 18H259\"/><path d=\"M61 62L260 62\" class=\"dash\"/><path d=\"M151 18l18 8l-18 8l18 8l-18 8l18 8l-18 8l18 8l-18 8l18 8l-18 8\" class=\"accent\"/><rect x=\"135\" y=\"98\" width=\"50\" height=\"26\" rx=\"3\" class=\"fill-soft\"/><path d=\"M236 64L236 101\" class=\"accent\"/><path d=\"M232.8 94.8L236 101L239.2 94.8\" class=\"accent\"/><text x=\"253\" y=\"85\" text-anchor=\"middle\" style=\"font-size:11.5px\">x₀</text>"
  ],
  [
   "Pendulum clock uses length and local gravity",
   "mn_t_143",
   "Longer pendulum slower; stronger g faster.",
   "Simple pendulum for small angles: T=2π√(L/g), with L from pivot to bob CM. Period is independent of bob mass in ideal model.",
   "<path d=\"M61 13L256 13\"/><path d=\"M158 13L121 121\"/><path d=\"M158 13L195 121\" class=\"dash\"/><circle cx=\"121\" cy=\"121\" r=\"11\" class=\"fill-soft\"/><circle cx=\"195\" cy=\"121\" r=\"11\" class=\"dash\"/><text x=\"102\" y=\"61\" text-anchor=\"middle\" style=\"font-size:11.5px\">L</text><path d=\"M257 43L257 91\" class=\"accent\"/><path d=\"M253.8 84.8L257 91L260.2 84.8\" class=\"accent\"/><text x=\"275\" y=\"52\" text-anchor=\"middle\" style=\"font-size:11.5px\">g</text>"
  ],
  [
   "Elevator pendulum sees effective gravity",
   "mn_t_144",
   "Upward acceleration makes the pendulum clock faster.",
   "For a vertically accelerating cabin, use g_eff=g+a for upward acceleration a and g−a for downward acceleration a<g. Ordinary pendulum restoring effect vanishes in ideal free fall.",
   "<rect x=\"84\" y=\"23\" width=\"151\" height=\"108\" rx=\"3\" class=\"fill-soft\"/><path d=\"M159 23L159 97\"/><circle cx=\"159\" cy=\"97\" r=\"10\" class=\"fill-soft\"/><path d=\"M265 104L265 36\" class=\"accent\"/><path d=\"M268.2 42.2L265 36L261.8 42.2\" class=\"accent\"/><text x=\"264\" y=\"24\" text-anchor=\"middle\" style=\"font-size:11.5px\">upward a</text>"
  ],
  [
   "Damping is a shrinking envelope",
   "mn_t_145",
   "Friction eats amplitude each swing; peaks step inward.",
   "For an underdamped linear oscillator, amplitude envelope decays exponentially; the damped angular frequency is below the undamped natural frequency.",
   "<path d=\"M25 75H301\"/><path d=\"M25.0 75.0 L27.8 64.8 L30.5 55.5 L33.3 47.5 L36.0 41.3 L38.8 36.9 L41.6 34.5 L44.3 34.2 L47.1 35.8 L49.8 39.2 L52.6 44.1 L55.4 50.4 L58.1 57.5 L60.9 65.1 L63.6 72.8 L66.4 80.3 L69.2 87.2 L71.9 93.2 L74.7 98.1 L77.4 101.7 L80.2 103.8 L83.0 104.5 L85.7 103.7 L88.5 101.6 L91.2 98.3 L94.0 94.1 L96.8 89.1 L99.5 83.7 L102.3 78.2 L105.0 72.7 L107.8 67.6 L110.6 63.0 L113.3 59.3 L116.1 56.4 L118.8 54.6 L121.6 53.8 L124.4 54.1 L127.1 55.3 L129.9 57.4 L132.6 60.3 L135.4 63.8 L138.2 67.6 L140.9 71.6 L143.7 75.6 L146.4 79.3 L149.2 82.7 L152.0 85.6 L154.7 87.9 L157.5 89.4 L160.2 90.2 L163.0 90.2 L165.8 89.5 L168.5 88.1 L171.3 86.2 L174.0 83.8 L176.8 81.2 L179.6 78.3 L182.3 75.4 L185.1 72.6 L187.8 70.1 L190.6 67.9 L193.4 66.1 L196.1 64.9 L198.9 64.2 L201.6 64.0 L204.4 64.4 L207.2 65.2 L209.9 66.5 L212.7 68.1 L215.4 70.0 L218.2 72.0 L221.0 74.1 L223.7 76.1 L226.5 78.0 L229.2 79.7 L232.0 81.0 L234.8 82.1 L237.5 82.7 L240.3 82.9 L243.0 82.8 L245.8 82.3 L248.6 81.4 L251.3 80.3 L254.1 79.0 L256.8 77.6 L259.6 76.1 L262.4 74.6 L265.1 73.2 L267.9 71.9 L270.6 70.9 L273.4 70.1 L276.2 69.6 L278.9 69.3 L281.7 69.3 L284.4 69.6 L287.2 70.2 L290.0 70.9 L292.7 71.8 L295.5 72.9 L298.2 73.9 L301.0 75.0\" class=\"accent\"/><path d=\"M25 27Q117 55 300 70M25 123Q117 95 300 80\" class=\"dash\"/><text x=\"241\" y=\"37\" text-anchor=\"middle\" style=\"font-size:11.5px\">envelope</text>"
  ],
  [
   "Swing push times the natural cycle",
   "mn_t_146",
   "Repeated pushes in rhythm build response; damping limits peak.",
   "A driven oscillator has a resonance peak near its natural frequency for weak damping. Stronger damping reduces and broadens the displacement-amplitude peak.",
   "<path d=\"M34 12V124H303\"/><text x=\"17\" y=\"19\" text-anchor=\"middle\" style=\"font-size:11.5px\">A</text><text x=\"302\" y=\"142\" text-anchor=\"middle\" style=\"font-size:11.5px\">drive f</text><path d=\"M35 118Q132 114 149 82Q155 38 161 20Q168 40 176 83Q200 114 301 120\" class=\"accent\"/><path d=\"M35 118Q91 114 120 85Q161 53 207 87Q249 115 301 119\"/><text x=\"225\" y=\"48\" text-anchor=\"middle\" style=\"font-size:11.5px\">damping lowers peak</text>"
  ]
 ]
};
