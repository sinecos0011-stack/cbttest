// JEE Main Physics, v2.8. Chapter, title, equations, conditions and recall cue.
const physicsNotes = [
 [
  "Elasticity and fluid mechanics",
  "Rotating liquid free surface",
  [
   "z(r)-z(0)=\\frac{\\omega^2r^2}{2g}",
   "p(r_2,z)-p(r_1,z)=\\frac12\\rho\\omega^2(r_2^2-r_1^2)"
  ],
  "Rigid-body steady rotation, vertical axis, constant density. Source: Fluid mechanics p1."
 ],
 [
  "Elasticity and fluid mechanics",
  "Hydrostatic force on rectangular wall",
  [
   "F=\\frac12\\rho gbh^2",
   "y_{\\rm CP}=\\frac{2h}{3}",
   "\\tau_{\\rm bottom}=\\frac{\\rho gbh^3}{6}"
  ],
  "Vertical rectangular wall width b, top at free surface; gauge pressure only. Centre of pressure below surface. Source: Fluid mechanics p1."
 ],
 [
  "Elasticity and fluid mechanics",
  "Area of a freely falling liquid jet",
  [
   "A(y)=\\frac{A_0v_0}{\\sqrt{v_0^2+2gy}}"
  ],
  "Steady incompressible jet, air drag negligible, distance y below nozzle. Source: Fluid mechanics p2."
 ],
 [
  "Thermal expansion and heat",
  "Radial conduction through hollow cylinder and sphere",
  [
   "R_{\\rm cyl}=\\frac{\\ln(r_2/r_1)}{2\\pi kL}",
   "R_{\\rm sph}=\\frac1{4\\pi k}\\left(\\frac1{r_1}-\\frac1{r_2}\\right)"
  ],
  "Steady radial conduction, uniform k, no end losses for cylinder. Source: Heat transfer p1."
 ],
 [
  "Thermal expansion and heat",
  "Freezing layer grows as square root of time",
  [
   "x^2-x_0^2=\\frac{2k\\Delta T}{\\rho L_f}t"
  ],
  "Quasi-steady one-dimensional freezing, constant cold-side temperature, negligible sensible heat and other resistances. Source: Heat transfer p2."
 ],
 [
  "Thermal expansion and heat",
  "Steady thermal junction temperature",
  [
   "T_J=\\frac{\\sum_i G_iT_i}{\\sum_i G_i},\\quad G_i=\\frac{k_iA_i}{L_i}"
  ],
  "Junction has no heat generation or losses; each branch uniform steady conduction. Source: Heat transfer p1."
 ],
 [
  "Centre of mass and rotation",
  "COM of a variable-density rod",
  [
   "\\lambda=kx^n,\\quad M=\\frac{kL^{n+1}}{n+1}",
   "x_{CM}=\\frac{n+1}{n+2}L"
  ],
  "From the x=0 end, n>-1; density ka weighted integral lo. Source: COM guide p6."
 ],
 [
  "Centre of mass and rotation",
  "COM of triangle and cones",
  [
   "y_{\\rm triangle}=\\frac h3,\\quad y_{\\rm solid\\ cone}=\\frac h4",
   "y_{\\rm thin\\ conical\\ shell}=\\frac h3"
  ],
  "Uniform triangle and cone, base se measure karo; shell means lateral surface only. Source: COM guide p4."
 ],
 [
  "Centre of mass and rotation",
  "COM of disc and square cutouts",
  [
   "x_{CM}=-\\frac{r^2d}{R^2-r^2}",
   "(x_{CM},y_{CM})=(-a/6,-a/6)"
  ],
  "Disc hole centred at +d; second formula square side 2a with a×a corner removed at positive x,y. Uniform plates. Source: COM guide p5,11."
 ],
 [
  "Centre of mass and rotation",
  "COM of three-square L plate",
  [
   "x_{CM}=y_{CM}=\\frac{5a}{6}"
  ],
  "Origin bottom left; squares at (0,0), (a,0), (0,a) as lower left corners. Source: COM guide p11."
 ],
 [
  "Centre of mass and rotation",
  "Boat and wedge horizontal displacement",
  [
   "M\\Delta x_M+m\\Delta x_m=0",
   "\\lvert\\Delta x_M\\rvert=\\frac{md}{M+m}"
  ],
  "System initially at rest, no external horizontal force; d relative horizontal displacement. Source: COM guide p7."
 ],
 [
  "Centre of mass and rotation",
  "Exchange seats on floating boat",
  [
   "\\Delta x_{\\rm boat}=-\\frac{(m_1-m_2)d}{M+m_1+m_2}"
  ],
  "Person 1 moves +d relative to boat, person 2 −d. Source: COM guide p7."
 ],
 [
  "Collisions and momentum",
  "Projectile explosion at apex",
  [
   "x_2=\\frac{(m_1+m_2)R-m_1R/2}{m_2}",
   "x_2=3R/2\\quad(m_1=m_2)"
  ],
  "One piece falls vertically, both vertical velocities zero at explosion and same landing level; COM follows original trajectory. Source: COM guide p9."
 ],
 [
  "Linear motion and vectors",
  "Acceleration then braking to rest",
  [
   "t_1=\\frac{\\beta T}{\\alpha+\\beta},\\quad t_2=\\frac{\\alpha T}{\\alpha+\\beta}",
   "v_{\\max}=\\frac{\\alpha\\beta T}{\\alpha+\\beta}",
   "s=\\frac{\\alpha\\beta T^2}{2(\\alpha+\\beta)}"
  ],
  "Starts and ends at rest; accelerate at alpha then brake at magnitude beta. Triangle area in v-t graph. Source: Kinematics p2."
 ],
 [
  "Linear motion and vectors",
  "Equal-distance average for many segments",
  [
   "v_{\\rm av,speed}=\\frac{N}{\\sum_{i=1}^{N}1/v_i}"
  ],
  "Equal distance each, positive speeds; for 3 segments this is harmonic mean. Source: Kinematics p1."
 ],
 [
  "Newton’s laws and friction",
  "Tension in uniform massive hanging rope",
  [
   "T(x)=\\frac{M}{L}gx",
   "T(x)=\\frac{M}{L}(g+a)x"
  ],
  "x measured from free lower end; second formula for upward acceleration a of whole vertical rope. Source: NLM p2."
 ],
 [
  "Newton’s laws and friction",
  "Sliding rigid rod constraint",
  [
   "x^2+y^2=L^2",
   "x\\dot x+y\\dot y=0"
  ],
  "Ends slide along perpendicular axes; differentiate length constraint, not velocities blindly. Source: NLM p2."
 ],
 [
  "Newton’s laws and friction",
  "Pendulum in horizontally accelerating frame",
  [
   "\\tan\\theta=\\frac ag",
   "T=m\\sqrt{g^2+a^2}"
  ],
  "Steady relative equilibrium; bob leans opposite frame acceleration. Source: NLM p2."
 ],
 [
  "Thermal expansion and heat",
  "Anisotropic rectangular plate expansion",
  [
   "\\beta_A=\\alpha_x+\\alpha_y",
   "\\gamma_V=\\alpha_x+\\alpha_y+\\alpha_z"
  ],
  "First order small thermal strains along principal directions. Source: Thermal properties p1."
 ],
 [
  "Thermal expansion and heat",
  "Pendulum clock thermal error",
  [
   "\\frac{\\Delta T_{\\rm period}}{T_{\\rm period}}\\simeq\\frac12\\alpha\\Delta\\Theta",
   "\\Delta t_{\\rm lost}\\simeq\\frac12\\alpha\\Delta\\Theta\\,t"
  ],
  "g fixed, small expansion; hotter pendulum clock runs slow. Source: Thermal properties p1."
 ],
 [
  "Wave optics",
  "Thin films on both YDSE slits",
  [
   "\\Delta y=\\frac Dd[(n_1-1)t_1-(n_2-1)t_2]"
  ],
  "Positive y towards slit 1; normal incidence, air outside. Source: Wave optics p1–2."
 ],
 [
  "Wave optics",
  "Thin film reflection interference",
  [
   "2nt\\cos r=(m+\\tfrac12)\\lambda_0\\quad(\\rm bright)",
   "2nt\\cos r=m\\lambda_0\\quad(\\rm dark)"
  ],
  "Exactly one phase reversal between the two reflected rays; swap conditions for zero or two reversals. Source: Wave optics p2."
 ],
 [
  "Ray optics and instruments",
  "Cauchy dispersion relation",
  [
   "n(\\lambda)=A+\\frac B{\\lambda^2}"
  ],
  "Approximation in transparent normal-dispersion region; B positive there. Source: Ray optics p2."
 ],
 [
  "Ray optics and instruments",
  "Minimum plane mirror height",
  [
   "h_{\\rm mirror}=\\frac H2"
  ],
  "Vertical plane mirror, upright person, full-body view; independent of distance. Source: Ray optics p1."
 ],
 [
  "Ray optics and instruments",
  "Plane mirror reflection vector",
  [
   "\\hat r=\\hat i-2(\\hat i\\cdot\\hat n)\\hat n"
  ],
  "Incident vector directed toward mirror, n unit normal. Source: Ray optics p1."
 ],
 [
  "Ray optics and instruments",
  "Two thin prisms: achromatic or direct vision",
  [
   "A_1(n_{V1}-n_{R1})+A_2(n_{V2}-n_{R2})=0",
   "A_1(n_{Y1}-1)+A_2(n_{Y2}-1)=0"
  ],
  "Signed apex angles, thin-prism limit. First condition zero dispersion; second zero mean deviation. Source: Ray optics p2."
 ],
 [
  "Units and measurements",
  "General differential error",
  [
   "\\Delta f\\lesssim\\sum_i|\\partial_i f|\\Delta x_i",
   "\\Delta(\\sin x)\\simeq|\\cos x|\\Delta x"
  ],
  "Small errors, angles in radians; differentiate first."
 ],
 [
  "Linear motion and vectors",
  "Rain and relative velocity",
  [
   "\\vec v_{rain/person}=\\vec v_r-\\vec v_p",
   "\\tan\\theta=|v_{rel,x}/v_{rel,y}|"
  ],
  "Umbrella aligns against incoming relative velocity."
 ],
 [
  "Projectiles and circular motion",
  "Projectile curvature",
  [
   "\\rho=v^3/(g|v_x|)",
   "\\rho_{top}=u^2\\cos^2\\theta/g"
  ],
  "Use perpendicular acceleration; nonvertical projectile."
 ],
 [
  "Newton’s laws and friction",
  "Pulley constraints and inclined push",
  [
   "\\sum_i c_i x_i=\\mathrm{constant}",
   "\\sum_i c_i a_i=0",
   "N=mg+F\\sin\\theta",
   "F_{\\min}=\\mu_s mg/(\\cos\\theta-\\mu_s\\sin\\theta)"
  ],
  "First two for fixed routing inextensible string; last two for downward push on horizontal floor, positive denominator."
 ],
 [
  "Newton’s laws and friction",
  "Accelerating smooth wedge",
  [
   "a_w=mg\\sin\\theta\\cos\\theta/(M+m\\sin^2\\theta)",
   "a_{rel}=g\\sin\\theta+a_w\\cos\\theta"
  ],
  "Magnitudes for free wedge on smooth floor, block sliding down; use horizontal momentum and effective gravity."
 ],
 [
  "Circular dynamics",
  "Rotating platform and rigid rod",
  [
   "r_{\\max}=\\mu_s g/\\omega^2",
   "v_{bottom,\\min}=2\\sqrt{gR}"
  ],
  "Horizontal uniform platform; rigid rod can push at top, threshold speed is limiting case."
 ],
 [
  "Work, energy and power",
  "Power and spring cutting",
  [
   "P=dW/dt=\\vec F\\cdot\\vec v",
   "k'=kL/L'",
   "F=-dU/dx",
   "U''(x_0)>0"
  ],
  "Uniform spring; stable equilibrium also requires U'=0."
 ],
 [
  "Collisions and momentum",
  "Ballistic pendulum and rotating impact",
  [
   "u=(M+m)\\sqrt{2gh}/m",
   "e=-v_{rel,n,f}/v_{rel,n,i}",
   "I_O\\omega_f=I_O\\omega_i+(\\vec r\\times\\vec J)_O"
  ],
  "Embedded projectile in initially stationary suspended block; restitution along normal; last formula fixed axis and impulse."
 ],
 [
  "Centre of mass and rotation",
  "Rolling with slipping",
  [
   "v_f=(v_0+kR\\omega_0)/(1+k)",
   "t=|v_0-R\\omega_0|/[\\mu_k g(1+1/k)]",
   "I_{CM}=kMR^2"
  ],
  "Horizontal rough stationary surface, signed forward rolling omega; no other horizontal forces or torques."
 ],
 [
  "Centre of mass and rotation",
  "Angular impulse and moving surface",
  [
   "\\Delta L_O=\\int\\tau_Odt",
   "v_{CM}-R\\omega=V_s",
   "K=\\tfrac12 I_P\\omega^2"
  ],
  "Fixed inertial origin; no slip on translating belt; last formula only for instantaneous zero velocity point P."
 ],
 [
  "Centre of mass and rotation",
  "Additional inertia cases",
  [
   "I_{\\rm disc,tangent,inplane}=\\tfrac54 MR^2",
   "I_{\\rm ring,tangent,inplane}=\\tfrac32 MR^2",
   "I_{\\rm cylinder,transverse}=\\tfrac{M}{12}(3R^2+L^2)"
  ],
  "Uniform bodies; transverse cylinder axis through CM."
 ],
 [
  "Gravitation",
  "Earth tunnel and effective gravity",
  [
   "\\omega=\\sqrt{g/R}",
   "T=2\\pi\\sqrt{R/g}",
   "g_{\\rm eff}\\simeq g-\\Omega^2R\\cos^2\\lambda",
   "v_{esc}=\\sqrt2v_{circ}"
  ],
  "Uniform nonrotating Earth for tunnel; first-order rotational correction at latitude lambda."
 ],
 [
  "Elasticity and fluid mechanics",
  "Wire stiffness and elastic constants",
  [
   "k=YA/L",
   "Y=2G(1+\\nu)=3K(1-2\\nu)",
   "1/k_s=\\sum1/k_i",
   "k_p=\\sum k_i"
  ],
  "Linear isotropic elasticity; series and parallel wire springs."
 ],
 [
  "Elasticity and fluid mechanics",
  "Efflux and apparent weight",
  [
   "v=\\sqrt{2gh}",
   "x=2\\sqrt{hy}",
   "W_{app}=mg-\\rho_f Vg",
   "v_t=2r^2(\\rho_s-\\rho_f)g/(9\\eta)"
  ],
  "Hole h below surface and y above landing plane; Stokes regime for terminal speed."
 ],
 [
  "Elasticity and fluid mechanics",
  "Floating stability",
  [
   "BM=I_{waterplane}/V_{disp}",
   "GM=BM-BG"
  ],
  "Supplementary: small tilt of floating body, stable if metacentre above CM."
 ],
 [
  "Thermal expansion and heat",
  "Apparent expansion and radiation balance",
  [
   "\\gamma_{app}=\\gamma_l-\\gamma_c",
   "\\alpha_{eff}=\\sum\\alpha_iL_i/\\sum L_i",
   "P_{abs}=\\epsilon\\sigma A(T^4-T_0^4)"
  ],
  "Small expansion, free serial rods; radiative equilibrium with ambient."
 ],
 [
  "Thermodynamics",
  "Process heat capacity",
  [
   "C=C_V+R P\\,dV/d(PV)",
   "C_n=C_V+R/(1-n)"
  ],
  "Ideal gas molar quantities; n is polytropic exponent, n=1 is isothermal and heat capacity undefined."
 ],
 [
  "Kinetic theory of gases",
  "Collision rate and mixture",
  [
   "\\lambda=1/(\\sqrt2\\pi d^2 N/V)",
   "z=\\bar v/\\lambda",
   "C_{V,mix}=\\sum x_i C_{V,i}",
   "\\gamma_{mix}=1+R/C_{V,mix}"
  ],
  "Dilute identical hard spheres for collision rate; ideal gas mixture."
 ],
 [
  "Simple harmonic motion",
  "Effective gravity pendulum",
  [
   "\\vec g_{eff}=\\vec g-\\vec a_0+q\\vec E/m",
   "T=2\\pi\\sqrt{l/|\\vec g_{eff}|}",
   "\\omega=\\sqrt{k_{eff}/m_{eff}}"
  ],
  "Uniform fields and small oscillations about new equilibrium; pulley constraints determine effective mass and stiffness."
 ],
 [
  "Simple harmonic motion",
  "Partial-cycle average energy",
  [
   "\\langle K\\rangle=E[1/2+(\\sin2\\phi_2-\\sin2\\phi_1)/(4(\\phi_2-\\phi_1))]"
  ],
  "For x=A sin(phi), uniform phase advance."
 ],
 [
  "Waves and sound",
  "Phase, acceleration and end correction",
  [
   "\\Delta\\phi=k\\Delta x-\\omega\\Delta t",
   "a_y=-\\omega^2 y",
   "L_{eff}=L+0.6r\\,N_{open}"
  ],
  "Sinusoidal travelling wave; approximate unflanged open pipe correction, displacement reflection flips at fixed end."
 ],
 [
  "Waves and sound",
  "Doppler with wind and reflection",
  [
   "f'=f(c-u_o)/(c-u_s)",
   "f_{echo}=f(c+u)/(c-u)",
   "f_{beat}=|f_1-f_2|"
  ],
  "Velocities projected along propagation relative to medium; echo from reflector approaching stationary source/receiver at speed u, still air."
 ],
 [
  "Electric charge, field and potential",
  "Conductor pressure and ring maximum",
  [
   "P=\\sigma^2/(2\\epsilon_0)",
   "x_{\\max}=R/\\sqrt2",
   "E_{\\max}=2k|Q|/(3\\sqrt3 R^2)"
  ],
  "Conductor in vacuum; uniformly charged ring on axis."
 ],
 [
  "Electric charge, field and potential",
  "Dipole force and electrostatic SHM",
  [
   "\\vec F=\\nabla(\\vec p\\cdot\\vec E)",
   "E_{ring}\\simeq kQx/R^3",
   "\\omega^2=-kQq/(mR^3)"
  ],
  "Fixed dipole orientation; ring axial SHM near centre for Qq negative."
 ],
 [
  "Capacitance and dielectrics",
  "Charge sharing loss and floating slabs",
  [
   "\\Delta U=\\tfrac12 C_1C_2(V_1-V_2)^2/(C_1+C_2)",
   "C=\\epsilon_0 A/(d-t)",
   "C=\\epsilon_0[(A-a)/d+a/(d-t)]"
  ],
  "Isolated parallel charge sharing; neutral conducting slab thickness t, last case overlap area a, ignore fringing."
 ],
 [
  "Current electricity",
  "Infinite ladder and galvanometer sensitivity",
  [
   "X=r+(R X)/(R+X)",
   "X=(r+\\sqrt{r^2+4rR})/2",
   "\\theta/I=NBA/\\kappa",
   "\\theta/V=NBA/(\\kappa G)"
  ],
  "Repeating series r then shunt R ladder; equal-potential nodes may be merged; galvanometer resistance G."
 ],
 [
  "Magnetic effects of current",
  "Rotating charged bodies",
  [
   "I=Q\\omega/(2\\pi)",
   "B_{ring}=\\mu_0Q\\omega/(4\\pi R)",
   "B_{disc}=\\mu_0Q\\omega/(2\\pi R)",
   "P_B=B^2/(2\\mu_0)"
  ],
  "Uniform surface charge disc and ring, field at centre; magnetic energy density equals pressure in suitable boundary geometry."
 ],
 [
  "Magnetic effects of current",
  "Parallel charge beams",
  [
   "F_B/l=\\mu_0 I_1I_2/(2\\pi d)",
   "F_E/l=\\lambda_1\\lambda_2/(2\\pi\\epsilon_0 d)"
  ],
  "Long parallel line beams, same-sign charge repels electrically, same-direction currents attract."
 ],
 [
  "Magnetism and matter",
  "Gyromagnetic ratio",
  [
   "\\vec\\mu=(q/2m)\\vec L",
   "U=-\\vec\\mu\\cdot\\vec B",
   "\\Delta U=\\mu B(\\cos\\theta_i-\\cos\\theta_f)"
  ],
  "Classical orbital charge, not intrinsic spin."
 ],
 [
  "Electromagnetic induction",
  "Rotating rod and moving loop",
  [
   "\\varepsilon=B\\omega l^2/2",
   "|\\varepsilon|=Blv",
   "Q=\\Delta\\Phi/R"
  ],
  "Rod rotates about end perpendicular to uniform B; rectangular loop crossing sharp boundary; last magnitude if resistance constant and negligible self-inductance."
 ],
 [
  "Electromagnetic induction",
  "Inductor energy redistribution",
  [
   "I_f=(L_1I_1+L_2I_2)/(L_1+L_2)",
   "\\Delta U=\\tfrac12 L_1L_2(I_1-I_2)^2/(L_1+L_2)"
  ],
  "Two ideal uncoupled inductors connected across a common resistor, with current references in opposite directions around the final circulating loop. The weighted signed flux sum is conserved while the mismatch dissipates in the resistor. Do not apply to arbitrary parallel connections with same-direction current references."
 ],
 [
  "Alternating current",
  "Half power and LC",
  [
   "\\omega_\\pm=(\\sqrt{R^2+4L/C}\\pm R)/(2L)",
   "\\omega_+-\\omega_-=R/L",
   "\\omega_{LC}=1/\\sqrt{LC}",
   "I_{avg}=T^{-1}\\int_0^T I(t)dt"
  ],
  "Series RLC; ideal LC supplementary. Lower and upper half-power angular frequencies are positive; conjugate matching applies to maximum AC load power."
 ],
 [
  "Electromagnetic waves",
  "Radiation pressure and momentum",
  [
   "P_{abs}=I/c",
   "P_{refl}=2I/c",
   "g_{em}=S/c^2"
  ],
  "Normal incidence, perfect absorption or reflection; vacuum."
 ],
 [
  "Ray optics and instruments",
  "Image velocity and longitudinal magnification",
  [
   "dv/du=+v^2/u^2",
   "|m_L|=m_T^2",
   "\\Delta\\theta_{ray}=2\\Delta\\theta_{mirror}"
  ],
  "Fixed thin lens, Cartesian coordinates: differentiating 1/v−1/u=1/f gives positive derivative. Spherical mirror derivative is negative. Last formula is for fixed incident ray and rotating plane mirror."
 ],
 [
  "Ray optics and instruments",
  "Lens cutting and immersion",
  [
   "P=(n_l/n_m-1)(1/R_1-1/R_2)",
   "P_{half}=P/2"
  ],
  "Second formula only for symmetric biconvex lens cut through central plane perpendicular to axis; axial cut retains focal length."
 ],
 [
  "Wave optics",
  "Missing orders and medium",
  [
   "\\beta=\\lambda_0 D/(nd)",
   "I_{\\max,\\min}=(\\sqrt{I_1}\\pm\\sqrt{I_2})^2",
   "m=jd/a"
  ],
  "Missing YDSE order m when it coincides with diffraction minimum j, slit width a and separation d."
 ],
 [
  "Dual nature",
  "Photon flux and relativistic wavelength",
  [
   "\\dot N=P/(hf)",
   "p_e=\\sqrt{2mK}",
   "\\lambda=hc/\\sqrt{K(K+2mc^2)}"
  ],
  "Last formula supplementary relativistic correction."
 ],
 [
  "Atoms and nuclei",
  "Atomic recoil and orbital current",
  [
   "E_{recoil}\\simeq p_\\gamma^2/(2M)",
   "I=ev/(2\\pi r)",
   "\\lambda_{if}^{-1}=RZ^2(1/n_f^2-1/n_i^2)"
  ],
  "Heavy atom initially at rest; orbital current magnitude."
 ],
 [
  "Atoms and nuclei",
  "Threshold and radioactive decay",
  [
   "K_{th}\\simeq -Q(1+m_a/m_A)",
   "N=N_0e^{-\\lambda t}",
   "t_{1/2}=\\ln2/\\lambda",
   "A=\\lambda N"
  ],
  "Supplementary: endothermic reaction with stationary target, nonrelativistic approximation; decay outside reduced syllabus."
 ],
 [
  "Semiconductors and logic",
  "Diode resistance and rectifier efficiency",
  [
   "r_d=dV/dI",
   "P_D=VI",
   "\\eta_{HW}=4/\\pi^2",
   "\\eta_{FW}=8/\\pi^2",
   "r_{HW}=\\sqrt{\\pi^2/4-1}",
   "r_{FW}=\\sqrt{\\pi^2/8-1}"
  ],
  "Ideal unfiltered resistive rectifier, ripple factor and maximum efficiency; supplementary."
 ],
 [
  "Experimental skills",
  "Graph slope and uncertainty",
  [
   "m=(y_2-y_1)/(x_2-x_1)",
   "\\Delta m/m\\lesssim\\Delta(\\Delta y)/|\\Delta y|+\\Delta(\\Delta x)/|\\Delta x|"
  ],
  "Use widely separated points on best fit; independent bounded errors, magnitude of slope."
 ],
 [
  "Centre of mass and rotation",
  "Angular momentum of a rolling body",
  [
   "L_{CM}=I_{CM}\\omega",
   "\\vec L_O=\\vec r_{CM/O}\\times M\\vec v_{CM}+I_{CM}\\vec\\omega",
   "L_P=I_{CM}\\omega+MRv=(I_{CM}+MR^2)\\omega\\quad(v=R\\omega)"
  ],
  "Planar rolling mein CM ke about spin angular momentum lo. Ground contact P ke about orbital aur spin contributions same direction mein hain. Last equality pure rolling ke liye hai. Instantaneous contact ko permanent fixed pivot mat samjho."
 ],
 [
  "Centre of mass and rotation",
  "Rolling angular momentum: standard bodies",
  [
   "I_{CM}=kMR^2,\\quad L_P=(1+k)MRv",
   "L_{P,\\rm ring}=2MRv",
   "L_{P,\\rm disc}=\\frac32MRv",
   "L_{P,\\rm solid\\ sphere}=\\frac75MRv",
   "L_{P,\\rm hollow\\ sphere}=\\frac53MRv"
  ],
  "Pure rolling on stationary plane; magnitudes about instantaneous contact, with standard symmetry axes. CM ke about corresponding values kMRv hain."
 ],
 [
  "Units and measurements",
  "Dimensions of graph features",
  [
   "[\\text{slope}]=[Y][X]^{-1}",
   "[\\text{area}]=[X][Y]",
   "[c]=[Y][X]^{-2}\\quad (Y=cX^2+bX+a)"
  ],
  "Graph mein ordinate $Y$ aur abscissa $X$ lo. Polynomial ka har coefficient us term ke power par depend karta hai. Axis par $t^2$ ho toh $X$ ka dimension $T^2$ hai."
 ],
 [
  "Units and measurements",
  "Error through angle functions",
  [
   "y=\\sin\\theta:\\quad\\Delta y\\simeq\\lvert\\cos\\theta\\rvert\\Delta\\theta",
   "y=\\tan\\theta:\\quad\\Delta y\\simeq\\sec^2\\theta\\,\\Delta\\theta"
  ],
  "Small angular uncertainty radians mein convert karo. Derivative zero ho toh linear term vanish hota hai. Endpoints aur beech ke extrema dekho. Agar interval $\\tan\\theta$ ka pole touch ya cross kare toh finite error bound nahi milega."
 ],
 [
  "Units and measurements",
  "Electrical dimensions from current",
  [
   "[V]=ML^2T^{-3}I^{-1}",
   "[R]=ML^2T^{-3}I^{-2}",
   "[B]=MT^{-2}I^{-1}",
   "[\\varepsilon_0]=M^{-1}L^{-3}T^4I^2"
  ],
  "Pehle $[q]=IT$ likho. Phir potential ke liye work per charge, magnetic field ke liye $F=qvB$ at right angles aur permittivity ke liye Coulomb law use karo."
 ],
 [
  "Linear motion and vectors",
  "Braking with a reaction delay",
  [
   "t_{\\rm halt}=t_r+u/b",
   "D=u t_r+u^2/(2b)"
  ],
  "Pehle driver ka response time $t_r$ constant speed par hai. Phir deceleration magnitude $b$ fixed hai. Speed double karne par sirf braking term four times hota hai."
 ],
 [
  "Linear motion and vectors",
  "Line of sight and closing speed",
  [
   "r=\\lvert\\vec r\\rvert,\\quad \\dot r=\\hat r\\cdot\\vec v_{\\rm rel}",
   "\\lvert\\dot\\theta\\rvert=\\frac{\\lvert\\vec r\\times\\vec v_{\\rm rel}\\rvert}{r^2}"
  ],
  "Planar relative motion mein separation vector aur velocity same order mein subtract karo. Negative radial component approach hai. Transverse component direction badalta hai."
 ],
 [
  "Linear motion and vectors",
  "Displacement from an acceleration graph",
  [
   "v(T)=u+\\int_0^T a(t)\\,dt",
   "s(T)=uT+\\int_0^T(T-t)a(t)\\,dt"
  ],
  "Har chhota velocity change $a(t)\\,dt$ remaining time $T-t$ ke liye displacement mein contribute karta hai. Signed area se velocity change milta hai."
 ],
 [
  "Linear motion and vectors",
  "Minimum speed in a time interval",
  [
   "t_*=-\\frac{\\mathbf u\\cdot\\mathbf a}{a^2}",
   "t_{\\min}=\\min(t_2,\\max(t_1,t_*))"
  ],
  "Constant nonzero acceleration aur $\\mathbf v=\\mathbf u+\\mathbf at$ ho. Speed squared ka minimum dekho. Interval ke andar optimum par $\\mathbf v\\cdot\\mathbf a=0$ hai. Zero acceleration par speed constant hai."
 ],
 [
  "Projectiles and circular motion",
  "Projectile shape from its dimensions",
  [
   "y=4H\\frac{x}{R}\\left(1-\\frac{x}{R}\\right)",
   "x_{1,2}=\\frac R2\\left(1\\mp\\sqrt{1-y/H}\\right)"
  ],
  "Launch aur landing level same ho aur drag absent ho. Trajectory ke roots $0,R$ hain. Apex height $H$ se scale set karo. $0\\le y\\le H$ ke liye crossings lo."
 ],
 [
  "Projectiles and circular motion",
  "Velocity change around a circle",
  [
   "\\lvert\\Delta\\vec v\\rvert=2v\\left\\lvert\\sin(\\Delta\\theta/2)\\right\\rvert",
   "\\lvert\\vec a_{\\rm av}\\rvert=\\frac{2v\\lvert\\sin(\\Delta\\theta/2)\\rvert}{\\Delta t}"
  ],
  "Uniform circular motion mein tangent vectors ka angle bhi swept angle hai. Velocity triangle ki chord lo. Full revolution par average acceleration zero hai."
 ],
 [
  "Projectiles and circular motion",
  "Safety parabola and launch angles",
  [
   "y_{\\max}(x)=\\frac{u^2}{2g}-\\frac{gx^2}{2u^2}",
   "\\tan\\theta=\\frac{u^2\\pm\\sqrt{u^4-g(gx^2+2yu^2)}}{gx}"
  ],
  "Fixed speed, uniform gravity, no drag aur $x>0$ ke liye target envelope se neeche, us par ya upar ho toh respectively 2, 1 ya 0 forward launch angles hain. Negative angles allowed hain. Ground aur angle restrictions alag se check karo."
 ],
 [
  "Newton’s laws and friction",
  "Block held against an accelerating wall",
  [
   "N=ma",
   "f_{\\rm req}=mg,\\quad a_{\\min}=g/\\mu_s"
  ],
  "Vertical wall block ko horizontal direction mein push karke saath accelerate karti hai. Vertical rest ke liye friction weight balance karta hai. Normal force horizontal hai."
 ],
 [
  "Newton’s laws and friction",
  "Two contacting blocks",
  [
   "a=\\frac F{m_1+m_2}",
   "N_{\\rm trial\\,1}=m_2a,\\quad N_{\\rm trial\\,2}=m_1a"
  ],
  "Smooth floor par first block se push karo toh contact ko second block accelerate karna hai. Opposite side se push karne par driven mass swap hota hai. Yeh do separate trials hain."
 ],
 [
  "Newton’s laws and friction",
  "Action and reaction on a moving wedge",
  [
   "\\mathbf F_{A\\to B}=-\\mathbf F_{B\\to A}",
   "N\\cos\\theta=mg,\\quad N\\sin\\theta=ma",
   "a=g\\tan\\theta"
  ],
  "Smooth wedge ka incline horizontal se $\\theta$ par hai. Block ko relative rest mein rakhne ke liye wedge ko lower end ki taraf accelerate karo. Normal ka reaction wedge par lagta hai, block par nahi."
 ],
 [
  "Circular dynamics",
  "Tension changes in a vertical loop",
  [
   "T_{\\rm low}-T_{\\rm high}=6mg",
   "T(\\theta)=T_{\\rm low}-3mg(1-\\cos\\theta)"
  ],
  "Frictionless vertical circle mein taut string aur gravity only lo. Angle bottom se hai. Speed change aur weight projection dono tension badalte hain."
 ],
 [
  "Circular dynamics",
  "Maximum speed on a circular hump",
  [
   "N=m\\left(g\\cos\\theta-\\frac{v^2}R\\right)",
   "v_{\\rm contact}^2\\le gR\\cos\\theta"
  ],
  "Convex circular road ke top se angle $\\theta$ lo. Normal outward hai. Given point par contact ki upper speed local hai, poori trajectory ki constant speed zaroori nahi."
 ],
 [
  "Circular dynamics",
  "Banking and the direction of friction",
  [
   "k=\\frac{v^2}{rg},\\quad \\mu_{\\min}=\\frac{\\lvert k-\\tan\\beta\\rvert}{1+k\\tan\\beta}",
   "\\tan\\alpha=k"
  ],
  "Bank angle $\\beta$ horizontal se lo. $k>\\tan\\beta$ par friction slope ke neeche, warna kam speed par upar. Equality par friction zero. Steady turn mein rider ka lean $\\alpha$ vertical se inward measure hota hai."
 ],
 [
  "Circular dynamics",
  "Combined cornering and braking",
  [
   "a_t^2+\\left(\\frac{v^2}{r}\\right)^2\\le(\\mu_s g)^2",
   "v_{\\max}(a_t)=\\sqrt{r\\sqrt{(\\mu_sg)^2-a_t^2}}"
  ],
  "Level road par static friction hi total horizontal force de raha hai. Tangential aur inward components perpendicular hain. Braking akeli bhi $\\mu_sg$ cross nahi kar sakti."
 ],
 [
  "Work, energy and power",
  "Constant net power over distance",
  [
   "v^3-u^3=\\frac{3P}{m}\\Delta x",
   "F=\\frac P v,\\quad a=\\frac P{mv}"
  ],
  "Positive speed par constant net power along straight motion lo. $P=mv^2dv/dx$ integrate karo. Rest par ideal force singular hota hai."
 ],
 [
  "Work, energy and power",
  "Work needed to lift a hanging chain",
  [
   "\\lambda=M/L",
   "W_{\\rm ext}=\\frac{\\lambda g}{2}(x_i^2-x_f^2)"
  ],
  "Smooth tabletop edge se chain ki hanging length $x_i$ se $x_f$ tak slowly reduce karo. Table level par potential zero lo. Initial aur final kinetic energies negligible hain."
 ],
 [
  "Work, energy and power",
  "Turn back, go slack or complete the loop",
  [
   "\\eta=\\frac{u^2}{gR},\\quad \\cos\\theta_{\\rm turn}=1-\\frac{\\eta}{2}",
   "\\cos\\theta_{\\rm slack}=\\frac{2-\\eta}{3}",
   "u_{\\rm full}\\ge\\sqrt{5gR}"
  ],
  "Light string se bottom par launch karo aur angle downward vertical se lo. $0<\\eta<2$ par turn, $\\eta=2$ par horizontal mein speed aur tension dono zero. $2<\\eta<5$ par slack, $\\eta\\ge5$ par full loop possible. Rigid rod ke liye ye thresholds alag hain."
 ],
 [
  "Collisions and momentum",
  "Maximum compression during impact",
  [
   "\\frac12\\mu(u_1-u_2)^2=\\frac12 k x_{\\max}^2",
   "x_{\\max}=\\lvert u_1-u_2\\rvert\\sqrt{\\mu/k}"
  ],
  "Smooth line par approaching blocks ke beech initially relaxed ideal spring lo. Maximum compression par relative speed zero hai. Reduced mass $\\mu=m_1m_2/(m_1+m_2)$ lo."
 ],
 [
  "Collisions and momentum",
  "Fixed wall rebound at an angle",
  [
   "\\tan\\theta_f=\\frac{\\tan\\theta_i}{e}",
   "\\frac{K_f}{K_i}=\\sin^2\\theta_i+e^2\\cos^2\\theta_i"
  ],
  "Angles normal se measure karo. Smooth stationary wall par parallel component same aur normal speed $e$ times hai. Angle formula ke liye $e>0$ lo."
 ],
 [
  "Collisions and momentum",
  "Rebound in the centre-of-mass frame",
  [
   "v_1-V=-e(u_1-V)",
   "v_2-V=-e(u_2-V)",
   "K_{\\rm rel,f}=e^2K_{\\rm rel,i}"
  ],
  "Isolated 1D impact mein lab velocities se common CM velocity $V$ hatao, dono ko $-e$ se multiply karo aur $V$ wapas jodo. Relative kinetic energy ka ratio lab ki total energy par mat lagao."
 ],
 [
  "Centre of mass and rotation",
  "Two rotating discs lock together",
  [
   "\\omega_f=\\frac{I_1\\omega_1+I_2\\omega_2}{I_1+I_2}",
   "K_i-K_f=\\frac{I_1I_2}{2(I_1+I_2)}(\\omega_1-\\omega_2)^2"
  ],
  "Coaxial discs ke liye external axial torque zero lo. Opposite spins ko signed angular velocities do. Internal friction relative rotation ki energy dissipate karta hai."
 ],
 [
  "Centre of mass and rotation",
  "Tilting versus slipping",
  [
   "F_{\\rm tip}=\\frac{Mgb}{2h}",
   "F_{\\rm slide}=\\mu_s Mg",
   "\\text{tip first if }\\mu_s>\\frac b{2h}"
  ],
  "Uniform block ko base width $b$ ke along height $h$ par slowly horizontal push karo. Tipping threshold par normal ka resultant forward edge par pahunchta hai. Floor horizontal hai."
 ],
 [
  "Centre of mass and rotation",
  "Cutout inertia about a common axis",
  [
   "m=M\\frac{a^2}{R^2}",
   "I_O=\\frac12 MR^2-m\\left(\\frac{a^2}{2}+d^2\\right)"
  ],
  "Uniform disc ke original centre se perpendicular axis lo. Original mass $M$, radius $R$ aur circular hole ka radius $a$, offset $d$ hai. Hole poora andar ho. Removed mass ka parallel-axis term bhi subtract karo."
 ],
 [
  "Gravitation",
  "Highest point of a radial launch",
  [
   "\\frac1{r_{\\max}}=\\frac1R-\\frac{u^2}{2GM}",
   "h_{\\max}=\\frac{Ru^2}{v_e^2-u^2}"
  ],
  "Spherical nonrotating planet ki surface se radially launch karo. $u<v_e$ aur air drag absent ho. Turning point par speed zero hai. Large heights par constant $g$ approximation hatao."
 ],
 [
  "Gravitation",
  "Two stars in a circular binary",
  [
   "r_1=\\frac{m_2d}{m_1+m_2},\\quad r_2=\\frac{m_1d}{m_1+m_2}",
   "\\omega^2=\\frac{G(m_1+m_2)}{d^3}",
   "E=-\\frac{Gm_1m_2}{2d}"
  ],
  "Separation $d$ hai, dono stars common CM ke around same angular speed se ghoomte hain. Total energy CM frame mein hai. Force ke denominator mein separation use karo."
 ],
 [
  "Gravitation",
  "Geostationary orbit above the surface",
  [
   "r_{\\rm geo}=\\left(\\frac{GMT_{\\rm sid}^2}{4\\pi^2}\\right)^{1/3}",
   "h_{\\rm geo}=r_{\\rm geo}-R_E"
  ],
  "Earth par fixed point ke upar rehne ke liye orbit circular, equatorial aur prograde chahiye. Period ek sidereal day, lagbhag 23 h 56 min hai. Sirf period match hone se geosynchronous orbit milta hai."
 ],
 [
  "Elasticity and fluid mechanics",
  "Extension under a wire’s own weight",
  [
   "T(x)=\\lambda gx",
   "\\Delta L=\\frac{MgL}{2AY}=\\frac{\\rho gL^2}{2Y}"
  ],
  "Uniform vertical wire ka lower end free hai. Neeche se distance $x$ par tension uske neeche ka weight hai. Average tension $Mg/2$ lo. Small elastic strain assume karo."
 ],
 [
  "Elasticity and fluid mechanics",
  "Draining a tank",
  [
   "A\\frac{dh}{dt}=-a\\sqrt{2gh}",
   "t=\\frac Aa\\sqrt{\\frac2g}(\\sqrt{h_i}-\\sqrt{h_f})"
  ],
  "Constant cross-section $A$ wale open tank mein bottom hole $a\\ll A$ hai. Ideal quasi-steady efflux assume karo. Equal drops in height ko equal time nahi lagta."
 ],
 [
  "Elasticity and fluid mechanics",
  "Volume strain of a stretched wire",
  [
   "\\frac{\\Delta A}{A}\\simeq-2\\nu\\epsilon",
   "\\frac{\\Delta V}{V}\\simeq(1-2\\nu)\\epsilon"
  ],
  "Small uniaxial strain $\\epsilon$ aur free side faces lo. Do transverse strains dono $-\\nu\\epsilon$ hain. Volume change mein tino principal strains add karo."
 ],
 [
  "Elasticity and fluid mechanics",
  "Surface energy of an expanding soap bubble",
  [
   "\\Delta U_s=8\\pi\\gamma(R_f^2-R_i^2)",
   "W_{\\rm excess}=\\int_{R_i}^{R_f}\\frac{4\\gamma}{r}\\,4\\pi r^2\\,dr=\\Delta U_s"
  ],
  "Constant surface tension aur thin soap film ke do interfaces lo. Slowly expand karte waqt extra pressure ka work nikaalo. Atmospheric pressure ke against work alag hai. Liquid ke andar gas bubble ka ek interface hota hai, toh surface term half hoga."
 ],
 [
  "Elasticity and fluid mechanics",
  "Stress versus strain landmarks",
  [
   "Y=\\frac{d\\sigma}{d\\epsilon}\\ \\text{(linear region)}",
   "u_{\\rm stored}=\\int_0^\\epsilon\\sigma(\\epsilon^\\prime)\\,d\\epsilon^\\prime",
   "u_{\\rm linear}=\\frac12\\sigma\\epsilon"
  ],
  "Reversible loading mein area energy per volume deta hai. Proportional limit ke baad bhi elastic recovery ho sakti hai. Elastic limit cross karne par permanent strain bach sakta hai. Yield region mein chhote stress change par strain rapidly badhta hai."
 ],
 [
  "Thermal expansion and heat",
  "A thermal gap between rods",
  [
   "\\Delta T_{\\rm close}=\\frac{d}{\\alpha_1L_1+\\alpha_2L_2}",
   "d_{\\rm open}=d-(\\alpha_1L_1+\\alpha_2L_2)\\Delta T"
  ],
  "Outer ends fixed hain aur free ends gap $d$ ki taraf expand karte hain. Common temperature rise aur positive coefficients lo. Contact ke baad stress ko include karo."
 ],
 [
  "Thermal expansion and heat",
  "Error of a heated measuring scale",
  [
   "L_{\\rm true}=L_{\\rm read}(1+\\alpha_s\\Delta T)",
   "L_{\\rm read}\\simeq L_0[1+(\\alpha_o-\\alpha_s)\\Delta T]"
  ],
  "Scale aur object reference temperature se equally heat hue. Scale ke divisions bhi expand karte hain. Second formula first-order hai, $\\alpha_o$ object aur $\\alpha_s$ scale ka coefficient hai."
 ],
 [
  "Thermal expansion and heat",
  "Thermal network of slabs",
  [
   "R_i=\\frac{L_i}{k_iA_i},\\quad \\dot Q=\\frac{\\Delta T}{R_{\\rm eq}}",
   "R_{\\rm series}=\\sum_i R_i,\\quad R_{\\rm parallel}^{-1}=\\sum_i R_i^{-1}"
  ],
  "Steady conduction mein side losses aur contact resistance negligible lo. Series mein same heat current aur parallel mein same temperature difference hota hai. Har slab ka drop $\\dot Q_i R_i$ hai."
 ],
 [
  "Thermal expansion and heat",
  "Heater time across a phase change",
  [
   "t_{\\rm ramp}=\\frac{mc\\Delta T}{P_{\\rm net}},\\qquad t_{\\rm plateau}=\\frac{mL}{P_{\\rm net}}",
   "P_{\\rm net}=P_{\\rm in}-P_{\\rm loss}"
  ],
  "Constant net power aur fixed pressure par heating curve ko ramp aur plateau mein split karo. Phase change complete hone ke baad next phase ka $c$ use karo. Container ki heat capacity di ho toh ramp mein include karo."
 ],
 [
  "Thermodynamics",
  "Ideal gas along a straight PV segment",
  [
   "W=\\frac{p_i+p_f}{2}(V_f-V_i)",
   "Q=\\frac{p_fV_f-p_iV_i}{\\gamma-1}+W"
  ],
  "Fixed amount ideal gas, constant heat capacities aur quasistatic straight path lo. Work signed trapezium area hai. First term internal energy change hai."
 ],
 [
  "Thermodynamics",
  "Two reversible engines in cascade",
  [
   "\\eta_{\\rm total}=1-(1-\\eta_1)(1-\\eta_2)",
   "\\eta_1=\\eta_2\\Rightarrow T_m=\\sqrt{T_HT_C}"
  ],
  "Pehle Carnot engine ka saara rejected heat doosre ko input milta hai. Equal efficiencies ke liye temperature ratios same hain. Kelvin lo. Equal work ki condition alag hai."
 ],
 [
  "Thermodynamics",
  "Boundary work against an external load",
  [
   "W_{\\rm by}=\\int_{V_i}^{V_f}p_{\\rm ext}\\,dV",
   "W_{\\rm by}=p_{\\rm ext}(V_f-V_i)\\quad(p_{\\rm ext}\\ \\text{constant})"
  ],
  "Gas expansion mein work by gas positive lo. Irreversible step mein equilibrium gas pressure ka curve assume mat karo. Vacuum mein free expansion ka boundary work zero hai."
 ],
 [
  "Kinetic theory of gases",
  "Speed of one velocity component",
  [
   "v_{x,\\rm rms}=\\sqrt{\\frac{k_BT}{m}}",
   "v_{xy,\\rm rms}=\\sqrt{\\frac{2k_BT}{m}}",
   "v_{\\rm rms}=\\sqrt3\\,v_{x,\\rm rms}"
  ],
  "Equilibrium isotropic gas mein each independent axis average kinetic energy $k_BT/2$ leta hai. Plane mein projected speed ka RMS do components ke squares se banta hai."
 ],
 [
  "Kinetic theory of gases",
  "Energy density and molecular impact",
  [
   "\\frac{U}{V}=\\frac f2p",
   "\\frac{K_{\\rm tr}}V=\\frac32p",
   "\\lvert\\Delta p_x\\rvert=2m\\lvert v_x\\rvert"
  ],
  "Ideal gas ke active quadratic modes $f$ mein rotation bhi ho sakti hai. Wall pressure ke liye normal translational motion dekho. Last formula smooth fixed wall se elastic impact ka hai."
 ],
 [
  "Kinetic theory of gases",
  "Pressure from molecular round trips",
  [
   "\\Delta p_{\\rm wall}=2m\\lvert v_x\\rvert,\\quad \\Delta t=\\frac{2L}{\\lvert v_x\\rvert}",
   "F_{\\rm avg}=\\frac{mv_x^2}{L},\\quad p=\\frac{Nm\\langle v_x^2\\rangle}{L^3}",
   "\\langle v_x^2\\rangle=\\frac13\\langle v^2\\rangle"
  ],
  "Cube side $L$ mein elastic wall collisions aur free flights ka model lo. Same wall tak round trip chahiye. Last step isotropic distribution se aata hai. $N$ molecule count hai."
 ],
 [
  "Simple harmonic motion",
  "Advance an oscillator by a quarter-cycle",
  [
   "x(t+T/4)=v(t)/\\omega",
   "v(t+T/4)=-\\omega x(t)",
   "x(t+T/2)=-x(t)"
  ],
  "Equilibrium se signed displacement lo. Harmonic oscillator ka state $(x,v/\\omega)$ phase plane mein uniformly rotate karta hai. Starting phase jaanne ki zaroorat nahi."
 ],
 [
  "Simple harmonic motion",
  "Kinetic energy oscillates twice as fast",
  [
   "x=A\\cos\\theta,\\quad\\theta=\\omega t+\\phi",
   "K=\\tfrac E2(1-\\cos2\\theta),\\quad U=\\tfrac E2(1+\\cos2\\theta)",
   "T_K=T_U=T/2"
  ],
  "Ideal SHM mein energy zero equilibrium par potential ke liye choose karo. Equal energy positions $x=\\pm A/\\sqrt2$ hain, ek cycle mein four crossings."
 ],
 [
  "Simple harmonic motion",
  "A floating cylinder oscillates",
  [
   "\\Delta F=-\\rho g A x",
   "\\omega^2=\\frac{\\rho g A}{m}=\\frac{g}{h_0}"
  ],
  "Straight-sided vertical cylinder ka equilibrium draft $h_0$ hai. Partially submerged rehne par extra displaced volume $Ax$ hai. Small vertical motion, negligible drag aur added mass assume karo."
 ],
 [
  "Simple harmonic motion",
  "Impulse at an arbitrary SHM position",
  [
   "v_+=v_-+\\frac{J}{m}",
   "A_+^2=x^2+\\frac{v_+^2}{\\omega^2}",
   "\\Delta E=Jv_-+\\frac{J^2}{2m}"
  ],
  "Bahut short impulse mein displacement unchanged lo. Mass, equilibrium aur spring constant same rahen. Signed impulse opposite direction mein lage toh total energy kam bhi ho sakti hai."
 ],
 [
  "Waves and sound",
  "Wave at a junction of strings",
  [
   "Z=\\sqrt{F_T\\mu}",
   "\\frac{A_r}{A_i}=\\frac{Z_1-Z_2}{Z_1+Z_2},\\quad \\frac{A_t}{A_i}=\\frac{2Z_1}{Z_1+Z_2}",
   "\\frac{P_t}{P_i}=\\frac{4Z_1Z_2}{(Z_1+Z_2)^2}"
  ],
  "Same tension aur light junction par wave string 1 se 2 mein jaati hai. Signed transverse amplitude negative ho toh reflected pulse inverted hai. Lossless small oscillations assume karo."
 ],
 [
  "Waves and sound",
  "Energy on a sinusoidal string",
  [
   "\\langle u_K\\rangle=\\langle u_U\\rangle=\\tfrac14\\mu\\omega^2 A^2",
   "\\langle u\\rangle=\\tfrac12\\mu\\omega^2 A^2",
   "E_{\\lambda}=\\lambda\\langle u\\rangle"
  ],
  "Single progressive wave mein $u$ energy per unit length hai. Wavelength ke andar total energy chahiye toh mean density ko wavelength se multiply karo. Standing wave par local split different ho sakta hai."
 ],
 [
  "Waves and sound",
  "Matching standing wave frequencies",
  [
   "f_{\\rm open}=\\frac{nv}{2L_o},\\quad f_{\\rm closed}=\\frac{(2j-1)v}{4L_c}",
   "2nL_c=(2j-1)L_o,\\qquad n,j=1,2,\\ldots"
  ],
  "Same medium ke open-open aur closed-open pipes ki effective lengths lo. Common frequency ke liye smallest allowed integers khojo. Adjacent standing loops opposite phase mein hote hain aur ideal standing wave ka mean energy flux zero hai."
 ],
 [
  "Electric charge, field and potential",
  "Field near the centre of a charged ring",
  [
   "E_x\\simeq kQx/R^3",
   "\\omega=\\sqrt{\\frac{k\\lvert qQ\\rvert}{mR^3}}",
   "T=2\\pi\\sqrt{\\frac{mR^3}{k\\lvert qQ\\rvert}}"
  ],
  "Opposite-sign test charge ko axis par constrain karo. $\\lvert x\\rvert\\ll R$ par force restoring hai. Same sign par centre axial direction mein unstable hai."
 ],
 [
  "Electric charge, field and potential",
  "Outside a finite uniformly charged rod",
  [
   "V=k\\lambda\\ln\\frac{a+L}{a}",
   "E=k\\lambda\\left(\\frac1a-\\frac1{a+L}\\right)"
  ],
  "Rod ke extension par nearest end se $a>0$ door point lo. Length $L$ hai. Positive axis rod se point ki taraf hai. $a\\gg L$ par point charge limit se check karo."
 ],
 [
  "Electric charge, field and potential",
  "Charged sphere assembly energies",
  [
   "U_{\\rm shell}=\\frac{kQ^2}{2R}",
   "U_{\\rm solid}=\\frac{3kQ^2}{5R}"
  ],
  "Shell par charge surface mein hai. Solid insulating sphere mein volume charge uniform hai. Concentric layers assemble karte waqt $dU=kq(r)\\,dq/r$ lagao."
 ],
 [
  "Electric charge, field and potential",
  "Flux intercepted by a circular disc",
  [
   "\\Omega=2\\pi\\left(1-\\frac{z}{\\sqrt{z^2+R^2}}\\right)",
   "\\Phi=\\frac{q\\Omega}{4\\pi\\varepsilon_0}"
  ],
  "Point charge disc ke axis par centre se $z>0$ door ho. Disc normal charge se door point kare. Normal reverse karoge toh flux ka sign badlega. $R\\gg z$ par half-space limit check karo."
 ],
 [
  "Electric charge, field and potential",
  "One-sided limits at a charged shell",
  [
   "E_r(R^-)=0,\\quad E_r(R^+)=\\frac{\\sigma}{\\varepsilon_0}",
   "V(R^-)=V(R^+)=\\frac{Q}{4\\pi\\varepsilon_0 R}",
   "E_{n,\\rm out}-E_{n,\\rm in}=\\frac{\\sigma}{\\varepsilon_0}"
  ],
  "Uniform isolated thin spherical shell aur infinity par zero potential lo. Gauss pillbox se normal field ka jump milta hai. Surface par field poochhe toh side specify karo. Potential continuous hai."
 ],
 [
  "Capacitance and dielectrics",
  "Charge division between distant conducting spheres",
  [
   "\\frac{Q_1}{Q_2}=\\frac{R_1}{R_2}",
   "\\frac{\\sigma_1}{\\sigma_2}=\\frac{R_2}{R_1}",
   "V_f=\\frac{k(Q_1+Q_2)}{R_1+R_2}"
  ],
  "Thin wire se joined isolated spheres ke potentials equal hain. Separation radii se bahut bada lo aur wire ki capacitance ignore karo. Chhoti sphere par field magnitude zyada hai for nonzero net charge."
 ],
 [
  "Capacitance and dielectrics",
  "Sliding dielectric at fixed charge or voltage",
  [
   "C(x)=\\frac{\\epsilon_0 b}{d}[L+(K-1)x]",
   "F_V=\\frac{\\epsilon_0 b(K-1)V^2}{2d}",
   "F_Q(x)=\\frac{\\epsilon_0 b(K-1)Q^2}{2d\\,C(x)^2}"
  ],
  "Plate length $L$, width $b$, gap $d$ hai. Slab gap ko poora fill karti hai aur overlap length $x$ hai. Edge corrections ignore karo. Constant charge par force overlap ke saath ghatti hai."
 ],
 [
  "Capacitance and dielectrics",
  "Breakdown of layered dielectrics",
  [
   "D_{\\max}=\\min_i(\\epsilon_i E_{{\\rm bd},i})",
   "V_{\\max}=D_{\\max}\\sum_i d_i/\\epsilon_i"
  ],
  "Field ke along stacked layers mein free interface charge zero ho toh normal $D$ common hai. Har layer ki breakdown field ko uski absolute permittivity se multiply karo. Sabse chhota product limit set karta hai."
 ],
 [
  "Capacitance and dielectrics",
  "Work when a battery stays connected",
  [
   "W_{\\rm batt}=V\\Delta Q=V^2\\Delta C",
   "\\Delta U=\\tfrac12V^2\\Delta C,\\quad W_{\\rm ext}=-\\tfrac12 V^2\\Delta C"
  ],
  "Ideal constant voltage, slow motion aur negligible losses par $W_{\\rm ext}+W_{\\rm batt}=\\Delta U$. Gap badhao toh capacitance ghategi aur battery energy receive karegi."
 ],
 [
  "Current electricity",
  "Stretching and recutting a wire",
  [
   "L'=sL,\\quad A'=A/s",
   "R'=s^2R",
   "R_{\\rm bundle}=\\frac{s^2R}{n^2}"
  ],
  "Uniform stretching mein volume aur resistivity same rakho. Stretched wire ko $n$ equal parts mein cut karke parallel lagane par har part ka resistance aur bundle ka equivalent dono mein factor $n$ aata hai."
 ],
 [
  "Current electricity",
  "Temperature compensation in a pair",
  [
   "\\alpha_s=\\frac{R_1\\alpha_1+R_2\\alpha_2}{R_1+R_2}",
   "\\alpha_p=\\frac{R_2\\alpha_1+R_1\\alpha_2}{R_1+R_2}"
  ],
  "Common reference temperature par series mein resistance weights aur parallel mein conductance weights use karo. Small temperature change ke liye first-order formula hai."
 ],
 [
  "Current electricity",
  "Delta to star conversion",
  [
   "S=R_{AB}+R_{BC}+R_{CA}",
   "R_A=R_{AB}R_{CA}/S,\\quad R_B=R_{AB}R_{BC}/S",
   "R_C=R_{BC}R_{CA}/S"
  ],
  "Triangle ke kisi corner ko centre se jodne wale arm ke liye us corner ki do adjacent resistances multiply karo. Ratio shortcut unbalanced bridge mein useful hai."
 ],
 [
  "Current electricity",
  "Source load line for a nonlinear element",
  [
   "V_{\\rm device}(I)=\\mathcal E-I(R+r)",
   "I_{\\rm axis}=\\frac{\\mathcal E}{R+r},\\quad V_{\\rm axis}=\\mathcal E"
  ],
  "Device graph par source ki straight line draw karo. Series resistor $R$ aur cell resistance $r$ include karo. Har intersection ek candidate hai. Device ki allowed range bhi check karo."
 ],
 [
  "Magnetic effects of current",
  "Field at the centre of a regular polygon",
  [
   "a=\\frac{s}{2\\tan(\\pi/n)}",
   "B=\\frac{\\mu_0 nI}{2\\pi a}\\sin\\frac{\\pi}{n}"
  ],
  "Side length $s$, sides $n$, apothem $a$ hai. Centre se side ki perpendicular distance lo. Har segment ka field same normal direction mein hai."
 ],
 [
  "Magnetic effects of current",
  "Helix from kinetic energy and pitch angle",
  [
   "r=\\frac{\\sqrt{2mK}\\sin\\theta}{\\lvert q\\rvert B}",
   "\\frac{h}{2\\pi r}=\\cot\\theta",
   "t_{\\rm arc}=\\frac{m\\lvert\\Delta\\phi\\rvert}{\\lvert q\\rvert B}"
  ],
  "$h$ signed axial advance hai aur $\\theta$ velocity aur uniform field ke beech ka angle hai. Nonrelativistic particle ke liye arc angle radians mein lo. Pure axial motion mein ratio undefined hai."
 ],
 [
  "Magnetic effects of current",
  "Velocity selector followed by an analyser",
  [
   "v=\\frac{E}{B_s},\\quad r=\\frac{mv}{\\lvert q\\rvert B_a}",
   "\\frac{m}{\\lvert q\\rvert}=\\frac{rB_a B_s}{E}"
  ],
  "Selector mein electric aur magnetic forces opposite hon aur $\\mathbf v\\perp\\mathbf B_s$ ho. Analyser mein velocity magnetic field ke perpendicular ho. Nonrelativistic beam lo. Semicircle ke dono endpoints ka separation $2r$ hai."
 ],
 [
  "Magnetic effects of current",
  "Galvanometer range multiplier",
  [
   "n_I=\\frac{I}{I_g},\\quad S=\\frac{G}{n_I-1}",
   "n_V=\\frac{V}{I_gG},\\quad R_s=(n_V-1)G"
  ],
  "Coil resistance $G$ aur full-scale current $I_g$ lo. Current range badhane ke liye parallel shunt aur voltage ke liye series resistance lagao. Dono multipliers 1 se bade hone chahiye."
 ],
 [
  "Magnetism and matter",
  "Magnetic dipole at a general angle",
  [
   "B_r=\\frac{\\mu_0}{4\\pi}\\frac{2m\\cos\\theta}{r^3},\\quad B_\\theta=\\frac{\\mu_0}{4\\pi}\\frac{m\\sin\\theta}{r^3}",
   "B=\\frac{\\mu_0 m}{4\\pi r^3}\\sqrt{1+3\\cos^2\\theta}"
  ],
  "Short magnet ka far field use karo. $\\theta$ moment axis se measure hota hai. Equator par field moment ke opposite hoti hai."
 ],
 [
  "Magnetism and matter",
  "Free rotation after a field is applied",
  [
   "W_B=mB(\\cos\\theta_f-\\cos\\theta_i)",
   "\\omega_f^2-\\omega_i^2=\\frac{2mB}{I}(\\cos\\theta_f-\\cos\\theta_i)"
  ],
  "Fixed frictionless axis ke around dipole uniform field ke plane mein rotate karta hai. $I$ rotational inertia hai. Field ke work ka sign external slow rotation ke work se opposite hai."
 ],
 [
  "Magnetism and matter",
  "Finite magnet in the two-pole model",
  [
   "B_{\\rm ax}=\\frac{\\mu_0}{4\\pi}\\frac{2mr}{(r^2-a^2)^2},\\quad r>a",
   "B_{\\rm eq}=\\frac{\\mu_0}{4\\pi}\\frac{m}{(r^2+a^2)^{3/2}}"
  ],
  "Ideal pole separation $2a$, magnetic moment $m$ aur centre se distance $r$ lo. Ye magnitudes hain. Equatorial field moment ke opposite hai. Same distance par ratio 2 sirf far-field limit mein aata hai."
 ],
 [
  "Magnetism and matter",
  "Curie law at two temperatures",
  [
   "\\chi=\\frac{C}{T},\\qquad M=\\chi H",
   "\\frac{M_2}{M_1}=\\frac{H_2 T_1}{H_1 T_2}"
  ],
  "Same ideal paramagnet ke liye weak field aur absolute temperature use karo. Saturation ke paas ya ferromagnetic transition ke liye simple inverse trend assume mat karo."
 ],
 [
  "Electromagnetic induction",
  "Changing field, area and orientation",
  [
   "\\Phi=BA\\cos\\theta",
   "\\mathcal E=-N[(A\\dot B+B\\dot A)\\cos\\theta-BA\\dot\\theta\\sin\\theta]"
  ],
  "Uniform field aur planar loop ke liye $\\theta$ field aur area normal ke beech hai. Product rule mein signed terms pehle jodo, magnitude end mein lo."
 ],
 [
  "Electromagnetic induction",
  "Induced electric field around a magnetic patch",
  [
   "r\\le a:\\ E_\\phi=-\\frac r2\\frac{dB}{dt}",
   "r\\ge a:\\ E_\\phi=-\\frac{a^2}{2r}\\frac{dB}{dt}"
  ],
  "Radius $a$ ke cylindrical region mein axial field uniform aur bahar zero hai. Circular symmetry se $2\\pi r E_\\phi=-d\\Phi/dt$. Bahar bhi electric field ho sakti hai."
 ],
 [
  "Electromagnetic induction",
  "Flux linkage of nested solenoids",
  [
   "M=\\frac{\\mu N_1N_2 A_{\\rm common}}{\\ell}",
   "k=\\frac{M}{\\sqrt{L_1 L_2}}=\\sqrt{\\frac{A_{\\rm small}}{A_{\\rm large}}}"
  ],
  "Same length ke long coaxial solenoids, uniform linear medium aur negligible end effects lo. Magnitude ke liye smaller area common hai. Induced emf ka sign winding se fix karo."
 ],
 [
  "Electromagnetic induction",
  "Net charge with self-inductance",
  [
   "L\\frac{dI}{dt}+RI=-N\\frac{d\\Phi_{\\rm ext}}{dt}",
   "R\\Delta q=-N\\Delta\\Phi_{\\rm ext}-L(I_f-I_i)"
  ],
  "Closed coil mein constant $R,L$ lo. External flux per turn hai. Initial aur final currents same hon tabhi self-inductance ka integrated term zero hota hai."
 ],
 [
  "Alternating current",
  "Instantaneous power ripple",
  [
   "v=V_m\\sin\\omega t,\\quad i=I_m\\sin(\\omega t-\\phi)",
   "p(t)=VI[\\cos\\phi-\\cos(2\\omega t-\\phi)]",
   "p_{\\max,\\min}=VI(\\cos\\phi\\pm1)"
  ],
  "$V,I$ RMS hain. Power ripple ki frequency source frequency ki double hai. Pure reactive element mein average zero hai, instantaneous exchange finite hai."
 ],
 [
  "Alternating current",
  "Parallel AC branches",
  [
   "I_{\\rm rms}^2=(V/R)^2+(V/X_C-V/X_L)^2",
   "\\tan\\phi=\\frac{V/X_L-V/X_C}{V/R}",
   "\\omega_0=1/\\sqrt{LC}"
  ],
  "Ideal parallel RLC mein voltage common hai. $\\phi$ voltage phase minus total current phase hai. Resonance par reactive branch currents cancel hote hain, source current minimum hai."
 ],
 [
  "Alternating current",
  "Load seen by an ideal transformer",
  [
   "a=N_p/N_s",
   "R_{\\rm in}=a^2R_L",
   "I_p=\\frac{V_p}{a^2 R_L}"
  ],
  "Secondary par pure resistor $R_L$ ho toh primary se effective input resistance turns ratio ke square se scale hoti hai. Loss aur magnetising current neglect karo."
 ],
 [
  "Alternating current",
  "RMS of rectangular steps",
  [
   "I_{\\rm rms}=\\sqrt{\\frac{\\sum_j I_j^2\\Delta t_j}{T}},\\quad T=\\sum_j\\Delta t_j",
   "I_{\\rm avg}=\\frac{\\sum_j I_j\\Delta t_j}{T}"
  ],
  "Ek complete period ko constant-current segments mein split karo. RMS mein negative pulse bhi heating deta hai. Off time denominator mein include karo."
 ],
 [
  "Alternating current",
  "Transmission at fixed delivered power",
  [
   "I=\\frac{P}{V\\cos\\phi},\\qquad P_{\\rm loss}=\\frac{P^2 R_{\\rm line}}{V^2\\cos^2\\phi}"
  ],
  "Single-phase load par RMS voltage $V$ hai. Same real power, power factor aur total line resistance par voltage double karo toh line loss quarter hota hai."
 ],
 [
  "Electromagnetic waves",
  "Energy flow in a travelling plane wave",
  [
   "\\vec S=\\frac{\\vec E\\times\\vec B}{\\mu_0}",
   "\\langle u\\rangle=I/c,\\quad S_{\\max}=2I",
   "I=c\\epsilon_0 E_{\\rm rms}^2=cB_{\\rm rms}^2/\\mu_0"
  ],
  "Vacuum mein linearly polarised sinusoidal plane wave lo. Poynting vector instantaneous energy flow per unit area hai. Intensity time average hai."
 ],
 [
  "Electromagnetic waves",
  "Phase, wave number and wavelength",
  [
   "k=2\\pi/\\lambda,\\quad \\omega=2\\pi f,\\quad v=\\omega/k",
   "\\Delta\\phi=k\\Delta x-\\omega\\Delta t",
   "k_{\\rm medium}=nk_{\\rm vacuum}"
  ],
  "Phase $kx-\\omega t+\\phi_0$ se coefficients read karo. Stationary boundary par frequency same aur wave number refractive index ke proportional hota hai."
 ],
 [
  "Electromagnetic waves",
  "Spectrum order and boundary changes",
  [
   "f_{\\rm radio}<f_{\\rm micro}<f_{\\rm IR}<f_{\\rm vis}<f_{\\rm UV}<f_{\\rm X}<f_\\gamma",
   "f_2=f_1,\\quad \\lambda_2/\\lambda_1=n_1/n_2"
  ],
  "Typical frequency order yaad rakho. Vacuum wavelength ka order reverse hai. Stationary interface par frequency same rehti hai. X-rays aur gamma rays ki ranges overlap kar sakti hain, origin bhi dekho."
 ],
 [
  "Ray optics and instruments",
  "Separated lenses with a real or virtual intermediate image",
  [
   "v_1=\\frac{f_1u_1}{u_1+f_1},\\quad u_2=v_1-d",
   "v_2=\\frac{f_2u_2}{u_2+f_2}",
   "x_{\\rm final}=d+v_2"
  ],
  "Cartesian convention mein light left se right jaati hai. First lens origin aur second lens $x=d$ par hai. Agar $v_1>d$ ho toh lens 2 ke liye virtual object hai. Infinity case mein reciprocal form use karo."
 ],
 [
  "Ray optics and instruments",
  "Telescope tube length and aperture",
  [
   "L_D=f_o+\\frac{Df_e}{D+f_e}",
   "f_{\\rm primary}=R/2,\\quad P_{\\rm collected}\\propto D_a^2",
   "\\frac{P_1}{P_2}=\\left(\\frac{D_{a1}}{D_{a2}}\\right)^2"
  ],
  "Astronomical refractor mein final virtual image near point $D$ par hai. Reflector ke spherical primary ke focal length ka magnitude paraxial limit mein lo. Equal illumination, transmission aur clear circular aperture $D_a$ assume karo."
 ],
 [
  "Ray optics and instruments",
  "When a prism cannot transmit",
  [
   "C=\\sin^{-1}(n_{\\rm out}/n_{\\rm prism})",
   "A=r_1+r_2\\le2C",
   "n_{\\rm prism}\\sin(A/2)\\le n_{\\rm out}"
  ],
  "Denser prism ke dono faces ke bahar same medium ho. Direct ray ke liye dono internal angles at most critical angle hain. Equality grazing limit hai. $A>2C$ par ordinary direct emergence impossible hai."
 ],
 [
  "Ray optics and instruments",
  "Resolve a distant pair of stars",
  [
   "\\theta_{\\min}\\simeq1.22\\frac{\\lambda}{D}",
   "s_{\\min}\\simeq L\\theta_{\\min},\\qquad D_{\\min}\\simeq\\frac{1.22\\lambda L}{s}"
  ],
  "Circular aperture ke liye Rayleigh criterion lo. Same distance $L$ par do point sources ke beech transverse separation $s$ hai. Small angles radians mein lo. Seeing aur aberrations negligible hon."
 ],
 [
  "Wave optics",
  "Interference of tilted linear polarisations",
  [
   "I=I_1+I_2+2\\sqrt{I_1I_2}\\cos\\alpha\\cos\\delta",
   "\\mathcal V=\\frac{2\\sqrt{I_1I_2}\\lvert\\cos\\alpha\\rvert}{I_1+I_2}"
  ],
  "Same frequency ki coherent waves ke polarisation vectors ka angle $\\alpha$ aur phase difference $\\delta$ hai. Orthogonal vectors par direct fringes vanish hoti hain."
 ],
 [
  "Wave optics",
  "Off-axis source in a double slit",
  [
   "\\Delta\\simeq d\\left(\\frac{s}{L}+\\frac{y}{D}\\right)",
   "y_0=-Ds/L,\\quad y_m=y_0+m\\lambda D/d"
  ],
  "Source plane slit se $L$ pehle, screen $D$ baad hai. Source displacement $s$ aur screen coordinate $y$ same positive direction mein lo. Paraxial limit mein central fringe source ke opposite shift karti hai."
 ],
 [
  "Wave optics",
  "Central diffraction width beyond the small-angle limit",
  [
   "\\theta_1=\\sin^{-1}(\\lambda/a)",
   "w_0=2D\\tan\\theta_1=\\frac{2D\\lambda}{\\sqrt{a^2-\\lambda^2}}"
  ],
  "Far-field pattern flat normal screen par lo. First minima finite position par tab hain jab $a>\\lambda$. $a\\gg\\lambda$ par usual width $2D\\lambda/a$ milti hai."
 ],
 [
  "Wave optics",
  "Snell law from a wavefront",
  [
   "\\sin i=\\frac{v_1\\Delta t}{L},\\qquad \\sin r=\\frac{v_2\\Delta t}{L}",
   "\\frac{\\sin i}{\\sin r}=\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}=\\frac{n_2}{n_1}"
  ],
  "Huygens construction mein interface ke do contact points ka separation $L$ hai. Same time interval mein dono media ki travelled distances compare karo. Stationary interface aur nonzero incident angle lo. Normal incidence par dono angles zero hain."
 ],
 [
  "Dual nature",
  "Photon versus massive particle at equal wavelength",
  [
   "p_\\gamma=p_e=h/\\lambda",
   "E_\\gamma=pc,\\quad K_e=p^2/(2m_e)",
   "K_e=E_\\gamma^2/(2m_e c^2)"
  ],
  "Electron nonrelativistic ho. Same wavelength se momentum magnitude same hota hai. Photon ki energy aur electron ki kinetic energy ke relations alag hain."
 ],
 [
  "Dual nature",
  "Matter wavelength across a potential step",
  [
   "K_f=K_i+q(V_i-V_f)",
   "\\frac{\\lambda_f}{\\lambda_i}=\\sqrt{\\frac{K_i}{K_f}}",
   "K_f\\to0^+\\Rightarrow\\lambda_f\\to\\infty"
  ],
  "Electrostatic field mein same nonrelativistic particle lo. Charge ka sign retain karo. Negative computed kinetic energy ka matlab classical particle target tak nahi pahuncha."
 ],
 [
  "Dual nature",
  "Photoelectric current from incident power",
  [
   "\\dot N_\\gamma=\\frac{P}{h\\nu},\\qquad I_{\\rm sat}=e\\eta\\frac{P}{h\\nu}",
   "\\frac{I_2}{I_1}=\\frac{\\eta_2P_2\\lambda_2}{\\eta_1P_1\\lambda_1}"
  ],
  "Monochromatic light ke liye $\\eta$ emitted electrons per incident photon hai. Saturation par sab emitted electrons collect hote hain. Vacuum wavelength use karo aur threshold check karo."
 ],
 [
  "Atoms and nuclei",
  "Excitation versus ionisation from a bound state",
  [
   "E_{n\\to m}=13.6Z^2\\left(\\frac1{n^2}-\\frac1{m^2}\\right)\\,\\mathrm{eV}",
   "E_{\\rm ion}(n)=13.6Z^2/n^2\\,\\mathrm{eV}",
   "\\frac{E_{n\\to m}}{E_{\\rm ion}(n)}=1-n^2/m^2"
  ],
  "Hydrogen-like ion mein $m>n$ lo. Single photon ke bound transition ke liye allowed level gap match hona chahiye. Ionisation threshold ke upar excess kinetic energy ban sakti hai."
 ],
 [
  "Atoms and nuclei",
  "Bohr orbital frequency and cascade count",
  [
   "f_{\\rm orbit}=\\frac{v_n}{2\\pi r_n}=\\frac{2\\lvert E_n\\rvert}{nh}",
   "N_{\\rm photons,max}=n-1",
   "N_{\\rm pairs}=\\binom n2"
  ],
  "Single downward cascade mein maximum photons adjacent jumps se milte hain. Ensemble mein all possible level pairs count karte hain. Orbital frequency aur transition photon ki frequency ko alag rakho."
 ],
 [
  "Atoms and nuclei",
  "Binding energy per nucleon in a reaction",
  [
   "B_i=A_i b_i",
   "Q=\\sum_{\\rm products} A_i b_i-\\sum_{\\rm reactants} A_i b_i",
   "E_{\\rm released}=NQ\\quad(Q>0)"
  ],
  "$b_i$ binding energy per nucleon hai. Total proton aur neutron counts separately conserved hon. Free nucleon ka binding zero hai. $N$ identical reactions ki count hai."
 ],
 [
  "Atoms and nuclei",
  "Rutherford turning point and model limit",
  [
   "K=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Zze^2}{r_{\\min}}",
   "r_{\\min}(\\mathrm{fm})\\simeq\\frac{1.44Zz}{K(\\mathrm{MeV})}"
  ],
  "Heavy fixed nucleus, repulsive point charges aur head-on approach from far away lo. Coulomb model mein closest approach nucleus ka measured radius nahi hai. Classical orbit model stable atoms aur discrete spectra explain nahi kar paaya."
 ],
 [
  "Semiconductors and logic",
  "Compensated doping at thermal equilibrium",
  [
   "n-p=N_D-N_A=\\Delta,\\quad np=n_i^2",
   "n=\\tfrac12\\left(\\Delta+\\sqrt{\\Delta^2+4n_i^2}\\right)",
   "p=n_i^2/n"
  ],
  "Fully ionised donors aur acceptors, nondegenerate sample lo. Majority density ko net dopant density ke equal tabhi approximate karo jab $\\lvert\\Delta\\rvert\\gg n_i$ ho."
 ],
 [
  "Semiconductors and logic",
  "Bridge versus centre-tapped rectifiers",
  [
   "V_{o,\\rm peak}^{\\rm bridge}\\simeq\\max(0,V_m-2V_D)",
   "V_{o,\\rm peak}^{\\rm centre}\\simeq\\max(0,V_{m,\\rm half}-V_D)"
  ],
  "Constant diode drop model mein bridge path mein two conducting diodes aur centre-tapped path mein one hai. $V_m$ full secondary peak hai, $V_{m,\\rm half}$ ek half winding ka peak hai."
 ],
 [
  "Semiconductors and logic",
  "Zener regulator operating window",
  [
   "I_L=V_Z/R_L",
   "V_{i,\\min}=V_Z+R_s(I_L+I_{Z,\\min})",
   "V_{i,\\max}=V_Z+R_s(I_L+P_{Z,\\max}/V_Z)"
  ],
  "Fixed resistive load aur constant breakdown voltage model lo. Lower bound knee current se aur upper bound maximum Zener power se aati hai. Series resistor ki rating separately check karo."
 ],
 [
  "Semiconductors and logic",
  "Ripple period after rectification",
  [
   "f_{\\rm half}=f_{\\rm in},\\quad f_{\\rm full}=2f_{\\rm in}",
   "\\Delta V_{\\rm pp}\\simeq\\frac{I_{\\rm load}}{C f_{\\rm ripple}}"
  ],
  "Filter capacitor successive peaks ke beech load ko charge deta hai. Small ripple, short charging pulse aur nearly constant load current par $\\Delta Q=I\\Delta t$ use karo."
 ],
 [
  "Experimental skills",
  "Negative zero in a direct Vernier",
  [
   "N\\,\\mathrm{VSD}=(N-1)\\,\\mathrm{MSD}",
   "e_0=-(N-n)\\,LC",
   "x_{\\rm true}=x_{\\rm observed}+(N-n)\\,LC"
  ],
  "Closed jaws mein Vernier zero main zero ke left ho aur $n$th division coincide kare. Small negative offset, direct Vernier aur one main division se chhota zero error assume karo."
 ],
 [
  "Experimental skills",
  "Diameter uncertainty in wire measurements",
  [
   "\\frac{\\delta\\rho}{\\rho}\\lesssim\\frac{\\delta R}{R}+2\\frac{\\delta d}{d}+\\frac{\\delta L}{L}",
   "\\frac{\\delta Y}{Y}\\lesssim\\frac{\\delta M}{M}+\\frac{\\delta L}{L}+2\\frac{\\delta d}{d}+\\frac{\\delta(\\Delta L)}{\\Delta L}"
  ],
  "Small worst-case uncertainties lo aur $g$ fixed maano. Diameter inverse square mein aaye tab bhi maximum relative error mein positive double contribution hai."
 ],
 [
  "Experimental skills",
  "Moments of a heavy metre scale",
  [
   "\\sum_i m_i(x_i-x_p)+M(x_{\\rm cm}-x_p)=0",
   "x_p=\\frac{M x_{\\rm cm}+\\sum_i m_i x_i}{M+\\sum_i m_i}"
  ],
  "Horizontal scale mass $M$, pivot $x_p$ aur attached masses $m_i$ hain. Scale ka weight sirf pivot apne centre of mass par hone se torque-free hai. Uniform scale par $x_{\\rm cm}=50$ cm."
 ],
 [
  "Experimental skills",
  "Meniscus correction in capillary rise",
  [
   "V_{\\rm extra}\\simeq\\pi r^2r-\\frac23\\pi r^3=\\frac{\\pi r^3}{3}",
   "\\gamma\\simeq\\frac{\\rho gr}{2}\\left(h+\\frac r3\\right)"
  ],
  "Fine wetting capillary mein contact angle nearly zero aur meniscus hemispherical lo. $h$ outside liquid level se meniscus ke lowest point tak vertical rise hai. Agar effective height already mili hai toh correction dobara mat lagao."
 ],
 [
  "Experimental skills",
  "Half deflection with cell resistance",
  [
   "R_t=R+r,\\quad I_g=\\frac{\\mathcal E}{R_t+G}",
   "G=\\frac{R_t S}{R_t-S},\\quad k=\\frac{I_g}{\\theta}"
  ],
  "Pehle shunt open rakhkar deflection $\\theta$ lo. Series resistance $R$ unchanged rakhkar galvanometer ke parallel shunt $S$ se half deflection lao. Cell ka internal resistance $r$ series mein include karo. $S<R_t$ check karo."
 ],
 [
  "Experimental skills",
  "Energy loss from a pendulum graph",
  [
   "E\\simeq\\frac{mg}{2\\ell}A^2",
   "\\overline P_{\\rm loss}\\simeq-\\frac{mg}{2\\ell}\\frac{\\Delta(A^2)}{\\Delta t}"
  ],
  "Small oscillations mein $A$ peak linear displacement in metres hai. $A^2$ versus time ka secant slope interval ka mean power loss deta hai, prefactor aur minus sign ke saath. Angular amplitude in radians ho toh prefactor $mg\\ell/2$ hoga."
 ],
 [
  "Units and measurements",
  "Changing the unit system",
  [
   "n_2=n_1(M_1/M_2)^a(L_1/L_2)^b(T_1/T_2)^c"
  ],
  "For dimensions MᵃLᵇTᶜ, use the sizes of old and new base units. A larger unit gives a smaller numerical value for a positive exponent."
 ],
 [
  "Experimental skills",
  "Backlash and screw calibration",
  [
   "p=D/N",
   "LC=p/n",
   "x=MSR+j\\,LC-e_0"
  ],
  "D is the advance in N full turns, n divisions per turn. Approach from one direction. If you overshoot, reverse beyond the slack and approach again."
 ],
 [
  "Linear motion and vectors",
  "Successive distances in free fall",
  [
   "s_n=\\tfrac12g(2n-1)(\\Delta t)^2",
   "s_1:s_2:s_3=1:3:5"
  ],
  "From rest, equal time bins. Cumulative distances instead follow 1, 4, 9."
 ],
 [
  "Linear motion and vectors",
  "River drift when the current wins",
  [
   "\\sin\\alpha=u/v",
   "d_{\\min}=w\\sqrt{v^2-u^2}/u"
  ],
  "Current v exceeds swimming speed u. Aim α upstream from straight across. At equality zero drift would require infinite crossing time."
 ],
 [
  "Projectiles and circular motion",
  "Incline range and normal landing",
  [
   "R_{\\max}=\\frac{u^2}{g(1+\\sin\\beta)}",
   "2\\tan(\\theta-\\beta)=\\cot\\beta"
  ],
  "Signed slope β and launch θ measured from horizontal. Second condition is for perpendicular impact on an uphill slope. Set final along-slope velocity to zero."
 ],
 [
  "Projectiles and circular motion",
  "Two times at a given height",
  [
   "t_1+t_2=2u_y/g",
   "\\quad t_1t_2=2h/g",
   "H-h=g(t_2-t_1)^2/8"
  ],
  "Use height above launch and uniform gravity. The apex time bisects the two crossings."
 ],
 [
  "Newton’s laws and friction",
  "Spring balance between two pulls",
  [
   "T=F",
   "\\quad m_{\\rm indicated}=T/g_{\\rm cal}"
  ],
  "Equal opposite end forces F on a light balance. Net force is zero while the spring still stretches. A scale under a person measures normal force."
 ],
 [
  "Newton’s laws and friction",
  "Chain just slipping off a table",
  [
   "mgx/L=\\mu_s mg(L-x)/L",
   "x_{\\max}/L=\\mu_s/(1+\\mu_s)"
  ],
  "Uniform flexible chain on a rough horizontal table with a smooth edge. Only the part on the table supplies normal force."
 ],
 [
  "Newton’s laws and friction",
  "Common normal at a moving contact",
  [
   "(\\vec v_A-\\vec v_B)\\cdot\\hat n=0"
  ],
  "Use velocities at the touching points during sustained contact. Tangential components may differ. Differentiate the normal too if its direction changes."
 ],
 [
  "Circular dynamics",
  "Rotating drum without a floor",
  [
   "N=m\\omega^2R",
   "\\quad f_s=mg",
   "\\omega_{\\min}=\\sqrt{g/(\\mu_s R)}"
  ],
  "Vertical wall, constant angular speed. The wall supplies radial force and friction holds the rider up."
 ],
 [
  "Circular dynamics",
  "Leaving the outside of a sphere",
  [
   "v^2=u^2+2gR(1-\\cos\\theta)",
   "N=mg\\cos\\theta-mv^2/R",
   "\\cos\\theta_{\\rm leave}=(2gR+u^2)/(3gR)"
  ],
  "Smooth dome, θ from upward vertical. From a tiny nudge at the top get 2/3. For u² ≥ gR contact is lost immediately."
 ],
 [
  "Work, energy and power",
  "Rigid rod versus string at the top",
  [
   "u_{\\rm rod}^2>4gR",
   "\\quad u_{\\rm string}^2\\ge5gR"
  ],
  "Bottom speed, smooth motion. A rod can push. Equality at 4gR only approaches the unstable top asymptotically. A string needs nonnegative tension."
 ],
 [
  "Work, energy and power",
  "Heat from sliding between two bodies",
  [
   "Q=f_k\\,s_{\\rm relative}",
   "W_{f,1}+W_{f,2}=-Q"
  ],
  "Constant kinetic friction. Use total slip distance. Friction can do positive work on the slower block."
 ],
 [
  "Collisions and momentum",
  "Energy transferred to a stationary target",
  [
   "\\frac{K_2'}{K_1}=\\frac{(1+e)^2m_1m_2}{(m_1+m_2)^2}",
   "\\frac{K_{\\rm lost}}{K_1}=\\frac{(1-e^2)m_2}{m_1+m_2}"
  ],
  "Direct impact. At fixed e, transfer peaks at equal masses. Lost energy excludes energy carried by the target."
 ],
 [
  "Centre of mass and rotation",
  "Two blocks released by a compressed spring",
  [
   "m_1v_1=-m_2v_2",
   "\\quad K_1/K_2=m_2/m_1",
   "K_1+K_2=\\tfrac12kx_0^2"
  ],
  "Initially at rest on a smooth floor with a light spring. Evaluate at natural length. The lighter mass gets more energy."
 ],
 [
  "Gravitation",
  "Gravitational ring on its axis",
  [
   "V=-GM/\\sqrt{R^2+x^2}",
   "g_x=-GMx/(R^2+x^2)^{3/2}",
   "\\lvert g_x\\rvert_{\\max}\\text{ at }x=\\pm R/\\sqrt2"
  ],
  "The central potential is finite even though the field cancels. For small axial displacements the force is restoring."
 ],
 [
  "Gravitation",
  "Gravitational self energy",
  [
   "U_{\\rm shell}=-GM^2/(2R)",
   "U_{\\rm solid}=-3GM^2/(5R)"
  ],
  "Uniform bodies assembled from infinity. Add shells with dU = −Gm(r)dm/r. Dispersal requires positive energy."
 ],
 [
  "Gravitation",
  "Satellite footprint on a spherical planet",
  [
   "\\cos\\theta=R/(R+h)",
   "\\Omega=2\\pi(1-\\cos\\theta)",
   "A=R^2\\Omega"
  ],
  "Draw the tangent to the horizon. θ and solid angle are measured at the planet centre. Even at very high altitude the visible fraction approaches only half."
 ],
 [
  "Gravitation",
  "Axial attraction of a uniform disc",
  [
   "g_z=-2\\pi G\\sigma(1-z/\\sqrt{z^2+R^2})",
   "V=-2\\pi G\\sigma(\\sqrt{z^2+R^2}-z)"
  ],
  "For z above the disc, integrate concentric rings. Far away recover a point mass. Near the middle recover an infinite sheet."
 ],
 [
  "Elasticity and fluid mechanics",
  "Hydraulic press and piston travel",
  [
   "F_1/A_1=F_2/A_2",
   "A_1x_1=A_2x_2"
  ],
  "Ideal incompressible fluid and equal piston elevations. The larger piston travels less. Include hydrostatic head at different heights."
 ],
 [
  "Elasticity and fluid mechanics",
  "Venturimeter and Pitot tube",
  [
   "Q=A_2\\sqrt{\\frac{2\\Delta p}{\\rho[1-(A_2/A_1)^2]}}",
   "v=\\sqrt{2(p_0-p)/\\rho}"
  ],
  "First use a horizontal contraction with pressure drop Δp. Second compare stagnation and static pressures. Assume steady ideal incompressible flow."
 ],
 [
  "Elasticity and fluid mechanics",
  "Two holes and maximum jet range",
  [
   "v=\\sqrt{2gh}",
   "\\quad X=2\\sqrt{h(H-h)}",
   "X_{\\max}=H\\quad(h=H/2)"
  ],
  "Horizontal outlet depth h below the surface, water level H above ground. Complementary depths give equal range."
 ],
 [
  "Elasticity and fluid mechanics",
  "Pressure force between wet plates",
  [
   "\\Delta p\\simeq 2S\\cos\\theta/d",
   "F\\simeq A\\Delta p"
  ],
  "Wide plates with a thin wetting liquid layer of thickness d. Ignore edge force and the larger curvature radius. S is surface tension."
 ],
 [
  "Thermal expansion and heat",
  "Temperature dependent expansion",
  [
   "\\Delta L/L_0\\simeq\\int_{T_1}^{T_2}\\alpha(T)\\,dT",
   "\\rho(T)\\simeq\\rho_0/(1+\\gamma\\Delta T)"
  ],
  "Small strains. Use the area under the expansion coefficient graph. The density relation uses constant mass and constant volume expansion coefficient γ."
 ],
 [
  "Thermal expansion and heat",
  "Solar heating of a spherical planet",
  [
   "I=L_\\star/(4\\pi d^2)",
   "(1-a)I\\pi R^2=4\\pi R^2\\epsilon\\sigma T^4"
  ],
  "Uniform temperature, albedo a, cold surroundings, no internal heat. Absorb on projected area and emit over the full surface."
 ],
 [
  "Thermal expansion and heat",
  "Kirchhoff law of radiation",
  [
   "a_\\lambda+r_\\lambda+t_\\lambda=1",
   "\\epsilon_\\lambda=a_\\lambda"
  ],
  "At equilibrium compare the same wavelength and direction. For an opaque surface transmission vanishes. A black body absorbs all incident radiation."
 ],
 [
  "Thermodynamics",
  "Free expansion into a vacuum",
  [
   "P_{\\rm ext}=0,\\quad W=Q=\\Delta U=0",
   "\\Delta T_{\\rm ideal}=0",
   "\\Delta S_{\\rm ideal}=nR\\ln(V_f/V_i)"
  ],
  "Insulated rigid enclosure. The gas expands irreversibly. A reversible adiabatic power law cannot be applied."
 ],
 [
  "Thermodynamics",
  "Adiabatic versus isothermal slope",
  [
   "(\\partial P/\\partial V)_T=-P/V",
   "(\\partial P/\\partial V)_S=-\\gamma P/V"
  ],
  "At a common ideal gas state, the reversible adiabat falls more steeply on a pressure–volume plot."
 ],
 [
  "Kinetic theory of gases",
  "Molecules escaping a small opening",
  [
   "J=\\tfrac14 n_v\\bar v",
   "\\dot N_1/\\dot N_2=\\sqrt{M_2/M_1}"
  ],
  "Effusion into vacuum through identical tiny holes at equal pressure and temperature. Use number density and mean speed. Hole size must be below mean free path."
 ],
 [
  "Kinetic theory of gases",
  "Mixture heat capacity and gamma",
  [
   "C_{V,m}=\\sum_i x_i C_{V,i}",
   "\\gamma_{\\rm mix}=1+R/C_{V,m}"
  ],
  "For ideal gases weight molar heat capacities by mole fraction before taking the ratio. Do not average gamma directly."
 ],
 [
  "Simple harmonic motion",
  "Piston oscillating on trapped gas",
  [
   "k_{\\rm eff}=sP_0A^2/V_0",
   "T=2\\pi\\sqrt{mV_0/(sP_0A^2)}"
  ],
  "Small oscillations under constant outside load. Use absolute equilibrium pressure. s is 1 for isothermal changes and γ for reversible adiabatic changes."
 ],
 [
  "Simple harmonic motion",
  "Damping and envelope decay · extension",
  [
   "m\\ddot x+b\\dot x+kx=0",
   "\\omega_d^2=k/m-(b/2m)^2",
   "x=A_0 e^{-bt/(2m)}\\cos(\\omega_dt+\\phi)"
  ],
  "Underdamped only. The amplitude falls by a factor of e in 2m/b. At critical damping there is no oscillation."
 ],
 [
  "Simple harmonic motion",
  "Perpendicular SHM at equal frequency",
  [
   "X=x/A,\\quad Y=y/B",
   "X^2+Y^2-2XY\\cos\\delta=\\sin^2\\delta"
  ],
  "Eliminate time using the phase gap δ. Zero or π gives a line. A quarter cycle gives an ellipse, circular only for equal amplitudes."
 ],
 [
  "Simple harmonic motion",
  "Charge between two equal fixed charges",
  [
   "\\omega_\\parallel^2=4k_eQq/(md^3)",
   "\\omega_\\perp^2=2k_eQq/(md^3)"
  ],
  "Q and q are magnitudes. Fixed charges +Q at ±d. Axial stability needs +q, transverse stability needs −q. Constrain the other directions."
 ],
 [
  "Waves and sound",
  "Wave speed in a hanging rope",
  [
   "T(x)=\\mu gx,\\quad v(x)=\\sqrt{gx}",
   "t=\\int_0^L dx/v(x)=2\\sqrt{L/g}"
  ],
  "Uniform rope, x from the lower free end. The speed varies along the rope. Never use just the top tension for the whole trip."
 ],
 [
  "Waves and sound",
  "Pitch of a wire under stress",
  [
   "f_n=\\frac n{2L}\\sqrt{\\frac{\\sigma}{\\rho}}",
   "v=\\sqrt{Y\\epsilon/\\rho}"
  ],
  "Fixed ends, small strain ε. Divide tension and linear density by the same cross section. Use material mass density ρ."
 ],
 [
  "Waves and sound",
  "Sound pressure and displacement",
  [
   "p'=-B\\,\\partial\\xi/\\partial x",
   "p_m=\\rho v\\omega \\xi_m",
   "I=p_m^2/(2\\rho v)"
  ],
  "Plane travelling sinusoid: pressure is a quarter cycle from displacement, and in phase with particle velocity for propagation in the positive direction. In a pipe a displacement node is a pressure antinode."
 ],
 [
  "Waves and sound",
  "Adding independent sound sources",
  [
   "L=10\\log_{10}(I/I_0)",
   "\\Delta L=10\\log_{10}N",
   "\\Delta L_{\\rm distance}=-20\\log_{10}(r_2/r_1)"
  ],
  "N equal incoherent sources give about 3 dB per doubling. Distance rule assumes a point source in free space. Coherent sources require phase."
 ],
 [
  "Waves and sound",
  "Beat envelope and successive maxima",
  [
   "y=2A\\cos(\\pi\\Delta f\\,t)\\cos(2\\pi\\bar f t)",
   "T_b=1/\\lvert\\Delta f\\rvert"
  ],
  "Equal amplitudes, initially in phase. Both signs of the envelope give loudness peaks. The first quiet point is half a beat period later."
 ],
 [
  "Electric charge, field and potential",
  "Uniform field in a spherical cavity",
  [
   "\\vec E=\\rho\\vec d/(3\\epsilon_0)",
   "\\vec E_{\\rm cylinder}=\\rho\\vec d/(2\\epsilon_0)"
  ],
  "Subtract a negative-density copy inside a uniform insulating body. d points from the original centre to the cavity centre. Cylinder axes are parallel and effectively infinite."
 ],
 [
  "Electric charge, field and potential",
  "Uniform solid cylinder by Gauss law",
  [
   "E_{r<R}=\\rho r/(2\\epsilon_0)",
   "E_{r>R}=\\rho R^2/(2\\epsilon_0r)"
  ],
  "Long insulating cylinder with uniform volume charge. For a thin hollow charged cylinder the interior field vanishes."
 ],
 [
  "Electric charge, field and potential",
  "Charged arc at its centre",
  [
   "E=\\frac{2k_e\\lambda}{R}\\sin(\\phi/2)",
   "V=k_e\\lambda\\phi"
  ],
  "Positive uniform line density, angle in radians. Field points away from the middle of the arc. A full ring keeps its potential but loses its field."
 ],
 [
  "Electric charge, field and potential",
  "Charged drop coalescence",
  [
   "R=N^{1/3}r",
   "\\quad Q=Nq",
   "V'=N^{2/3}V,\\quad E'=N^{1/3}E",
   "U'=N^{5/3}U_1"
  ],
  "N identical distant conducting drops merge without losing volume or charge. U₁ is the energy of one original drop."
 ],
 [
  "Electric charge, field and potential",
  "Grounded plane and image charge",
  [
   "F=k_eq^2/(4d^2)",
   "U=-k_eq^2/(4d)"
  ],
  "Point charge distance d from an infinite grounded conducting plane. Use the opposite image at distance 2d for attraction. Real assembly energy has a factor of half."
 ],
 [
  "Capacitance and dielectrics",
  "Continuously graded dielectric",
  [
   "C=\\frac{\\epsilon_0 b}{d}\\int_0^L K(x)\\,dx",
   "\\frac1C=\\frac1{\\epsilon_0 A}\\int_0^d\\frac{dz}{K(z)}"
  ],
  "Across plate length use parallel strips of width dx. Across gap depth use series layers of thickness dz. Ignore fringing."
 ],
 [
  "Capacitance and dielectrics",
  "Wedge capacitor with changing gap",
  [
   "d(x)=d_0+x\\tan\\theta",
   "C\\simeq\\frac{\\epsilon b}{\\tan\\theta}\\ln\\frac{d(L)}{d_0}"
  ],
  "Small tilt and negligible edge fields. Treat narrow strips as parallel. The zero tilt limit must give εbL/d₀."
 ],
 [
  "Capacitance and dielectrics",
  "Floating node with trapped charge",
  [
   "Q_0=\\sum_i C_i(V-V_i)",
   "V=\\frac{Q_0+\\sum_i C_iV_i}{\\sum_i C_i}"
  ],
  "Write the charge on each plate touching the isolated node. Set initial net charge to zero only if it started neutral."
 ],
 [
  "Capacitance and dielectrics",
  "Polarisation charge on slab faces",
  [
   "P=\\epsilon_0(K-1)E",
   "\\lvert\\sigma_b\\rvert=\\sigma_f(1-1/K)"
  ],
  "Linear dielectric filling a parallel plate capacitor, normal uniform field. Use actual free surface density. The bound face near the positive plate is negative."
 ],
 [
  "Current electricity",
  "Radial resistance of conducting shells",
  [
   "R_{\\rm cyl}=\\frac{\\rho}{2\\pi L}\\ln(b/a)",
   "R_{\\rm sphere}=\\frac{\\rho}{4\\pi}(1/a-1/b)"
  ],
  "Current flows from inner radius a to outer radius b. Add thin shells in series. Use area normal to the current."
 ],
 [
  "Current electricity",
  "Cube of twelve equal resistors",
  [
   "R_{\\rm edge}=7R/12",
   "R_{\\rm face}=3R/4",
   "\\quad R_{\\rm body}=5R/6"
  ],
  "Terminals are adjacent, across a face, or across a body diagonal. For the body diagonal symmetry gives groups of 3, 6 and 3 parallel edges in series."
 ],
 [
  "Current electricity",
  "Parallel cells and circulating current",
  [
   "V_{\\rm oc}=\\frac{\\sum E_i/r_i}{\\sum 1/r_i}",
   "r_{\\rm eq}=1/\\sum(1/r_i)",
   "I_{\\rm circ}=(E_1-E_2)/(r_1+r_2)"
  ],
  "Signed emfs and positive internal resistances. Last result is for two cells with open external terminals. A weaker cell can be charging."
 ],
 [
  "Current electricity",
  "Energy budget of RC charging",
  [
   "W_{\\rm source}=CV^2",
   "\\quad U_C=\\tfrac12CV^2",
   "Q_{\\rm heat}=\\tfrac12CV^2",
   "t_{1/2}=RC\\ln 2"
  ],
  "Initially empty capacitor charged through a resistor by a DC step. Resistance controls timing while the total heat stays fixed."
 ],
 [
  "Magnetic effects of current",
  "Cyclotron frequency and exit energy · extension",
  [
   "f=\\lvert q\\rvert B/(2\\pi m)",
   "K_{\\max}=q^2B^2R^2/(2m)",
   "\\Delta K_{\\rm turn}=2\\lvert q\\rvert V"
  ],
  "Perpendicular nonrelativistic motion. Electric field accelerates twice per turn at gap voltage V. The magnetic field only bends the path."
 ],
 [
  "Magnetic effects of current",
  "Field inside a current carrying wire",
  [
   "B_{r<R}=\\mu_0 Ir/(2\\pi R^2)",
   "B_{r>R}=\\mu_0 I/(2\\pi r)"
  ],
  "Long solid wire with uniform DC current density. Inside use only enclosed current. For a thin hollow tube the inner field is zero."
 ],
 [
  "Magnetic effects of current",
  "Offset cavity in a current carrying wire",
  [
   "\\vec B=\\tfrac{\\mu_0}{2}\\vec J\\times\\vec d"
  ],
  "Superpose a cylinder of opposite current density in the hole. Parallel axes, d from wire axis to hole axis. Field inside the cavity is uniform."
 ],
 [
  "Magnetic effects of current",
  "Cycloid in crossed electric and magnetic fields",
  [
   "\\vec v_D=\\vec E\\times\\vec B/B^2",
   "\\omega=\\lvert q\\rvert B/m",
   "\\Delta s_D=2\\pi v_D/\\omega"
  ],
  "Uniform perpendicular fields, nonrelativistic particle released from rest. In the drift frame only circular motion remains. Drift direction is independent of charge sign."
 ],
 [
  "Magnetism and matter",
  "Earth field and apparent dip · extension",
  [
   "B_H=B\\cos I,\\quad B_V=B\\sin I",
   "\\tan I'=\\tan I/\\cos\\alpha",
   "B_\\perp=B_H\\tan\\theta"
  ],
  "Vertical plane at angle α to the magnetic meridian. Last relation is the tangent law for an added horizontal field perpendicular to the horizontal Earth field."
 ],
 [
  "Magnetism and matter",
  "Cutting and bending a bar magnet",
  [
   "m=p\\ell",
   "\\quad m_{\\rm half}=m/2",
   "m_{\\rm arc}=m\\,\\frac{2\\sin(\\phi/2)}{\\phi}"
  ],
  "Uniform magnet in the pole model. A lengthwise split halves pole strength, a transverse split halves length. For bending use chord instead of arc length."
 ],
 [
  "Magnetism and matter",
  "Hysteresis loss per cycle",
  [
   "w=\\lvert\\oint H\\,dB\\rvert",
   "\\quad P=fVw",
   "\\chi\\simeq C/(T-\\Theta)"
  ],
  "Loop area gives loss per volume. Soft cores use narrow loops. The Curie–Weiss expression is for the paramagnetic regime above the transition."
 ],
 [
  "Electromagnetic induction",
  "Coupled inductors in parallel",
  [
   "L_{\\rm eq}=\\frac{L_1L_2-M^2}{L_1+L_2-2M}",
   "M=k\\sqrt{L_1L_2}"
  ],
  "Both current references enter dotted terminals. Reverse one winding by changing the sign of M. Use for nonsingular coupling with magnitude of k below one."
 ],
 [
  "Electromagnetic induction",
  "Rod sliding under constant force",
  [
   "m\\dot v=F-B^2l^2v/R",
   "v_\\infty=FR/(Bl)^2",
   "\\quad \\tau=mR/(Bl)^2",
   "v=v_\\infty(1-e^{-t/\\tau})"
  ],
  "From rest on smooth rails, perpendicular uniform field and negligible inductance. At terminal speed the input power becomes Joule heat."
 ],
 [
  "Alternating current",
  "Choke coil versus series resistor",
  [
   "X_L=\\sqrt{(V/I)^2-R^2}",
   "L=X_L/\\omega",
   "\\quad P=I^2R"
  ],
  "RMS quantities and an ideal inductor in series with a resistive load. Coil voltage is in quadrature. Never subtract RMS voltages directly."
 ],
 [
  "Alternating current",
  "RMS of a ramp and rectified sine",
  [
   "I_{\\rm ramp}=I_p/\\sqrt3",
   "I_{\\rm half}=I_p/2",
   "\\quad I_{\\rm full}=I_p/\\sqrt2"
  ],
  "Linear zero-to-peak ramp repeating every period. Half-wave sine is zero for half the period. Full-wave rectification preserves the original square."
 ],
 [
  "Electromagnetic waves",
  "Displacement current between circular plates",
  [
   "I_d=\\epsilon_0 A\\,dE/dt",
   "B_{r<R}=\\mu_0 I_dr/(2\\pi R^2)",
   "B_{r>R}=\\mu_0 I_d/(2\\pi r)"
  ],
  "Uniform field inside ideal vacuum plates of radius R. Apply the Ampère–Maxwell law to the fraction of plate area enclosed."
 ],
 [
  "Electromagnetic waves",
  "Radio horizon and antenna length · extension",
  [
   "d=\\sqrt{2Rh_T}+\\sqrt{2Rh_R}",
   "\\ell_{\\rm monopole}\\simeq c/(4f)"
  ],
  "Geometric line of sight for low towers on a spherical Earth, no atmospheric bending. Ground waves follow the surface. Sky waves can return via the ionosphere."
 ],
 [
  "Electromagnetic waves",
  "AM spectrum and envelope · extension",
  [
   "s=A_c(1+\\mu\\cos\\omega_m t)\\cos\\omega_c t",
   "\\mu=\\frac{A_{\\max}-A_{\\min}}{A_{\\max}+A_{\\min}}",
   "f_\\pm=f_c\\pm f_m,\\quad BW=2f_m"
  ],
  "Single tone, conventional AM with carrier. Read envelope extremes only for modulation index up to one. Each sideband amplitude is μ times half the carrier amplitude. FM varies frequency and PM varies phase."
 ],
 [
  "Electromagnetic waves",
  "Communication channel capacity by spacing · extension",
  [
   "B=f_H-f_L",
   "\\quad N=\\lfloor B_{\\rm total}/B_{\\rm channel}\\rfloor",
   "P_{\\rm rad}\\propto(\\ell/\\lambda)^2"
  ],
  "Count non-overlapping equal channels with no guard bands. Last scaling is for a short antenna at fixed current. A transducer converts the signal, a repeater receives and retransmits it."
 ],
 [
  "Ray optics and instruments",
  "Back silvered glass mirror",
  [
   "d_{\\rm eff}=t/n",
   "\\quad x_i=x+2t/n",
   "D_{\\rm object,image}=2(x+t/n)"
  ],
  "Object in air distance x in front of the glass. Image distance measured behind front face. Near normal viewing, ignore weak front reflection."
 ],
 [
  "Ray optics and instruments",
  "Apparent velocity through a plane boundary",
  [
   "z'=z\\,n_o/n_s",
   "v'_{\\rm rel}=(n_o/n_s)v_s-v_o"
  ],
  "Fixed interface, observer medium index nₒ and source medium index nₛ. Use signed normal velocities in a common frame and paraxial viewing."
 ],
 [
  "Ray optics and instruments",
  "Multiple plane parallel slabs",
  [
   "\\Delta z=\\sum_i t_i(1-n_0/n_i)",
   "\\Delta_\\perp=\\sum_i t_i\\frac{\\sin(i_0-r_i)}{\\cos r_i}"
  ],
  "First result for normal apparent depth. Second for lateral shift of an oblique ray with the same outside medium. Use n₀ sin i₀ = nᵢ sin rᵢ."
 ],
 [
  "Ray optics and instruments",
  "Lens with a silvered rear face",
  [
   "P_{\\rm eq}=2P_L+P_M",
   "P_M=-2/R_2",
   "\\quad P_{\\rm eq}=2(n-1)/R_1-2n/R_2"
  ],
  "Thin lens in air. Radii positive for centres to the right of incident light travelling right. Positive equivalent power means convergence on return. Plane rear face doubles lens power."
 ],
 [
  "Ray optics and instruments",
  "Two plane mirrors at a wedge angle",
  [
   "m=360^\\circ/\\theta",
   "N=m-1\\quad(m\\text{ even integer})",
   "N=m\\quad(m\\text{ odd integer, off bisector})"
  ],
  "Integer m and ideal mirrors. For odd integer m use m−1 on the bisector and m off it. Check visibility for finite mirrors."
 ],
 [
  "Ray optics and instruments",
  "Correcting near and far vision",
  [
   "P_{\\rm myopia}=-1/F",
   "P_{\\rm hyperopia}=1/D-1/N"
  ],
  "In metres with glasses close to the eye. F is the myopic far point distance. Form a virtual image of a book at D at the actual near point N."
 ],
 [
  "Ray optics and instruments",
  "Terrestrial telescope · extension",
  [
   "M=f_o/f_e",
   "\\quad L=f_o+4f_r+f_e"
  ],
  "Normal adjustment. The erecting lens relays a real image from twice its focal length to twice its focal length, adding an inversion."
 ],
 [
  "Wave optics",
  "Resolving a microscope specimen",
  [
   "NA=n\\sin\\alpha",
   "\\quad d_{\\min}\\simeq0.61\\lambda_0/NA"
  ],
  "Rayleigh criterion for two point objects. Use objective half angle and vacuum wavelength. Immersion improves resolution by increasing numerical aperture."
 ],
 [
  "Wave optics",
  "Diffraction grating orders · extension",
  [
   "d\\sin\\theta_m=m\\lambda",
   "\\quad m_{\\max}=\\lfloor d/\\lambda\\rfloor",
   "\\mathcal R=mN"
  ],
  "Normal incidence, N illuminated periods. The equality at 90° is grazing. Resolving power here uses a positive order."
 ],
 [
  "Wave optics",
  "Three polarizers between crossed axes",
  [
   "I=\\tfrac12 I_0\\cos^2\\theta\\sin^2\\theta",
   "I_{\\max}=I_0/8"
  ],
  "Unpolarized input and ideal sheets. Middle axis at θ from the first. Maximum at 45 degrees. Without the middle sheet the output is zero."
 ],
 [
  "Dual nature",
  "Characteristic X rays and Moseley law · extension",
  [
   "h\\nu_{K\\alpha}=E_L-E_K",
   "\\sqrt{\\nu}=a(Z-b)",
   "h\\nu_{K\\alpha}\\simeq10.2(Z-1)^2\\,{\\rm eV}"
  ],
  "Kα fills a K vacancy from L. Last result is a screened hydrogenic estimate. Tube voltage must exceed the excitation threshold."
 ],
 [
  "Dual nature",
  "Photoelectric graph slopes",
  [
   "dV_s/d\\nu=h/e",
   "\\quad dK_{\\max}/d\\nu=h",
   "V_s=(hc/e)(1/\\lambda)-\\phi/e"
  ],
  "Use positive stopping potential magnitude. Plot against reciprocal wavelength for a straight line. Intensity changes saturation current at fixed frequency."
 ],
 [
  "Atoms and nuclei",
  "Radioactive branching · extension",
  [
   "\\lambda=\\lambda_1+\\lambda_2",
   "N=N_0e^{-\\lambda t}",
   "N_i=N_0\\frac{\\lambda_i}{\\lambda}(1-e^{-\\lambda t})"
  ],
  "One parent with competing decay routes and initially absent stable daughters. Add rates. Do not add half lives."
 ],
 [
  "Atoms and nuclei",
  "Counting alpha and beta decays",
  [
   "a=(A_i-A_f)/4",
   "b_--b_+=Z_f-Z_i+2a"
  ],
  "Only alpha and beta emissions assumed. Alpha lowers atomic number by two, beta minus raises it by one. Gamma leaves both numbers unchanged."
 ],
 [
  "Atoms and nuclei",
  "Decay energies using neutral atom masses",
  [
   "Q_\\alpha=(M_P-M_D-M_{\\rm He})c^2",
   "Q_{\\beta^-}=(M_P-M_D)c^2",
   "Q_{\\beta^+}=(M_P-M_D-2m_e)c^2"
  ],
  "Neglect electronic binding corrections. The positron threshold includes two electron masses when using atomic masses."
 ],
 [
  "Atoms and nuclei",
  "Two body decay recoil",
  [
   "p_D=p_\\alpha\\ \\text{in magnitude}",
   "K_\\alpha=Q\\,M_D/(M_D+m_\\alpha)",
   "K_D=Q-K_\\alpha"
  ],
  "Parent at rest, nonrelativistic products and no other emission. The lighter product carries the larger kinetic energy."
 ],
 [
  "Semiconductors and logic",
  "Transistor current gains · extension",
  [
   "I_E=I_C+I_B",
   "\\alpha=I_C/I_E,\\quad\\beta=I_C/I_B",
   "\\beta=\\alpha/(1-\\alpha)"
  ],
  "Use current magnitudes in active operation. Emitter junction forward biased, collector junction reverse biased. Do not assume constant gain in saturation."
 ],
 [
  "Semiconductors and logic",
  "Common emitter amplifier · extension",
  [
   "V_{CE}=V_{CC}-I_CR_C",
   "A_v\\simeq-\\beta_{\\rm ac}R_C/r_{\\rm in}",
   "\\lvert A_p\\rvert\\simeq\\beta_{\\rm ac}\\lvert A_v\\rvert"
  ],
  "Grounded emitter, small signal around active bias, unloaded collector. Negative sign indicates inversion. In switching, cutoff gives high collector voltage."
 ],
 [
  "Semiconductors and logic",
  "Band gap and intrinsic carriers",
  [
   "n_i\\propto T^{3/2}e^{-E_g/(2k_BT)}",
   "\\sigma=e(n\\mu_e+p\\mu_h)"
  ],
  "Approximate constant band gap and effective masses. Donor levels lie just below conduction band. Acceptor levels sit just above valence band."
 ],
 [
  "Semiconductors and logic",
  "Building gates with NAND alone",
  [
   "\\bar A=A\\uparrow A",
   "AB=(A\\uparrow B)\\uparrow(A\\uparrow B)",
   "A+B=(A\\uparrow A)\\uparrow(B\\uparrow B)"
  ],
  "Up arrow means NAND. Tying inputs makes an inverter. For NOR swap AND and OR in the construction."
 ],
 [
  "Semiconductors and logic",
  "Diode logic and transistor inversion",
  [
   "Y_{\\rm pull\\,down}=A+B",
   "\\quad Y_{\\rm pull\\,up}=AB",
   "Y_{\\rm CE}=\\bar A"
  ],
  "Positive logic. For OR connect input anodes to a common output cathode with a pull-down. For AND reverse the diodes and pull up. Assume ideal logic levels."
 ],
 [
  "Experimental skills",
  "Travelling microscope uncertainty",
  [
   "n=t/t'",
   "\\Delta n_{\\max}\\simeq n(\\Delta t/t+\\Delta t'/t')"
  ],
  "For separately specified thickness errors. If one surface reading is shared, propagate from the three original readings to avoid counting the same uncertainty twice."
 ],
 [
  "Newton’s laws and friction",
  "Scale reading in a lift",
  [
   "N=m(g+a_y)",
   "\\quad m_{\\rm display}=N/g"
  ],
  "Take upward acceleration positive. In free fall the reading is zero. If contact would require a negative normal, the person leaves the floor."
 ],
 [
  "Newton’s laws and friction",
  "Moving pulley with two free ends",
  [
   "2y_p=y_1+y_2+\\text{constant}",
   "2v_p=v_1+v_2",
   "\\quad 2a_p=a_1+a_2"
  ],
  "Both ends above the movable pulley, all coordinates measured downward. A light pulley transmits twice the strand tension to its hook."
 ],
 [
  "Circular dynamics",
  "Rigid turntable and slipping radius",
  [
   "f=m r\\sqrt{\\omega^4+\\alpha^2}",
   "r_{\\max}=\\mu_sg/\\sqrt{\\omega^4+\\alpha^2}"
  ],
  "Horizontal table. Friction supplies both radial and tangential acceleration. Their components are perpendicular."
 ],
 [
  "Gravitation",
  "Two masses and the gravitational null",
  [
   "x=\\frac{d\\sqrt{M_1}}{\\sqrt{M_1}+\\sqrt{M_2}}",
   "V=-G(M_1/x+M_2/(d-x))"
  ],
  "Measure from the first mass between the two. Fields cancel nearer the smaller mass. Potential is still negative."
 ],
 [
  "Elasticity and fluid mechanics",
  "Buoyancy at a liquid interface",
  [
   "V_1/V=(\\rho_b-\\rho_2)/(\\rho_1-\\rho_2)",
   "V_2=V-V_1"
  ],
  "Body fully immersed across two immiscible layers, lower liquid denser. Body density lies between them. Ignore capillary forces."
 ],
 [
  "Elasticity and fluid mechanics",
  "Communicating soap bubbles",
  [
   "p_s-p_l=4S(1/r_s-1/r_l)",
   "1/R_{\\rm wall}=\\lvert1/r_s-1/r_l\\rvert"
  ],
  "Equal surface tension and common outside pressure. When connected, gas flows from the smaller bubble into the larger. Second relation is for a shared film."
 ],
 [
  "Elasticity and fluid mechanics",
  "Excess pressure across curved interfaces",
  [
   "\\Delta p=S(1/R_1+1/R_2)",
   "\\Delta p_{\\rm cylinder}=S/R"
  ],
  "One interface, signed principal curvatures. A cylindrical jet has one flat direction. A thin soap film has two surfaces."
 ],
 [
  "Thermal expansion and heat",
  "Water equivalent of a calorimeter",
  [
   "W=mc/c_w",
   "Q=(m_w+W)c_w\\Delta T"
  ],
  "W is a mass of water with the same heat capacity as the vessel. Include both when the vessel and water start at the same temperature."
 ],
 [
  "Thermodynamics",
  "Sudden compression against constant load",
  [
   "nC_V(T_f-T_i)=P_{\\rm ext}(V_i-V_f)",
   "\\frac{T_f}{T_i}=\\frac{1+(\\gamma-1)P_{\\rm ext}/P_i}{\\gamma}"
  ],
  "Insulated ideal gas with constant heat capacities. Final pressure equals the imposed pressure and piston kinetic energy vanishes at the endpoints."
 ],
 [
  "Waves and sound",
  "Tuning fork loading and filing",
  [
   "f_b=\\lvert f-f_{\\rm ref}\\rvert",
   "\\quad f=f_{\\rm ref}\\pm f_b"
  ],
  "Wax at a prong tip lowers its frequency. If a tiny loading reduces beats, the original fork was higher. Filing the tip generally raises frequency."
 ],
 [
  "Waves and sound",
  "String forced by an AC electromagnet",
  [
   "f_{\\rm string}=2f_{\\rm AC}",
   "L=\\frac{n}{4f_{\\rm AC}}\\sqrt{T/\\mu}"
  ],
  "An unbiased magnet attracts soft iron twice per cycle. A current-carrying string in a steady magnetic field instead experiences force at the current frequency."
 ],
 [
  "Electric charge, field and potential",
  "Infinite sheet with a circular hole",
  [
   "E_z=\\frac{\\sigma z}{2\\epsilon_0\\sqrt{R^2+z^2}}"
  ],
  "On the hole axis subtract a uniformly charged disc from a nonconducting sheet. At the centre symmetry gives zero field."
 ],
 [
  "Electric charge, field and potential",
  "Charge in a conducting cavity",
  [
   "Q_{\\rm inner}=-q",
   "\\quad Q_{\\rm outer}=Q_{\\rm metal}+q"
  ],
  "Isolated conductor at electrostatic equilibrium. Draw a Gaussian surface inside the metal. Off-centre charges make the inner density nonuniform."
 ],
 [
  "Capacitance and dielectrics",
  "Dielectric inserted up to an interface",
  [
   "D_{1n}=D_{2n}",
   "\\quad K_1E_{1n}=K_2E_{2n}",
   "E_{1t}=E_{2t}"
  ],
  "No free charge at the interface. Layers perpendicular to the field share displacement. Side by side regions share tangential field."
 ],
 [
  "Current electricity",
  "Drift time and microscopic heating",
  [
   "t_d=L/(I/neA)",
   "\\quad P/V_{\\rm material}=\\vec J\\cdot\\vec E=\\rho J^2"
  ],
  "Uniform ohmic wire. Carrier drift time is much longer than the time for the circuit field to establish. Use magnitudes for electrons."
 ],
 [
  "Magnetic effects of current",
  "Force between a loop and long wire",
  [
   "F=\\frac{\\mu_0 I_1I_2 l}{2\\pi}\\left(\\frac1a-\\frac1b\\right)"
  ],
  "Rectangular loop in the plane of a long straight wire. Parallel sides of length l at distances a and b. Near side decides attraction or repulsion."
 ],
 [
  "Magnetism and matter",
  "Dipole pair along a common axis",
  [
   "U=-\\frac{\\mu_0}{4\\pi}\\frac{2m_1m_2}{r^3}",
   "F_r=-\\frac{\\mu_0}{4\\pi}\\frac{6m_1m_2}{r^4}"
  ],
  "Small parallel axial dipoles. Reverse one moment to reverse the force. Differentiate the interaction energy with respect to separation."
 ],
 [
  "Electromagnetic induction",
  "Inductance of a toroid",
  [
   "L=\\frac{\\mu N^2h}{2\\pi}\\ln(b/a)",
   "L_{\\rm thin}\\simeq\\mu N^2A/(2\\pi r_m)"
  ],
  "Rectangular cross section of height h and radii a,b. Integrate field over the cross section before multiplying by turn count."
 ],
 [
  "Alternating current",
  "LC energy exchange",
  [
   "q=Q_0\\cos\\omega t",
   "\\quad i=-\\omega Q_0\\sin\\omega t",
   "U_E=U_0\\cos^2\\omega t",
   "\\quad U_B=U_0\\sin^2\\omega t"
  ],
  "Initially fully charged ideal circuit, current defined as dq/dt. Energies first become equal at T/8. Peak current occurs at T/4."
 ],
 [
  "Ray optics and instruments",
  "Glass ball in air",
  [
   "f_{\\rm eff}=\\frac{nR}{2(n-1)}",
   "BFL=f_{\\rm eff}-R"
  ],
  "Parallel paraxial rays in air. Apply spherical refraction twice. Measure effective focal length from the centre and back focal length from the exit surface."
 ],
 [
  "Ray optics and instruments",
  "Rotating a plane mirror",
  [
   "\\Delta\\theta_{\\rm reflected}=2\\Delta\\theta_{\\rm mirror}",
   "\\omega_r=2\\omega_m-\\omega_i"
  ],
  "Measure all rotations in the same sense in the plane of incidence. First formula assumes a fixed incident direction."
 ],
 [
  "Wave optics",
  "YDSE with unequal slit intensities",
  [
   "\\mathcal V=\\frac{2\\sqrt r}{1+r}",
   "\\frac{I_{\\min}}{I_{\\max}}=\\left(\\frac{1-\\sqrt r}{1+\\sqrt r}\\right)^2"
  ],
  "r is the single-slit intensity ratio. Use coherent beams in the same polarization. Incomplete cancellation leaves a nonzero minimum."
 ],
 [
  "Dual nature",
  "Photon pressure at oblique incidence",
  [
   "P_{\\rm abs}=I\\cos^2\\theta/c",
   "P_{\\rm mirror}=2I\\cos^2\\theta/c"
  ],
  "Normal force per actual surface area, intensity measured perpendicular to the beam. One cosine comes from projected area and one from momentum."
 ],
 [
  "Atoms and nuclei",
  "Nuclear decay time for a given fraction",
  [
   "t=T_{1/2}\\log_2(N_0/N)",
   "\\tau=1/\\lambda",
   "\\quad A=\\lambda N"
  ],
  "For a single exponential decay use the remaining fraction. If 87.5 percent decays, one eighth remains and three half lives elapsed."
 ],
 [
  "Semiconductors and logic",
  "Rectifier filter ripple · extension",
  [
   "\\Delta V_{\\rm pp}\\simeq I_L/(Cf_{\\rm ripple})",
   "f_{\\rm ripple}=f\\ \\text{or}\\ 2f"
  ],
  "Large smoothing capacitor with nearly constant load current. Half wave replenishes once per cycle, full wave twice. Use only for small ripple."
 ],
 [
  "Units and measurements",
  "Dimensionless quantities and constants",
  [
   "[h]=ML^2T^{-1}",
   "[G]=M^{-1}L^3T^{-2}",
   "[\\epsilon_0]=M^{-1}L^{-3}T^4I^2",
   "[\\mu_0]=MLT^{-2}I^{-2}"
  ],
  "Angle and strain are dimensionless; their numerical units may still matter. Build unfamiliar dimensions from defining laws."
 ],
 [
  "Units and measurements",
  "Independent random uncertainty",
  [
   "s=\\sqrt{\\sum_i(x_i-\\bar x)^2/(N-1)}",
   "u_{\\bar x}=s/\\sqrt N",
   "u_f^2\\simeq\\sum_i(\\partial_i f)^2u_i^2"
  ],
  "Independent random errors only; maximum possible error uses the sum of absolute contributions instead."
 ],
 [
  "Linear motion and vectors",
  "Velocity and acceleration in polar coordinates",
  [
   "\\vec v=\\dot r\\hat r+r\\dot\\theta\\hat\\theta",
   "\\vec a=(\\ddot r-r\\dot\\theta^2)\\hat r+(r\\ddot\\theta+2\\dot r\\dot\\theta)\\hat\\theta"
  ],
  "Plane polar basis rotates. Constant r gives radial and tangential circular acceleration."
 ],
 [
  "Linear motion and vectors",
  "Average speed with unequal time fractions",
  [
   "\\bar v_{\\rm speed}=\\sum_i f_i v_i",
   "\\bar v_{\\rm speed}=1/\\sum_i d_i/v_i"
  ],
  "First uses time fractions f_i, second distance fractions d_i; each set sums to one. Use positive speeds."
 ],
 [
  "Linear motion and vectors",
  "Two vertically launched bodies under the same gravity",
  [
   "y_1-y_2=(y_{10}-y_{20})+(u_1-u_2)t",
   "t_{\\rm meet}=(y_{20}-y_{10})/(u_1-u_2)"
  ],
  "Same launch time and uniform g; gravity cancels in relative motion. Check positive time and that neither has hit ground."
 ],
 [
  "Projectiles and circular motion",
  "Projectile through two points at equal height",
  [
   "v_y(t_1)=-v_y(t_2)",
   "x_2-x_1=2u_x\\sqrt{2(H-h)/g}",
   "x_{\\rm apex}=(x_1+x_2)/2"
  ],
  "Horizontal velocity fixed; H and h measured from launch. Symmetry reduces trajectory calculations."
 ],
 [
  "Projectiles and circular motion",
  "Projectile with an inclined initial velocity and horizontal target displacement",
  [
   "\\tan\\theta=\\frac{u^2\\pm\\sqrt{u^4-g(gX^2+2Yu^2)}}{gX}",
   "u_{\\min}^2=g(Y+\\sqrt{X^2+Y^2})"
  ],
  "Target (X,Y), X positive, no drag. Discriminant decides reachability; minimum speed from double root."
 ],
 [
  "Newton’s laws and friction",
  "Two stacked blocks with force on lower block",
  [
   "a=F/(M+m)",
   "f_{\\rm required}=mF/(M+m)",
   "F_{\\max}=\\mu_s(M+m)g"
  ],
  "Smooth floor, lower mass M and upper mass m. No slip if required friction does not exceed limiting friction."
 ],
 [
  "Newton’s laws and friction",
  "Two stacked blocks with force on upper block",
  [
   "f_{\\rm required}=MF/(M+m)",
   "F_{\\max}=\\mu_s mg(M+m)/M"
  ],
  "Smooth floor, upper mass m, lower M. If force exceeds threshold, use kinetic friction and separate accelerations."
 ],
 [
  "Newton’s laws and friction",
  "Block against vertical wall with angled force",
  [
   "N=F\\cos\\theta",
   "|mg-F\\sin\\theta|\\le\\mu_sF\\cos\\theta"
  ],
  "Angle above horizontal toward wall. Check both possible directions of friction; do not assume friction always upward."
 ],
 [
  "Newton’s laws and friction",
  "Block and wedge on smooth ground with a horizontal applied force",
  [
   "a_x=(F+m g\\sin\\theta\\cos\\theta)/(M+m\\sin^2\\theta)",
   "a_{\\rm rel}=g\\sin\\theta+a_x\\cos\\theta"
  ],
  "Incline rises to right, wedge acceleration a_x to right, F applied right on wedge, relative acceleration positive down slope. Smooth contact and floor."
 ],
 [
  "Newton’s laws and friction",
  "Atwood machine with massive pulley and unequal tensions",
  [
   "a=\\frac{(m_2-m_1)g}{m_1+m_2+I/R^2}",
   "T_2-T_1=Ia/R^2"
  ],
  "No slip of massless string, frictionless axle. m2 descends; use signed acceleration."
 ],
 [
  "Circular dynamics",
  "Horizontal circle with a string through a hole",
  [
   "T=mv^2/r",
   "mr^2\\omega=L",
   "v_2/v_1=r_1/r_2"
  ],
  "Central force only; angular momentum conserved even if radius changes. First formula only at constant radius."
 ],
 [
  "Circular dynamics",
  "Conical pendulum with horizontal radial acceleration",
  [
   "T=mg/\\cos\\theta",
   "\\omega^2=g/(l\\cos\\theta)",
   "h=g/\\omega^2"
  ],
  "h is vertical drop from pivot; no vertical acceleration. Period depends on vertical height."
 ],
 [
  "Work, energy and power",
  "Mechanical energy with moving constraints",
  [
   "W_N=\\int \\vec N\\cdot\\vec v_{\\rm contact}\\,dt",
   "W_{\\rm ext}=\\Delta K+\\Delta U"
  ],
  "Normal force can do work on one body if constraint moves. For an ideal contact internal normal work cancels in the combined system."
 ],
 [
  "Work, energy and power",
  "Spring launch on a rough horizontal surface",
  [
   "v^2=(k/m)(x_0^2-x^2)-2\\mu_k g(x_0-x)",
   "x_{\\rm speed\\,max}=\\mu_k mg/k"
  ],
  "Block slides from compression x0 toward natural length; maximum speed while spring still pushes when spring force equals kinetic friction. Check starting static threshold."
 ],
 [
  "Collisions and momentum",
  "Oblique collision of two smooth spheres",
  [
   "J=(1+e)(u_{1n}-u_{2n})/(1/m_1+1/m_2)",
   "\\Delta K=-\\tfrac12\\mu(1-e^2)(u_{1n}-u_{2n})^2"
  ],
  "Normal along line of centres, relative approach positive, reduced mass mu. Tangential components unchanged in frictionless collision."
 ],
 [
  "Collisions and momentum",
  "Perfectly inelastic oblique collision",
  [
   "\\vec V=\\frac{m_1\\vec u_1+m_2\\vec u_2}{m_1+m_2}",
   "K_{\\rm loss}=\\tfrac12\\frac{m_1m_2}{m_1+m_2}|\\vec u_1-\\vec u_2|^2"
  ],
  "Bodies stick without rotation, or point masses; if an off-centre rigid composite rotates, include its final rotational energy."
 ],
 [
  "Centre of mass and rotation",
  "General centre-of-mass shift after removal",
  [
   "\\vec r_{\\rm rem}=(M\\vec r_{\\rm old}-m\\vec r_{\\rm removed})/(M-m)",
   "I_{\\rm rem,O}=I_{\\rm old,O}-I_{\\rm removed,O}"
  ],
  "Same origin and axis; negative mass technique works for cutouts. Shift axis only after subtraction."
 ],
 [
  "Centre of mass and rotation",
  "Inertia of a uniform triangle and rectangular box",
  [
   "I_{\\rm triangle,base}=Mh^2/6",
   "I_{\\rm triangle,CM,parallel\\,base}=Mh^2/18",
   "I_{\\rm box,x}=M(b^2+c^2)/12"
  ],
  "Thin uniform triangle height h; box edges a,b,c and x axis parallel to a through centre."
 ],
 [
  "Centre of mass and rotation",
  "Inertia of hemisphere and thick spherical shell",
  [
   "I_{\\rm hemisphere,sym}=2MR^2/5",
   "I_{\\rm hollow\\,hemisphere,sym}=2MR^2/3",
   "I_{\\rm thick\\,shell}=\\frac{2M}{5}\\frac{b^5-a^5}{b^3-a^3}"
  ],
  "Solid and thin hollow hemispheres about symmetry axis. Thick uniform spherical shell radii a,b about diameter."
 ],
 [
  "Centre of mass and rotation",
  "Rolling body pulled or pushed at arbitrary height",
  [
   "a=(F+ \\tau/R)/(M+I/R^2)",
   "f=Ma-F",
   "|f|\\le\\mu_s Mg"
  ],
  "Horizontal F positive right, torque tau clockwise about CM positive, flat floor, no vertical applied force. Static friction signed right."
 ],
 [
  "Centre of mass and rotation",
  "Rolling on an accelerating horizontal belt",
  [
   "a_C-R\\alpha=a_b",
   "f=Ma_C",
   "\\alpha=-fR/I",
   "a_C=\\frac{I}{I+MR^2}a_b"
  ],
  "No slip; forward angular acceleration clockwise positive; friction acts at bottom and gives counterclockwise torque if rightward. No other horizontal force."
 ],
 [
  "Centre of mass and rotation",
  "Heat lost while sliding into pure rolling",
  [
   "Q=\\frac12\\frac{Mk}{1+k}(v_0-R\\omega_0)^2",
   "k=I/(MR^2)"
  ],
  "Stationary rough horizontal surface, no other horizontal forces or torques; signed clockwise omega. Works for either sign of initial slip."
 ],
 [
  "Centre of mass and rotation",
  "Rolling up a rough incline without slipping",
  [
   "s_{\\max}=(1+k)v_0^2/(2g\\sin\\theta)",
   "|a|=g\\sin\\theta/(1+k)",
   "f_s=Mg\\sin\\theta\\,k/(1+k)"
  ],
  "Pure rolling, static friction uphill both while ascending and descending, no loss; k=I/MR²."
 ],
 [
  "Centre of mass and rotation",
  "Yo-yo or cylinder descending from a fixed string",
  [
   "a=g/(1+I/(Mr^2))",
   "T=Mg\\,I/(I+Mr^2)",
   "a=r\\alpha"
  ],
  "String unwinds without slip, radius r of axle, CM falls vertically. Distinguish axle radius from outer radius."
 ],
 [
  "Centre of mass and rotation",
  "Impulse at a distance from CM",
  [
   "M\\Delta \\vec v_C=\\vec J",
   "I_C\\Delta\\omega=(\\vec r\\times\\vec J)_z",
   "d_{\\rm percussion}=I_O/(Mh)"
  ],
  "First two apply for a free planar body. Last distance is centre of percussion from fixed pivot O, CM at distance h; impulse perpendicular to pivot-CM line, zero impulsive reaction at pivot."
 ],
 [
  "Gravitation",
  "Tangential impulse to change a circular orbit",
  [
   "v_c=\\sqrt{GM/r}",
   "\\Delta v_{\\rm escape}=(\\sqrt2-1)v_c",
   "a_{\\rm orbit}^{-1}=2/r-v^2/(GM)"
  ],
  "Impulse along orbital motion; last vis-viva relation gives semimajor axis for bound orbit, signed inverse a for unbound."
 ],
 [
  "Gravitation",
  "Potential and field of concentric uniform shells",
  [
   "V(r)=-G\\sum_i M_i/\\max(r,R_i)",
   "g_r=-G\\sum_{R_i<r} M_i/r^2"
  ],
  "Thin concentric shells; field discontinuity at shell, potential continuous."
 ],
 [
  "Gravitation",
  "Gravitational field energy analogy and local orbit period",
  [
   "g=GM/r^2",
   "T=2\\pi\\sqrt{r/g}",
   "T_{\\rm surface}=\\sqrt{3\\pi/(G\\rho)}"
  ],
  "Circular orbit only. Last expression for spherical uniform mean density and orbit just above surface."
 ],
 [
  "Elasticity and fluid mechanics",
  "Terminal speeds for merged droplets",
  [
   "v_t=2r^2(\\rho_s-\\rho_f)g/(9\\eta)",
   "R=N^{1/3}r",
   "v_t'=N^{2/3}v_t"
  ],
  "Stokes regime, same fluid and density, volume conserved; fails at high Reynolds number."
 ],
 [
  "Elasticity and fluid mechanics",
  "Equivalent radius for capillary tubes",
  [
   "Q_i=\\pi r_i^4\\Delta p/(8\\eta l_i)",
   "R_h=8\\eta l/(\\pi r^4)",
   "R_{\\rm series}=\\sum R_i,\\quad R_{\\rm parallel}^{-1}=\\sum R_i^{-1}"
  ],
  "Laminar fully developed Newtonian flow; hydraulic resistance is pressure drop divided by volume flow."
 ],
 [
  "Elasticity and fluid mechanics",
  "Liquid jet force on a fixed plate",
  [
   "F_n=\\rho Av^2\\cos\\theta",
   "F_n=2\\rho Av^2\\cos\\theta"
  ],
  "First for normal velocity removed, second for ideal specular reversal; angle from plate normal, jet area perpendicular to velocity."
 ],
 [
  "Elasticity and fluid mechanics",
  "Submerged body held by a string",
  [
   "T=(\\rho_f-\\rho_b)Vg",
   "T=(\\rho_b-\\rho_f)Vg"
  ],
  "First for a buoyant body tied to bottom, second for dense body suspended from above. Fully immersed, stationary, ignore surface tension."
 ],
 [
  "Elasticity and fluid mechanics",
  "Capillary rise between parallel plates",
  [
   "h=2S\\cos\\theta/(\\rho gd)",
   "h_{\\rm tube}=2S\\cos\\theta/(\\rho gr)"
  ],
  "Wide vertical plates with gap d and negligible second curvature; tube radius r. Sign follows contact angle."
 ],
 [
  "Thermal expansion and heat",
  "Composite free bimetal or constrained rods in series",
  [
   "F=\\frac{\\sum_i\\alpha_iL_i\\Delta T_i}{\\sum_i L_i/(Y_iA_i)}",
   "\\sigma_i=F/A_i"
  ],
  "Straight serial rods confined between rigid supports; F compression magnitude for positive free expansion. Does not describe bending of a free bimetal strip."
 ],
 [
  "Thermal expansion and heat",
  "Thermal resistance with convection",
  [
   "R_{\\rm conv}=1/(hA)",
   "R_{\\rm cond}=L/(kA)",
   "\\dot Q=\\Delta T/\\sum R_i"
  ],
  "Steady one-dimensional heat transfer through layers and surface films. h is heat transfer coefficient, not height."
 ],
 [
  "Thermal expansion and heat",
  "Two bodies cooling together by heat exchange",
  [
   "T_1-T_2=(T_{10}-T_{20})e^{-Kt(1/C_1+1/C_2)}",
   "T_f=(C_1T_{10}+C_2T_{20})/(C_1+C_2)"
  ],
  "Insulated pair with constant heat capacities, linear heat flow K(T1-T2). No phase change."
 ],
 [
  "Thermodynamics",
  "Isothermal versus adiabatic volume expansion ratios",
  [
   "T_2/T_1=(V_1/V_2)^{\\gamma-1}",
   "P_2/P_1=(V_1/V_2)^\\gamma",
   "TV^{\\gamma-1}=\\mathrm{constant}"
  ],
  "Reversible ideal gas adiabat; for isothermal use T constant and PV constant, never combine both paths."
 ],
 [
  "Thermodynamics",
  "Polytropic heat capacity explicit",
  [
   "C_n=C_V+R/(1-n)",
   "Q=\\nu C_n(T_2-T_1)"
  ],
  "Ideal gas, quasistatic PV^n constant, n not 1; n=gamma gives zero heat, n=0 gives Cp. nu is mole count."
 ],
 [
  "Thermodynamics",
  "Entropy change for arbitrary ideal-gas endpoints",
  [
   "\\Delta S=\\nu C_V\\ln(T_2/T_1)+\\nu R\\ln(V_2/V_1)",
   "\\Delta S=\\nu C_P\\ln(T_2/T_1)-\\nu R\\ln(P_2/P_1)"
  ],
  "Constant molar heat capacities. Entropy is a state function even for irreversible paths."
 ],
 [
  "Kinetic theory of gases",
  "Maxwell speed ratios and temperature scaling",
  [
   "v_{\\rm mp}:v_{\\rm mean}:v_{\\rm rms}=\\sqrt2:\\sqrt{8/\\pi}:\\sqrt3",
   "v_{\\rm rms,1}/v_{\\rm rms,2}=\\sqrt{T_1M_2/(T_2M_1)}"
  ],
  "Same ideal gas or different gases with respective molar masses. Never average rms speeds linearly."
 ],
 [
  "Kinetic theory of gases",
  "RMS relative speed of molecules",
  [
   "v_{\\rm rel,rms}^2=3k_BT_1/m_1+3k_BT_2/m_2",
   "v_{\\rm rel,rms}=\\sqrt2\\,v_{\\rm rms}"
  ],
  "Independent isotropic velocities, no bulk drift. Second relation identical gases at same temperature."
 ],
 [
  "Simple harmonic motion",
  "Spring cut and reconnected in parallel",
  [
   "k'=kL/L'",
   "k_{\\rm eq}=kL\\sum_i1/L_i",
   "k_{\\rm eq}=n^2k"
  ],
  "Uniform spring, n equal pieces in parallel for last result. In series the original stiffness returns."
 ],
 [
  "Simple harmonic motion",
  "Physical pendulum equivalent length and minimum period",
  [
   "l_{\\rm eq}=I_O/(Md)=d+k_C^2/d",
   "d_{\\rm opt}=k_C",
   "T_{\\min}=2\\pi\\sqrt{2k_C/g}"
  ],
  "Adjust pivot distance d along allowed axis. Two conjugate distances satisfy d1d2=k_C²."
 ],
 [
  "Simple harmonic motion",
  "Liquid column oscillations in U tube",
  [
   "\\omega=\\sqrt{2g/L}",
   "T=2\\pi\\sqrt{L/(2g)}"
  ],
  "Uniform cross section, liquid total length L, displacement x in one arm causes height difference 2x."
 ],
 [
  "Simple harmonic motion",
  "Pendulum with an electric field along its axis",
  [
   "g_{\\rm eff}=|\\vec g+q\\vec E/m|",
   "T=2\\pi\\sqrt{l/g_{\\rm eff}}"
  ],
  "Uniform field; oscillation about effective gravity direction. If g_eff vanishes there is no restoring torque."
 ],
 [
  "Simple harmonic motion",
  "Spring oscillation on a rough surface · extension",
  [
   "A_{j+1}=A_j-2\\mu_kmg/k",
   "\\Delta E=\\mu_kmg\\,s"
  ],
  "Each half-cycle amplitude falls by a constant for Coulomb friction, not exponential. Stops once spring force cannot exceed static friction."
 ],
 [
  "Waves and sound",
  "Doppler shift from a moving observer and a wall",
  [
   "f_{\\rm direct}=f(c+u)/c",
   "f_{\\rm reflected}=f(c-u)/c",
   "f_b=2fu/c"
  ],
  "Stationary source and wall on opposite sides of observer, observer moves toward source away from wall with speed u, still air."
 ],
 [
  "Waves and sound",
  "Resonance tube using two adjacent lengths",
  [
   "L_{n+1}-L_n=\\lambda/2",
   "v=2f(L_2-L_1)",
   "e=(L_2-3L_1)/2"
  ],
  "Closed pipe, L1 and L2 first two resonance lengths; same end correction e at each. Subtract to remove correction."
 ],
 [
  "Waves and sound",
  "Beats with unequal amplitudes",
  [
   "A_{\\rm env}=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos(2\\pi\\Delta f t+\\delta)}",
   "A_{\\max}=A_1+A_2,\\quad A_{\\min}=|A_1-A_2|"
  ],
  "Initially phased by delta. Minimum is silent only for equal amplitudes."
 ],
 [
  "Waves and sound",
  "Sound speed in a gas mixture",
  [
   "v=\\sqrt{\\gamma_{\\rm mix}RT/M_{\\rm mix}}",
   "M_{\\rm mix}=\\sum_i x_i M_i"
  ],
  "Ideal gas, same equilibrium temperature, use mixture heat capacities for gamma."
 ],
 [
  "Electric charge, field and potential",
  "Field on perpendicular bisector of a finite charged rod",
  [
   "E=2k_e\\lambda\\sin\\theta/a",
   "V=2k_e\\lambda\\ln[(\\sqrt{a^2+l^2}+l)/a]"
  ],
  "Rod length 2l, distance a from midpoint, tan theta=l/a. Potential zero at infinity."
 ],
 [
  "Electric charge, field and potential",
  "Three-dimensional field from potential",
  [
   "\\vec E=-\\nabla V",
   "W_{\\rm field}=q(V_i-V_f)",
   "\\nabla^2V=-\\rho/\\epsilon_0"
  ],
  "Gradient gives direction of fastest potential decrease. Poisson relation is a supplementary derivation tool."
 ],
 [
  "Electric charge, field and potential",
  "Electric dipole field magnitude and direction",
  [
   "E=\\frac{k_ep}{r^3}\\sqrt{1+3\\cos^2\\theta}",
   "E_r=2k_ep\\cos\\theta/r^3",
   "E_\\theta=k_ep\\sin\\theta/r^3"
  ],
  "Far field r much larger than dipole separation. Theta measured from dipole moment."
 ],
 [
  "Capacitance and dielectrics",
  "Isolated capacitors with reversed polarity",
  [
   "V_f=(C_1V_1+C_2V_2)/(C_1+C_2)",
   "\\Delta U=\\frac{C_1C_2}{2(C_1+C_2)}(V_1-V_2)^2"
  ],
  "Use signed voltages measured from common negative terminal. With reversed connection assign negative initial voltage."
 ],
 [
  "Capacitance and dielectrics",
  "Spherical capacitor with layered dielectrics",
  [
   "C^{-1}=\\frac{1}{4\\pi\\epsilon_0}\\sum_i K_i^{-1}(1/r_i-1/r_{i+1})"
  ],
  "Concentric spherical dielectric layers; displacement radial and flux fixed by enclosed free charge."
 ],
 [
  "Capacitance and dielectrics",
  "Electrostatic pressure and energy density",
  [
   "p=\\tfrac12\\epsilon E^2",
   "F=\\tfrac12\\epsilon A V^2/d^2",
   "u_E=\\tfrac12\\epsilon E^2"
  ],
  "Ideal parallel plates filled by linear dielectric; attraction magnitude from field of other plate or energy."
 ],
 [
  "Current electricity",
  "Thevenin reduction of a linear network",
  [
   "V_{\\rm th}=V_{\\rm open}",
   "R_{\\rm th}=V_{\\rm open}/I_{\\rm short}",
   "I_L=V_{\\rm th}/(R_{\\rm th}+R_L)"
  ],
  "Linear circuit; deactivate independent sources for Rth if appropriate. An ideal voltage source becomes short, current source open."
 ],
 [
  "Current electricity",
  "Meter loading correction",
  [
   "R_{\\rm measured}=R_xR_V/(R_x+R_V)",
   "R_{\\rm measured}=R_x+R_A"
  ],
  "First voltmeter across specimen and ammeter before branch; second ammeter inside voltmeter span. Use correct circuit geometry."
 ],
 [
  "Current electricity",
  "Current division and junction potentials",
  [
   "I_i=I\\,G_i/\\sum G_j",
   "V=\\frac{\\sum_i V_i/R_i+I_{\\rm injected}}{\\sum_i1/R_i}"
  ],
  "Parallel branches share voltage. Node rule assumes positive externally injected current into node."
 ],
 [
  "Current electricity",
  "Potentiometer comparison and cell resistance · extension",
  [
   "E_1/E_2=l_1/l_2",
   "r=R(l_{\\rm open}/l_{\\rm loaded}-1)"
  ],
  "Same uniform potential gradient, null method; second uses external load R across cell."
 ],
 [
  "Magnetic effects of current",
  "Magnetic field of current on two concentric arcs",
  [
   "B=\\frac{\\mu_0 I\\phi}{4\\pi}(1/r_1-1/r_2)"
  ],
  "Arcs with opposite current direction, radial connecting wires give zero at centre, phi radians."
 ],
 [
  "Magnetic effects of current",
  "Magnetic force on a bent conductor",
  [
   "\\vec F=I(\\vec r_{\\rm end}-\\vec r_{\\rm start})\\times\\vec B",
   "\\vec F_{\\rm closed}=0"
  ],
  "Uniform magnetic field, steady current. Shape does not matter for net force; closed loop can have torque."
 ],
 [
  "Magnetic effects of current",
  "Time spent by a charged particle inside a field region",
  [
   "t=\\Delta\\phi\\,m/(|q|B)",
   "\\ell_{\\rm arc}=r\\Delta\\phi"
  ],
  "Nonrelativistic perpendicular motion; determine swept angle from entry/exit geometry, not path length divided by initial longitudinal component."
 ],
 [
  "Magnetic effects of current",
  "Force per length between parallel current sheets",
  [
   "B_{\\rm sheet}=\\mu_0 K/2",
   "p=\\mu_0 K_1K_2/2"
  ],
  "Infinite ideal surface currents with parallel directions; same direction attracts. K current per unit width."
 ],
 [
  "Magnetism and matter",
  "Magnetic dipole potential-energy change",
  [
   "W_{\\rm field}=mB(\\cos\\theta_f-\\cos\\theta_i)",
   "W_{\\rm external,slow}=-W_{\\rm field}"
  ],
  "Uniform field, slow rotation for external work. Maximum torque at 90 degrees, stable aligned."
 ],
 [
  "Magnetism and matter",
  "Magnetic materials in a long solenoid",
  [
   "H=nI",
   "B=\\mu_0(H+M)",
   "M=\\chi_m H",
   "B=\\mu_0(1+\\chi_m)nI"
  ],
  "Long solenoid, linear isotropic core, negligible demagnetisation. Ferromagnets need not be linear."
 ],
 [
  "Electromagnetic induction",
  "Motional emf on an arbitrary rotating radius",
  [
   "\\mathcal E=\\tfrac12 B\\omega(r_2^2-r_1^2)",
   "\\mathcal E=\\int(\\vec v\\times\\vec B)\\cdot d\\vec l"
  ],
  "Radial rod rotating around perpendicular B, endpoints radii r1 and r2. Use orientation for sign."
 ],
 [
  "Electromagnetic induction",
  "Sliding rod with capacitor instead of resistor",
  [
   "Q=CBLv",
   "I=CBL a",
   "a=F/(m+CB^2L^2)"
  ],
  "Ideal conducting rails, constant perpendicular B and rail separation L, negligible resistance and inductance; capacitor initially compatible with rod motion."
 ],
 [
  "Electromagnetic induction",
  "Motional emf on a translating loop",
  [
   "\\oint(\\vec v\\times\\vec B)\\cdot d\\vec l=0",
   "\\mathcal E=BLv"
  ],
  "First for rigid translation wholly in uniform static field. Second for one active edge crossing a field boundary with perpendicular geometry."
 ],
 [
  "Electromagnetic induction",
  "Series LR switch-off energy",
  [
   "I=I_0e^{-Rt/L}",
   "U_L(t)=\\tfrac12 LI_0^2e^{-2Rt/L}",
   "Q_{\\rm heat}(0,t)=U_L(0)-U_L(t)"
  ],
  "Closed resistor-inductor discharge path after source disconnected. Current cannot jump under finite voltage."
 ],
 [
  "Alternating current",
  "Maximum power transfer in AC",
  [
   "Z_L=Z_s^*",
   "P_{\\max}=V_{\\rm th,rms}^2/(4R_s)"
  ],
  "Complex conjugate matching for a freely adjustable passive load and positive source resistance; purely resistive load optimum is magnitude of source impedance."
 ],
 [
  "Alternating current",
  "Frequency response of series RLC",
  [
   "I(\\omega)=V/\\sqrt{R^2+(\\omega L-1/(\\omega C))^2}",
   "\\omega_1\\omega_2=\\omega_0^2",
   "V_L/V=Q\\quad(\\omega=\\omega_0)"
  ],
  "Fixed RMS source voltage, half-power angular frequencies omega1,omega2; Q=omega0 L/R. Capacitor voltage also QV at resonance."
 ],
 [
  "Alternating current",
  "Ideal transformer reflected impedance and efficiency",
  [
   "Z_{\\rm in}=(N_p/N_s)^2Z_L",
   "\\eta=V_sI_s\\cos\\phi_s/(V_pI_p\\cos\\phi_p)"
  ],
  "Ideal transformer first, real measured efficiency second; RMS phasors and power factor."
 ],
 [
  "Electromagnetic waves",
  "Electromagnetic wave field and photon rate",
  [
   "I=\\tfrac12c\\epsilon_0 E_0^2",
   "E_{\\rm rms}=\\sqrt{I/(c\\epsilon_0)}",
   "\\dot N=IA/(hf)"
  ],
  "Vacuum sinusoidal plane wave, area perpendicular to beam, monochromatic photons. Do not confuse peak with rms."
 ],
 [
  "Electromagnetic waves",
  "Momentum flux and energy crossing an angled surface",
  [
   "P_{\\rm optical}=IA\\cos\\theta",
   "F_n=IA\\cos^2\\theta/c",
   "F_n=2IA\\cos^2\\theta/c"
  ],
  "Angle from normal; first force for absorption, second for specular reflection. No tangential force on ideal mirror."
 ],
 [
  "Ray optics and instruments",
  "Spherical mirror longitudinal image speed",
  [
   "1/f=1/u+1/v",
   "dv/du=-v^2/u^2",
   "v_{\\rm image}=-(v/u)^2v_{\\rm object}"
  ],
  "Fixed mirror, Cartesian signs and velocities along common axis. Lens instead has positive derivative."
 ],
 [
  "Ray optics and instruments",
  "Equivalent power of two separated thin lenses",
  [
   "P=P_1+P_2-dP_1P_2",
   "BFL=(1-dP_1)/P"
  ],
  "Same surrounding air, parallel incident rays, d separation, BFL measured from second lens. Principal plane shift matters."
 ],
 [
  "Ray optics and instruments",
  "Lens submerged in different media on each side",
  [
   "n_2/v-n_1/u=(n_L-n_1)/R_1+(n_2-n_L)/R_2"
  ],
  "Thin lens, signed Cartesian radii, left and right ambient refractive indices may differ."
 ],
 [
  "Ray optics and instruments",
  "Prism at grazing emergence and incidence",
  [
   "\\sin r_c=1/n_{\\rm rel}",
   "r_1=A-r_c",
   "\\sin i=n_{\\rm rel}\\sin(A-r_c)"
  ],
  "Prism in air or same surrounding medium. Grazing emergence e=90°, check physical refraction and geometry."
 ],
 [
  "Ray optics and instruments",
  "Angular magnification with finite near point",
  [
   "M_{\\rm simple,near}=1+D/f",
   "M_{\\rm simple,\\infty}=D/f",
   "M_{\\rm microscope}=|v_o/u_o|M_e"
  ],
  "Eye close to eyepiece; use actual objective magnification, not approximate tube length if exact distances are supplied."
 ],
 [
  "Wave optics",
  "YDSE fringe spacing on an inclined screen",
  [
   "\\beta_{\\rm screen}\\simeq\\lambda D/(d\\cos\\alpha)"
  ],
  "Screen rotated about an axis parallel to slits through central fringe, alpha from original screen plane. Paraxial local spacing near centre."
 ],
 [
  "Wave optics",
  "Coherent sources with arbitrary initial phase",
  [
   "I=I_1+I_2+2\\sqrt{I_1I_2}\\cos(\\delta_0+2\\pi\\Delta/\\lambda)",
   "\\Delta_{\\rm bright}=(m-\\delta_0/(2\\pi))\\lambda"
  ],
  "Signed path difference consistent with initial phase. Negative amplitude can be represented as pi phase shift."
 ],
 [
  "Wave optics",
  "Thin-film optical path under immersion",
  [
   "2nt\\cos r",
   "n_0\\sin i=n\\sin r",
   "2nt\\cos r=(m+\\tfrac12)\\lambda_0"
  ],
  "Last condition reflected bright with exactly one relative pi reversal; check surrounding indices on both interfaces."
 ],
 [
  "Wave optics",
  "Fresnel biprism and Lloyd mirror · extension",
  [
   "d\\simeq2a(n-1)A",
   "\\beta=\\lambda D/d",
   "\\Delta_{\\rm Lloyd,dark}=m\\lambda"
  ],
  "First biprism two thin prisms of angle A and source distance a. Lloyd mirror has a pi reversal for usual reflection, so zero path is dark."
 ],
 [
  "Dual nature",
  "Photoelectric current with quantum efficiency and geometry",
  [
   "I_s=e\\eta P/(hf)",
   "N_e=I_st/e"
  ],
  "All collected emitted electrons at saturation, optical power actually incident on active surface; above threshold."
 ],
 [
  "Dual nature",
  "de Broglie wavelength with electric and magnetic measurements",
  [
   "\\lambda=h/(|q|Br)",
   "\\lambda=h/\\sqrt{2m|q|V}"
  ],
  "First for perpendicular circular motion in uniform B, second acceleration from rest through potential magnitude V, nonrelativistic."
 ],
 [
  "Atoms and nuclei",
  "Hydrogenic transition wavelength and recoil",
  [
   "E_\\gamma\\simeq\\Delta E-(\\Delta E)^2/(2Mc^2)",
   "p_\\gamma=E_\\gamma/c",
   "K_{\\rm recoil}=p_\\gamma^2/(2M)"
  ],
  "Initially stationary atom, one emitted photon; first is leading recoil correction. Use uncorrected transition energy unless asked."
 ],
 [
  "Atoms and nuclei",
  "Number of spectral lines under selected transitions",
  [
   "N_{\\rm all}=n(n-1)/2",
   "N_{\\rm consecutive}=n-k"
  ],
  "First maximum distinct possible pairs among n levels in an ensemble; second is count of consecutive downward transitions from n to k, not number of photons in every cascade."
 ],
 [
  "Atoms and nuclei",
  "Binding energy and atomic mass conversion",
  [
   "B=[Zm_H+(A-Z)m_n-M_{\\rm atom}]c^2",
   "1\\,{\\rm u}\\,c^2\\simeq931.5\\,{\\rm MeV}"
  ],
  "Neutral atomic masses, neglect electronic binding. Use hydrogen atom mass instead of proton mass."
 ],
 [
  "Semiconductors and logic",
  "Diode load line with exponential small-signal resistance",
  [
   "I=I_s(e^{V_D/(\\eta V_T)}-1)",
   "V_T=k_BT/e",
   "r_d=\\eta V_T/(I+I_s)"
  ],
  "Shockley model, forward operating point; dynamic resistance is slope inverse, not DC ratio V/I."
 ],
 [
  "Semiconductors and logic",
  "Zener regulator power and series resistor limits",
  [
   "I_Z=(V_s-V_Z)/R_s-V_Z/R_L",
   "P_Z=V_ZI_Z",
   "I_{Z,\\max}=P_{Z,\\max}/V_Z"
  ],
  "Regulation requires current between knee and rated maximum. Check extremes of supply and load."
 ],
 [
  "Semiconductors and logic",
  "XOR and XNOR truth from Boolean algebra",
  [
   "A\\oplus B=\\bar AB+A\\bar B",
   "\\overline{A\\oplus B}=AB+\\bar A\\bar B"
  ],
  "XOR means exactly one input high for two inputs; XNOR means equal. Supplementary Boolean manipulation."
 ],
 [
  "Experimental skills",
  "Resonance tube speed uncertainty",
  [
   "\\Delta v/v\\simeq\\Delta f/f+(\\Delta L_1+\\Delta L_2)/|L_2-L_1|"
  ],
  "Maximum propagated error for two lengths and one frequency; use correlated reading errors carefully."
 ],
 [
  "Experimental skills",
  "Searle wire Young modulus and slope",
  [
   "Y=4FL/(\\pi d^2\\Delta L)",
   "Y=4L/(\\pi d^2s),\\quad s=d(\\Delta L)/dF"
  ],
  "Compare test wire to reference wire; slope of extension against load force. If load is mass multiply by g."
 ],
 [
  "Experimental skills",
  "Meter bridge end correction",
  [
   "X/R=(l+e_1)/(100-l+e_2)",
   "\\rho=XA/L"
  ],
  "Length in cm for first relation, same units for corrections. Interchange arms to reduce unequal end errors; use SI for resistivity."
 ],
 [
  "Experimental skills",
  "Pendulum length from T squared graph",
  [
   "T^2=(4\\pi^2/g)(l+r)",
   "g=4\\pi^2/\\text{slope}"
  ],
  "If l is string length and r bob radius, use effective length to bob centre. Nonzero intercept can diagnose length offset."
 ]
];

// Chapter, kind, title, prompt, method, worked answer, caveat, optional second approach.
const physicsMethods = [
  ["Units and measurements","Method","Read the area before the scale","What physical quantity does the area under a force versus time-squared graph have the same dimensions as?","Horizontal differential $d(t^2)$ ka dimension $T^2$ hai. Usko force ke dimension se multiply karo.","$[F]T^2=(MLT^{-2})T^2=ML$, yaani mass times length ke dimensions.","Area impulse nahi hai. Impulse ke liye horizontal differential $dt$ chahiye."],
  ["Units and measurements","Method","Angular uncertainty at a maximum","A device reads $90^\\circ\\pm1^\\circ$. Estimate the largest absolute error in its sine.","Peak par slope zero hai. Dono ends par sine equal hai, so centre se drop nikalo.","$1-\\cos(\\pi/180)\\simeq(\\pi/180)^2/2=1.52\\times10^{-4}$.","Zero derivative se error exactly zero conclude mat karo.","Half-angle identity se exact maximum drop $2\\sin^2(\\pi/360)$ hai."],
  ["Units and measurements","Method","Units hidden inside a function","For displacement $x=Ae^{-bt^2}\\cos(ct+d)$, what are the units of all four constants?","Exponential aur trigonometric function ka poora argument dimensionless rakho. Bahar bache factor se displacement ki unit milegi.","$bt^2$ se $b$ ki unit $\\mathrm{s^{-2}}$ hai. $c$ ki $\\mathrm{rad/s}$, $d$ ki radian aur $A$ ki metre hai.","$b$ ko har decay law mein inverse time mat maano. Logarithm mein bhi $\\ln(t/t_0)$ jaisa ratio chahiye."],
  ["Linear motion and vectors","Method","Two stopping tests","A driver stops in 15 m at 10 m/s and 50 m at 20 m/s. Assuming the same reaction time and constant braking deceleration, find both.","Stopping distance ko speed se divide karo. $D/u$ versus $u$ ki line ka intercept reaction time hai.","$1.5=t_r+5/b$ aur $2.5=t_r+10/b$. Isliye $b=5$ m/s² aur $t_r=0.5$ s.","$D/u$ total stopping time nahi hai. Braking phase mein speed girti hai.","Second distance se twice the first subtract karo. $20=100/b$ se reaction term directly eliminate hota hai."],
  ["Linear motion and vectors","Method","Read velocity from a position law","A particle moves along positive x with $v=2\\sqrt{x}$ in SI. How long does it take to move from 1 m to 9 m?","Time ke liye small interval $dx$ ko local speed se divide karo.","$t=\\int_1^9 dx/(2\\sqrt{x})=[\\sqrt{x}]_1^9=2$ s.","Endpoint speeds ka arithmetic mean tabhi lagao jab constant acceleration establish ho.","$v^2=4x$ se $a=2$ m/s². Speeds 2 aur 6 m/s hain, so $t=(6-2)/2=2$ s."],
  ["Linear motion and vectors","Method","Same impulse at different times","A cart starts at rest. A $2\\,\\mathrm{m/s^2}$ pulse acts for the first or last second of a 4 s run. How far does it travel in each case?","Har case mein pulse se $2\\,\\mathrm{m/s}$ milta hai. Velocity graph mein pulse ka triangle aur baad ka rectangle jodo.","Early pulse mein $1+2(3)=7$ m. Late pulse mein pehle 3 s rest hai, phir sirf 1 m.","Same final velocity se same displacement conclude mat karo.","Pulse ka midpoint $\\bar t$ lo. Uniform pulse ke liye $s=\\Delta v(4-\\bar t)$, jahan $\\bar t=0.5$ ya $3.5$ s hai."],
  ["Projectiles and circular motion","Method","Width of the trajectory above a fence","A projectile has a horizontal range of 80 m and maximum height 20 m over level ground. Over what horizontal interval is it at least 15 m high?","Range ke midpoint ke around parabola symmetric hai. Fractional height ko vertex form mein rakho.","$15/20=1-[(x-40)/40]^2$ se $x=20,60$ m. Required interval $[20,60]$ m hai.","Width 40 m hai, arc length nahi. Air resistance neglect kiya hai."],
  ["Projectiles and circular motion","Method","Average acceleration over a quarter-turn","A runner moves uniformly at 5 m/s on a track of radius 10 m. Find the magnitude of average acceleration for a quarter-circle.","Initial aur final velocities perpendicular hain. Unka vector difference travel time se divide karo.","$\\Delta t=5\\pi/5=\\pi$ s. $\\lvert\\Delta\\vec v\\rvert=5\\sqrt2$ m/s se answer $5\\sqrt2/\\pi$ m/s² hai.","Instantaneous acceleration $25/10$ m/s² hai. Is magnitude ka average vector average se alag hai."],
  ["Projectiles and circular motion","Method","Two angles for the same elevated target","A projectile fired at $10\\sqrt2$ m/s must pass through $(10,5)$ m. Find both launch angles for $g=10\\,\\mathrm{m/s^2}$ without drag.","$t=\\tan\\theta$ rakho. Trajectory mein $\\sec^2\\theta=1+t^2$ daal kar $5=10t-2.5(1+t^2)$ solve karo.","$t^2-4t+3=0$ se $t=1,3$ mile. Angles $45^\\circ$ aur $71.6^\\circ$ hain.","Elevated point ke liye dono launch angles complementary hona zaroori nahi hai."],
  ["Newton’s laws and friction","Method","Read the movable pulley constraint","A light movable pulley supports a 3 kg load. One end of its ideal rope is fixed overhead. The free end accelerates upward at 4 m/s². Find the pull for $g=10$ m/s².","Dono vertical supporting lengths ko count karo. Free end ka upward displacement load ke displacement ka twice hai.","Load upward $2$ m/s² se accelerate karta hai. $2T-30=3(2)$ se pull $T=18$ N.","Free end directly upward ja raha hai. Beech mein fixed redirecting pulley lagao toh direction dobara set karo."],
  ["Newton’s laws and friction","Method","A mass on a smooth moving wedge","A smooth plane rises to the right at 37°. What horizontal acceleration keeps a block stationary relative to it? Take $g=10$ m/s² and $\\tan37^\\circ=3/4$.","Block ka downhill tendency left hai. Pseudo force right chahiye, so wedge left accelerate karo.","$ma\\cos37^\\circ=mg\\sin37^\\circ$ se $a=7.5$ m/s² left.","Pseudo force ko ground frame mein add mat karo.","Ground frame mein normal ka vertical component $mg$ aur left component $ma$ hai. Components divide karne par same result milega."],
  ["Circular dynamics","Method","Find where the string goes slack","A bob starts at the bottom of a vertical circle of radius $R$ with speed $2\\sqrt{gR}$. At what angle from the bottom does the string slacken?","Taut motion ke dauran energy se speed eliminate karo. Pehla zero of tension dhoondo.","$v^2=gR(2+2\\cos\\theta)$ aur $T=mg(2+3\\cos\\theta)$. Isliye $\\theta=\\cos^{-1}(-2/3)$, jahan $v^2=2gR/3$.","Zero speed aur zero tension different events hain. Slack hone ke baad circular equation apply nahi hogi."],
  ["Circular dynamics","Method","Two conical pendulums share a level","Two conical pendulums hang from the same point with bobs at the same horizontal level. Their orbit radii are 0.3 m and 0.6 m. Find their speed and period ratios.","Vertical drop $h$ common hai. Force components divide karke $\\omega^2=g/h$ lo.","Dono angular speeds equal hain. $v=\\omega r$ se $v_1:v_2=1:2$ aur periods $1:1$ hain.","Common height ka reference suspension point hai. String lengths different hongi."],
  ["Circular dynamics","Method","How much braking is left in a turn?","A car turns at 10 m/s on a level bend of radius 25 m. If $\\mu_s=0.5$ and $g=10\\,\\mathrm{m/s^2}$, what maximum braking acceleration is possible now?","Pehle inward demand $v^2/r$ ko total available friction per mass se compare karo. Bacha hua tangential component Pythagoras se niklega.","Inward acceleration $4\\,\\mathrm{m/s^2}$ hai. Total limit 5 hai, toh braking limit $\\sqrt{25-16}=3\\,\\mathrm{m/s^2}$ hai.","$5-4=1$ galat hai. Ye instantaneous limit hai, speed girte hi limit badlegi."],
  ["Work, energy and power","Method","Pull a chain onto a table","A 6 m uniform chain of mass 12 kg lies on a smooth table with 2 m hanging over its edge. How much work brings it entirely onto the table from rest to rest? Take $g=10$ m/s².","Sirf hanging part ka centre of mass rise karta hai. Mass fraction hanging length fraction hai.","Hanging mass $12(2/6)=4$ kg, centre $1$ m neeche. Work $4(10)(1)=40$ J.","Har link 2 m rise nahi karta. Flat part ki gravitational energy unchanged hai.","Hanging length $x$ par slow pull $20x$ N hai. Work $\\int_0^2 20x\\,dx=40$ J."],
  ["Work, energy and power","Method","Net work from a curved graph","A 2 kg particle moves from $x=0$ to $3$ m under the sole force $F=6x-2x^2$ in SI. Initial speed is 1 m/s along +x. Find final speed.","Force graph ke neeche ka signed area kinetic energy change hai.","$W=[3x^2-2x^3/3]_0^3=9$ J. Initial energy 1 J se final 10 J, so speed $\\sqrt{10}$ m/s.","Force endpoints par zero hai par beech ka area positive hai. Trapezium rule exact nahi hai."],
  ["Collisions and momentum","Method","Elastic collision through an intermediate mass","A moving mass $m$ hits a resting block $M$ which then hits a resting block $4m$. Which $M$ maximises the speed delivered in these two head-on elastic impacts?","Har collision ka velocity transfer factor multiply karo. $z=M/m$ ke terms mein denominator minimise karo.","$v_{4m}/u=4z/[(1+z)(4+z)]=4/(5+z+4/z)$. AM–GM se $z=2$, so $M=2m$, speed $4u/9$.","Target ki first impact ke just baad wali speed hai. Later collisions count nahi kiye."],
  ["Collisions and momentum","Method","Turn a bouncing ball into components","A ball hits a smooth fixed horizontal floor with horizontal speed 3 m/s and downward speed 4 m/s. If $e=0.5$, what fraction of kinetic energy is lost?","Rebound par sirf vertical velocity reverse aur scale hoti hai.","Final speed squared $3^2+2^2=13$. Loss fraction $1-13/25=12/25$.","Complete kinetic energy ko $e^2$ se multiply karna normal impact par hi valid hai.","Loss sirf normal part se hai, so fraction $(1-e^2)4^2/5^2=12/25$."],
  ["Collisions and momentum","Method","Reconstruct both velocities after impact","A 2 kg cart at 6 m/s hits a stationary 1 kg cart head-on. For $e=1/2$, what are the final velocities?","CM speed $12/3=4$ m/s hai. CM frame mein initial speeds ke signed values $+2$ aur $-4$ hain.","$-e$ se multiply karne par $-1,+2$ mile. Lab mein $4$ add karo, toh respectively 3 aur 6 m/s milte hain.","Heavier cart ka lab velocity reverse hona zaroori nahi hai.","Momentum se $2v_1+v_2=12$ aur restitution se $v_2-v_1=3$ solve karo."],
  ["Centre of mass and rotation","Method","Centre of mass of a tapered rod","A thin rod from 0 to $L$ has linear density $\\lambda=kx$. Where is its centre of mass?","Local mass element $kx\\,dx$ lo. Total moment ko total mass se divide karo.","$M=kL^2/2$ aur $\\int x\\,dm=kL^3/3$, so $x_C=2L/3$ from the thin end.","Linearly varying density ke liye midpoint answer nahi hai.","Density graph triangle hai. Uske vertices ki x-coordinates $0,L,L$ ka mean $2L/3$ hai."],
  ["Centre of mass and rotation","Method","Rotation with a moving mass","Two identical beads slide from radius $2r$ to $r$ on a light rotating rod. No external axial torque acts. If initial angular speed is $\\omega$, find the final angular speed and rotational energy ratio.","Radius half hone par inertia quarter hota hai. Angular momentum fixed rakho.","$I_f=I_i/4$ so $\\omega_f=4\\omega$. $K_{\\rm rot}=L_z^2/(2I)$ se $K_f/K_i=4$.","Rotational energy increase inward pulling work se aa sakti hai. Total kinetic energy mein radial motion bhi ho sakta hai."],
  ["Centre of mass and rotation","Method","Initial acceleration of a released rod","A uniform horizontal rod of length $L$ is hinged at one end and released from rest. Find the initial acceleration of its free end.","Hinge about gravity ka torque lo. Initial angular speed zero hai, so radial acceleration zero hai.","$MgL/2=(ML^2/3)\\alpha$ gives $\\alpha=3g/(2L)$. Tip acceleration $3g/2$ downward hai.","Free end ka acceleration centre of mass se double hai. Rod free fall mein nahi hai, hinge force present hai."],
  ["Centre of mass and rotation","Method","A hole tangent to the rim","A uniform disc of original mass $M$ and radius $R$ loses a circular piece of radius $R/2$ internally tangent to its rim. Find inertia about the original central normal.","Removed disc ka mass area ratio se $M/4$ hai aur offset $R/2$ hai. Apne centre se inertia ko original axis par shift karo.","Removed inertia $(M/4)(R^2/8+R^2/4)=3MR^2/32$ hai. Remainder ka $I=13MR^2/32$.","Bache part ka centre of mass original centre se shift hota hai. Axis ka wording check karo."],
  ["Gravitation","Method","Synchronous radius from surface gravity","A planet has radius $R$ and gravitational surface acceleration $g=GM/R^2$ ignoring rotation. Its rotation period is $16\\pi\\sqrt{R/g}$. Find the altitude of a stationary satellite.","Equatorial circular orbit mein prograde orbital period ko spin period se match karo. $GM=gR^2$ substitute karo.","$r^3=gR^2(T/2\\pi)^2=64R^3$. Orbital radius $4R$, altitude $3R$ hai.","Sirf period match karne se inclined orbit par satellite fixed nahi dikhega."],
  ["Gravitation","Method","Escape from two identical planets","Two fixed spheres each have mass $M$ and radius $R$, with centres $6R$ apart. Find the minimum speed at their midpoint for escape perpendicular to the line of centres.","Midpoint par net force zero hai par potentials add hote hain. Perpendicular symmetry line par potential smoothly zero ki taraf badhta hai.","$V=-2GM/(3R)$. $u^2/2+V=0$ se $u=\\sqrt{4GM/(3R)}$.","Zero gravitational field ka matlab zero binding energy nahi hai. Dono sources fixed maane hain."],
  ["Gravitation","Method","Speed inside a hollow shell","A particle falls from rest at $2R$ towards the centre of a fixed thin uniform spherical shell of mass $M$ and radius $R$. It enters through a tiny hole. Find its speed at the centre.","Hole ka effect negligible lo. Surface tak potential $-GM/(2R)$ se $-GM/R$ ho jaata hai. Shell ke andar potential constant hai.","Per unit mass energy balance se $v^2/2=GM/(2R)$. Centre par speed $\\sqrt{GM/R}$ hai.","Andar gravitational field zero hai. Particle surface par mili speed se aage badhta hai."],
  ["Elasticity and fluid mechanics","Method","Pressure at the bottom of a U-tube","Water fills a U-tube. A 12 cm column of oil of density 0.75 times that of water floats on the left. Both arms are open. How far apart are the free surfaces vertically?","Oil–water interface ki horizontal level par connected water ka pressure equal karo.","Opposite water column above that level $=0.75(12)=9$ cm. Oil surface $12-9=3$ cm higher hai.","Equal level rule same connected stationary fluid mein lagta hai. Capillary pressure neglect karo."],
  ["Elasticity and fluid mechanics","Method","Capillary rise with a tilted tube","Water rises 3 cm vertically in a long capillary. The same tube is inclined at 30° above horizontal. Find the length of water column above the reservoir level.","Capillary pressure vertical hydrostatic head fix karta hai. Tube ke along length ka vertical projection lo.","$\\ell\\sin30^\\circ=3$ cm, so $\\ell=6$ cm. Vertical rise ab bhi 3 cm hai.","Contact angle aur radius same rakho. Short tube mein meniscus top tak pahunch sakta hai."],
  ["Elasticity and fluid mechanics","Method","A droplet merges and settles","Eight identical spherical droplets fall at terminal speed $v$ in a viscous liquid. If they merge without volume loss, find the new terminal speed in the Stokes regime.","Volume se new radius nikalo. Terminal speed radius squared ke proportional hai.","$R^3=8r^3$ se $R=2r$, hence $v'_t=4v$.","Merge ke turant baad ki speed aur final terminal speed alag ho sakti hain. Dono sizes par small Reynolds number chahiye.","Net downward force eightfold hai. Drag coefficient $6\\pi\\eta R$ double hai, so balance ke liye speed fourfold chahiye."],
  ["Thermal expansion and heat","Method","Cooling with an unknown room temperature","Under Newton cooling, a body reads 80, 60 and 48 °C at equal time intervals. What is the constant room temperature?","Equal intervals mein temperature excess same factor se multiply hota hai. Consecutive drops ka ratio bhi wahi factor hai.","$q=12/20=0.6$. $60-T_s=0.6(80-T_s)$ se $T_s=30^\\circ\\mathrm C$.","Constant thermal time scale assume karo. Absolute temperatures ka ratio $60/80$ use mat karo.","Middle excess geometric mean hai. $(60-T_s)^2=(80-T_s)(48-T_s)$ solve karo."],
  ["Thermal expansion and heat","Method","Changing heat capacity","A 2 kg block has specific heat $c(T)=400+2T$ in SI with $T$ in kelvin. Find heat for warming from 300 to 350 K without phase change.","Specific heat linear hai. Endpoint values ka mean poore interval ka exact average hai.","$c_i=1000,c_f=1100$ J/(kg K). $Q=2(1050)(50)=105000$ J.","Nonlinear $c(T)$ par endpoint average generally exact nahi hai.","$Q=2[400T+T^2]_{300}^{350}$ se bhi $105$ kJ milta hai."],
  ["Thermal expansion and heat","Method","Split heat flow through parallel slabs","Thermal resistances of 2 and 3 K/W are in parallel on the 100°C side. A 0.8 K/W slab connects their junction to 20°C. Find both steady branch currents with no other heat loss.","Parallel equivalent $6/5=1.2$ K/W hai. Series slab jodne par total resistance 2 K/W aur total heat current 40 W hai.","Junction $20+40(0.8)=52$°C par hai. Branches mein 48 K ka drop hai, toh currents 24 W aur 16 W hain.","Parallel branch mein total current mat daalo. Dono currents ka sum last slab ka current hai.","Current ratio inverse resistance se $3:2$ hai. Total 40 W ko seedha us ratio mein baant do."],
  ["Thermodynamics","Method","Pick the steeper curve","One mole of an ideal monatomic gas expands reversibly from volume $V$ to $2V$. Compare final pressures for an isotherm and an adiabat starting at the same pressure $p$.","Initial state common hai. Isothermal exponent 1 aur adiabatic exponent $5/3$ hai.","$p_T=p/2$, $p_S=p/2^{5/3}$. Ratio $p_S/p_T=2^{-2/3}$. Expansion par adiabat neeche hai.","Compression mein ordering reverse hogi. Reversible condition ke bina adiabatic power law use mat karo."],
  ["Thermodynamics","Method","Equal work from two heat engines","Two Carnot engines run in series from 900 K to 300 K, passing all rejected heat to the second engine. What intermediate temperature gives equal work?","Reversible stages mein $Q/T$ ka common magnitude lo. Work respective temperature drops ke proportional hai.","$900-T_m=T_m-300$ se $T_m=600$ K. Efficiencies $1/3$ aur $1/2$ hain.","Equal work ke liye arithmetic mean milta hai. Equal efficiencies ke liye geometric mean aata hai.","Combined efficiency $2/3$ hai. First engine ko initial heat ka $1/3$ work dena hai, so $1-T_m/900=1/3$."],
  ["Thermodynamics","Method","Sudden expansion versus a reversible path","One mole of ideal gas doubles its volume from 10 L at 300 K. Compare the work against a constant 1 bar load with reversible isothermal work at 300 K.","Dono final volumes 20 L hain. First path ke liye load times volume change lo. Second mein gas pressure $RT/V$ integrate karo.","Constant load par $10^5(0.010)=1000$ J. Reversible isothermal par $RT\\ln2\\approx1729$ J.","First path ki final temperature specified nahi hai. Same volume se same final thermodynamic state conclude mat karo."],
  ["Kinetic theory of gases","Method","Compare gases at equal pressure","Helium and nitrogen occupy equal volumes at equal pressure. If vibrational modes are frozen but rotation is active for nitrogen, compare total internal and translational energies.","Equal $pV$ ka matlab equal $nT$ hai. Internal energy ke liye active degrees use karo.","$U_{He}:U_{N_2}=3:5$ aur $K_{tr,He}:K_{tr,N_2}=1:1$. Individual temperatures ki zaroorat nahi.","Total translational energies equal hone se per-molecule kinetic energies equal hona necessary nahi hai."],
  ["Kinetic theory of gases","Method","Mean free path under compression","An ideal hard-sphere gas is compressed to half its volume while absolute temperature doubles. Find the ratios of final to initial mean free path and collision time.","Particle count aur molecular diameter fixed hain. Collision distance inverse number density se scale hoti hai. Mean speed $\\sqrt T$ se scale hoti hai.","$\\lambda_f/\\lambda_i=1/2$. $\\tau_f/\\tau_i=1/(2\\sqrt2)$ kyunki speed factor $\\sqrt2$ hai.","Temperature alone se mean free path decide nahi hoti. Pressure bhi badla hai.","Ideal gas law se pressure fourfold hai. $\\lambda\\propto T/p$ se same half factor aata hai."],
  ["Simple harmonic motion","Method","Start away from the centre","In SHM with $\\omega=4$ rad/s, a particle has $x=3$ cm and $v=-16$ cm/s. Find its state a quarter-period later.","Signed velocity aur displacement ko quarter-turn map mein swap karo, appropriate $\\omega$ factors ke saath.","$x_2=-16/4=-4$ cm aur $v_2=-4(3)=-12$ cm/s. Dono negative hain.","Magnitude-only velocity se future side uniquely nahi milti.","$x(t)=3\\cos4t-4\\sin4t$ cm choose karo. $t=\\pi/8$ s par function aur derivative evaluate karo."],
  ["Simple harmonic motion","Method","A putty impact at equilibrium","A mass $m$ oscillates horizontally with amplitude $A$ on a spring. An identical lump falls vertically and sticks at equilibrium. Find the new amplitude.","Short impact mein horizontal momentum conserve karo. Equilibrium unchanged hai par moving mass doubles.","Old speed $\\omega A$ half ho jaati hai. $\\omega'=\\omega/\\sqrt2$, so $A'=A/\\sqrt2$.","Inelastic impact ke across oscillator energy conserve mat karo. Equilibrium se away strike ho toh position term include karo.","After impact horizontal kinetic energy half hai. Same $k$ par $E\\propto A^2$ se amplitude factor $1/\\sqrt2$ hai."],
  ["Simple harmonic motion","Method","A peg changes half the swing","A pendulum of length $L$ catches a peg directly below its support on one side only, reducing effective length to $L/4$. Find the small-angle period relative to its original $T_0$.","Ek complete oscillation mein long side ka half period aur short side ka half period add karo.","Short pendulum ka period $T_0/2$ hai. Total $T=T_0/2+T_0/4=3T_0/4$.","Dono sides par angles small rehne chahiye. Peg par elastic energy loss aur slack ignore kiya hai."],
  ["Simple harmonic motion","Method","Can a kick reduce the amplitude?","For a 1 kg oscillator with $\\omega=4\\,\\mathrm{rad/s}$, $x=0.3$ m and $v=1.6$ m/s, which impulse minimises the new amplitude?","Fixed position par least possible amplitude $\\lvert x\\rvert$ hai. Iske liye velocity ko exactly zero karo.","$J=-mv=-1.6\\,\\mathrm{N\\,s}$ chahiye. Initial amplitude $\\sqrt{0.3^2+0.4^2}=0.5$ m se 0.3 m ho jaati hai.","Position nonzero hai, toh impulse se oscillation completely stop nahi hogi."],
  ["Waves and sound","Method","Find the vibrating segment","A string fixed at both ends forms five loops at 250 Hz. Its length is 1.5 m and mass 6 g. Find the tension.","Each loop ko half wavelength lo. Frequency aur wavelength se speed nikalo, phir linear density use karo.","$\\lambda=2(1.5)/5=0.6$ m, $v=150$ m/s. Tension $=(0.006/1.5)150^2=90$ N.","Five loops ka matlab six nodes including endpoints. Total mass ko linear density ki jagah mat rakho."],
  ["Waves and sound","Method","Locate the first destructive interference","Two coherent in-phase speakers 3 m apart emit sound of wavelength 0.8 m. On the line joining them, how far from the midpoint is the nearest destructive phase condition?","Midpoint se $x$ move karne par ek distance $x$ badhta aur doosra $x$ ghatta hai. Path difference $2x$ hai.","$2x=\\lambda/2$ se $x=0.20$ m on either side.","Opposite phases ke bawajood unequal amplitudes se intensity zero nahi hoti. Reflection neglect karo."],
  ["Waves and sound","Method","Echo between two walls","A clap between parallel walls gives first-order echoes at 0.4 s and 0.6 s. If sound travels at 340 m/s and the listener is at the source, find wall separation.","Har echo ka travel distance source se wall aur wapas ka hai. Wall distances add karo.","$d_1=340(0.4)/2=68$ m aur $d_2=102$ m, so separation $170$ m.","Dono echoes opposite walls ki single reflections honi chahiye. Higher-order echo ko first reflection assume mat karo."],
  ["Waves and sound","Method","A common harmonic may not exist","An open pipe has fundamental 120 Hz and a stopped pipe has fundamental 80 Hz. What is their lowest common resonance?","Open pipe mein $120n$ allowed hai. Stopped pipe mein $80m$ ke liye $m$ odd chahiye. Equality se $3n=2m$ milta hai.","Smallest pair $n=2,m=3$ hai, toh 240 Hz. Agar stopped pipe ka fundamental 60 Hz hota toh $m=2n$ aata aur koi common resonance nahi hoti.","LCM se milne wali frequency ka harmonic number stopped pipe ke liye odd hona zaroori hai."],
  ["Electric charge, field and potential","Method","Maximise the field on a ring axis","At what positive axial distance is the field of a uniformly charged ring of radius $R$ and charge $Q>0$ largest?","Constant factor hatao. Positive field ka logarithmic derivative lo, phir endpoints se compare karo.","$1/x=3x/(R^2+x^2)$ se $x=R/\\sqrt2$. Centre aur infinity par field zero hai, so maximum $2kQ/(3\\sqrt3 R^2)$ hai.","Potential ka maximum centre par hai. Field ka maximum wahan nahi hai.","$s=x/\\sqrt{R^2+x^2}$ lo. Field $kQs(1-s^2)/R^2$ banega. $1-3s^2=0$ se same location milti hai."],
  ["Electric charge, field and potential","Method","Flux from a corner charge","A point charge $q$ is at one corner of a cube. Find the outward flux through the face opposite that corner along the x direction.","Aise eight cubes jodo ki charge larger cube ke centre par aaye. Har outer face four equal squares mein divide hoti hai.","Large face flux $q/(6\\epsilon_0)$ hai. Required square ko one fourth milta hai, yaani $q/(24\\epsilon_0)$.","Charge se guzarti surface par singular field ko direct Gauss law mein enclosed point ki tarah mat gino."],
  ["Electric charge, field and potential","Method","Flux through a disc without integration","A positive point charge lies one radius above the centre of a disc. What fraction of its total electric flux crosses the disc?","Cone ka half angle $45^\\circ$ hai. Solid angle ko full sphere ke $4\\pi$ se divide karo.","Fraction $(1-1/\\sqrt2)/2\\approx0.1464$ hai. Normal charge se door liya hai.","Flat disc area ko sphere area se directly divide mat karo. Oblique rays aur varying distance matter karte hain."],
  ["Capacitance and dielectrics","Method","A capacitor bridge with zero middle charge","Two series branches of $2,4$ and $3,6$ µF lie across 12 V, listed from positive to negative. A 5 µF capacitor joins their midpoints. Find its charge.","Initially neutral junctions par series voltage fractions compare karo. Proportional capacitances se dono midpoint potentials same aate hain.","Negative terminal se midpoint potentials $12(2/6)=4$ V aur $12(3/9)=4$ V hain. Bridge charge $5(4-4)=0$ µC.","Capacitive division mein voltage inverse capacitance ke proportional hai. Precharged junctions balance badal sakte hain."],
  ["Capacitance and dielectrics","Method","Reverse one charged capacitor","A 3 µF capacitor at 8 V and a 2 µF capacitor at 6 V are connected in opposition through resistance. Find the final voltage and energy lost.","Ek common node par signed charge conserve karo. Initial energies positive hi rahengi.","$V_f=(24-12)/5=2.4$ V in the first capacitor’s polarity. Initial energy $132$ µJ se final $14.4$ µJ subtract karne par $117.6$ µJ loss hai.","Opposite polarity voltage difference ko increase karti hai. External source disconnected hai.","Effective series capacitance $1.2$ µF ko initial mismatch $14$ V ke saath use karo. Loss $\\tfrac12(1.2)(14)^2=117.6$ µJ."],
  ["Capacitance and dielectrics","Method","Pull the plates apart at fixed voltage","A 4 μF parallel plate capacitor stays connected to 10 V as its gap slowly doubles. Find the external work, neglecting fringing and losses.","Capacitance half ho kar 2 μF hai. Charge 40 se 20 μC reh jaata hai. Battery ka signed work pehle nikalo.","$W_{\\rm batt}=-200$ μJ aur field energy change $-100$ μJ hai. Isliye $W_{\\rm ext}=+100$ μJ.","Battery disconnect hoti toh charge fixed hota aur external work $+200$ μJ hota.","Instantaneous attraction $\\varepsilon_0 AV^2/(2x^2)$ ko gap $d$ se $2d$ tak integrate karo. Result $C_iV^2/4$ hai."],
  ["Current electricity","Method","Find current through a shared node","A node is connected to 12 V through 2 Ω, 6 V through 3 Ω and ground through 6 Ω. What is the ground-branch current?","Ek unknown potential $V$ rakho. Har branch ka outgoing current likhkar sum zero karo.","$(V-12)/2+(V-6)/3+V/6=0$. Isse $V=8$ V aur ground current $8/6=4/3$ A hai.","6 V branch mein bhi current node se bahar jaata hai. Higher potential se lower potential tak resistor current follow karo.","Conductance-weighted mean se $V=(12/2+6/3)/(1/2+1/3+1/6)=8$ V."],
  ["Current electricity","Method","Compare bulbs by rated voltage","Two ohmic bulbs rated 60 W and 100 W at 200 V are connected in series across 200 V. Which dissipates more power and in what ratio?","Ratings se $R=V_{\\rm rated}^2/P_{\\rm rated}$ nikalo. Actual series circuit mein current common hai.","$R_{60}/R_{100}=100/60=5/3$. Isliye 60 W bulb zyada power dissipate karta hai. Actual power ratio $5:3$ hai.","Real filament resistance temperature ke saath change hoti hai. Fixed resistance model specified hai.","Series voltage ratio $5:3$ se drops 125 V aur 75 V hain. Same current ke liye power ratio drops ke barabar hai."],
  ["Current electricity","Method","Read a nonlinear operating point","A device has $V=I^2$ in volt and ampere units for $I\\ge0$. It is in series with 1 Ω and an ideal 6 V cell. What power does it absorb?","Loop se $I^2+I=6$ milega. Device characteristic ki valid branch par hi root choose karo.","$(I-2)(I+3)=0$ mein $I=2$ A valid hai. Device par 4 V aur power 8 W hai.","$dV/dI$ small-signal resistance hai. Power ke liye actual $VI$ lo.","Source 12 W deta hai aur resistor $I^2R=4$ W leta hai. Baaki 8 W device mein jaata hai."],
  ["Magnetic effects of current","Method","Zero field between two wires","Very long parallel wires 12 cm apart carry 2 A and 4 A in the same direction. Where on the joining segment is the magnetic field zero?","Dono fields opposite honi chahiye. Long wires ke beech field magnitude ke liye $I/r$ compare karo.","$2/x=4/(12-x)$ se $x=4$ cm from the 2 A wire. Smaller current ke paas null point hai.","Opposite currents ke liye beech mein fields add hote hain. Tab exterior region check karo."],
  ["Magnetic effects of current","Method","Redesign a galvanometer coil","A galvanometer is rewound with twice as many turns of the same wire gauge. Mean turn length, area, field and torsion constant stay fixed. How do its current and voltage sensitivities change?","Current sensitivity turns ke proportional hai. Voltage sensitivity nikalte waqt wire ki length bhi track karo.","$S_I'=2S_I$ aur $G'=2G$. Isliye $S_V'=2S_I/(2G)=S_V$ unchanged hai.","Same wire gauge aur same total wire length alag constraints hain. Added series resistance assume nahi ki hai."],
  ["Magnetic effects of current","Method","Read two mass peaks from their separation","Singly charged ions of equal speed trace semicircles in the same perpendicular magnetic field. Their detector hits are 20 cm and 22 cm from the entrance. Find the heavier to lighter mass ratio.","Same charge magnitude, speed aur field par mass radius ke proportional hai. Har reading diameter hai.","$m_2/m_1=22/20=1.10$. Absolute radius 11 aur 10 cm hain.","Agar same accelerating voltage se rest se launch kiya hota, toh mass ratio $(22/20)^2=1.21$ hota."],
  ["Magnetism and matter","Method","Permanent dipole as a field comparator","A small magnet has period 4 s in a field. Adding a parallel 3 µT field reduces the period to 2 s. Find the original field.","Same magnet aur small angle par $T^2 B$ fixed hai. Added field ko resultant mein include karo.","$16B=4(B+3)$ with fields in µT. Original field $1$ µT hai.","Anti-parallel addition mein resultant magnitude aur new stable orientation dono check karo."],
  ["Magnetism and matter","Method","Magnetisation from the interior field","A linear specimen has relative permeability 1.02 and internal $H=500$ A/m. Find magnetisation and the extra flux density due to magnetisation.","$H$ aur magnetisation ko same units mein compare karo. Total flux density se vacuum contribution subtract karo.","$\\chi_m=0.02$ se $M=10$ A/m aur $\\Delta B=\\mu_0 M\\simeq12.6$ µT hai.","Applied field ko internal field ke equal tabhi lo jab demagnetisation negligible ho."],
  ["Magnetism and matter","Method","Temperature and field change together","A weak ideal paramagnet at 27°C is heated to 127°C as the internal magnetic field strength $H$ doubles. What happens to its magnetisation?","Kelvin mein convert karke field ratio ko inverse temperature ratio se multiply karo.","$M_2/M_1\\simeq2(300/400)=1.5$. Susceptibility initial value ka $3/4$ ho gayi.","Susceptibility ghatti hai lekin magnetisation yahan badhti hai."],
  ["Electromagnetic induction","Method","Square loop changing into a circle","A square wire loop of side 10 cm is reshaped into a circle in 0.50 s. The magnetic field is 0.20 T normal to its plane. Find the magnitude of its average emf.","Wire length conserve karo. Flux change ke liye area difference chahiye.","Circle radius $0.20/\\pi$ m hai. Average emf magnitude $0.20(0.04/\\pi-0.01)/0.50\\simeq1.09$ mV.","Instantaneous emf ke liye shape change ka time law bhi chahiye."],
  ["Electromagnetic induction","Method","Mutual inductance from two series readings","Two linearly coupled coils have equivalent inductances 18 mH in series aiding and 10 mH in series opposing. Find their mutual inductance.","Orientation reverse karne par self terms same aur mutual terms sign change karte hain.","Difference $4M=18-10=8$ mH se $M=2$ mH. Sum se $L_1+L_2=14$ mH hai.","Individual self-inductances in readings se uniquely nahi milti. Coupling geometry unchanged rakho."],
  ["Electromagnetic induction","Method","Heat from changing magnetic flux","The flux through a single closed turn of resistance 4 Ω and negligible self-inductance varies as $\\Phi=0.20t^2$ Wb for $0\\le t\\le3$ s in SI. How much heat is produced?","Flux ka derivative instantaneous emf deta hai. Power ko time ke saath integrate karo.","$\\lvert\\mathcal E\\rvert=0.40t$ V, so $H=\\int_0^3(0.40t)^2/4\\,dt=0.36$ J.","Average emf ko square karoge toh heat underestimate hogi. Constant resistance aur negligible self-inductance lo.","Linear ramp from zero ke liye mean square final square ka one third hai. $H=(1.2)^2(3)/(3\\cdot4)=0.36$ J."],
  ["Electromagnetic induction","Method","Charge before the current decays","In a 2 Ω, 1 H coil, external flux linkage decreases by 0.8 Wb while current rises from 0 to 0.2 A. What charge has passed by then?","Integrated loop equation mein changing current ka term retain karo. Flux linkage mein turns pehle se included hain.","$\\Delta q=(0.8-0.2)/2=0.30$ C. Agar flux ab fixed rahe aur current zero tak decay ho, total 0.40 C hoga.","Current decay ke dauran bhi 0.10 C pass hota hai. End time carefully padho."],
  ["Alternating current","Method","Frequency changes in an RC circuit","A series RC circuit at 50 Hz has $R=30$ Ω and $X_C=40$ Ω across 100 V RMS. What is the current at 100 Hz?","Frequency double hone par capacitive reactance half hogi. Updated phasor triangle banao.","$X_C'=20$ Ω se $Z'=\\sqrt{30^2+20^2}=10\\sqrt{13}$ Ω. Current $10/\\sqrt{13}\\simeq2.77$ A hai.","Current double sirf pure ideal capacitor mein hota. Resistance ki wajah se limit $V/R$ hai."],
  ["Alternating current","Method","Voltage when the inductor current peaks","An ideal inductor of 0.20 H carries $i=3\\sin(100t)$ A. Find its terminal voltage at $t=0$ and at the first current maximum.","Passive convention mein terminal drop $v=L\\,di/dt$ lo. Current ke value se zyada slope important hai.","$v=60\\cos(100t)$ V. Start par $+60$ V aur first current maximum par zero hai.","Self-induced emf ka sign applied terminal voltage se opposite hai.","Reactance $20$ Ω aur peak current 3 A se peak voltage 60 V hai. Voltage current ko quarter cycle lead karta hai."],
  ["Alternating current","Method","A zero average still heats a wire","Current is +3 A for a third of a cycle and −1.5 A for the rest. Find the mean power in 4 Ω.","Average current zero hai. Heating ke liye square karke time-weighted average lo.","$\\langle I^2\\rangle=9/3+2(2.25)/3=4.5$ in square amperes. Mean power $4(4.5)=18$ W hai.","Peak divided by $\\sqrt2$ sirf pure sinusoidal current ke liye use karo.","Alag power levels 36 aur 9 W hain. Weighted mean $36/3+2(9)/3=18$ W hai."],
  ["Electromagnetic waves","Method","Read the spectrum from a phase","A vacuum wave has phase $5\\pi\\times10^6x-\\omega t$ in SI. Find its wavelength, frequency and angular frequency.","Spatial coefficient wave number hai. Wavelength se frequency nikalo, phir radians per second mein convert karo.","$\\lambda=4\\times10^{-7}$ m, $f=7.5\\times10^{14}$ Hz aur $\\omega=1.5\\pi\\times10^{15}$ rad/s hai.","Wave number $2\\pi/\\lambda$ hai. Sirf reciprocal lene se $2\\pi$ ka error aayega.","Direct $\\omega=ck$ se angular frequency lo. Phir $f=\\omega/(2\\pi)$."],
  ["Electromagnetic waves","Method","Intercepted power on a tilted sheet","A plane wave of intensity 600 W/m² strikes a fully absorbing 0.20 m² sheet at 60° to its normal for 5 s. Find the absorbed energy.","Incident beam ke perpendicular area projection lo. Energy ke liye projected area ko intensity aur duration se multiply karo.","Effective area $0.20\\cos60^\\circ=0.10$ m² hai. Power 60 W aur absorbed energy 300 J hai.","Whole sheet illuminated hai. Surface se angle mile toh normal angle mein badlo. Pressure ke normal component ka extra cosine energy mein mat lagao."],
  ["Electromagnetic waves","Method","Field strength at a distant receiver","An isotropic source radiates 100 W in vacuum. Find the RMS electric field 10 m away in the far field. Use vacuum impedance $120\\pi$ Ω.","Power ko sphere ke area par spread karo. Local plane wave ke liye $E_{\\rm rms}^2=I Z_0$ use karo.","$I=100/(4\\pi\\,10^2)=1/(4\\pi)$ W/m². Isliye $E_{\\rm rms}=\\sqrt{30}\\approx5.48$ V/m.","Intensity inverse square hai, field amplitude inverse distance hai. RMS ke liye peak field wala factor 2 mat lagao."],
  ["Ray optics and instruments","Method","Two positive lenses with a virtual object","An object lies 15 cm to the left of a 10 cm focal-length converging lens. A second converging lens of focal length 20 cm is 10 cm to its right. Locate the final image.","Har lens ka origin alag rakho. First image ki intended location se second object distance ka sign decide karo.","$u_1=-15$ cm se $v_1=30$ cm. $u_2=30-10=20$ cm, so $1/v_2=1/20+1/20$. Image second lens ke 10 cm right par hai.","First image form hone se pehle second lens milta hai. $u_2$ negative lene se parallel rays ka galat answer aayega."],
  ["Ray optics and instruments","Method","Reverse a prism ray","A ray through a prism of angle 60° has incidence 45° and emergence 55°. Find the deviation and the incidence angle for the reverse path.","Optical reversibility se external angles exchange karo. Prism angle unchanged hai.","$\\delta=45^\\circ+55^\\circ-60^\\circ=40^\\circ$. Reverse path mein incidence $55^\\circ$ aur deviation phir $40^\\circ$ hai.","Equal deviations ka matlab minimum deviation nahi. Symmetric path ke liye incidence aur emergence equal hone chahiye."],
  ["Ray optics and instruments","Method","Infer refractive index from the escape cone","An isotropic point source is 12 cm below a flat liquid–air interface. The radius of the circular escape region is 5 cm. Find the liquid index relative to air.","Limiting ray critical angle par surface tak pahunchti hai. Depth aur radius se right triangle banao.","Hypotenuse $13$ cm hai. $\\sin C=5/13$ se $n=13/5=2.6$ hai.","Normal vertical hai. Surface se angle lo toh sine ki jagah cosine use karo."],
  ["Ray optics and instruments","Method","A telescope gets a wider mirror","A reflecting telescope doubles its clear aperture diameter but retains both focal lengths. What changes for the same distant star?","Magnifying power ke liye focal length ratio, light collection ke liye area aur angular resolution ke liye $\\lambda/D$ use karo.","Normal adjustment par magnification same hai. Ideal collected power 4 times aur smallest resolvable angular separation half hai.","Smaller angular limit ka matlab better resolution hai. Atmospheric blur ya mirror defects ho toh ideal improvement kam ho sakta hai."],
  ["Wave optics","Method","Recover slit intensities from fringe contrast","Two fully coherent slits with the same linear polarisation give maximum and minimum intensities of 49 and 9 units. Find the individual slit intensities.","Same polarisation par extrema ke square roots amplitude sum aur absolute difference dete hain. Larger amplitude ko pehle rakho.","$a+b=7$, $a-b=3$ se $a=5,b=2$. Individual intensities $25$ aur $4$ hain.","Intensity ratio $49:9$ fringes ka hai, slits ka nahi.","$I_1+I_2=29$ aur $\\sqrt{I_1I_2}=10$. Quadratic $t^2-29t+100=0$ ke roots $25,4$ hain."],
  ["Wave optics","Method","Count bright fringes between symmetric marks","In YDSE with $\\beta=0.8$ mm and central bright fringe at zero, how many bright centres lie strictly between $-3.2$ and $3.2$ mm?","Position limits ko fringe width se divide karo. Phir allowed integer orders inclusive ya exclusive wording ke hisaab se gino.","$-4<m<4$ gives orders $-3,-2,-1,0,1,2,3$. Total seven bright centres hain.","Endpoints include karoge toh nine honge. Central fringe ko do baar mat gino."],
  ["Wave optics","Method","Find the refracted angle from wavefront spacing","Wavefronts spaced 6 mm apart enter a slower region where the spacing is 4 mm. For incidence $30^\\circ$, what is the angle of refraction?","Frequency fixed hai, toh speed ratio new spacing divided by old spacing hai. Angles normal se lo.","$\\sin r=(4/6)\\sin30^\\circ=1/3$ se $r\\approx19.5^\\circ$. Ray normal ki taraf mudti hai.","Wavefront ki direction aur ray ki direction perpendicular hain. Spacing wavefront ke normal par measure karo."],
  ["Dual nature","Method","Infer a threshold from electron speeds","When incident frequency doubles from $f$ to $2f$, the maximum photoelectron speed triples. Find the threshold frequency in terms of $f$.","Speed ratio ko square karke kinetic energy ratio lo. Dono photon energies se same work function subtract hoti hai.","$2f-f_0=9(f-f_0)$ se $8f_0=7f$, so $f_0=7f/8$.","Electron nonrelativistic hai aur single-photon emission ho raha hai. Frequency double hone par kinetic energy automatically double nahi hoti.","Energy increase $hf$ initial kinetic energy ka eight times hai. Isliye $K_1=hf/8$ aur $\\phi=hf-K_1=7hf/8$."],
  ["Dual nature","Method","Photoelectron count from a light pulse","A 5 nJ pulse contains 500 nm photons. If 2% of the photons eject one collected electron each, how much charge is collected? Take $hc=2.0\\times10^{-25}$ J m and $e=1.6\\times10^{-19}$ C.","Pulse energy ko single-photon energy se divide karo. Collection yield aur elementary charge se multiply karo.","Photon energy $4\\times10^{-19}$ J se $1.25\\times10^{10}$ photons hain. Collected charge magnitude $2.5\\times10^8 e=4.0\\times10^{-11}$ C hai.","Pulse energy already total hai. Pulse duration se dobara multiply mat karo."],
  ["Dual nature","Method","Same light power but a different colour","At fixed incident power and equal nonzero quantum efficiency, the wavelength falls from 600 nm to 400 nm. What happens to saturation current and stopping potential?","Dono frequencies same cathode ke threshold se upar lo. Current photon count follow karta hai. Stopping potential maximum kinetic energy follow karta hai.","Current ratio $400/600=2/3$. Stopping potential ka magnitude $1240(1/400-1/600)\\approx1.03$ V se badhta hai.","Fixed power aur fixed photon rate alag conditions hain. Real cathode mein efficiency wavelength ke saath change ho sakti hai."],
  ["Atoms and nuclei","Method","Fusion energy from per-nucleon data","Two identical nuclei each have $A=12$ and binding energy 7.5 MeV per nucleon. They fuse to one nucleus with $A=24$ and 8.0 MeV per nucleon. Find the energy release assuming nucleon types are conserved.","Total binding energy products minus reactants lo. Higher binding ka matlab lower rest mass hai.","$Q=24(8.0)-2(12)(7.5)=12$ MeV release hai.","Per-nucleon gain alone $0.5$ MeV hai. Photon emission ya recoil released energy share kar sakte hain.","Sabhi 24 nucleons ka average binding $0.5$ MeV se badha, so direct $24\\times0.5=12$ MeV."],
  ["Atoms and nuclei","Method","Recover the starting level from the line count","Many hydrogen atoms start in the same excited level and produce 15 distinct lines over all possible downward transitions. Find the initial principal quantum number in the ideal Bohr model.","All pairs ka count $n(n-1)/2$ ko 15 ke equal rakho. Positive integer root lo.","$n(n-1)=30$ se $n=6$. Ek atom ki longest downward cascade mein sirf five photons honge.","All transitions populated aur lines resolved assume ki hain. Sirf Balmer lines count ho rahi hon toh yeh total formula nahi chalega."],
  ["Atoms and nuclei","Method","When angular momentum prevents a full stop","A charged projectile approaches a heavy repulsive nucleus with nonzero impact parameter $b$. How can its closest distance be found from the head-on value $r_0$?","Closest approach par radial speed zero hai, tangential speed bachi hai. $L=mv_\\infty b$ aur energy se $1=b^2/r^2+r_0/r$ lo.","Positive root $r=(r_0+\\sqrt{r_0^2+4b^2})/2$ hai. $r_0=6$ fm aur $b=4$ fm par $r=8$ fm milta hai.","Total kinetic energy zero sirf head-on case mein hoti hai. Nuclear forces aur recoil negligible assume kiye hain."],
  ["Semiconductors and logic","Method","Diode operating point from a straight segment","A diode obeys $V_D=0.6+10I$ in forward conduction with SI units. It is in series with 90 Ω across 2.6 V in forward bias. Find the operating point.","Diode line aur resistor load line intersect karo. Current ko amperes mein rakho.","$2.6=90I+0.6+10I$ se $I=20$ mA aur $V_D=0.8$ V.","Slope resistance $10$ Ω hai, operating point par static resistance $0.8/0.02=40$ Ω hai."],
  ["Semiconductors and logic","Method","Reduce an OR of two NAND outputs","Simplify $Y=\\overline{AB}+\\overline{A\\bar B}$ for binary inputs. Under what conditions is the output low?","Outer OR ko De Morgan se combine karo. Complementary inputs ke product ko pehle reduce karo.","$Y=\\overline{AB\\cdot A\\bar B}=\\overline0=1$. Output kabhi low nahi hai.","Boolean plus OR hai. NAND gates ki individual bars ko product ke bahar le jaate waqt connector switch karo.","$B=0$ par pehla NAND high aur $B=1$ par second NAND high hai. Dono cases mein OR high rahta hai."],
  ["Semiconductors and logic","Method","Size a rectifier filter capacitor","A full-wave rectifier on a 50 Hz supply delivers 10 mA. Estimate the capacitance for 0.5 V peak-to-peak ripple with short charging pulses.","Successive peaks ka gap $1/100$ s hai. Beech mein lost charge ko allowed voltage drop se divide karo.","$C\\simeq0.010/(100\\times0.5)=200$ μF. Same load ke half-wave circuit mein about 400 μF chahiye.","Peak-to-peak ripple ko RMS ripple se confuse mat karo. Ye small-ripple estimate hai."],
  ["Experimental skills","Method","Recover resistance after bridge interchange","A uniform metre bridge balances at 40 cm with unknown $X$ on the left and 6 Ω on the right. Find $X$ and the new balance length after interchanging the gaps.","Left-to-right resistance ratio aur wire length ratio same lo. Gaps interchange karne par ratio reciprocal hoga.","$X=6(40/60)=4$ Ω. Swap ke baad $l'=100-40=60$ cm from the same end.","Ideal uniform wire aur negligible end resistance chahiye. Real readings ka sum 100 cm se differ kar sakta hai."],
  ["Experimental skills","Method","Balance a scale away from its midpoint","A uniform 100 g metre scale is pivoted at the 40 cm mark. What mass at the 15 cm mark balances it horizontally?","Scale ka own weight 50 cm par place karo. Dono lever arms pivot se measure karo.","$m(40-15)=100(50-40)$ se $m=40$ g.","Scale weight ko entirely omit karne se equilibrium impossible lagega.","Combined centre of mass pivot par hai. $(15m+5000)/(m+100)=40$ se bhi 40 g milta hai."],
  ["Experimental skills","Method","Read a curved amplitude-squared plot","A 0.2 kg pendulum of length 1 m has peak displacement falling from 10 cm to 6 cm in 20 s. Estimate its mean power loss for $g=10\\,\\mathrm{m/s^2}$.","Small-angle regime mein pehle amplitudes metre mein convert karke square karo. Curve nonlinear ho tab bhi interval ke liye endpoints chalenge.","$mg/(2\\ell)=1$ in SI. Energy drop $0.10^2-0.06^2=0.0064$ J hai. Power loss $0.32$ mW hai.","Difference of squares aur square of difference alag hain. Instantaneous rate ke liye tangent slope chahiye."],
  ["Experimental skills","Method","Recover the true galvanometer resistance","A 98 Ω series resistor, a 2 Ω cell resistance and a 20 Ω shunt give half deflection. Find the galvanometer resistance.","Total series resistance $R_t=100$ Ω hai. Shunt lagane par cell ka current bhi change hota hai.","$G=100(20)/(100-20)=25$ Ω. $G=S$ approximation yahan 20 percent underestimate karegi.","Half deflection ka matlab coil current half hua. Total current same maanoge toh wrong result aayega.","Current division se $I'_g=\\mathcal ES/[R_t(G+S)+GS]$ ko initial $I_g/2$ ke equal rakho."]
];
