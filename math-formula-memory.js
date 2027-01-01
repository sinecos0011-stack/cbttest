// Mathematics formula families: curated against the existing 27 chapter banks.
// Every original title remains the saved-card identity; equations and original conditions stay intact.
// Families are ordered by recall logic; the first non-extension formula is the starting relation.
const mathematicsFormulaFamilies = {
  "Sets and relations": [
    [
      "Membership & set algebra",
      "Think of each element as a 0/1 membership bit; complement flips the bit, union is OR, intersection is AND.",
      [
        "Set algebra",
        "Set representation",
        "Empty set and singleton",
        "De Morgan laws",
        "Symmetric difference",
        "Difference as a complement inside the universe",
        "Partition by two membership tests",
        "One-way subset tests",
        "Disjoint cover means partition",
        "Power sets preserve intersections"
      ]
    ],
    [
      "Venn counting",
      "Fill the innermost overlap first, then exclusive regions. Inclusion–exclusion alternates +, −, +.",
      [
        "Inclusion and exclusion",
        "Exactly one or two of three",
        "Bounding overlap from cardinalities",
        "Convert percentage data to exclusive counts",
        "Three-set exactly and at least totals"
      ]
    ],
    [
      "Subset choices",
      "Each element has two choices: selected or omitted. Restrictions fix or exclude some choices.",
      [
        "Subset and power set",
        "Restricted subset count",
        "Count subsets avoiding one specific pair"
      ]
    ],
    [
      "Relations & equivalence",
      "Represent ordered pairs by a square grid: diagonal = reflexive, transpose = symmetric, chains = transitive.",
      [
        "Relation properties",
        "Cartesian product and relations",
        "Counting self-relations",
        "Equivalence classes",
        "Identity and universal relations",
        "Inverse relation and property preservation",
        "Reflexive and symmetric simultaneously",
        "Antisymmetry versus asymmetry",
        "Count antisymmetric self-relations",
        "Divisibility and congruence relations"
      ]
    ]
  ],
  "Functions and composition": [
    [
      "Mapping tests",
      "Draw input→output arrows: one output per input; injective = no collisions; onto = no missed target.",
      [
        "Function test",
        "Injective and surjective",
        "Range versus codomain",
        "Injectivity via equality cancellation",
        "Equal finite sizes: injective iff onto",
        "Pigeonhole check for non-injectivity"
      ]
    ],
    [
      "Counting maps",
      "For unrestricted maps multiply choices per input. For injective maps choices decrease; onto maps subtract missing targets.",
      [
        "Counting functions",
        "Count injective maps between finite sets",
        "Count surjections by missing targets",
        "Number of maps with a specified image size"
      ]
    ],
    [
      "Composition & preimage",
      "Start with the rightmost function; carry its output into the next one. Preimage means pull the target set backwards.",
      [
        "Composition",
        "Composition shortcuts",
        "Preimage and image of sets",
        "Composition domain as preimage",
        "Composition of one-one and onto maps",
        "Preimage preserves every Boolean operation"
      ]
    ],
    [
      "Inverse & fixed points",
      "Swap input and output, solve for the old input. Check both compositions and the chosen branch.",
      [
        "Inverse function",
        "Left inverse versus right inverse",
        "Fixed point under an involution",
        "Inverse of a linear fractional map",
        "Inverse after restricting a branch",
        "Inverse of ordered compositions"
      ]
    ]
  ],
  "Complex numbers": [
    [
      "Cartesian algebra",
      "Use i² = −1; conjugation flips only the imaginary coordinate. Multiply by the conjugate to remove a complex denominator.",
      [
        "Conjugate extraction",
        "Ordered pair and powers of i",
        "Arithmetic",
        "Modulus rules",
        "Complex equation via real and imaginary parts",
        "Reciprocal as inversion and reflection",
        "Conjugate roots of real polynomial",
        "Complex powers using periodic i cycles"
      ]
    ],
    [
      "Polar & roots",
      "Moduli multiply, arguments add. For nth roots divide the argument after adding 2kπ; the points form a regular polygon.",
      [
        "Polar form and principal argument",
        "Argument arithmetic",
        "De Moivre and roots",
        "Cube roots of unity",
        "Square roots of a complex number",
        "Argument from quadrant not plain arctangent",
        "Root polygons and their centroid",
        "Root of unity filters for powers"
      ]
    ],
    [
      "Distance & extreme modulus",
      "Read |z−a| as a distance from point a. On a circle, farthest/nearest points lie on the line joining centres.",
      [
        "Distance and loci",
        "Triangle inequality",
        "Perpendicular bisector locus in linear form",
        "Circle equation by conjugate expansion",
        "Apollonius centre and radius",
        "Modulus extremum of points on a circle"
      ]
    ],
    [
      "Rotation & angular geometry",
      "A complex quotient compares two directed vectors: its argument is rotation, modulus is scale.",
      [
        "Rotation and directed angle",
        "Dot product and oriented planar area via complex numbers",
        "Complex collinearity and perpendicularity",
        "Argument difference as a ray",
        "Angular locus from chord and fixed angle"
      ]
    ]
  ],
  "Quadratic equations": [
    [
      "Roots & coefficients",
      "Start from ax²+bx+c = a(x−α)(x−β). Compare coefficients rather than expanding radicals.",
      [
        "Vieta and equation formation",
        "Discriminant and roots",
        "Symmetric powers",
        "Root separation without solving",
        "Root midpoint and half-gap",
        "Symmetric and antisymmetric root expressions",
        "Reciprocal root equation",
        "Shift and scale root equations",
        "Squares of roots without computing radicals",
        "Perfect square criterion for a quadratic polynomial",
        "Quadratic from roots and a point"
      ]
    ],
    [
      "Graph, sign & range",
      "Complete the square: vertex fixes the extreme; sign of a fixes opening. Horizontal intersections count roots.",
      [
        "Vertex and range",
        "Quadratic positivity",
        "Universal sign via normalized vertex",
        "Parameter count by horizontal line"
      ]
    ],
    [
      "Root positioning",
      "Mark the threshold on the x-axis. Combine f(k), vertex position, discriminant and opening; one test alone may be insufficient.",
      [
        "Root location",
        "Sign of roots",
        "Opposite-side root test at a point",
        "Both roots left or right of a threshold",
        "Two roots inside a closed interval",
        "Exactly one root in an open interval"
      ]
    ],
    [
      "Shared roots",
      "Eliminate the squared term, solve the resulting linear condition, then substitute back (including proportional polynomials).",
      [
        "Common root",
        "Two quadratics share a root by elimination"
      ]
    ]
  ],
  "Matrices and determinants": [
    [
      "Matrix structure & products",
      "Rows of the first matrix meet columns of the second. Matrix multiplication order matters.",
      [
        "Sum and product",
        "Matrix types",
        "Transpose and symmetry",
        "Special powers",
        "Reverse product rule",
        "Orthogonal and singular matrices",
        "Projectors and involutions",
        "Order compatibility for a matrix equation",
        "Entry-by-entry multiplication identity",
        "Unique symmetric and skew-symmetric split",
        "Transpose powers and scalar factors",
        "Extension · Nilpotent finite geometric sum"
      ]
    ],
    [
      "Determinant expansion & operations",
      "Use cofactor signs +−+ in the first row; row swap flips sign, one row scaling scales determinant once.",
      [
        "Row and column operations",
        "Second order determinant",
        "Minors and cofactors",
        "Third order determinant",
        "Determinant algebra",
        "Determinant of skew-symmetric odd order",
        "Factor a common scalar one row at a time",
        "Block triangular determinant",
        "Determinant multilinearity in one row",
        "Row replacement preserves the determinant"
      ]
    ],
    [
      "Area & geometry",
      "A determinant gives signed area or oriented scale. Take absolute value for geometric area.",
      [
        "Triangle area"
      ]
    ],
    [
      "Inverse & adjugate",
      "A·adj(A) = det(A)I; divide by determinant only if nonzero. Reverse product order for inverses.",
      [
        "Adjugate and inverse",
        "Adjugate identities",
        "Adjugate for a two-by-two matrix",
        "Solve matrix equation with the multiplication side respected",
        "Inverse after scalar and product operations",
        "Determinant from inverse or adjugate"
      ]
    ],
    [
      "Linear systems",
      "Write AX=B; if determinant is nonzero there is a unique solution. If zero, check consistency separately.",
      [
        "Cramer’s rule",
        "Singular systems",
        "Linear equations with determinant zero"
      ]
    ]
  ],
  "Permutations and combinations": [
    [
      "Count by order",
      "Decide: sequential choices, arrangements or unordered selections. Dividing removes indistinguishable orderings.",
      [
        "Permutations and selections",
        "Counting principles",
        "Repeated objects",
        "Pascal and symmetry",
        "Count complement when positive condition is awkward",
        "Choose ordered versus unordered",
        "Repeated letter arrangement with fixed letter slots",
        "Selections from two types with quota",
        "Pairs of disjoint committees"
      ]
    ],
    [
      "Circle, block & gap",
      "Fix an origin on a circle; fuse adjacent objects into blocks; reserve gaps for non-adjacent objects.",
      [
        "Blocks and gaps",
        "Circular arrangements",
        "Adjacent pair by subtraction",
        "Multiple specified groups as blocks",
        "Circular arrangements with adjacent pair",
        "Gaps with distinct separators",
        "No adjacent selection on a line",
        "No adjacent selection on a circle"
      ]
    ],
    [
      "Distribution",
      "Identical objects → bars and stars after lower bounds. Distinct objects → choices per object, subtract empty boxes if needed.",
      [
        "Identical distributions",
        "Distinct distributions",
        "Combinations with repetition",
        "Stars and bars after lower bounds",
        "Distributions to labelled nonempty boxes"
      ]
    ],
    [
      "Restrictions & arrangements",
      "Handle leading zero, repeated letters, fixed restrictions and divisibility before counting unrestricted slots.",
      [
        "Digit arrangements with leading zero removed",
        "Derangements",
        "Extension · Lattice paths and forbidden cell",
        "Lexicographic rank with repeated letters",
        "Digit divisibility filters before permutations"
      ]
    ]
  ],
  "Binomial theorem": [
    [
      "General term & coefficient",
      "Term index is r+1, not r. Write powers of x from both factors, solve the exponent condition, then evaluate the coefficient.",
      [
        "Expansion and general term",
        "Middle terms",
        "Coefficient extraction",
        "General term when exponents have opposite sign",
        "Constant term condition in Laurent expansion",
        "Negative sign bookkeeping in binomial terms",
        "Product coefficient via convolution",
        "Symmetric binomial coefficient pairing",
        "Extension · Multinomial coefficient"
      ]
    ],
    [
      "Coefficient sums & weights",
      "Think polynomial P(x): x=1 gives total; x=−1 gives alternating sum; xP′(x) weights by r.",
      [
        "Coefficient sums",
        "Weighted sums",
        "Vandermonde identity",
        "Hockey-stick sum",
        "Coefficient sum on a restricted parity",
        "Weighted coefficient sum from derivatives",
        "Alternating weighted coefficient sums",
        "Sums with denominator r+1",
        "Odd and even powers in a conjugate pair"
      ]
    ],
    [
      "Largest term",
      "Compare consecutive terms or coefficients using their ratio. A ratio equal to one means a tie.",
      [
        "Greatest term",
        "Consecutive binomial coefficient ratio",
        "Largest coefficient versus largest numerical term",
        "Direct index of maximum numerical binomial term"
      ]
    ],
    [
      "Remainders",
      "Expand around a convenient multiple of the modulus; discard terms divisible by the modulus.",
      [
        "Remainders",
        "Binomial remainder using first surviving terms"
      ]
    ]
  ],
  "Sequences and series": [
    [
      "AP & midpoint",
      "Constant difference → linear nth term; sum is count × mean of first and last terms.",
      [
        "Arithmetic progression",
        "Arithmetic means",
        "Arithmetic progression from midpoint symmetry",
        "AP sum when first and last term known",
        "Insert arithmetic and geometric means"
      ]
    ],
    [
      "GP & mean relations",
      "Constant ratio → powers of r; multiply the sum by r then subtract. Infinite GP needs |r|<1.",
      [
        "Geometric progression",
        "Infinite GP",
        "Geometric means",
        "AM–GM",
        "Arithmetic and geometric mean relation",
        "Extension · Harmonic mean for positive entries",
        "Geometric progression from multiplicative symmetry",
        "Finite GP with ratio near or equal to 1",
        "Infinite GP tail and truncation error",
        "Geometric blocks in repeating decimals"
      ]
    ],
    [
      "Sum, powers & differences",
      "Recover a term from the difference of consecutive partial sums; finite differences expose polynomial patterns.",
      [
        "Sum to term",
        "Power sums",
        "Finite differences for quadratic sequences",
        "Extension · Alternating sums by pairing"
      ]
    ],
    [
      "Cancellation & weighted series",
      "Look for adjacent terms that cancel, rationalize radicals, or multiply by r and subtract for AP×GP.",
      [
        "Telescoping",
        "Arithmetic-geometric series",
        "General AP weighted by GP",
        "Telescoping product from adjacent quotients",
        "Partial fraction telescoping with a gap",
        "Extension · Recurrence linear difference split",
        "Rationalize adjacent radicals into telescoping differences"
      ]
    ]
  ],
  "Real functions and graphs": [
    [
      "Domain & logs",
      "Intersect all restrictions: denominators nonzero, even roots nonnegative, log argument positive; base positive and not one.",
      [
        "Domain restrictions",
        "Logarithm laws",
        "Domain intersection across operations",
        "Logarithmic domain with variable base",
        "Log inequality with base below one"
      ]
    ],
    [
      "Range & graph endpoints",
      "Set y=f(x), solve for valid x; alternatively find endpoints and turning points. Excluded values remain excluded.",
      [
        "Range via discriminant",
        "Exponential and power graphs",
        "Polynomial graph and multiplicity",
        "Rational graphs",
        "Range of quadratic on restricted interval",
        "Range of linear fractional map",
        "Reciprocal graphs and excluded values",
        "Range of reciprocal with bounded positive denominator",
        "Rational range and the disappearing quadratic coefficient"
      ]
    ],
    [
      "Transformations & symmetry",
      "Output changes are vertical; input changes are horizontal and reversed in scaling/shift. Check parity and period from the defining equation.",
      [
        "Transformations",
        "Even and odd parts",
        "Periodicity",
        "Absolute value on output and input",
        "Vertical and horizontal scaling order",
        "Even and odd transformation checks",
        "Periods of scaled arguments"
      ]
    ],
    [
      "Piecewise & integer parts",
      "Translate modulus to distance; floor defines a half-open interval, fractional part lies in [0,1).",
      [
        "Floor and fractional part",
        "Modulus and signum",
        "Floor inequality as half-open interval",
        "Fractional part under sign reversal",
        "Sum of two floors",
        "Solving modulus inequalities via distance"
      ]
    ]
  ],
  "Limits and continuity": [
    [
      "Limit existence & continuity",
      "Evaluate left and right limits separately, then compare with function value for continuity.",
      [
        "Two-sided limit",
        "Continuity and zeros",
        "Discontinuity types",
        "One-sided finite and infinite limits",
        "Sign and fractional part at a jump",
        "Continuity of restricted operations",
        "Continuous patch at a removable hole",
        "Piecewise continuity with two constants",
        "Continuity on a closed interval",
        "Continuous monotone map with one-sided endpoints"
      ]
    ],
    [
      "Algebra & infinity",
      "Factor common vanishing powers or rationalize; at infinity compare dominant powers after dividing.",
      [
        "Algebraic cancellation",
        "Infinity and growth",
        "Rational limit degree test",
        "Polynomial multiplicity at a point",
        "Conjugate with two scales",
        "Power difference via factorization"
      ]
    ],
    [
      "Standard scaled limits",
      "Rewrite the expression as a standard kernel such as sin u/u, ln(1+u)/u or (eᵘ−1)/u.",
      [
        "Trigonometric limits",
        "Inverse trig limits",
        "Exponential and log limits",
        "Power limits",
        "Small angle with scaling"
      ]
    ],
    [
      "Squeeze & higher-order cancellation",
      "Bound oscillation by a vanishing envelope; after cancellation check the next nonzero order, not only the first.",
      [
        "Squeeze theorem",
        "Higher-order limits",
        "Vanishing oscillatory factors",
        "Extension · Equivalent infinitesimal cancellation warning",
        "Extension · Logarithmic second order limits",
        "Extension · Damped exponential quotient"
      ]
    ]
  ],
  "Differentiation": [
    [
      "Definition & corner tests",
      "Derivative is a two-sided finite slope limit. Test joins, modulus zeros and discontinuities before applying a rule.",
      [
        "First principles",
        "Corners and modulus",
        "Derivative via symmetric difference",
        "One-sided derivative at a join",
        "Differentiability implies continuity",
        "Modulus of higher-order zero",
        "Derivative of a defined-by-limit function",
        "Floor and fractional-part derivatives",
        "Derivative after a piecewise substitution"
      ]
    ],
    [
      "Rules & composed functions",
      "Differentiate outer function first then multiply by inner derivative; quotient uses denominator squared.",
      [
        "Chain and inverse",
        "Linearity and power",
        "Product and quotient",
        "Inverse slope and second derivative",
        "Extension · Leibniz derivative rule for products"
      ]
    ],
    [
      "Exp, log & variable powers",
      "Exponential keeps itself; logarithm divides by its input. Variable base and exponent: take logarithm before differentiating.",
      [
        "Exponential and logarithm",
        "Variable power",
        "Logarithmic derivative product ledger",
        "Derivative of exponential of trig expression",
        "Extension · Repeated exponential and sine derivatives",
        "Extension · Repeated reciprocal and logarithm derivatives"
      ]
    ],
    [
      "Trigonometric derivatives",
      "Sine→cosine, cosine→−sine. The cofunction derivatives of cot, csc and inverse cos are negative.",
      [
        "Sine and cosine",
        "Tangent and cotangent",
        "Secant and cosecant",
        "Inverse sine and cosine",
        "Inverse tangent and cotangent",
        "Inverse secant and cosecant"
      ]
    ],
    [
      "Implicit, parametric & second derivatives",
      "Implicit: differentiate both sides. Parametric: divide dy/dt by dx/dt; differentiate again with respect to x, not t.",
      [
        "Implicit derivative",
        "Parametric derivatives",
        "Second derivatives",
        "Parametric slope zero versus vertical",
        "Implicit second derivative"
      ]
    ]
  ],
  "Applications of derivatives": [
    [
      "Rate & tangent",
      "Translate change into a derivative, differentiate constraints with respect to time; tangent slope is f′ and normal slope its negative reciprocal when defined.",
      [
        "Related rates",
        "Tangent and normal",
        "Related-rate circle and sphere",
        "Related-rate ladder and shadow",
        "Extension · Intercept form of a tangent"
      ]
    ],
    [
      "Monotonicity & extrema",
      "Draw the sign chart of f′, marking zeros, undefined points and boundaries. A sign change distinguishes a turning point.",
      [
        "Monotonicity",
        "First derivative test",
        "Second derivative test",
        "Absolute extrema",
        "Stationary inflection test",
        "Critical number checklist",
        "Stationary point need not be turning point",
        "Non-differentiable extremum",
        "Endpoint and open-interval extrema",
        "Range from monotonic segments",
        "Extension · Higher derivative turning-point criterion",
        "Extension · Concavity and inflection cautions"
      ]
    ],
    [
      "Optimization & inequality",
      "Eliminate the constraint, reduce to one variable and compare all feasible critical points and endpoints.",
      [
        "Optimization with a constraint elimination",
        "Shortest-distance minimization",
        "Maximum product for fixed sum",
        "Global inequalities by derivative"
      ]
    ],
    [
      "Theorems & approximations",
      "Check continuity/differentiability hypotheses before using mean-value results; linear approximation is local.",
      [
        "Rolle and mean value",
        "Extension · Linear approximation with relative error"
      ]
    ]
  ],
  "Standard antiderivatives": [
    [
      "Reverse differentiation",
      "Integration reverses derivatives. Add C on each connected interval; reverse the chain rule by dividing by the inner constant slope.",
      [
        "Power and reciprocal",
        "Indefinite integral",
        "Exponential and log",
        "Reciprocal affine primitive",
        "Primitive of logarithmic powers",
        "Extension · Power times exponential primitives"
      ]
    ],
    [
      "Trig pairs",
      "Reverse the derivative table. Integral of sine is −cosine; tan/cot yield logarithms; sec/csc pair with their derivatives.",
      [
        "Squared and paired trig forms",
        "Sine and cosine",
        "Tangent and cotangent",
        "Secant and cosecant",
        "Cubic secant and cosecant",
        "Scaled sine and cosine",
        "Reciprocal trigonometric sum rationalizing"
      ]
    ],
    [
      "Quadratic denominator map",
      "a²+x² → arctan; difference of squares → log. Compare the sign of the squared terms first.",
      [
        "Sum of squares",
        "Difference of squares",
        "Scaled inverse-sine pattern",
        "Scaled inverse-tangent pattern",
        "Reciprocal sign-sensitive log form",
        "Primitive of reciprocal squared quadratic"
      ]
    ],
    [
      "Radical map",
      "Distinguish a²−x², x²+a² and x²−a². Match numerator derivative or use an appropriate substitution; keep parameter and domain conditions.",
      [
        "Circular radical",
        "Logarithmic radical",
        "Integral of circular radical",
        "Integral of other radicals",
        "Reciprocal cubic radicals",
        "Numerator matching a radial denominator",
        "Reciprocal plus square-root products",
        "Log radical with one factor x",
        "Circular radical with factor x in denominator"
      ]
    ],
    [
      "Inverse trig primitives",
      "Use integration by parts with inverse trig as u and dx as dv. Differentiate the answer to verify signs.",
      [
        "Inverse trig primitives",
        "Inverse cosine antiderivative",
        "Inverse cotangent antiderivative"
      ]
    ]
  ],
  "Integration techniques": [
    [
      "Substitution & exact derivative",
      "Find u and du; an expression paired with its derivative is usually substitution, not a new formula.",
      [
        "Substitution",
        "Exponential product",
        "Exact derivative shortcut",
        "Linear numerator over quadratic",
        "Derivative matching in quadratic integrals",
        "Power substitution on positive domain",
        "Exponential rational substitution",
        "Linear fractional substitution"
      ]
    ],
    [
      "Integration by parts",
      "Choose u to simplify on differentiation and dv to integrate. Repeating forms may return the original integral.",
      [
        "Integration by parts",
        "Cyclic integration by parts"
      ]
    ],
    [
      "Rational fractions",
      "Divide if numerator degree is at least denominator degree; factor denominator and use all required partial fractions.",
      [
        "Partial fractions",
        "Improper rational function polynomial division",
        "Linear repeated factor decomposition",
        "Irreducible quadratic numerator",
        "Cover-up for simple roots"
      ]
    ],
    [
      "Trig powers",
      "Odd sin/cos → strip one factor; even powers → half-angle. For tan/sec use sec² or sec·tan if available.",
      [
        "Sine and cosine powers",
        "Tangent and secant powers",
        "Sine-cosine odd power stripping",
        "Tangent odd or secant even strategy",
        "Even sine and cosine powers",
        "Extension · Reduction for sine powers",
        "Extension · Reduction for secant powers"
      ]
    ],
    [
      "Quadratic & trig substitutions",
      "Complete the square; choose a substitution matching the radical sign. Rational half-angle substitution turns sin/cos into rational expressions.",
      [
        "Quadratic denominator cases",
        "Half-angle substitution",
        "Square root of a quadratic in denominator",
        "Trig substitution domain map",
        "Extension · Rationalizing a reciprocal square root",
        "Half-angle rationalization of a sine denominator"
      ]
    ]
  ],
  "Definite integrals and area": [
    [
      "Fundamental theorem & moving limits",
      "Evaluate upper minus lower. Differentiate moving upper and lower limits with their own derivative factors and signs.",
      [
        "Fundamental theorem",
        "Variable limits",
        "Orientation and splitting",
        "Newton–Leibniz boundary signs",
        "Derivative of an absolute-distance integral",
        "Changing bounds during substitution",
        "Affine interval rescaling",
        "Double-variable endpoint differentiation"
      ]
    ],
    [
      "Reflection, parity & periods",
      "Try x→a+b−x, x→−x, or one full period before integrating. Match transformed signs and weights.",
      [
        "Reflection or King property",
        "Even and odd integrals",
        "Periodic integral",
        "Wallis integrals",
        "Reflection for a weighted symmetric kernel",
        "Reflection antisymmetric weight",
        "Half-period sign reversal",
        "Integral with reciprocal logarithm symmetry",
        "Extension · Trigonometric beta recurrence",
        "Unit-step integrals of floor and fractional part",
        "Absolute sine accumulation with a leftover period"
      ]
    ],
    [
      "Riemann sum & bounds",
      "Recognize sample point and step width; sum f(xᵢ)Δx becomes integral. Minimum/maximum bound the average.",
      [
        "Limit of sums",
        "Integral bounds",
        "Mean value of an integrable function",
        "General Riemann sum grid",
        "Extension · Integral convergence at a power endpoint"
      ]
    ],
    [
      "Geometric area",
      "Area uses upper minus lower (or right minus left), split wherever curves cross. Signed integral alone can cancel.",
      [
        "Area between curves",
        "Standard areas",
        "Area with an x-axis intersection",
        "Area of a parabolic cap",
        "Area between parabola and secant line",
        "Horizontal-segment method for sideways parabola"
      ]
    ]
  ],
  "Differential equations": [
    [
      "Identify & form",
      "Order = highest derivative; degree only after valid polynomial form. Eliminate arbitrary constants by differentiation.",
      [
        "Order and degree",
        "General and particular solutions",
        "Formation of a differential equation",
        "Polynomial degree eligibility",
        "Family parameter elimination",
        "One constant family of translated curves",
        "Initial value fixes integration constant",
        "Implicit family verification"
      ]
    ],
    [
      "Separable & equilibrium",
      "Separate x and y; before dividing by a factor, check whether its zero gives a constant solution.",
      [
        "Separable equations",
        "Growth and decay",
        "Separable equilibrium preservation",
        "Extension · Constant forcing and relaxation"
      ]
    ],
    [
      "Homogeneous equations",
      "If dy/dx is a function of y/x, set y=vx and use y′=v+xv′; check constant-ratio solutions too.",
      [
        "Homogeneous first order",
        "Homogeneity ratio test",
        "Homogeneous equilibrium lines",
        "Extension · Linear-over-linear shift to homogeneous"
      ]
    ],
    [
      "Linear & integrating factor",
      "Write y′+P(x)y=Q(x). IF=e^(∫P dx) turns the left side into a product derivative; exchange x/y only if needed.",
      [
        "Linear equation in y",
        "Linear equation in x",
        "Detect linearity in dependent variable",
        "Integrating factor for reciprocal x",
        "Linear IVP as weighted accumulation",
        "Product differential recognition",
        "Extension · Bernoulli substitution"
      ]
    ]
  ],
  "Coordinates & straight lines": [
    [
      "Point geometry & section",
      "Use displacement and weighted averages. For external division use signed ratios; midpoint is equal weights.",
      [
        "Distance and midpoint",
        "Section formula",
        "Locus",
        "Shift and rotation",
        "Triangle area and collinearity",
        "Centroid and median",
        "Circumcentre and orthocentre",
        "Incentre and excentre",
        "Oriented area and side tests",
        "Equal-distance locus of two points",
        "Triangle side-length weighted test",
        "Median splits signed areas",
        "Slope-free triangle height"
      ]
    ],
    [
      "Representing a line",
      "Point + direction or normal × displacement = 0. Choose the form matching given data; vertical line has no finite slope.",
      [
        "Point and two-point forms",
        "Slope and inclination",
        "Intercept forms",
        "Normal and parametric forms",
        "Intersection by determinants",
        "Family through intersection",
        "Concurrence",
        "Area intercepted by both axes",
        "Extension · Pair of lines from a homogeneous quadratic"
      ]
    ],
    [
      "Directions & angles",
      "Parallel directions are proportional; perpendicular directions have zero dot product. Use normal vectors if slope is undefined.",
      [
        "Parallel and perpendicular",
        "Angle between lines",
        "Angle bisectors",
        "Half-plane wedge bisector selection"
      ]
    ],
    [
      "Distance, projection & half-planes",
      "Normalize Ax+By+C by √(A²+B²). Signed value gives side; absolute value gives distance; subtract along normal to find foot.",
      [
        "Distance to a line",
        "Parallel line separation",
        "Foot and reflection",
        "Signed distance and half-planes",
        "Fixed distance from a line",
        "Directed ratio from line evaluations",
        "Distance to a finite segment",
        "Two given parallel lines: equidistant line"
      ]
    ]
  ],
  "Circles": [
    [
      "Equation & construction",
      "Start with distance from centre equals radius. Complete squares in the general equation; diameter endpoints determine midpoint and half-distance.",
      [
        "Centre and radius",
        "General equation",
        "Diameter endpoints",
        "Three-point circle",
        "Circle from centre and tangent line",
        "Circle touching coordinate axes",
        "Circles through a fixed point with fixed radius"
      ]
    ],
    [
      "Line, chord & distance",
      "Drop the perpendicular from centre to chord: half-chord² + distance² = radius². Compare centre distance with radius.",
      [
        "Line and circle",
        "Intersection coordinates",
        "Chord with given midpoint",
        "Central angle and chord length",
        "Length of common chord via centre distance",
        "Maximum and minimum distance to circumference"
      ]
    ],
    [
      "Power & tangents",
      "Power = distance²−radius². Tangent is perpendicular to radius at contact; use external-point conditions for two real contacts.",
      [
        "Power and tangent length",
        "Tangent at a point",
        "Tangent with given slope",
        "Pair of tangents",
        "Extension · Contact chord from an external point",
        "Extension · Angle between tangent rays"
      ]
    ],
    [
      "Two-circle geometry",
      "Compare centre distance with r₁+r₂ and |r₁−r₂|. Subtract equal-power equations for the radical axis; concentric cases need separate handling.",
      [
        "Relative position of two circles",
        "Radical axis and family",
        "Two circles and common tangents",
        "Orthogonal circles",
        "Circle tangency via directed radii",
        "Point of tangency for two circles",
        "Number of common tangents",
        "Concentric circles as exceptional radical loci",
        "Extension · Angle of intersecting circles",
        "Extension · Radical centre of three circles"
      ]
    ]
  ],
  "Parabola": [
    [
      "Focus, directrix & orientation",
      "Parabola is equal distance from focus and directrix. Vertex is midpoint of focus and perpendicular foot on directrix.",
      [
        "Focus and directrix",
        "Opening direction",
        "Latus rectum",
        "Conic classification",
        "Shifted horizontal or vertical parabola",
        "Vertex from focus and directrix",
        "Distance ratio and opening independent of coordinate choice",
        "Parabola as a quadratic graph"
      ]
    ],
    [
      "Parametric geometry & focal chords",
      "For y²=4ax use point (at²,2at); y/a fixes t sign. A focal chord passes through the focus; t₁t₂=−1.",
      [
        "Parametric point",
        "Chord through two points",
        "Focal chord",
        "Focal chord endpoint distances",
        "Shortest focal chord and its angle",
        "Parameter signs and point heights"
      ]
    ],
    [
      "Tangent, normal & contact",
      "Differentiate implicitly or use parametric point. Tangent and normal are perpendicular at contact; test existence of real contacts.",
      [
        "Tangent forms",
        "Normal and cubic",
        "Intersection of tangents",
        "Contact and midpoint chords",
        "Reflection property",
        "Extension · Tangent intercepts on axis",
        "Extension · Focal chord tangents meet on directrix",
        "Extension · Normal chord condition",
        "Extension · Two real contacts from an external point",
        "Extension · Tangent length and subnormal"
      ]
    ],
    [
      "Area",
      "Use horizontal slices when x is the natural function of y; integrate the difference of x-boundaries.",
      [
        "Horizontal slices and enclosed area"
      ]
    ]
  ],
  "Ellipse": [
    [
      "Axes, foci & distance",
      "For major semi-axis a and minor b: c²=a²−b², e=c/a<1. Focal radii add to 2a.",
      [
        "Axes and foci",
        "Directrices and latus rectum",
        "Focal distances",
        "Shifted ellipse and vertical major axis",
        "Focal radius extrema on ellipse",
        "Ellipse latus rectum endpoints",
        "Focal distance sum and eccentricity limits",
        "Ellipse focal polar equation"
      ]
    ],
    [
      "Parametric & affine geometry",
      "Scale the unit circle by a and b: x=a cos θ, y=b sin θ. Area scales by ab, not radius squared.",
      [
        "Eccentric angle and area",
        "Ellipse as an affine image",
        "Radius in a prescribed polar direction",
        "Longest and shortest central chord",
        "Area inside ellipse between eccentric angles"
      ]
    ],
    [
      "Tangents & chords",
      "Normalize x/a and y/b to the unit circle; tangent is the dot-product condition there. Midpoint conditions use direction.",
      [
        "Tangent forms",
        "Slope and support",
        "Normal",
        "Chord midpoint",
        "Director circle",
        "Extension · Ellipse focal reflection and tangent",
        "Extension · Contact points test via scaled coordinates",
        "Extension · Pair of diameters with conjugate slopes",
        "Extension · Midpoint locus for parallel chords"
      ]
    ]
  ],
  "Hyperbola": [
    [
      "Axes, foci & distance",
      "For x²/a²−y²/b²=1: c²=a²+b², e=c/a>1. Absolute difference of focal distances is 2a.",
      [
        "Transverse axis and eccentricity",
        "Focal difference and directrices",
        "Conjugate hyperbola",
        "Shifted hyperbola and vertical transverse axis",
        "Right and left branch focal radii",
        "Hyperbola latus rectum endpoints",
        "Eccentricity determines aspect ratio"
      ]
    ],
    [
      "Asymptotes & parameter",
      "Drop the constant 1 to get asymptotes; y=±(b/a)x. For rectangular hyperbola in asymptote axes use xy=constant.",
      [
        "Parametric point and asymptotes",
        "Rectangular hyperbola",
        "Asymptote angle from axis ratio",
        "Distance product to both asymptotes",
        "Geometric limiting asymptote gap",
        "Extension · Hyperbolic-function parametrisation",
        "Hyperbola from intersecting asymptotes"
      ]
    ],
    [
      "Tangents, normals & chords",
      "Keep the minus sign in the normalized quadratic and its bilinear form. Real-contact and central-chord conditions depend on direction.",
      [
        "Tangent forms",
        "Normal",
        "Midpoint chord",
        "Director circle",
        "Product form tangent and normal",
        "Extension · Tangency threshold in slope form",
        "Extension · Interior/exterior test for contact tangents",
        "Extension · Midpoint condition for parallel hyperbola chords",
        "Central chords: which directions are possible?"
      ]
    ]
  ],
  "Three-dimensional geometry": [
    [
      "Coordinates & directions",
      "A displacement (Δx,Δy,Δz) is the direction ratio vector; divide by its norm for direction cosines.",
      [
        "Direction ratios and cosines",
        "Distance and section",
        "Distance to coordinate axes and planes",
        "Reflection in coordinate planes and axes",
        "Directed direction cosine sign selection"
      ]
    ],
    [
      "Line representation & membership",
      "Write r=a+td. Substitute coordinates to find a single consistent parameter; line segment length is |Δt||d|.",
      [
        "Line through a point",
        "Line through two points",
        "Parameter at coordinate-plane intersection",
        "Condition that a point lies on a line",
        "Line segment length from its parameter interval"
      ]
    ],
    [
      "Angles & line classification",
      "Dot product finds angle; cross product detects parallelism. Triple product detects coplanarity for nonparallel lines.",
      [
        "Angle between lines",
        "Parallel lines",
        "Coplanarity and intersection",
        "Line classes: decision sequence",
        "Intersection parameters by cross-product ratios"
      ]
    ],
    [
      "Distance & closest points",
      "Point-to-line distance equals cross-product magnitude / direction magnitude. Shortest connector is perpendicular to both line directions.",
      [
        "Skew lines",
        "Point to line",
        "Foot of perpendicular",
        "Shortest segment endpoints",
        "Common perpendicular equation",
        "Closest point to a line by quadratic minimisation",
        "Reflect a point across a line in space",
        "Closest endpoints explicit two-by-two system"
      ]
    ],
    [
      "Plane extensions",
      "Plane is n·(r−a)=0; angle with plane uses complement of angle with normal.",
      [
        "Extension · Plane from point and normal",
        "Extension · Line-plane angle and parallel case"
      ]
    ]
  ],
  "Vector algebra": [
    [
      "Components, sums & unit vectors",
      "Think arrows: vector addition by head-to-tail, difference by reversing an arrow. Unit vector divides by nonzero magnitude.",
      [
        "Components and magnitude",
        "Unit and displacement vectors",
        "Resultant and difference",
        "Resultant direction",
        "Parallelogram law",
        "Addition and scaling",
        "Triangle inequality for vector lengths",
        "Vector equation for parallelism",
        "Section and centroid as affine combinations"
      ]
    ],
    [
      "Dot, projection & bisectors",
      "Dot product measures parallel component. Project onto a unit direction; for bisectors normalize both arms first.",
      [
        "Dot product",
        "Internal and external bisectors",
        "Scalar and vector projection",
        "Dot-product sign and orientation",
        "Orthogonal decomposition of a vector",
        "Cauchy–Schwarz equality and bounds",
        "Recover vector from projections and two independent basis vectors",
        "Unit bisector length and degenerate case",
        "Oriented projection onto plane normal"
      ]
    ],
    [
      "Cross product & area",
      "Cross product measures perpendicular area; use right-hand sign cycle. Normal direction changes when factors are swapped.",
      [
        "Cross product",
        "Unit normal and area",
        "Lagrange identity",
        "Cross product component sign cycle",
        "Area from diagonal vectors"
      ]
    ],
    [
      "Triple products & volume",
      "Scalar triple product is signed volume; vector triple product lies in the span of the last two vectors. Keep order.",
      [
        "Scalar triple product",
        "Vector triple product",
        "Four-vector identity",
        "Coplanarity of four position vectors",
        "Volume as base times perpendicular height"
      ]
    ]
  ],
  "Statistics": [
    [
      "Mean & updates",
      "Mean = total/count. Maintain the sum ledger when data are added, deleted, replaced or pooled.",
      [
        "Raw and grouped mean",
        "Assumed mean and step deviation",
        "Combined mean",
        "Correcting observations",
        "Mean as balancing point",
        "Mean of arithmetic progression observations",
        "Adding or deleting one observation",
        "Replace one observation without changing count"
      ]
    ],
    [
      "Median, mode & grouped classes",
      "Sort and locate the middle or modal class. Use cumulative frequency for median; check class widths for histogram and grouped interpretation.",
      [
        "Median of ordered data",
        "Grouped median",
        "Mode",
        "Empirical relation",
        "Class boundaries and cumulative frequency",
        "Histogram: unequal class widths",
        "Grouped median and modal-class information loss"
      ]
    ],
    [
      "Deviation & variance",
      "Variance = mean of squares − square of mean. Scale multiplies variance by a², shifts do not change it.",
      [
        "Variance and standard deviation",
        "Mean deviation about A",
        "Change of origin and scale",
        "Squared deviations",
        "Range and coefficient of variation",
        "Variance via assumed origin and step size",
        "Minimum squared deviation at mean",
        "Minimum absolute deviation at median",
        "Pairwise squared distance identity",
        "Bounds on variance and mean deviation",
        "Extension · Population versus sample variance distinction"
      ]
    ],
    [
      "Combining groups",
      "Pool second moments or add within-group variance and between-group mean distances; never average SDs directly.",
      [
        "Pooled variance",
        "Two-group cross term for pooled variance"
      ]
    ]
  ],
  "Probability & random variables": [
    [
      "Events & set algebra",
      "Draw disjoint Venn regions; union adds and subtracts overlap. Complement reverses the event without changing sample space.",
      [
        "Addition rule",
        "Sample space",
        "Complement and difference",
        "Three events",
        "Exactly one of two events",
        "Feasibility bounds on intersection",
        "Partition into four elementary event regions",
        "Exactly one and exactly two of three events",
        "At least two successes from three events"
      ]
    ],
    [
      "Conditional & independent events",
      "Conditional probability restricts the denominator to the known event. Multiply conditional factors; independence is an extra condition.",
      [
        "Conditional probability",
        "Multiplication rule",
        "Independent events",
        "Pairwise and mutual independence",
        "Independent trials",
        "Without replacement",
        "Conditional probability of complements",
        "Sampling without replacement dependence"
      ]
    ],
    [
      "Bayes & partitions",
      "Total probability sums branch probabilities. Bayes reverses the direction: favourable branch weight divided by total evidence weight.",
      [
        "Bayes theorem",
        "Total probability",
        "Bayes posterior odds shortcut"
      ]
    ],
    [
      "Discrete variables & expectation",
      "Expectation is weighted sum; variance = E(X²)−[E(X)]². Indicators add expectations; variance needs covariance if dependent.",
      [
        "Expectation and variance",
        "Binomial distribution",
        "Discrete probability distribution",
        "Linear combinations",
        "Covariance in a sum",
        "Indicator expectation for counts",
        "Extension · Hypergeometric mean and finite population correction",
        "Extension · Consecutive binomial mass ratio and mode",
        "Extension · Binomial generating polynomial",
        "Expected value versus probability of an outcome"
      ]
    ]
  ],
  "Trigonometric functions & identities": [
    [
      "Unit circle, values & signs",
      "Cos = horizontal, sin = vertical. Standard sin values are √(0,1,2,3,4)/2; reverse for cosine. Determine signs by quadrant.",
      [
        "Unit circle",
        "Degrees and radians",
        "Standard values",
        "Ranges and poles",
        "Periods and parity",
        "Complementary angles",
        "Allied angles",
        "Quadrant sign table from coordinates",
        "Horizontal versus vertical graph transforms",
        "Absolute-value trig periods",
        "Cofunction sum identities"
      ]
    ],
    [
      "Pythagorean & reciprocal identities",
      "Start from sin²+cos²=1, divide by cos² or sin². Factor sec²−tan² and csc²−cot² as differences of squares.",
      [
        "Pythagorean identities",
        "Difference of squares",
        "Power sums in sine and cosine",
        "Symmetric sine-cosine product range",
        "Secant–tangent reciprocal identity",
        "Cosecant–cotangent half-angle identity"
      ]
    ],
    [
      "Addition, multiples & half-angle",
      "Remember sin(A±B) and cos(A±B), then put A=B or A=2B. Half angle follows from cos2A; choose sign by quadrant.",
      [
        "Sine addition",
        "Cosine addition",
        "Tangent and cotangent addition",
        "Double angle",
        "Triple angle",
        "Half angle",
        "Rational substitution",
        "Doubling product"
      ]
    ],
    [
      "Sum/product & progression",
      "Use addition formulas to pair symmetric angles; setting A=(x+y)/2 and B=(x−y)/2 converts sums to products.",
      [
        "Product to sum",
        "Sine sum to product",
        "Cosine sum to product",
        "Tangent sum and difference",
        "Angles in progression",
        "Cosine arithmetic progression sum",
        "Equally spaced roots-of-unity trig sums"
      ]
    ],
    [
      "Equation, range & graph",
      "Rewrite a sin x+b cos x as R sin(x+φ), R=√(a²+b²). For solutions use principal angle, symmetry and period.",
      [
        "Amplitude and phase",
        "General trigonometric solutions",
        "Trig solution counting in a half-open period",
        "Quadratic trig equations as algebra",
        "Combined sinusoid range for fixed coefficients"
      ]
    ],
    [
      "Triangle relations",
      "A+B+C=π; relate sides to sine rule and cosine rule. Half-angle quantities follow from s and area.",
      [
        "Triangle angle identities",
        "Triangle half-angle products",
        "Sine and cosine rules",
        "Triangle area",
        "Triangle half angles",
        "Extension · Triangle inradius half-angle product",
        "Extension · Triangle circumradius and cosines"
      ]
    ]
  ],
  "Inverse trigonometric functions": [
    [
      "Principal ranges & domains",
      "Draw the restricted one-to-one branch. Inverse returns an angle in that range, not a reciprocal.",
      [
        "Principal sine and cosine",
        "Principal tangent and cotangent",
        "Inverse secant and cosecant",
        "Inverse notation is not reciprocal",
        "Domain constraint of a composite inverse",
        "Secant and cosecant principal ranges"
      ]
    ],
    [
      "Complement, negation & folding",
      "Check principal interval before simplifying. Use symmetry and folding (especially negative or out-of-range angles).",
      [
        "Complementary inverse pairs",
        "Negative arguments",
        "Principal value folding",
        "Cosine folding",
        "Mixed compositions",
        "Negative arguments of remaining inverses",
        "Arccotangent folding by periodicity"
      ]
    ],
    [
      "Reciprocal & right-triangle conversion",
      "Translate inverse arguments into a right triangle or signed quadrant coordinates, then read other ratios.",
      [
        "Reciprocal arguments",
        "Tangent of principal inverse cosine",
        "Reciprocal arcsine and arccosine conversion",
        "Arcsine of rational unit-circle expression",
        "Arccosine of rational unit-circle expression",
        "Principal square-root half-angle folds",
        "Inverse complementary expression with a radical"
      ]
    ],
    [
      "Addition & reversible equations",
      "Use tan(A±B) or sin(A+B), then correct the quadrant so the angle belongs to the required range. Check original equations.",
      [
        "Arctangent addition",
        "Inverse double angle",
        "Inverse sine addition",
        "Arctangent subtraction quadrant correction",
        "Equal-argument tangent double angle",
        "Inverse-angle equation reversible checks",
        "Arctangent telescoping with consecutive products"
      ]
    ]
  ]
};
function organizeMathematicsNotes(chapter, notes) {
  const families = mathematicsFormulaFamilies[chapter] || [];
  const lookup = new Map();
  const order = new Map();
  let position = 0;
  families.forEach(([family, pattern, labels], familyIndex) => {
    const master = labels.find(label => {
      const row = notes.find(n => n.label === label);
      return row && row.eq.length && !row.extension && !/^Extension\\b/i.test(label);
    });
    labels.forEach(label => {
      lookup.set(label, {family, pattern, familyIndex, master: label === master});
      order.set(label, position++);
    });
  });
  // Unknown future cards remain visible; no formulas are ever filtered or silently discarded.
  return notes.map((row, index) => ({...row, memory: lookup.get(row.label) || {
    family: 'Additional relations', pattern: 'Connect the formula to its definition and check its conditions.', familyIndex: families.length, master:false
  }, memoryOrder: order.has(row.label) ? order.get(row.label) : position + index}))
    .sort((a,b) => a.memoryOrder - b.memoryOrder);
}
