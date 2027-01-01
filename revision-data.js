// Original JEE Main study notes. Subject, unit, chapter, then [title, equations, recall cue].
const revisionBook = [
 [
  "Physics",
  1,
  "Units and measurements",
  [
   [
    "SI base quantities",
    [
     "\\mathrm{m,\\ kg,\\ s,\\ A,\\ K,\\ mol,\\ cd}"
    ],
    "Length, mass, time, current, temperature, amount aur luminous intensity independent base quantities hain. Derived units inke products ya ratios se bante hain."
   ],
   [
    "Units and scaling",
    [
     "Q=n_1u_1=n_2u_2",
     "\\frac{n_2}{n_1}=\\left(\\frac{M_1}{M_2}\\right)^a\\left(\\frac{L_1}{L_2}\\right)^b\\left(\\frac{T_1}{T_2}\\right)^c"
    ],
    "Dimension $M^aL^bT^c$ ke liye base unit sizes ka ratio lo. CGS se SI mein $1\\,\\mathrm{dyne}=10^{-5}\\,\\mathrm N$ aur $1\\,\\mathrm{erg}=10^{-7}\\,\\mathrm J$."
   ],
   [
    "Dimensional homogeneity",
    [
     "[F]=MLT^{-2}",
     "[E]=ML^2T^{-2}",
     "[P_{\\rm power}]=ML^2T^{-3}",
     "[p_{\\rm pressure}]=ML^{-1}T^{-2}"
    ],
    "Add hone wale terms ki dimensions same honi chahiye. Trig, log aur exponential ka argument dimensionless rakho. Method numerical factors ya signs nahi batata."
   ],
   [
    "Dimensional analysis",
    [
     "Q\\propto A^x B^y C^z",
     "[G]=M^{-1}L^3T^{-2}",
     "[h]=ML^2T^{-1}"
    ],
    "Har base quantity ke powers match karo. Angle aur strain dimensionless hain. Torque aur energy ki dimensions same hain, physical meaning alag hai."
   ],
   [
    "Least count and zero error",
    [
     "\\mathrm{LC}_{\\rm vernier}=\\lvert1\\,\\mathrm{MSD}-1\\,\\mathrm{VSD}\\rvert",
     "\\mathrm{LC}_{\\rm screw}=\\frac{\\text{pitch}}{\\text{circular divisions}}",
     "x=x_{\\rm read}-e_0"
    ],
    "Direct vernier mein main scale reading mein coincidence number times LC jodo. Zero error ko sign ke saath subtract karo."
   ],
   [
    "Accuracy and precision",
    [
     "\\bar x=\\frac1n\\sum x_i",
     "\\Delta x=\\frac1n\\sum\\lvert x_i-\\bar x\\rvert"
    ],
    "Precision repeated readings ka spread batati hai, accuracy true value se closeness. Repetition se systematic bias nahi hatta."
   ],
   [
    "Absolute and relative error",
    [
     "x=\\bar x\\pm\\Delta x",
     "\\epsilon_x=\\frac{\\Delta x}{\\lvert\\bar x\\rvert}",
     "\\%\\text{ error}=100\\epsilon_x"
    ],
    "Mean absolute error aur instrument uncertainty alag estimates ho sakte hain. Zero ke paas relative error unstable hota hai."
   ],
   [
    "Maximum propagated error",
    [
     "\\Delta(x\\pm y)\\le\\Delta x+\\Delta y",
     "z=Cx^ay^b\\Rightarrow\\epsilon_{z,\\max}\\simeq\\lvert a\\rvert\\epsilon_x+\\lvert b\\rvert\\epsilon_y"
    ],
    "Small independent bounds use karo. Same variable repeat ho toh pehle simplify karo. Subtraction mein relative error bahut badh sakta hai."
   ],
   [
    "Significant figures",
    [],
    "Leading zeros mat gino. Beech ke zeros aur decimal ke baad trailing zeros count karo. Product mein fewest significant figures, sum mein least precise decimal place rakho. Round end mein karo."
   ],
   [
    "Error types and rounding",
    [],
    "Random errors readings mein scatter dete hain. Systematic error calibration se sudhaaro. Exact midpoint par last retained digit even rakho."
   ]
  ]
 ],
 [
  "Physics",
  2,
  "Linear motion and vectors",
  [
   [
    "Displacement and path length",
    [
     "\\Delta\\vec r=\\vec r_f-\\vec r_i",
     "s=\\int\\lvert\\vec v\\rvert\\,dt\\ge\\lvert\\Delta\\vec r\\rvert"
    ],
    "Position chosen origin par depend karti hai. Direction reverse hote hi distance integral split karo."
   ],
   [
    "Average velocity and speed",
    [
     "\\vec v_{\\rm av}=\\frac{\\Delta\\vec r}{\\Delta t}",
     "v_{\\rm speed,av}=\\frac{s}{\\Delta t}",
     "v_{\\rm eq.dist}=\\frac{2v_1v_2}{v_1+v_2}"
    ],
    "Equal distances par harmonic mean, equal time intervals par arithmetic mean of speeds lo. Rest time bhi denominator mein aata hai."
   ],
   [
    "Kinematic graphs",
    [
     "\\vec v=\\frac{d\\vec r}{dt}",
     "\\vec a=\\frac{d\\vec v}{dt}",
     "\\Delta\\vec r=\\int\\vec v\\,dt",
     "\\Delta\\vec v=\\int\\vec a\\,dt"
    ],
    "Position graph ki tangent velocity deti hai. Velocity graph ka signed area displacement hai. Speed tab badhti hai jab $\\vec a\\cdot\\vec v>0$."
   ],
   [
    "Variable acceleration",
    [
     "a=v\\frac{dv}{dx}",
     "\\frac{v^2-u^2}{2}=\\int_{x_0}^{x}a(x)\\,dx",
     "t=\\int_u^v\\frac{dv}{a(v)}"
    ],
    "1D mein variable ke hisaab se derivative badlo. Turning point ke baad velocity ka sign dobara decide karo."
   ],
   [
    "Constant acceleration",
    [
     "v=u+at",
     "s=ut+\\tfrac12at^2",
     "v^2=u^2+2as",
     "s=\\tfrac12(u+v)t"
    ],
    "Signed displacement aur components use karo. Free fall mein upward positive liya toh $a=-g$."
   ],
   [
    "Nth interval",
    [
     "s_n=u\\Delta t+\\tfrac12a(2n-1)(\\Delta t)^2"
    ],
    "Equal intervals mein successive total displacements subtract karo. Rest se constant acceleration par ratio $1:3:5:\\ldots$."
   ],
   [
    "Vertical throw",
    [
     "t_{\\rm up}=\\frac ug",
     "H=\\frac{u^2}{2g}",
     "T_{\\rm return}=\\frac{2u}{g}",
     "t_1+t_2=\\frac{2u}{g}"
    ],
    "Same height par upward aur downward speed equal hai. Top par velocity zero hai, acceleration abhi bhi downward hai."
   ],
   [
    "Vector resolution",
    [
     "A_x=A\\cos\\theta,\\quad A_y=A\\sin\\theta",
     "R=\\sqrt{A^2+B^2+2AB\\cos\\phi}",
     "\\tan\\alpha=\\frac{B\\sin\\phi}{A+B\\cos\\phi}"
    ],
    "$\\phi$ vectors ke beech ka angle hai. Resultant ka angle A se lo aur components se quadrant check karo."
   ],
   [
    "Scalar and vector products",
    [
     "\\vec A\\cdot\\vec B=AB\\cos\\phi",
     "\\lvert\\vec A\\times\\vec B\\rvert=AB\\sin\\phi",
     "A_\\parallel=\\vec A\\cdot\\hat n"
    ],
    "Dot product se projection, cross product se oriented area milta hai. Order reverse karne par cross product ka sign badalta hai."
   ],
   [
    "Relative motion",
    [
     "\\vec r_{A/B}=\\vec r_A-\\vec r_B",
     "\\vec v_{A/B}=\\vec v_A-\\vec v_B",
     "\\vec a_{A/B}=\\vec a_A-\\vec a_B"
    ],
    "Nonrotating axes mein observer ki motion subtract karo. Rain aur umbrella mein apparent rain velocity dekho."
   ],
   [
    "Closest approach",
    [
     "t_*=-\\frac{\\vec r_0\\cdot\\vec v}{v^2}",
     "d_{\\min}=\\frac{\\lvert\\vec r_0\\times\\vec v\\rvert}{v}"
    ],
    "Constant nonzero relative velocity. Future ke liye $t_*<0$ ho toh minimum abhi hai. Interior minimum par separation velocity ke perpendicular hai."
   ],
   [
    "River crossing",
    [
     "t_{\\min}=\\frac du,\\quad x_{\\rm drift}=\\frac{vd}{u}",
     "t_{\\rm straight}=\\frac d{\\sqrt{u^2-v^2}},\\quad \\sin\\theta=\\frac vu"
    ],
    "Width d, boat speed u relative to water aur current v. Minimum time ke liye seedha across aim karo. Zero drift ke liye $u>v$ aur angle across se upstream lo."
   ],
   [
    "Inertial frames and uniform motion",
    [
     "x=x_0+vt,\\quad a=0",
     "x'=x-Vt,\\quad v'=v-V,\\quad a'=a",
     "v_{\\rm speed}=\\left\\lvert\\frac{d\\vec r}{dt}\\right\\rvert"
    ],
    "Common origin se constant velocity $V$ wale nonrotating frames mein time same hai."
   ]
  ]
 ],
 [
  "Physics",
  2,
  "Projectiles and circular motion",
  [
   [
    "Projectile components",
    [
     "x=u\\cos\\theta\\,t",
     "y=u\\sin\\theta\\,t-\\tfrac12gt^2",
     "v_y=u\\sin\\theta-gt",
     "v^2=u^2-2gy"
    ],
    "Air resistance ignore karke launch point origin lo. Horizontal velocity constant rehti hai."
   ],
   [
    "Trajectory and direction",
    [
     "y=x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta}",
     "\\tan\\phi=\\frac{v_y}{v_x}=\\frac{dy}{dx}"
    ],
    "Time eliminate karo. Highest point par slope zero hai, speed $u\\cos\\theta$ hai."
   ],
   [
    "Level ground results",
    [
     "T=\\frac{2u\\sin\\theta}{g}",
     "H=\\frac{u^2\\sin^2\\theta}{2g}",
     "R=\\frac{u^2\\sin2\\theta}{g}",
     "\\tan\\theta=\\frac{4H}{R}"
    ],
    "Same launch aur landing height par complementary angles same range dete hain. Maximum range $u^2/g$ at $45^\\circ$."
   ],
   [
    "Launch from height h",
    [
     "T=\\frac{u\\sin\\theta+\\sqrt{u^2\\sin^2\\theta+2gh}}g",
     "R=uT\\cos\\theta",
     "R_{\\max}=\\frac ug\\sqrt{u^2+2gh}"
    ],
    "Horizontal throw ke liye $\\theta=0$. Landing equation $y=-h$ mein positive time choose karo."
   ],
   [
    "Inclined target",
    [
     "T=\\frac{2u\\sin(\\theta-\\beta)}{g\\cos\\beta}",
     "R_{\\rm slope}=\\frac{2u^2\\cos\\theta\\sin(\\theta-\\beta)}{g\\cos^2\\beta}",
     "\\theta_{\\rm opt}=45^\\circ+\\frac\\beta2"
    ],
    "Launch aur incline angles horizontal se lo. Landing constraint $y=x\\tan\\beta$ hai. Downhill mein $\\beta$ negative lo."
   ],
   [
    "Angular motion",
    [
     "s=r\\theta",
     "\\omega=\\frac{d\\theta}{dt}=2\\pi f",
     "v=r\\omega",
     "T=\\frac{2\\pi}{\\omega}"
    ],
    "Angles radians mein rakho. Period relation uniform motion ke liye hai. Same rigid disc par angular speed common hai."
   ],
   [
    "Radial and tangential acceleration",
    [
     "a_r=\\frac{v^2}{r}=\\omega^2r",
     "a_t=\\frac{dv}{dt}=r\\alpha",
     "a=\\sqrt{a_r^2+a_t^2}",
     "\\rho=\\frac{v^2}{a_\\perp}"
    ],
    "Radial component direction badalta hai aur tangential component speed. Curved path par local radius of curvature $\\rho$ use karo."
   ],
   [
    "Maximum range from a height",
    [
     "\\tan\\theta_{\\rm opt}=\\frac{u}{\\sqrt{u^2+2gh}}",
     "R_{\\max}=\\frac{u}{g}\\sqrt{u^2+2gh}"
    ],
    "Launch point landing level se h upar hai. Height badhe toh optimum angle 45° se kam hota hai. Air drag ignore karo."
   ]
  ]
 ],
 [
  "Physics",
  3,
  "Newton’s laws and friction",
  [
   [
    "Inertia and force",
    [
     "\\sum\\vec F_{\\rm ext}=\\frac{d\\vec p}{dt}",
     "\\vec p=m\\vec v",
     "\\sum\\vec F=m\\vec a"
    ],
    "Inertial frame mein zero net force par velocity constant hai. Constant mass ke liye second form lagao."
   ],
   [
    "Impulse and conservation",
    [
     "\\vec J=\\int\\vec F_{\\rm net}\\,dt=\\Delta\\vec p",
     "\\vec F_{\\rm av}=\\frac{\\vec J}{\\Delta t}",
     "\\Delta\\vec P_{\\rm system}=\\vec J_{\\rm ext}"
    ],
    "Action aur reaction alag bodies par lagte hain. Jis direction mein external impulse negligible hai, usmein momentum conserve karo."
   ],
   [
    "Concurrent equilibrium",
    [
     "\\sum F_x=\\sum F_y=0",
     "\\frac{F_1}{\\sin\\theta_{23}}=\\frac{F_2}{\\sin\\theta_{31}}=\\frac{F_3}{\\sin\\theta_{12}}"
    ],
    "Lami theorem teen coplanar nonparallel concurrent forces ke equilibrium mein lagao. Denominator mein baaki do forces ka angle hai."
   ],
   [
    "Accelerating frames",
    [
     "\\vec F_{\\rm pseudo}=-m\\vec a_0",
     "\\vec g_{\\rm eff}=\\vec g-\\vec a_0",
     "N=m(g+a_y)"
    ],
    "Translating frame mein pseudo force acceleration ke opposite lagao. Lift mein upward acceleration positive hai. Free fall mein apparent weight zero hai."
   ],
   [
    "String constraints",
    [
     "L=\\text{constant}",
     "\\sum_i n_i v_i=0",
     "\\sum_i n_i a_i=0"
    ],
    "Straight variable segments ko signed coordinates mein likho, fixed geometry par differentiate karo. Ideal light string aur massless frictionless pulley mein tension same hai."
   ],
   [
    "Atwood machine",
    [
     "a=\\frac{m_2-m_1}{m_1+m_2}g",
     "T=\\frac{2m_1m_2g}{m_1+m_2}"
    ],
    "Ideal fixed pulley mein $m_2$ ka downward direction positive liya hai. Massive pulley mein tensions unequal ho sakti hain."
   ],
   [
    "Friction laws",
    [
     "0\\le f_s\\le\\mu_s N",
     "f_k=\\mu_k N",
     "\\tan\\phi=\\mu_s"
    ],
    "Static friction contact ki slip tendency rokne jitna adjust hota hai. Kinetic friction actual relative slip oppose karta hai. Normal force hamesha mg nahi hota."
   ],
   [
    "Rough incline",
    [
     "N=mg\\cos\\theta",
     "\\tan\\theta_{\\rm repose}=\\mu_s",
     "a_{\\rm down}=g(\\sin\\theta-\\mu_k\\cos\\theta)"
    ],
    "Sirf gravity aur contact ho, block neeche slide kar raha ho. Upar slide karte waqt gravity aur friction dono downhill hote hain."
   ],
   [
    "Oblique pull",
    [
     "N=mg-F\\sin\\theta",
     "F_{\\rm start}=\\frac{\\mu_s mg}{\\cos\\theta+\\mu_s\\sin\\theta}",
     "F_{\\min}=\\frac{\\mu_s mg}{\\sqrt{1+\\mu_s^2}}"
    ],
    "Horizontal floor se angle $\\theta$ par pull karo. Minimum force ke liye $\\tan\\theta=\\mu_s$. Downward push se normal badhta hai."
   ],
   [
    "Rolling resistance",
    [
     "F_{\\rm rr}\\simeq C_{\\rm rr}N",
     "\\tau_{\\rm rr}\\simeq Nb,\\quad C_{\\rm rr}\\simeq b/R"
    ],
    "Deformation se normal reaction ki line shift ho sakti hai. Pure rolling ki static friction aur dissipative rolling resistance alag effects hain."
   ],
   [
    "Momentum flux",
    [
     "F_{\\rm thrust}=\\dot m_{\\rm out}u_{\\rm rel}",
     "\\Delta v=u_{\\rm rel}\\ln\\frac{m_i}{m_f}"
    ],
    "Constant relative exhaust speed aur negligible external force mein ideal rocket result lagao. Exhaust aur rocket opposite directions mein jaate hain."
   ]
  ]
 ],
 [
  "Physics",
  3,
  "Circular dynamics",
  [
   [
    "Centripetal force",
    [
     "\\sum F_{\\rm inward}=\\frac{mv^2}{r}",
     "v_{\\max,\\rm flat}=\\sqrt{\\mu_srg}"
    ],
    "Centripetal force net inward component hai. Flat road par static friction hi turning karwati hai."
   ],
   [
    "Banked road",
    [
     "v_0=\\sqrt{rg\\tan\\theta}",
     "v_{\\max}^2=rg\\frac{\\tan\\theta+\\mu_s}{1-\\mu_s\\tan\\theta}",
     "v_{\\min}^2=rg\\frac{\\tan\\theta-\\mu_s}{1+\\mu_s\\tan\\theta}"
    ],
    "High speed par friction downhill hai. $\\tan\\theta\\le\\mu_s$ ho toh minimum zero. $\\mu_s\\tan\\theta\\ge1$ par ideal model mein finite upper bound nahi hai."
   ],
   [
    "Conical pendulum",
    [
     "T_s\\cos\\theta=mg",
     "T_s\\sin\\theta=m\\omega^2r",
     "r=l\\sin\\theta",
     "T_{\\rm period}=2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}"
    ],
    "Angle vertical se hai. Tension ka horizontal part centripetal force deta hai."
   ],
   [
    "Convex and concave roads",
    [
     "N_{\\rm crest}=m(g-v^2/R)",
     "N_{\\rm dip}=m(g+v^2/R)"
    ],
    "Crest par $N=0$ contact loss ki boundary hai. Dip par normal weight se bada hota hai."
   ]
  ]
 ],
 [
  "Physics",
  4,
  "Work, energy and power",
  [
   [
    "Work by force",
    [
     "W=\\vec F\\cdot\\Delta\\vec r=Fs\\cos\\theta",
     "W=\\int_A^B\\vec F\\cdot d\\vec r"
    ],
    "Constant force mein displacement lo. Variable force mein force versus position graph ka signed area lo. Force ke application point ko track karo."
   ],
   [
    "Kinetic energy and net work",
    [
     "K=\\frac12mv^2=\\frac{p^2}{2m}",
     "W_{\\rm net}=\\Delta K"
    ],
    "Har force ka signed work jodo. Uniform circular motion mein inward force instantaneous work nahi karta."
   ],
   [
    "Power and efficiency",
    [
     "P_{\\rm av}=\\frac W{\\Delta t}",
     "P=\\frac{dW}{dt}=\\vec F\\cdot\\vec v",
     "\\eta=\\frac{P_{\\rm useful}}{P_{\\rm in}}",
     "v^2=u^2+\\frac{2Pt}{m}"
    ],
    "Last equation constant net power par valid hai. Fixed engine power mein propulsive force speed ke saath girta hai."
   ],
   [
    "Conservative field",
    [
     "W_c=-\\Delta U",
     "F_x=-\\frac{dU}{dx}",
     "\\oint\\vec F_c\\cdot d\\vec r=0"
    ],
    "Potential graph ki negative slope force hai. Stationary point par positive curvature stable, negative unstable. Zero curvature par extra check karo."
   ],
   [
    "Mechanical energy",
    [
     "W_{\\rm nc}=\\Delta(K+U)",
     "U_g=mgh",
     "v=\\sqrt{\\frac{2(E-U)}m}"
    ],
    "Near Earth uniform g lo. Conservative 1D motion mein allowed region $U\\le E$ hai. Turning point par kinetic energy zero hoti hai."
   ],
   [
    "Spring work",
    [
     "F=-kx",
     "U=\\tfrac12kx^2",
     "W_{\\rm spring}=\\tfrac12k(x_i^2-x_f^2)"
    ],
    "Deformation natural length se measure karo. Slowly stretch karne par external work potential increase ke barabar hai."
   ],
   [
    "Friction and stopping",
    [
     "Q_{\\rm diss}=f_k s_{\\rm relative}",
     "d_{\\rm stop}=\\frac{u^2}{2\\mu_k g}"
    ],
    "Dono contacting surfaces ka relative sliding distance lo. Stopping result level rough surface par sirf friction ke liye hai."
   ],
   [
    "Vertical circle",
    [
     "v^2=u^2-2gr(1-\\cos\\theta)",
     "T=m\\left(\\frac{v^2}{r}+g\\cos\\theta\\right)"
    ],
    "Bottom speed u aur angle lowest radius se lo. String ke liye $T\\ge0$ aur inner track ke liye $N\\ge0$ check karo."
   ],
   [
    "Critical loop speeds",
    [
     "v_{\\rm top,min}=\\sqrt{gr}",
     "u_{\\rm bottom,min}=\\sqrt{5gr}",
     "T_{\\rm bottom,crit}=6mg"
    ],
    "String ya smooth inner track top par just slack hota hai. Rigid rod push kar sakti hai, isliye limiting bottom speed $2\\sqrt{gr}$ hai."
   ]
  ]
 ],
 [
  "Physics",
  4,
  "Collisions and momentum",
  [
   [
    "Restitution",
    [
     "e=\\frac{v_2-v_1}{u_1-u_2}",
     "m_1u_1+m_2u_2=m_1v_1+m_2v_2"
    ],
    "Line of impact ke along signed velocities lo. External impulse negligible rakho. Elastic mein $e=1$, perfectly inelastic normal motion mein $e=0$."
   ],
   [
    "General 1D collision",
    [
     "V=\\frac{m_1u_1+m_2u_2}{m_1+m_2}",
     "v_1=V-\\frac{em_2(u_1-u_2)}{m_1+m_2}",
     "v_2=V+\\frac{em_1(u_1-u_2)}{m_1+m_2}"
    ],
    "CM frame mein relative velocity reverse hokar e times ho jaati hai. Equal masses elastic collision mein velocities exchange karte hain."
   ],
   [
    "Energy loss and impulse",
    [
     "\\mu=\\frac{m_1m_2}{m_1+m_2}",
     "K_i-K_f=\\tfrac12\\mu(1-e^2)(u_1-u_2)^2",
     "J=\\mu(1+e)\\lvert u_1-u_2\\rvert"
    ],
    "Head-on collision ke liye reduced mass use karo. Sticking par kinetic energy loss maximum hota hai."
   ],
   [
    "Elastic stationary target",
    [
     "v_1=\\frac{m_1-m_2}{m_1+m_2}u_1",
     "v_2=\\frac{2m_1u_1}{m_1+m_2}",
     "\\frac{K_{2f}}{K_{1i}}=\\frac{4m_1m_2}{(m_1+m_2)^2}"
    ],
    "1D elastic hit mein lighter projectile heavier target se rebound karta hai. Matching masses par full transfer hota hai."
   ],
   [
    "Oblique impacts",
    [
     "v_{1t}=u_{1t},\\quad v_{2t}=u_{2t}",
     "v_{2n}-v_{1n}=e(u_{1n}-u_{2n})"
    ],
    "Smooth spheres mein impulse sirf common normal par hai. Equal masses, stationary target aur elastic hit mein dono nonzero final velocities perpendicular hain."
   ],
   [
    "Repeated bounce",
    [
     "h_n=e^{2n}h_0",
     "s_\\infty=h_0\\frac{1+e^2}{1-e^2}",
     "t_\\infty=\\sqrt{\\frac{2h_0}{g}}\\frac{1+e}{1-e}"
    ],
    "Rest se drop, fixed floor aur constant $0\\le e<1$. Flight times ka ratio e aur heights ka ratio $e^2$ hai."
   ]
  ]
 ],
 [
  "Physics",
  5,
  "Centre of mass and rotation",
  [
   [
    "Centre of mass",
    [
     "\\vec R=\\frac{\\sum m_i\\vec r_i}{M}=\\frac1M\\int\\vec r\\,dm",
     "m_1r_1=m_2r_2"
    ],
    "Two particles mein distances CM se lo. Holes ko negative mass maan kar subtract karo."
   ],
   [
    "CM motion",
    [
     "M\\vec V=\\vec P",
     "M\\vec A=\\sum\\vec F_{\\rm ext}",
     "K=\\tfrac12MV^2+K_{\\rm CM\\ frame}"
    ],
    "Internal forces CM motion nahi badalte. Explosion mein fragments ka CM original external trajectory follow karta hai."
   ],
   [
    "Uniform curved bodies",
    [
     "y_{\\rm arc}=R\\frac{\\sin\\alpha}{\\alpha}",
     "y_{\\rm sector}=\\frac{2R\\sin\\alpha}{3\\alpha}",
     "y_{\\rm shell}=\\frac R2,\\quad y_{\\rm solid}=\\frac{3R}{8}"
    ],
    "Arc aur sector ka total angle $2\\alpha$ radians hai. Last pair hollow aur solid hemisphere ka hai. Centre se symmetry axis par distance lo."
   ],
   [
    "Torque and couple",
    [
     "\\vec\\tau=\\vec r\\times\\vec F",
     "\\tau=Fr_\\perp",
     "\\tau_{\\rm couple}=Fd"
    ],
    "Lever arm pivot se force line ki perpendicular distance hai. Couple mein equal opposite forces ka separation d lo."
   ],
   [
    "Rigid equilibrium",
    [
     "\\sum\\vec F=0,\\quad\\sum\\vec\\tau=0",
     "x_{\\rm support}=\\frac{\\sum W_ix_i}{\\sum W_i}"
    ],
    "Unknown reaction hatane ke liye uske point par torque lo. Sirf gravity load ho toh toppling boundary par weight line support edge se guzarti hai."
   ],
   [
    "Angular momentum",
    [
     "\\vec L=\\vec r\\times\\vec p",
     "L=mvr_\\perp",
     "\\vec\\tau_{\\rm ext}=\\frac{d\\vec L}{dt}",
     "\\Delta\\vec L=\\int\\vec\\tau\\,dt"
    ],
    "Fixed inertial origin ya CM lo. Pivot collision mein impulsive torque zero ho toh angular momentum conserve hota hai."
   ],
   [
    "Fixed axis dynamics",
    [
     "L_z=I_z\\omega",
     "\\tau_z=I_z\\alpha",
     "I_1\\omega_1=I_2\\omega_2"
    ],
    "Torque equation constant I ke liye hai. Last relation zero external axial torque par hai, kinetic energy badal sakti hai."
   ],
   [
    "Constant angular acceleration",
    [
     "\\omega=\\omega_0+\\alpha t",
     "\\Delta\\theta=\\omega_0t+\\tfrac12\\alpha t^2",
     "\\omega^2=\\omega_0^2+2\\alpha\\Delta\\theta"
    ],
    "Fixed axis par linear kinematics mein $s,v,a$ ko $\\theta,\\omega,\\alpha$ se replace karo."
   ],
   [
    "Rotational energy",
    [
     "K=\\tfrac12I\\omega^2=\\frac{L_z^2}{2I}",
     "W=\\int\\tau_z\\,d\\theta",
     "P=\\tau_z\\omega"
    ],
    "Fixed axis lo. Inertia kam hone par fixed angular momentum ki energy badhti hai."
   ],
   [
    "Moment of inertia",
    [
     "I=\\sum m_ir_{\\perp i}^2=\\int r_\\perp^2dm",
     "k_g=\\sqrt{I/M}"
    ],
    "Radius of gyration equivalent distance hai. Axis se door mass ko square weighting milti hai."
   ],
   [
    "Axis theorems",
    [
     "I=I_{\\rm CM}+Md^2",
     "I_z=I_x+I_y"
    ],
    "Parallel axes ke beech distance d hai. Perpendicular theorem sirf planar lamina mein same point se passing axes par lagao."
   ],
   [
    "Rod and rectangular plate",
    [
     "I_{\\rm rod,mid}=\\frac{ML^2}{12}",
     "I_{\\rm rod,end}=\\frac{ML^2}3",
     "I_{\\rm plate}=\\frac{M(a^2+b^2)}{12}"
    ],
    "Uniform thin rod par transverse axis. Rectangle par central normal axis hai."
   ],
   [
    "Ring, disc and annulus",
    [
     "I_{\\rm ring}=MR^2",
     "I_{\\rm disc}=\\tfrac12MR^2",
     "I_{\\rm annulus}=\\tfrac12M(R_1^2+R_2^2)"
    ],
    "Central normal axis par values hain. In teen uniform bodies ki diameter axis ke liye half karo."
   ],
   [
    "Sphere and cylinder",
    [
     "I_{\\rm solid\\ sphere}=\\tfrac25MR^2",
     "I_{\\rm shell}=\\tfrac23MR^2",
     "I_{\\rm cylinder,\\perp}=\\frac{M(3R^2+L^2)}{12}"
    ],
    "Sphere ki diameter aur solid cylinder ki central transverse axis lo. Cylinder ki own axis par disc result hai."
   ],
   [
    "Pure rolling",
    [
     "v_C=R\\omega,\\quad a_C=R\\alpha",
     "K=\\tfrac12Mv_C^2+\\tfrac12I_C\\omega^2",
     "v_{\\rm top}=2v_C"
    ],
    "Stationary ground par no slip mein contact point ki instantaneous velocity zero hai, acceleration generally zero nahi."
   ],
   [
    "Rolling down incline",
    [
     "\\beta=\\frac{I_C}{MR^2}",
     "a=\\frac{g\\sin\\theta}{1+\\beta}",
     "f_s=\\beta Ma",
     "v=\\sqrt{\\frac{2gh}{1+\\beta}}"
    ],
    "Rest se pure rolling mein friction uphill hoti hai. Check $\\mu_s\\ge\\beta\\tan\\theta/(1+\\beta)$."
   ],
   [
    "Massive pulley",
    [
     "(T_2-T_1)R=I\\alpha",
     "a=\\frac{(m_2-m_1)g}{m_1+m_2+I/R^2}"
    ],
    "Atwood setup mein axle friction negligible aur string no slip ho. Rotational inertia effective mass add karti hai."
   ],
   [
    "Rigid body point velocity",
    [
     "\\vec v_P=\\vec v_C+\\vec\\omega\\times\\vec r_{P/C}",
     "\\vec a_P=\\vec a_C+\\vec\\alpha\\times\\vec r_{P/C}+\\vec\\omega\\times(\\vec\\omega\\times\\vec r_{P/C})"
    ],
    "Centre ki translation aur relative rotation ke vectors jodo. Rolling contact point ka instantaneous speed zero ho sakta hai jab acceleration nonzero ho."
   ]
  ]
 ],
 [
  "Physics",
  6,
  "Gravitation",
  [
   [
    "Universal gravitation",
    [
     "F=\\frac{Gm_1m_2}{r^2}",
     "\\vec g=-\\frac{GM}{r^2}\\hat r",
     "g_0=\\frac{GM}{R^2}=\\frac{4\\pi G\\bar\\rho R}{3}"
    ],
    "Point masses ya spherical body ke exterior mein inverse square law lagao. Fields vectorially jodo."
   ],
   [
    "Height and depth",
    [
     "g_h=g_0\\left(\\frac{R}{R+h}\\right)^2\\simeq g_0(1-2h/R)",
     "g_d=g_0(1-d/R)"
    ],
    "Approximation $h\\ll R$ ke liye hai. Depth result uniform density par hai."
   ],
   [
    "Potential and energy",
    [
     "V=-\\sum_i\\frac{Gm_i}{r_i}",
     "U=mV",
     "U_{\\rm system}=-\\sum_{i<j}\\frac{Gm_im_j}{r_{ij}}",
     "g_r=-\\frac{dV}{dr}"
    ],
    "Infinity par potential zero lo. Pair energy mein double counting mat karo."
   ],
   [
    "Spherical shell and solid sphere",
    [
     "g_{\\rm shell,in}=0,\\quad V_{\\rm shell,in}=-GM/R",
     "g_{\\rm solid,in}=\\frac{GMr}{R^3}",
     "V_{\\rm solid,in}=-\\frac{GM(3R^2-r^2)}{2R^3}"
    ],
    "Uniform bodies ke interior mein r centre se lo. Shell ke andar field zero hote hue bhi potential negative hai."
   ],
   [
    "Escape speed",
    [
     "v_e=\\sqrt{-2V}=\\sqrt{\\frac{2GM}{r}}",
     "v_e(R)=\\sqrt{2g_0R}"
    ],
    "Air drag aur rotation ignore karo. Minimum escape par total energy zero hai. Point mass expression exterior ke liye hai."
   ],
   [
    "Circular orbit",
    [
     "v_o=\\sqrt{\\frac{GM}{r}}=\\frac{v_e}{\\sqrt2}",
     "T=2\\pi\\sqrt{\\frac{r^3}{GM}}",
     "r=R+h"
    ],
    "Satellite free fall mein hai. Geostationary orbit circular, equatorial aur eastward hai, period one sidereal day."
   ],
   [
    "Satellite energy",
    [
     "K=\\frac{GMm}{2r}",
     "U=-2K",
     "E=-\\frac{GMm}{2r}",
     "\\Delta E=\\frac{GMm}{2}\\left(\\frac1{r_1}-\\frac1{r_2}\\right)"
    ],
    "Higher circular orbit mein speed ghatti hai, total energy badhti hai. Binding energy $-E$ hai."
   ],
   [
    "Kepler’s laws",
    [
     "\\frac{dA}{dt}=\\frac{L}{2m}",
     "r_pv_p=r_av_a",
     "T^2=\\frac{4\\pi^2a^3}{G(M+m)}"
    ],
    "Fixed central body ke liye $L=mr^2\\dot\\theta$ lo. Equal times mein equal areas sweep hote hain. Third law mein a relative orbit ka semi-major axis hai."
   ],
   [
    "Elliptical orbit",
    [
     "v^2=GM\\left(\\frac2r-\\frac1a\\right)",
     "E=-\\frac{GMm}{2a}",
     "r_{p,a}=a(1\\mp e)"
    ],
    "Small satellite approximation mein closest point par speed maximum hai. Circular case mein $a=r$."
   ],
   [
    "Orbit insertion",
    [
     "\\Delta E=GMm\\left(\\frac1R-\\frac1{2r}\\right)",
     "L=m\\sqrt{GMr}"
    ],
    "Nonrotating planet ki surface par rest se circular orbit tak total energy change lo. Air resistance ignore karo."
   ]
  ]
 ],
 [
  "Physics",
  7,
  "Elasticity and fluid mechanics",
  [
   [
    "Stress and strain",
    [
     "\\sigma=\\frac{F_\\perp}{A}",
     "\\epsilon=\\frac{\\Delta L}{L}",
     "Y=\\frac{\\sigma}{\\epsilon}",
     "\\Delta L=\\frac{FL}{AY}"
    ],
    "Hooke law proportional limit tak hai. Elastic limit tak unloading par shape recover hoti hai. Plastic deformation permanent hai."
   ],
   [
    "Bulk and shear moduli",
    [
     "B=-\\frac{\\Delta p}{\\Delta V/V}",
     "\\kappa=\\frac1B",
     "G_s=\\frac{F_\\parallel/A}{\\Delta x/L}"
    ],
    "Compression par volume ghatti hai. Small shear angle mein strain $\\Delta x/L$ hai."
   ],
   [
    "Poisson ratio",
    [
     "\\nu=-\\frac{\\epsilon_{\\rm lateral}}{\\epsilon_{\\rm axial}}",
     "Y=2G_s(1+\\nu)=3B(1-2\\nu)"
    ],
    "Isotropic linear material ke liye relation hai. Small volume strain axial aur dono lateral strains ka sum hai."
   ],
   [
    "Elastic energy",
    [
     "k_{\\rm wire}=\\frac{YA}{L}",
     "U=\\frac12F\\Delta L",
     "\\frac UV=\\frac12\\sigma\\epsilon=\\frac{\\sigma^2}{2Y}"
    ],
    "Stress–strain graph ka area work per volume hai. Linear loading par triangle area lo."
   ],
   [
    "Hydrostatic pressure",
    [
     "p=p_0+\\rho gh",
     "\\frac{dp}{dz}=-\\rho g",
     "\\frac{F_1}{A_1}=\\frac{F_2}{A_2}",
     "A_1x_1=A_2x_2"
    ],
    "Gauge pressure se atmospheric part hatao. Pascal law ka pressure increment transmit hota hai. Ideal hydraulic lift mein force gain ke saath distance loss hai."
   ],
   [
    "Buoyancy",
    [
     "F_B=\\rho_f gV_{\\rm displaced}",
     "\\frac{V_{\\rm submerged}}{V}=\\frac{\\bar\\rho_b}{\\rho_f}",
     "W_{\\rm apparent}=mg-F_B"
    ],
    "Floating equilibrium mein displaced fluid ka weight body ke weight jitna hai."
   ],
   [
    "Accelerated liquid",
    [
     "\\nabla p=\\rho(\\vec g-\\vec a_0)",
     "\\tan\\theta=\\frac{a_h}{g}"
    ],
    "Horizontal acceleration mein surface opposite side par upar uthta hai. Free surface effective gravity ke perpendicular hai."
   ],
   [
    "Continuity",
    [
     "\\dot m=\\rho Av",
     "Q=Av",
     "A_1v_1=A_2v_2"
    ],
    "Steady flow mein mass flux constant hai. Incompressible flow mein narrower pipe par speed badhti hai."
   ],
   [
    "Bernoulli equation",
    [
     "p+\\tfrac12\\rho v^2+\\rho gz=\\text{constant}",
     "v_{\\rm efflux}=\\sqrt{2gh}",
     "v_1=\\sqrt{\\frac{2(p_1-p_2)}{\\rho[(A_1/A_2)^2-1]}}"
    ],
    "Ideal steady incompressible flow mein streamline follow karo. Torricelli ke liye large open tank, Venturi ke liye horizontal tube lo."
   ],
   [
    "Viscosity and capillary flow",
    [
     "\\lvert F\\rvert=\\eta A\\left\\lvert\\frac{dv}{dy}\\right\\rvert",
     "Q=\\frac{\\pi R^4\\Delta p}{8\\eta L}"
    ],
    "Newtonian fluid adjacent layers ki slip oppose karta hai. Poiseuille law long circular pipe mein steady laminar flow ke liye hai."
   ],
   [
    "Stokes drag and terminal speed",
    [
     "F_D=6\\pi\\eta rv",
     "v_t=\\frac{2r^2(\\rho_s-\\rho_f)g}{9\\eta}"
    ],
    "Small Reynolds number par sphere ka terminal speed drag, weight aur buoyancy balance se milta hai. Downward positive hai."
   ],
   [
    "Reynolds number",
    [
     "\\mathrm{Re}=\\frac{\\rho vD}{\\eta}",
     "v_c=\\frac{\\mathrm{Re}_c\\eta}{\\rho D}"
    ],
    "Inertia versus viscous effect compare karo. Low Re laminar flow favour karta hai. Transition threshold geometry par depend karta hai."
   ],
   [
    "Surface tension and work",
    [
     "S=F/l",
     "W=S\\Delta A",
     "F_{\\rm film}=2Sl"
    ],
    "Surface energy actual total area se nikalo. Soap film mein do exposed surfaces hain."
   ],
   [
    "Laplace pressure",
    [
     "\\Delta p=S\\left(\\frac1{R_1}+\\frac1{R_2}\\right)",
     "\\Delta p_{\\rm drop}=\\frac{2S}R",
     "\\Delta p_{\\rm soap}=\\frac{4S}R"
    ],
    "Single interface mein do principal curvatures jodo. Liquid ke andar air bubble bhi single interface hai."
   ],
   [
    "Drop splitting",
    [
     "R=n^{1/3}r",
     "\\Delta U=4\\pi SR^2(n^{1/3}-1)"
    ],
    "One drop ko n equal drops mein baantne par volume conserve karo. Coalescence par surface energy release hoti hai."
   ],
   [
    "Capillarity",
    [
     "h=\\frac{2S\\cos\\theta}{\\rho gr}",
     "2\\pi r S\\cos\\theta=\\pi r^2h\\rho g"
    ],
    "Contact angle liquid ke andar measure karo. Obtuse angle par depression hota hai. Meniscus volume neglect kiya hai."
   ]
  ]
 ],
 [
  "Physics",
  7,
  "Thermal expansion and heat",
  [
   [
    "Temperature scales",
    [
     "\\frac{T_C}{100}=\\frac{T_F-32}{180}=\\frac{T_K-273.15}{100}",
     "\\Delta T_K=\\Delta T_C"
    ],
    "Gas laws aur radiation mein absolute temperature Kelvin mein lo. Celsius aur Kelvin ke temperature differences equal hain."
   ],
   [
    "Thermal expansion",
    [
     "\\Delta L=\\alpha L\\Delta T",
     "\\Delta A\\simeq2\\alpha A\\Delta T",
     "\\Delta V\\simeq3\\alpha V\\Delta T",
     "\\rho'=\\frac{\\rho}{1+\\gamma_V\\Delta T}"
    ],
    "Small isotropic expansion mein hole bhi expand hota hai. Water ki density near $4^\\circ\\mathrm C$ maximum hai."
   ],
   [
    "Constrained expansion",
    [
     "\\lvert\\sigma\\rvert=Y\\alpha\\lvert\\Delta T\\rvert",
     "\\gamma_{\\rm apparent}=\\gamma_{\\rm liquid}-\\gamma_{\\rm vessel}"
    ],
    "Fully fixed rod ko heat karne par compression hota hai. Overflow mein vessel ka expansion subtract karo."
   ],
   [
    "Heat capacity and latent heat",
    [
     "C=\\frac{\\delta Q}{dT}",
     "Q=mc\\Delta T",
     "Q_{\\rm phase}=mL",
     "m_{\\rm water,eq}=\\frac{C_{\\rm body}}{c_w}"
    ],
    "Constant specific heat aur no phase change par first heat result use karo. Phase change mein heat absorb ho sakti hai bina temperature rise ke."
   ],
   [
    "Calorimetry",
    [
     "\\sum Q_i=0",
     "T_f=\\frac{\\sum m_ic_iT_i}{\\sum m_ic_i}"
    ],
    "Isolated mixture mein heating positive lo. Weighted mean sirf no phase change aur constant heat capacities ke liye hai. Container bhi include karo."
   ],
   [
    "Heat conduction",
    [
     "\\dot Q=-kA\\frac{dT}{dx}",
     "R_{\\rm th}=\\frac{L}{kA}",
     "\\dot Q=\\frac{\\Delta T}{R_{\\rm th}}"
    ],
    "Steady slab mein series thermal resistances jodo. Parallel paths mein conductances jodo. Junction par incoming aur outgoing rates equal hain."
   ],
   [
    "Convection and cooling",
    [
     "\\dot Q_{\\rm loss}=hA(T-T_s)",
     "T-T_s=(T_0-T_s)e^{-t/\\tau}",
     "\\tau=\\frac{mc}{hA}"
    ],
    "Convection mein bulk fluid heat transport karta hai. Newton cooling model constant surroundings, nearly uniform body temperature aur constant effective h par lagao."
   ],
   [
    "Radiation and Wien law",
    [
     "P_{\\rm net}=\\epsilon\\sigma A(T^4-T_s^4)",
     "\\lambda_{\\max}T=b",
     "b\\simeq2.898\\times10^{-3}\\,\\mathrm{m\\,K}"
    ],
    "Large black surroundings mein net radiation lo. Black body ke liye $\\epsilon=1$. Equilibrium par spectral emissivity aur absorptivity equal hain."
   ]
  ]
 ],
 [
  "Physics",
  8,
  "Thermodynamics",
  [
   [
    "Zeroth law and state functions",
    [],
    "Do systems agar separately teesre system ke saath thermal equilibrium mein hain, toh mutual equilibrium mein bhi hain. Internal energy state function hai, heat aur work path functions hain."
   ],
   [
    "First law",
    [
     "Q=\\Delta U+W_{\\rm by}",
     "W_{\\rm by}=\\int p_{\\rm ext}\\,dV",
     "W_{\\rm on}=-W_{\\rm by}"
    ],
    "Physics convention mein gas ko di gayi heat positive hai. Expansion ka work positive hai. Quasistatic process mein gas pressure graph ka area lo."
   ],
   [
    "Ideal gas energy",
    [
     "\\Delta U=nC_V\\Delta T",
     "C_P-C_V=R",
     "\\gamma=\\frac{C_P}{C_V}",
     "C_V=\\frac R{\\gamma-1}"
    ],
    "Molar heat capacities constant lo. Ideal gas ki internal energy sirf temperature se badalti hai."
   ],
   [
    "Isochoric and isobaric",
    [
     "V=\\text{const}\\Rightarrow W=0,\\ Q=nC_V\\Delta T",
     "p=\\text{const}\\Rightarrow W=p\\Delta V=nR\\Delta T,\\ Q=nC_P\\Delta T"
    ],
    "p–V graph par vertical line isochoric aur horizontal line isobaric hai."
   ],
   [
    "Isothermal ideal gas",
    [
     "pV=\\text{const}",
     "\\Delta U=0",
     "Q=W=nRT\\ln\\frac{V_f}{V_i}=nRT\\ln\\frac{p_i}{p_f}"
    ],
    "Log formula reversible change ke liye hai. Compression par gas se heat bahar jaati hai."
   ],
   [
    "Adiabatic ideal gas",
    [
     "Q=0",
     "pV^\\gamma=\\text{const}",
     "TV^{\\gamma-1}=\\text{const}",
     "T^\\gamma p^{1-\\gamma}=\\text{const}"
    ],
    "Ye power laws reversible adiabatic process mein constant gamma ke liye hain."
   ],
   [
    "Adiabatic work",
    [
     "W=nC_V(T_i-T_f)=\\frac{p_iV_i-p_fV_f}{\\gamma-1}",
     "\\left(\\frac{dp}{dV}\\right)_S=-\\frac{\\gamma p}{V}"
    ],
    "Expansion mein gas cool hoti hai. Same state par reversible adiabat, isotherm se steeper hai."
   ],
   [
    "Polytropic path",
    [
     "pV^s=\\text{const}",
     "W=\\frac{p_fV_f-p_iV_i}{1-s}",
     "C_{\\rm path}=C_V+\\frac R{1-s}"
    ],
    "Quasistatic ideal gas aur $s\\ne1$ lo. $s=1$ par isothermal log formula lagao."
   ],
   [
    "Cycles and engines",
    [
     "\\Delta U_{\\rm cycle}=0",
     "W_{\\rm net}=Q_H-Q_C",
     "\\eta=1-\\frac{Q_C}{Q_H}",
     "\\eta_{\\rm Carnot}=1-\\frac{T_C}{T_H}"
    ],
    "Heat magnitudes positive lo. Clockwise p–V loop ka enclosed area net work hai. Carnot limit reversible engine ki hai."
   ],
   [
    "Refrigerator and heat pump",
    [
     "\\mathrm{COP}_R=\\frac{Q_C}{W_{\\rm in}}\\le\\frac{T_C}{T_H-T_C}",
     "\\mathrm{COP}_{HP}=\\mathrm{COP}_R+1"
    ],
    "Cooling mein cold reservoir se removed heat useful hai. Heat pump mein hot side delivery useful hai."
   ],
   [
    "Second law and entropy",
    [
     "\\Delta S=\\int\\frac{\\delta Q_{\\rm rev}}T",
     "\\Delta S_{\\rm universe}\\ge0",
     "\\Delta S_{\\rm gas}=nC_V\\ln\\frac{T_f}{T_i}+nR\\ln\\frac{V_f}{V_i}"
    ],
    "Reversible change mein universe ka entropy change zero hai. Insulated free expansion of ideal gas mein $Q=W=\\Delta U=0$ phir bhi entropy badhti hai."
   ]
  ]
 ],
 [
  "Physics",
  9,
  "Kinetic theory of gases",
  [
   [
    "Equation of state",
    [
     "pV=nRT=Nk_BT",
     "N=nN_A,\\quad R=N_Ak_B",
     "\\rho=\\frac{pM}{RT}",
     "N_A=6.02214076\\times10^{23}\\,\\mathrm{mol^{-1}}"
    ],
    "M molar mass hai aur m single molecule mass hai. Ideal molecules ka volume aur collision ke beech interactions neglect karo."
   ],
   [
    "Molecular pressure",
    [
     "p=\\tfrac13\\rho\\langle v^2\\rangle",
     "pV=\\tfrac23K_{\\rm translational}",
     "\\langle v_x^2\\rangle=\\tfrac13\\langle v^2\\rangle"
    ],
    "Random isotropic motion mein elastic wall collisions ka momentum transfer pressure deta hai."
   ],
   [
    "Thermal speeds",
    [
     "v_{\\rm mp}=\\sqrt{\\frac{2RT}{M}}",
     "\\bar v=\\sqrt{\\frac{8RT}{\\pi M}}",
     "v_{\\rm rms}=\\sqrt{\\frac{3RT}{M}}=\\sqrt{\\frac{3p}{\\rho}}"
    ],
    "Maxwell distribution mein most probable speed sabse chhoti aur RMS sabse badi hai. SI mein M kg/mol lo."
   ],
   [
    "Equipartition",
    [
     "\\langle K_{\\rm tr}\\rangle=\\tfrac32k_BT",
     "U=\\tfrac f2nRT",
     "C_V=\\tfrac f2R",
     "C_P=\\tfrac{f+2}2R",
     "\\gamma=1+\\tfrac2f"
    ],
    "Har active quadratic term ko $\\tfrac12k_BT$ per molecule milta hai. Equal T par translational energy same hai, speed mass dependent hai."
   ],
   [
    "Degrees of freedom",
    [
     "f_{\\rm mono}=3,\\quad f_{\\rm linear}=5,\\quad f_{\\rm nonlinear}=6"
    ],
    "Rigid molecules ke liye translation aur rotation gino. Har fully active vibrational mode do quadratic terms add karta hai."
   ],
   [
    "Gas mixtures",
    [
     "p=\\sum p_i",
     "p_i=x_ip",
     "M_{\\rm mix}=\\sum x_iM_i",
     "\\gamma_{\\rm mix}=\\frac{\\sum n_iC_{P,i}}{\\sum n_iC_{V,i}}"
    ],
    "Ideal mixture mein partial pressure mole fraction se milta hai. Gamma ka simple mean mat lo."
   ],
   [
    "Mean free path",
    [
     "\\lambda=\\frac1{\\sqrt2\\pi d^2(N/V)}=\\frac{k_BT}{\\sqrt2\\pi d^2p}",
     "\\tau_{\\rm coll}\\simeq\\lambda/\\bar v"
    ],
    "Hard sphere diameter d lo. Fixed T par pressure badhne se collisions frequent hote hain."
   ]
  ]
 ],
 [
  "Physics",
  10,
  "Simple harmonic motion",
  [
   [
    "Period and phase",
    [
     "x(t+T)=x(t)",
     "f=\\frac1T,\\quad\\omega=2\\pi f",
     "x=A\\cos(\\omega t+\\phi)",
     "\\Delta\\phi=\\omega\\Delta t"
    ],
    "Periodic motion tab SHM hai jab restoring acceleration displacement ke proportional aur opposite ho. Sine ya cosine initial phase se choose karo."
   ],
   [
    "Equation and initial conditions",
    [
     "\\ddot x+\\omega^2x=0",
     "v=-A\\omega\\sin(\\omega t+\\phi)",
     "a=-\\omega^2x",
     "A=\\sqrt{x_0^2+v_0^2/\\omega^2}",
     "\\tan\\phi=-\\frac{v_0}{\\omega x_0}"
    ],
    "Phase quadrant ke liye initial position aur velocity dono ke signs dekho. Displacement equilibrium se lo."
   ],
   [
    "Speed and extrema",
    [
     "v=\\pm\\omega\\sqrt{A^2-x^2}",
     "v_{\\max}=\\omega A",
     "a_{\\max}=\\omega^2 A",
     "\\bar v_{\\rm speed}=\\frac{4A}T"
    ],
    "Mean position par speed maximum aur acceleration zero. Extreme par velocity zero aur acceleration magnitude maximum hai."
   ],
   [
    "Travel time",
    [
     "\\Delta t=\\frac1\\omega\\left\\lvert\\sin^{-1}\\frac{x_2}{A}-\\sin^{-1}\\frac{x_1}{A}\\right\\rvert"
    ],
    "Bina turning point wala segment lo. Mean se $A/2$ tak $T/12$, phir A tak $T/6$ lagta hai."
   ],
   [
    "Spring oscillator",
    [
     "F=-kx",
     "T=2\\pi\\sqrt{\\frac mk}",
     "x_{\\rm eq}=\\frac{mg}{k}",
     "T=2\\pi\\sqrt{\\frac{x_{\\rm eq}}g}"
    ],
    "Vertical spring mein gravity equilibrium shift karti hai. Last pair static extension ke liye hai."
   ],
   [
    "Spring networks",
    [
     "k_{\\parallel}=\\sum k_i",
     "\\frac1{k_s}=\\sum\\frac1{k_i}",
     "k_{\\rm piece}=k\\frac L\\ell"
    ],
    "Same extension par forces jodo. Same force par extensions jodo. Uniform spring ka chhota segment stiffer hota hai."
   ],
   [
    "Two coupled masses",
    [
     "\\mu=\\frac{m_1m_2}{m_1+m_2}",
     "T=2\\pi\\sqrt{\\frac{\\mu}{k}}"
    ],
    "Free masses ko single spring jodti hai toh relative extension reduced mass ke saath oscillate karti hai."
   ],
   [
    "SHM energy",
    [
     "U=\\tfrac12kx^2",
     "K=\\tfrac12k(A^2-x^2)",
     "E=\\tfrac12m\\omega^2A^2",
     "\\langle U\\rangle=\\langle K\\rangle=E/2"
    ],
    "$K=U$ par $\\lvert x\\rvert=A/\\sqrt2$. Har energy ka period $T/2$ hai, total energy constant hai."
   ],
   [
    "Simple pendulum",
    [
     "\\tau=-mgl\\sin\\theta\\simeq-mgl\\theta",
     "\\ddot\\theta+\\frac gl\\theta=0",
     "T=2\\pi\\sqrt{\\frac l{g_{\\rm eff}}}"
    ],
    "Small angles radians mein lo. Bob ka inertia $ml^2$ hai. Accelerating frame mein effective gravity ke about oscillation hoti hai."
   ],
   [
    "Angular and small oscillations",
    [
     "T_{\\rm physical}=2\\pi\\sqrt{\\frac{I_O}{Mgd}}",
     "T_{\\rm torsion}=2\\pi\\sqrt{\\frac I\\kappa}",
     "\\omega^2=\\frac{U''(x_0)}m"
    ],
    "Physical pendulum ka CM pivot se d door hai. Torsion mein torque $-\\kappa\\theta$ hai. Smooth stable minimum par potential ka quadratic term dekho."
   ],
   [
    "Superposition of SHM",
    [
     "A^2=A_1^2+A_2^2+2A_1A_2\\cos\\delta",
     "\\tan\\phi=\\frac{A_2\\sin\\delta}{A_1+A_2\\cos\\delta}"
    ],
    "Same frequency aur same axis par phasors jodo. First phase zero aur second phase $\\delta$ lo."
   ]
  ]
 ],
 [
  "Physics",
  10,
  "Waves and sound",
  [
   [
    "Progressive waves",
    [
     "y=A\\sin(kx-\\omega t+\\phi)",
     "k=\\frac{2\\pi}{\\lambda}",
     "v=\\frac{\\omega}k=f\\lambda",
     "\\Delta\\Phi=k\\Delta x-\\omega\\Delta t"
    ],
    "Minus sign waala form positive x mein travel karta hai. Transverse vibration perpendicular aur longitudinal vibration parallel hai."
   ],
   [
    "Particle velocity and wave speed",
    [
     "u_y=\\frac{\\partial y}{\\partial t}=\\mp v\\frac{\\partial y}{\\partial x}",
     "a_y=-\\omega^2 y",
     "\\frac{\\partial^2 y}{\\partial t^2}=v^2\\frac{\\partial^2 y}{\\partial x^2}"
    ],
    "Right-moving wave ke liye minus sign lo. Medium particle ki speed aur disturbance ki speed alag hain."
   ],
   [
    "Stretched string",
    [
     "\\mu=\\frac mL",
     "v=\\sqrt{\\frac{F_T}{\\mu}}",
     "P_{\\rm av}=\\frac12\\mu\\omega^2A^2v"
    ],
    "Small transverse sinusoidal wave mein power amplitude aur frequency dono ke square se scale hoti hai."
   ],
   [
    "Sound speed",
    [
     "v_{\\rm fluid}=\\sqrt{\\frac B\\rho}",
     "v_{\\rm gas}=\\sqrt{\\frac{\\gamma p}{\\rho}}=\\sqrt{\\frac{\\gamma RT}M}",
     "v_{\\rm rod}=\\sqrt{\\frac Y\\rho}"
    ],
    "Gas mein rapid compressions adiabatic hoti hain. Fixed composition par $v\\propto\\sqrt T$. Thin rod mein longitudinal speed use karo."
   ],
   [
    "Pressure and intensity",
    [
     "p'=-B\\frac{\\partial \\xi}{\\partial x}",
     "p_m=\\rho v\\omega \\xi_m",
     "I=\\frac{p_m^2}{2\\rho v}",
     "I_{\\rm point}=\\frac{P}{4\\pi r^2}",
     "\\beta=10\\log_{10}\\frac I{I_0}\\,\\mathrm{dB}"
    ],
    "Plane progressive sound mein pressure aur displacement quarter cycle apart hain. Isotropic point source mein absorption ignore karo."
   ],
   [
    "Wave interference",
    [
     "I=I_1+I_2+2\\sqrt{I_1I_2}\\cos\\delta",
     "I_{\\max,\\min}=(\\sqrt{I_1}\\pm\\sqrt{I_2})^2",
     "\\delta=\\frac{2\\pi\\Delta x}{\\lambda}+\\delta_0"
    ],
    "Coherent waves ki displacements pehle add karo. Incoherent sources mein time-averaged cross term zero hota hai."
   ],
   [
    "Reflection and transmission",
    [],
    "Fixed end par displacement pulse invert hoti hai, free end par same sign rehta hai. Boundary par frequency same aur speed ke saath wavelength change hoti hai."
   ],
   [
    "Standing waves",
    [
     "y=2A\\sin kx\\cos\\omega t",
     "x_N=n\\lambda/2",
     "x_A=(2n+1)\\lambda/4"
    ],
    "Equal counter-propagating waves se fixed nodes milte hain. Adjacent loops opposite phase mein hain. Average net power zero hai."
   ],
   [
    "String and open pipe",
    [
     "f_n=\\frac{nv}{2L_{\\rm eff}},\\quad n=1,2,\\ldots",
     "f_{\\rm string}=\\frac n{2L}\\sqrt{\\frac{F_T}\\mu}"
    ],
    "Fixed string ke ends displacement nodes hain. Open pipe ke dono ends displacement antinodes aur pressure nodes hain."
   ],
   [
    "Closed pipe and resonance",
    [
     "f_n=\\frac{(2n-1)v}{4L_{\\rm eff}}",
     "L_{\\rm eff}=L+N_{\\rm open}e",
     "e\\simeq0.6r",
     "v=2f(L_2-L_1)"
    ],
    "One closed end par odd harmonics milte hain. End correction unflanged opening ka approximate result hai. Consecutive resonance lengths subtract karo."
   ],
   [
    "Beats",
    [
     "f_b=\\lvert f_1-f_2\\rvert",
     "T_b=1/f_b",
     "y=2A\\cos[\\pi(f_1-f_2)t]\\sin[\\pi(f_1+f_2)t]"
    ],
    "Close frequencies mein loudness periodically badalti hai. Tuning fork par wax lagane se frequency ghatti hai."
   ],
   [
    "Doppler effect in sound · extension",
    [
     "f'=f\\frac{v+v_o}{v-v_s}"
    ],
    "Still medium mein observer ka source ki taraf velocity positive aur source ka observer ki taraf velocity positive lo. Line-of-sight components use karo. Subsonic motion lo."
   ]
  ]
 ],
 [
  "Physics",
  11,
  "Electric charge, field and potential",
  [
   [
    "Quantisation and conservation",
    [
     "q=ne,\\quad e=1.602\\times10^{-19}\\,\\mathrm C",
     "\\sum q_{\\rm isolated}=\\text{constant}"
    ],
    "Electron transfer mein dono bodies ka total charge same rakho."
   ],
   [
    "Coulomb force",
    [
     "\\vec F_{12}=\\frac{q_1q_2}{4\\pi\\epsilon}\\frac{\\vec r_1-\\vec r_2}{\\lvert\\vec r_1-\\vec r_2\\rvert^3}",
     "k=\\frac1{4\\pi\\epsilon_0}\\approx9\\times10^9"
    ],
    "Force on 1 due to 2. Uniform dielectric mein $\\epsilon=K\\epsilon_0$."
   ],
   [
    "Superposition and density",
    [
     "dq=\\lambda\\,dl,\\quad\\sigma\\,dA,\\quad\\rho\\,dV",
     "\\vec E=k\\int\\frac{\\hat r\\,dq}{r^2},\\quad\\vec F=q\\vec E"
    ],
    "Line, surface ya volume ka matching element lo. Field vectors add karo."
   ],
   [
    "Point charge field and potential",
    [
     "\\vec E=\\frac{kq}{r^2}\\hat r,\\quad V=\\frac{kq}r",
     "V_B-V_A=kq(1/r_B-1/r_A)"
    ],
    "Isolated point charge ke liye potential ka zero infinity par hai. Negative charge ki field inward hai."
   ],
   [
    "Electric field lines",
    [],
    "Positive se bahar, negative ki taraf. Tangent direction batata hai. Electrostatic field lines kabhi cross ya close nahi karti."
   ],
   [
    "Uniform field motion",
    [
     "\\vec a=q\\vec E/m",
     "y=\\frac{qEx^2}{2mv_x^2}"
    ],
    "Initial velocity field ke perpendicular ho toh projectile jaisi parabola milegi."
   ],
   [
    "Ring on axis",
    [
     "V=\\frac{kQ}{\\sqrt{R^2+x^2}}",
     "E_x=\\frac{kQx}{(R^2+x^2)^{3/2}}"
    ],
    "Centre par field zero. Magnitude maximum at $\\lvert x\\rvert=R/\\sqrt2$."
   ],
   [
    "Uniform disc on axis",
    [
     "E_x=\\frac{\\sigma}{2\\epsilon_0}\\left(1-\\frac{x}{\\sqrt{x^2+R^2}}\\right)",
     "V=\\frac{\\sigma}{2\\epsilon_0}(\\sqrt{x^2+R^2}-x)"
    ],
    "Positive axis $x>0$ par rings integrate karo. Large disc sheet limit deta hai."
   ],
   [
    "Uniform line and arc",
    [
     "E_{\\perp}=\\frac{2k\\lambda\\sin\\theta}{d}",
     "E_{\\rm arc}=\\frac{2k\\lambda\\sin\\theta}{R}"
    ],
    "Symmetric segment ke midpoint se distance $d$ ya arc ke centre par half-angle $\\theta$ lo. Bisector components add hote hain."
   ],
   [
    "Dipole moment and exact field",
    [
     "p=2aq",
     "E_{\\rm ax}=\\frac{2kpr}{(r^2-a^2)^2}",
     "E_{\\rm eq}=\\frac{kp}{(r^2+a^2)^{3/2}}"
    ],
    "Moment negative se positive ki taraf. Axial outside $r>a$ par field parallel, equatorial par antiparallel."
   ],
   [
    "Exact dipole potential",
    [
     "V=kq(1/r_+-1/r_-)",
     "V_{\\rm axial}=\\frac{kp}{r^2-a^2}"
    ],
    "$r_+$ aur $r_-$ respective charges se distances hain. Axial formula positive end se aage $r>a$ ke liye hai."
   ],
   [
    "Far dipole",
    [
     "V=\\frac{kp\\cos\\theta}{r^2}",
     "E_r=\\frac{2kp\\cos\\theta}{r^3},\\quad E_\\theta=\\frac{kp\\sin\\theta}{r^3}",
     "E=\\frac{kp}{r^3}\\sqrt{1+3\\cos^2\\theta}"
    ],
    "$r\\gg a$ lo. Equatorial plane par potential zero hote hue bhi field hai."
   ],
   [
    "Dipole torque and energy",
    [
     "\\vec\\tau=\\vec p\\times\\vec E",
     "U=-pE\\cos\\theta,\\quad W_{\\rm ext}=\\Delta U"
    ],
    "Uniform field mein net force zero. Parallel stable hai. Slow rotation mein external work lo."
   ],
   [
    "Flux and Gauss law",
    [
     "\\Phi_E=\\int\\vec E\\cdot d\\vec A",
     "\\oint\\vec E\\cdot d\\vec A=\\frac{Q_{\\rm in}}{\\epsilon_0}"
    ],
    "Closed surface ka normal outward hai. Outside charges ka net flux zero, field ho sakti hai."
   ],
   [
    "Flux fraction",
    [
     "\\Phi=\\frac{q\\Omega}{4\\pi\\epsilon_0}",
     "\\Phi_{\\rm face}=\\frac{q}{6\\epsilon_0}"
    ],
    "Point charge ke solid angle se flux milega. Cube centre ke liye har face equal hai."
   ],
   [
    "Infinite wire and sheet",
    [
     "E_{\\rm wire}=\\frac{\\lambda}{2\\pi\\epsilon_0r}",
     "E_{\\rm sheet}=\\frac{\\sigma}{2\\epsilon_0}",
     "E_{\\rm between}=\\frac{\\sigma}{\\epsilon_0}"
    ],
    "Wire ke liye cylinder, sheet ke liye pillbox. Opposite sheets ke beech fields add hoti hain."
   ],
   [
    "Uniform spherical shell",
    [
     "r\\ge R:\\ E_r=kQ/r^2,\\ V=kQ/r",
     "r<R:\\ E=0,\\ V=kQ/R"
    ],
    "Andar constant potential hai. Surface field ke liye outside limit lo."
   ],
   [
    "Uniform solid sphere",
    [
     "E_r=\\frac{kQr}{R^3}",
     "V=\\frac{kQ}{2R}\\left(3-\\frac{r^2}{R^2}\\right)"
    ],
    "Uniform volume charge mein $r\\le R$ par enclosed charge $Q(r/R)^3$ hai. Outside point-charge result."
   ],
   [
    "Extended field potential differences",
    [
     "V_B-V_A=\\frac{\\lambda}{2\\pi\\epsilon_0}\\ln\\frac{r_A}{r_B}",
     "\\Delta V=-Ed\\cos\\theta"
    ],
    "Infinite wire ke liye finite reference lo. Uniform field mein displacement aur field ke beech angle $\\theta$ hai."
   ],
   [
    "Potential and gradient",
    [
     "V=k\\sum_i\\frac{q_i}{r_i}=k\\int\\frac{dq}{r}",
     "V_B-V_A=-\\int_A^B\\vec E\\cdot d\\vec l",
     "E_x=-dV/dx"
    ],
    "Potential scalar hai. Equipotential par work zero, field normal hoti hai."
   ],
   [
    "Potential energy and work",
    [
     "U=k\\sum_{i<j}\\frac{q_iq_j}{r_{ij}}",
     "W_{\\rm field}=-\\Delta U=q(V_A-V_B)"
    ],
    "Har pair ek baar. Sirf electric force ho toh itna hi kinetic energy gain hai."
   ],
   [
    "Conductors and shielding",
    [
     "E_{\\rm metal}=0,\\quad E_{\\rm out,n}=\\sigma/\\epsilon_0"
    ],
    "Static conductor equipotential hota hai. Empty closed cavity shielded hai. Grounding se potential zero hota hai, charge zaroori nahi."
   ],
   [
    "Polarisation",
    [
     "\\vec P=\\epsilon_0\\chi_e\\vec E,\\quad K=1+\\chi_e",
     "\\vec D=\\epsilon_0\\vec E+\\vec P,\\quad\\sigma_b=\\vec P\\cdot\\hat n"
    ],
    "Linear isotropic dielectric mein bound charges field ghataate hain. Insulator mein free charge aasani se move nahi karta."
   ]
  ]
 ],
 [
  "Physics",
  11,
  "Capacitance and dielectrics",
  [
   [
    "Capacitance and plates",
    [
     "C=Q/\\Delta V,\\quad C=\\epsilon A/d",
     "E=\\Delta V/d=\\sigma_{\\rm free}/\\epsilon"
    ],
    "Large plates aur negligible fringing lo. $Q$ ek plate ke charge ka magnitude hai."
   ],
   [
    "Spheres and coaxial cylinders",
    [
     "C_{\\rm isolated}=4\\pi\\epsilon R",
     "C_{\\rm spheres}=4\\pi\\epsilon\\frac{ab}{b-a}",
     "C_{\\rm coax}=\\frac{2\\pi\\epsilon L}{\\ln(b/a)}"
    ],
    "Concentric radii $a<b$ lo. Long coaxial cylinders mein end effects ignore karo."
   ],
   [
    "Series and parallel",
    [
     "\\frac1{C_s}=\\sum_i\\frac1{C_i},\\quad C_p=\\sum_i C_i",
     "V_i=Q/C_i,\\quad Q_i=C_iV"
    ],
    "Series mein initially neutral middle nodes par equal charge magnitude. Parallel mein same voltage."
   ],
   [
    "Mixed slabs",
    [
     "C=\\frac{\\epsilon_0A}{\\sum_i d_i/K_i}",
     "C=\\frac{\\epsilon_0}{d}\\sum_i K_iA_i"
    ],
    "Field direction mein layers series, side-by-side areas parallel. Floating metal plate ki thickness effective gap se hatao."
   ],
   [
    "Capacitor energy",
    [
     "U=\\frac12CV^2=\\frac{Q^2}{2C}=\\frac12QV",
     "u=\\frac12\\epsilon E^2"
    ],
    "Energy field mein store hoti hai. Fixed variable wala expression chunna easy hai."
   ],
   [
    "Full dielectric insertion",
    [
     "C'=KC",
     "Q\\ \\text{fixed}:\\ V'=V/K,\\ U'=U/K",
     "V\\ \\text{fixed}:\\ Q'=KQ,\\ U'=KU"
    ],
    "Disconnected mein charge fixed, connected mein voltage fixed. Battery work $V\\Delta Q$ hai."
   ],
   [
    "Plate attraction and insertion",
    [
     "F_{\\rm plates}=\\frac12\\epsilon AE^2",
     "F_x=\\frac12V^2\\frac{dC}{dx}"
    ],
    "Force higher capacitance ki taraf hai. Plate par sirf opposite plate ka field lagao."
   ],
   [
    "Multiple plates",
    [
     "C=(n-1)\\epsilon A/d"
    ],
    "Identical parallel plates alternately do terminals se connected hon toh $n-1$ gaps parallel hote hain."
   ],
   [
    "Charge sharing",
    [
     "V_f=\\frac{C_1V_1+C_2V_2}{C_1+C_2}",
     "U_{\\rm lost}=\\frac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}"
    ],
    "Isolated parallel connection mein signed voltages lo. Redistribution ke baad common potential hai."
   ],
   [
    "RC charging and discharge · extension",
    [
     "\\tau=RC,\\quad q_{\\rm charge}=C\\mathcal E(1-e^{-t/\\tau})",
     "I_{\\rm charge}=\\frac{\\mathcal E}{R}e^{-t/\\tau}",
     "q_{\\rm discharge}=q_0e^{-t/\\tau}"
    ],
    "Initially uncharged capacitor ek time constant mein final charge ka lagbhag 63% leta hai. Discharge mein 37% bachta hai."
   ]
  ]
 ],
 [
  "Physics",
  12,
  "Current electricity",
  [
   [
    "Current and drift",
    [
     "I=\\frac{dq}{dt},\\quad q=\\int I\\,dt",
     "I=neAv_d,\\quad J=I/A"
    ],
    "Drift speed magnitude lo. Conventional current electron drift ke opposite hai."
   ],
   [
    "Mobility and relaxation",
    [
     "v_d=\\frac{eE\\tau}{m},\\quad\\mu=\\frac{v_d}{E}",
     "\\sigma=ne\\mu=\\frac{ne^2\\tau}{m},\\quad\\vec J=\\sigma\\vec E"
    ],
    "$\\tau$ mean relaxation time hai. Carrier density aur mobility dono conductivity badhaate hain."
   ],
   [
    "Ohm law and slopes",
    [
     "V=IR,\\quad R_{\\rm static}=V/I",
     "r_{\\rm dynamic}=dV/dI"
    ],
    "Constant temperature par ohmic graph origin se straight hai. I versus V slope conductance hai."
   ],
   [
    "Resistance and geometry",
    [
     "R=\\rho L/A,\\quad G=1/R,\\quad\\rho=1/\\sigma",
     "R=\\int\\frac{\\rho\\,dl}{A(l)}"
    ],
    "Same material aur constant volume stretching mein $R'/R=(L'/L)^2$."
   ],
   [
    "Temperature coefficient",
    [
     "R_T=R_0[1+\\alpha(T-T_0)]"
    ],
    "Small range mein linear approximation. Metals mein usually positive, semiconductors mein usually negative coefficient hai."
   ],
   [
    "Resistor networks",
    [
     "R_s=\\sum R_i,\\quad R_p^{-1}=\\sum R_i^{-1}",
     "V_i=V\\frac{R_i}{R_s},\\quad I_1=I\\frac{R_2}{R_1+R_2}"
    ],
    "Voltage series mein divide karo, current two parallel branches mein. Equal-potential nodes ke beech resistor current zero."
   ],
   [
    "Power and Joule heating",
    [
     "P=VI=I^2R=V^2/R",
     "H=\\int I^2R\\,dt,\\quad1\\,\\mathrm{kWh}=3.6\\times10^6\\,\\mathrm J"
    ],
    "Bulb ka rated hot resistance $V_r^2/P_r$. Series mein larger R aur parallel mein smaller R zyada power leta hai."
   ],
   [
    "Cell and terminal voltage",
    [
     "I=\\frac{\\mathcal E}{R+r}",
     "V_{\\rm out}=\\mathcal E-Ir,\\quad V_{\\rm charging}=\\mathcal E+Ir"
    ],
    "Open circuit par terminal voltage emf hai. Short circuit current $\\mathcal E/r$."
   ],
   [
    "Cell combinations",
    [
     "\\mathcal E_s=\\sum\\pm\\mathcal E_i,\\quad r_s=\\sum r_i",
     "r_p^{-1}=\\sum1/r_i,\\quad\\mathcal E_p=r_p\\sum\\frac{\\pm\\mathcal E_i}{r_i}"
    ],
    "Parallel cells ke internal resistances finite lo. Polarity reverse ho toh emf ka sign badlo."
   ],
   [
    "Maximum power transfer",
    [
     "P_{\\max}=\\mathcal E^2/(4r),\\quad R=r,\\quad \\eta=1/2"
    ],
    "Fixed cell ke variable load ke liye internal aur load resistances match karo. Maximum efficiency alag condition hai."
   ],
   [
    "Battery grouping",
    [
     "I=\\frac{n\\mathcal E}{R+nr/m}",
     "P_L=\\frac{n^2\\mathcal E^2R}{(R+nr/m)^2}",
     "\\eta=\\frac R{R+nr/m}"
    ],
    "$m$ parallel rows mein har row ke $n$ identical series cells. Fixed cell count par $nr/m=R$ feasible ho toh load power maximum hai."
   ],
   [
    "Kirchhoff rules",
    [
     "\\sum I_{\\rm in}=\\sum I_{\\rm out}",
     "\\sum_{\\rm loop}\\Delta V=0"
    ],
    "Current ki taraf resistor cross karo toh $-IR$. Cell negative se positive cross karo toh $+\\mathcal E$."
   ],
   [
    "Wheatstone and metre bridge",
    [
     "\\frac P Q=\\frac R S",
     "\\frac{X_{\\rm left}}{R_{\\rm right}}=\\frac l{100-l}"
    ],
    "Balanced bridge mein galvanometer current zero. Uniform bridge wire ka $l$ left se cm mein lo."
   ],
   [
    "Potentiometer null method · extension",
    [
     "k=V_{\\rm wire}/L,\\quad\\mathcal E=kl",
     "\\frac{\\mathcal E_1}{\\mathcal E_2}=\\frac{l_1}{l_2}",
     "r=R\\left(\\frac{l_{\\rm open}}{l_{\\rm loaded}}-1\\right)"
    ],
    "Same uniform potential gradient par lengths compare karo. Balance par test cell ki measuring branch mein current zero hai."
   ]
  ]
 ],
 [
  "Physics",
  13,
  "Magnetic effects of current",
  [
   [
    "Biot–Savart law",
    [
     "d\\vec B=\\frac{\\mu_0 I}{4\\pi}\\frac{d\\vec l\\times\\hat r}{r^2}"
    ],
    "Current element se observation point tak $\\hat r$ hai. Radial segment centre par zero field deta hai."
   ],
   [
    "Straight wire",
    [
     "B=\\frac{\\mu_0I}{4\\pi d}(\\sin\\theta_1+\\sin\\theta_2)",
     "B_\\infty=\\frac{\\mu_0I}{2\\pi d}"
    ],
    "Perpendicular foot ke opposite sides ke endpoint angles add karo. Same side ho toh difference lo."
   ],
   [
    "Arc and loop centre",
    [
     "B_{\\rm arc}=\\frac{\\mu_0I\\phi}{4\\pi R}",
     "B_{\\rm loop}=\\frac{\\mu_0NI}{2R}"
    ],
    "Arc angle radians mein lo. Curling fingers current follow karein, thumb field batayega."
   ],
   [
    "Circular loop axis",
    [
     "B=\\frac{\\mu_0NIR^2}{2(R^2+x^2)^{3/2}}"
    ],
    "Transverse components cancel. Far field $x^{-3}$ se girti hai."
   ],
   [
    "Ampere law",
    [
     "\\oint\\vec B\\cdot d\\vec l=\\mu_0 I_{\\rm enc}",
     "B_{\\rm inside}=\\frac{\\mu_0Ir}{2\\pi R^2}"
    ],
    "Steady currents aur vacuum lo. Solid wire mein uniform current density ho toh andar field linear hai."
   ],
   [
    "Solenoid and toroid",
    [
     "B_{\\rm long}=\\mu nI,\\quad B_{\\rm end}\\approx\\frac{\\mu_0nI}{2}",
     "B_{\\rm toroid}=\\frac{\\mu NI}{2\\pi r}"
    ],
    "$n=N/L$ hai. Long air solenoid ke open end par half field, ideal toroid ki winding ke andar circular field."
   ],
   [
    "Lorentz force",
    [
     "\\vec F=q(\\vec E+\\vec v\\times\\vec B)",
     "P=q\\vec E\\cdot\\vec v"
    ],
    "Magnetic force work nahi karti. Negative charge ke liye cross product ki direction reverse karo."
   ],
   [
    "Circular motion in B",
    [
     "r=\\frac{mv_\\perp}{\\lvert q\\rvert B},\\quad \\omega=\\frac{\\lvert q\\rvert B}{m}",
     "T=\\frac{2\\pi m}{\\lvert q\\rvert B}"
    ],
    "Nonrelativistic uniform field mein time period speed se independent hai."
   ],
   [
    "Helix and selector",
    [
     "h=v_\\parallel T,\\quad v=E/B",
     "r=\\frac1B\\sqrt{\\frac{2mV}{\\lvert q\\rvert}}"
    ],
    "Crossed fields mein opposite forces balance hon. Radius formula rest se voltage $V$ ke baad perpendicular entry ke liye hai."
   ],
   [
    "Conductor force",
    [
     "\\vec F=I\\vec L\\times\\vec B",
     "\\frac FL=\\frac{\\mu_0 I_1I_2}{2\\pi d}"
    ],
    "Uniform field mein $\\vec L$ endpoint displacement hai. Long parallel currents attract, antiparallel repel."
   ],
   [
    "Ampere and charge",
    [
     "1\\,\\mathrm A=1\\,\\mathrm{C\\,s^{-1}}",
     "F/L\\approx2\\times10^{-7}\\,\\mathrm{N/m}"
    ],
    "Vacuum mein 1 m apart, 1 A each wali long wires ka historical benchmark yaad rakho. Modern SI mein $e$ fixed hai."
   ],
   [
    "Loop moment and torque",
    [
     "\\vec m=NI\\vec A,\\quad\\vec\\tau=\\vec m\\times\\vec B",
     "U=-mB\\cos\\theta"
    ],
    "Angle area normal se lo. Uniform field mein net force zero hoti hai, torque ho sakta hai."
   ],
   [
    "Orbiting charge",
    [
     "I=\\frac{\\lvert q\\rvert}{T},\\quad\\vec m=\\frac{q}{2m_{\\rm particle}}\\vec L"
    ],
    "Electron ka magnetic moment angular momentum ke opposite hota hai."
   ],
   [
    "Moving coil galvanometer",
    [
     "NIAB=\\kappa\\theta",
     "S_I=\\frac{\\theta}{I}=\\frac{NAB}{\\kappa},\\quad S_V=\\frac{S_I}{G}"
    ],
    "Radial field mein restoring torque balance karo. Voltage sensitivity mein coil resistance $G$ bhi aata hai."
   ],
   [
    "Ammeter conversion",
    [
     "S=\\frac{I_gG}{I-I_g}",
     "R_A=\\frac{GS}{G+S}"
    ],
    "Small shunt parallel mein lagao. Ammeter circuit mein series, ideal resistance zero."
   ],
   [
    "Voltmeter conversion",
    [
     "R_s=\\frac V{I_g}-G,\\quad R_V=G+R_s"
    ],
    "Large series resistance lagao. Voltmeter circuit mein parallel, ideal resistance infinite."
   ]
  ]
 ],
 [
  "Physics",
  13,
  "Magnetism and matter",
  [
   [
    "Bar magnet and field lines",
    [
     "m=p_m(2a),\\quad\\oint\\vec B\\cdot d\\vec A=0"
    ],
    "Dipole moment south se north hai. Field lines bahar north se south aur andar wapas aati hain. Equivalent solenoid ka moment $NIA$ hai."
   ],
   [
    "Short magnet field",
    [
     "B_{\\rm ax}=\\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}",
     "B_{\\rm eq}=\\frac{\\mu_0}{4\\pi}\\frac{m}{r^3}"
    ],
    "Far axial field moment ke along, equatorial opposite. Same distance par ratio 2 hai."
   ],
   [
    "Magnetisation",
    [
     "M=m_{\\rm net}/V,\\quad\\chi_m=M/H",
     "B=\\mu_0(H+M),\\quad\\mu_r=1+\\chi_m"
    ],
    "Linear isotropic case mein $\\mu=\\mu_0\\mu_r$ lo."
   ],
   [
    "Dia-, para- and ferromagnets",
    [
     "\\chi_{\\rm dia}<0,\\quad\\chi_{\\rm para}>0,\\quad\\chi_{\\rm ferro}\\gg1"
    ],
    "Bismuth aur water weakly repel, aluminium aur oxygen weakly attract. Iron, cobalt, nickel mein domains align hote hain."
   ],
   [
    "Dipole oscillations",
    [
     "T=2\\pi\\sqrt{I/(mB)}"
    ],
    "Uniform field mein stable orientation ke paas small oscillations lo. $I$ rotational inertia hai."
   ],
   [
    "Temperature and hysteresis",
    [
     "\\chi_{\\rm para}=C/T"
    ],
    "Curie law mein Kelvin use karo. Curie temperature ke upar ferromagnet paramagnetic banta hai. B–H loop area per-cycle energy loss per volume hai."
   ]
  ]
 ],
 [
  "Physics",
  14,
  "Electromagnetic induction",
  [
   [
    "Flux and Faraday law",
    [
     "\\Phi_B=\\int\\vec B\\cdot d\\vec A=BA\\cos\\theta",
     "\\mathcal E=-N\\frac{d\\Phi_B}{dt}"
    ],
    "Uniform field aur planar area ke liye normal se angle lo. Field, area aur angle teeno badal sakte hain."
   ],
   [
    "Lenz law and induced charge",
    [
     "\\Delta q=-N\\Delta\\Phi_B/R"
    ],
    "Induced current flux ke change ko oppose karta hai. Constant resistance aur negligible self-induction mein total charge duration se independent hai."
   ],
   [
    "Motional emf",
    [
     "\\mathcal E=\\int(\\vec v\\times\\vec B)\\cdot d\\vec l",
     "\\mathcal E=Blv,\\quad \\mathcal E_{\\rm rotating}=\\tfrac12 B\\omega l^2"
    ],
    "Straight rod mein mutually perpendicular directions lo. Rotating rod ek end se ghoomti hai, field rotation axis ke along hai."
   ],
   [
    "Sliding rod and braking",
    [
     "I=Blv/R,\\quad F_{\\rm drag}=B^2l^2v/R",
     "v_t=\\frac{mgR}{B^2l^2},\\quad F_{\\rm drag}v=I^2R"
    ],
    "Vertical frictionless rails par gravity balance karo. Eddy currents braking aur heating karte hain, laminations loss ghataati hain."
   ],
   [
    "Self-inductance",
    [
     "L=N\\Phi/I,\\quad\\mathcal E_L=-L\\,dI/dt",
     "L_{\\rm solenoid}=\\mu N^2 A/l"
    ],
    "Current suddenly change nahi hota jab voltage finite ho. Long solenoid aur linear core lo."
   ],
   [
    "Mutual induction",
    [
     "M=\\frac{N_2\\Phi_{21}}{I_1},\\quad\\mathcal E_2=-M\\frac{dI_1}{dt}",
     "M=k_c\\sqrt{L_1L_2}"
    ],
    "Coupling $0\\le k_c\\le1$. Common long solenoid geometry mein $M=\\mu N_1N_2A/l$."
   ],
   [
    "Magnetic energy and combinations",
    [
     "U=\\tfrac12LI^2,\\quad u=\\frac{B^2}{2\\mu}",
     "L_s=L_1+L_2\\pm2M,\\quad L_p^{-1}=\\sum_iL_i^{-1}"
    ],
    "Series aiding mein plus. Parallel formula uncoupled inductors ke liye hai."
   ],
   [
    "LR transient",
    [
     "\\tau=L/R,\\quad I_{\\rm on}=\\frac{\\mathcal E}R(1-e^{-t/\\tau})",
     "I_{\\rm off}=I_0e^{-t/\\tau}"
    ],
    "Switch-on mein initial current zero lo. Steady DC mein ideal inductor short circuit hai."
   ]
  ]
 ],
 [
  "Physics",
  14,
  "Alternating current",
  [
   [
    "Sinusoid and RMS",
    [
     "i=I_0\\sin(\\omega t+\\phi),\\quad\\omega=2\\pi f",
     "I_{\\rm rms}=\\sqrt{\\langle i^2\\rangle}=\\frac{I_0}{\\sqrt2},\\quad I_{\\rm rect,av}=\\frac{2I_0}\\pi"
    ],
    "Pure sine ka full-cycle mean zero hai. Voltage ke liye bhi same factors hain."
   ],
   [
    "Reactance",
    [
     "X_L=\\omega L,\\quad X_C=1/(\\omega C)",
     "V_R=IR,\\quad V_L=IX_L,\\quad V_C=IX_C"
    ],
    "Resistor mein in phase. Inductor mein voltage leads, capacitor mein current leads by $\\pi/2$."
   ],
   [
    "Series RLC impedance",
    [
     "Z=\\sqrt{R^2+(X_L-X_C)^2},\\quad I=V/Z",
     "V^2=V_R^2+(V_L-V_C)^2,\\quad\\tan\\phi=\\frac{X_L-X_C}{R}"
    ],
    "Voltage phase minus current phase lo. RL ya RC mein absent element ki reactance term hata do."
   ],
   [
    "Resonance",
    [
     "\\omega_0=\\frac1{\\sqrt{LC}},\\quad I_{\\max}=V/R",
     "Q=\\frac{\\omega_0 L}{R}=\\frac1{\\omega_0 CR},\\quad\\Delta\\omega=R/L"
    ],
    "Series circuit mein $V_L$ aur $V_C$ cancel. Half-power bandwidth chhoti ho toh resonance sharp hai."
   ],
   [
    "AC power",
    [
     "P_{\\rm av}=V_{\\rm rms}I_{\\rm rms}\\cos\\phi=I_{\\rm rms}^2R",
     "\\cos\\phi=R/Z"
    ],
    "Pure inductor ya capacitor wattless hai. Power factor unity par given voltage-current se maximum real power milti hai."
   ],
   [
    "AC generator",
    [
     "\\Phi=BA\\cos\\omega t,\\quad\\mathcal E=NBA\\omega\\sin\\omega t"
    ],
    "Flux maximum par emf zero hai. Slip rings se alternating output milta hai."
   ],
   [
    "Transformer",
    [
     "\\frac{V_s}{V_p}=\\frac{N_s}{N_p}=\\frac{I_p}{I_s}",
     "\\eta=\\frac{P_s}{P_p}"
    ],
    "Ideal case mein step-up voltage ke saath current ghatta hai. Changing flux zaroori hai, steady DC kaam nahi karega."
   ],
   [
    "Bandwidth and quality factor",
    [
     "Q=\\frac{\\omega_0 L}{R}=\\frac1{\\omega_0 CR}",
     "\\omega_2-\\omega_1=\\frac RL,\\quad\\omega_1\\omega_2=\\omega_0^2",
     "I_{\\rm half\\ power}=I_{\\rm res}/\\sqrt2"
    ],
    "Series RLC mein fixed driving voltage aur total series R lo. High Q ka matlab narrow resonance hai."
   ]
  ]
 ],
 [
  "Physics",
  15,
  "Electromagnetic waves",
  [
   [
    "Displacement current",
    [
     "I_d=\\epsilon_0\\frac{d\\Phi_E}{dt}",
     "\\oint\\vec B\\cdot d\\vec l=\\mu_0(I_c+I_d)"
    ],
    "Vacuum capacitor gap mein displacement current wire ke charging current ke equal hai."
   ],
   [
    "Plane wave",
    [
     "c=\\frac1{\\sqrt{\\mu_0\\epsilon_0}}=\\nu\\lambda,\\quad E_0=cB_0",
     "v=\\frac1{\\sqrt{\\mu\\epsilon}}"
    ],
    "Vacuum mein $\\vec E,\\vec B$ transverse aur in phase hain. $\\vec E\\times\\vec B$ propagation batata hai."
   ],
   [
    "Energy and intensity",
    [
     "u_E=\\frac12\\epsilon_0E^2=u_B=\\frac{B^2}{2\\mu_0}",
     "I=\\frac12c\\epsilon_0 E_0^2=\\frac{E_0B_0}{2\\mu_0}"
    ],
    "Vacuum sinusoid mein peak amplitudes lo. Normal absorption pressure $I/c$, perfect reflection par $2I/c$."
   ],
   [
    "EM spectrum order",
    [
     "\\nu_{\\rm radio}<\\nu_{\\rm MW}<\\nu_{\\rm IR}<\\nu_{\\rm vis}<\\nu_{\\rm UV}<\\nu_X<\\nu_\\gamma"
    ],
    "Frequency aur photon energy saath badhte hain. Wavelength reverse order mein hai. Visible roughly 400–700 nm."
   ],
   [
    "Spectrum applications",
    [],
    "Radio broadcast, microwave radar, IR thermal imaging, visible vision, UV sterilisation, X-ray imaging aur gamma radiotherapy se order recall karo."
   ]
  ]
 ],
 [
  "Physics",
  16,
  "Ray optics and instruments",
  [
   [
    "Plane mirror",
    [
     "i=r,\\quad v=-u,\\quad m=1"
    ],
    "Image upright, virtual aur laterally inverted hoti hai. Fixed incident ray ke liye mirror rotation $\\theta$ se reflected ray $2\\theta$ ghoomti hai."
   ],
   [
    "Moving mirror",
    [
     "x_i=2x_m-x_o,\\quad v_i=2v_m-v_o"
    ],
    "Plane mirror ke normal par signed coordinates lo. Relative speed mein observer ki motion bhi include karo."
   ],
   [
    "Spherical mirror",
    [
     "\\frac1v+\\frac1u=\\frac1f,\\quad f=R/2",
     "m=\\frac{h_i}{h_o}=-\\frac vu"
    ],
    "Pole se incident ray ki propagation direction positive lo. Concave ka $f<0$ hai. Negative magnification inverted image deta hai."
   ],
   [
    "Mirror image cases",
    [],
    "Concave mein object focus ke andar ho toh virtual enlarged, bahar real inverted. Convex mirror real object ko virtual diminished dikhata hai."
   ],
   [
    "Snell law",
    [
     "n=c/v,\\quad n_1\\sin i=n_2\\sin r",
     "\\frac{\\lambda_2}{\\lambda_1}=\\frac{v_2}{v_1}=\\frac{n_1}{n_2}"
    ],
    "Frequency conserved hai. Larger index mein ray normal ki taraf bend hoti hai."
   ],
   [
    "Apparent depth",
    [
     "d_{\\rm app}=d\\frac{n_{\\rm observer}}{n_{\\rm object}}",
     "d_{\\rm app,air}=\\sum_i t_i/n_i"
    ],
    "Near-normal view aur parallel layers lo. Apparent shift actual minus apparent depth hai."
   ],
   [
    "Parallel slab",
    [
     "s=t\\frac{\\sin(i-r)}{\\cos r}",
     "\\Delta f=t(1-1/n)"
    ],
    "Air mein emergent ray parallel shift hoti hai. Converging paraxial beam ka focus aage shift hota hai."
   ],
   [
    "Total internal reflection",
    [
     "\\sin C=n_2/n_1,\\quad i>C",
     "r_{\\rm escape}=h\\tan C"
    ],
    "Denser se rarer side chahiye. Point source depth $h$ par escape cone ka surface circle banta hai."
   ],
   [
    "Optical fibre",
    [
     "n_0\\sin\\theta_{\\max}=\\sqrt{n_{\\rm core}^2-n_{\\rm clad}^2}"
    ],
    "Core ka index larger hai. Acceptance angle axis se lo. Cladding interface par repeated TIR hota hai."
   ],
   [
    "Critical angle and polarisation",
    [
     "\\sin C=n_r/n_d,\\quad\\tan i_B=n_d/n_r"
    ],
    "Same pair ke liye critical angle dense side par aur yahan Brewster angle rare side par measured hai."
   ],
   [
    "Spherical refraction",
    [
     "\\frac{n_2}v-\\frac{n_1}u=\\frac{n_2-n_1}{R}",
     "m=\\frac{n_1v}{n_2u}"
    ],
    "Paraxial rays lo. Curvature centre positive axis par ho toh $R>0$."
   ],
   [
    "Thin lens",
    [
     "\\frac1v-\\frac1u=\\frac1f,\\quad m=\\frac vu",
     "P=1/f\\ (\\mathrm{m^{-1}})"
    ],
    "Optical centre origin hai. Converging lens ka power positive, diverging ka negative hai."
   ],
   [
    "Lens maker",
    [
     "\\frac1f=\\left(\\frac{n_l}{n_m}-1\\right)\\left(\\frac1{R_1}-\\frac1{R_2}\\right)"
    ],
    "Surface order incident light se set karo. Medium ka index lens se bada ho toh power reverse hota hai."
   ],
   [
    "Lens combinations",
    [
     "P_{\\rm contact}=\\sum P_i,\\quad m_{\\rm total}=\\prod m_i",
     "P=P_1+P_2-dP_1P_2"
    ],
    "Air mein distance $d$ metres mein lo. Separated lenses mein first image next lens ka object hai."
   ],
   [
    "Newton lens relation",
    [
     "x_o x_i=f^2"
    ],
    "Convex lens ki real object-image pair ke distances respective foci se magnitudes mein lo."
   ],
   [
    "Displacement method",
    [
     "f=\\frac{D^2-s^2}{4D},\\quad D\\ge4f"
    ],
    "Object-screen separation $D$ fixed hai. Convex lens ki do sharp-image positions ka gap $s$ hai."
   ],
   [
    "Lens image cases",
    [],
    "Convex lens mein object $2f$ par equal-size inverted image, $f$ ke andar erect magnified. Concave lens real object ko virtual diminished dikhata hai."
   ],
   [
    "Prism geometry",
    [
     "r_1+r_2=A,\\quad\\delta=i+e-A",
     "n_{\\rm rel}=\\frac{\\sin[(A+\\delta_m)/2]}{\\sin(A/2)}"
    ],
    "Minimum deviation par symmetric path hai. $i=e$ aur $r_1=r_2=A/2$ lo."
   ],
   [
    "Thin prism and dispersion",
    [
     "\\delta\\simeq(n-1)A,\\quad\\Delta\\delta=(n_v-n_r)A",
     "\\omega_d=\\frac{n_v-n_r}{n_y-1}"
    ],
    "Air mein small angles lo. Normal dispersion mein violet red se zyada deviate karta hai."
   ],
   [
    "Simple microscope",
    [
     "M_\\infty=D/f,\\quad M_D=1+D/f"
    ],
    "Eye lens ke paas ho. Least distance of distinct vision $D\\approx25$ cm hai."
   ],
   [
    "Compound microscope",
    [
     "M=\\lvert v_o/u_o\\rvert M_e",
     "M_\\infty\\simeq\\frac L{f_o}\\frac D{f_e},\\quad M_D\\simeq\\frac L{f_o}(1+D/f_e)"
    ],
    "Objective real enlarged intermediate image banata hai. $L/f_o$ long-tube approximation hai."
   ],
   [
    "Astronomical telescope",
    [
     "M_\\infty=\\frac{f_o}{f_e},\\quad L=f_o+f_e",
     "M_D=\\frac{f_o}{f_e}(1+f_e/D)"
    ],
    "Refractor ke normal adjustment mein image inverted hai. Magnitudes lo. Reflector ka primary concave mirror chromatic aberration avoid karta hai."
   ]
  ]
 ],
 [
  "Physics",
  16,
  "Wave optics",
  [
   [
    "Wavefront and Huygens",
    [
     "v=\\lambda\\nu,\\quad\\frac{\\sin i}{\\sin r}=\\frac{v_1}{v_2}"
    ],
    "Same-phase points wavefront hain. Secondary wavelets ka common tangent naya front hai. Reflection mein equal speeds se $i=r$."
   ],
   [
    "Optical path and phase",
    [
     "\\mathrm{OPL}=\\int n\\,ds,\\quad\\phi=\\frac{2\\pi\\Delta_{\\rm opt}}{\\lambda_0}+\\phi_0"
    ],
    "Higher index se reflection par $\\pi$ phase reversal yaad rakho. Coherent sources ka phase difference fixed hai."
   ],
   [
    "Interference intensity",
    [
     "I=I_1+I_2+2\\sqrt{I_1I_2}\\cos\\phi",
     "I_{\\max,\\min}=(\\sqrt{I_1}\\pm\\sqrt{I_2})^2"
    ],
    "Same polarisation aur coherence chahiye. Equal beams par $I=4I_0\\cos^2(\\phi/2)$."
   ],
   [
    "Visibility",
    [
     "\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}"
    ],
    "Equal amplitudes best contrast deti hain. Incoherent beams ki average intensities directly add hoti hain."
   ],
   [
    "YDSE fringe positions",
    [
     "\\Delta=d\\sin\\theta\\simeq dy/D,\\quad\\beta=\\lambda D/d",
     "y_B=m\\beta,\\quad y_D=(m+\\tfrac12)\\beta"
    ],
    "In-phase slits aur small angles lo. Exact bright order ke liye $\\lvert m\\lambda\\rvert\\le d$."
   ],
   [
    "Fringe shifts",
    [
     "\\beta_{\\rm medium}=\\beta_{\\rm air}/n",
     "\\Delta y=\\frac{D(n-1)t}{d},\\quad N=\\frac{(n-1)t}{\\lambda_0}"
    ],
    "Air mein ek slit par thin plate lagao. Central bright fringe plate ki taraf shift hoti hai."
   ],
   [
    "Single-slit diffraction",
    [
     "a\\sin\\theta=m\\lambda,\\quad m=\\pm1,\\pm2,\\dots",
     "w_0\\simeq2D\\lambda/a,\\quad\\Delta\\theta_0\\simeq2\\lambda/a"
    ],
    "First minima ke beech central maximum hai. Focal plane mein $D$ ki jagah $f$ lo."
   ],
   [
    "Diffraction envelope",
    [
     "I=I_0(\\sin u/u)^2,\\quad u=\\pi a\\sin\\theta/\\lambda"
    ],
    "Secondary maxima ke liye $\\tan u=u$ ke nonzero roots lo. Slit narrow karo toh pattern spread hota hai."
   ],
   [
    "Polarisation and Malus law",
    [
     "I_1=I_{\\rm unpol}/2,\\quad I_2=I_1\\cos^2\\theta"
    ],
    "Pehla ideal polariser unpolarised light ko half karta hai. Agle axes ke successive angles lo. Polaroids glare reduce karte hain."
   ],
   [
    "Brewster angle",
    [
     "\\tan i_B=n_2/n_1,\\quad i_B+r=90^\\circ"
    ],
    "Transparent dielectric par reflected beam plane-polarised hoti hai. Electric field plane of incidence ke perpendicular hai."
   ]
  ]
 ],
 [
  "Physics",
  17,
  "Dual nature",
  [
   [
    "Quantum constants",
    [
     "h=6.626\\times10^{-34}\\,\\mathrm{J\\,s},\\quad\\hbar=h/(2\\pi)",
     "1\\,\\mathrm{eV}=1.602\\times10^{-19}\\,\\mathrm J"
    ],
    "Energy ko eV mein rakho toh $h\\simeq4.136\\times10^{-15}$ eV s use karo."
   ],
   [
    "Photon energy and momentum",
    [
     "E=h\\nu=hc/\\lambda,\\quad p=h/\\lambda",
     "hc\\simeq1240\\,\\mathrm{eV\\,nm}"
    ],
    "Vacuum wavelength lo. Photon rate monochromatic power $P/(h\\nu)$ hai."
   ],
   [
    "Photoelectric threshold",
    [
     "\\phi=h\\nu_0=hc/\\lambda_0",
     "\\nu\\ge\\nu_0,\\quad\\lambda\\le\\lambda_0"
    ],
    "Below threshold intensity badhane se single-photon emission nahi hota. Hertz ne UV-assisted discharge dekha."
   ],
   [
    "Einstein equation",
    [
     "K_{\\max}=\\tfrac12m_ev_{\\max}^2=h\\nu-\\phi=eV_s",
     "V_s=\\frac{hc}e\\left(\\frac1\\lambda-\\frac1{\\lambda_0}\\right)"
    ],
    "Stopping potential ka magnitude lo. $V_s$ versus frequency slope $h/e$, intercept $-\\phi/e$ hai."
   ],
   [
    "Photocurrent and Lenard observations",
    [
     "I_{\\rm sat}=e\\eta P/(h\\nu)"
    ],
    "Fixed frequency par intensity badhao toh saturation current badhega. Stopping voltage same rahega. Emission practically instantaneous hai."
   ],
   [
    "Matter waves",
    [
     "\\lambda=h/p=\\frac{h}{\\sqrt{2mK}}",
     "\\lambda=\\frac{h}{\\sqrt{2m\\lvert q\\rvert V}}"
    ],
    "Nonrelativistic particle rest se accelerate karo. Equal momentum par equal wavelength milegi."
   ],
   [
    "Electron diffraction",
    [
     "\\lambda_e\\simeq\\frac{12.27}{\\sqrt{V\\,[\\mathrm V]}}\\,\\text{Å}",
     "2d\\sin\\theta=n\\lambda"
    ],
    "Crystal spacing ke comparable wavelength par diffraction dikhta hai. Bragg angle crystal plane se lo."
   ],
   [
    "X-ray cutoff · extension",
    [
     "eV=h\\nu_{\\max}=\\frac{hc}{\\lambda_{\\min}}",
     "\\lambda_{\\min}(\\mathrm{nm})\\simeq\\frac{1240}{V(\\mathrm V)}"
    ],
    "Cutoff accelerating voltage se set hota hai. Characteristic peaks target energy levels se aate hain, beam current intensity badhata hai."
   ]
  ]
 ],
 [
  "Physics",
  18,
  "Atoms and nuclei",
  [
   [
    "Rutherford scattering",
    [
     "r_{\\min}=\\frac{kZze^2}{K},\\quad b=\\frac{kZze^2}{2K}\\cot(\\theta/2)"
    ],
    "Heavy stationary nucleus lo. Head-on case mein closest approach par kinetic energy zero. Alpha particle ke liye $z=2$."
   ],
   [
    "Scattering pattern",
    [
     "\\frac{d\\sigma}{d\\Omega}\\propto\\frac{Z^2}{K^2\\sin^4(\\theta/2)}"
    ],
    "Most particles straight gaye, rare backscattering ne dense positive nucleus dikhaya. Classical orbit radiate karke unstable hoti."
   ],
   [
    "Bohr postulates",
    [
     "mvr=n\\hbar,\\quad2\\pi r=n\\lambda",
     "mv^2/r=kZe^2/r^2"
    ],
    "One-electron ions ki allowed stationary orbits mein radiation nahi hoti. Transition par photon exchange hota hai."
   ],
   [
    "Orbit radius and speed",
    [
     "r_n=a_0n^2/Z,\\quad a_0=0.529\\,\\text{Å}",
     "v_n=\\alpha cZ/n,\\quad T_n\\propto n^3/Z^2"
    ],
    "Fine structure constant $\\alpha\\approx1/137$. Higher orbit par electron slower hai."
   ],
   [
    "Hydrogenic energy",
    [
     "E_n=-13.6\\,Z^2/n^2\\ \\mathrm{eV}",
     "K=-E_n,\\quad U=2E_n"
    ],
    "Free electron ka energy zero lo. Ionisation energy $\\lvert E_n\\rvert$ hai."
   ],
   [
    "Rydberg spectrum",
    [
     "\\frac1\\lambda=R_H Z^2\\left(\\frac1{n_f^2}-\\frac1{n_i^2}\\right)",
     "h\\nu=E_i-E_f"
    ],
    "Emission mein $n_i>n_f$. $R_H\\approx1.097\\times10^7\\,\\mathrm{m^{-1}}$."
   ],
   [
    "Spectral series",
    [
     "N_{\\max}=n(n-1)/2"
    ],
    "Hydrogen mein final levels 1, 2, 3, 4, 5 se Lyman, Balmer, Paschen, Brackett, Pfund. Ensemble mein sab transitions possible hon tab pair count lo."
   ],
   [
    "Series limits",
    [
     "n_i=n_f+1\\Rightarrow\\lambda_{\\max}",
     "n_i\\to\\infty\\Rightarrow\\lambda_{\\min}"
    ],
    "Fixed series mein nearest level smallest energy gap deta hai. Balmer visible lines ka common source hai."
   ],
   [
    "Nuclear composition",
    [
     "{}^A_Z X,\\quad N=A-Z"
    ],
    "Isotopes ka $Z$, isobars ka $A$ aur isotones ka $N$ same hai. Mass number integer hai, atomic mass generally fractional."
   ],
   [
    "Nuclear size and density",
    [
     "R=R_0A^{1/3},\\quad R_0\\approx1.2\\,\\mathrm{fm}",
     "\\rho\\simeq\\frac{3m_N}{4\\pi R_0^3}"
    ],
    "Nuclear density roughly constant hai. Short-range nuclear force ki saturation ko yaad rakho."
   ],
   [
    "Mass–energy equivalence",
    [
     "E_0=mc^2,\\quad \\Delta E=\\Delta m c^2",
     "1\\,\\mathrm u=\\frac{m({}^{12}\\mathrm C)}{12}\\simeq1.661\\times10^{-27}\\,\\mathrm{kg}"
    ],
    "Rest mass change se equivalent energy nikaalo. Carbon reference neutral ground-state atom hai."
   ],
   [
    "Mass defect and binding",
    [
     "\\Delta m=Zm_p+Nm_n-M_{\\rm nucleus}",
     "\\Delta m\\simeq Zm_H+Nm_n-M_{\\rm atom}",
     "B=\\Delta mc^2,\\quad1\\,\\mathrm u\\,c^2\\approx931.5\\,\\mathrm{MeV}"
    ],
    "Atomic masses ke saath neutral hydrogen mass lo. Binding energy nucleus ko separate karne ki cost hai."
   ],
   [
    "Fission, fusion and Q value",
    [
     "Q=(\\sum m_i-\\sum m_f)c^2",
     "Q=B_f-B_i\\quad(\\Delta Z=\\Delta N=0)"
    ],
    "Second equality ke liye proton aur neutron counts separately conserved hon, masses consistent lo. $B/A$ iron–nickel region ke paas maximum, heavy fission aur light fusion energy release kar sakte hain."
   ]
  ]
 ],
 [
  "Physics",
  19,
  "Semiconductors and logic",
  [
   [
    "Bands and carriers",
    [
     "\\sigma=e(n\\mu_e+p\\mu_h),\\quad np=n_i^2"
    ],
    "Thermal equilibrium lo. Intrinsic mein $n=p=n_i$. Semiconductor ka small band gap heating par more carriers deta hai."
   ],
   [
    "Extrinsic doping",
    [],
    "Pentavalent donor se n-type mein electrons majority. Trivalent acceptor se p-type mein holes majority. Dono bulk electrically neutral hain."
   ],
   [
    "PN junction",
    [],
    "Diffusion se immobile ions ka depletion layer banta hai. Built-in field n se p ki taraf hai. Equilibrium mein drift aur diffusion currents cancel hote hain."
   ],
   [
    "Diode I–V",
    [
     "r_d=\\Delta V/\\Delta I",
     "V_{\\rm knee}\\approx0.7\\,\\mathrm V\\ (\\mathrm{Si}),\\ 0.3\\,\\mathrm V\\ (\\mathrm{Ge})"
    ],
    "Forward mein p ko positive rakho, barrier ghatta hai. Reverse current breakdown tak small hai. Knee approximate hai."
   ],
   [
    "Ideal diode circuits",
    [
     "V_{\\rm on}=0,\\quad I_{\\rm off}=0"
    ],
    "Forward ideal diode short, reverse open maan kar solve karo. Phir current direction aur voltage polarity verify karo."
   ],
   [
    "Half-wave rectifier",
    [
     "V_{\\rm av}=V_m/\\pi,\\quad V_{\\rm rms}=V_m/2",
     "f_r=f"
    ],
    "Ideal sine input, resistive load aur no filter lo. Sirf ek half cycle pass hota hai."
   ],
   [
    "Full-wave rectifier",
    [
     "V_{\\rm av}=2V_m/\\pi,\\quad V_{\\rm rms}=V_m/\\sqrt2",
     "f_r=2f"
    ],
    "Dono halves mein load current same direction mein hai. Ideal rectified peak $V_m$ lo. Filter capacitor ripple ghatata hai."
   ],
   [
    "LED",
    [
     "E_g\\simeq h\\nu=hc/\\lambda"
    ],
    "Forward bias mein recombination se light milti hai. Larger band gap se wavelength chhoti hoti hai."
   ],
   [
    "Photodiode and illumination",
    [
     "I_{\\rm ph}\\propto P_{\\rm opt}"
    ],
    "Fixed wavelength aur reverse bias par illumination badhao toh reverse current ka magnitude badhta hai. Darkness mein bhi leakage hoti hai."
   ],
   [
    "Photodiode and solar cell",
    [
     "P_{\\max}=V_m I_m,\\quad\\eta=P_{\\max}/P_{\\rm in}"
    ],
    "Photodiode reverse bias mein light sense karta hai. Solar cell external bias ke bina power deta hai. Open circuit aur short circuit par output power zero."
   ],
   [
    "Zener regulator",
    [
     "V_o\\simeq V_Z,\\quad I_Z=\\frac{V_i-V_Z}{R_s}-\\frac{V_Z}{R_L}",
     "I_{Z,\\max}=P_{\\max}/V_Z"
    ],
    "Reverse breakdown region mein load ke parallel Zener rakho. Check karo ki current regulation limits ke andar hai."
   ],
   [
    "AND, OR, NOT",
    [
     "Y_{\\rm AND}=AB,\\quad Y_{\\rm OR}=A+B,\\quad Y_{\\rm NOT}=\\bar A"
    ],
    "Inputs 00, 01, 10, 11 ke liye AND outputs 0001, OR outputs 0111. NOT ek input invert karta hai."
   ],
   [
    "NAND, NOR and De Morgan",
    [
     "Y_{\\rm NAND}=\\overline{AB}=\\bar A+\\bar B",
     "Y_{\\rm NOR}=\\overline{A+B}=\\bar A\\bar B"
    ],
    "Outputs 1110 aur 1000 hain. Dono universal gates hain. Inputs tie karke inverter banao."
   ],
   [
    "Solar cell fill factor",
    [
     "FF=\\frac{V_m I_m}{V_{\\rm oc} I_{\\rm sc}}",
     "\\eta=\\frac{FF\\,V_{\\rm oc} I_{\\rm sc}}{P_{\\rm in}}"
    ],
    "Current aur voltage ki magnitudes lo. Passive sign convention mein power delivery fourth quadrant mein hoti hai."
   ]
  ]
 ],
 [
  "Physics",
  20,
  "Experimental skills",
  [
   [
    "Vernier calipers",
    [
     "LC=1\\,\\mathrm{MSD}-1\\,\\mathrm{VSD}",
     "x=\\mathrm{MSR}+nLC-e_0"
    ],
    "Direct vernier mein coinciding division $n$ lo. Outer jaws external, inner jaws internal diameter, depth rod depth deti hai."
   ],
   [
    "Screw gauge",
    [
     "LC=\\frac{\\rm pitch}{N},\\quad d=\\mathrm{PSR}+nLC-e_0"
    ],
    "Pitch ek full turn ki advance hai. Signed zero error subtract karo. Same direction se approach karke backlash ghatao."
   ],
   [
    "Pendulum dissipation",
    [
     "E\\simeq\\tfrac12mgL\\theta_0^2,\\quad A^2\\propto E"
    ],
    "Small oscillations mein amplitude squared versus time plot karo. Downward slope energy loss dikhati hai. Weak viscous damping mein exponential decay hai."
   ],
   [
    "Metre scale moments",
    [
     "m_x d_x=m_s d_s"
    ],
    "Scale apne centre of gravity par pivot ho toh weight torque zero. Warna scale ka moment bhi add karo."
   ],
   [
    "Young modulus by extension",
    [
     "Y=\\frac{4MgL}{\\pi d^2\\Delta L}"
    ],
    "Elastic limit mein load versus extension slope lo. Wire diameter multiple points aur perpendicular directions mein measure karo."
   ],
   [
    "Capillary rise",
    [
     "S=\\frac{\\rho ghr}{2\\cos\\theta}"
    ],
    "Clean wetting tube mein $\\theta\\simeq0$. Radius lo, diameter nahi. Detergent surface tension ghataata hai."
   ],
   [
    "Viscosity by terminal speed",
    [
     "\\eta=\\frac{2r^2(\\rho_s-\\rho_l)g}{9v_t},\\quad v_t=l/t"
    ],
    "Sphere constant speed reach kare tab timing start karo. Low Reynolds number aur negligible wall effect lo."
   ],
   [
    "Resonance tube",
    [
     "L_1+e=\\lambda/4,\\quad L_2+e=3\\lambda/4",
     "v=2f(L_2-L_1),\\quad e=(L_2-3L_1)/2"
    ],
    "Consecutive loud positions ka difference lene se end correction cancel hota hai."
   ],
   [
    "Calorimetry by mixtures",
    [
     "m_hc_h(T_h-T_f)=(m_cc_c+C_{\\rm cal})(T_f-T_c)"
    ],
    "Hot solid ya liquid ka lost heat cold contents aur calorimeter ke gain se balance karo. External heat loss ignore karo."
   ],
   [
    "Metre bridge resistivity",
    [
     "X=R\\frac l{100-l},\\quad\\rho=X\\frac{\\pi d^2}{4L}"
    ],
    "Unknown left gap mein rakho. Balance near 50 cm better hai. Wire length $L$ aur bridge reading $l$ alag hain."
   ],
   [
    "Ohm experiment",
    [
     "R=\\Delta V/\\Delta I"
    ],
    "Ammeter series aur voltmeter parallel lagao. Heating avoid karo. Reversed graph axes par slope reciprocal hai."
   ],
   [
    "Half-deflection galvanometer",
    [
     "G=\\frac{RS}{R-S},\\quad k=\\frac{\\mathcal E}{(R+G)\\theta}"
    ],
    "Unshunted deflection $\\theta$, series resistance $R$ fixed rakho. Shunt $S$ se half deflection lao. Cell resistance negligible hai."
   ],
   [
    "Parallax and focal length",
    [
     "f_{\\rm lens}=\\frac{uv}{u-v},\\quad f_{\\rm mirror}=\\frac{uv}{u+v}"
    ],
    "Eye move karne par image aur pin relative shift band ho. Convex lens aur concave mirror ke liye signed distances lo."
   ],
   [
    "Convex mirror by auxiliary lens",
    [
     "f=R/2"
    ],
    "Lens pehle real image banaye. Mirror se rays retrace hone par pehle wala image point mirror ka centre of curvature hai."
   ],
   [
    "Prism deviation plot",
    [
     "\\delta=i+e-A,\\quad i_{\\min}=(A+\\delta_{\\min})/2"
    ],
    "Deviation versus incidence curve ka minimum padho. Minimum par incidence aur emergence equal hain."
   ],
   [
    "Travelling microscope",
    [
     "n=\\frac{\\lvert z_t-z_b\\rvert}{\\lvert z_t-z_a\\rvert}"
    ],
    "Bare mark $z_b$, slab through apparent mark $z_a$ aur top surface powder $z_t$ par focus karo."
   ],
   [
    "PN diode characteristic",
    [
     "r_d\\simeq\\Delta V/\\Delta I"
    ],
    "Forward mA range mein knee locate karo. Reverse leakage ke liye microammeter lo. Local slope se dynamic resistance nikalo."
   ],
   [
    "Zener breakdown curve",
    [
     "V_Z=\\lvert V_{\\rm reverse,knee}\\rvert"
    ],
    "Reverse knee ke baad current sharply badhta hai. Series resistor se current limit karo."
   ],
   [
    "Component identification",
    [],
    "Typical diode band cathode batata hai, LED ka short lead cathode hai. Resistor par colour bands aur capacitor par capacitance marking dekho. Electrolytic stripe aksar negative hoti hai."
   ]
  ]
 ],
 [
  "Chemistry",
  1,
  "Mole concept & stoichiometry",
  [
   [
    "Matter and Dalton’s model",
    [],
    "Element mein ek atomic number, compound mein fixed atom ratio, mixture mein variable composition. Chemical change mein atoms rearrange hote hain. Isotopes ki masses alag ho sakti hain."
   ],
   [
    "Laws of combination",
    [
     "m_{\\rm in}=m_{\\rm out}",
     "V_A:V_B=n_A:n_B\\quad(T,P\\ \\text{same})"
    ],
    "Closed system mein mass conserved hai. Definite proportions ek compound ke liye, multiple proportions alag compounds mein fixed mass ke saath small integer ratio ke liye hain."
   ],
   [
    "Atomic and molecular mass",
    [
     "1\\,\\mathrm u=\\frac{m({}^{12}\\mathrm C)}{12}",
     "\\bar A=\\sum_i x_i A_i,\\quad M_r=\\sum_i a_i A_{r,i}"
    ],
    "Isotope abundance ko fraction banao. Formula unit ke subscripts se har element ka contribution jodo."
   ],
   [
    "Moles and particles",
    [
     "n=\\frac{w}{M}=\\frac{N}{N_A}",
     "N_A=6.02214076\\times10^{23}\\,\\mathrm{mol^{-1}}"
    ],
    "Molecules, ions, atoms ya electrons kaun count ho rahe hain, pehle identify karo."
   ],
   [
    "Ideal gas and density",
    [
     "PV=nRT,\\quad M=\\frac{\\rho RT}{P}",
     "P_i=x_iP,\\quad \\bar M=\\sum_i x_i M_i"
    ],
    "273.15 K par molar volume 1 atm mein 22.414 L, 1 bar mein 22.71 L. Wet gas se water vapour pressure ghatao."
   ],
   [
    "Mass fraction and empirical formula",
    [
     "w_i\\%=\\frac{100a_i A_{r,i}}{M_r}",
     "k=\\frac{M_{\\rm molecular}}{M_{\\rm empirical}}"
    ],
    "100 g basis par masses ko molar masses se divide karo. Smallest whole-number ratio ke subscripts ko $k$ se multiply karo."
   ],
   [
    "Limiting reagent and extent",
    [
     "\\xi_{\\max}=\\min_{\\rm reactants}\\frac{n_{i,0}}{\\lvert\\nu_i\\rvert}",
     "n_i=n_{i,0}+\\nu_i\\xi"
    ],
    "Balanced equation mein reactant coefficients negative lo. Leftover moles bhi isi relation se milte hain."
   ],
   [
    "Purity and yield",
    [
     "w_{\\rm pure}=w_{\\rm sample}\\frac{\\%\\rm purity}{100}",
     "\\%\\rm yield=100\\frac{actual}{theoretical}"
    ],
    "Stoichiometry mein pure reactant use karo. Successive steps ki fractional yields multiply hoti hain."
   ],
   [
    "Combustion analysis",
    [
     "n_C=n_{\\ce{CO2}},\\quad n_H=2n_{\\ce{H2O}}",
     "m_O=m_{\\rm sample}-m_C-m_H"
    ],
    "Complete combustion chahiye. Oxygen by difference tabhi jab sample mein sirf C, H aur O hon."
   ]
  ]
 ],
 [
  "Chemistry",
  2,
  "Atomic structure",
  [
   [
    "Wave and photon",
    [
     "c=\\lambda\\nu,\\quad\\tilde\\nu=1/\\lambda",
     "E=h\\nu=hc\\tilde\\nu,\\quad N=\\frac{Pt}{h\\nu}"
    ],
    "Vacuum wavelength lo. Monochromatic beam mein intensity badhne se photon count badhta hai."
   ],
   [
    "Photoelectric effect",
    [
     "K_{\\max}=h\\nu-\\phi=eV_s",
     "\\phi=h\\nu_0=hc/\\lambda_0"
    ],
    "Threshold se neeche emission nahi. Stopping potential frequency se aur saturation current intensity se badhta hai."
   ],
   [
    "Bohr postulates",
    [
     "\\frac{mv^2}{r}=\\frac{kZe^2}{r^2}",
     "mvr=n\\hbar,\\quad h\\nu=\\lvert E_f-E_i\\rvert"
    ],
    "Stationary orbit mein radiation nahi. Model one-electron species tak useful hai, multi-electron spectra aur fine structure miss karta hai."
   ],
   [
    "Hydrogen-like orbit",
    [
     "r_n=a_0\\frac{n^2}{Z},\\quad a_0=52.9\\,\\mathrm{pm}",
     "v_n=2.19\\times10^6\\frac Zn\\,\\mathrm{m\\,s^{-1}}"
    ],
    "Same shell mein larger nuclear charge se radius kam aur speed zyada hoti hai."
   ],
   [
    "Orbital energy",
    [
     "E_n=-13.6\\frac{Z^2}{n^2}\\,\\mathrm{eV}",
     "K=-E_n,\\quad U=2E_n"
    ],
    "Zero energy infinity par hai. Ionization ke liye $-E_n$ do. 1 eV per particle lagbhag 96.49 kJ per mole hai."
   ],
   [
    "Rydberg spectrum",
    [
     "\\frac1\\lambda=R_HZ^2\\left(\\frac1{n_l^2}-\\frac1{n_h^2}\\right)",
     "R_H\\simeq1.097\\times10^7\\,\\mathrm{m^{-1}}"
    ],
    "Lower level 1, 2, 3, 4, 5 se Lyman, Balmer, Paschen, Brackett, Pfund yaad karo. Series limit mein upper level infinity hai."
   ],
   [
    "Spectral line count",
    [
     "N_{\\max}=\\binom{n_h-n_l+1}{2}"
    ],
    "Ensemble mein sab possible transitions count karo. Ek electron ke single cascade mein maximum $n_h-n_l$ photons hain."
   ],
   [
    "de Broglie waves",
    [
     "\\lambda=\\frac hp=\\frac h{\\sqrt{2mK}},\\quad 2\\pi r=n\\lambda",
     "\\lambda_e\\simeq\\frac{12.27}{\\sqrt{V}}\\ \\text{Å}"
    ],
    "Nonrelativistic electron rest se $V$ volts se accelerate hua hai. Orbit mein integer wavelengths fit hoti hain."
   ],
   [
    "Uncertainty",
    [
     "\\Delta x\\,\\Delta p_x\\ge\\frac{h}{4\\pi}",
     "\\Delta p_x=m\\Delta v_x"
    ],
    "Same axis ke spreads lo. Exact classical path assign nahi kar sakte."
   ],
   [
    "Wave function and radial probability",
    [
     "\\hat H\\psi=E\\psi,\\quad\\int\\lvert\\psi\\rvert^2d\\tau=1",
     "P(r)=r^2\\lvert R_{n\\ell}(r)\\rvert^2"
    ],
    "Probability density aur shell probability alag hain. 1s density nucleus par maximum hai par radial probability wahan zero hai."
   ],
   [
    "1s and 2s profiles",
    [
     "x=Zr/a_0,\\quad \\psi_{1s}\\propto e^{-x}",
     "\\psi_{2s}\\propto(2-x)e^{-x/2}"
    ],
    "Hydrogen-like 2s mein $x=2$ par sign badalta hai aur density zero hoti hai. 1s radial peak $x=1$ par hai."
   ],
   [
    "Quantum numbers",
    [
     "n=1,2,\\ldots,\\quad0\\le\\ell\\le n-1",
     "m_\\ell=-\\ell,\\ldots,\\ell,\\quad m_s=\\pm\\tfrac12"
    ],
    "Shell, subshell shape, orientation aur spin projection isi order mein identify karo."
   ],
   [
    "Orbitals and nodes",
    [
     "N_{\\rm orb}=2\\ell+1,\\quad N_{\\rm shell}=n^2",
     "N_r=n-\\ell-1,\\quad N_{\\rm angular}=\\ell"
    ],
    "s spherical, p dumbbell, d mostly four lobes. $d_{z^2}$ mein do lobes aur ring. Har orbital mein maximum do opposite spins."
   ],
   [
    "Angular momentum",
    [
     "L=\\hbar\\sqrt{\\ell(\\ell+1)},\\quad L_z=m_\\ell\\hbar",
     "S=\\hbar\\sqrt{s(s+1)},\\quad s=\\tfrac12"
    ],
    "s orbital ka orbital angular momentum zero hota hai, electron ka spin phir bhi hai."
   ],
   [
    "Filling rules",
    [],
    "Aufbau mein smaller $n+\\ell$ pehle, tie par smaller $n$. Pauli se unique four numbers aur Hund se degenerate orbitals mein parallel single filling pehle."
   ],
   [
    "Configuration exceptions",
    [
     "\\ce{Cr}\\ [\\ce{Ar}]\\,3d^54s^1",
     "\\ce{Cu}\\ [\\ce{Ar}]\\,3d^{10}4s^1"
    ],
    "Close orbital energies aur exchange stabilization yaad rakho. Transition cations mein outer ns electrons pehle nikaalo."
   ]
  ]
 ],
 [
  "Chemistry",
  3,
  "Chemical bonding & molecular shape",
  [
   [
    "Lewis structure and formal charge",
    [
     "FC=V-N_{\\rm nonbonding}-\\tfrac12N_{\\rm bonding}"
    ],
    "Valence electrons mein anion ke liye add aur cation ke liye subtract karo. Formal charges ka sum ion charge hona chahiye."
   ],
   [
    "Octet exceptions",
    [],
    "BeCl₂ aur BF₃ electron deficient hain, NO odd-electron hai. PCl₅ aur SF₆ expanded-valence examples hain. Coordinate bond ka pair ek donor deta hai."
   ],
   [
    "Ionic bonding and lattice energy",
    [
     "\\lvert U\\rvert\\propto \\frac{\\lvert z_+z_-\\rvert}{r_++r_-}"
    ],
    "Comparable structures mein high charge aur small size se lattice strong. Low cation ionization cost aur favourable electron gain formation mein help karte hain."
   ],
   [
    "Born–Haber cycle",
    [
     "\\Delta_fH^\\circ(\\ce{MX})=\\Delta_{\\rm sub}H+\\tfrac12D(\\ce{X2})",
     "\\quad +IE_1+\\Delta_{\\rm eg}H+\\Delta_{\\rm latt,form}H"
    ],
    "Monovalent metal solid aur gaseous diatomic halogen ka cycle hai. Lattice dissociation ka sign formation ke opposite rakho."
   ],
   [
    "Fajans’ rule",
    [],
    "Small highly charged cation aur large polarizable anion se covalent character badhta hai. Pseudo-noble-gas cation ki shielding poorer ho sakti hai."
   ],
   [
    "Dipole and ionic character",
    [
     "\\vec\\mu=\\sum_i\\vec\\mu_i,\\quad\\mu=qr",
     "\\%\\text{ ionic}\\simeq100\\frac{\\mu_{\\rm obs}}{er}"
    ],
    "Diatomic single charge reference lo. Polar bonds symmetric CO₂, BF₃, CCl₄ mein cancel ho sakte hain."
   ],
   [
    "Bond angle and VSEPR",
    [
     "SN=N_{\\sigma}+N_{\\rm lone\\ pairs}",
     "LP-LP>LP-BP>BP-BP"
    ],
    "Central atom ke multiple bond ko ek domain gino. Lone pairs ki wajah se methane se ammonia aur water tak angle ghatta hai."
   ],
   [
    "Two to four domains",
    [
     "sp:180^\\circ,\\quad sp^2:120^\\circ",
     "sp^3:109.47^\\circ"
    ],
    "BeCl₂ monomer linear, BF₃ trigonal planar, CH₄ tetrahedral. SO₂ bent aur NH₃ trigonal pyramidal hain."
   ],
   [
    "Five domains",
    [
     "sp^3d:\\ 90^\\circ,120^\\circ,180^\\circ"
    ],
    "Trigonal bipyramid mein lone pairs equatorial prefer karte hain. PCl₅ → SF₄ → ClF₃ → XeF₂ se seesaw, T aur linear yaad karo."
   ],
   [
    "Six and seven domains",
    [
     "sp^3d^2:\\ 90^\\circ,180^\\circ",
     "sp^3d^3:\\ 72^\\circ,90^\\circ,144^\\circ,180^\\circ"
    ],
    "SF₆ octahedral, BrF₅ square pyramidal, XeF₄ square planar. IF₇ pentagonal bipyramidal hai."
   ],
   [
    "Valence bond overlap",
    [
     "s\\text{ character of }sp^m=\\frac{100}{1+m}\\%"
    ],
    "Head-on overlap sigma aur sideways pi banata hai. Triple bond mein one sigma, two pi. More s character se comparable bonds shorter hote hain."
   ],
   [
    "Resonance and delocalization",
    [
     "BO_{\\rm avg}=\\frac{\\sum\\text{bond orders}}{\\text{equivalent bonds}}"
    ],
    "Atom positions fixed rakho, electrons shift karo. Carbonate C–O order $4/3$, ozone O–O order $3/2$ hai."
   ],
   [
    "LCAO and molecular orbitals",
    [
     "\\psi_{\\pm}=N_\\pm(\\phi_A\\pm\\phi_B)"
    ],
    "Comparable energy, compatible symmetry aur overlap chahiye. In-phase se bonding aur out-of-phase se internuclear node aata hai."
   ],
   [
    "MO energy order",
    [
     "\\ce{B2},\\ce{C2},\\ce{N2}:\\ \\pi_{2p}<\\sigma_{2p}",
     "\\ce{O2},\\ce{F2}:\\ \\sigma_{2p}<\\pi_{2p}"
    ],
    "Lighter diatomics mein s–p mixing strong hai. Dono mein antibonding $\\pi^*$ pair $\\sigma^*_{2p}$ se neeche hai."
   ],
   [
    "Bond order and magnetism",
    [
     "BO=\\tfrac12(N_b-N_a)",
     "\\ce{O2+},\\ce{O2},\\ce{O2-},\\ce{O2^{2-}}:\\ 2.5,2,1.5,1"
    ],
    "Unpaired counts respectively 1, 2, 1, 0 hain. Comparable series mein higher bond order se shorter, stronger bond milta hai."
   ],
   [
    "Homonuclear predictions",
    [
     "\\ce{B2},\\ce{C2},\\ce{N2},\\ce{O2},\\ce{F2}:\\ 1,2,3,2,1"
    ],
    "Inmein B₂ aur O₂ paramagnetic hain. He₂ aur Ne₂ ka elementary MO bond order zero hai."
   ],
   [
    "Hydrogen and metallic bonding",
    [],
    "N, O ya F se attached H acceptor lone pair se interact karta hai. Intermolecular network boiling point badhata hai, intramolecular bonding association ghatati hai. Metals mein mobile delocalized electrons conduction dete hain."
   ],
   [
    "Light diatomic configurations",
    [
     "\\ce{H2}:(\\sigma_{1s})^2,\\quad\\ce{He2}:(\\sigma_{1s})^2(\\sigma^*_{1s})^2",
     "\\ce{Li2}:(\\sigma_{2s})^2,\\quad\\ce{Be2}:(\\sigma_{2s})^2(\\sigma^*_{2s})^2"
    ],
    "Li aur Be ke liye sirf valence orbitals dikhaye hain. Elementary MO picture mein bonding aur antibonding populations equal ho toh net bond order zero."
   ],
   [
    "Second-period diatomics",
    [
     "K=(\\sigma_{2s})^2(\\sigma^*_{2s})^2",
     "\\ce{B2}:K\\pi_{2p}^2,\\quad\\ce{C2}:K\\pi_{2p}^4,\\quad\\ce{N2}:K\\pi_{2p}^4\\sigma_{2p}^2",
     "\\ce{O2}:K\\sigma_{2p}^2\\pi_{2p}^4(\\pi^*_{2p})^2",
     "\\ce{F2}:K\\sigma_{2p}^2\\pi_{2p}^4(\\pi^*_{2p})^4"
    ],
    "Yahan K sirf common 2s filling hai. Pi pair ka total occupation likha hai. Do degenerate orbitals par Hund rule lagao. The 1s core is omitted and does not change elementary bond order."
   ]
  ]
 ],
 [
  "Chemistry",
  4,
  "Chemical thermodynamics",
  [
   [
    "System and properties",
    [],
    "Open system mass aur energy dono exchange karta hai, closed sirf energy, isolated dono nahi. U, H, S extensive state functions hain, pressure aur temperature intensive hain. Heat aur work path-dependent hain."
   ],
   [
    "First law and sign convention",
    [
     "\\Delta U=q+w,\\quad w=-\\int P_{\\rm ext}\\,dV",
     "w=-P_{\\rm ext}\\Delta V\\ \\text{at fixed }P_{\\rm ext}"
    ],
    "Expansion mein system ka work negative lo. Vacuum mein expansion work zero hai. Cycle mein net $\\Delta U=0$."
   ],
   [
    "Enthalpy and heat",
    [
     "H=U+PV,\\quad\\Delta H=\\Delta U+\\Delta(PV)",
     "q_v=\\Delta U,\\qquad q_p=\\Delta H"
    ],
    "Heat identities ke liye respective constant volume ya pressure aur only PV work chahiye. Exothermic process mein system heat deta hai."
   ],
   [
    "Gaseous reaction correction",
    [
     "\\Delta_rH=\\Delta_rU+\\Delta n_gRT",
     "1\\,\\mathrm{L\\,atm}=101.325\\,\\mathrm J"
    ],
    "Same T par ideal gases lo aur condensed PV neglect karo. Gas coefficients products minus reactants gino."
   ],
   [
    "Heat capacities",
    [
     "q=mc\\Delta T=C\\Delta T",
     "\\Delta U=n\\int C_{V,m}dT,\\quad\\Delta H=n\\int C_{P,m}dT"
    ],
    "First formula constant specific heat par hai. Last two ideal gas ke liye path-independent hain. Ideal gas mein $C_{P,m}-C_{V,m}=R$."
   ],
   [
    "Calorimetry",
    [
     "q_{\\rm rxn}=-(C_{\\rm cal}+mc)\\Delta T"
    ],
    "Insulated setup mein surroundings ka heat reaction ke opposite hai. Bomb calorimeter constant volume deta hai."
   ],
   [
    "Reversible isothermal change",
    [
     "w=-nRT\\ln(V_2/V_1)=nRT\\ln(P_2/P_1)",
     "\\Delta U=\\Delta H=0,\\quad q=-w"
    ],
    "Ideal gas lo. Irreversible path mein external pressure ka integral chahiye."
   ],
   [
    "Reversible adiabatic change",
    [
     "PV^\\gamma=\\text{constant},\\quad TV^{\\gamma-1}=\\text{constant}",
     "w=nC_{V,m}(T_2-T_1),\\quad\\gamma=C_P/C_V"
    ],
    "Ideal gas aur fixed heat capacities lo. Har adiabatic path mein $q=0$, reversible hone par entropy bhi constant."
   ],
   [
    "Hess’s law",
    [
     "\\Delta_rH^\\circ=\\sum_i\\nu_i\\Delta_fH_i^\\circ",
     "\\Delta_rH^\\circ=-\\sum_i\\nu_i\\Delta_cH_i^\\circ"
    ],
    "Signed coefficients lo. Combustion shortcut mein final products aur phases common hon. Standard reference element ka formation enthalpy zero hai."
   ],
   [
    "Atomization and bond dissociation",
    [
     "\\Delta_rH\\simeq\\sum D_{\\rm broken}-\\sum D_{\\rm formed}",
     "\\Delta_{\\rm at}H(\\ce{X2})=\\tfrac12D(\\ce{X2})"
    ],
    "Gas-phase average bond enthalpies estimate deti hain. Atomization per mole gaseous atoms hai, diatomic gas mein half bond cost lo."
   ],
   [
    "Phase and solution enthalpy",
    [
     "\\Delta_{\\rm sub}H=\\Delta_{\\rm fus}H+\\Delta_{\\rm vap}H",
     "\\Delta_{\\rm sol}H=\\Delta_{\\rm latt,diss}H+\\sum\\Delta_{\\rm hyd}H"
    ],
    "Same reference T par cycle banao. Gaseous ion hydration heat release karti hai, lattice todna energy leta hai."
   ],
   [
    "Kirchhoff relation",
    [
     "\\Delta_rH(T_2)-\\Delta_rH(T_1)=\\int_{T_1}^{T_2}\\Delta C_P\\,dT"
    ],
    "Products minus reactants heat capacity change use karo. Phase transition cross ho toh latent heat bhi jodo."
   ],
   [
    "Entropy and phase transition",
    [
     "dS=\\frac{\\delta q_{\\rm rev}}T,\\quad S=k_B\\ln\\Omega",
     "\\Delta S_{\\rm tr}=\\frac{\\Delta H_{\\rm tr}}{T_{\\rm tr}}"
    ],
    "Actual process irreversible ho toh bhi entropy reversible path se nikalo. Phase formula equilibrium temperature par hai."
   ],
   [
    "Ideal gas entropy",
    [
     "\\Delta S=nC_{V,m}\\ln\\frac{T_2}{T_1}+nR\\ln\\frac{V_2}{V_1}",
     "=nC_{P,m}\\ln\\frac{T_2}{T_1}-nR\\ln\\frac{P_2}{P_1}"
    ],
    "Fixed heat capacities aur absolute temperatures lo. Ideal gas mixing ke liye $\\Delta S_{\\rm mix}=-R\\sum n_i\\ln x_i$."
   ],
   [
    "Second law and Gibbs energy",
    [
     "\\Delta S_{\\rm univ}=\\Delta S_{\\rm sys}+\\Delta S_{\\rm surr}",
     "\\Delta G=\\Delta H-T\\Delta S=-T\\Delta S_{\\rm univ}"
    ],
    "Constant T, P aur only PV work ke liye spontaneous change mein universe entropy positive aur system Gibbs change negative hai."
   ],
   [
    "Temperature window",
    [
     "T_*=\\frac{\\Delta H}{\\Delta S}"
    ],
    "Approximate constant values lo. Dono positive toh high T, dono negative toh low T favourable. Negative enthalpy aur positive entropy sabhi T par favourable hain."
   ]
  ]
 ],
 [
  "Chemistry",
  5,
  "Solutions & colligative properties",
  [
   [
    "Concentration units",
    [
     "C=\\frac{n_2}{V_{\\rm solution,L}},\\quad m=\\frac{n_2}{w_{1,\\rm kg}}",
     "x_i=\\frac{n_i}{\\sum n_j},\\quad\\sum x_i=1"
    ],
    "1 solvent aur 2 solute hai. Molarity temperature ke saath change hoti hai, molality aur mole fraction closed fixed composition par same rehte hain."
   ],
   [
    "Percentage and ppm",
    [
     "\\%\\,w/w=100\\frac{w_2}{w},\\quad\\%\\,v/v=100\\frac{V_2}{V}",
     "\\%\\,w/v=\\frac{100w_{2,\\rm g}}{V_{\\rm mL}},\\quad\\mathrm{ppm}=10^6\\frac{w_2}{w}"
    ],
    "Denominator solution ka hai. Dilute water mein density near 1 g/mL ho toh mass ppm approximately mg/L hai."
   ],
   [
    "Unit conversions",
    [
     "C=\\frac{1000\\rho m}{1000+mM_2}=\\frac{10\\rho p}{M_2}",
     "m=\\frac{1000C}{1000\\rho-CM_2}",
     "x_2=\\frac{mM_1}{1000+mM_1}"
    ],
    "Binary solution mein density g/mL aur molar masses g/mol lo. $p$ mass percent ka numerical value hai."
   ],
   [
    "Dilution and mixing",
    [
     "C_1V_1=C_2V_2",
     "C_f=\\frac{\\sum_i C_i V_i}{V_f}"
    ],
    "Same solute ke moles conserved rakho. Final volume separately diya ho toh wahi lo."
   ],
   [
    "Raoult’s law",
    [
     "p_i=x_i p_i^\\circ,\\quad P=\\sum_i p_i",
     "P=p_1^\\circ+(p_2^\\circ-p_1^\\circ)x_2"
    ],
    "Ideal binary solution ka total pressure versus liquid mole fraction straight line hai."
   ],
   [
    "Vapour composition",
    [
     "y_i=\\frac{x_i p_i^\\circ}P,\\quad\\frac1P=\\sum_i\\frac{y_i}{p_i^\\circ}"
    ],
    "Vapour more volatile component mein richer hota hai. Pressure versus vapour fraction plot curved hai."
   ],
   [
    "Non-ideal solutions",
    [
     "\\Delta H_{\\rm mix}=\\Delta V_{\\rm mix}=0\\quad\\text{(ideal)}"
    ],
    "Weaker unlike attraction se positive deviation, stronger se negative. Strong deviation par minimum ya maximum boiling azeotrope ban sakta hai jahan $x_i=y_i$."
   ],
   [
    "Relative lowering of vapour pressure",
    [
     "\\frac{p_1^\\circ-p_1}{p_1^\\circ}=x_2",
     "\\frac{p_1^\\circ-p_1}{p_1}=\\frac{n_2}{n_1}"
    ],
    "Ideal binary, nonvolatile nonreacting solute lo. Denominator change se exact mole ratio milta hai."
   ],
   [
    "van’t Hoff factor",
    [
     "i=\\frac{\\text{observed effect}}{\\text{normal effect}}=\\frac{M_{\\rm true}}{M_{\\rm app}}"
    ],
    "Dilute limit mein effective particles per initial formula unit count karo. Dissociation se $i>1$, association se $i<1$."
   ],
   [
    "Degree of change",
    [
     "i_{\\rm diss}=1+\\alpha(\\nu-1)",
     "i_{\\rm assoc}=1-\\alpha(1-1/r)"
    ],
    "Dissociation se per unit $\\nu$ particles, association se $r$ units ka one aggregate banta hai."
   ],
   [
    "Boiling and freezing shifts",
    [
     "\\Delta T_b=T_b-T_b^\\circ=iK_bm",
     "\\Delta T_f=T_f^\\circ-T_f=iK_fm"
    ],
    "Nonvolatile solute se vapour pressure kam hota hai. Dono shifts positive magnitude mein likho."
   ],
   [
    "Ebullioscopic and cryoscopic constants",
    [
     "K_b=\\frac{RT_b^{\\circ 2}M_1}{1000\\Delta H_{\\rm vap}}",
     "K_f=\\frac{RT_f^{\\circ 2}M_1}{1000\\Delta H_{\\rm fus}}"
    ],
    "Pure solvent ka Kelvin temperature square aur molar mass g/mol numerator mein rakho. Latent enthalpy J/mol mein lo."
   ],
   [
    "Osmotic pressure",
    [
     "\\Pi=iCRT,\\quad\\Pi V=i n_2RT",
     "\\Pi_{\\rm mix}=RT\\sum_i i_iC_i"
    ],
    "Dilute solution ke liye hai. Same T par isotonic solutions ki effective molarity equal hoti hai. Reverse osmosis ke liye applied pressure difference osmotic difference se bada chahiye."
   ],
   [
    "Molar mass shortcuts",
    [
     "M_2=\\frac{1000iKw_2}{w_1\\Delta T}",
     "M_2=\\frac{iw_2RT}{\\Pi V}"
    ],
    "Temperature shift mein both masses grams, osmotic method mein volume aur R consistent lo. Large biomolecules ke liye osmometry useful hai."
   ],
   [
    "Molar mass from vapour pressure",
    [
     "M_2=\\frac{w_2 M_1 p_1}{w_1(p_1^\\circ-p_1)}"
    ],
    "Ideal binary solution mein nonvolatile solute ka exact relation hai. Dilute limit mein numerator ka $p_1$ approximately $p_1^\\circ$ le sakte ho."
   ]
  ]
 ],
 [
  "Chemistry",
  6,
  "Physical & chemical equilibrium",
  [
   [
    "Dynamic and phase equilibrium",
    [
     "r_f=r_b"
    ],
    "Closed system mein melting–freezing, evaporation–condensation aur sublimation–deposition rates balance hote hain. Macroscopic values steady hain, amounts equal hona zaroori nahi."
   ],
   [
    "Henry’s law",
    [
     "p_i=K_Hx_i"
    ],
    "Dilute dissolved gas ke liye partial pressure lo. Same pressure par higher $K_H$ means lower solubility. Heating se many nonreacting gases ki water solubility ghatati hai, but temperature dependence is system-specific."
   ],
   [
    "Mass action and reaction quotient",
    [
     "Q=\\prod_i a_i^{\\nu_i},\\quad K=Q_{\\rm eq}",
     "K_c=\\frac{[C]^c[D]^d}{[A]^a[B]^b}"
    ],
    "Balanced equation ke powers lo. Pure solids aur liquids ki activities one hain. $Q<K$ par net forward reaction hota hai."
   ],
   [
    "Gas equilibrium",
    [
     "K_p=K_c(RT)^{\\Delta n_g}",
     "K_p=K_xP^{\\Delta n_g}"
    ],
    "Ideal gases ke conventional pressure aur concentration forms mein sirf gas coefficients count karo. $\\Delta n_g=0$ par dono equal hain."
   ],
   [
    "Changing the equation",
    [
     "K_{\\rm reverse}=K^{-1},\\quad K_{n\\times}=K^n",
     "K_{\\rm sum}=K_1K_2"
    ],
    "Reaction reverse, scale ya add karte waqt constant bhi transform karo."
   ],
   [
    "Free energy link",
    [
     "\\Delta_rG=\\Delta_rG^\\circ+RT\\ln Q=RT\\ln(Q/K)",
     "\\Delta_rG^\\circ=-RT\\ln K"
    ],
    "Dimensionless activities use karo. Equilibrium par actual reaction Gibbs energy zero hai. Large K thermodynamic preference batata hai, speed nahi."
   ],
   [
    "Temperature dependence",
    [
     "\\ln\\frac{K_2}{K_1}=\\frac{\\Delta_rH^\\circ}{R}\\left(\\frac1{T_1}-\\frac1{T_2}\\right)"
    ],
    "Approximately fixed reaction enthalpy lo. Heating endothermic direction ko favour karti hai. Catalyst equilibrium dono directions se jaldi laata hai."
   ],
   [
    "Le Chatelier’s principle",
    [],
    "Compression fewer gas moles ko favour karti hai. Ideal inert gas at fixed volume se partial pressures same, fixed total pressure par more gas moles favoured hain."
   ],
   [
    "Dissociation by pressure",
    [
     "\\ce{A <=> B + C},\\quad K_p=\\frac{\\alpha^2P}{1-\\alpha^2}",
     "\\ce{A <=> 2B},\\quad K_p=\\frac{4\\alpha^2P}{1-\\alpha^2}"
    ],
    "Pure gaseous A se start karo. Equilibrium total moles per initial mole $1+\\alpha$ hain. P final total pressure hai."
   ],
   [
    "Dissociation by density",
    [
     "\\frac{M_0}{\\bar M}=1+(\\nu-1)\\alpha"
    ],
    "Pure gas se $\\nu$ gas particles banein toh mass same aur total moles badhte hain. Vapour density ratio se bhi $\\alpha$ milta hai."
   ]
  ]
 ],
 [
  "Chemistry",
  6,
  "Ionic equilibrium",
  [
   [
    "Acid–base definitions",
    [],
    "Arrhenius water mein H⁺ ya OH⁻ badhata hai. Brønsted acid proton donor, Lewis acid electron-pair acceptor hai. Conjugate pair ek proton se differ karta hai."
   ],
   [
    "Water and pH",
    [
     "K_w=[\\ce{H+}][\\ce{OH-}],\\quad pX=-\\log_{10}X",
     "pH+pOH=pK_w,\\quad pH_{\\rm neutral}=pK_w/2"
    ],
    "Dilute concentrations use karo. $pK_w$ near 14 sirf 25 °C par lo. Heating se neutral pH bhi badal sakta hai."
   ],
   [
    "Strong acid dilution",
    [
     "[\\ce{H+}]=\\frac{C+\\sqrt{C^2+4K_w}}2"
    ],
    "Strong monoprotic acid extremely dilute ho toh water contribution include karo. Strong base ke liye same relation OH⁻ par lagao."
   ],
   [
    "Neutralization and excess",
    [
     "c_{\\rm excess}=\\frac{\\lvert n_{\\ce{H+}}-n_{\\ce{OH-}}\\rvert}{V_{\\rm total}}"
    ],
    "Strong acid aur strong base ke equivalents pehle cancel karo. Excess species se pH ya pOH decide karo."
   ],
   [
    "Conjugate strength",
    [
     "K_a=\\frac{[\\ce{H+}][\\ce{A-}]}{[\\ce{HA}]}",
     "K_aK_b=K_w,\\quad pK_a+pK_b=pK_w"
    ],
    "Conjugate pair ke liye relation hai. Lower pKa se stronger acid aur weaker conjugate base milta hai."
   ],
   [
    "Ostwald dilution law",
    [
     "K=\\frac{C\\alpha^2}{1-\\alpha}",
     "\\alpha=\\frac{\\sqrt{K^2+4KC}-K}{2C}"
    ],
    "Weak 1:1 electrolyte aur negligible water ionization lo. Small $\\alpha$ par $\\alpha\\simeq\\sqrt{K/C}$, dilution se ionization badhta hai."
   ],
   [
    "Weak acid and base",
    [
     "[\\ce{H+}]\\simeq\\sqrt{K_a C},\\quad pH\\simeq\\tfrac12(pK_a-\\log C)",
     "pOH\\simeq\\tfrac12(pK_b-\\log C)"
    ],
    "Common ion absent ho aur ionization small ho. Calculated fraction around 5% se zyada ho toh quadratic check karo."
   ],
   [
    "Polyprotic acid",
    [
     "\\ce{H2A}:\\ K_{a1}K_{a2}=\\frac{[\\ce{H+}]^2[\\ce{A^2-}]}{[\\ce{H2A}]}",
     "pH_{\\ce{HA-}}\\simeq\\tfrac12(pK_{a1}+pK_{a2})"
    ],
    "Well-separated constants mein first step usually dominate karta hai. Amphiprotic intermediate salt ke liye sufficient concentration par average shortcut lagao."
   ],
   [
    "Acid and base buffers",
    [
     "pH=pK_a+\\log\\frac{[\\ce{A-}]}{[\\ce{HA}]}",
     "pOH=pK_b+\\log\\frac{[\\ce{BH+}]}{[\\ce{B}]}"
    ],
    "Strong reagent pehle consume karo. Remaining conjugate pair ka mole ratio lo. Half-neutralization par weak acid ka pH pKa ke equal hai."
   ],
   [
    "Salt of weak acid and strong base",
    [
     "K_h=K_w/K_a,\\quad h\\simeq\\sqrt{K_h/C}",
     "pH\\simeq\\tfrac12(pK_w+pK_a+\\log C)"
    ],
    "Anion proton leta hai, OH⁻ banta hai. Small hydrolysis aur monovalent salt assume karo."
   ],
   [
    "Salt of strong acid and weak base",
    [
     "K_h=K_w/K_b,\\quad h\\simeq\\sqrt{K_h/C}",
     "pH\\simeq\\tfrac12(pK_w-pK_b-\\log C)"
    ],
    "Cation proton deta hai. Strong acid aur strong base ke salt mein significant hydrolysis nahi hoti."
   ],
   [
    "Salt of weak acid and weak base",
    [
     "K_h=\\frac{K_w}{K_aK_b},\\quad h\\simeq\\frac{\\sqrt{K_h}}{1+\\sqrt{K_h}}",
     "pH\\simeq\\tfrac12(pK_w+pK_a-pK_b)"
    ],
    "Simple 1:1 salt mein free H⁺ aur OH⁻ charge contribution negligible ho. Acid aur base ki relative strength decide karti hai."
   ],
   [
    "Solubility product",
    [
     "K_{sp}=[M]^a[X]^b=(as)^a(bs)^b"
    ],
    "Pure water mein $M_aX_b$ ki molar solubility s lo jab side reactions absent hon. 1:2 salt ke liye $4s^3$, 2:3 ke liye $108s^5$."
   ],
   [
    "Common ion and precipitation",
    [
     "Q_{sp}>K_{sp}\\Rightarrow\\text{precipitation}",
     "s_{\\ce{MX}}\\simeq K_{sp}/C_{\\rm common}"
    ],
    "Mixing ke baad diluted concentrations lo. Common ion excess dissociation suppress karta hai. Acid ya complexation free ions hata kar solubility badha sakti hai."
   ],
   [
    "Titration checkpoints",
    [
     "\\mathrm{pH}=pK_a\\quad (V=V_{\\rm eq}/2)",
     "\\mathrm{pOH}=pK_b\\quad (V=V_{\\rm eq}/2)"
    ],
    "Weak monoprotic acid–strong base aur weak monobasic base–strong acid ke half-equivalence points par buffer ratio 1 hai. Equivalence par salt hydrolysis check karo."
   ]
  ]
 ],
 [
  "Chemistry",
  7,
  "Redox & electrochemistry",
  [
   [
    "Oxidation state",
    [
     "\\sum_i a_i\\,ON_i=q_{\\rm species}"
    ],
    "Free element zero; F compounds mein −1, O peroxide mein −1 aur superoxide mein average −½. Fluorine compounds of oxygen mein O positive bhi ho sakta hai. H metal hydrides mein −1 hai. Increase se oxidation hota hai."
   ],
   [
    "Half-reaction balance",
    [
     "n_{e^-\\rm\\ lost}=n_{e^-\\rm\\ gained}"
    ],
    "Acidic medium mein O ko H₂O, H ko H⁺ aur charge ko electrons se balance karo. Basic medium mein H⁺ ko OH⁻ se neutralize karo."
   ],
   [
    "Equivalent concept",
    [
     "E_{\\rm wt}=M/f,\\quad N=fC",
     "n_{\\rm eq}=nf,\\quad N_1V_1=N_2V_2"
    ],
    "Equivalence par electron ya proton exchange equal hai. n-factor f medium aur actual products par depend karta hai."
   ],
   [
    "Disproportionation",
    [
     "n_{\\rm ox}\\Delta ON_{\\rm up}=n_{\\rm red}\\lvert\\Delta ON_{\\rm down}\\rvert"
    ],
    "Same oxidation state se lower aur higher states banti hain. Reverse pattern comproportionation hai."
   ],
   [
    "Conductance and cell constant",
    [
     "R=\\rho l/A,\\quad G=1/R",
     "\\kappa=G(l/A),\\quad l/A=\\kappa_{\\rm std}R_{\\rm std}"
    ],
    "Metals mein electrons aur electrolyte mein ions current carry karte hain. Temperature rise par ordinary metal resistance usually badhta hai; electrolyte conductivity usually badhti hai, but viscosity, speciation and solvent matter."
   ],
   [
    "Molar conductivity",
    [
     "\\Lambda_m=\\frac{1000\\kappa}{C}"
    ],
    "$\\kappa$ in S/cm aur C in mol/L se S cm²/mol milta hai. Ordinary dilute electrolyte mein further dilution se conductivity generally ghatati hai aur molar conductivity limiting value ki taraf badhti hai. Temperature fixed rakho."
   ],
   [
    "Kohlrausch law",
    [
     "\\Lambda_m^\\circ=\\sum_i\\nu_i\\lambda_i^\\circ",
     "\\Lambda_m\\simeq\\Lambda_m^\\circ-A\\sqrt C"
    ],
    "Infinite dilution par independent ionic contributions jodo. Square-root plot dilute strong electrolyte ke liye use karo."
   ],
   [
    "Weak electrolyte and solubility",
    [
     "\\alpha\\simeq\\Lambda_m/\\Lambda_m^\\circ",
     "s\\simeq\\frac{1000(\\kappa_{\\rm sat}-\\kappa_{\\rm water})}{\\Lambda_m^\\circ}"
    ],
    "Sparingly soluble salt ke saturated solution ko very dilute treat karo. Weak acid ka $K_a$ Ostwald relation se nikalo."
   ],
   [
    "Cell polarity and EMF",
    [
     "E_{\\rm cell}=E_{\\rm cathode}^{\\rm red}-E_{\\rm anode}^{\\rm red}"
    ],
    "Oxidation always anode, reduction cathode. Galvanic anode negative, electrolytic anode positive. EMF zero-current limit mein measure karo."
   ],
   [
    "Cell notation and salt bridge",
    [],
    "Galvanic notation mein anode left, cathode right. Electrons external wire mein anode se cathode jaate hain. Bridge ions electroneutrality maintain karte hain."
   ],
   [
    "Nernst equation",
    [
     "E=E^\\circ-\\frac{RT}{nF}\\ln Q",
     "E_{298}=E^\\circ-\\frac{0.05916}{n}\\log Q"
    ],
    "Balanced net reaction ka Q aur transferred electrons n lo. Equation scale karne par potential same rehta hai."
   ],
   [
    "Metal and amalgam electrode",
    [
     "E=E^\\circ+\\frac{RT}{zF}\\ln\\frac{a_{\\ce{M^{z+}}}}{a_M}"
    ],
    "Reduction mein pure metal activity one hai. Amalgam mein dissolved metal ki activity denominator mein rakho."
   ],
   [
    "Hydrogen electrode",
    [
     "E_{298}=-0.05916\\,pH-0.02958\\log(p_{\\ce{H2}}/p^\\circ)"
    ],
    "Pt conducting surface deta hai. SHE mein unit H⁺ activity aur standard hydrogen pressure par potential zero defined hai."
   ],
   [
    "Chloride and redox electrodes",
    [
     "E_{\\ce{AgCl}/\\ce{Ag}}=E^\\circ-\\frac{RT}F\\ln a_{\\ce{Cl-}}",
     "E_{\\ce{Fe^3+}/\\ce{Fe^2+}}=E^\\circ+\\frac{RT}F\\ln\\frac{a_{\\ce{Fe^3+}}}{a_{\\ce{Fe^2+}}}"
    ],
    "Anion electrode ka sign yaad rakho. Fe couple mein inert Pt electron transfer karta hai."
   ],
   [
    "Quinhydrone electrode",
    [
     "E_{298}=E^\\circ-0.05916\\,pH+0.02958\\log\\frac{a_Q}{a_{\\ce{QH2}}}"
    ],
    "Quinone reduction mein two protons aur two electrons lagte hain. Equal activities par final log term zero hai."
   ],
   [
    "Concentration cell",
    [
     "E=\\frac{RT}{zF}\\ln\\frac{a_{\\rm high}}{a_{\\rm low}}"
    ],
    "Identical metal electrodes, negligible junction potential aur different cation activities lo. Dilute side anode hai."
   ],
   [
    "Gibbs energy and equilibrium",
    [
     "\\Delta_rG=-nFE,\\quad\\Delta_rG^\\circ=-nFE^\\circ",
     "\\log K=\\frac{nE^\\circ}{0.05916}\\quad(298\\,\\mathrm K)"
    ],
    "Positive cell EMF forward spontaneous reaction deta hai. Potentials combine karne ke liye Gibbs energies add karo."
   ],
   [
    "Faraday’s electrolysis laws",
    [
     "Q=It,\\quad n_e=\\frac{Q}{F},\\quad F\\simeq96485\\,\\mathrm{C\\,mol^{-1}}",
     "w=\\frac{\\eta MIt}{zF}"
    ],
    "Current efficiency $\\eta$ fraction mein lo. Series cells mein equal charge pass hota hai aur mass equivalent weight ke proportional hai."
   ],
   [
    "Dry cell",
    [],
    "Leclanché cell primary hai. Zn container anode, MnO₂ cathode material, graphite collector aur NH₄Cl/ZnCl₂ paste electrolyte hai. Nominal voltage 1.5 V."
   ],
   [
    "Lead accumulator",
    [
     "\\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}"
    ],
    "Discharge mein dono plates par sulfate aur acid density kam hoti hai. Recharge mein reverse reaction hoti hai. Per cell lagbhag 2 V milta hai."
   ],
   [
    "Hydrogen–oxygen fuel cell",
    [
     "\\ce{2H2 + O2 -> 2H2O}",
     "\\eta_{\\max}=\\frac{\\Delta G}{\\Delta H}"
    ],
    "Continuous feed mein hydrogen oxidize aur oxygen reduce hoti hai. Alkaline medium mein cathode OH⁻ banata hai."
   ],
   [
    "Lead accumulator discharge",
    [
     "\\ce{Pb + SO4^2- -> PbSO4 + 2e-}",
     "\\ce{PbO2 + SO4^2- + 4H+ + 2e- -> PbSO4 + 2H2O}"
    ],
    "Dono electrodes par lead sulphate banta hai. Discharge mein sulphuric acid concentration ghatati hai. Charging mein reverse karo."
   ],
   [
    "Alkaline fuel cell electrodes",
    [
     "\\ce{2H2 + 4OH- -> 4H2O + 4e-}",
     "\\ce{O2 + 2H2O + 4e- -> 4OH-}"
    ],
    "Anode OH⁻ consume karta hai, cathode regenerate karta hai. Common species cancel karke net water formation dekho."
   ],
   [
    "Dry cell electrodes",
    [
     "\\ce{Zn -> Zn^2+ + 2e-}",
     "\\ce{MnO2 + NH4+ + e- -> MnO(OH) + NH3}"
    ],
    "Simplified Leclanché model mein zinc container anode aur graphite current collector hai. Manganese +4 se +3 hota hai."
   ]
  ]
 ],
 [
  "Chemistry",
  8,
  "Chemical kinetics",
  [
   [
    "Average and instantaneous rate",
    [
     "r=-\\frac1a\\frac{d[A]}{dt}=\\frac1p\\frac{d[P]}{dt}",
     "r_{\\rm av}=-\\frac{\\Delta[A]}{a\\Delta t}"
    ],
    "Constant volume par balanced equation ke coefficients se normalize karo. Tangent instantaneous aur secant average rate deta hai."
   ],
   [
    "Rate law and order",
    [
     "r=k[A]^m[B]^n,\\quad s=m+n",
     "[k]=(\\mathrm{mol\\,L^{-1}})^{1-s}\\mathrm{time}^{-1}"
    ],
    "Order experimentally milta hai, fractional ya negative bhi ho sakta hai. Molecularity elementary step ka positive integer count hai."
   ],
   [
    "Initial rates and pressure",
    [
     "m=\\frac{\\log(r_2/r_1)}{\\log([A]_2/[A]_1)}",
     "[A]=P_A/(RT)"
    ],
    "Same temperature aur baaki concentrations fixed rakho. Slow elementary step ke intermediates ko fast pre-equilibrium se eliminate karo."
   ],
   [
    "Zero order",
    [
     "-\\frac{d[A]}{dt}=k",
     "[A]_t=[A]_0-kt,\\quad t_{1/2}=\\frac{[A]_0}{2k}",
     "t_{\\rm end}=[A]_0/k"
    ],
    "Disappearance rate constant hai. Concentration versus time straight line ka slope negative k hai. Completion ke baad extrapolate mat karo."
   ],
   [
    "First order",
    [
     "-\\frac{d[A]}{dt}=k[A]",
     "[A]_t=[A]_0e^{-kt}",
     "k=\\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t},\\quad t_{1/2}=\\frac{\\ln2}k"
    ],
    "Natural-log plot slope negative k, decimal-log slope $-k/2.303$. Half-life initial concentration se independent hai."
   ],
   [
    "First-order fraction",
    [
     "\\frac{[A]_t}{[A]_0}=2^{-t/t_{1/2}}",
     "t_{x\\%}=\\frac{2.303}k\\log\\frac{100}{100-x}"
    ],
    "90%, 99% aur 99.9% completion times ka ratio 1, 2, 3 hai."
   ],
   [
    "Titration and physical measurements",
    [
     "k=\\frac1{t_2-t_1}\\ln\\frac{X_\\infty-X_{t_1}}{X_\\infty-X_{t_2}}"
    ],
    "First-order reaction mein observable extent se linearly linked ho. Final reading ka gap remaining reactant track karta hai."
   ],
   [
    "Gaseous decomposition",
    [
     "P_{A,t}=P_{A,0}-\\frac{P_t-P_0}{\\nu-1}"
    ],
    "Fixed T,V par one mole A se $\\nu\\ne1$ gaseous product moles milte hain. First-order law mein remaining partial pressure use karo."
   ],
   [
    "Pseudo-first order",
    [
     "k_{\\rm obs}=k[B]_0^n,\\quad r=k_{\\rm obs}[A]"
    ],
    "Large excess B ki concentration almost fixed hai. Aqueous ester hydrolysis classic example hai."
   ],
   [
    "Arrhenius equation",
    [
     "k=Ae^{-E_a/(RT)}",
     "\\ln\\frac{k_2}{k_1}=\\frac{E_a}{R}\\left(\\frac1{T_1}-\\frac1{T_2}\\right)"
    ],
    "Natural-log k versus inverse Kelvin slope $-E_a/R$ hai. Fixed A aur activation energy assume karo."
   ],
   [
    "Catalysis and collisions",
    [
     "E_{a,f}-E_{a,r}=\\Delta E_{\\rm reaction}",
     "r=P Z_{AB}e^{-E_a/(RT)}"
    ],
    "Same energy diagram mein barrier difference lo. Effective collisions ke liye energy aur orientation factor P dono chahiye. Catalyst alternate path deta hai."
   ],
   [
    "Parallel first-order channels",
    [
     "k_{\\rm obs}=k_1+k_2",
     "[A]_t=[A]_0 e^{-(k_1+k_2)t}",
     "\\frac{[B]}{[C]}=\\frac{k_1}{k_2}"
    ],
    "A se B aur C independent irreversible 1:1 channels hain. Dono products initially absent hon aur aage react na karein."
   ]
  ]
 ],
 [
  "Chemistry",
  9,
  "Periodicity",
  [
   [
    "Modern periodic law",
    [
     "s^1\\!-\\!s^2,\\quad ns^2np^{1-6},\\quad (n-1)d,\\quad (n-2)f"
    ],
    "Atomic number se periodicity aati hai. Differentiating subshell block batata hai. He configuration 1s² ke saath group 18 mein hai."
   ],
   [
    "Effective nuclear charge",
    [
     "Z_{\\rm eff}\\simeq Z-\\sigma"
    ],
    "Same shell penetration order s > p > d > f hai. Period mein nuclear charge badhta hai aur incomplete shielding se radius ghatta hai."
   ],
   [
    "Atomic and ionic radius",
    [
     "r_{\\rm cation}<r_{\\rm atom}<r_{\\rm anion}"
    ],
    "Same element ke liye compare karo. Group mein new shell se size usually badhta hai. Noble gas van der Waals radius ko covalent radius se seedha compare mat karo."
   ],
   [
    "Isoelectronic series",
    [
     "\\ce{N^3-}>\\ce{O^2-}>\\ce{F-}>\\ce{Na+}>\\ce{Mg^2+}>\\ce{Al^3+}"
    ],
    "Equal electron count par higher proton count se smaller radius milta hai."
   ],
   [
    "Ionization enthalpy",
    [
     "IE_1<IE_2<IE_3"
    ],
    "Same atom mein successive costs badhte hain. Core electron se pehle big jump valence count batata hai. Across period generally increase aur down group decrease hota hai."
   ],
   [
    "Ionization exceptions",
    [
     "IE(\\ce{Be})>IE(\\ce{B}),\\quad IE(\\ce{N})>IE(\\ce{O})"
    ],
    "New p electron removal easier hai. Paired p electron repulsion bhi removal easy banata hai. Mg/Al aur P/S mein pattern repeat hota hai."
   ],
   [
    "Electron gain enthalpy",
    [
     "\\Delta_{\\rm eg}H(\\ce{Cl})<\\Delta_{\\rm eg}H(\\ce{F})",
     "\\Delta_{\\rm eg}H(\\ce{S})<\\Delta_{\\rm eg}H(\\ce{O})"
    ],
    "Compact 2p shell repulsion se gain less exothermic hai. Second electron addition gaseous anion ke liye endothermic hai."
   ],
   [
    "Reactivity and valence",
    [],
    "Across period basic oxides se amphoteric phir acidic oxides aate hain. Alkali metals down group electrons more easily lose karte hain. Nonmetal electronegativity usually up-right badhti hai."
   ]
  ]
 ],
 [
  "Chemistry",
  10,
  "p-block trends & exceptions",
  [
   [
    "Valence and inert pair",
    [
     "ns^2np^x,\\quad x=1,\\ldots,6"
    ],
    "Heavy p-block mein ns pair bonding mein kam participate karta hai. Tl(I), Pb(II), Bi(III) stabilize hote hain. Pb(IV) often oxidizing hai."
   ],
   [
    "First-member anomaly",
    [],
    "Small size, high electronegativity aur compact 2p orbitals se strong multiple bonds possible hain. Second-period centre octet expand nahi karta. B–Si diagonal similarity yaad karo."
   ],
   [
    "Group 13 · boron family",
    [
     "ns^2np^1,\\quad +3,\\ +1"
    ],
    "B covalent metalloid aur electron deficient Lewis acid centres banata hai. Al₂O₃ amphoteric hai. Ga ka radius poor d shielding se Al ke close hai."
   ],
   [
    "Boron halides and hydrides",
    [
     "\\ce{BF3}<\\ce{BCl3}<\\ce{BBr3}"
    ],
    "Usual strong-base adduct trend mein BF₃ back donation aur distortion cost yaad karo. Diborane bridges three-centre two-electron bonds hain."
   ],
   [
    "Group 14 · carbon family",
    [
     "ns^2np^2,\\quad +4,\\ +2,\\ -4"
    ],
    "Carbon strong catenation aur multiple bonds deta hai. Diamond 3D network, graphite layered conductor hai. Down group metallic character aur +2 stability badhte hain."
   ],
   [
    "Carbon versus silicon",
    [],
    "CO₂ discrete molecules aur SiO₂ covalent network hai. SiCl₄ water se easily hydrolyse hota hai, CCl₄ resistant hai. Group hydrides ki thermal stability generally down group ghatati hai."
   ],
   [
    "Group 15 · nitrogen family",
    [
     "ns^2np^3,\\quad -3,\\ +3,\\ +5"
    ],
    "Strong N₂ triple bond se low reactivity hai. Nitrogen pentahalide nahi banata. Lone-pair repulsion se N–N single bond comparatively weak hai."
   ],
   [
    "Pnictogen hydrides",
    [
     "\\ce{NH3}>\\ce{PH3}>\\ce{AsH3}>\\ce{SbH3}"
    ],
    "Basicity, bond angle aur thermal stability ka common order yaad karo. Reducing tendency reverse hai. NH₃ mein hydrogen bonding hai."
   ],
   [
    "Group 16 · oxygen family",
    [
     "ns^2np^4,\\quad -2,\\ +4,\\ +6"
    ],
    "O mostly −2 aur OF₂ mein +2 hai. S catenation aur expanded valence dikhata hai. O₂ paramagnetic hai aur water hydrogen bonding se unusually high boil karta hai."
   ],
   [
    "Chalcogen hydrides",
    [
     "\\ce{H2O}<\\ce{H2S}<\\ce{H2Se}<\\ce{H2Te}"
    ],
    "Acidity aur reducing tendency down group badhti hai. Bond strength aur thermal stability ghatati hain."
   ],
   [
    "Group 17 · halogens",
    [
     "ns^2np^5,\\quad \\ce{F2}>\\ce{Cl2}>\\ce{Br2}>\\ce{I2}"
    ],
    "Aqueous oxidizing power ka order hai. F compounds mein −1 hota hai. F–F weak bond aur F⁻ hydration strong oxidizing behaviour support karte hain."
   ],
   [
    "Hydrogen halides",
    [
     "\\ce{HF}<\\ce{HCl}<\\ce{HBr}<\\ce{HI}"
    ],
    "Intrinsic acid strength aur reducing tendency is direction mein badhti hain. HF hydrogen bonding aur strong H–F bond se exceptional hai. Water strong acids ko level karta hai."
   ],
   [
    "Group 18 · noble gases",
    [
     "ns^2np^6,\\quad\\ce{He}:1s^2"
    ],
    "Closed shell se high ionization energy aur low reactivity hai. Down group polarizability aur boiling point badhte hain. Xe fluorides aur oxides banata hai, He exceptionally inert hai."
   ]
  ]
 ],
 [
  "Chemistry",
  11,
  "d- and f-block elements",
  [
   [
    "Transition character",
    [
     "(n-1)d^{1-10}ns^{0-2}"
    ],
    "Atom ya common cation mein partially filled d subshell chahiye. Zn, Cd, Hg typical transition elements nahi hain. Cation mein ns pehle empty hota hai."
   ],
   [
    "Occurrence and physical trends",
    [],
    "Reactive metals oxides ke form mein, many later metals sulfides mein milte hain. Strong metallic bonding se mostly high melting point, density aur hardness milti hai. Mn aur Zn deviations yaad karo."
   ],
   [
    "Radii and ionization",
    [],
    "First series mein radii shuru mein ghatte, middle mein nearly constant aur end par thode badhte hain. Ionization generally badhti hai par pairing aur exchange se irregularities milti hain."
   ],
   [
    "Oxidation states",
    [
     "d^n:\\quad n=\\text{group number}-\\text{oxidation state}"
    ],
    "Close 3d, 4s energies se variable states milti hain. Sc(III), Ti(IV), V(V), Cr(VI), Mn(VII) highest common trend hai. O aur F high states stabilize karte hain."
   ],
   [
    "Stable configurations",
    [
     "\\ce{Cr^3+}:d^3,\\quad \\ce{Mn^2+},\\ce{Fe^3+}:d^5",
     "\\ce{Cu+},\\ce{Zn^2+}:d^{10}"
    ],
    "Hydration bhi stability decide karti hai. Aqueous Cu⁺ disproportionation se Cu²⁺ aur Cu bante hain."
   ],
   [
    "Magnetic moment",
    [
     "\\mu_{\\rm so}=\\sqrt{n(n+2)}\\,\\mathrm{BM}"
    ],
    "n unpaired electrons lo. One to five unpaired ke liye moments 1.73, 2.83, 3.87, 4.90, 5.92 BM hain."
   ],
   [
    "Ion colours",
    [],
    "Hydrated Ti³⁺ violet, Cr³⁺ violet ya green depending on ligands, Mn²⁺ pale pink, Fe²⁺ pale green, Cu²⁺ blue. d⁰ aur d¹⁰ mein d–d colour absent, charge transfer possible hai."
   ],
   [
    "Alloys and interstitial solids",
    [],
    "Similar radii substitutional alloys favour karte hain. C, H, N jaise small atoms interstices fill karte hain. Interstitial compounds usually hard aur conducting hote hain."
   ],
   [
    "Catalysis and complexes",
    [],
    "Transition metals variable oxidation states aur adsorption se catalysis karte hain. Haber mein Fe, Contact mein V₂O₅, hydrogenation mein Ni yaad karo. Small charged ions ligand donors bind karte hain."
   ],
   [
    "Chromite to chromate",
    [
     "\\ce{4FeCr2O4 + 8Na2CO3 + 7O2 -> 8Na2CrO4 + 2Fe2O3 + 8CO2}"
    ],
    "Chromite ka oxidative alkaline fusion yellow chromate deta hai. Cr(III) se Cr(VI) hota hai."
   ],
   [
    "Chromate–dichromate",
    [
     "\\ce{2CrO4^2- + 2H+ <=> Cr2O7^2- + H2O}",
     "\\ce{Na2Cr2O7 + 2KCl -> K2Cr2O7 + 2NaCl}"
    ],
    "Acid se orange dichromate, alkali se yellow chromate. Less soluble potassium salt crystallize hota hai."
   ],
   [
    "Dichromate reduction",
    [
     "\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}"
    ],
    "Acidic medium mein n-factor 6 hai. Fe²⁺ ko Fe³⁺ mein oxidize karta hai. Pure stable potassium dichromate primary standard hai."
   ],
   [
    "Pyrolusite to permanganate",
    [
     "\\ce{2MnO2 + 4KOH + O2 -> 2K2MnO4 + 2H2O}",
     "\\ce{MnO4^2- -> MnO4- + e-}"
    ],
    "Alkaline oxidation se green manganate, electrolytic oxidation se purple permanganate banta hai. Purple colour charge transfer se hai."
   ],
   [
    "Manganate disproportionation",
    [
     "\\ce{3MnO4^2- + 4H+ -> 2MnO4- + MnO2 + 2H2O}"
    ],
    "Strong alkali manganate stabilize karti hai. Acidity badhne par Mn(VI) se Mn(VII) aur Mn(IV) bante hain."
   ],
   [
    "Permanganate endpoints",
    [
     "\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}",
     "\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}",
     "\\ce{MnO4- + e- -> MnO4^2-}"
    ],
    "Acidic, neutral ya weak alkaline, strongly alkaline ke typical n-factors 5, 3, 1 hain. Titration mein KMnO₄ self-indicator hai."
   ],
   [
    "Lanthanoids and contraction",
    [
     "[\\ce{Xe}]\\,4f^{0-14}5d^{0-1}6s^2"
    ],
    "+3 common hai, Ce⁴⁺, Eu²⁺, Yb²⁺ exceptions hain. Weak 4f shielding se radii aur hydroxide basicity ghatte hain. Zr aur Hf similar size ke hain."
   ],
   [
    "Actinoids",
    [
     "[\\ce{Rn}]\\,5f^{0-14}6d^{0-2}7s^2\\ \\text{(typical)}"
    ],
    "5f, 6d, 7s energies close hone se early members multiple oxidation states dikhate hain. Sab radioactive hain. Poor 5f shielding contraction deti hai."
   ]
  ]
 ],
 [
  "Chemistry",
  12,
  "Coordination compounds",
  [
   [
    "Werner’s theory",
    [],
    "Primary valence oxidation state aur secondary valence coordination number se relate karo. Coordination sphere ke bahar ke counterions solution mein dissociate hote hain."
   ],
   [
    "Ion count and precipitation",
    [
     "\\ce{[Co(NH3)5Cl]Cl2 -> [Co(NH3)5Cl]^2+ + 2Cl-}"
    ],
    "One formula unit se three ions aur excess Ag⁺ ke saath initially two AgCl milte hain. Bound chloride ko free mat gino."
   ],
   [
    "Charge and denticity",
    [
     "x_M=q_{\\rm complex}-\\sum_i n_iq_i",
     "CN=\\sum_i n_i d_i"
    ],
    "Direct donor atoms count karo. en aur oxalate bidentate, EDTA usually hexadentate. Ambidentate nitrite ek time par ek donor se bind kar sakta hai."
   ],
   [
    "Chelation and stability",
    [
     "\\beta_n=\\frac{[\\ce{ML_n}]}{[M][L]^n}=\\prod_{i=1}^n K_i"
    ],
    "Multidentate ligand rings banata hai. Similar donor groups compare karne par chelate effect often stability badhata hai."
   ],
   [
    "Effective atomic number",
    [
     "EAN=Z-x_M+2CN"
    ],
    "Simple two-electron donor sites ke liye shortcut hai. Noble gas count useful clue hai par universal requirement nahi."
   ],
   [
    "IUPAC naming",
    [],
    "Cation phir anion bolo. Complex mein alphabetic ligand names, metal, Roman oxidation state lo. Multipliers sorting mein ignore karo. Anionic complex mein metal name ka end ate hota hai."
   ],
   [
    "Ligand names",
    [],
    "NH₃ ammine, H₂O aqua, CO carbonyl, Cl⁻ chlorido aur CN⁻ cyanido hain. Complex ligand names ke liye bis, tris use karo. K₄[Fe(CN)₆] potassium hexacyanidoferrate(II) hai."
   ],
   [
    "Structural isomers",
    [],
    "Ionisation mein counterion exchange, hydrate mein coordinated aur lattice water exchange. Linkage mein donor atom badalta hai. Coordination isomerism mein do complex ions ke ligands swap hote hain."
   ],
   [
    "Geometric isomers",
    [
     "\\mathrm{MA_2B_2}:\\ \\text{cis/trans in square planar}",
     "\\mathrm{MA_4B_2}:\\ \\text{cis/trans in octahedral}",
     "\\mathrm{MA_3B_3}:\\ \\text{fac/mer in octahedral}"
    ],
    "Tetrahedral MA₂B₂ ka one arrangement hai. Fac mein three like donors mutually cis, mer mein ek trans pair hota hai."
   ],
   [
    "Optical isomers",
    [
     "\\ce{[Co(en)3]^3+}:\\ \\Delta,\\Lambda"
    ],
    "Non-superimposable mirror images check karo. Octahedral cis-[Co(en)₂Cl₂]⁺ optical pair deta hai, trans form achiral hai."
   ],
   [
    "VBT geometry",
    [
     "CN=2:\\ sp,\\quad CN=4:\\ sp^3\\ \\text{or}\\ dsp^2",
     "CN=6:\\ d^2sp^3\\ \\text{or}\\ sp^3d^2"
    ],
    "Linear, tetrahedral ya square planar, phir inner ya outer orbital octahedral map karo. Pairing actual d count aur ligand field se decide karo."
   ],
   [
    "Nickel(II) comparison",
    [
     "\\ce{[Ni(CN)4]^2-}:\\ dsp^2,\\ n_u=0",
     "\\ce{[NiCl4]^2-}:\\ sp^3,\\ n_u=2"
    ],
    "Dono d⁸ hain. Strong field cyanide square planar diamagnetic aur chloride tetrahedral paramagnetic deta hai."
   ],
   [
    "Octahedral splitting",
    [
     "E(t_{2g})=-0.4\\Delta_o,\\quad E(e_g)=+0.6\\Delta_o",
     "E_{\\rm CF}=(-0.4n_t+0.6n_e)\\Delta_o"
    ],
    "Axes wale $d_{x^2-y^2},d_{z^2}$ higher hain. Pairing cost maangi ho toh reference ke relative extra pairs ka P jodo."
   ],
   [
    "Tetrahedral splitting",
    [
     "E_{\\rm CF}=(-0.6n_e+0.4n_{t_2})\\Delta_t",
     "\\Delta_t\\approx\\tfrac49\\Delta_o"
    ],
    "Same metal, oxidation state aur ligands compare karo. Lower e pair aur weak splitting se usually high spin milta hai."
   ],
   [
    "Spectrochemical series",
    [
     "\\ce{I-}<\\ce{Br-}<\\ce{Cl-}<\\ce{F-}<\\ce{C2O4^2-}",
     "<\\ce{H2O}<\\ce{NH3}<\\mathrm{en}<\\ce{NO2-}<\\ce{CN-}<\\ce{CO}"
    ],
    "Right jaane par splitting generally badhti hai. Higher oxidation state aur 4d/5d metals bhi stronger splitting favour karte hain."
   ],
   [
    "Spin choice and colour",
    [
     "\\Delta_o>P\\Rightarrow\\text{low spin for }d^4\\text{ to }d^7",
     "\\Delta E=hc/\\lambda,\\quad\\Delta E_m=N_Ahc/\\lambda"
    ],
    "Weak field mein pehle singly fill karo. d⁶ high spin mein four unpaired, low spin mein zero. Observed colour absorbed light ka complementary hai."
   ],
   [
    "Applications",
    [],
    "AgCl ammonia se soluble diamminesilver(I) deta hai. Gold extraction mein cyanide complex, hardness titration mein EDTA, haemoglobin mein Fe, chlorophyll mein Mg aur B₁₂ mein Co yaad karo."
   ]
  ]
 ],
 [
  "Chemistry",
  13,
  "Purification & elemental analysis",
  [
   [
    "Crystallization",
    [],
    "Hot solvent mein solubility high, cold mein low. Insoluble impurity hot filtration se niklegi, soluble impurity mother liquor mein rahegi."
   ],
   [
    "Sublimation",
    [],
    "Camphor, naphthalene ya benzoic acid solid se vapour ban sakte hain. Nonvolatile residue alag rahega."
   ],
   [
    "Distillation choices",
    [],
    "Boiling points door hon toh simple, paas hon toh fractional distillation. Reduced pressure se high boiling, heat-sensitive liquid ka boiling point ghatta hai."
   ],
   [
    "Steam distillation",
    [
     "P=P_A^\\circ+P_W^\\circ",
     "\\frac{m_A}{m_W}=\\frac{P_A^\\circ M_A}{P_W^\\circ M_W}"
    ],
    "Water ke saath immiscible, steam-volatile liquid ke vapour pressures add karo. Total external pressure tak pahunchte hi boiling hogi."
   ],
   [
    "Differential extraction",
    [
     "K_D=C_{\\rm org}/C_{\\rm aq}",
     "m_n=m_0\\left(\\frac{V_{\\rm aq}}{V_{\\rm aq}+K_D V_{\\rm org}}\\right)^n"
    ],
    "Same molecular species aur fixed temperature par har baar fresh organic volume lo. Multiple small extractions zyada effective hain."
   ],
   [
    "Chromatography",
    [
     "R_f=\\frac{\\text{distance of spot centre}}{\\text{distance of solvent front}}"
    ],
    "Dono distances baseline se. TLC mein stationary phase se strong adsorption ka matlab low $R_f$. Paper chromatography mainly partition par hai."
   ],
   [
    "Combustion analysis",
    [
     "\\%C=\\frac{12m_{\\ce{CO2}}}{44w}100",
     "\\%H=\\frac{2m_{\\ce{H2O}}}{18w}100"
    ],
    "Sample mass $w$ aur products ki mass same units mein. Oxygen by difference tabhi jab baaki sab elements accounted hon."
   ],
   [
    "Dumas nitrogen",
    [
     "\\%N=\\frac{28(P-p_{\\rm water})V}{RTw}100"
    ],
    "Moist nitrogen se water vapour pressure hatao. $w$ grams mein aur gas constant pressure-volume units se match karo."
   ],
   [
    "Kjeldahl nitrogen",
    [
     "\\%N=\\frac{1.4(N_aV_a-N_bV_b)}{w}"
    ],
    "Acid aur back-titration base ke volumes mL mein, sample grams mein. Standard method nitro, azo aur ring nitrogen ke liye unsuitable hai."
   ],
   [
    "Carius halogens",
    [
     "\\%X=\\frac{M_X m_{\\ce{AgX}}}{M_{\\ce{AgX}}w}100"
    ],
    "Cl, Br, I ka mass silver halide se. AgF soluble hone ke kaaran fluorine ka yeh method fail hota hai."
   ],
   [
    "Sulphur and phosphorus",
    [
     "\\%S=\\frac{32m_{\\ce{BaSO4}}}{233w}100",
     "\\%P=\\frac{62m_{\\ce{Mg2P2O7}}}{222w}100"
    ],
    "Precipitate mein analyte atoms count karo. Phosphomolybdate $\\ce{(NH4)3PO4.12MoO3}$ mein ek P hai."
   ],
   [
    "Empirical to molecular",
    [
     "r_i=\\frac{\\%i}{A_i}",
     "n=\\frac{M}{M_{\\rm empirical}}"
    ],
    "Smallest mole ratio se divide karo. Fraction bache toh sabko same factor se multiply karo. Molecular subscripts empirical ke $n$ times hain."
   ]
  ]
 ],
 [
  "Chemistry",
  14,
  "Organic foundations & nomenclature",
  [
   [
    "Tetravalency and hybridization",
    [
     "sp^3:109.5^\\circ,\\quad sp^2:120^\\circ,\\quad sp:180^\\circ"
    ],
    "Carbon ke sigma bonds aur lone pairs count karo. Double bond mein ek pi, triple mein do pi. Planar carbocation ke paas vacant p orbital hai."
   ],
   [
    "Homologous series",
    [
     "\\Delta M\\simeq14\\ \\mathrm{g\\,mol^{-1}}"
    ],
    "Adjacent members mein $\\ce{CH2}$ ka difference hota hai. Same functional group se similar reactions milti hain, physical properties gradually badalti hain."
   ],
   [
    "Functional group recognition",
    [
     "\\ce{R-X,\\ R-OH,\\ R-O-R',\\ R-SH,\\ R-S-R'}",
     "\\ce{R-NH2,\\ R-NO2,\\ R-CN,\\ R-CONH2}"
    ],
    "Attachment atom dekho. Nitrile ka carbon chain ka part hai. Isocyanide mein alkyl group nitrogen par hai. Thiol aur thioether oxygen analogues se yaad karo."
   ],
   [
    "IUPAC parent and numbering",
    [],
    "Principal functional group ko suffix do. Usko include karne wali suitable parent chain chuno. Locants mein pehle suffix, phir multiple bonds, phir prefixes. First point of difference dekho."
   ],
   [
    "Common priority order",
    [
     "\\ce{COOH > SO3H > COOR > COCl > CONH2 > CN}",
     "\\ce{CHO > CO > OH > NH2}"
    ],
    "Yeh common suffix priority hai. Halo, nitro aur alkoxy prefix hain. Alphabetical order mein di, tri jaise multiplicative prefixes ignore karo."
   ],
   [
    "Trivial names",
    [
     "\\ce{HCHO,\\ CH3CHO,\\ CH3COCH3,\\ CH3COOH}"
    ],
    "Sequence formaldehyde, acetaldehyde, acetone, acetic acid. Toluene methylbenzene hai, anisole methoxybenzene aur aniline benzenamine."
   ],
   [
    "Degree of unsaturation",
    [
     "\\mathrm{DBE}=\\frac{2C+2+N-H-X}{2}"
    ],
    "Ordinary neutral formula mein O aur divalent S ignore karo. Ring ya pi bond ek DBE, triple bond do. Benzene ka DBE chaar."
   ],
   [
    "Structural isomerism",
    [],
    "Skeleton badle toh chain, functional group ki location badle toh position, group badle toh functional. Heteroatom ke dono taraf carbon distribution badle toh metamerism."
   ],
   [
    "Tautomerism",
    [
     "\\ce{RCOCH2R' <=> R-C(OH)=CHR'}"
    ],
    "Proton aur pi bond dono shift hote hain. Conjugation, aromaticity aur intramolecular H-bond enol ko stabilize kar sakte hain."
   ],
   [
    "Chirality and stereoisomer count",
    [
     "N_{\\max}=2^n"
    ],
    "Independent binary stereogenic elements count karo. Symmetry se duplicates aur meso structures hatao. Do equivalent centres wale tartaric acid mein teen stereoisomers hain."
   ],
   [
    "Enantiomers and optical activity",
    [
     "ee=\\frac{\\lvert n_R-n_S\\rvert}{n_R+n_S}100\\%"
    ],
    "Non-superimposable mirror pair enantiomers hain. Meso mein internal symmetry, racemate mein equal opposite rotations. R/S se rotation ka sign predict nahi hota."
   ],
   [
    "CIP and Fischer",
    [],
    "Higher atomic number ko priority, isotopes mein higher mass. Lowest priority peeche ho toh clockwise R. Fischer mein horizontal bonds saamne hain, vertical peeche."
   ],
   [
    "Geometrical isomerism",
    [],
    "Alkene ke har carbon par do different groups chahiye. High-priority groups same side Z, opposite E. Restricted rotation rings mein bhi cis/trans deti hai."
   ],
   [
    "Bond fission",
    [
     "\\ce{A-B -> A^. + B^.}",
     "\\ce{A-B -> A+ + B-}"
    ],
    "Homolysis mein ek electron har atom ko. Heterolysis mein pair ek atom ko. Curved arrow electron source se start karo."
   ],
   [
    "Electrophile and nucleophile",
    [],
    "Lewis acid electron pair accept karta hai, jaise $\\ce{BF3}$. Lewis base pair donate karta hai, jaise $\\ce{NH3}$. Ambident nucleophile ke do attacking sites ho sakte hain."
   ],
   [
    "Inductive and electromeric effects",
    [],
    "Inductive polarization sigma bonds mein distance ke saath ghatta hai. Electromeric effect attacking reagent ki presence mein pi pair ka temporary complete shift hai."
   ],
   [
    "Resonance and mesomeric effects",
    [],
    "Atoms fixed rakho, sirf electrons move karo. Complete octets, kam charge separation aur negative charge electronegative atom par major contributor favour karte hain."
   ],
   [
    "Hyperconjugation",
    [
     "N_{\\rm usual\\ no\\ bond\\ forms}=N_{\\alpha\\text{-H}}"
    ],
    "Adjacent C–H sigma bond ka p ya pi orbital se overlap dekho. Ordinary alkyl carbocations aur radicals mein $3^\\circ>2^\\circ>1^\\circ>\\text{methyl}$."
   ],
   [
    "Intermediate stability",
    [],
    "Allylic aur benzylic resonance pehle check karo. Simple alkyl carbanions mein alkyl donation destabilize karti hai. Higher s character negative charge ko stabilize karta hai."
   ],
   [
    "Acidity and basicity",
    [
     "pK_a=-\\log K_a"
    ],
    "Conjugate base jitna stable, acid utna strong. Basicity ke liye lone pair availability, resonance, steric hindrance aur solvent ko saath dekho."
   ],
   [
    "Reaction families",
    [],
    "Substitution mein group replace hota hai. Addition mein pi bond consume hota hai. Elimination mein pi bond banta hai. Rearrangement mein hydride ya alkyl shift se skeleton ya charge location badalti hai."
   ],
   [
    "Stereoisomer count with equivalent ends",
    [
     "N_{\\rm even}=2^{n-1}+2^{n/2-1}"
    ],
    "Even n aur sirf end-for-end symmetric Fischer chains ke liye jahan reversal plus left-right swap hi extra equivalence hai. Even n par inverted-palindrome arrangements fixed hote hain. Example mein n=4 se 10 milte hain."
   ]
  ]
 ],
 [
  "Chemistry",
  15,
  "Alkanes, alkenes & alkynes",
  [
   [
    "Open chain hydrocarbons",
    [
     "\\ce{C_nH_{2n+2}},\\quad\\ce{C_nH_{2n}},\\quad\\ce{C_nH_{2n-2}}"
    ],
    "Sequence saturated, one double, one triple. Ring aur alkene same molecular formula share kar sakte hain. Branching usually boiling point ghataati hai."
   ],
   [
    "Complete combustion",
    [
     "\\ce{C_xH_y}+(x+y/4)\\ce{O2}\\to x\\ce{CO2}+(y/2)\\ce{H2O}"
    ],
    "Carbon pehle, hydrogen second, oxygen last balance karo. Cooling ke baad condensed water ko dry gas volume mein mat gino."
   ],
   [
    "Wurtz and coupling",
    [
     "\\ce{2RX + 2Na -> R-R + 2NaX}"
    ],
    "Dry ether mein symmetric alkane best. Mixed halides se mixture. Kolbe electrolysis mein carboxylate se $\\ce{CO2}$ loss ke baad radicals couple karte hain."
   ],
   [
    "Decarboxylation",
    [
     "\\ce{RCOONa + NaOH ->[CaO][heat] RH + Na2CO3}"
    ],
    "Soda lime ek carbon kam karta hai. Grignard reagent ka hydrolysis bhi RH deta hai, par R ka skeleton same rehta hai."
   ],
   [
    "Ethane conformations",
    [
     "\\phi=60^\\circ\\ \\text{staggered},\\quad 0^\\circ\\ \\text{eclipsed}"
    ],
    "Newman mein C–C axis ke along dekho, sawhorse mein oblique. Staggered mein torsional strain minimum, eclipsed mein maximum."
   ],
   [
    "Radical halogenation",
    [
     "\\ce{Cl2 ->[h\\nu] 2Cl^.}",
     "\\ce{Cl^. + RH -> HCl + R^.}",
     "\\ce{R^. + Cl2 -> RCl + Cl^.}"
    ],
    "Initiation, do propagation steps aur radical combination se termination. Bromination zyada selective hai. Product ratio ke liye equivalent H count ko relative reactivity se multiply karo."
   ],
   [
    "Alkene preparation",
    [
     "\\ce{RCH2CH2X ->[alc. KOH] RCH=CH2}",
     "\\ce{RCHXCHXR' + Zn -> RCH=CHR' + ZnX2}"
    ],
    "Beta elimination mein adjacent H chahiye. Vicinal dihalide ka dehalogenation aur alcohol dehydration dono alkene de sakte hain."
   ],
   [
    "Catalytic hydrogenation",
    [
     "\\ce{C=C + H2 ->[Ni] C-C}"
    ],
    "Metal surface par syn addition. Same alkane tak hydrogenation mein less heat released ka matlab more stable starting alkene."
   ],
   [
    "Halogen and halohydrin addition",
    [
     "\\ce{RCH=CH2 + Br2 -> RCHBrCH2Br}"
    ],
    "Bromonium ion ko opposite face se open karo. Water present ho toh halohydrin mein OH usually more substituted carbon par aata hai."
   ],
   [
    "Markovnikov addition",
    [
     "\\ce{RCH=CH2 + HX -> RCHXCH3}"
    ],
    "Protonation se stable carbocation banao. Hydride ya alkyl shift possible. Acid hydration mein water attack ke baad alcohol milta hai."
   ],
   [
    "Peroxide effect",
    [
     "\\ce{RCH=CH2 + HBr ->[ROOR] RCH2CH2Br}"
    ],
    "Br radical pehle add hota hai, stable carbon radical banta hai. HCl aur HI mein radical chain energetically favourable nahi."
   ],
   [
    "Hydroboration–oxidation",
    [
     "\\ce{RCH=CH2 ->[1.\\ BH3][2.\\ H2O2/OH-] RCH2CH2OH}"
    ],
    "Less hindered carbon par B, phir B ki jagah OH. Net syn aur anti-Markovnikov, carbocation rearrangement nahi."
   ],
   [
    "Oxidation and ozonolysis",
    [
     "\\ce{R2C=CHR' ->[O3][Zn/H2O] R2CO + R'CHO}"
    ],
    "Double bond ko cut karke dono ends par oxygen lagao. Cold dilute alkaline permanganate syn diol deta hai. Strong oxidation mein aldehyde end acid tak jaata hai."
   ],
   [
    "Addition polymerization",
    [
     "n\\ce{CH2=CHX}\\longrightarrow [\\ce{-CH2-CHX-}]_n"
    ],
    "Pi bond open karo aur side group preserve karo. H se polyethylene, Cl se PVC, phenyl se polystyrene."
   ],
   [
    "Alkyne preparation and acidity",
    [
     "\\ce{CaC2 + 2H2O -> C2H2 + Ca(OH)2}",
     "\\ce{RC#CH + NaNH2 -> RC#CNa + NH3}"
    ],
    "Dihalide se double elimination mein second step ko strong base chahiye. Terminal alkyne ka sp C–H acidic hai. Acetylide primary halide se chain extend karta hai."
   ],
   [
    "Selective alkyne reduction",
    [
     "\\ce{RC#CR' ->[H2][Lindlar] cis-alkene}",
     "\\ce{RC#CR' ->[Na][liq.\\ NH3] trans-alkene}"
    ],
    "Internal alkyne mein syn aur anti routes alag rakho. Excess hydrogen with active catalyst alkane tak reduce karta hai."
   ],
   [
    "Alkyne additions",
    [
     "\\ce{RC#CH + 2HX -> RCX2CH3}",
     "\\ce{RC#CR' + 2Br2 -> RCBr2CBr2R'}"
    ],
    "Normal HX addition mein geminal dihalide. Halogen ki ek equivalent par dihaloalkene milta hai."
   ],
   [
    "Hydration and trimerization",
    [
     "\\ce{RC#CH ->[HgSO4/H2SO4][H2O] RCOCH3}",
     "\\ce{3C2H2 ->[heat] C6H6}"
    ],
    "Enol tautomerizes. Ethyne se ethanal, baaki terminal alkynes se methyl ketone. Bulky borane then oxidation terminal alkyne ko aldehyde deta hai."
   ],
   [
    "Linear polymerization of ethyne",
    [
     "n\\,\\ce{HC#CH}\\longrightarrow (\\ce{-CH=CH-})_n"
    ],
    "Polyacetylene mein alternating single aur double bonds rehte hain. Cyclic trimerization se benzene milta hai."
   ]
  ]
 ],
 [
  "Chemistry",
  15,
  "Aromatic hydrocarbons",
  [
   [
    "Aromaticity",
    [
     "N_\\pi=4n+2,\\quad n=0,1,\\ldots"
    ],
    "Cyclic, planar aur continuous p overlap pehle verify karo. Same conditions mein $4n$ pi antiaromatic hai. Pyrrole lone pair count hota hai, pyridine ka nahi."
   ],
   [
    "Benzene and orientation",
    [
     "\\ce{C6H6},\\quad d_{\\ce{C-C}}\\simeq139\\,\\mathrm{pm}"
    ],
    "Six equivalent bonds delocalization se. Disubstituted positions 1,2 ortho, 1,3 meta, 1,4 para. Benzoate ki decarboxylation se benzene."
   ],
   [
    "Electrophilic aromatic substitution",
    [
     "\\ce{ArH + E+ -> [ArHE]+ -> ArE + H+}"
    ],
    "Electrophile generate karo, slow sigma complex formation ke baad proton loss aromaticity restore karta hai."
   ],
   [
    "Nitration and halogenation",
    [
     "\\ce{HNO3 + H2SO4 -> NO2+ + HSO4- + H2O}",
     "\\ce{C6H6 + Br2 ->[FeBr3] C6H5Br + HBr}"
    ],
    "Nitration ka electrophile nitronium hai. Lewis acid halogen polarize karta hai. Alkylbenzene mein light radical side-chain substitution favour karti hai."
   ],
   [
    "Friedel–Crafts reactions",
    [
     "\\ce{ArH + RCl ->[AlCl3] ArR + HCl}",
     "\\ce{ArH + RCOCl ->[AlCl3] ArCOR + HCl}"
    ],
    "Alkylation mein rearrangement aur polyalkylation possible. Acylium ion resonance stabilized hai. Strongly deactivated rings aur free aniline problematic hain."
   ],
   [
    "Directing groups",
    [],
    "OH, OR, amino aur alkyl ortho/para. Nitro, cyano, sulpho aur carbonyl carbon se attached groups meta. Halogens deactivate karte hain par lone pair donation se ortho/para direct karte hain."
   ],
   [
    "Benzylic oxidation and sulphonation",
    [
     "\\ce{ArCH2R ->[oxidation] ArCOOH}",
     "\\ce{ArH + SO3 <=> ArSO3H}"
    ],
    "Side-chain oxidation ke liye benzylic H chahiye. Sulphonation reversible hai, temporary blocking group ke roop mein use kar sakte ho."
   ]
  ]
 ],
 [
  "Chemistry",
  16,
  "Haloalkanes & haloarenes",
  [
   [
    "Bond polarity and strength",
    [
     "\\ce{C^{\\delta+}-X^{\\delta-}}",
     "D_{\\ce{C-F}}>D_{\\ce{C-Cl}}>D_{\\ce{C-Br}}>D_{\\ce{C-I}}"
    ],
    "Leaving ability generally I > Br > Cl > F in alkyl substitution. Aryl aur vinyl halides mein short strong bond, normal SN1 aur SN2 difficult."
   ],
   [
    "Preparation from alcohols",
    [
     "\\ce{ROH + SOCl2 -> RCl + SO2 + HCl}",
     "\\ce{3ROH + PBr3 -> 3RBr + H3PO3}"
    ],
    "OH poor leaving group hai. Protonation ya activation zaroori hai. Thionyl chloride ke byproducts gaseous hain."
   ],
   [
    "Halogen exchange",
    [
     "\\ce{RCl + NaI ->[acetone] RI + NaCl v}",
     "\\ce{RBr + AgF -> RF + AgBr}"
    ],
    "Finkelstein precipitation se driven hai. Swarts alkyl fluoride ke liye. Primary substrate substitution ke liye suitable hai."
   ],
   [
    "SN1 and SN2",
    [
     "v_1=k[\\ce{RX}]",
     "v_2=k[\\ce{RX}][\\ce{Nu^-}]"
    ],
    "Stable carbocation, polar protic solvent se SN1, partial racemization aur rearrangement possible. Methyl ya primary, strong nucleophile, polar aprotic se SN2 backside inversion."
   ],
   [
    "Elimination versus substitution",
    [
     "\\ce{RX ->[aq.\\ KOH] ROH}",
     "\\ce{RCH2CH2X ->[alc.\\ KOH][heat] RCH=CH2}"
    ],
    "E2 ke liye anti-periplanar beta H dekho. Small base usually Zaitsev, bulky base less substituted alkene favour karta hai. E1 carbocation se hota hai."
   ],
   [
    "Ambident nucleophiles",
    [
     "\\ce{RX ->[KCN] RCN},\\quad\\ce{RX ->[AgCN] RNC}",
     "\\ce{RX ->[KNO2] RONO},\\quad\\ce{RX ->[AgNO2] RNO2}"
    ],
    "Cyanide aur nitrite dono mein attacking end identify karo. RCN hydrolysis se acid ki chain ek carbon badhegi."
   ],
   [
    "Organometallics and aryl coupling",
    [
     "\\ce{RX + Mg ->[dry\\ ether] RMgX}",
     "\\ce{ArX + RX + 2Na -> ArR + 2NaX}"
    ],
    "Wurtz–Fittig mein aryl aur alkyl combine hote hain. Fittig mein do aryl. Grignard ko protic group quench kar deta hai."
   ],
   [
    "Aromatic substitution",
    [
     "\\ce{ArCl ->[NaOH,\\ heat,\\ pressure] ArONa ->[H+] ArOH}"
    ],
    "Ring par leaving group ke ortho ya para nitro group se addition–elimination intermediate stabilize hota hai. Meta par yeh resonance help absent hai."
   ],
   [
    "Polyhalogen compounds",
    [
     "\\ce{CHCl3},\\quad\\ce{CHI3},\\quad\\ce{CCl2F2},\\quad\\ce{C14H9Cl5}"
    ],
    "Chloroform solvent hai, air aur light mein toxic phosgene ban sakta hai. Iodoform historical antiseptic, freons refrigerants aur ozone depletion se linked, DDT persistent insecticide hai."
   ]
  ]
 ],
 [
  "Chemistry",
  17,
  "Alcohols, phenols & ethers",
  [
   [
    "Alcohol class and hydrogen bonding",
    [
     "\\ce{RCH2OH,\\ R2CHOH,\\ R3COH}"
    ],
    "OH-bearing carbon par carbon neighbours count karo. H-bonding se boiling point badhta hai, hydrocarbon chain badhne par water solubility ghatati hai."
   ],
   [
    "Carbonyl reduction",
    [
     "\\ce{RCHO ->[reduction] RCH2OH}",
     "\\ce{R2CO ->[reduction] R2CHOH}"
    ],
    "Sodium borohydride aldehydes aur ketones reduce karta hai. Lithium aluminium hydride generally acids aur esters ko bhi primary alcohol tak le jaata hai."
   ],
   [
    "Alcohol oxidation",
    [
     "\\ce{RCH2OH ->[PCC] RCHO ->[O] RCOOH}",
     "\\ce{R2CHOH ->[O] R2CO}"
    ],
    "Primary mein oxidation level control karo. Tertiary alcohol mein carbinol H absent hai. Copper par dehydrogenation se primary aur secondary alag identify karo."
   ],
   [
    "Lucas test",
    [
     "\\ce{ROH + HCl ->[ZnCl2] RCl + H2O}"
    ],
    "Ordinary low-mass alcohols mein tertiary immediate turbidity, secondary minutes, primary room temperature par usually clear. Benzylic aur allylic exceptions hain."
   ],
   [
    "Dehydration mechanism",
    [
     "\\ce{C2H5OH ->[H2SO4,\\ 443K] C2H4 + H2O}",
     "\\ce{2C2H5OH ->[H2SO4,\\ 413K] C2H5OC2H5 + H2O}"
    ],
    "OH protonate karo. Secondary aur tertiary mein water loss, possible rearrangement aur beta H loss. Primary mein free unstable carbocation avoid karo."
   ],
   [
    "Phenol preparation",
    [
     "\\ce{C6H5N2+ + H2O ->[\\Delta] C6H5OH + N2 + H+}",
     "\\ce{C6H5CH(CH3)2 ->[1.\\ O2][2.\\ H+] C6H5OH + CH3COCH3}"
    ],
    "Cumene process mein acetone coproduct hai. Benzene sulphonate alkali fusion phir acidification se bhi phenol milta hai."
   ],
   [
    "Acid comparison",
    [
     "\\mathrm{p}K_a\\colon\\quad\\ce{RCOOH}\\sim5,\\quad\\ce{PhOH}\\sim10,\\quad\\ce{ROH}\\sim16"
    ],
    "Phenoxide resonance stabilized hai. Na metal teeno se hydrogen de sakta hai. NaOH phenol aur acid se, bicarbonate common carboxylic acid se react karta hai."
   ],
   [
    "Phenol electrophilic substitution",
    [
     "\\ce{C6H5OH + 3Br2 -> C6H2Br3OH v + 3HBr}"
    ],
    "Bromine water se white 2,4,6-tribromophenol. Dilute nitric acid se ortho aur para, strong nitration se picric acid. Sulphonation mein low temperature ortho, high temperature para."
   ],
   [
    "Hydrogen bonding in nitrophenols",
    [],
    "Ortho isomer intramolecular H-bond banata hai aur steam volatile hai. Para mein intermolecular association se boiling point badhta hai."
   ],
   [
    "Kolbe–Schmitt and Reimer–Tiemann",
    [
     "\\ce{PhONa ->[CO2][H+] o-HOC6H4COOH}",
     "\\ce{PhOH ->[CHCl3,\\ OH-][H+] o-HOC6H4CHO}"
    ],
    "Carbon dioxide se salicylic acid, dichlorocarbene route se salicylaldehyde para minor ke saath. Dono mein ortho product yaad rakho."
   ],
   [
    "Williamson synthesis",
    [
     "\\ce{RONa + R'X -> ROR' + NaX}"
    ],
    "Primary alkyl halide par SN2 favour hota hai. Anisole ke liye phenoxide aur methyl halide lo. Tertiary halide par elimination compete karega."
   ],
   [
    "Ether cleavage",
    [
     "\\ce{PhOCH3 + HI -> PhOH + CH3I}",
     "\\ce{ROR' + 2HI -> RI + R'I + H2O}"
    ],
    "Second equation simple dialkyl ether ke liye. Protonate karke less hindered side par SN2 socho. Stable tertiary centre SN1 de sakta hai. Aryl C–O bond intact rehta hai."
   ],
   [
    "Common uses",
    [],
    "Methanol chemical feedstock, ethanol solvent aur fuel, phenol resins ke liye, ether solvent hai. Ethers H-bond accept karte hain, apne aapas mein donate nahi."
   ],
   [
    "Ether geometry",
    [
     "\\angle\\ce{C-O-C}\\simeq111.7^\\circ\\quad(\\ce{CH3OCH3})"
    ],
    "Oxygen par do lone pairs aur do sigma bonds se approximately sp³ arrangement hai. C–O–C bent hai aur dipoles fully cancel nahi hote."
   ]
  ]
 ],
 [
  "Chemistry",
  17,
  "Carbonyl compounds & acids",
  [
   [
    "Aldehyde preparations",
    [
     "\\ce{RCOCl ->[H2,\\ Pd/BaSO4] RCHO}",
     "\\ce{RCN ->[SnCl2,\\ HCl][H2O] RCHO}"
    ],
    "Rosenmund poisoned catalyst par rukta hai. Stephen reduction mein iminium hydrolysis hota hai. Controlled DIBAL-H reduction ester ya nitrile se aldehyde de sakti hai."
   ],
   [
    "Aromatic carbonyl preparation",
    [
     "\\ce{PhCH3 ->[CrO2Cl2][hydrolysis] PhCHO}",
     "\\ce{ArH + CO ->[HCl,\\ AlCl3][CuCl] ArCHO}"
    ],
    "Etard benzylic oxidation hai. Gattermann–Koch formylation hai. Friedel–Crafts acylation aromatic ketone banata hai."
   ],
   [
    "Carbonyl polarity and addition",
    [
     "\\ce{R2C=O + Nu- -> R2C(O-)Nu ->[H+] R2C(OH)Nu}"
    ],
    "Planar carbon electrophilic hai. Ordinary reactivity formaldehyde > aldehyde > ketone. Alkyl donation aur crowding addition ko slow karte hain."
   ],
   [
    "Cyanohydrin and bisulphite",
    [
     "\\ce{R2CO + HCN <=> R2C(OH)CN}",
     "\\ce{RCHO + NaHSO3 <=> RCH(OH)SO3Na}"
    ],
    "Cyanohydrin ek carbon add karta hai. Crystalline bisulphite adduct suitable aldehydes aur unhindered ketones ki separation mein useful hai."
   ],
   [
    "Grignard products",
    [
     "\\ce{R2CO + R'MgX ->[then\\ H3O+] R2C(OH)R'}"
    ],
    "Formaldehyde se primary, other aldehyde se secondary, ketone se tertiary alcohol. Ordinary ester par do additions. Carbon dioxide ke baad acid workup se one-carbon longer acid."
   ],
   [
    "Ammonia derivatives",
    [
     "\\ce{R2CO + H2N-Z <=> R2C=N-Z + H2O}"
    ],
    "Z mein H se imine, alkyl se Schiff base, OH se oxime, amino se hydrazone, phenylamino se phenylhydrazone, $\\ce{NHCONH2}$ se semicarbazone. 2,4-DNP se orange ya yellow precipitate."
   ],
   [
    "Acetal equilibrium",
    [
     "\\ce{RCHO + 2R'OH <=>[H+] RCH(OR')2 + H2O}"
    ],
    "Pehla addition hemiacetal hai. Water removal acetal favour karta hai. Acidic hydrolysis carbonyl wapas deti hai."
   ],
   [
    "Clemmensen and Wolff–Kishner",
    [
     "\\ce{R2CO ->[Zn(Hg),\\ HCl] R2CH2}",
     "\\ce{R2CO ->[NH2NH2,\\ KOH][heat] R2CH2}"
    ],
    "Carbonyl ko methylene mein convert karo. Acid-sensitive molecule ko basic route, base-sensitive ko acidic route suit kar sakta hai."
   ],
   [
    "Alpha hydrogen and aldol",
    [
     "\\ce{2CH3CHO ->[dil.\\ OH-] CH3CH(OH)CH2CHO}",
     "\\ce{CH3CH(OH)CH2CHO ->[\\Delta] CH3CH=CHCHO + H2O}"
    ],
    "Alpha H se resonance-stabilized enolate banta hai. Beta hydroxy carbonyl pehle, dehydration se conjugated product. Crossed aldol mein donor separately mark karo."
   ],
   [
    "Cannizzaro reaction",
    [
     "\\ce{2RCHO + OH- -> RCOO- + RCH2OH}"
    ],
    "Alpha H absent aldehyde mein hydride transfer se disproportionation. Crossed case mein formaldehyde preferentially formate banata hai."
   ],
   [
    "Haloform and iodoform",
    [
     "\\ce{RCOCH3 + 3I2 + 4OH- -> RCOO- + CHI3 v + 3I- + 3H2O}"
    ],
    "Methyl ketone ya us tak oxidizable $\\ce{CH3CH(OH)R}$ dekho. Ethanol aur ethanal bhi yellow precipitate dete hain. Methanol negative hai."
   ],
   [
    "Aldehyde tests",
    [
     "\\ce{RCHO + 2[Ag(NH3)2]+ + 3OH- -> RCOO- + 2Ag + 4NH3 + 2H2O}"
    ],
    "Tollens silver mirror. Fehling aliphatic aldehydes se brick-red cuprous oxide, benzaldehyde generally negative. Schiff magenta. Alpha hydroxy ketones reducing tests de sakte hain."
   ],
   [
    "Carboxylic acid preparation",
    [
     "\\ce{RCN ->[hydrolysis] RCOOH}",
     "\\ce{RCOOR' + OH- -> RCOO- + R'OH}"
    ],
    "Nitrile aur amide ka carbon preserve karo. Saponification ke baad free acid ke liye acidification chahiye."
   ],
   [
    "Acid strength and association",
    [
     "K_a=\\frac{[\\ce{RCOO-}][\\ce{H+}]}{[\\ce{RCOOH}]}"
    ],
    "Equivalent resonance forms carboxylate ko stabilize karte hain. Electron withdrawal paas aur zyada ho toh acidity badhegi. Nonpolar solvent mein H-bonded dimers apparent molar mass badhate hain."
   ],
   [
    "Acid derivatives",
    [
     "\\ce{RCOOH + R'OH <=>[H+] RCOOR' + H2O}",
     "\\ce{RCOOH + SOCl2 -> RCOCl + SO2 + HCl}"
    ],
    "Fischer esterification reversible hai. Nucleophilic acyl substitution mein addition ke baad leaving group nikalta hai. Usual order acyl chloride > anhydride > ester > amide."
   ],
   [
    "HVZ and reduction",
    [
     "\\ce{RCH2COOH ->[Br2,\\ red\\ P][H2O] RCHBrCOOH}",
     "\\ce{RCOOH ->[LiAlH4][workup] RCH2OH}"
    ],
    "Hell–Volhard–Zelinsky ke liye alpha H chahiye. Reduction carbon count preserve karti hai. Ester fragrances aur solvents mein milte hain."
   ]
  ]
 ],
 [
  "Chemistry",
  18,
  "Amines & diazonium salts",
  [
   [
    "Amine structure and naming",
    [
     "\\ce{RNH2,\\ R2NH,\\ R3N,\\ R4N+}"
    ],
    "Nitrogen par carbon substituents count karo. Alkylamine pyramidal hoti hai, rapid inversion se normal chiral amine isolate karna difficult hai. N-substituents ko N-locant do."
   ],
   [
    "Amine preparation",
    [
     "\\ce{RNO2 ->[reduction] RNH2}",
     "\\ce{RCN ->[reduction] RCH2NH2}",
     "\\ce{RCONH2 ->[LiAlH4] RCH2NH2}"
    ],
    "Nitro reduction carbon count same rakhti hai. Nitrile carbon methylene banta hai. Ammonolysis mein repeated alkylation se mixture aa sakta hai."
   ],
   [
    "Gabriel and Hofmann bromamide",
    [
     "\\ce{RCONH2 + Br2 + 4NaOH -> RNH2 + Na2CO3 + 2NaBr + 2H2O}"
    ],
    "Hofmann rearrangement mein ek carbon kam. Gabriel phthalimide route SN2 se primary alkylamine deta hai. Aryl halides usual route mein fail karte hain."
   ],
   [
    "Basicity and solvation",
    [
     "K_b=\\frac{[\\ce{RNH3+}][\\ce{OH-}]}{[\\ce{RNH2}]}",
     "pK_b+pK_a(\\ce{RNH3+})=pK_w"
    ],
    "Gas phase mein similar alkyl groups ke liye donation dominate karti hai. Water mein methylamines ka order 2 > 1 > 3, ethylamines ka 2 > 3 > 1. Aniline lone pair delocalized hai."
   ],
   [
    "Hinsberg test",
    [
     "\\ce{RNH2 ->[PhSO2Cl] PhSO2NHR}",
     "\\ce{R2NH ->[PhSO2Cl] PhSO2NR2}"
    ],
    "Primary product mein acidic N–H hai, alkali mein soluble. Secondary product insoluble. Tertiary react nahi karta, dilute acid mein salt banata hai."
   ],
   [
    "Carbylamine and nitrous acid",
    [
     "\\ce{RNH2 + CHCl3 + 3KOH -> RNC + 3KCl + 3H2O}",
     "\\ce{RNH2 + HNO2 -> ROH + N2 + H2O}"
    ],
    "Carbylamine sirf primary amines ka test hai. Second idealized equation primary aliphatic ke liye hai, rearrangement possible. Secondary se N-nitrosamine."
   ],
   [
    "Aniline ring reactions",
    [
     "\\ce{C6H5NH2 + 3Br2 -> C6H2Br3NH2 v + 3HBr}"
    ],
    "Bromine water white precipitate deta hai. Acetyl protection se activation moderate hoti hai. Strong acid mein anilinium meta-directing hai. Sulphonation se sulphanilic acid."
   ],
   [
    "Diazotization",
    [
     "\\ce{ArNH2 + NaNO2 + 2HCl -> ArN2Cl + NaCl + 2H2O}",
     "T=273\\text{–}278\\,\\mathrm K"
    ],
    "Primary aromatic amine ka diazonium salt cold aqueous solution mein banta hai. Nitrogen gas ka loss substitution ko drive karta hai."
   ],
   [
    "Sandmeyer, Gattermann and Schiemann",
    [
     "\\ce{ArN2+ ->[CuCN] ArCN + N2}",
     "\\ce{ArN2BF4 ->[\\Delta] ArF + BF3 + N2}"
    ],
    "Sandmeyer mein CuCl se ArCl, CuBr se ArBr, CuCN se ArCN, Gattermann mein copper powder aur HCl ya HBr. KI se aryl iodide, warm water se phenol, hypophosphorous acid se ArH."
   ],
   [
    "Azo coupling",
    [
     "\\ce{ArN2+ + Ar'H -> Ar-N=N-Ar' + H+}"
    ],
    "Activated phenol weakly alkaline aur aniline mildly acidic medium mein couple karte hain. Free para position preferred. Extended conjugation se coloured dyes milte hain."
   ],
   [
    "Salt formation and solubility",
    [
     "\\ce{RNH2 + HCl -> RNH3+ + Cl-}"
    ],
    "Alkyl chain lambi hone par water solubility ghatati hai. Ionic ammonium salts water mein generally zyada soluble hain. Aniline azo dyes ka precursor hai."
   ]
  ]
 ],
 [
  "Chemistry",
  19,
  "Biomolecules",
  [
   [
    "Carbohydrate classes",
    [
     "\\ce{C6H12O6},\\qquad\\ce{C12H22O11}"
    ],
    "Glucose aldohexose aur fructose ketohexose. Monosaccharide further hydrolyse nahi hota. Do hexoses se ek water loss par disaccharide banta hai."
   ],
   [
    "Ring closure and mutarotation",
    [],
    "Glucose mein C1 hemiacetal, fructose mein C2 hemiketal centre. D-sugar mein anomeric OH reference CH2OH ke opposite ho toh alpha. Ring opening se anomers interconvert karte hain."
   ],
   [
    "Reducing sugars",
    [],
    "Free anomeric centre check karo. Alkaline medium mein fructose enediol se aldoses mein convert ho sakta hai. D/L configuration aur optical rotation ka sign alag properties hain."
   ],
   [
    "Disaccharide linkages",
    [
     "\\text{sucrose}\\quad\\alpha(1\\to2)\\beta",
     "\\text{maltose}\\quad\\alpha(1\\to4)",
     "\\text{lactose}\\quad\\beta(1\\to4)"
    ],
    "Sucrose glucose plus fructose, dono anomeric centres blocked. Maltose glucose plus glucose, lactose galactose plus glucose. Last two reducing hain."
   ],
   [
    "Polysaccharides",
    [],
    "Amylose alpha-1,4 unbranched, amylopectin mein alpha-1,6 branches. Glycogen aur branched hai. Cellulose beta-1,4 glucose polymer hai, human enzymes ise digest nahi karte."
   ],
   [
    "Amino acids and isoelectric point",
    [
     "\\ce{H3N+-CH(R)-COO-}",
     "pI=\\tfrac12(pK_{a,i}+pK_{a,i+1})"
    ],
    "Net zero charge species ko surround karne wale do pKa lo. Low pH par cation, high pH par anion. Glycine achiral hai."
   ],
   [
    "Peptide accounting",
    [
     "N_{\\rm bonds}=n-1",
     "M_{\\rm linear}=\\sum M_i-18(n-1)"
    ],
    "Linear chain mein har peptide bond par ek water loss. Sequence N-terminus se C-terminus padho. Cyclic single chain mein n bonds."
   ],
   [
    "Protein hierarchy",
    [],
    "Primary sequence, secondary alpha helix ya beta sheet backbone H-bonds se, tertiary individual folding, quaternary subunit arrangement. Denaturation mein primary chain normally intact rahti hai."
   ],
   [
    "Enzymes and hormones",
    [],
    "Enzyme reaction ka activation barrier ghatata hai, equilibrium constant same. Hormones signalling molecules hain. Insulin glucose kam, glucagon badhata hai. Thyroxine metabolism regulate karta hai."
   ],
   [
    "Fat-soluble vitamins",
    [],
    "A vision aur night blindness, D calcium absorption aur rickets, E antioxidant protection aur deficiency mein haemolysis, K blood clotting aur deficiency mein bleeding. Fat-soluble list A D E K yaad rakho."
   ],
   [
    "Water-soluble vitamins",
    [],
    "B1 deficiency beriberi, B2 cracked lips, B3 pellagra, B5 coenzyme A, B6 amino acid metabolism, B7 carboxylation, B9 aur B12 red blood cells. C collagen ke liye, deficiency scurvy."
   ],
   [
    "DNA and RNA",
    [],
    "Base plus pentose nucleoside hai, phosphate add karo toh nucleotide. DNA mein deoxyribose aur thymine, RNA mein ribose aur uracil. 3′–5′ phosphodiester backbone chains ko jodta hai."
   ],
   [
    "Base pairing in duplex DNA",
    [
     "A=T,\\quad G=C",
     "N_{\\rm H\\ bonds}=2N_{AT}+3N_{GC}"
    ],
    "Counts base pairs ke hain. Strands antiparallel hain. DNA information store karta hai, mRNA message le jaata hai, tRNA amino acid laata hai, rRNA ribosome ka part hai."
   ]
  ]
 ],
 [
  "Chemistry",
  20,
  "Practical chemistry & salt analysis",
  [
   [
    "Lassaigne nitrogen and sulphur",
    [
     "\\ce{Fe4[Fe(CN)6]3},\\quad\\ce{PbS},\\quad\\ce{[FeSCN]^2+}"
    ],
    "Fusion mein elements ionic form lete hain. Nitrogen Prussian blue, sulphur lead sulphide black ya nitroprusside violet. Dono saath thiocyanate banayein toh ferric ion se blood red."
   ],
   [
    "Halogens and phosphorus tests",
    [
     "\\ce{Ag+ + X- -> AgX v}",
     "\\ce{(NH4)3PO4.12MoO3}"
    ],
    "Fusion extract mein cyanide aur sulphide interference remove karo. Chloride white, bromide cream, iodide yellow. Phosphate acidic ammonium molybdate ke saath yellow precipitate deta hai."
   ],
   [
    "Functional group screen",
    [],
    "Alcoholic OH ke liye ceric ammonium nitrate red, phenolic OH ke liye neutral ferric chloride coloured complex. Carboxylic acid bicarbonate se carbon dioxide deta hai. Carbonyl 2,4-DNP, primary amine carbylamine."
   ],
   [
    "Double salts",
    [
     "\\ce{(NH4)2Fe(SO4)2.6H2O}",
     "\\ce{KAl(SO4)2.12H2O}"
    ],
    "Mohr's salt ferrous sulphate aur ammonium sulphate se, potash alum potassium aur aluminium sulphates se crystallize hota hai. Solution mein constituent ions milte hain."
   ],
   [
    "Organic preparations",
    [
     "\\ce{PhNH2 ->[(CH3CO)2O] PhNHCOCH3}",
     "\\ce{PhNHCOCH3 ->[nitration] p-O2NC6H4NHCOCH3}"
    ],
    "Acetanilide protection se para nitration major. Aniline yellow diazonium aur aniline coupling ka product hai. Iodoform ethanol ya methyl ketone ke haloform reaction se."
   ],
   [
    "Indicator selection",
    [
     "\\mathrm{pH}=pK_{\\rm In}+\\log\\frac{[\\ce{In-}]}{[\\ce{HIn}]}",
     "N_1V_1=N_2V_2"
    ],
    "Transition range roughly pKa ± 1. Strong acid weak base ke liye methyl orange, weak acid strong base ke liye phenolphthalein. Equivalence par reactive equivalents equal."
   ],
   [
    "Permanganate titration",
    [
     "\\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 4H2O + 5Fe^3+}",
     "\\ce{2MnO4- + 5C2O4^2- + 16H+ -> 2Mn^2+ + 10CO2 + 8H2O}"
    ],
    "Acidic medium mein n factors 5, 1, 2. Dilute sulphuric acid suitable hai. Oxalate reaction mein manganese(II) autocatalyst, endpoint persistent pale pink."
   ],
   [
    "Group separation principle",
    [
     "Q_{\\rm sp}>K_{\\rm sp}"
    ],
    "Precipitation ionic product par depend karti hai. Acidic solution mein sulphide ion concentration suppressed. Ammonium chloride ammonia ka ionization suppress karke hydroxide separation control karta hai."
   ],
   [
    "Lead and copper",
    [
     "\\ce{Pb^2+ + 2I- -> PbI2 v}",
     "\\ce{[Cu(NH3)4(H2O)2]^2+}"
    ],
    "Lead chloride white aur hot water mein more soluble, iodide yellow. Copper sulphide black, excess ammonia mein deep blue copper complex."
   ],
   [
    "Iron and aluminium",
    [
     "\\ce{Fe^3+ + SCN- <=> [FeSCN]^2+}",
     "\\ce{Al(OH)3 + OH- -> [Al(OH)4]-}"
    ],
    "Ferric hydroxide reddish brown, thiocyanate blood red. Aluminium hydroxide white gelatinous aur amphoteric hai."
   ],
   [
    "Zinc and nickel",
    [
     "\\ce{ZnS},\\quad\\ce{[Zn(OH)4]^2-},\\quad\\ce{Ni(dmgH)2}"
    ],
    "Zinc sulphide white, hydroxide excess alkali mein soluble. Nickel sulphide black aur dimethylglyoxime ke saath rose-red precipitate."
   ],
   [
    "Barium and calcium",
    [
     "\\ce{BaCrO4},\\quad\\ce{CaC2O4}"
    ],
    "Barium apple-green flame aur yellow chromate. Calcium brick-red flame aur white oxalate. Dono carbonate group mein hain."
   ],
   [
    "Magnesium and ammonium",
    [
     "\\ce{MgNH4PO4.6H2O}",
     "\\ce{NH4+ + OH- -> NH3 + H2O}"
    ],
    "Magnesium ammonium phosphate white crystalline hai. Ammonium se liberated ammonia moist red litmus ko blue karta hai."
   ],
   [
    "Carbonate, sulphide and sulphate",
    [
     "\\ce{CO3^2- + 2H+ -> CO2 + H2O}",
     "\\ce{Ba^2+ + SO4^2- -> BaSO4 v}"
    ],
    "Carbon dioxide lime water milky karta hai. Sulphide lead acetate ko black karta hai. Barium sulphate white aur dilute strong acid mein insoluble."
   ],
   [
    "Nitrate, nitrite and halides",
    [
     "\\ce{[Fe(H2O)5(NO)]^2+}",
     "\\ce{AgCl + 2NH3 <=> [Ag(NH3)2]+ + Cl-}"
    ],
    "Nitrate brown ring se pehle nitrite interference check karo. Nitrite acidified iodide-starch ko blue kar sakta hai. AgCl dilute ammonia mein soluble; AgBr concentrated ammonia mein appreciably soluble (conditions matter); AgI usual test conditions mein effectively insoluble."
   ],
   [
    "Enthalpy experiments",
    [
     "q_{\\rm surroundings}=(mc+C_{\\rm cal})\\Delta T",
     "\\Delta H=-q_{\\rm surroundings}/n"
    ],
    "Copper sulphate dissolution mein hydration state dekho. Dilute strong acid–base neutralization mein per mole water approximately $-57\\,\\mathrm{kJ\\,mol^{-1}}$."
   ],
   [
    "Colloidal sols",
    [],
    "Starch lyophilic, solvent affinity strong aur reversible. Ferric hydroxide lyophobic, particle charge se stabilized aur electrolytes se coagulate ho sakta hai."
   ],
   [
    "Iodide–peroxide kinetics",
    [
     "\\ce{H2O2 + 2I- + 2H+ -> I2 + 2H2O}",
     "\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}"
    ],
    "Fixed thiosulphate amount aur total volume par starch blue hone ka time compare karo. Same small iodine threshold ke liye initial rate roughly $1/t$ proportional hai."
   ]
  ]
 ],
 [
  "Mathematics",
  1,
  "Sets and relations",
  [
   [
    "Set representation",
    [
     "A=\\{1,2,3\\}=\\{x\\in\\mathbb N:1\\le x\\le3\\}"
    ],
    "Roster mein repetitions aur order ignore karo. Set-builder mein universe pehle dekho."
   ],
   [
    "Subset and power set",
    [
     "A\\subseteq B\\iff A\\cap B=A\\iff A\\cup B=B",
     "n(\\mathcal P(A))=2^{n(A)}"
    ],
    "Har element ko lo ya chhodo. Proper subsets ke liye full set hatao."
   ],
   [
    "Empty set and singleton",
    [
     "\\varnothing\\subseteq A,\\quad n(\\{\\varnothing\\})=1"
    ],
    "Element ke liye $\\in$ aur subset ke liye $\\subseteq$ lagao."
   ],
   [
    "Set algebra",
    [
     "A\\setminus B=A\\cap B^c",
     "A\\cup(A\\cap B)=A\\cap(A\\cup B)=A"
    ],
    "Complement universe ke relative hai. Union aur intersection commutative, associative aur mutually distributive hain."
   ],
   [
    "De Morgan laws",
    [
     "(A\\cup B)^c=A^c\\cap B^c",
     "(A\\cap B)^c=A^c\\cup B^c"
    ],
    "Complement andar le jaate waqt operation badlo."
   ],
   [
    "Inclusion and exclusion",
    [
     "n(A\\cup B)=n(A)+n(B)-n(A\\cap B)",
     "n(A\\cup B\\cup C)=S_1-S_2+S_3"
    ],
    "$S_k$ sabhi $k$-way intersection sizes ka sum hai. None ke liye universe se union ghatao."
   ],
   [
    "Exactly one or two of three",
    [
     "N_1=S_1-2S_2+3S_3,\\quad N_2=S_2-3S_3"
    ],
    "$S_1$ single counts ka sum, $S_2$ pair counts ka sum aur $S_3$ triple count hai."
   ],
   [
    "Symmetric difference",
    [
     "A\\triangle B=(A\\cup B)\\setminus(A\\cap B)",
     "n(A\\triangle B)=n(A)+n(B)-2n(A\\cap B)"
    ],
    "Sirf ek set mein aane wale elements rakho."
   ],
   [
    "Cartesian product and relations",
    [
     "n(A\\times B)=mn,\\quad R\\subseteq A\\times B",
     "N_R=2^{mn}"
    ],
    "$m,n$ respective set sizes hain. Domain aur range mein actually used first aur second entries lo."
   ],
   [
    "Relation properties",
    [
     "aRa\\quad(\\forall a)",
     "aRb\\Rightarrow bRa",
     "aRb,\\ bRc\\Rightarrow aRc"
    ],
    "Ye reflexive, symmetric aur transitive ke tests hain. Antisymmetric mein both directions saath hon toh $a=b$ chahiye."
   ],
   [
    "Counting self-relations",
    [
     "N_{\\rm ref}=2^{n^2-n},\\quad N_{\\rm sym}=2^{n(n+1)/2}",
     "N_{\\rm ref+sym}=2^{n(n-1)/2}"
    ],
    "Reflexive mein diagonal fixed hai. Symmetric mein mirror pair ek choice hai."
   ],
   [
    "Equivalence classes",
    [
     "[a]=\\{x:aRx\\},\\quad aRb\\iff[a]=[b]"
    ],
    "Teeno tests pass hon toh classes equal ya disjoint hoti hain aur poora set cover karti hain."
   ],
   [
    "Identity and universal relations",
    [
     "I_A=\\{(a,a):a\\in A\\},\\quad U=A\\times A",
     "R^{-1}=\\{(b,a):(a,b)\\in R\\}"
    ],
    "Identity mein sirf diagonal pairs hain. Empty relation mein koi pair nahi hai. Inverse relation ke liye arrows reverse karo."
   ]
  ]
 ],
 [
  "Mathematics",
  1,
  "Functions and composition",
  [
   [
    "Function test",
    [
     "f:A\\to B,\\qquad f(A)\\subseteq B"
    ],
    "Har input ka exactly one output ho. Graph par vertical line test lagao."
   ],
   [
    "Injective and surjective",
    [
     "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
     "f(A)=B"
    ],
    "One-one ke liye horizontal line ek baar se zyada graph ko na kaate. Onto mein har target hit hota hai, into mein kuch bach jaate hain."
   ],
   [
    "Counting functions",
    [
     "N=n^m,\\quad N_{\\rm inj}=\\frac{n!}{(n-m)!}",
     "N_{\\rm onto}=\\sum_{j=0}^{n}(-1)^j\\binom nj(n-j)^m"
    ],
    "Domain size $m$, codomain $n$. Injection ko $m\\le n$, surjection ko $m\\ge n$ chahiye. Equal sizes par bijections $n!$ hain."
   ],
   [
    "Composition",
    [
     "(g\\circ f)(x)=g(f(x))",
     "D_{g\\circ f}=\\{x\\in D_f:f(x)\\in D_g\\}"
    ],
    "Rightmost function pehle lagao. Composition associative hai aur order badalne se output badal sakta hai."
   ],
   [
    "Composition shortcuts",
    [
     "g\\circ f\\text{ injective}\\Rightarrow f\\text{ injective}",
     "g\\circ f\\text{ onto}\\Rightarrow g\\text{ onto}"
    ],
    "Pehle step mein merged inputs alag nahi ho sakte. Last step hi final output dega."
   ],
   [
    "Inverse function",
    [
     "f^{-1}\\circ f=I_A,\\quad f\\circ f^{-1}=I_B",
     "(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}"
    ],
    "Bijection chahiye. Domain aur range swap karo aur graph ko $y=x$ mein reflect karo."
   ],
   [
    "Preimage and image of sets",
    [
     "f^{-1}(A\\cap B)=f^{-1}(A)\\cap f^{-1}(B)",
     "f(X\\cap Y)\\subseteq f(X)\\cap f(Y)",
     "f(X\\cup Y)=f(X)\\cup f(Y)"
    ],
    "Preimage ke liye inverse function zaroori nahi. Injective function mein intersection ki equality bhi milti hai."
   ]
  ]
 ],
 [
  "Mathematics",
  2,
  "Complex numbers",
  [
   [
    "Ordered pair and powers of i",
    [
     "z=x+iy\\leftrightarrow(x,y),\\quad i^2=-1",
     "i^{4k+r}=i^r,\\quad k,r\\in\\mathbb Z"
    ],
    "Argand plane mein horizontal real aur vertical imaginary axis hai. Equality par components match karo."
   ],
   [
    "Arithmetic",
    [
     "(a+ib)(c+id)=ac-bd+i(ad+bc)",
     "\\frac zw=\\frac{z\\bar w}{\\lvert w\\rvert^2},\\quad w\\ne0"
    ],
    "Addition component-wise karo. Division mein denominator ka conjugate lagao."
   ],
   [
    "Conjugate extraction",
    [
     "\\bar z=x-iy,\\quad z\\bar z=x^2+y^2",
     "\\Re z=\\frac{z+\\bar z}{2},\\quad\\Im z=\\frac{z-\\bar z}{2i}"
    ],
    "Conjugation real axis mein reflection hai. Sum, product aur quotient ke andar distribute karo."
   ],
   [
    "Modulus rules",
    [
     "\\lvert zw\\rvert=\\lvert z\\rvert\\lvert w\\rvert",
     "\\lvert z\\pm w\\rvert^2=\\lvert z\\rvert^2+\\lvert w\\rvert^2\\pm2\\Re(z\\bar w)"
    ],
    "Plus aur minus versions jodne par cross terms cancel hote hain."
   ],
   [
    "Triangle inequality",
    [
     "\\big\\lvert\\lvert z\\rvert-\\lvert w\\rvert\\big\\rvert\\le\\lvert z+w\\rvert\\le\\lvert z\\rvert+\\lvert w\\rvert"
    ],
    "Maximum same direction mein aur minimum opposite direction mein milta hai."
   ],
   [
    "Polar form and principal argument",
    [
     "z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}",
     "r=\\sqrt{x^2+y^2},\\quad-\\pi<\\operatorname{Arg} z\\le\\pi"
    ],
    "$z\\ne0$ par quadrant check karo. General arguments mein $2k\\pi$ jodo."
   ],
   [
    "Argument arithmetic",
    [
     "\\arg(zw)\\equiv\\arg z+\\arg w\\pmod{2\\pi}",
     "\\arg(z/w)\\equiv\\arg z-\\arg w\\pmod{2\\pi}"
    ],
    "Dono numbers nonzero hon. Principal value ko chosen interval mein wapas lao."
   ],
   [
    "De Moivre and roots",
    [
     "(re^{i\\theta})^n=r^ne^{in\\theta}",
     "w_k=r^{1/n}e^{i(\\theta+2k\\pi)/n}"
    ],
    "$w^n=z$ ke liye $n>0$ integer aur $k=0,\\ldots,n-1$ lo. Nonzero roots equally spaced hain."
   ],
   [
    "Cube roots of unity",
    [
     "\\omega=\\frac{-1+i\\sqrt3}{2},\\quad1+\\omega+\\omega^2=0",
     "\\omega^3=1,\\quad\\bar\\omega=\\omega^2"
    ],
    "Powers ko modulo 3 reduce karo."
   ],
   [
    "Square roots of a complex number",
    [
     "(u+iv)^2=x+iy,\\quad 2uv=y",
     "u^2=\\frac{r+x}2,\\quad v^2=\\frac{r-x}2"
    ],
    "$r=\\lvert z\\rvert$ lo aur signs ko imaginary part se match karo."
   ],
   [
    "Distance and loci",
    [
     "\\lvert z-a\\rvert=R,\\qquad\\lvert z-a\\rvert=\\lvert z-b\\rvert"
    ],
    "Pehla circle hai. Do distinct fixed points se equal distance perpendicular bisector deta hai."
   ],
   [
    "Rotation and directed angle",
    [
     "z'=a+(z-a)e^{i\\phi}",
     "\\angle BAC\\equiv\\arg\\frac{c-a}{b-a}\\pmod{2\\pi}"
    ],
    "Centre subtract karo, rotate karo, phir add karo. Ratio real ho toh collinear, purely imaginary ho toh perpendicular."
   ]
  ]
 ],
 [
  "Mathematics",
  2,
  "Quadratic equations",
  [
   [
    "Discriminant and roots",
    [
     "D=b^2-4ac,\\quad x=\\frac{-b\\pm\\sqrt D}{2a}"
    ],
    "a≠0 aur real coefficients ke liye D>0 par do distinct real roots, D=0 par ek repeated real root, aur D<0 par ek non-real conjugate pair milta hai."
   ],
   [
    "Vieta and equation formation",
    [
     "S=\\alpha+\\beta=-b/a,\\quad P=\\alpha\\beta=c/a",
     "x^2-Sx+P=0,\\quad(\\alpha-\\beta)^2=D/a^2"
    ],
    "New roots ka sum aur product nikaal kar equation banao."
   ],
   [
    "Symmetric powers",
    [
     "p_n=\\alpha^n+\\beta^n,\\quad p_0=2,\\ p_1=S",
     "p_n=Sp_{n-1}-Pp_{n-2}\\quad(n\\ge2)"
    ],
    "Har root original equation satisfy karta hai. Reciprocal roots ke liye $c x^2+bx+a=0$ aur $c\\ne0$."
   ],
   [
    "Vertex and range",
    [
     "f(x)=a(x-h)^2-\\frac{D}{4a},\\quad h=-\\frac{b}{2a}"
    ],
    "All real x par vertex x=−b/(2a) mein minimum (a>0) ya maximum (a<0) hota hai. Closed restricted interval par vertex agar andar ho toh usse, aur endpoints ko compare karo."
   ],
   [
    "Sign of roots",
    [
     "P<0\\Rightarrow\\min(\\alpha,\\beta)<0<\\max(\\alpha,\\beta)",
     "P>0,\\ D\\ge0\\Rightarrow\\operatorname{sgn}\\alpha=\\operatorname{sgn}S"
    ],
    "Real roots ke liye P<0 par roots opposite signs ke hote hain. P=0 par at least ek root zero hai; dono tabhi zero jab S=0."
   ],
   [
    "Root location",
    [
     "af(t)<0\\iff\\alpha<t<\\beta",
     "af(t)>0,\\ h>t,\\ D\\ge0\\iff t<\\alpha\\le\\beta"
    ],
    "a≠0 aur p<q par dono roots strictly (p,q) mein hone ke liye D≥0, vertex −b/(2a) interval ke andar, aur f(p)/a>0, f(q)/a>0 chahiye."
   ],
   [
    "Quadratic positivity",
    [
     "f(x)>0\\ \\forall x\\in\\mathbb R\\iff a>0,\\ D<0"
    ],
    "All real x ke liye f(x)≥0 iff a>0,D≤0; f(x)≤0 iff a<0,D≤0. Strict inequalities ke liye D<0."
   ],
   [
    "Common root",
    [
     "f=ax^2+bx+c,\\quad g=px^2+qx+r",
     "x=\\frac{ar-pc}{pb-aq}"
    ],
    "a,p≠0 par pf−ag se x² term cancel hota hai. Linear remainder ka candidate dono equations mein verify karo; remainder zero polynomial ho toh polynomials proportional hain, nonzero constant ho toh common root nahi."
   ]
  ]
 ],
 [
  "Mathematics",
  3,
  "Matrices and determinants",
  [
   [
    "Matrix types",
    [
     "A_{m\\times n}=(a_{ij}),\\quad I_{ij}=\\delta_{ij}"
    ],
    "Rows pehle gino. Diagonal matrix mein off-diagonal zero, scalar matrix mein diagonal bhi equal hota hai."
   ],
   [
    "Sum and product",
    [
     "(A+B)_{ij}=a_{ij}+b_{ij}",
     "(AB)_{ij}=\\sum_{k=1}^n a_{ik}b_{kj}"
    ],
    "Addition ke liye same shape chahiye. $m\\times n$ aur $n\\times p$ ka product $m\\times p$ hai. Generally $AB\\ne BA$."
   ],
   [
    "Transpose and symmetry",
    [
     "(AB)^T=B^TA^T,\\quad (A+B)^T=A^T+B^T",
     "A=\\tfrac12(A+A^T)+\\tfrac12(A-A^T)"
    ],
    "Pehla part symmetric aur doosra skew-symmetric hai. Real skew matrix ka diagonal zero hai."
   ],
   [
    "Special powers",
    [
     "A^2=A\\Rightarrow A^n=A",
     "A^2=I\\Rightarrow A^{2k}=I",
     "N^2=0\\Rightarrow(I+N)^n=I+nN"
    ],
    "Positive integer powers mein idempotent, involutory aur nilpotent patterns dekho."
   ],
   [
    "Second order determinant",
    [
     "A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix},\\quad\\det A=ad-bc",
     "A^2-(a+d)A+(\\det A)I=0"
    ],
    "Last identity se higher powers reduce karo."
   ],
   [
    "Minors and cofactors",
    [
     "C_{ij}=(-1)^{i+j}M_{ij}",
     "\\det A=\\sum_j a_{ij}C_{ij}"
    ],
    "Row $i$ aur column $j$ delete karke minor lo. Expansion ke liye maximum zeros wali line chuno."
   ],
   [
    "Third order determinant",
    [
     "\\begin{vmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{vmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg)"
    ],
    "First row mein signs alternate karo. Triangular matrix mein diagonal product lo."
   ],
   [
    "Row and column operations",
    [
     "R_i\\gets R_i+kR_j\\quad(i\\ne j)"
    ],
    "Isse determinant same rahega. Swap se sign ulta, ek row scale karne se utna factor bahar. Dependent rows par determinant zero hai."
   ],
   [
    "Determinant algebra",
    [
     "\\det(AB)=\\det A\\det B,\\quad \\det A^T=\\det A",
     "\\det(kA)=k^n\\det A,\\quad\\det(A^{-1})=1/\\det A"
    ],
    "Order $n$ hai. Odd-order real skew matrix singular hoti hai."
   ],
   [
    "Triangle area",
    [
     "2\\Delta=\\left\\lvert\\det\\begin{pmatrix}x_1&y_1&1\\\\x_2&y_2&1\\\\x_3&y_3&1\\end{pmatrix}\\right\\rvert"
    ],
    "Determinant ka absolute value lo. Zero area se collinearity milti hai."
   ],
   [
    "Adjugate and inverse",
    [
     "\\operatorname{adj}A=(C_{ij})^T,\\quad A\\operatorname{adj}A=(\\det A)I",
     "A^{-1}=\\operatorname{adj}A/\\det A"
    ],
    "Inverse ke liye determinant nonzero chahiye. $2\\times2$ mein diagonals swap aur doosre signs flip karo."
   ],
   [
    "Adjugate identities",
    [
     "\\det(\\operatorname{adj}A)=(\\det A)^{n-1}",
     "\\operatorname{adj}(\\operatorname{adj} A)=(\\det A)^{n-2}A"
    ],
    "$n\\ge2$ lo. Order 2 mein double adjugate seedha $A$ hai."
   ],
   [
    "Reverse product rule",
    [
     "(AB)^{-1}=B^{-1}A^{-1}",
     "\\operatorname{adj}(AB)=\\operatorname{adj}B\\operatorname{adj}A"
    ],
    "$AX=B$ mein left se inverse lagao aur $XA=B$ mein right se."
   ],
   [
    "Cramer’s rule",
    [
     "AX=B,\\quad X=A^{-1}B,\\quad x_i=\\frac{\\det A_i}{\\det A}"
    ],
    "$\\det A\\ne0$ par unique solution hai. $A_i$ mein column $i$ ko RHS se replace karo."
   ],
   [
    "Singular systems",
    [
     "\\operatorname{rank}A=\\operatorname{rank}[A\\mid B]=r"
    ],
    "Equal ranks par consistent system hai. $n$ unknowns mein $r<n$ ho toh infinite solutions, unequal ranks par none. Homogeneous square system mein nonzero solution tabhi jab determinant zero ho."
   ],
   [
    "Orthogonal and singular matrices",
    [
     "Q^TQ=I\\implies Q^{-1}=Q^T,\\quad\\det Q=\\pm1",
     "\\det A=0\\iff A\\text{ singular}"
    ],
    "Real square orthogonal matrix ke rows aur columns orthonormal hain. Square matrix ka determinant zero ho toh inverse exist nahi karta."
   ]
  ]
 ],
 [
  "Mathematics",
  4,
  "Permutations and combinations",
  [
   [
    "Counting principles",
    [
     "N_{\\rm disjoint}=m+n,\\quad N_{\\rm stages}=mn"
    ],
    "Exclusive choices add karo, successive fixed choice counts multiply karo. At least one ke liye complement dekho."
   ],
   [
    "Permutations and selections",
    [
     "{}^nP_r=\\frac{n!}{(n-r)!}=r!\\binom nr",
     "\\binom nr=\\frac{n!}{r!(n-r)!},\\quad0!=1"
    ],
    "Order matter kare toh permutation lo. Repetition allowed ho toh ordered strings $n^r$ hain."
   ],
   [
    "Repeated objects",
    [
     "N=\\frac{n!}{a!b!\\cdots}"
    ],
    "Identical copies ki internal rearrangements divide karo."
   ],
   [
    "Circular arrangements",
    [
     "N=(n-1)!,\\quad N_{\\rm bracelet}=(n-1)!/2"
    ],
    "Distinct objects mein rotation hatane ke liye ek fix karo. Reflection bhi same ho toh $n>2$ par half karo."
   ],
   [
    "Blocks and gaps",
    [
     "N_{\\rm together}=(n-r+1)!\\,r!",
     "N_{\\rm apart}=(n-r)!\\binom{n-r+1}{r}r!"
    ],
    "$r$ marked distinct objects ko block banao ya unhe separate gaps do."
   ],
   [
    "Identical distributions",
    [
     "x_1+\\cdots+x_k=n",
     "N_{\\ge0}=\\binom{n+k-1}{k-1},\\quad N_{>0}=\\binom{n-1}{k-1}"
    ],
    "Integer solutions mein dividers lagao. Lower bounds pehle subtract karo."
   ],
   [
    "Distinct distributions",
    [
     "N_{\\rm unrestricted}=k^n,\\quad N_{\\rm sizes}=\\frac{n!}{n_1!\\cdots n_k!}"
    ],
    "Boxes labelled hain. Equal-size unlabelled groups ke permutations bhi divide karo."
   ],
   [
    "Combinations with repetition",
    [
     "\\binom{n+r-1}{r}"
    ],
    "$n$ types mein se $r$ items ki multiplicities ko nonnegative solutions samjho."
   ],
   [
    "Pascal and symmetry",
    [
     "\\binom nr=\\binom n{n-r}=\\binom{n-1}r+\\binom{n-1}{r-1}",
     "r\\binom nr=n\\binom{n-1}{r-1}"
    ],
    "Ek particular item ko include ya exclude karo."
   ],
   [
    "Derangements",
    [
     "D_n=n!\\sum_{k=0}^n\\frac{(-1)^k}{k!}",
     "N_{\\rm exactly\\ r\\ fixed}=\\binom nrD_{n-r}"
    ],
    "Kisi ko original position na mile toh inclusion-exclusion lagao."
   ]
  ]
 ],
 [
  "Mathematics",
  5,
  "Binomial theorem",
  [
   [
    "Expansion and general term",
    [
     "(a+b)^n=\\sum_{r=0}^n\\binom nr a^{n-r}b^r",
     "T_{r+1}=\\binom nr a^{n-r}b^r"
    ],
    "$n$ positive integer hai. Term number aur second power mein one ka difference hai."
   ],
   [
    "Middle terms",
    [
     "n=2m\\Rightarrow T_{m+1}",
     "n=2m+1\\Rightarrow T_{m+1},T_{m+2}"
    ],
    "Total $n+1$ terms gino."
   ],
   [
    "Coefficient extraction",
    [
     "[x^k](ax^p+bx^q)^n=\\binom nr a^{n-r}b^r",
     "pn+(q-p)r=k"
    ],
    "$p\\ne q$ par valid integer $0\\le r\\le n$ chahiye. Constant ke liye $k=0$."
   ],
   [
    "Greatest term",
    [
     "\\left\\lvert\\frac{T_{r+2}}{T_{r+1}}\\right\\rvert=\\frac{n-r}{r+1}\\left\\lvert\\frac ba\\right\\rvert"
    ],
    "Nonzero terms mein ratio 1 cross kare toh peak milega. Equality par adjacent tie hai."
   ],
   [
    "Coefficient sums",
    [
     "\\sum_r\\binom nr=2^n,\\quad\\sum_r(-1)^r\\binom nr=0",
     "\\sum_{r\\ {\\rm even}}\\binom nr=\\sum_{r\\ {\\rm odd}}\\binom nr=2^{n-1}"
    ],
    "$x=1,-1$ ko $(1+x)^n$ mein rakho."
   ],
   [
    "Weighted sums",
    [
     "\\sum_r r\\binom nr=n2^{n-1}",
     "\\sum_r r^2\\binom nr=n(n+1)2^{n-2}",
     "\\sum_r\\frac{\\binom nr}{r+1}=\\frac{2^{n+1}-1}{n+1}"
    ],
    "Pehle differentiate ya integrate karo, phir limits ya value lagao."
   ],
   [
    "Vandermonde identity",
    [
     "\\sum_r\\binom mr\\binom n{k-r}=\\binom{m+n}k",
     "\\sum_r\\binom nr^2=\\binom{2n}n"
    ],
    "$(1+x)^m(1+x)^n$ mein same power compare karo."
   ],
   [
    "Hockey-stick sum",
    [
     "\\sum_{k=r}^n\\binom kr=\\binom{n+1}{r+1}"
    ],
    "Pascal ko difference bana kar telescope karo."
   ],
   [
    "Remainders",
    [
     "(1+m)^n\\equiv1+nm\\pmod{m^2}"
    ],
    "Integer $m>1$ ho toh higher powers divide ho jaati hain."
   ]
  ]
 ],
 [
  "Mathematics",
  6,
  "Sequences and series",
  [
   [
    "Arithmetic progression",
    [
     "a_n=a+(n-1)d",
     "S_n=\\frac n2[2a+(n-1)d]=\\frac n2(a+l)"
    ],
    "First aur last pair ka sum constant hai. $l$ last term hai."
   ],
   [
    "Arithmetic means",
    [
     "d=\\frac{b-a}{m+1},\\quad A_k=a+kd"
    ],
    "$m$ means insert karne se $m+1$ gaps bante hain. Three AP terms ke liye $2b=a+c$."
   ],
   [
    "Geometric progression",
    [
     "a_n=ar^{n-1},\\quad S_n=a\\frac{1-r^n}{1-r}"
    ],
    "$r=1$ par $S_n=na$. Consecutive nonzero GP terms mein $b^2=ac$."
   ],
   [
    "Infinite GP",
    [
     "S_\\infty=\\frac a{1-r},\\quad R_n=\\frac{ar^n}{1-r}"
    ],
    "$\\lvert r\\rvert<1$ chahiye. $R_n$ first $n$ terms ke baad ka tail hai."
   ],
   [
    "Geometric means",
    [
     "r=(b/a)^{1/(m+1)},\\quad G_k=ar^k"
    ],
    "Positive endpoints ke beech $m$ positive means insert karo."
   ],
   [
    "AM–GM",
    [
     "\\frac{\\sum x_i}{n}\\ge(\\prod x_i)^{1/n}",
     "x+y\\ge2\\sqrt{xy}"
    ],
    "Nonnegative terms lo. Equality sab equal hone par hi milti hai. Constraint se equality possible hai ya nahi dekho."
   ],
   [
    "Sum to term",
    [
     "a_n=S_n-S_{n-1},\\quad S_0=0"
    ],
    "$n=1$ separately verify karo."
   ],
   [
    "Power sums",
    [
     "\\sum_{k=1}^n k=\\frac{n(n+1)}2",
     "\\sum_{k=1}^n k^2=\\frac{n(n+1)(2n+1)}6",
     "\\sum_{k=1}^n k^3=\\left[\\frac{n(n+1)}2\\right]^2"
    ],
    "Polynomial terms ko powers mein split karo."
   ],
   [
    "Telescoping",
    [
     "\\sum_{k=1}^n(u_k-u_{k+1})=u_1-u_{n+1}",
     "\\frac1{k(k+d)}=\\frac1d\\left(\\frac1k-\\frac1{k+d}\\right)"
    ],
    "$d\\ne0$ lo. Shift jitne steps ka hai utni boundary terms check karo."
   ],
   [
    "Arithmetic-geometric series",
    [
     "\\sum_{k=1}^n kr^{k-1}=\\frac{1-(n+1)r^n+nr^{n+1}}{(1-r)^2}",
     "\\sum_{k=0}^\\infty(a+kd)r^k=\\frac a{1-r}+\\frac{dr}{(1-r)^2}"
    ],
    "Finite case mein $r\\ne1$, infinite case mein $\\lvert r\\rvert<1$. GP differentiate karo."
   ]
  ]
 ],
 [
  "Mathematics",
  7,
  "Real functions and graphs",
  [
   [
    "Domain restrictions",
    [
     "D_{f\\pm g}=D_{fg}=D_f\\cap D_g",
     "D_{f/g}=(D_f\\cap D_g)\\setminus\\{x:g(x)=0\\}"
    ],
    "Even root ka input nonnegative aur log ka input positive rakho. Cancellation ke baad bhi original exclusions rakho."
   ],
   [
    "Logarithm laws",
    [
     "\\log_a x=\\frac{\\ln x}{\\ln a},\\quad a^{\\log_a x}=x",
     "\\log_a(xy^r)=\\log_a x+r\\log_a y"
    ],
    "$x,y,a>0$, $a\\ne1$. Base between 0 and 1 ho toh inequality reverse karo."
   ],
   [
    "Exponential and power graphs",
    [
     "a^{x+y}=a^xa^y,\\quad(a^x)^y=a^{xy}"
    ],
    "Base $a>0,\\ a\\ne1$ lo. $a^x$ ka horizontal asymptote $y=0$ aur inverse log ka vertical asymptote $x=0$ hai."
   ],
   [
    "Transformations",
    [
     "y=A f(B(x-h))+k"
    ],
    "Original point $(u,v)$ ko $(h+u/B,k+Av)$ bhejo. $B\\ne0$ rakho."
   ],
   [
    "Even and odd parts",
    [
     "f_e(x)=\\frac{f(x)+f(-x)}2,\\quad f_o(x)=\\frac{f(x)-f(-x)}2"
    ],
    "Symmetric domain par even graph y-axis aur odd graph origin ke about symmetric hai."
   ],
   [
    "Periodicity",
    [
     "f(x+T)=f(x),\\qquad T_{f(ax+b)}=T_f/\\lvert a\\rvert"
    ],
    "$a\\ne0$ lo. Commensurable periods ka common multiple ek period deta hai, least hona check karo."
   ],
   [
    "Modulus and signum",
    [
     "\\lvert x\\rvert=\\sqrt{x^2},\\quad \\operatorname{sgn}x=x/\\lvert x\\rvert\\ (x\\ne0)",
     "\\max(a,b)=\\tfrac12(a+b+\\lvert a-b\\rvert)",
     "\\min(a,b)=\\tfrac12(a+b-\\lvert a-b\\rvert)"
    ],
    "$\\operatorname{sgn}0=0$. $\\lvert f\\rvert$ negative part flip karta hai, $f(\\lvert x\\rvert)$ right half mirror karta hai."
   ],
   [
    "Floor and fractional part",
    [
     "\\lfloor x\\rfloor=n\\iff n\\le x<n+1",
     "\\{x\\}=x-\\lfloor x\\rfloor,\\quad\\lceil x\\rceil=-\\lfloor-x\\rfloor"
    ],
    "Negative input par bhi fractional part $[0,1)$ mein hai. Integer pe jump check karo."
   ],
   [
    "Range via discriminant",
    [
     "y=f(x)\\Rightarrow A(y)x^2+B(y)x+C(y)=0"
    ],
    "Real $x$ ke liye $D\\ge0$ lagao. Linear case, excluded roots aur restricted domain verify karo."
   ],
   [
    "Polynomial graph and multiplicity",
    [
     "P(x)=(x-a)^m Q(x),\\quad Q(a)\\ne0"
    ],
    "Odd multiplicity par graph x-axis cross karta hai, even par touch karta hai. Leading term se end behaviour padho."
   ],
   [
    "Rational graphs",
    [
     "f(x)=P(x)/Q(x),\\quad Q(x)\\ne0"
    ],
    "Common factors cancel karo aur excluded points yaad rakho. Reduced denominator ke real zeros vertical asymptotes hain. Polynomial division se end behaviour nikalo."
   ]
  ]
 ],
 [
  "Mathematics",
  7,
  "Limits and continuity",
  [
   [
    "Two-sided limit",
    [
     "\\lim_{x\\to a}f(x)=L\\iff f(a^-)=f(a^+)=L"
    ],
    "Left aur right se $a-h,a+h$ lo jahan $h\\to0^+$. Point ki value alag ho sakti hai."
   ],
   [
    "Algebraic cancellation",
    [
     "x^n-a^n=(x-a)\\sum_{j=0}^{n-1}x^{n-1-j}a^j",
     "\\lim_{x\\to a}\\frac{x^n-a^n}{x-a}=na^{n-1}"
    ],
    "Positive integer $n$ par factor karo. Root differences mein conjugate multiply karo."
   ],
   [
    "Trigonometric limits",
    [
     "\\lim_{x\\to0}\\frac{\\sin x}{x}=\\lim_{x\\to0}\\frac{\\tan x}{x}=1",
     "\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}=\\frac12"
    ],
    "Angles radians mein lo. $1-\\cos x=2\\sin^2(x/2)$ yaad rakho."
   ],
   [
    "Inverse trig limits",
    [
     "\\lim_{x\\to0}\\frac{\\arcsin x}{x}=\\lim_{x\\to0}\\frac{\\arctan x}{x}=1"
    ],
    "Inverse angle ko variable banao."
   ],
   [
    "Exponential and log limits",
    [
     "\\lim_{x\\to0}\\frac{a^x-1}{x}=\\ln a",
     "\\lim_{x\\to0}\\frac{\\ln(1+x)}x=1",
     "\\lim_{x\\to0}\\frac{(1+x)^r-1}{x}=r"
    ],
    "$a>0$ lo. Equivalent infinitesimals ko cancellation wale difference mein blindly replace mat karo."
   ],
   [
    "Power limits",
    [
     "\\lim_{x\\to0}(1+x)^{1/x}=e",
     "\\lim_{x\\to\\infty}(1+a/x)^{bx}=e^{ab}",
     "f^g=e^{g\\ln f}\\quad(f>0)"
    ],
    "$1^\\infty,0^0,\\infty^0$ par exponent ka limit pehle nikalo."
   ],
   [
    "Infinity and growth",
    [
     "\\lim_{x\\to\\infty}\\frac{\\ln x}{x^p}=0,\\quad\\lim_{x\\to\\infty}\\frac{x^p}{a^x}=0"
    ],
    "$p>0,a>1$. Rational functions mein highest power se divide karo. Negative infinity par $\\sqrt{x^2}=-x$."
   ],
   [
    "Squeeze theorem",
    [
     "g\\le f\\le h,\\quad g,h\\to L\\Rightarrow f\\to L"
    ],
    "Bounded oscillation ko zero ki taraf jaate factor se multiply karo."
   ],
   [
    "Continuity and zeros",
    [
     "f(a^-)=f(a)=f(a^+)",
     "f(a)f(b)<0\\Rightarrow\\exists c\\in(a,b):f(c)=0"
    ],
    "Second result ke liye $[a,b]$ par continuity chahiye. Sign change sufficient hai."
   ],
   [
    "Discontinuity types",
    [],
    "Equal finite limits par point repair ho sakta hai. Unequal finite limits jump hain. Unbounded behaviour aur oscillation alag check karo."
   ],
   [
    "Higher-order limits",
    [
     "\\lim_{x\\to0}\\frac{x-\\sin x}{x^3}=\\frac16",
     "\\lim_{x\\to0}\\frac{\\tan x-x}{x^3}=\\frac13",
     "\\lim_{x\\to0}\\frac{e^x-1-x}{x^2}=\\frac12"
    ],
    "Leading terms cancel hon toh agle nonzero order se compare karo. Trigonometric limits mein radians lo."
   ]
  ]
 ],
 [
  "Mathematics",
  7,
  "Differentiation",
  [
   [
    "First principles",
    [
     "f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}h"
    ],
    "Finite left aur right derivatives equal chahiye. Differentiability se continuity aati hai, converse fail ho sakta hai."
   ],
   [
    "Corners and modulus",
    [
     "\\frac d{dx}\\lvert u\\rvert=u'\\operatorname{sgn}u\\quad(u\\ne0)"
    ],
    "Differentiable $u$ ka zero ho toh $\\lvert u\\rvert$ wahan tabhi differentiable hai jab $u'=0$."
   ],
   [
    "Linearity and power",
    [
     "(au+bv)'=au'+bv',\\quad (u^r)'=ru^{r-1}u'"
    ],
    "Constants fixed rakho. General real power ke liye positive base safe hai."
   ],
   [
    "Product and quotient",
    [
     "(uv)'=u'v+uv'",
     "(u/v)'=(u'v-uv')/v^2"
    ],
    "Denominator zero exclude karo."
   ],
   [
    "Chain and inverse",
    [
     "(f(g(x)))'=f'(g(x))g'(x)",
     "(f^{-1})'(y)=1/f'(x),\\quad y=f(x)"
    ],
    "Inverse branch mein corresponding input lo aur $f'(x)\\ne0$ check karo."
   ],
   [
    "Exponential and logarithm",
    [
     "(e^u)'=e^u u',\\quad(a^u)'=a^u\\ln a\\,u'",
     "(\\ln\\lvert u\\rvert)'=\\frac{u'}u,\\quad(\\log_a u)'=\\frac{u'}{u\\ln a}"
    ],
    "Log base positive aur 1 se different ho. Inner derivative mat bhoolo."
   ],
   [
    "Variable power",
    [
     "(u^v)'=u^v(v'\\ln u+vu'/u)"
    ],
    "$u>0$ lo. Products of powers mein log differentiate karo."
   ],
   [
    "Sine and cosine",
    [
     "(\\sin x)'=\\cos x,\\quad(\\cos x)'=-\\sin x"
    ],
    "Radians mein apply karo."
   ],
   [
    "Tangent and cotangent",
    [
     "(\\tan x)'=\\sec^2x,\\quad(\\cot x)'=-\\csc^2x"
    ],
    "Cosine ya sine zero ho toh domain check karo."
   ],
   [
    "Secant and cosecant",
    [
     "(\\sec x)'=\\sec x\\tan x",
     "(\\csc x)'=-\\csc x\\cot x"
    ],
    "Co-functions ke derivatives mein minus aata hai."
   ],
   [
    "Inverse sine and cosine",
    [
     "(\\arcsin x)'=-(\\arccos x)'=\\frac1{\\sqrt{1-x^2}}"
    ],
    "$\\lvert x\\rvert<1$ chahiye."
   ],
   [
    "Inverse tangent and cotangent",
    [
     "(\\arctan x)'=-(\\operatorname{arccot}x)'=\\frac1{1+x^2}"
    ],
    "Arccot branch $(0,\\pi)$ lo."
   ],
   [
    "Inverse secant and cosecant",
    [
     "(\\operatorname{arcsec}x)'=-(\\operatorname{arccsc}x)'=\\frac1{\\lvert x\\rvert\\sqrt{x^2-1}}"
    ],
    "$\\lvert x\\rvert>1$ par denominator mein modulus rakho."
   ],
   [
    "Implicit derivative",
    [
     "F(x,y)=0\\Rightarrow y'=-F_x/F_y"
    ],
    "$F_y\\ne0$ lo. Direct differentiation mein har $y$ ke saath chain rule lagao."
   ],
   [
    "Parametric derivatives",
    [
     "\\frac{dy}{dx}=\\frac{\\dot y}{\\dot x}",
     "\\frac{d^2y}{dx^2}=\\frac{\\ddot y\\dot x-\\dot y\\ddot x}{\\dot x^3}"
    ],
    "Dots parameter derivatives hain. $\\dot x\\ne0$ check karo."
   ],
   [
    "Second derivatives",
    [
     "(uv)''=u''v+2u'v'+uv''",
     "(f(g))''=f''(g)(g')^2+f'(g)g''"
    ],
    "Chain rule aur product rule dono dobara lagte hain."
   ]
  ]
 ],
 [
  "Mathematics",
  7,
  "Applications of derivatives",
  [
   [
    "Related rates",
    [
     "\\frac{dy}{dt}=\\frac{dy}{dx}\\frac{dx}{dt},\\quad\\Delta y\\approx f'(x)\\Delta x"
    ],
    "Pehle relation differentiate karo, phir instant ki values daalo. Approximation small changes par hai."
   ],
   [
    "Tangent and normal",
    [
     "y-y_0=m(x-x_0),\\quad m=f'(x_0)",
     "x-x_0+m(y-y_0)=0"
    ],
    "Doosri line normal hai. Horizontal tangent par normal vertical hai."
   ],
   [
    "Monotonicity",
    [
     "f'>0\\Rightarrow f\\text{ strictly increasing}",
     "f'<0\\Rightarrow f\\text{ strictly decreasing}"
    ],
    "Interval mein sign chart banao. Isolated zero derivative se monotonicity zaroori nahi tootegi."
   ],
   [
    "First derivative test",
    [
     "+\\to-\\Rightarrow\\max,\\qquad-\\to+\\Rightarrow\\min"
    ],
    "Stationary aur nondifferentiable points dono check karo. Sign same ho toh turning point nahi."
   ],
   [
    "Second derivative test",
    [
     "f'(c)=0,\\quad f''(c)>0\\Rightarrow\\min",
     "f'(c)=0,\\quad f''(c)<0\\Rightarrow\\max"
    ],
    "Second derivative zero aaye toh first derivative ka sign dekho."
   ],
   [
    "Absolute extrema",
    [],
    "Continuous function ke closed interval par endpoints aur interior critical values compare karo. Open endpoints par limit attained hona check karo."
   ],
   [
    "Rolle and mean value",
    [
     "f'(c)=\\frac{f(b)-f(a)}{b-a},\\quad a<c<b"
    ],
    "$[a,b]$ par continuous aur $(a,b)$ par differentiable chahiye. End values equal hon toh Rolle milta hai."
   ]
  ]
 ],
 [
  "Mathematics",
  8,
  "Standard antiderivatives",
  [
   [
    "Indefinite integral",
    [
     "F'=f\\Rightarrow\\int f(x)\\,dx=F(x)+C",
     "\\int(af+bg)\\,dx=aF+bG+C"
    ],
    "Neeche primitive table mein har answer ke saath $+C$ samjho. Separate intervals mein constants alag ho sakte hain. Root forms mein $a>0$ hai."
   ],
   [
    "Power and reciprocal",
    [
     "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}\\quad(n\\ne-1)",
     "\\int\\frac{dx}x=\\ln\\lvert x\\rvert"
    ],
    "Linear input $mx+b$ ho toh primitive ko nonzero $m$ se divide karo."
   ],
   [
    "Exponential and log",
    [
     "\\int e^x\\,dx=e^x,\\qquad\\int a^x\\,dx=\\frac{a^x}{\\ln a}",
     "\\int\\ln\\lvert x\\rvert\\,dx=x\\ln\\lvert x\\rvert-x"
    ],
    "$a>0,a\\ne1$ lo. Log ke liye parts lagao."
   ],
   [
    "Sine and cosine",
    [
     "\\int\\sin x\\,dx=-\\cos x,\\quad\\int\\cos x\\,dx=\\sin x"
    ],
    "Radians mein sign differentiate karke verify karo."
   ],
   [
    "Tangent and cotangent",
    [
     "\\int\\tan x\\,dx=-\\ln\\lvert\\cos x\\rvert",
     "\\int\\cot x\\,dx=\\ln\\lvert\\sin x\\rvert"
    ],
    "Denominator ka derivative numerator mein dhoondo."
   ],
   [
    "Secant and cosecant",
    [
     "\\int\\sec x\\,dx=\\ln\\lvert\\sec x+\\tan x\\rvert",
     "\\int\\csc x\\,dx=\\ln\\lvert\\csc x-\\cot x\\rvert"
    ],
    "Log ke andar wale expression se multiply aur divide karo."
   ],
   [
    "Squared and paired trig forms",
    [
     "\\int\\sec^2 x\\,dx=\\tan x,\\quad\\int\\csc^2 x\\,dx=-\\cot x",
     "\\int\\sec x\\tan x\\,dx=\\sec x",
     "\\int\\csc x\\cot x\\,dx=-\\csc x"
    ],
    "$\\tan^2=\\sec^2-1$ aur $\\cot^2=\\csc^2-1$ se square powers todo."
   ],
   [
    "Cubic secant and cosecant",
    [
     "2\\int\\sec^3x\\,dx=\\sec x\\tan x+\\ln\\lvert\\sec x+\\tan x\\rvert",
     "2\\int\\csc^3x\\,dx=-\\csc x\\cot x+\\ln\\lvert\\csc x-\\cot x\\rvert"
    ],
    "Ek squared factor ke saath parts lagao."
   ],
   [
    "Sum of squares",
    [
     "\\int\\frac{dx}{a^2+x^2}=\\frac1a\\arctan\\frac xa"
    ],
    "Quadratic ko square complete karke is form mein lao."
   ],
   [
    "Difference of squares",
    [
     "\\int\\frac{dx}{x^2-a^2}=\\frac1{2a}\\ln\\left\\lvert\\frac{x-a}{x+a}\\right\\rvert"
    ],
    "Denominator $a^2-x^2$ ho toh log ratio flip karo."
   ],
   [
    "Circular radical",
    [
     "\\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\frac xa"
    ],
    "$x=a\\sin\\theta$ aur principal range lo."
   ],
   [
    "Logarithmic radical",
    [
     "\\int\\frac{dx}{\\sqrt{x^2\\pm a^2}}=\\ln\\left\\lvert x+\\sqrt{x^2\\pm a^2}\\right\\rvert"
    ],
    "Minus case mein $\\lvert x\\rvert>a$ rakho."
   ],
   [
    "Integral of circular radical",
    [
     "2\\int\\sqrt{a^2-x^2}\\,dx=x\\sqrt{a^2-x^2}+a^2\\arcsin(x/a)"
    ],
    "Trig substitution ke baad cosine square reduce karo."
   ],
   [
    "Integral of other radicals",
    [
     "R=\\sqrt{x^2\\pm a^2}",
     "2\\int R\\,dx=xR\\pm a^2\\ln\\lvert x+R\\rvert"
    ],
    "Radical aur log term ka sign same rakho."
   ],
   [
    "Reciprocal cubic radicals",
    [
     "\\int\\frac{dx}{(x^2\\pm a^2)^{3/2}}=\\frac{\\pm x}{a^2\\sqrt{x^2\\pm a^2}}",
     "\\int\\frac{dx}{(a^2-x^2)^{3/2}}=\\frac{x}{a^2\\sqrt{a^2-x^2}}"
    ],
    "$x/R$ differentiate karke sign verify karo."
   ],
   [
    "Inverse trig primitives",
    [
     "\\int\\arcsin x\\,dx=x\\arcsin x+\\sqrt{1-x^2}",
     "\\int\\arctan x\\,dx=x\\arctan x-\\tfrac12\\ln(1+x^2)"
    ],
    "Inverse function ko first factor rakho. Complementary pair ka sum $\\pi/2$ hai."
   ]
  ]
 ],
 [
  "Mathematics",
  8,
  "Integration techniques",
  [
   [
    "Substitution",
    [
     "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
     "\\int\\frac{g'}g\\,dx=\\ln\\lvert g\\rvert+C"
    ],
    "Inside function aur uska differential pair karo. Definite case mein limits bhi badlo."
   ],
   [
    "Integration by parts",
    [
     "\\int u\\,dv=uv-\\int v\\,du"
    ],
    "Differentiation se simpler hone wala factor $u$ lo. Inverse aur log ko pehle try karo."
   ],
   [
    "Exponential product",
    [
     "D=a^2+b^2>0",
     "\\int e^{ax}\\sin bx\\,dx=\\frac{e^{ax}(a\\sin bx-b\\cos bx)}D+C",
     "\\int e^{ax}\\cos bx\\,dx=\\frac{e^{ax}(a\\cos bx+b\\sin bx)}D+C"
    ],
    "Do baar parts lagane par original integral wapas aata hai."
   ],
   [
    "Exact derivative shortcut",
    [
     "\\int e^x(f+f')\\,dx=e^xf+C",
     "\\int\\frac{gf'-fg'}{g^2}\\,dx=\\frac fg+C"
    ],
    "Product ya quotient derivative reverse pehchano."
   ],
   [
    "Linear numerator over quadratic",
    [
     "Q=ax^2+bx+c,\\quad px+q=\\lambda Q'+\\mu",
     "\\lambda=p/(2a),\\quad\\mu=q-b\\lambda"
    ],
    "$Q'/Q$ se log aur $Q'/\\sqrt Q$ se $2\\sqrt Q$ milta hai. Remainder ko square complete karo."
   ],
   [
    "Partial fractions",
    [
     "\\frac{P(x)}{(x-a)(x-b)}=\\frac A{x-a}+\\frac B{x-b}"
    ],
    "Distinct roots aur proper fraction lo. Repeated factor ke sab powers aur irreducible quadratic ke upar linear numerator rakho."
   ],
   [
    "Sine and cosine powers",
    [
     "\\sin^2x=\\frac{1-\\cos2x}2,\\qquad\\cos^2x=\\frac{1+\\cos2x}2"
    ],
    "Odd power se ek factor bachao aur doosra function substitute karo. Dono even hon toh half-angle lagao."
   ],
   [
    "Tangent and secant powers",
    [
     "\\sec^2x=1+\\tan^2x"
    ],
    "Even positive secant power par $\\sec^2x$ bachao. Odd tangent aur positive secant power mein $\\sec x\\tan x$ bachao."
   ],
   [
    "Half-angle substitution",
    [
     "t=\\tan(x/2),\\quad dx=\\frac{2\\,dt}{1+t^2}",
     "\\sin x=\\frac{2t}{1+t^2},\\quad\\cos x=\\frac{1-t^2}{1+t^2}"
    ],
    "Rational trig expressions ko algebraic banao. Pole par interval split karo."
   ],
   [
    "Quadratic denominator cases",
    [
     "Q=ax^2+bx+c,\\quad t=2ax+b,\\quad D=b^2-4ac",
     "\\int\\frac{dx}Q=\\begin{cases}\\frac2{\\sqrt{-D}}\\arctan\\frac t{\\sqrt{-D}}&D<0\\\\-2/t&D=0\\\\\\frac1{\\sqrt D}\\ln\\left\\lvert\\frac{t-\\sqrt D}{t+\\sqrt D}\\right\\rvert&D>0\\end{cases}+C"
    ],
    "$a\\ne0$ lo. Identity $4aQ=t^2-D$ se sign decide karo. Roots ke across integral split karo."
   ],
   [
    "Square root of a quadratic in denominator",
    [
     "Q=ax^2+bx+c>0,\\quad t=2ax+b,\\quad D=b^2-4ac",
     "\\int\\frac{dx}{\\sqrt Q}=\\begin{cases}\\frac{\\ln\\lvert t+2\\sqrt{aQ}\\rvert}{\\sqrt a}&a>0,\\ D\\ne0\\\\\\frac{\\operatorname{sgn}(t)\\ln\\lvert t\\rvert}{\\sqrt a}&a>0,\\ D=0\\\\-\\frac1{\\sqrt{-a}}\\arcsin\\frac{t}{\\sqrt D}&a<0\\end{cases}+C"
    ],
    "Perfect square ke case mein absolute value preserve karo. Downward parabola ke positive interval par arcsine form milta hai."
   ],
   [
    "Derivative matching in quadratic integrals",
    [
     "px+q=\\lambda Q'+\\mu",
     "\\int\\frac{px+q}Q\\,dx=\\lambda\\ln\\lvert Q\\rvert+\\mu\\int\\frac{dx}Q+C",
     "\\int\\frac{px+q}{\\sqrt Q}\\,dx=2\\lambda\\sqrt Q+\\mu\\int\\frac{dx}{\\sqrt Q}+C"
    ],
    "Numerator ko derivative aur constant mein split karo. Coefficients compare karke $\\lambda,\\mu$ nikaalo."
   ]
  ]
 ],
 [
  "Mathematics",
  8,
  "Definite integrals and area",
  [
   [
    "Fundamental theorem",
    [
     "\\int_a^b f(x)\\,dx=F(b)-F(a),\\quad F'=f",
     "\\frac d{dx}\\int_a^x f(t)\\,dt=f(x)"
    ],
    "Continuous integrand ke liye upper limit par function evaluate karo."
   ],
   [
    "Variable limits",
    [
     "\\frac d{dx}\\int_{u(x)}^{v(x)}f(t)\\,dt=f(v)v'-f(u)u'"
    ],
    "Upper term minus lower term lo. Integrand mein extra $x$ ho toh uski dependence bhi differentiate karo."
   ],
   [
    "Orientation and splitting",
    [
     "\\int_a^b f=-\\int_b^a f=\\int_a^c f+\\int_c^b f"
    ],
    "Modulus, floor aur piecewise functions mein breakpoints pe split karo."
   ],
   [
    "Reflection or King property",
    [
     "\\int_a^b f(x)\\,dx=\\int_a^b f(a+b-x)\\,dx",
     "\\int_a^b\\frac{f(x)\\,dx}{f(x)+f(a+b-x)}=\\frac{b-a}{2}"
    ],
    "Reflected version add karo. Denominator aur integrability check karo."
   ],
   [
    "Even and odd integrals",
    [
     "\\int_{-a}^a f(x)\\,dx=\\begin{cases}2\\int_0^a f(x)\\,dx&f\\text{ even}\\\\0&f\\text{ odd}\\end{cases}"
    ],
    "Symmetric limits par parity pehle dekho. Undefined integral ko zero mat maan lena."
   ],
   [
    "Periodic integral",
    [
     "\\int_c^{c+T}f(x)\\,dx=\\int_0^T f(x)\\,dx",
     "\\int_0^{nT}f(x)\\,dx=n\\int_0^T f(x)\\,dx"
    ],
    "Period $T$ ke complete blocks alag karo aur leftover interval evaluate karo."
   ],
   [
    "Wallis integrals",
    [
     "I_n=\\int_0^{\\pi/2}\\sin^n x\\,dx=\\int_0^{\\pi/2}\\cos^n x\\,dx",
     "I_n=\\frac{n-1}n I_{n-2},\\quad I_0=\\pi/2,\\ I_1=1"
    ],
    "Integer $n\\ge2$ ko 2 steps se reduce karo."
   ],
   [
    "Limit of sums",
    [
     "\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^nf(k/n)=\\int_0^1 f(x)\\,dx"
    ],
    "Continuous $f$ ke liye step size ko $dx$ samjho."
   ],
   [
    "Integral bounds",
    [
     "m(b-a)\\le\\int_a^bf(x)\\,dx\\le M(b-a)",
     "\\left\\lvert\\int_a^b f\\right\\rvert\\le\\int_a^b\\lvert f\\rvert"
    ],
    "$a<b$ aur $m\\le f\\le M$ lo. Average value integral divided by interval length hai."
   ],
   [
    "Area between curves",
    [
     "A=\\int_a^b\\lvert f(x)-g(x)\\rvert\\,dx",
     "A=\\int_c^d(x_{\\rm right}-x_{\\rm left})\\,dy"
    ],
    "Intersections se limits nikaalo. Vertical strip mein top minus bottom aur horizontal mein right minus left lo."
   ],
   [
    "Standard areas",
    [
     "A_{\\rm circle}=\\pi r^2,\\quad A_{\\rm ellipse}=\\pi ab",
     "\\int_0^a\\sqrt{a^2-x^2}\\,dx=\\frac{\\pi a^2}4"
    ],
    "Ellipse mein semi-axes lo. Symmetry se fraction identify karo."
   ],
   [
    "Newton–Leibniz boundary signs",
    [
     "\\frac{d}{dx}\\int_{g(x)}^{a}f(t)\\,dt=-f(g(x))g'(x)",
     "\\frac{d}{dx}\\int_{-x}^{x} f(t)\\,dt=f(x)+f(-x)"
    ],
    "Continuous integrand ke liye lower boundary par minus aur inner derivative ka sign dono check karo. Integrand mein x explicitly ho toh extra term bhi aata hai."
   ]
  ]
 ],
 [
  "Mathematics",
  9,
  "Differential equations",
  [
   [
    "Order and degree",
    [],
    "Highest derivative ka order dekho. Derivatives mein polynomial form banne par highest derivative ki highest power degree hai."
   ],
   [
    "General and particular solutions",
    [
     "y^{(n)}=f(x)"
    ],
    "Successive integration mein $n$ arbitrary constants aate hain. Initial conditions se constants fix karo."
   ],
   [
    "Formation of a differential equation",
    [
     "y=Ax+B\\Rightarrow y''=0"
    ],
    "Independent arbitrary constants ko differentiation aur elimination se hatao."
   ],
   [
    "Separable equations",
    [
     "\\frac{dy}{dx}=f(x)g(y)\\Rightarrow\\int\\frac{dy}{g(y)}=\\int f(x)\\,dx+C"
    ],
    "Divide karne se pehle $g(y)=0$ ke constant solutions bachao."
   ],
   [
    "Homogeneous first order",
    [
     "y'=F(y/x),\\quad y=vx,\\quad y'=v+xv'",
     "\\int\\frac{dv}{F(v)-v}=\\ln\\lvert x\\rvert+C"
    ],
    "Ratio dikhe toh substitution lagao. $F(v)=v$ wali straight lines alag check karo."
   ],
   [
    "Linear equation in y",
    [
     "y'+P(x)y=Q(x),\\quad I=e^{\\int P\\,dx}",
     "Iy=\\int IQ\\,dx+C"
    ],
    "Derivative ka coefficient pehle 1 banao. Integrating factor se LHS product derivative banta hai."
   ],
   [
    "Linear equation in x",
    [
     "\\frac{dx}{dy}+P(y)x=Q(y),\\quad I=e^{\\int P\\,dy}",
     "Ix=\\int IQ\\,dy+C"
    ],
    "$y$ ko independent variable lekar integrate karo."
   ],
   [
    "Growth and decay",
    [
     "y'=ky\\Rightarrow y=y_0e^{k(x-x_0)}"
    ],
    "Positive $k$ par magnitude badhta hai. Negative $k$ par half-life $\\ln2/\\lvert k\\rvert$ hai."
   ]
  ]
 ],
 [
  "Mathematics",
  10,
  "Coordinates & straight lines",
  [
   [
    "Distance and midpoint",
    [
     "AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
     "M=\\tfrac12(A+B)"
    ],
    "Points ko position vectors ki tarah bhi likh sakte ho."
   ],
   [
    "Section formula",
    [
     "P=\\frac{mB+nA}{m+n}",
     "P_{\\rm ext}=\\frac{mB-nA}{m-n}"
    ],
    "$AP:PB=m:n$ mein opposite weights lagao. External division mein $m\\ne n$."
   ],
   [
    "Locus",
    [],
    "Moving point $(x,y)$ lo, geometric condition likho aur parameter eliminate karo. Squaring ke baad original restrictions lagao."
   ],
   [
    "Shift and rotation",
    [
     "x=h+X\\cos\\theta-Y\\sin\\theta",
     "y=k+X\\sin\\theta+Y\\cos\\theta"
    ],
    "New origin $(h,k)$ hai aur axes anticlockwise $\\theta$ ghoome hain."
   ],
   [
    "Slope and inclination",
    [
     "m=\\tan\\theta=\\frac{y_2-y_1}{x_2-x_1}=-\\frac AB"
    ],
    "$Ax+By+C=0$ mein vertical line ka $B=0$ aur slope undefined hai."
   ],
   [
    "Point and two-point forms",
    [
     "y-y_1=m(x-x_1)",
     "(y-y_1)(x_2-x_1)=(x-x_1)(y_2-y_1)"
    ],
    "Second form vertical line bhi handle karta hai."
   ],
   [
    "Intercept forms",
    [
     "y=mx+c",
     "\\frac xa+\\frac yb=1"
    ],
    "$c$ y-intercept hai. Second form mein signed intercepts $a,b$ finite aur nonzero hain."
   ],
   [
    "Normal and parametric forms",
    [
     "x\\cos\\alpha+y\\sin\\alpha=p",
     "P=P_0+t(\\cos\\theta,\\sin\\theta)"
    ],
    "$p\\ge0$ origin se distance hai. $\\alpha$ normal ka angle hai, $\\theta$ line ka."
   ],
   [
    "Parallel and perpendicular",
    [
     "A_1B_2=A_2B_1",
     "A_1A_2+B_1B_2=0"
    ],
    "Pehle test mein coincident lines alag check karo. Finite slopes ke liye perpendicular product $-1$ hai."
   ],
   [
    "Angle between lines",
    [
     "\\tan\\theta=\\left\\lvert\\frac{m_2-m_1}{1+m_1m_2}\\right\\rvert",
     "\\cos\\theta=\\frac{\\lvert A_1A_2+B_1B_2\\rvert}{N_1N_2}"
    ],
    "Smaller angle ke liye modulus lo. $N_i=\\sqrt{A_i^2+B_i^2}$."
   ],
   [
    "Intersection by determinants",
    [
     "D=A_1B_2-A_2B_1",
     "x=\\frac{B_1C_2-B_2C_1}D,\\quad y=\\frac{C_1A_2-C_2A_1}D"
    ],
    "$L_i=A_ix+B_iy+C_i$ ke liye $D\\ne0$ chahiye."
   ],
   [
    "Family through intersection",
    [
     "\\lambda L_1+\\mu L_2=0"
    ],
    "Intersecting lines ke liye coefficients dono zero nahi ho sakte. Ek coefficient fix karne se ek member chhoot sakta hai."
   ],
   [
    "Concurrence",
    [
     "\\begin{vmatrix}A_1&B_1&C_1\\\\A_2&B_2&C_2\\\\A_3&B_3&C_3\\end{vmatrix}=0"
    ],
    "Kam se kam ek nonparallel pair ho tab finite common point milta hai."
   ],
   [
    "Distance to a line",
    [
     "d=\\frac{\\lvert Ax_0+By_0+C\\rvert}{\\sqrt{A^2+B^2}}"
    ],
    "Modulus hatao toh signed distance milega. Same side ke points par signs same hain."
   ],
   [
    "Parallel line separation",
    [
     "d=\\frac{\\lvert C_2-C_1\\rvert}{\\sqrt{A^2+B^2}}"
    ],
    "Dono equations mein pehle $A,B$ exactly same banao."
   ],
   [
    "Foot and reflection",
    [
     "u=\\frac{Ax_0+By_0+C}{A^2+B^2}",
     "F=P-u(A,B),\\quad P'=2F-P"
    ],
    "Normal direction mein ek shift foot deta hai, double shift image."
   ],
   [
    "Angle bisectors",
    [
     "\\frac{L_1}{N_1}=\\pm\\frac{L_2}{N_2}"
    ],
    "Dono lines se distances equal rakho. Desired region ka test point sign decide karta hai."
   ],
   [
    "Triangle area and collinearity",
    [
     "2\\Delta=\\left\\lvert\\det\\begin{pmatrix}x_1&y_1&1\\\\x_2&y_2&1\\\\x_3&y_3&1\\end{pmatrix}\\right\\rvert"
    ],
    "Determinant ki absolute value lo. Zero area ka matlab collinear points."
   ],
   [
    "Centroid and median",
    [
     "G=\\frac{A+B+C}{3}",
     "m_a=\\tfrac12\\sqrt{2b^2+2c^2-a^2}"
    ],
    "Centroid median ko vertex se $2:1$ mein divide karta hai. $a=BC$ hai."
   ],
   [
    "Circumcentre and orthocentre",
    [
     "OA=OB=OC",
     "H=A+B+C-2O=3G-2O"
    ],
    "Perpendicular bisectors se $O$ nikalo. Altitudes $H$ par milti hain."
   ],
   [
    "Incentre and excentre",
    [
     "I=\\frac{aA+bB+cC}{a+b+c}",
     "I_A=\\frac{-aA+bB+cC}{-a+b+c}"
    ],
    "Weights opposite side lengths hain. Excentre ke liye ek weight ka sign badlo."
   ]
  ]
 ],
 [
  "Mathematics",
  10,
  "Circles",
  [
   [
    "Centre and radius",
    [
     "(x-h)^2+(y-k)^2=r^2",
     "P=(h+r\\cos t,k+r\\sin t)"
    ],
    "Parametric point mein $t$ radius ka inclination hai."
   ],
   [
    "General equation",
    [
     "S=x^2+y^2+2gx+2fy+c=0",
     "O=(-g,-f),\\quad r^2=g^2+f^2-c"
    ],
    "Square complete karo. $r^2=0$ point circle hai, negative ho toh real points nahi."
   ],
   [
    "Diameter endpoints",
    [
     "(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0"
    ],
    "Diameter ke endpoints par jaane wale vectors ka dot product zero hai."
   ],
   [
    "Three-point circle",
    [
     "S(A)=S(B)=S(C)=0"
    ],
    "Noncollinear points substitute karke $g,f,c$ ke teen linear equations solve karo."
   ],
   [
    "Line and circle",
    [
     "d<r,\\ d=r,\\ d>r",
     "\\ell=2\\sqrt{r^2-d^2}"
    ],
    "Centre se line ka distance secant, tangent ya external position decide karta hai. Foot chord ka midpoint hai."
   ],
   [
    "Intersection coordinates",
    [
     "F=-\\frac{C(A,B)}{A^2+B^2}",
     "P_\\pm=F\\pm\\sqrt{r^2-OF^2}\\frac{(-B,A)}{\\sqrt{A^2+B^2}}"
    ],
    "Origin-centred circle aur $Ax+By+C=0$ ke liye foot se dono taraf chalo."
   ],
   [
    "Power and tangent length",
    [
     "S(P)=OP^2-r^2",
     "PT^2=PA\\cdot PB=S(P)"
    ],
    "External point se secant $A,B$ ko cut karti hai. Internal point mein chord segment product $-S(P)$ hai."
   ],
   [
    "Tangent at a point",
    [
     "T=xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=0"
    ],
    "$P(x_1,y_1)$ circle par ho toh radius normal hai. External $P$ ho toh yahi chord of contact hai."
   ],
   [
    "Tangent with given slope",
    [
     "y-k=m(x-h)\\pm r\\sqrt{1+m^2}"
    ],
    "Vertical tangents $x=h\\pm r$ separately check karo."
   ],
   [
    "Chord with given midpoint",
    [
     "T=S(P)"
    ],
    "$P$ chord midpoint hai. Centre par infinitely many diameters milte hain."
   ],
   [
    "Pair of tangents",
    [
     "T^2=S\\,S(P)"
    ],
    "External point $P$ se dono tangents ek equation mein milti hain."
   ],
   [
    "Radical axis and family",
    [
     "S_1-S_2=0",
     "\\lambda S_1+\\mu S_2=0"
    ],
    "Quadratic coefficients normalize karo. Common points se circles ke liye $\\lambda+\\mu\\ne0$."
   ],
   [
    "Two circles and common tangents",
    [
     "L_{\\rm direct}=\\sqrt{d^2-(r_1-r_2)^2}",
     "L_{\\rm transverse}=\\sqrt{d^2-(r_1+r_2)^2}"
    ],
    "$d$ centre separation hai. Equality par tangent contacts coincide karte hain."
   ],
   [
    "Orthogonal circles",
    [
     "d^2=r_1^2+r_2^2",
     "2g_1g_2+2f_1f_2=c_1+c_2"
    ],
    "Intersection par radii perpendicular hain."
   ],
   [
    "Relative position of two circles",
    [
     "\\lvert r_1-r_2\\rvert<d<r_1+r_2",
     "d=r_1+r_2\\quad\\text{or}\\quad d=\\lvert r_1-r_2\\rvert"
    ],
    "First inequality par do intersections. Distinct centres ke liye equality external ya internal contact deti hai. Concentric equal circles coincide karte hain."
   ]
  ]
 ],
 [
  "Mathematics",
  10,
  "Parabola",
  [
   [
    "Focus and directrix",
    [
     "PF=e\\,d(P,\\ell)",
     "y^2=4ax,\\quad F=(a,0),\\quad\\ell:x=-a"
    ],
    "Parabola mein $e=1$. Yahan $a>0$ aur vertex origin hai."
   ],
   [
    "Opening direction",
    [
     "y^2=\\pm4ax,\\quad x^2=\\pm4ay"
    ],
    "Unsquared variable axis batata hai, sign opening. Shift ke liye $x-h,y-k$ use karo."
   ],
   [
    "Parametric point",
    [
     "P(t)=(at^2,2at),\\quad PF=a(1+t^2)"
    ],
    "$t=y/(2a)$ se single parameter milta hai."
   ],
   [
    "Latus rectum",
    [
     "x=a,\\quad y=\\pm2a,\\quad L=4a"
    ],
    "Focus se axis ke perpendicular chord lo."
   ],
   [
    "Chord through two points",
    [
     "(t_1+t_2)y=2x+2at_1t_2"
    ],
    "$t_1=t_2$ limit mein tangent milti hai."
   ],
   [
    "Focal chord",
    [
     "t_1t_2=-1",
     "L=a(t+1/t)^2=4a\\csc^2\\theta"
    ],
    "$\\theta$ chord ka axis se angle hai. Shortest focal chord latus rectum hai."
   ],
   [
    "Tangent forms",
    [
     "yy_1=2a(x+x_1)",
     "ty=x+at^2",
     "y=mx+\\frac am"
    ],
    "Slope form mein $m\\ne0$. Vertex par tangent $x=0$ hai."
   ],
   [
    "Normal and cubic",
    [
     "y=-tx+2at+at^3",
     "at^3+(2a-h)t-k=0"
    ],
    "$(h,k)$ se normals ke real distinct roots count karo. Teen roots ka sum zero hai."
   ],
   [
    "Intersection of tangents",
    [
     "Q=(at_1t_2,a(t_1+t_2))"
    ],
    "Perpendicular tangents ka intersection directrix par hota hai."
   ],
   [
    "Contact and midpoint chords",
    [
     "T=yy_1-2a(x+x_1)",
     "T=0,\\quad T=y_1^2-4ax_1"
    ],
    "Pehli equation chord of contact hai. Doosri mein $P$ chord midpoint hai."
   ],
   [
    "Reflection property",
    [],
    "Axis ke parallel incident ray reflection ke baad focus se guzarti hai, jab ray opening ki taraf se aaye."
   ],
   [
    "Conic classification",
    [
     "e=\\frac{PF}{d(P,\\ell)}"
    ],
    "Nondegenerate conic mein fixed ratio $0<e<1$ ellipse, $e=1$ parabola aur $e>1$ hyperbola hai. Circle ellipse ka zero eccentricity limit hai."
   ]
  ]
 ],
 [
  "Mathematics",
  10,
  "Ellipse",
  [
   [
    "Axes and foci",
    [
     "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1",
     "c^2=a^2-b^2,\\quad e=c/a"
    ],
    "$a>b>0$ par foci $(\\pm c,0)$ hain. Vertical major axis ke liye variables swap karo."
   ],
   [
    "Directrices and latus rectum",
    [
     "x=\\pm a/e,\\quad L=2b^2/a"
    ],
    "Focus par $x=\\pm c$ rakhne se endpoints ki heights $\\pm b^2/a$ milti hain."
   ],
   [
    "Focal distances",
    [
     "PF_{\\pm}=a\\mp ex",
     "PF_++PF_-=2a"
    ],
    "Nearer focus ka distance chhota hai. Constant sum se ellipse pehchano."
   ],
   [
    "Eccentric angle and area",
    [
     "P=(a\\cos t,b\\sin t),\\quad A=\\pi ab"
    ],
    "Parameter $t$ generally polar angle nahi hai."
   ],
   [
    "Tangent forms",
    [
     "\\frac{xx_1}{a^2}+\\frac{yy_1}{b^2}=1",
     "\\frac{x\\cos t}a+\\frac{y\\sin t}b=1"
    ],
    "External point substitute karne par chord of contact milti hai."
   ],
   [
    "Slope and support",
    [
     "y=mx\\pm\\sqrt{a^2m^2+b^2}",
     "\\max(px+qy)=\\sqrt{a^2p^2+b^2q^2}"
    ],
    "Parametric substitution se linear expression ka amplitude nikalo."
   ],
   [
    "Normal",
    [
     "ax\\sec t-by\\csc t=a^2-b^2"
    ],
    "Axes ke endpoints par corresponding axis hi normal hai."
   ],
   [
    "Chord midpoint",
    [
     "\\frac{xx_1}{a^2}+\\frac{yy_1}{b^2}=\\frac{x_1^2}{a^2}+\\frac{y_1^2}{b^2}"
    ],
    "Noncentral midpoint $(x_1,y_1)$ ke liye centre se chord ka relation yaad rakho."
   ],
   [
    "Director circle",
    [
     "x^2+y^2=a^2+b^2"
    ],
    "Perpendicular tangents ke intersection ka locus hai."
   ]
  ]
 ],
 [
  "Mathematics",
  10,
  "Hyperbola",
  [
   [
    "Transverse axis and eccentricity",
    [
     "\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1",
     "c^2=a^2+b^2,\\quad e=c/a>1"
    ],
    "Positive term transverse axis batata hai. Foci $(\\pm c,0)$ hain."
   ],
   [
    "Focal difference and directrices",
    [
     "\\lvert PF_+-PF_-\\rvert=2a",
     "x=\\pm a/e,\\quad L=2b^2/a"
    ],
    "Point $P$ se focus aur corresponding directrix ki distances ka ratio $e$ hota hai."
   ],
   [
    "Parametric point and asymptotes",
    [
     "P=(a\\sec t,b\\tan t)",
     "y=\\pm bx/a"
    ],
    "$\\cos t\\ne0$ rakho. Asymptotes ke liye right side zero karo."
   ],
   [
    "Conjugate hyperbola",
    [
     "\\frac{y^2}{b^2}-\\frac{x^2}{a^2}=1",
     "e_1^{-2}+e_2^{-2}=1"
    ],
    "Conjugates ke asymptotes common hain."
   ],
   [
    "Tangent forms",
    [
     "\\frac{xx_1}{a^2}-\\frac{yy_1}{b^2}=1",
     "y=mx\\pm\\sqrt{a^2m^2-b^2}"
    ],
    "Finite contact ke liye $\\lvert m\\rvert>b/a$. Equality par asymptotes milte hain."
   ],
   [
    "Normal",
    [
     "ax\\cos t+by\\cot t=a^2+b^2"
    ],
    "Vertices ki normal transverse axis hai."
   ],
   [
    "Midpoint chord",
    [
     "\\frac{xx_1}{a^2}-\\frac{yy_1}{b^2}=\\frac{x_1^2}{a^2}-\\frac{y_1^2}{b^2}"
    ],
    "Noncentral midpoint se real chord existence check karo."
   ],
   [
    "Director circle",
    [
     "x^2+y^2=a^2-b^2"
    ],
    "Real perpendicular tangent pair ke liye $a>b$ aur finite contacts chahiye."
   ],
   [
    "Rectangular hyperbola",
    [
     "a=b,\\quad e=\\sqrt2",
     "xy=k^2,\\quad P=(kt,k/t)"
    ],
    "Asymptotes perpendicular hain. Rotated axes mein product form use karo, $k>0,t\\ne0$."
   ],
   [
    "Product form tangent and normal",
    [
     "x+t^2y=2kt",
     "y=t^2x-kt^3+k/t"
    ],
    "$xy=k^2$ par tangent slope $-1/t^2$ hai."
   ]
  ]
 ],
 [
  "Mathematics",
  11,
  "Three-dimensional geometry",
  [
   [
    "Distance and section",
    [
     "AB=\\sqrt{(\\Delta x)^2+(\\Delta y)^2+(\\Delta z)^2}",
     "P=\\frac{mB\\pm nA}{m\\pm n}"
    ],
    "$AP:PB=m:n$ ke liye plus internal aur minus external division hai."
   ],
   [
    "Direction ratios and cosines",
    [
     "(l,m,n)=\\frac{(a,b,c)}{\\sqrt{a^2+b^2+c^2}}",
     "l^2+m^2+n^2=1"
    ],
    "Direction ratios proportional hote hain. Cosines positive axes se angles ke hain."
   ],
   [
    "Line through a point",
    [
     "\\vec r=\\vec p+t\\vec d",
     "\\frac{x-x_0}a=\\frac{y-y_0}b=\\frac{z-z_0}c"
    ],
    "$\\vec d=(a,b,c)$ mein zero component ho toh corresponding coordinate constant rakho."
   ],
   [
    "Line through two points",
    [
     "\\vec r=\\vec A+t(\\vec B-\\vec A)"
    ],
    "$0\\le t\\le1$ segment deta hai. Baaki values extensions par hain."
   ],
   [
    "Angle between lines",
    [
     "\\cos\\theta=\\frac{\\lvert\\vec u\\cdot\\vec v\\rvert}{\\Vert \\vec u\\Vert \\Vert \\vec v\\Vert }= \\lvert l_1l_2+m_1m_2+n_1n_2\\rvert"
    ],
    "Undirected smaller angle ke liye modulus lo."
   ],
   [
    "Point to line",
    [
     "d=\\frac{\\Vert (\\vec P-\\vec A)\\times\\vec u\\Vert }{\\Vert \\vec u\\Vert }"
    ],
    "Parallelogram area ko base length se divide karo."
   ],
   [
    "Foot of perpendicular",
    [
     "F=A+\\frac{(P-A)\\cdot u}{u\\cdot u}u"
    ],
    "Line $A+tu$ par projection lo. Line mein reflection $2F-P$ hai."
   ],
   [
    "Parallel lines",
    [
     "u\\times v=0",
     "d=\\frac{\\Vert (B-A)\\times u\\Vert }{\\Vert u\\Vert }"
    ],
    "Lines $A+tu,B+sv$ ki distance ek point se doosri line tak lo."
   ],
   [
    "Coplanarity and intersection",
    [
     "(B-A)\\cdot(u\\times v)=0"
    ],
    "Nonparallel coplanar lines intersect karti hain. Parameters alag lo aur teen coordinates verify karo."
   ],
   [
    "Skew lines",
    [
     "d=\\frac{\\lvert(B-A)\\cdot(u\\times v)\\rvert}{\\Vert u\\times v\\Vert }"
    ],
    "Nonparallel lines par separation ko common normal par project karo. Nonzero result skew lines dikhata hai."
   ],
   [
    "Shortest segment endpoints",
    [
     "F=A+tu,\\quad G=B+sv",
     "(G-F)\\cdot u=(G-F)\\cdot v=0"
    ],
    "Dono equations se $t,s$ nikalo. $FG$ shortest distance hai."
   ],
   [
    "Common perpendicular equation",
    [
     "r=F+\\lambda(u\\times v)"
    ],
    "Nonparallel lines ke liye $F$ shortest segment ka endpoint hai. Parallel lines mein common perpendicular unique nahi hota."
   ]
  ]
 ],
 [
  "Mathematics",
  12,
  "Vector algebra",
  [
   [
    "Components and magnitude",
    [
     "\\vec a=a_x\\hat i+a_y\\hat j+a_z\\hat k",
     "\\Vert \\vec a\\Vert =\\sqrt{a_x^2+a_y^2+a_z^2}"
    ],
    "Scalar mein direction nahi hoti. Zero vector ki direction undefined hai."
   ],
   [
    "Unit and displacement vectors",
    [
     "\\hat a=\\vec a/\\Vert \\vec a\\Vert",
     "\\overrightarrow{AB}=\\vec B-\\vec A"
    ],
    "Final minus initial lo. Unit vector ke liye nonzero vector chahiye."
   ],
   [
    "Resultant and difference",
    [
     "\\Vert \\vec a\\pm\\vec b\\Vert ^2=a^2+b^2\\pm2ab\\cos\\theta"
    ],
    "$a,b$ lengths hain. Maximum resultant $a+b$ aur minimum $\\lvert a-b\\rvert$ hai."
   ],
   [
    "Resultant direction",
    [
     "\\tan\\phi=\\frac{b\\sin\\theta}{a+b\\cos\\theta}"
    ],
    "$\\phi$ first vector se angle hai. Components ke signs se quadrant check karo."
   ],
   [
    "Parallelogram law",
    [
     "\\Vert \\vec a+\\vec b\\Vert ^2+\\Vert \\vec a-\\vec b\\Vert ^2=2(a^2+b^2)"
    ],
    "Diagonals ke squared lengths ka sum sides ke squares ke sum ke equal hai."
   ],
   [
    "Internal and external bisectors",
    [
     "\\vec d=\\hat a\\pm\\hat b"
    ],
    "Pehle normalize karo. Noncollinear vectors par plus internal aur minus external direction deta hai."
   ],
   [
    "Dot product",
    [
     "\\vec a\\cdot\\vec b=ab\\cos\\theta=\\sum_i a_i b_i"
    ],
    "Nonzero vectors ka zero dot product perpendicularity dikhata hai."
   ],
   [
    "Scalar and vector projection",
    [
     "a_\\parallel=\\vec a\\cdot\\hat b",
     "\\vec a_\\parallel=\\frac{\\vec a\\cdot\\vec b}{b^2}\\vec b"
    ],
    "Scalar projection signed hai. Perpendicular part $\\vec a-\\vec a_\\parallel$ hai."
   ],
   [
    "Cross product",
    [
     "\\vec a\\times\\vec b=ab\\sin\\theta\\,\\hat n",
     "=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\a_x&a_y&a_z\\\\b_x&b_y&b_z\\end{vmatrix}"
    ],
    "Right-hand rule use karo. Order reverse karne par sign reverse hota hai."
   ],
   [
    "Unit normal and area",
    [
     "\\hat n=\\pm\\frac{\\vec a\\times\\vec b}{\\Vert \\vec a\\times\\vec b\\Vert }",
     "A_\\triangle=\\tfrac12\\Vert \\overrightarrow{AB}\\times\\overrightarrow{AC}\\Vert"
    ],
    "Nonparallel vectors chahiye. Parallelogram area double hai."
   ],
   [
    "Lagrange identity",
    [
     "\\Vert \\vec a\\times\\vec b\\Vert ^2=a^2b^2-(\\vec a\\cdot\\vec b)^2"
    ],
    "Cross magnitude ke liye determinant expand karna zaroori nahi."
   ],
   [
    "Scalar triple product",
    [
     "[a,b,c]=a\\cdot(b\\times c)",
     "V_{\\rm tetra}=\\lvert[a,b,c]\\rvert/6"
    ],
    "Common vertex se vectors lo. Cyclic order same sign deta hai, zero volume coplanarity."
   ],
   [
    "Vector triple product",
    [
     "a\\times(b\\times c)=b(a\\cdot c)-c(a\\cdot b)",
     "(a\\times b)\\times c=b(a\\cdot c)-a(b\\cdot c)"
    ],
    "Inner pair ke span mein answer aata hai. Cross product associative nahi hai."
   ],
   [
    "Four-vector identity",
    [
     "(a\\times b)\\cdot(c\\times d)=(a\\cdot c)(b\\cdot d)-(a\\cdot d)(b\\cdot c)"
    ],
    "Direct pairing se crossed pairing subtract karo."
   ],
   [
    "Addition and scaling",
    [
     "\\lambda\\vec a+\\mu\\vec b=(\\lambda a_x+\\mu b_x,\\lambda a_y+\\mu b_y,\\lambda a_z+\\mu b_z)"
    ],
    "Same orthonormal basis lo. Negative scale direction reverse karta hai. Zero vector ki unique direction nahi hoti."
   ]
  ]
 ],
 [
  "Mathematics",
  13,
  "Statistics",
  [
   [
    "Raw and grouped mean",
    [
     "\\bar x=\\frac{\\sum x_i}{n}",
     "\\bar x=\\frac{\\sum f_i x_i}{N},\\quad N=\\sum f_i"
    ],
    "Grouped continuous data mein $x_i$ class midpoint hai."
   ],
   [
    "Assumed mean and step deviation",
    [
     "u_i=(x_i-A)/h",
     "\\bar x=A+h\\frac{\\sum f_iu_i}{N}"
    ],
    "Common step $h$ se arithmetic chhoti rakho."
   ],
   [
    "Combined mean",
    [
     "\\bar x=\\frac{\\sum_j n_j\\bar x_j}{\\sum_j n_j}"
    ],
    "Group sizes unequal hon toh means ka simple average mat lo."
   ],
   [
    "Median of ordered data",
    [
     "M=x_{(n+1)/2}\\ (n\\ {\\rm odd})",
     "M=\\frac{x_{n/2}+x_{n/2+1}}2\\ (n\\ {\\rm even})"
    ],
    "Pehle sort karo. Discrete frequencies mein cumulative count se positions dhundo."
   ],
   [
    "Grouped median",
    [
     "M=L+h\\frac{N/2-C}{f}"
    ],
    "Median class ki lower boundary $L$, width $h$, frequency $f$ aur previous cumulative frequency $C$ lo."
   ],
   [
    "Mode",
    [
     "Z=L+h\\frac{f_1-f_0}{2f_1-f_0-f_2}"
    ],
    "Raw data mein most frequent value lo. Equal-width grouped data mein $f_1$ modal class aur $f_0,f_2$ neighbours hain."
   ],
   [
    "Empirical relation",
    [
     "Z\\approx3M-2\\bar x"
    ],
    "Ye moderately skewed unimodal distributions ke liye approximation hai."
   ],
   [
    "Mean deviation about A",
    [
     "\\operatorname{MD}(A)=\\frac{\\sum f_i\\lvert x_i-A\\rvert}{N}"
    ],
    "Mean ya median ko $A$ rakho. Absolute deviation sum median par minimum hai."
   ],
   [
    "Variance and standard deviation",
    [
     "\\sigma^2=\\frac{\\sum f_i(x_i-\\bar x)^2}{N}=\\frac{\\sum f_ix_i^2}{N}-\\bar x^2",
     "\\sigma=\\sqrt{\\sigma^2}"
    ],
    "Raw data mein $f_i=1$. Population variance ke liye denominator $N$ hai."
   ],
   [
    "Change of origin and scale",
    [
     "Y=aX+b,\\quad\\bar y=a\\bar x+b",
     "\\sigma_Y^2=a^2\\sigma_X^2,\\quad\\sigma_Y=\\lvert a\\rvert\\sigma_X"
    ],
    "Shift se spread same rehta hai. Step deviation mein bhi yahi rule use karo."
   ],
   [
    "Squared deviations",
    [
     "\\sum f_i(x_i-A)^2=N[\\sigma^2+(\\bar x-A)^2]"
    ],
    "Mean ke around squared deviation sum minimum hai."
   ],
   [
    "Pooled variance",
    [
     "\\sigma^2=\\frac{\\sum_j n_j[\\sigma_j^2+(\\bar x_j-\\bar x)^2]}{\\sum_j n_j}"
    ],
    "Within-group variance mein group means ka spread add karo."
   ],
   [
    "Correcting observations",
    [
     "\\sum x=n\\bar x,\\quad\\sum x^2=n(\\sigma^2+\\bar x^2)"
    ],
    "Wrong values aur unke squares subtract karo, phir correct entries add karo."
   ],
   [
    "Range and coefficient of variation",
    [
     "R=x_{\\max}-x_{\\min}",
     "CV=100\\sigma/\\bar x"
    ],
    "Positive means par smaller CV higher relative consistency dikhata hai."
   ]
  ]
 ],
 [
  "Mathematics",
  13,
  "Probability & random variables",
  [
   [
    "Sample space",
    [
     "P(A)=\\frac{n(A)}{n(S)},\\quad0\\le P(A)\\le1"
    ],
    "Counting ratio sirf finite equally likely outcomes ke liye hai."
   ],
   [
    "Complement and difference",
    [
     "P(A^c)=1-P(A)",
     "P(A\\setminus B)=P(A)-P(A\\cap B)"
    ],
    "At least one ke liye none ka complement lo."
   ],
   [
    "Addition rule",
    [
     "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
    ],
    "Exactly one ke liye intersection ko sum se twice subtract karo."
   ],
   [
    "Three events",
    [
     "P(A\\cup B\\cup C)=\\sum P(A)-\\sum P(A\\cap B)+P(A\\cap B\\cap C)"
    ],
    "Teen single terms aur teen distinct pairs count karo. At least two ke liye pair sum se twice triple subtract karo."
   ],
   [
    "Conditional probability",
    [
     "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}"
    ],
    "Given event $B$ naya sample space hai. $P(B)>0$ chahiye."
   ],
   [
    "Multiplication rule",
    [
     "P(A\\cap B\\cap C)=P(A)P(B\\mid A)P(C\\mid A\\cap B)"
    ],
    "Sequential selection mein har step par available outcomes update karo."
   ],
   [
    "Independent events",
    [
     "P(A\\cap B)=P(A)P(B)"
    ],
    "Positive probability wale mutually exclusive events independent nahi hote. Independence complements par bhi apply hoti hai."
   ],
   [
    "Pairwise and mutual independence",
    [
     "\\forall J,\\quad P\\left(\\bigcap_{j\\in J}A_j\\right)=\\prod_{j\\in J}P(A_j)"
    ],
    "Mutual independence ke liye har subset of size at least two check karo."
   ],
   [
    "Total probability",
    [
     "P(E)=\\sum_iP(H_i)P(E\\mid H_i)"
    ],
    "Hypotheses disjoint aur exhaustive partition hon. Zero-probability branches chhod do."
   ],
   [
    "Bayes theorem",
    [
     "P(H_j\\mid E)=\\frac{P(H_j)P(E\\mid H_j)}{\\sum_iP(H_i)P(E\\mid H_i)}"
    ],
    "Evidence milne ke baad favourable branch weight ko total evidence se divide karo."
   ],
   [
    "Independent trials",
    [
     "P(\\text{at least one})=1-\\prod_i(1-p_i)",
     "P(\\text{first success at }k)=(1-p)^{k-1}p"
    ],
    "First success formula mein har trial ka success chance fixed hai."
   ],
   [
    "Binomial distribution",
    [
     "P(X=r)=\\binom nr p^r(1-p)^{n-r}",
     "E(X)=np,\\quad V(X)=np(1-p)"
    ],
    "Fixed $n$ independent trials aur common $p$ par successes count karo."
   ],
   [
    "Without replacement",
    [
     "P(X=r)=\\frac{\\binom Kr\\binom{N-K}{n-r}}{\\binom Nn}"
    ],
    "$N$ mein $K$ favourable items hain. Uniform sample of size $n$ lo."
   ],
   [
    "Discrete probability distribution",
    [
     "p_i=P(X=x_i)\\ge0,\\quad\\sum p_i=1",
     "F(x)=\\sum_{x_i\\le x}p_i"
    ],
    "Same value dene wale outcomes ki probabilities add karo. Total mass se unknown constant nikalo."
   ],
   [
    "Expectation and variance",
    [
     "E[g(X)]=\\sum_i g(x_i)p_i",
     "V(X)=E[X^2]-E[X]^2"
    ],
    "Expected value probability-weighted average hai. Square ka mean aur mean ka square alag rakho."
   ],
   [
    "Linear combinations",
    [
     "E[aX+bY]=aE[X]+bE[Y]",
     "V(aX+bY)=a^2V(X)+b^2V(Y)"
    ],
    "Expectation hamesha linear hai jab means finite hon. Variance formula uncorrelated variables ke liye hai."
   ]
  ]
 ],
 [
  "Mathematics",
  14,
  "Trigonometric functions & identities",
  [
   [
    "Degrees and radians",
    [
     "\\pi\\ {\\rm rad}=180^\\circ",
     "s=r\\theta,\\quad A_{\\rm sector}=\\tfrac12r^2\\theta"
    ],
    "Arc length aur sector area ke liye radians lo."
   ],
   [
    "Unit circle",
    [
     "P=(\\cos x,\\sin x),\\quad\\tan x=\\sin x/\\cos x",
     "\\sec x=1/\\cos x,\\quad\\csc x=1/\\sin x,\\quad\\cot x=\\cos x/\\sin x"
    ],
    "Quadrant se signs lagao. Har quotient ka denominator nonzero rakho."
   ],
   [
    "Standard values",
    [
     "x=0,\\tfrac\\pi6,\\tfrac\\pi4,\\tfrac\\pi3,\\tfrac\\pi2",
     "\\sin x:\\quad0,\\tfrac12,\\tfrac1{\\sqrt2},\\tfrac{\\sqrt3}2,1"
    ],
    "Isi order ko reverse karne par cosine values milti hain."
   ],
   [
    "Pythagorean identities",
    [
     "\\sin^2x+\\cos^2x=1",
     "1+\\tan^2x=\\sec^2x,\\quad1+\\cot^2x=\\csc^2x"
    ],
    "First identity ko cosine ya sine square se divide karo."
   ],
   [
    "Ranges and poles",
    [
     "\\lvert\\sin x\\rvert,\\lvert\\cos x\\rvert\\le1",
     "\\lvert\\sec x\\rvert,\\lvert\\csc x\\rvert\\ge1"
    ],
    "Tangent aur cotangent ki range real line hai. Reciprocal ke denominator zeros par poles hain."
   ],
   [
    "Periods and parity",
    [
     "T_{\\sin,\\cos,\\sec,\\csc}=2\\pi,\\quad T_{\\tan,\\cot}=\\pi",
     "T_{f(ax+b)}=T_f/\\lvert a\\rvert"
    ],
    "Cosine aur secant even hain, baaki four odd. Squared sine aur cosine ka period $\\pi$ hai."
   ],
   [
    "Complementary angles",
    [
     "\\sin(\\tfrac\\pi2\\pm x)=\\cos x",
     "\\cos(\\tfrac\\pi2\\pm x)=\\mp\\sin x",
     "\\tan(\\tfrac\\pi2\\pm x)=\\mp\\cot x"
    ],
    "Odd multiple of $\\pi/2$ par function cofunction banta hai."
   ],
   [
    "Allied angles",
    [
     "\\sin(n\\pi+x)=(-1)^n\\sin x",
     "\\cos(n\\pi+x)=(-1)^n\\cos x",
     "\\tan(n\\pi+x)=\\tan x"
    ],
    "Integer $n$ lo. Minus angle ke liye parity use karo."
   ],
   [
    "Sine addition",
    [
     "\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B"
    ],
    "Mixed products mein sign same rehta hai."
   ],
   [
    "Cosine addition",
    [
     "\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B"
    ],
    "Like products ke beech sign reverse hota hai."
   ],
   [
    "Tangent and cotangent addition",
    [
     "\\tan(A\\pm B)=\\frac{\\tan A\\pm\\tan B}{1\\mp\\tan A\\tan B}",
     "\\cot(A\\pm B)=\\frac{\\cot A\\cot B\\mp1}{\\cot B\\pm\\cot A}"
    ],
    "Undefined individual ratios par sine-cosine form use karo."
   ],
   [
    "Double angle",
    [
     "\\sin2x=2\\sin x\\cos x",
     "\\cos2x=1-2\\sin^2x=2\\cos^2x-1",
     "\\tan2x=\\frac{2\\tan x}{1-\\tan^2x}"
    ],
    "$\\cos2x=\\cos^2x-\\sin^2x$ bhi yaad rakho."
   ],
   [
    "Triple angle",
    [
     "\\sin3x=3\\sin x-4\\sin^3x",
     "\\cos3x=4\\cos^3x-3\\cos x",
     "\\tan3x=\\frac{3t-t^3}{1-3t^2},\\quad t=\\tan x"
    ],
    "Cubic expressions mein $3x$ pattern dekho."
   ],
   [
    "Half angle",
    [
     "\\sin^2\\tfrac x2=\\frac{1-\\cos x}2,\\quad\\cos^2\\tfrac x2=\\frac{1+\\cos x}2",
     "\\tan\\tfrac x2=\\frac{\\sin x}{1+\\cos x}=\\frac{1-\\cos x}{\\sin x}"
    ],
    "Square root ka sign half-angle ke quadrant se lo."
   ],
   [
    "Rational substitution",
    [
     "t=\\tan(x/2)",
     "\\sin x=\\frac{2t}{1+t^2},\\quad\\cos x=\\frac{1-t^2}{1+t^2}",
     "\\tan x=\\frac{2t}{1-t^2},\\quad dx=\\frac{2\\,dt}{1+t^2}"
    ],
    "Odd multiples of $\\pi$ separately check karo."
   ],
   [
    "Product to sum",
    [
     "2\\sin A\\cos B=\\sin(A+B)+\\sin(A-B)",
     "2\\cos A\\cos B=\\cos(A-B)+\\cos(A+B)",
     "2\\sin A\\sin B=\\cos(A-B)-\\cos(A+B)"
    ],
    "Multiplication ko addition mein badal kar integrate ya telescope karo."
   ],
   [
    "Sine sum to product",
    [
     "u=(A+B)/2,\\quad v=(A-B)/2",
     "\\sin A+\\sin B=2\\sin u\\cos v",
     "\\sin A-\\sin B=2\\cos u\\sin v"
    ],
    "Average aur half-difference lo."
   ],
   [
    "Cosine sum to product",
    [
     "\\cos A+\\cos B=2\\cos\\tfrac{A+B}2\\cos\\tfrac{A-B}2",
     "\\cos A-\\cos B=-2\\sin\\tfrac{A+B}2\\sin\\tfrac{A-B}2"
    ],
    "Difference mein leading minus yaad rakho."
   ],
   [
    "Tangent sum and difference",
    [
     "\\tan A\\pm\\tan B=\\frac{\\sin(A\\pm B)}{\\cos A\\cos B}",
     "\\cot A-\\cot B=\\frac{\\sin(B-A)}{\\sin A\\sin B}"
    ],
    "Reciprocal sine-product sums ko cotangent difference mein todo."
   ],
   [
    "Difference of squares",
    [
     "\\sin^2A-\\sin^2B=\\sin(A+B)\\sin(A-B)",
     "\\cos^2A-\\sin^2B=\\cos(A+B)\\cos(A-B)"
    ],
    "Squares ko products mein factor karo."
   ],
   [
    "Amplitude and phase",
    [
     "a\\sin x+b\\cos x=R\\sin(x+\\phi)",
     "R=\\sqrt{a^2+b^2},\\quad(\\cos\\phi,\\sin\\phi)=(a,b)/R"
    ],
    "$R>0$ aur unrestricted real $x$ par range $[-R,R]$ hai."
   ],
   [
    "General trigonometric solutions",
    [
     "\\sin x=\\sin a\\implies x=n\\pi+(-1)^na",
     "\\cos x=\\cos a\\implies x=2n\\pi\\pm a",
     "\\tan x=\\tan a\\implies x=n\\pi+a"
    ],
    "$n\\in\\mathbb Z$ lo. Interval endpoints aur duplicate roots check karo."
   ],
   [
    "Angles in progression",
    [
     "\\sum_{k=0}^{n-1}\\sin(a+kd)=K\\sin(a+(n-1)d/2)",
     "K=\\frac{\\sin(nd/2)}{\\sin(d/2)}"
    ],
    "Cosine sum ke liye sine ko cosine se replace karo, $K$ same hai. $d=2m\\pi$ par direct sum lo."
   ],
   [
    "Doubling product",
    [
     "2^n\\sin x\\prod_{k=0}^{n-1}\\cos(2^kx)=\\sin(2^nx)"
    ],
    "Repeated double-angle identity use karo."
   ],
   [
    "Triangle angle identities",
    [
     "\\tan A+\\tan B+\\tan C=\\tan A\\tan B\\tan C",
     "\\cos^2A+\\cos^2B+\\cos^2C+2\\cos A\\cos B\\cos C=1"
    ],
    "$A+B+C=\\pi$ substitute karo. Tangents defined hone chahiye."
   ],
   [
    "Triangle half-angle products",
    [
     "\\sin A+\\sin B+\\sin C=4\\cos\\tfrac A2\\cos\\tfrac B2\\cos\\tfrac C2",
     "\\cos A+\\cos B+\\cos C=1+4\\sin\\tfrac A2\\sin\\tfrac B2\\sin\\tfrac C2"
    ],
    "Pehle do terms ko sum-to-product se combine karo."
   ],
   [
    "Sine and cosine rules",
    [
     "\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}=2R",
     "a^2=b^2+c^2-2bc\\cos A"
    ],
    "Opposite sides aur angles pair karo. $R$ circumradius hai."
   ],
   [
    "Triangle area",
    [
     "\\Delta=\\tfrac12bc\\sin A=rs=\\frac{abc}{4R}",
     "\\Delta^2=s(s-a)(s-b)(s-c)"
    ],
    "$s$ semiperimeter aur $r$ inradius hai. Last identity Heron formula hai."
   ],
   [
    "Triangle half angles",
    [
     "s=\\frac{a+b+c}{2}",
     "\\sin\\frac A2=\\sqrt{\\frac{(s-b)(s-c)}{bc}}",
     "\\cos\\frac A2=\\sqrt{\\frac{s(s-a)}{bc}}",
     "\\tan\\frac A2=\\frac{r}{s-a}"
    ],
    "Nondegenerate triangle mein half angles acute hain. Inradius r lo aur cyclic permutation se B aur C ke results banao."
   ]
  ]
 ],
 [
  "Mathematics",
  14,
  "Inverse trigonometric functions",
  [
   [
    "Principal sine and cosine",
    [
     "x\\in[-1,1]",
     "\\arcsin x\\in[-\\pi/2,\\pi/2],\\quad\\arccos x\\in[0,\\pi]"
    ],
    "Restricted ranges inverse ko unique banati hain."
   ],
   [
    "Principal tangent and cotangent",
    [
     "\\arctan x\\in(-\\pi/2,\\pi/2)",
     "\\operatorname{arccot}x\\in(0,\\pi)"
    ],
    "Dono ka domain $\\mathbb R$ hai. Cotangent ki principal branch yaad rakho."
   ],
   [
    "Inverse secant and cosecant",
    [
     "\\sec^{-1}x=\\arccos(1/x)",
     "\\csc^{-1}x=\\arcsin(1/x)"
    ],
    "$\\lvert x\\rvert\\ge1$. Secant inverse range mein $\\pi/2$ aur cosecant inverse range mein zero excluded hai."
   ],
   [
    "Complementary inverse pairs",
    [
     "\\arcsin x+\\arccos x=\\tfrac\\pi2",
     "\\arctan x+\\cot^{-1}x=\\tfrac\\pi2",
     "\\sec^{-1}x+\\csc^{-1}x=\\tfrac\\pi2"
    ],
    "Har pair ka common domain check karo."
   ],
   [
    "Negative arguments",
    [
     "\\arcsin(-x)=-\\arcsin x,\\quad\\arctan(-x)=-\\arctan x",
     "\\arccos(-x)=\\pi-\\arccos x"
    ],
    "Inverse cosecant odd hai. Inverse cotangent aur inverse secant cosine inverse jaisa behave karte hain."
   ],
   [
    "Principal value folding",
    [
     "\\arcsin(\\sin x)=(-1)^n(x-n\\pi)",
     "\\arctan(\\tan x)=x-n\\pi"
    ],
    "$\\lvert x-n\\pi\\rvert\\le\\pi/2$ ke liye integer $n$ chuno. Tangent mein equality excluded hai."
   ],
   [
    "Cosine folding",
    [
     "\\arccos(\\cos x)=\\lvert x-2n\\pi\\rvert"
    ],
    "Nearest multiple of $2\\pi$ se distance lo, result $[0,\\pi]$ mein ho."
   ],
   [
    "Mixed compositions",
    [
     "\\cos(\\arcsin x)=\\sin(\\arccos x)=\\sqrt{1-x^2}",
     "\\sin(\\arctan x)=\\frac{x}{\\sqrt{1+x^2}}",
     "\\cos(\\arctan x)=\\frac1{\\sqrt{1+x^2}}"
    ],
    "Principal quadrant se square root ka sign fix karo."
   ],
   [
    "Reciprocal arguments",
    [
     "\\arctan x+\\arctan(1/x)=\\operatorname{sgn}(x)\\tfrac\\pi2"
    ],
    "$x=0$ excluded hai. Negative $x$ par sum negative hai."
   ],
   [
    "Arctangent addition",
    [
     "S=\\arctan x+\\arctan y",
     "S=\\arctan\\frac{x+y}{1-xy}+k\\pi"
    ],
    "$xy<1$ par $k=0$, $xy>1$ par $k=\\operatorname{sgn}(x)$. $xy=1$ par $S=\\operatorname{sgn}(x)\\pi/2$."
   ],
   [
    "Inverse double angle",
    [
     "\\arcsin x=2\\arctan\\frac{x}{1+\\sqrt{1-x^2}}",
     "\\arccos x=2\\arctan\\sqrt{\\frac{1-x}{1+x}}"
    ],
    "Second relation mein $x=-1$ separately lo. Uska answer $\\pi$ hai."
   ],
   [
    "Inverse sine addition",
    [
     "S=\\arcsin x+\\arcsin y,\\quad x,y\\in[-1,1]",
     "z=x\\sqrt{1-y^2}+y\\sqrt{1-x^2}",
     "S=\\begin{cases}\\arcsin z&xy\\le0\\ \\text{or}\\ x^2+y^2\\le1\\\\\\operatorname{sgn}(x)\\pi-\\arcsin z&\\text{otherwise}\\end{cases}"
    ],
    "Pehle sum ka quadrant dekho. Principal value ke bahar same-sign angles ko branch correction chahiye."
   ]
  ]
 ]
];
