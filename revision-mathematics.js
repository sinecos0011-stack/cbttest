// Original Mathematics revision. Units 1–14. Scope: NTA JEE Main 2027.
const mathematicsNotes = [
 [
  "Sets and relations",
  "Difference as a complement inside the universe",
  [
   "A\\setminus B=A\\cap B^c",
   "(A\\setminus B)^c=A^c\\cup B"
  ],
  "Difference commutative nahi hota. Complement universal set ke relative hota hai; universe specify karo."
 ],
 [
  "Sets and relations",
  "Partition by two membership tests",
  [
   "U=(A\\cap B)\\sqcup(A\\setminus B)\\sqcup(B\\setminus A)\\sqcup(A^c\\cap B^c)"
  ],
  "Har element exactly one region mein hai. Venn region counts ko disjoint pieces mein solve karo."
 ],
 [
  "Sets and relations",
  "One-way subset tests",
  [
   "A\\subseteq B\\iff A\\cap B=A\\iff A\\cup B=B",
   "A\\subseteq B\\iff A\\setminus B=\\varnothing"
  ],
  "Set equality prove karne ke liye dono inclusions chahiye. Intersection chhota set aur union bada set hona chahiye."
 ],
 [
  "Sets and relations",
  "Bounding overlap from cardinalities",
  [
   "\\max(0,a+b-N)\\le\\lvert A\\cap B\\rvert\\le\\min(a,b)",
   "\\max(a,b)\\le\\lvert A\\cup B\\rvert\\le\\min(N,a+b)"
  ],
  "N universal set size hai, a,b finite set sizes hain. Maximum overlap containment se; minimum overlap disjointness tak ho sakta hai."
 ],
 [
  "Sets and relations",
  "Convert percentage data to exclusive counts",
  [
   "\\lvert A\\setminus B\\rvert=\\lvert A\\rvert-\\lvert A\\cap B\\rvert"
  ],
  "Both given ho toh exclusive A/B ke liye subtract karo. At least one aur neither interchangeable nahi hain."
 ],
 [
  "Sets and relations",
  "Three-set exactly and at least totals",
  [
   "S_1=a+b+c,\\quad S_2=ab+bc+ca,\\quad T=abc",
   "N_{\\ge2}=S_2-2T",
   "N_{=1}=S_1-2S_2+3T"
  ],
  "Yahaan ab notation |A∩B| hai, product nahi. Triple element pairwise sum mein teen baar count hota hai."
 ],
 [
  "Sets and relations",
  "Disjoint cover means partition",
  [
   "A_i\\cap A_j=\\varnothing\\ (i\\ne j),\\quad\\bigcup_iA_i=U",
   "\\left\\lvert\\bigcup_i A_i\\right\\rvert=\\sum_i\\lvert A_i\\rvert"
  ],
  "Partition ke blocks nonempty hone chahiye; cover overlap kar sakta hai. Equivalence classes naturally partition banate hain."
 ],
 [
  "Sets and relations",
  "Power sets preserve intersections",
  [
   "\\mathcal P(A\\cap B)=\\mathcal P(A)\\cap\\mathcal P(B)",
   "\\mathcal P(A)\\cup\\mathcal P(B)\\subseteq\\mathcal P(A\\cup B)"
  ],
  "Union inclusion strict hota hai agar dono sets mein exclusive elements hain; mixed subset union of power sets mein nahi ho sakta."
 ],
 [
  "Sets and relations",
  "Restricted subset count",
  [
   "\\#\\{S:B\\subseteq S\\subseteq A\\}=2^{\\lvert A\\rvert-\\lvert B\\rvert}\\quad(B\\subseteq A)"
  ],
  "Mandatory elements fixed, baaki independent binary choices. If B not subset of A, zero."
 ],
 [
  "Sets and relations",
  "Count subsets avoiding one specific pair",
  [
   "N=2^n-2^{n-2}=3\\cdot2^{n-2}\\quad(n\\ge2)"
  ],
  "A pair ke dono elements simultaneously forbidden hain; exactly one ya none allowed. Pair choices 00,01,10."
 ],
 [
  "Sets and relations",
  "Inverse relation and property preservation",
  [
   "R^{-1}=\\{(b,a):(a,b)\\in R\\}",
   "R\\text{ symmetric}\\iff R=R^{-1}"
  ],
  "Arrow reverse karo. Reflexivity aur transitivity inverse mein preserve hoti hain, symmetry bhi."
 ],
 [
  "Sets and relations",
  "Reflexive and symmetric simultaneously",
  [
   "N=2^{\\binom n2}"
  ],
  "Diagonal mandatory hain; har unordered distinct pair ke dono arrows simultaneously include/exclude karo."
 ],
 [
  "Sets and relations",
  "Antisymmetry versus asymmetry",
  [
   "aRb\\land bRa\\Rightarrow a=b",
   "\\text{asymmetric: }aRb\\Rightarrow\\neg(bRa)"
  ],
  "Antisymmetric relation loops allow karti hai, asymmetric loops forbid karti hai. Dono symmetry ke simple negation nahi hain."
 ],
 [
  "Sets and relations",
  "Count antisymmetric self-relations",
  [
   "N=2^n3^{\\binom n2}",
   "N_{\\rm reflexive,antisym}=3^{\\binom n2}"
  ],
  "Every diagonal independent yes/no; distinct pair mein forward only, reverse only, or neither. Transitivity impose nahi ki gayi."
 ],
 [
  "Sets and relations",
  "Divisibility and congruence relations",
  [
   "a\\mid b\\land b\\mid c\\Rightarrow a\\mid c",
   "a\\equiv b\\pmod m\\iff m\\mid(a-b)"
  ],
  "Positive integers pe divisibility reflexive, antisymmetric, transitive; positive integer m ke modulo congruence equivalence hai. Congruence classes residues ke groups hain."
 ],
 [
  "Functions and composition",
  "Range versus codomain",
  [
   "f:A\\to B,\\quad f(A)\\subseteq B",
   "f\\text{ onto}\\iff f(A)=B"
  ],
  "Range actual outputs, codomain declared target set hai. Same expression par codomain change se onto property change hoti hai."
 ],
 [
  "Functions and composition",
  "Injectivity via equality cancellation",
  [
   "f(u)=f(v)\\Rightarrow u=v"
  ],
  "Algebraic check mein all admissible u,v consider karo. Strict monotonicity sufficient hai but necessary nahi."
 ],
 [
  "Functions and composition",
  "Count injective maps between finite sets",
  [
   "N_{\\rm injective}=\\frac{n!}{(n-m)!}\\quad(0\\le m\\le n)",
   "N=0\\quad(m>n)"
  ],
  "m domain, n codomain. Sequential distinct output choose karo."
 ],
 [
  "Functions and composition",
  "Count surjections by missing targets",
  [
   "N_{\\rm onto}=\\sum_{k=0}^{n}(-1)^k\\binom nk(n-k)^m\\quad(m,n\\ge1)"
  ],
  "At least one target unused wale maps inclusion-exclusion se remove karo. m<n ho toh zero."
 ],
 [
  "Functions and composition",
  "Equal finite sizes: injective iff onto",
  [
   "\\lvert A\\rvert=\\lvert B\\rvert<\\infty\\Rightarrow\\text{one-one}\\iff\\text{onto}"
  ],
  "Infinite sets ke liye assertion false: natural numbers par n→n+1 injective hai but onto nahi."
 ],
 [
  "Functions and composition",
  "Composition domain as preimage",
  [
   "D_{g\\circ f}=\\{x\\in D_f:f(x)\\in D_g\\}"
  ],
  "Inner function defined hona plus inner output outer domain mein hona mandatory. Simplified expression domain ko enlarge nahi kar sakta."
 ],
 [
  "Functions and composition",
  "Composition of one-one and onto maps",
  [
   "f,g\\text{ injective}\\Rightarrow g\\circ f\\text{ injective}",
   "f,g\\text{ surjective}\\Rightarrow g\\circ f\\text{ surjective}"
  ],
  "Composition one-one ho toh inner f one-one; onto ho toh outer g onto. Converse individual properties alone se guaranteed nahi."
 ],
 [
  "Functions and composition",
  "Preimage preserves every Boolean operation",
  [
   "f^{-1}(U\\cap V)=f^{-1}(U)\\cap f^{-1}(V)",
   "f^{-1}(B\\setminus U)=A\\setminus f^{-1}(U)"
  ],
  "Preimage ke liye inverse function exist karna necessary nahi. Forward image difference ke saath same property generally nahi."
 ],
 [
  "Functions and composition",
  "Fixed point under an involution",
  [
   "f\\circ f=I\\Rightarrow f^{-1}=f",
   "f(x)=x\\text{ or two-element orbit}"
  ],
  "Self-inverse map cycles length at most 2; fixed points possible. Identity only solution nahi."
 ],
 [
  "Functions and composition",
  "Inverse of a linear fractional map",
  [
   "f(x)=\\frac{ax+b}{cx+d},\\quad ad-bc\\ne0",
   "f^{-1}(y)=\\frac{b-dy}{cy-a}"
  ],
  "c≠0 so x≠−d/c and y≠a/c. c=0 reduces to affine, provided denominator d nonzero."
 ],
 [
  "Functions and composition",
  "Inverse after restricting a branch",
  [
   "f(x)=x^2\\ (x\\ge0)\\Rightarrow f^{-1}(y)=\\sqrt y",
   "f(x)=x^2\\ (x\\le0)\\Rightarrow f^{-1}(y)=-\\sqrt y"
  ],
  "Domain restriction se injectivity restore hoti hai; correct branch choose karna crucial."
 ],
 [
  "Functions and composition",
  "Pigeonhole check for non-injectivity",
  [
   "\\lvert A\\rvert>\\lvert B\\rvert\\Rightarrow\\exists x_1\\ne x_2:f(x_1)=f(x_2)"
  ],
  "Finite domains mein collision avoid nahi ho sakti. More codomain elements se onto impossible."
 ],
 [
  "Functions and composition",
  "Inverse of ordered compositions",
  [
   "(h\\circ g\\circ f)^{-1}=f^{-1}\\circ g^{-1}\\circ h^{-1}"
  ],
  "Operations reverse order mein undo hote hain. Every map appropriate bijection honi chahiye."
 ],
 [
  "Functions and composition",
  "Number of maps with a specified image size",
  [
   "N_{\\lvert f(A)\\rvert=r}=\\binom nr\\sum_{k=0}^{r}(-1)^k\\binom rk(r-k)^m"
  ],
  "First r targets choose; then those exact r targets par onto function count karo. 1≤r≤min(m,n)."
 ],
 [
  "Complex numbers",
  "Complex equation via real and imaginary parts",
  [
   "z_1=z_2\\iff \\Re z_1=\\Re z_2,\\ \\Im z_1=\\Im z_2",
   "z+\\bar z=2\\Re z,\\quad z-\\bar z=2i\\Im z"
  ],
  "Complex equality two real constraints hai. Real quantity z=conjugate, pure imaginary z=−conjugate."
 ],
 [
  "Complex numbers",
  "Argument from quadrant not plain arctangent",
  [
   "\\tan\\theta=y/x\\ (x\\ne0),\\quad \\theta=\\operatorname{atan2}(y,x)",
   "\\arg(0)\\text{ undefined}"
  ],
  "x,y ke signs se quadrant decide karo; principal range convention commonly (−π,π]."
 ],
 [
  "Complex numbers",
  "Reciprocal as inversion and reflection",
  [
   "\\frac1z=\\frac{\\bar z}{\\lvert z\\rvert^2}\\quad(z\\ne0)",
   "z=re^{i\\theta}\\Rightarrow 1/z=r^{-1}e^{-i\\theta}"
  ],
  "Origin radial inversion followed by reflection across real axis. Unit circle par reciprocal equals conjugate."
 ],
 [
  "Complex numbers",
  "Dot product and oriented planar area via complex numbers",
  [
   "\\Re(z_1\\bar z_2)=x_1x_2+y_1y_2",
   "\\Im(\\bar z_1z_2)=x_1y_2-y_1x_2"
  ],
  "Perpendicular nonzero vectors real dot=0; collinear vectors oriented area=0. Reversing order flips imaginary sign."
 ],
 [
  "Complex numbers",
  "Complex collinearity and perpendicularity",
  [
   "\\frac{z-a}{b-a}\\in\\mathbb R\\iff z,a,b\\text{ collinear}",
   "\\frac{z-a}{b-a}\\in i\\mathbb R\\iff (z-a)\\perp(b-a)"
  ],
  "b≠a. Zero displacement algebra criterion satisfy karta hai but nonzero vector angle defined hona chahiye."
 ],
 [
  "Complex numbers",
  "Perpendicular bisector locus in linear form",
  [
   "\\lvert z-a\\rvert=\\lvert z-b\\rvert",
   "2\\Re[z(\\bar b-\\bar a)]=\\lvert b\\rvert^2-\\lvert a\\rvert^2"
  ],
  "Square both nonnegative distances. |z|² cancel; line through midpoint perpendicular to joining segment (a≠b)."
 ],
 [
  "Complex numbers",
  "Circle equation by conjugate expansion",
  [
   "\\lvert z-c\\rvert=r",
   "z\\bar z-z\\bar c-\\bar zc+\\lvert c\\rvert^2-r^2=0"
  ],
  "Positive radius circle; r=0 point. Real coefficients of x,y read centre directly."
 ],
 [
  "Complex numbers",
  "Apollonius centre and radius",
  [
   "\\lvert z-a\\rvert=k\\lvert z-b\\rvert,\\ k>0,\\ k\\ne1",
   "c=\\frac{a-k^2b}{1-k^2},\\quad r=\\frac{k\\lvert a-b\\rvert}{\\lvert1-k^2\\rvert}"
  ],
  "a≠b. k=1 perpendicular bisector, not ordinary circle; ratio version z=b excludes denominator zero."
 ],
 [
  "Complex numbers",
  "Argument difference as a ray",
  [
   "\\arg(z-a)=\\theta\\iff z=a+te^{i\\theta},\\quad t>0"
  ],
  "Starting point a excluded. tan equation generally full line deti hai; correct ray use karo."
 ],
 [
  "Complex numbers",
  "Angular locus from chord and fixed angle",
  [
   "\\arg\\frac{z-a}{z-b}=\\theta\\ (0<\\lvert\\theta\\rvert<\\pi)",
   "R=\\frac{\\lvert a-b\\rvert}{2\\lvert\\sin\\theta\\rvert}"
  ],
  "Circle arc containing neither a nor b; sign of angle selects relevant arc. θ=0 or π cases collinear portions."
 ],
 [
  "Complex numbers",
  "Root polygons and their centroid",
  [
   "z_k=R e^{i(\\theta+2k\\pi)/n},\\ k=0,\\ldots,n-1",
   "\\sum_{k=0}^{n-1}z_k=0\\quad(n\\ge2)"
  ],
  "Uniform angular spacing; common rotation geometry preserve karti hai. For n≥3 regular polygon, n=2 antipodes."
 ],
 [
  "Complex numbers",
  "Root of unity filters for powers",
  [
   "\\sum_{k=0}^{n-1}\\omega^{mk}=\\begin{cases}n&n\\mid m\\\\0&n\\nmid m\\end{cases}"
  ],
  "ω primitive n-th root hona chahiye. Negative integer m bhi valid hai."
 ],
 [
  "Complex numbers",
  "Conjugate roots of real polynomial",
  [
   "P\\in\\mathbb R[x],\\quad P(z)=0\\Rightarrow P(\\bar z)=0"
  ],
  "Nonreal roots paired with same multiplicity. Coefficients complex ho toh conjugate root forced nahi."
 ],
 [
  "Complex numbers",
  "Complex powers using periodic i cycles",
  [
   "i^{4k}=1,\\quad i^{4k+1}=i,\\quad i^{4k+2}=-1,\\quad i^{4k+3}=-i"
  ],
  "Exponent modulo 4 reduce karo. Negative integer powers bhi remainder convention ke saath."
 ],
 [
  "Complex numbers",
  "Modulus extremum of points on a circle",
  [
   "\\lvert z-c\\rvert=r\\Rightarrow\\bigl\\lvert\\lvert c\\rvert-r\\bigr\\rvert\\le\\lvert z\\rvert\\le\\lvert c\\rvert+r"
  ],
  "Max/min distances origin-centre line par attain hote hain. c=0 case constant; inequality for disk min differs."
 ],
 [
  "Quadratic equations",
  "Root midpoint and half-gap",
  [
   "m=\\frac{\\alpha+\\beta}{2}=-\\frac b{2a}",
   "h=\\frac{\\alpha-\\beta}{2},\\quad h^2=\\frac{\\Delta}{4a^2}",
   "a(x-m)^2-\\frac{\\Delta}{4a}=0"
  ],
  "Roots m±h, jahan h²=Δ/(4a²). Roots real iff Δ≥0; tab unka distance |α−β|=√Δ/|a| hai."
 ],
 [
  "Quadratic equations",
  "Symmetric and antisymmetric root expressions",
  [
   "\\alpha^2+\\beta^2=S^2-2P",
   "\\alpha^3+\\beta^3=S^3-3PS",
   "\\alpha^2-\\beta^2=(\\alpha-\\beta)S"
  ],
  "S=α+β, P=αβ. Antisymmetric expression ka sign root ordering par depend karta hai."
 ],
 [
  "Quadratic equations",
  "Reciprocal root equation",
  [
   "a x^2+bx+c=0,\\ c\\ne0",
   "c t^2+bt+a=0\\quad(t=1/x)"
  ],
  "c≠0 ho toh αβ=c/a≠0, isliye reciprocal roots defined hain. t=1/x rakhne par ct²+bt+a=0 milta hai."
 ],
 [
  "Quadratic equations",
  "Shift and scale root equations",
  [
   "t=u\\alpha+v,\\quad u\\ne0",
   "a(t-v)^2+bu(t-v)+cu^2=0"
  ],
  "u≠0 par har original root α, nayi variable mein t=uα+v banega. x=(t−v)/u substitute karke denominator clear karo."
 ],
 [
  "Quadratic equations",
  "Squares of roots without computing radicals",
  [
   "\\alpha^2+\\beta^2=S^2-2P,\\quad\\alpha^2\\beta^2=P^2",
   "t^2-(S^2-2P)t+P^2=0"
  ],
  "If α=−β then squared roots coincide; multiplicity preserved."
 ],
 [
  "Quadratic equations",
  "Opposite-side root test at a point",
  [
   "f(k)/a<0\\iff\\alpha<k<\\beta"
  ],
  "Real f with a≠0. Strict negative ratio automatically ensures two distinct real roots."
 ],
 [
  "Quadratic equations",
  "Both roots left or right of a threshold",
  [
   "\\alpha,\\beta>k\\iff\\Delta\\ge0,\\ -b/(2a)>k,\\ f(k)/a>0",
   "\\alpha,\\beta<k\\iff\\Delta\\ge0,\\ -b/(2a)<k,\\ f(k)/a>0"
  ],
  "Real roots ke liye dono roots [l,r] mein iff l≤r, D≥0, S−2l≥0, S−2r≤0, f(l)/a≥0 aur f(r)/a≥0. Equalities endpoint ya repeated-root cases cover karti hain."
 ],
 [
  "Quadratic equations",
  "Two roots inside a closed interval",
  [
   "\\Delta\\ge0,\\quad l\\le -b/(2a)\\le r",
   "f(l)/a\\ge0,\\quad f(r)/a\\ge0"
  ],
  "Equivalent to both roots in [l,r] for real quadratic with l≤r. Endpoint signs must normalize by a."
 ],
 [
  "Quadratic equations",
  "Exactly one root in an open interval",
  [
   "f(l)f(r)<0\\Rightarrow\\text{exactly one root in }(l,r)"
  ],
  "For degree 2 and real coeffs, strict opposite endpoint signs imply exactly one simple root. Equal signs can hide double root; endpoints zero special."
 ],
 [
  "Quadratic equations",
  "Universal sign via normalized vertex",
  [
   "ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2-\\frac\\Delta{4a}",
   "f(x)>0\\ \\forall x\\in\\mathbb R\\iff a>0,\\Delta<0"
  ],
  "For ≥ instead of > use Δ≤0; negative universally flips a<0 and Δ<0."
 ],
 [
  "Quadratic equations",
  "Two quadratics share a root by elimination",
  [
   "a_2f_1(x)-a_1f_2(x)=(a_2b_1-a_1b_2)x+(a_2c_1-a_1c_2)"
  ],
  "Cancel x², solve candidate root then substitute into both. If residual identically zero, proportional polynomials."
 ],
 [
  "Quadratic equations",
  "Perfect square criterion for a quadratic polynomial",
  [
   "ax^2+bx+c=(px+q)^2\\iff a>0,\\ b^2=4ac\\quad(a\\ne0)"
  ],
  "Real polynomial ax²+bx+c, a≠0, is a square of a real linear polynomial iff a>0 and D=0. If a<0 and D=0, it is the negative of such a square."
 ],
 [
  "Quadratic equations",
  "Parameter count by horizontal line",
  [
   "f(x)=k\\iff ax^2+bx+c-k=0",
   "\\Delta(k)=b^2-4a(c-k)"
  ],
  "a>0 par y=k horizontal line ko vertex level m=−D/(4a) se compare karo: k>m par 2 distinct real roots, k=m par 1 distinct repeated root, k<m par none."
 ],
 [
  "Quadratic equations",
  "Quadratic from roots and a point",
  [
   "f(x)=a(x-\\alpha)(x-\\beta)",
   "f(k)=a(k-\\alpha)(k-\\beta)"
  ],
  "f(x)=a(x−α)(x−β) mein α,β real hon toh factor signs se intervals milte hain. Kisi k≠α,β par f(k) pata ho toh a=f(k)/((k−α)(k−β))."
 ],
 [
  "Matrices and determinants",
  "Order compatibility for a matrix equation",
  [
   "A_{m\\times n}B_{n\\times p}=C_{m\\times p}"
  ],
  "Inner dimensions match, outer dimensions answer. AB defined but BA not necessarily; equality comparison needs equal orders."
 ],
 [
  "Matrices and determinants",
  "Entry-by-entry multiplication identity",
  [
   "(AB)_{ij}=\\sum_{k=1}^{n}a_{ik}b_{kj}"
  ],
  "i-th row from A, j-th column from B. AB generally not entry-wise product."
 ],
 [
  "Matrices and determinants",
  "Unique symmetric and skew-symmetric split",
  [
   "A=\\frac{A+A^T}2+\\frac{A-A^T}2",
   "S^T=S,\\quad K^T=-K"
  ],
  "Square real matrix. Skew-symmetric diagonal zero; decomposition unique because common intersection zero matrix."
 ],
 [
  "Matrices and determinants",
  "Transpose powers and scalar factors",
  [
   "(AB)^T=B^TA^T",
   "(A^n)^T=(A^T)^n",
   "(\\lambda A)^T=\\lambda A^T"
  ],
  "Product order reverse. A symmetric ho toh powers symmetric, two symmetric matrices ka product symmetric iff commute."
 ],
 [
  "Matrices and determinants",
  "Determinant of skew-symmetric odd order",
  [
   "A^T=-A\\Rightarrow\\det A=(-1)^n\\det A",
   "n\\text{ odd}\\Rightarrow\\det A=0"
  ],
  "Over real numbers. Even order skew matrix determinant can be nonzero."
 ],
 [
  "Matrices and determinants",
  "Factor a common scalar one row at a time",
  [
   "\\det(\\lambda A)=\\lambda^n\\det A"
  ],
  "n×n determinant scales across all n rows independently. Single row scaling by λ gives one λ."
 ],
 [
  "Matrices and determinants",
  "Block triangular determinant",
  [
   "\\det\\begin{pmatrix}A&B\\\\0&D\\end{pmatrix}=\\det A\\det D"
  ],
  "A,D square blocks. Off-diagonal B arbitrary; both triangular block orientation versions valid."
 ],
 [
  "Matrices and determinants",
  "Determinant multilinearity in one row",
  [
   "\\det(R_i+S_i,\\ldots)=\\det(R_i,\\ldots)+\\det(S_i,\\ldots)"
  ],
  "Other rows fixed. Entire matrix determinant of A+B generally not sum of determinants."
 ],
 [
  "Matrices and determinants",
  "Row replacement preserves the determinant",
  [
   "R_i\\leftarrow R_i+kR_j,\\quad i\\ne j\\ \\Rightarrow\\ D_{\\rm new}=D_{\\rm old}"
  ],
  "Add multiple of another row, not self. Two operations sequentially correctly tracked."
 ],
 [
  "Matrices and determinants",
  "Adjugate for a two-by-two matrix",
  [
   "A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}",
   "\\operatorname{adj}A=\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}"
  ],
  "Swap diagonal entries, negate off-diagonal; divide by determinant only if nonzero to obtain inverse."
 ],
 [
  "Matrices and determinants",
  "Solve matrix equation with the multiplication side respected",
  [
   "AX=B\\Rightarrow X=A^{-1}B",
   "XA=B\\Rightarrow X=BA^{-1}"
  ],
  "Invertible square A required. Multiplication inverse on wrong side generally fails."
 ],
 [
  "Matrices and determinants",
  "Inverse after scalar and product operations",
  [
   "(kA)^{-1}=k^{-1}A^{-1}\\quad(k\\ne0)",
   "(A^T)^{-1}=(A^{-1})^T",
   "(AB)^{-1}=B^{-1}A^{-1}"
  ],
  "Matrices square invertible, same order. Inverse of A+B no analogous simple identity."
 ],
 [
  "Matrices and determinants",
  "Determinant from inverse or adjugate",
  [
   "\\det(A^{-1})=(\\det A)^{-1}",
   "\\det(\\operatorname{adj}A)=(\\det A)^{n-1}"
  ],
  "Second identity for n≥2 even when singular. For n=1 adjugate [1]."
 ],
 [
  "Matrices and determinants",
  "Linear equations with determinant zero",
  [
   "A\\mathbf x=\\mathbf b,\\quad\\det A=0"
  ],
  "Unique solution impossible, so either no solution or infinitely many. Row elimination augmented matrix distinguish karta hai."
 ],
 [
  "Matrices and determinants",
  "Extension · Nilpotent finite geometric sum",
  [
   "N^k=0\\Rightarrow(I-N)^{-1}=I+N+\\cdots+N^{k-1}"
  ],
  "Multiplying gives I−N^k=I. Negative sign I+N case series alternates. Matrix finite power trick."
 ],
 [
  "Permutations and combinations",
  "Count complement when positive condition is awkward",
  [
   "N(E)=N(U)-N(E^c)"
  ],
  "At least one often 1−none. Universe constraints exactly same maintain karo; permutation vs combination separate."
 ],
 [
  "Permutations and combinations",
  "Choose ordered versus unordered",
  [
   "{}^nP_r=r!\\,{}^nC_r"
  ],
  "Select then assign order. Distinct positions matter toh arrangement; group only ho toh combination."
 ],
 [
  "Permutations and combinations",
  "Adjacent pair by subtraction",
  [
   "N_{\\rm nonadj}=n!-2(n-1)!\\quad(n\\ge2)"
  ],
  "Two specified distinct objects together as block; internal 2 orientations. Linear arrangement all n distinct."
 ],
 [
  "Permutations and combinations",
  "Multiple specified groups as blocks",
  [
   "N=(n-\\sum_i k_i+m)!\\,\\prod_i k_i!"
  ],
  "m disjoint labelled groups each size k_i, all n distinct objects; each group internally permutable. Overlapping groups invalid for independent product."
 ],
 [
  "Permutations and combinations",
  "Circular arrangements with adjacent pair",
  [
   "N=2(n-2)!\\quad(n\\ge3)"
  ],
  "Oriented circles modulo rotations only; specified adjacent pair collapsed into block, two internal orders. Mirror not identified."
 ],
 [
  "Permutations and combinations",
  "Gaps with distinct separators",
  [
   "N=p!\\binom{p+1}q q!\\quad(q\\le p+1)"
  ],
  "p distinct type-A fixed ordering choices; insert q distinct type-B into separate gaps for no B adjacency. Linear arrangement."
 ],
 [
  "Permutations and combinations",
  "No adjacent selection on a line",
  [
   "N=\\binom{n-r+1}{r}\\quad(0\\le r\\le\\lceil n/2\\rceil)"
  ],
  "Choose r increasing positions separated by ≥2; subtract i−1 from ith position. Out of range count zero."
 ],
 [
  "Permutations and combinations",
  "No adjacent selection on a circle",
  [
   "N=\\frac{n}{n-r}\\binom{n-r}{r}\\quad(0\\le r\\le\\lfloor n/2\\rfloor,\\ n\\ge2)"
  ],
  "Labelled n circular positions. Fix one marked vertex chosen/not chosen; same formula counts subsets not rotations."
 ],
 [
  "Permutations and combinations",
  "Stars and bars after lower bounds",
  [
   "x_1+\\cdots+x_r=N,\\ x_i\\ge a_i",
   "\\#=\\binom{N-\\sum_i a_i+r-1}{r-1}"
  ],
  "Integer variables, r≥1; residual N−sum a_i negative toh zero."
 ],
 [
  "Permutations and combinations",
  "Distributions to labelled nonempty boxes",
  [
   "N=\\sum_{k=0}^r(-1)^k\\binom rk(r-k)^n"
  ],
  "n≥1 distinct items and r≥1 distinct boxes. Each assignment maps one item to one box; all boxes must be used. n<r par zero."
 ],
 [
  "Permutations and combinations",
  "Repeated letter arrangement with fixed letter slots",
  [
   "N=\\frac{n!}{m_1!m_2!\\cdots m_k!}"
  ],
  "Total n, repeated types counts m_i. Fixed slot(s) fill first, then decrement respective multiplicities."
 ],
 [
  "Permutations and combinations",
  "Digit arrangements with leading zero removed",
  [
   "N={}^{n}P_r-{}^{n-1}P_{r-1}"
  ],
  "Available n distinct digits include 0, no repetition, length r≥1. For 1-digit 0 inclusion convention question-specific."
 ],
 [
  "Permutations and combinations",
  "Selections from two types with quota",
  [
   "N=\\sum_{i=L}^{U}\\binom ai\\binom b{r-i}"
  ],
  "Choose i from group A, r−i from B. Range clips available group sizes; groups disjoint."
 ],
 [
  "Permutations and combinations",
  "Pairs of disjoint committees",
  [
   "N=\\binom nk\\binom{n-k}l"
  ],
  "Two labelled committees sizes k,l, disjoint. If identical role and equal nonzero size, unlabelled pair divide by 2."
 ],
 [
  "Permutations and combinations",
  "Extension · Lattice paths and forbidden cell",
  [
   "N_{(0,0)\\to(a,b)}=\\binom{a+b}a",
   "N_{\\text{through }(i,j)}=\\binom{i+j}i\\binom{a+b-i-j}{a-i}"
  ],
  "Right/up monotone steps only. Forbidden cell paths total minus through count; multiple cells need overlap handling."
 ],
 [
  "Binomial theorem",
  "General term when exponents have opposite sign",
  [
   "(ax^p+b x^q)^n:\\quad T_{r+1}=\\binom nr a^{n-r}b^r x^{pn+(q-p)r}"
  ],
  "p,q integer or rational where powers defined. Set exponent desired, solve r then check 0≤r≤n integer."
 ],
 [
  "Binomial theorem",
  "Constant term condition in Laurent expansion",
  [
   "(ax^p+bx^{-q})^n:\\quad r=\\frac{pn}{p+q}"
  ],
  "p,q>0; integer r required. No constant term if pn not divisible by p+q for positive integer exponents."
 ],
 [
  "Binomial theorem",
  "Negative sign bookkeeping in binomial terms",
  [
   "(a-b)^n=\\sum_{r=0}^{n}(-1)^r\\binom nr a^{n-r}b^r"
  ],
  "r odd gives negative coefficient. If a or b also signed, include their powers."
 ],
 [
  "Binomial theorem",
  "Product coefficient via convolution",
  [
   "[x^k](P Q)=\\sum_{r+s=k}[x^r]P\\,[x^s]Q"
  ],
  "Exponent target from all ordered pairs summing k. Vandermonde special case when both polynomials same binomial base."
 ],
 [
  "Binomial theorem",
  "Coefficient sum on a restricted parity",
  [
   "E=\\frac{P(1)+P(-1)}2,\\quad O=\\frac{P(1)-P(-1)}2"
  ],
  "Even/odd exponent coefficient sums, not even/odd term index. Polynomial evaluation ±1 works regardless signs."
 ],
 [
  "Binomial theorem",
  "Weighted coefficient sum from derivatives",
  [
   "\\sum_r r a_r=P\\prime(1)",
   "\\sum_r r(r-1)a_r=P\\prime\\prime(1)",
   "\\sum_r r^2a_r=P\\prime\\prime(1)+P\\prime(1)"
  ],
  "For P(x)=sum a_r x^r, exponent weights; if term indices one-based, shift weights accordingly."
 ],
 [
  "Binomial theorem",
  "Alternating weighted coefficient sums",
  [
   "\\sum_r(-1)^r r a_r=-P\\prime(-1)",
   "\\sum_r(-1)^r r(r-1)a_r=P\\prime\\prime(-1)"
  ],
  "Derivative drops exponent; evaluate at −1 and restore factor sign (−1)^m for m-th falling factorial."
 ],
 [
  "Binomial theorem",
  "Consecutive binomial coefficient ratio",
  [
   "\\frac{\\binom n{r+1}}{\\binom nr}=\\frac{n-r}{r+1}"
  ],
  "Ratio >1 then up, <1 then down; tie at equal ratio. Only 0≤r<n."
 ],
 [
  "Binomial theorem",
  "Largest coefficient versus largest numerical term",
  [
   "\\frac{\\lvert T_{r+2}\\rvert}{\\lvert T_{r+1}\\rvert}=\\frac{n-r}{r+1}\\lvert b/a\\rvert"
  ],
  "a,b nonzero. Coefficient peak around middle but weighted numerical terms shift. Signs separate from magnitude."
 ],
 [
  "Binomial theorem",
  "Symmetric binomial coefficient pairing",
  [
   "\\binom nr=\\binom n{n-r}",
   "\\sum_{r=0}^n r\\binom nr=n2^{n-1}"
  ],
  "r and n−r index weights add to n. Works n≥1."
 ],
 [
  "Binomial theorem",
  "Sums with denominator r+1",
  [
   "\\frac1{r+1}\\binom nr=\\frac1{n+1}\\binom{n+1}{r+1}",
   "\\sum_{r=0}^n\\frac{\\binom nr}{r+1}=\\frac{2^{n+1}-1}{n+1}"
  ],
  "Shift into full binomial sum minus missing index zero. Integral of (1+x)^n on [0,1] alternate route."
 ],
 [
  "Binomial theorem",
  "Odd and even powers in a conjugate pair",
  [
   "(a+b)^n+(a-b)^n=2\\sum_{r\\ \\mathrm{even}}\\binom nr a^{n-r}b^r",
   " (a+b)^n-(a-b)^n=2\\sum_{r\\ \\mathrm{odd}}\\binom nr a^{n-r}b^r"
  ],
  "Adding cancels odd r, subtracting cancels even r. Radical cancellation especially useful for √integer."
 ],
 [
  "Binomial theorem",
  "Binomial remainder using first surviving terms",
  [
   "(1+k)^n\\equiv1+nk\\pmod{k^2}",
   "(a+km)^n\\equiv a^n\\pmod m"
  ],
  "Integer n≥0, modulus nonzero. Terms with k² vanish modulo k²; higher powers not needed."
 ],
 [
  "Binomial theorem",
  "Extension · Multinomial coefficient",
  [
   "[x^ay^bz^c](x+y+z)^n=\\frac{n!}{a!b!c!}\\ (a+b+c=n)"
  ],
  "Counts choice of a,b,c slots. If exponents mismatch total n, coefficient zero. Can alternatively apply two binomials."
 ],
 [
  "Sequences and series",
  "Arithmetic progression from midpoint symmetry",
  [
   "a_i+a_j=2a_{(i+j)/2}\\quad(i+j\\text{ even})",
   "a_i+a_j=a_k+a_l\\quad(i+j=k+l)"
  ],
  "Any equal-index-sum pair same sum. AP central term equals average of symmetric neighbours."
 ],
 [
  "Sequences and series",
  "AP sum when first and last term known",
  [
   "S_n=\\frac n2(a_1+a_n)"
  ],
  "Reverse series and add termwise; each pair equal. Count n carefully from inclusive endpoints."
 ],
 [
  "Sequences and series",
  "Insert arithmetic and geometric means",
  [
   "A_j=a+\\frac j{k+1}(b-a)",
   "G_j=a\\left(\\frac ba\\right)^{j/(k+1)}\\quad(a,b>0)"
  ],
  "Insert k means gives k+1 equal differences/ratios. Geometric formula positive ratio convention."
 ],
 [
  "Sequences and series",
  "Arithmetic and geometric mean relation",
  [
   "\\frac{a+b}{2}\\ge\\sqrt{ab}\\quad(a,b\\ge0)",
   "A^2-G^2=\\frac{(a-b)^2}{4}"
  ],
  "Equality iff a=b. Nonnegative assumption required for AM-GM."
 ],
 [
  "Sequences and series",
  "Extension · Harmonic mean for positive entries",
  [
   "H=\\frac{2ab}{a+b},\\quad G^2=AH",
   "A\\ge G\\ge H\\quad(a,b>0)"
  ],
  "Reciprocal of arithmetic mean of reciprocals. For equal distances average speed harmonic, equal times arithmetic."
 ],
 [
  "Sequences and series",
  "Geometric progression from multiplicative symmetry",
  [
   "a_i a_j=a_k a_l\\quad(i+j=k+l)",
   "a_k^2=a_{k-1}a_{k+1}"
  ],
  "All terms nonzero for ratio inference. Squared equality alone can allow sign ambiguity when solving terms."
 ],
 [
  "Sequences and series",
  "Finite GP with ratio near or equal to 1",
  [
   "S_n=a\\frac{1-r^n}{1-r}\\ (r\\ne1)",
   "S_n=na\\ (r=1)"
  ],
  "Do not substitute r=1 into fraction. Near r=1 cancellation can be avoided by direct sum formula."
 ],
 [
  "Sequences and series",
  "Infinite GP tail and truncation error",
  [
   "S_\\infty-S_n=\\frac{ar^n}{1-r}\\quad(\\lvert r\\rvert<1)"
  ],
  "Tail starts at n+1-th term a r^n, not nth. Tail magnitude includes sign oscillation if r<0."
 ],
 [
  "Sequences and series",
  "General AP weighted by GP",
  [
   "\\sum_{j=0}^{n-1}(a+jd)r^j=a\\frac{1-r^n}{1-r}+d\\frac{r-nr^n+(n-1)r^{n+1}}{(1-r)^2}"
  ],
  "For r≠1. Multiply once by r and subtract; for r=1 reduces AP sum."
 ],
 [
  "Sequences and series",
  "Geometric blocks in repeating decimals",
  [
   "0.\\overline{D}=\\frac{D}{10^k-1}"
  ],
  "D k-digit repeating block, including leading zeros. Nonrepeating prefix separate powers of 10."
 ],
 [
  "Sequences and series",
  "Telescoping product from adjacent quotients",
  [
   "\\prod_{k=1}^n\\frac{a_{k+1}}{a_k}=\\frac{a_{n+1}}{a_1}"
  ],
  "All denominators nonzero. Intermediate factors cancel, preserve boundaries."
 ],
 [
  "Sequences and series",
  "Partial fraction telescoping with a gap",
  [
   "\\frac1{k(k+m)}=\\frac1m\\left(\\frac1k-\\frac1{k+m}\\right)"
  ],
  "m positive integer. Cancellation leaves first m and last m terms for n≥m."
 ],
 [
  "Sequences and series",
  "Finite differences for quadratic sequences",
  [
   "a_n=An^2+Bn+C",
   "a_{n+2}-2a_{n+1}+a_n=2A"
  ],
  "Constant second difference characterises quadratic sequence (or lower degree if difference 0)."
 ],
 [
  "Sequences and series",
  "Extension · Alternating sums by pairing",
  [
   "1-2+3-4+\\cdots+(-1)^{n-1}n=\\begin{cases}-n/2&n\\text{ even}\\\\(n+1)/2&n\\text{ odd}\\end{cases}"
  ],
  "Pairs (1−2), (3−4) equal −1; odd n leaves final positive term."
 ],
 [
  "Sequences and series",
  "Extension · Recurrence linear difference split",
  [
   "a_{n+1}=ra_n+c,\\quad L=c/(1-r)",
   "a_n=L+(a_1-L)r^{n-1}\\quad(r\\ne1)"
  ],
  "Subtract fixed point L reduces to GP. r=1 reduces AP; sequence converges to L if |r|<1."
 ],
 [
  "Real functions and graphs",
  "Domain intersection across operations",
  [
   "D_{f\\pm g}=D_f\\cap D_g",
   "D_{fg}=D_f\\cap D_g",
   "D_{f/g}=(D_f\\cap D_g)\\setminus\\{x:g(x)=0\\}"
  ],
  "Original restrictions remain after cancellations. Arithmetic functions may have smaller domain than simplified expression."
 ],
 [
  "Real functions and graphs",
  "Logarithmic domain with variable base",
  [
   "\\log_{a(x)}b(x):\\quad b(x)>0,\\ a(x)>0,\\ a(x)\\ne1"
  ],
  "Log argument and variable base conditions all intersect. Strict positivity required even at endpoints."
 ],
 [
  "Real functions and graphs",
  "Log inequality with base below one",
  [
   "a>1:\\ \\log_a u>\\log_a v\\iff u>v",
   "0<a<1:\\ \\log_a u>\\log_a v\\iff u<v"
  ],
  "u,v positive. Variable base crossing 1 requires separate sign cases."
 ],
 [
  "Real functions and graphs",
  "Range of quadratic on restricted interval",
  [
   "f(x)=a(x-h)^2+k"
  ],
  "Check vertex if contained, endpoints and open-boundary limits. On closed bounded interval attained extrema from these candidates."
 ],
 [
  "Real functions and graphs",
  "Range of linear fractional map",
  [
   "y=\\frac{ax+b}{cx+d},\\quad c\\ne0,\\ ad-bc\\ne0",
   "D=\\mathbb R\\setminus\\{-d/c\\},\\quad R=\\mathbb R\\setminus\\{a/c\\}"
  ],
  "Horizontal asymptote output unattainable when determinant nonzero. Degenerate proportional fraction is constant with a hole."
 ],
 [
  "Real functions and graphs",
  "Reciprocal graphs and excluded values",
  [
   "y=\\frac1{f(x)},\\quad f(x)\\ne0"
  ],
  "Zeros of f become undefined; graph signs preserved. Reciprocal asymptote where continuous f approaches zero; holes distinguish from poles."
 ],
 [
  "Real functions and graphs",
  "Absolute value on output and input",
  [
   "y=\\lvert f(x)\\rvert=\\begin{cases}f(x)&f(x)\\ge0\\\\-f(x)&f(x)<0\\end{cases}",
   "y=f(\\lvert x\\rvert)=\\begin{cases}f(x)&x\\ge0\\\\f(-x)&x<0\\end{cases}"
  ],
  "Output modulus lower part flip; input modulus right half mirror. Domain also transformed."
 ],
 [
  "Real functions and graphs",
  "Vertical and horizontal scaling order",
  [
   "y=A f(B(x-h))+k"
  ],
  "Horizontal shift h, input stretch factor 1/|B|, reflect horizontally if B<0; output stretch by |A|, reflect if A<0, shift k. A,B nonzero."
 ],
 [
  "Real functions and graphs",
  "Even and odd transformation checks",
  [
   "f(-x)=f(x)\\quad\\text{even}",
   "f(-x)=-f(x)\\quad\\text{odd}"
  ],
  "Domain symmetric about 0 required. A nonzero constant even; zero function both. Even×odd odd where common symmetric domain."
 ],
 [
  "Real functions and graphs",
  "Periods of scaled arguments",
  [
   "f(x+T)=f(x)\\Rightarrow g(x)=f(ax+b)\\text{ has period }T/\\lvert a\\rvert"
  ],
  "a nonzero. If T least positive period then scaled period least too. Constant function has no least positive period."
 ],
 [
  "Real functions and graphs",
  "Floor inequality as half-open interval",
  [
   "\\lfloor u\\rfloor=k\\iff k\\le u<k+1\\quad(k\\in\\mathbb Z)"
  ],
  "Left endpoint included, right excluded, negative x use floor toward −∞."
 ],
 [
  "Real functions and graphs",
  "Fractional part under sign reversal",
  [
   "\\{x\\}+\\{-x\\}=\\begin{cases}0&x\\in\\mathbb Z\\\\1&x\\notin\\mathbb Z\\end{cases}"
  ],
  "At integer discontinuities endpoint 0; otherwise fractional part complementary."
 ],
 [
  "Real functions and graphs",
  "Sum of two floors",
  [
   "\\lfloor x+y\\rfloor-\\lfloor x\\rfloor-\\lfloor y\\rfloor=\\lfloor\\{x\\}+\\{y\\}\\rfloor\\in\\{0,1\\}"
  ],
  "Carry happens iff fractional part sum ≥1."
 ],
 [
  "Real functions and graphs",
  "Solving modulus inequalities via distance",
  [
   "\\lvert x-a\\rvert<b\\iff a-b<x<a+b\\quad(b>0)",
   "\\lvert x-a\\rvert>b\\iff x<a-b\\ \\text{or}\\ x>a+b"
  ],
  "Dono displayed equivalences b>0 ke liye hain. b=0 ya negative par alag check karo; interval distance square karne se easy hai."
 ],
 [
  "Real functions and graphs",
  "Range of reciprocal with bounded positive denominator",
  [
   "0<m\\le f(x)\\le M\\Rightarrow 1/M\\le1/f(x)\\le1/m"
  ],
  "Positive interval reciprocal reverses endpoints; if denominator crosses zero split sign branches and remove zero."
 ],
 [
  "Limits and continuity",
  "One-sided finite and infinite limits",
  [
   "\\lim_{x\\to0^+}1/x=+\\infty",
   "\\lim_{x\\to0^-}1/x=-\\infty"
  ],
  "Dono taraf infinity sign alag ho to common limit nahi; 1/x² dono taraf +∞ hota hai, phir bhi finite limit nahi."
 ],
 [
  "Limits and continuity",
  "Rational limit degree test",
  [
   "\\lim_{x\\to\\pm\\infty}\\frac{P_m(x)}{Q_n(x)}=0\\quad(m<n)",
   "m=n\\Rightarrow a_m/b_n",
   "m>n\\Rightarrow\\frac{P_m}{Q_n}\\sim\\frac{a_m}{b_n}x^{m-n}"
  ],
  "Infinity par leading power aur coefficient lo; negative infinity par exponent parity sign badal sakti hai."
 ],
 [
  "Limits and continuity",
  "Polynomial multiplicity at a point",
  [
   "\\frac{P(x)}{Q(x)}=(x-a)^{m-n}\\frac{p(x)}{q(x)},\\quad p(a)q(a)\\ne0"
  ],
  "Equal multiplicities par ratio finite nonzero; m>n zero; m<n pole. Cancel sirf punctured neighbourhood mein."
 ],
 [
  "Limits and continuity",
  "Conjugate with two scales",
  [
   "\\sqrt{u}-\\sqrt v=\\frac{u-v}{\\sqrt u+\\sqrt v}",
   "\\lim_{x\\to\\infty}(\\sqrt{x^2+ax+b}-x)=a/2"
  ],
  "Conjugate multiply karke large terms cancel karo. Negative infinity par √x²=|x| use karo."
 ],
 [
  "Limits and continuity",
  "Power difference via factorization",
  [
   "\\frac{u^n-v^n}{u-v}=\\sum_{k=0}^{n-1}u^{n-1-k}v^k",
   "u,v\\to a\\Rightarrow\\frac{u^n-v^n}{u-v}\\to na^{n-1}"
  ],
  "Nested limit mein u,v dono moving ho sakte hain; integer n≥1 aur u≠v."
 ],
 [
  "Limits and continuity",
  "Small angle with scaling",
  [
   "\\lim_{x\\to0}\\frac{\\sin ax}{\\tan bx}=a/b",
   "\\lim_{x\\to0}\\frac{1-\\cos ax}{1-\\cos bx}=a^2/b^2"
  ],
  "a,b constants, b≠0; angles radian mein. 1−cos z ko 2sin²(z/2) se replace karo."
 ],
 [
  "Limits and continuity",
  "Vanishing oscillatory factors",
  [
   "\\lim_{x\\to0}x^p\\sin(1/x)=0\\quad(p>0,\\ x>0)",
   "\\lim_{x\\to0}|x|^p\\cos(1/x)=0"
  ],
  "Bounded factor ko squeeze kar do, oscillatory factor khud limit nahi rakhta."
 ],
 [
  "Limits and continuity",
  "Sign and fractional part at a jump",
  [
   "\\lim_{x\\to n^-}\\{x\\}=1,\\quad\\lim_{x\\to n^+}\\{x\\}=0",
   "\\{x\\}=x-\\lfloor x\\rfloor",
   "\\lim_{x\\to0^\\pm}\\operatorname{sgn}(x)=\\pm1"
  ],
  "Integer par fractional part jump karta hai; floor negative x par bhi greatest lower integer hai."
 ],
 [
  "Limits and continuity",
  "Continuity of restricted operations",
  [
   "f,g\\text{ continuous at }a,\\quad g(a)\\ne0\\Rightarrow f/g\\text{ continuous}",
   "h\\text{ continuous at }g(a)\\Rightarrow h\\circ g\\text{ continuous at }a"
  ],
  "Denominator zero ya outer domain se bahar point ko blindly continuous declare mat karo."
 ],
 [
  "Limits and continuity",
  "Continuous patch at a removable hole",
  [
   "\\lim_{x\\to a}f(x)=L\\in\\mathbb R\\Rightarrow f(a):=L"
  ],
  "Limit exist kare aur value missing/wrong ho tabhi single value se continuity repair hogi; jump/infinity repair nahi."
 ],
 [
  "Limits and continuity",
  "Piecewise continuity with two constants",
  [
   "L_- = f(a)=L_+",
   "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)"
  ],
  "Teen quantities equal karna hai, do independent conditions mil sakti hain."
 ],
 [
  "Limits and continuity",
  "Continuity on a closed interval",
  [
   "\\lim_{x\\to a^+}f(x)=f(a),\\quad\\lim_{x\\to b^-}f(x)=f(b)"
  ],
  "Internal points par two-sided; endpoints par domain ke andar se limit lo."
 ],
 [
  "Limits and continuity",
  "Extension · Equivalent infinitesimal cancellation warning",
  [
   "\\sin x\\sim x",
   "1-\\cos x\\sim x^2/2",
   "\\frac{x-\\sin x}{x^3}\\to\\frac16"
  ],
  "Equivalent factors multiplication/division mein useful; subtraction mein leading terms cancel hone par higher order zaroori hai."
 ],
 [
  "Limits and continuity",
  "Extension · Logarithmic second order limits",
  [
   "\\lim_{x\\to0}\\frac{\\ln(1+x)-x}{x^2}=-\\frac12",
   "\\lim_{x\\to0}\\frac{(1+x)^r-1-rx}{x^2}=\\frac{r(r-1)}2"
  ],
  "Near 0 Taylor coefficient ya derivative definition repeat; leading first-order terms cancel."
 ],
 [
  "Limits and continuity",
  "Extension · Damped exponential quotient",
  [
   "\\lim_{x\\to0}\\frac{e^{ax}-e^{bx}}x=a-b",
   "\\lim_{x\\to0}\\frac{\\ln(1+ax)}{\\ln(1+bx)}=a/b\\quad(b\\ne0)"
  ],
  "Difference ko e^{bx}(e^{(a-b)x}−1) mein factor karo; logs ke liye standard limit."
 ],
 [
  "Differentiation",
  "Derivative via symmetric difference",
  [
   "f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a-h)}{2h}\\quad(f'\\text{ exists})"
  ],
  "Symmetric difference result derivative ke equal tab jab derivative exist kare. Converse false: |x| ka symmetric quotient zero."
 ],
 [
  "Differentiation",
  "One-sided derivative at a join",
  [
   "f'_-(a)=\\lim_{h\\to0^-}\\frac{f(a+h)-f(a)}h",
   "f'_+(a)=\\lim_{h\\to0^+}\\frac{f(a+h)-f(a)}h"
  ],
  "Equal finite slopes chahiye; continuity necessary but sufficient nahi."
 ],
 [
  "Differentiation",
  "Differentiability implies continuity",
  [
   "f(a+h)-f(a)=h\\frac{f(a+h)-f(a)}h\\to0"
  ],
  "Finite derivative ho to function value jump nahi kar sakti; continuity se reverse implication false."
 ],
 [
  "Differentiation",
  "Modulus of higher-order zero",
  [
   "g(a)=0,\\ g'(a)=0\\Rightarrow (|g|)'(a)=0",
   "g(a)=0,\\ g'(a)\\ne0\\Rightarrow (|g|)'(a)\\text{ undefined}"
  ],
  "g differentiable assume karo; |g| ke slope ±|g′(a)| jab simple zero."
 ],
 [
  "Differentiation",
  "Derivative of a defined-by-limit function",
  [
   "F(x)=\\lim_{h\\to0}\\frac{g(x+h)-g(x)}h=g'(x)",
   "F'(x)=g''(x)"
  ],
  "Pehle limit ko derivative identify karo; phir ordinary derivative lo, interchange blindly nahi."
 ],
 [
  "Differentiation",
  "Floor and fractional-part derivatives",
  [
   "\\frac d{dx}\\lfloor x\\rfloor=0\\quad(x\\notin\\mathbb Z)",
   "\\frac d{dx}\\{x\\}=1\\quad(x\\notin\\mathbb Z)"
  ],
  "Har open integer interval par constant/linear hai; integers par discontinuity, derivative undefined."
 ],
 [
  "Differentiation",
  "Logarithmic derivative product ledger",
  [
   "\\frac{y'}y=\\sum_i p_i\\frac{u_i'}{u_i}-\\sum_j q_j\\frac{v_j'}{v_j}",
   "y=\\frac{\\prod_i u_i^{p_i}}{\\prod_jv_j^{q_j}}"
  ],
  "Positive bases assume; nonzero real product ke integer powers mein ln|y| valid. Zeros par original expression inspect karo."
 ],
 [
  "Differentiation",
  "Inverse slope and second derivative",
  [
   "g=f^{-1},\\quad g'(y)=1/f'(g(y))",
   "g''(y)=-\\frac{f''(g(y))}{[f'(g(y))]^3}"
  ],
  "Local inverse with f′≠0, smooth enough; point x=f⁻¹(y) evaluate karo, y direct substitute nahi."
 ],
 [
  "Differentiation",
  "Parametric slope zero versus vertical",
  [
   "x'(t)\\ne0,\\ y'(t)=0\\Rightarrow dy/dx=0",
   "x'(t)=0,\\ y'(t)\\ne0\\Rightarrow\\text{vertical tangent}"
  ],
  "Dono zero par ratio ka limit ya series/parametric curve geometry check karo."
 ],
 [
  "Differentiation",
  "Implicit second derivative",
  [
   "y'=-F_x/F_y",
   "y''=-\\frac{F_{xx}+2F_{xy}y'+F_{yy}(y')^2}{F_y}"
  ],
  "Twice differentiable F and F_y≠0; first slope use karke second derivative direct."
 ],
 [
  "Differentiation",
  "Derivative of exponential of trig expression",
  [
   "\\frac d{dx}a^{\\sin bx}=a^{\\sin bx}\\ln a\\,b\\cos bx",
   "\\frac d{dx}e^{u/v}=e^{u/v}\\frac{u'v-uv'}{v^2}"
  ],
  "Har nested layer ka multiplier save karo; inner derivative miss mat karo."
 ],
 [
  "Differentiation",
  "Extension · Repeated exponential and sine derivatives",
  [
   "D^ne^{ax}=a^ne^{ax}",
   "D^n\\sin(ax+b)=a^n\\sin(ax+b+n\\pi/2)",
   "D^n\\cos(ax+b)=a^n\\cos(ax+b+n\\pi/2)"
  ],
  "Pattern 4-cycle; chain multiplier a har step. n nonnegative integer."
 ],
 [
  "Differentiation",
  "Extension · Repeated reciprocal and logarithm derivatives",
  [
   "D^n(1/x)=(-1)^n n!x^{-n-1}",
   "D^n\\ln|x|=(-1)^{n-1}(n-1)!x^{-n}\\quad(n\\ge1)"
  ],
  "Repeated differentiation mein alternating sign preserve karo. x≠0."
 ],
 [
  "Differentiation",
  "Extension · Leibniz derivative rule for products",
  [
   "D^n(uv)=\\sum_{k=0}^{n}\\binom nk u^{(k)}v^{(n-k)}"
  ],
  "n=2 par coefficients 1,2,1. Polynomial factor ki higher derivatives vanish to shorten."
 ],
 [
  "Differentiation",
  "Derivative after a piecewise substitution",
  [
   "f(g(x))'=f'(g(x))g'(x)\\quad\\text{if both derivatives exist}"
  ],
  "Inner slope zero hone par outer non-differentiability mask ho sakti hai: |x²|'=2x everywhere."
 ],
 [
  "Applications of derivatives",
  "Critical number checklist",
  [
   "f'(c)=0\\quad\\text{or }f'(c)\\text{ does not exist}"
  ],
  "c domain ke andar hona chahiye. Closed interval endpoint separately candidate; pole candidate nahi."
 ],
 [
  "Applications of derivatives",
  "Stationary point need not be turning point",
  [
   "f(x)=x^3,\\quad f'(0)=0",
   "f'(x)=3x^2\\ge0"
  ],
  "Slope zero ke dono taraf sign same ho to max/min nahi; stationary inflection example."
 ],
 [
  "Applications of derivatives",
  "Non-differentiable extremum",
  [
   "f(x)=|x-a|,\\quad f(a)=0"
  ],
  "Corner at a global minimum; derivative zero condition differentiability ke bina necessary nahi."
 ],
 [
  "Applications of derivatives",
  "Endpoint and open-interval extrema",
  [
   "f(x)=x\\quad(0<x<1)",
   "\\inf f=0,\\quad\\sup f=1"
  ],
  "Open interval par extrema approached ho sakte hain but attained nahi; maximum/minimum existence assume mat karo."
 ],
 [
  "Applications of derivatives",
  "Range from monotonic segments",
  [
   "\\min f\\le f(x)\\le\\max f\\quad\\text{on compact continuous domain}"
  ],
  "Stationary points, corners aur boundaries test karo; discontinuous/split domain separately inspect."
 ],
 [
  "Applications of derivatives",
  "Optimization with a constraint elimination",
  [
   "A=xy,\\quad x+y=s\\Rightarrow A=x(s-x)",
   "A' =s-2x",
   "A_{\\max}=s^2/4\\quad(s>0)"
  ],
  "2 variables ko constraint se one variable banao; feasible interval write karo."
 ],
 [
  "Applications of derivatives",
  "Shortest-distance minimization",
  [
   "d=\\sqrt{(x-a)^2+(y-b)^2}",
   "\\arg\\min d=\\arg\\min d^2"
  ],
  "Nonnegative distance mein square root hata do; derivative simpler. Curve substitute, feasible endpoints check."
 ],
 [
  "Applications of derivatives",
  "Maximum product for fixed sum",
  [
   "f(x)=x^m(s-x)^n",
   "\\frac{f'}f=\\frac mx-\\frac n{s-x}",
   "x_{\\max}=\\frac{ms}{m+n}\\quad(m,n,s>0)"
  ],
  "Positive powers aur x∈[0,s], log slope gives ratio x:(s−x)=m:n."
 ],
 [
  "Applications of derivatives",
  "Related-rate circle and sphere",
  [
   "\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}",
   "\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}"
  ],
  "Area or volume equation before differentiating; instantaneous r baad mein substitute karo."
 ],
 [
  "Applications of derivatives",
  "Related-rate ladder and shadow",
  [
   "x^2+y^2=L^2\\Rightarrow x\\dot x+y\\dot y=0",
   "\\dot y=-\\frac xy\\dot x\\quad(y>0)"
  ],
  "Fixed length L. Increasing base distance => top falling; sign ko magnitude mat bana do."
 ],
 [
  "Applications of derivatives",
  "Global inequalities by derivative",
  [
   "g(x)=x-\\ln(1+x),\\quad g'(x)=\\frac{x}{1+x}",
   "\\ln(1+x)\\le x\\quad(x>-1)"
  ],
  "Minimum g(0)=0; inequality ko function ke sign problem mein convert karo."
 ],
 [
  "Applications of derivatives",
  "Extension · Higher derivative turning-point criterion",
  [
   "f'(c)=\\cdots=f^{(n-1)}(c)=0,\\quad f^{(n)}(c)\\ne0",
   "n\\text{ even}:\\ \\operatorname{sgn}f^{(n)}\\text{ decides min/max}"
  ],
  "Smooth Taylor behaviour assume. n odd→neither max nor min; n even and positive→min, negative→max."
 ],
 [
  "Applications of derivatives",
  "Extension · Concavity and inflection cautions",
  [
   "f''(x)>0\\Rightarrow\\text{convex}",
   "f''(x)<0\\Rightarrow\\text{concave}"
  ],
  "Inflection ke liye concavity change; f″=0 alone not enough (x⁴); f″ undefined bhi ho sakta."
 ],
 [
  "Applications of derivatives",
  "Extension · Linear approximation with relative error",
  [
   "f(x+h)\\approx f(x)+hf'(x)",
   "\\frac{\\Delta V}{V}\\approx3\\frac{\\Delta r}{r}\\quad(V\\propto r^3)"
  ],
  "Small h only; percentage error first-order estimate, exact finite increment nahi."
 ],
 [
  "Applications of derivatives",
  "Extension · Intercept form of a tangent",
  [
   "y-y_0=m(x-x_0)",
   "x\\text{-intercept}=x_0-y_0/m",
   "y\\text{-intercept}=y_0-mx_0"
  ],
  "m≠0 for x-intercept; vertical tangent separately x=x₀; intercept area = |ab|/2 when both finite."
 ],
 [
  "Standard antiderivatives",
  "Reciprocal affine primitive",
  [
   "\\int\\frac{dx}{ax+b}=\\frac1a\\ln|ax+b|+C\\quad(a\\ne0)",
   "\\int(ax+b)^n dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C"
  ],
  "a≠0 for both; n≠−1 for second formula; inside derivative a divides, domain interval fixed."
 ],
 [
  "Standard antiderivatives",
  "Scaled sine and cosine",
  [
   "\\int\\sin(ax+b)\\,dx=-\\frac1a\\cos(ax+b)+C",
   "\\int\\cos(ax+b)\\,dx=\\frac1a\\sin(ax+b)+C"
  ],
  "a≠0. Integration chain-rule reverse mein inside coefficient divide hota hai."
 ],
 [
  "Standard antiderivatives",
  "Scaled inverse-sine pattern",
  [
   "\\int\\frac{dx}{\\sqrt{a^2-(bx+c)^2}}=\\frac1b\\arcsin\\frac{bx+c}{a}+C"
  ],
  "a>0, b≠0, positive radicand. b negative ho to sign preserve."
 ],
 [
  "Standard antiderivatives",
  "Scaled inverse-tangent pattern",
  [
   "\\int\\frac{dx}{a^2+(bx+c)^2}=\\frac1{ab}\\arctan\\frac{bx+c}{a}+C"
  ],
  "a>0, b≠0; denominator factor a² aur substitution factor a/b."
 ],
 [
  "Standard antiderivatives",
  "Reciprocal sign-sensitive log form",
  [
   "\\int\\frac{dx}{a^2-x^2}=\\frac1{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|+C"
  ],
  "a>0. Reverse sign of x²−a² formula; poles excluded."
 ],
 [
  "Standard antiderivatives",
  "Numerator matching a radial denominator",
  [
   "\\int\\frac{x\\,dx}{x^2+a^2}=\\frac12\\ln(x^2+a^2)+C",
   "\\int\\frac{x\\,dx}{\\sqrt{a^2-x^2}}=-\\sqrt{a^2-x^2}+C"
  ],
  "x numerator inner derivative 2x; second mein inner −2x."
 ],
 [
  "Standard antiderivatives",
  "Reciprocal plus square-root products",
  [
   "\\int\\frac{dx}{x\\sqrt{x^2-a^2}}=\\frac1a\\operatorname{arcsec}(|x|/a)+C\\quad(|x|>a)"
  ],
  "a>0. |x| branch derivative correct on both positive and negative intervals."
 ],
 [
  "Standard antiderivatives",
  "Log radical with one factor x",
  [
   "\\int\\frac{dx}{x\\sqrt{x^2+a^2}}=\\frac1a\\ln\\left|\\frac{x}{a+\\sqrt{x^2+a^2}}\\right|+C"
  ],
  "a>0, x≠0. x=a tanθ se csc-type primitive milti hai."
 ],
 [
  "Standard antiderivatives",
  "Circular radical with factor x in denominator",
  [
   "\\int\\frac{dx}{x\\sqrt{a^2-x^2}}=\\frac1a\\ln\\left|\\frac{x}{a+\\sqrt{a^2-x^2}}\\right|+C"
  ],
  "a>0 and 0<|x|<a. x=a sinθ se csc integral; denominator abs inside log."
 ],
 [
  "Standard antiderivatives",
  "Inverse cosine antiderivative",
  [
   "\\int\\arccos x\\,dx=x\\arccos x-\\sqrt{1-x^2}+C",
   "-1<x<1"
  ],
  "By parts mein u=arccos x; derivative negative, so radical sign arcsin primitive ke opposite."
 ],
 [
  "Standard antiderivatives",
  "Inverse cotangent antiderivative",
  [
   "\\int\\operatorname{arccot}x\\,dx=x\\operatorname{arccot}x+\\frac12\\ln(1+x^2)+C"
  ],
  "Principal cot inverse (0,π). By parts with derivative −1/(1+x²)."
 ],
 [
  "Standard antiderivatives",
  "Reciprocal trigonometric sum rationalizing",
  [
   "\\int\\frac{dx}{1+\\cos x}=\\tan(x/2)+C",
   "\\int\\frac{dx}{1-\\cos x}=-\\cot(x/2)+C"
  ],
  "1±cos x=2cos²(x/2),2sin²(x/2); singular points excluded."
 ],
 [
  "Standard antiderivatives",
  "Primitive of logarithmic powers",
  [
   "\\int\\frac{(\\ln x)^n}{x}\\,dx=\\frac{(\\ln x)^{n+1}}{n+1}+C",
   "\\int\\frac{dx}{x\\ln x}=\\ln|\\ln x|+C"
  ],
  "x>0, powers ka real domain and n≠−1; second x≠1."
 ],
 [
  "Standard antiderivatives",
  "Primitive of reciprocal squared quadratic",
  [
   "\\int\\frac{dx}{(x^2+a^2)^2}=\\frac{x}{2a^2(x^2+a^2)}+\\frac1{2a^3}\\arctan\\frac xa+C"
  ],
  "a>0. x=a tanθ or derivative x/(x²+a²); differentiating final expression best check."
 ],
 [
  "Standard antiderivatives",
  "Extension · Power times exponential primitives",
  [
   "\\int xe^{ax}\\,dx=\\frac{e^{ax}}{a^2}(ax-1)+C",
   "\\int x^2 e^{ax}\\,dx=\\frac{e^{ax}}{a^3}(a^2x^2-2ax+2)+C"
  ],
  "a≠0. By parts tabular differentiate polynomial until zero."
 ],
 [
  "Integration techniques",
  "Improper rational function polynomial division",
  [
   "\\frac{P(x)}{Q(x)}=S(x)+\\frac{R(x)}{Q(x)},\\quad\\deg R<\\deg Q"
  ],
  "Degree numerator≥denominator ho to long division first; partial fractions remainder par."
 ],
 [
  "Integration techniques",
  "Linear repeated factor decomposition",
  [
   "\\frac{P(x)}{(x-a)^mQ(x)}=\\sum_{k=1}^m\\frac{A_k}{(x-a)^k}+\\frac{R(x)}{Q(x)}"
  ],
  "Proper fraction, Q(a)≠0. Repeated factor ke har power ka term chahiye."
 ],
 [
  "Integration techniques",
  "Irreducible quadratic numerator",
  [
   "\\frac{P(x)}{(ax^2+bx+c)^m}\\leadsto\\sum_{k=1}^m\\frac{A_kx+B_k}{(ax^2+bx+c)^k}"
  ],
  "Proper fraction, negative discriminant; numerator linear is required, constant only insufficient."
 ],
 [
  "Integration techniques",
  "Cover-up for simple roots",
  [
   "A_i=\\frac{P(r_i)}{Q'(r_i)}",
   "\\frac{P(x)}{Q(x)}=\\sum_i\\frac{A_i}{x-r_i}"
  ],
  "Proper rational fraction with all Q roots simple and real; no repeated root use."
 ],
 [
  "Integration techniques",
  "Power substitution on positive domain",
  [
   "t=x^{1/q},\\quad x=t^q,\\quad dx=qt^{q-1}dt"
  ],
  "Fractional powers ki LCM denominator q lo; x>0 avoids sign/real-domain complications."
 ],
 [
  "Integration techniques",
  "Sine-cosine odd power stripping",
  [
   "\\int\\sin^{2m+1}x\\cos^n x\\,dx=-\\int(1-u^2)^m u^n\\,du,\\quad u=\\cos x"
  ],
  "Odd sine power mein sin x dx reserve; odd cosine power reverse. Other powers integer/natural as required."
 ],
 [
  "Integration techniques",
  "Tangent odd or secant even strategy",
  [
   "\\int\\tan^m x\\sec^{2n}x\\,dx=\\int u^m(1+u^2)^{n-1}du,\\quad u=\\tan x"
  ],
  "n≥1 integer. Odd positive tan power and at least one sec power mein sec x tan x dx reserve for u=sec x."
 ],
 [
  "Integration techniques",
  "Even sine and cosine powers",
  [
   "\\sin^2x\\cos^2x=\\tfrac18(1-\\cos4x)",
   "\\cos^4x=\\tfrac18(3+4\\cos2x+\\cos4x)"
  ],
  "Both even ho to half-angle/power reduction; repeated expansion avoids messy substitutions."
 ],
 [
  "Integration techniques",
  "Trig substitution domain map",
  [
   "\\sqrt{a^2-x^2}:x=a\\sin\\theta",
   "\\sqrt{x^2+a^2}:x=a\\tan\\theta",
   "\\sqrt{x^2-a^2}:x=a\\sec\\theta"
  ],
  "a>0; choose interval preserving radical sign. Last x>a standard θ∈(0,π/2); x<−a separately."
 ],
 [
  "Integration techniques",
  "Exponential rational substitution",
  [
   "t=e^x,\\quad dx=dt/t",
   "\\int R(e^x)dx=\\int\\frac{R(t)}t dt"
  ],
  "e^x>0; rational expression in e^x turns into standard partial fractions."
 ],
 [
  "Integration techniques",
  "Linear fractional substitution",
  [
   "t=\\frac{ax+b}{cx+d},\\quad dt=\\frac{ad-bc}{(cx+d)^2}dx"
  ],
  "ad−bc≠0. Ratio powers or radicals with derivative-like denominator accelerate."
 ],
 [
  "Integration techniques",
  "Cyclic integration by parts",
  [
   "I=\\int e^{ax}\\sin bx\\,dx",
   "(a^2+b^2)I=e^{ax}(a\\sin bx-b\\cos bx)+C"
  ],
  "a²+b²>0. Two by-parts cycles return I; solve equation, not infinite loop."
 ],
 [
  "Integration techniques",
  "Extension · Reduction for sine powers",
  [
   "I_n=\\int\\sin^n x\\,dx",
   "I_n=-\\frac{\\sin^{n-1}x\\cos x}n+\\frac{n-1}n I_{n-2}"
  ],
  "Integer n≥2; reduction stops at n=0,1. Constants absorbed in final +C."
 ],
 [
  "Integration techniques",
  "Extension · Reduction for secant powers",
  [
   "I_n=\\int\\sec^n x\\,dx",
   "I_n=\\frac{\\sec^{n-2}x\\tan x}{n-1}+\\frac{n-2}{n-1}I_{n-2}"
  ],
  "n≥2 integer; interval excludes cos x zero; even→I₂, odd→I₁."
 ],
 [
  "Integration techniques",
  "Extension · Rationalizing a reciprocal square root",
  [
   "t=x+\\sqrt{x^2+a^2}",
   "x=\\frac{t^2-a^2}{2t},\\quad\\sqrt{x^2+a^2}=\\frac{t^2+a^2}{2t}"
  ],
  "a>0 gives t>0; converts expressions involving x and radical into rational functions."
 ],
 [
  "Definite integrals and area",
  "Mean value of an integrable function",
  [
   "f_{\\rm avg}=\\frac1{b-a}\\int_a^b f(x)\\,dx",
   "f\\text{ continuous}\\Rightarrow\\exists c:f(c)=f_{\\rm avg}"
  ],
  "a<b; average value function ke range ke beech. Signed area divided by width."
 ],
 [
  "Definite integrals and area",
  "Changing bounds during substitution",
  [
   "\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(t)\\,dt"
  ],
  "Smooth substitution and continuous f; transformed bounds decreasing bhi ho sakte hain. Bound change ke baad x wapas mat lao."
 ],
 [
  "Definite integrals and area",
  "Affine interval rescaling",
  [
   "\\int_a^b f(x)\\,dx=(b-a)\\int_0^1 f(a+(b-a)t)\\,dt"
  ],
  "t=(x−a)/(b−a). Arbitrary interval ko unit interval mein convert."
 ],
 [
  "Definite integrals and area",
  "Reflection for a weighted symmetric kernel",
  [
   "f(a+b-x)=f(x)\\Rightarrow\\int_a^b xf(x)dx=\\frac{a+b}{2}\\int_a^bf(x)dx"
  ],
  "x aur reflected x pair sum a+b. No primitive needed."
 ],
 [
  "Definite integrals and area",
  "Reflection antisymmetric weight",
  [
   "f(a+b-x)=-f(x)\\Rightarrow\\int_a^bf(x)dx=0",
   "\\int_a^b(x-\\tfrac{a+b}{2})f(x)dx\\text{ need not be }0"
  ],
  "Midpoint antisymmetry odd-like. Product of two antisymmetric factors is symmetric."
 ],
 [
  "Definite integrals and area",
  "Half-period sign reversal",
  [
   "f(x+T/2)=-f(x)\\Rightarrow\\int_a^{a+T}f(x)dx=0",
   "\\int_a^{a+T}|f(x)|dx=2\\int_a^{a+T/2}|f(x)|dx"
  ],
  "Signed areas cancel; absolute areas add. Applies sine over full cycles."
 ],
 [
  "Definite integrals and area",
  "Integral with reciprocal logarithm symmetry",
  [
   "\\int_0^{\\pi/2}f(\\sin x,\\cos x)dx=\\int_0^{\\pi/2}f(\\cos x,\\sin x)dx"
  ],
  "x→π/2−x swaps sine and cosine; numerator pairs often cancel."
 ],
 [
  "Definite integrals and area",
  "General Riemann sum grid",
  [
   "\\int_a^b f(x)dx=\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{k=1}^n f\\left(a+\\frac{k(b-a)}n\\right)"
  ],
  "Function continuous; identify Δx outside and sample points inside; numerator n factor normalize."
 ],
 [
  "Definite integrals and area",
  "Double-variable endpoint differentiation",
  [
   "F(x)=\\int_{g(x)}^{h(x)}(f(t)+q(x))dt",
   "F'=f(h)h'-f(g)g'+q'(h-g)+q(h'-g')"
  ],
  "q(x) t-independent; pull out then product rule. Ordinary FTC applies only to fixed integrand."
 ],
 [
  "Definite integrals and area",
  "Area with an x-axis intersection",
  [
   "A=\\sum_i\\left|\\int_{x_i}^{x_{i+1}}f(x)dx\\right|"
  ],
  "Split at all sign-changing points so each integral constant sign. Otherwise total signed area underestimates."
 ],
 [
  "Definite integrals and area",
  "Area of a parabolic cap",
  [
   "f(x)=h(1-x^2/a^2)",
   "\\int_{-a}^a f(x)dx=\\frac{4ah}3"
  ],
  "h,a>0. Cap area = 2/3 bounding rectangle width 2a and height h."
 ],
 [
  "Definite integrals and area",
  "Area between parabola and secant line",
  [
   "d(x)=k(x-r_1)(r_2-x)",
   "A=\\frac{|k|(r_2-r_1)^3}{6}"
  ],
  "r₁<r₂. Difference of curves quadratic with intersections as roots; use width cubed shortcut."
 ],
 [
  "Definite integrals and area",
  "Horizontal-segment method for sideways parabola",
  [
   "x=y^2,\\quad x=a^2",
   "A=\\int_{-a}^{a}(a^2-y^2)dy=\\frac{4a^3}3"
  ],
  "a>0. Horizontal strips avoid two branches and extra split integrals."
 ],
 [
  "Definite integrals and area",
  "Extension · Integral convergence at a power endpoint",
  [
   "\\int_0^1x^{-p}dx=\\frac1{1-p}\\quad(p<1)",
   "\\int_1^\\infty x^{-p}dx=\\frac1{p-1}\\quad(p>1)"
  ],
  "For p=1 log diverges both. Improper integrals alag category; pole par ordinary FTC cross mat karo."
 ],
 [
  "Definite integrals and area",
  "Extension · Trigonometric beta recurrence",
  [
   "J_{m,n}=\\int_0^{\\pi/2}\\sin^m x\\cos^n x\\,dx",
   "J_{m,n}=\\frac{m-1}{m+n}J_{m-2,n}\\quad(m\\ge2)",
   "J_{m,n}=\\frac{n-1}{m+n}J_{m,n-2}\\quad(n\\ge2)"
  ],
  "m,n nonnegative integers. Reduce until m,n are 0/1; J₁,₁=1/2, J₀,₀=π/2."
 ],
 [
  "Differential equations",
  "Polynomial degree eligibility",
  [
   "y''+(y')^3=0:\\quad\\text{order}=2,\\ \\text{degree}=1",
   "\\sin(y')=y:\\quad\\text{degree undefined}"
  ],
  "Degree highest-order derivative ka power after valid polynomialization; highest power anywhere nahi."
 ],
 [
  "Differential equations",
  "Family parameter elimination",
  [
   "y=Ce^{kx}\\ (k\\text{ fixed})\\Rightarrow y'=ky",
   "y=A\\cos x+B\\sin x\\Rightarrow y''+y=0"
  ],
  "Independent arbitrary constants count usually order indicates; use differentiation to eliminate constants, then simplify."
 ],
 [
  "Differential equations",
  "One constant family of translated curves",
  [
   "y=(x-C)^2\\Rightarrow y'=2(x-C)\\Rightarrow(y')^2=4y"
  ],
  "C remove by squaring derivative; equation may admit additional branches, original family ko independently verify karo."
 ],
 [
  "Differential equations",
  "Initial value fixes integration constant",
  [
   "y'=f(x),\\quad y(x_0)=y_0\\Rightarrow y=y_0+\\int_{x_0}^x f(t)dt"
  ],
  "Constant solve karne ke badle definite-primitive straight use."
 ],
 [
  "Differential equations",
  "Separable equilibrium preservation",
  [
   "y'=p(x)g(y),\\quad g(c)=0\\Rightarrow y\\equiv c"
  ],
  "g(y) se divide karne se y=c solutions lost; list separately."
 ],
 [
  "Differential equations",
  "Implicit family verification",
  [
   "F(x,y,C)=0\\Rightarrow y'=-F_x/F_y\\quad(F_y\\ne0)"
  ],
  "Explicit y nikalna always required nahi; derivative substitute and check original equation."
 ],
 [
  "Differential equations",
  "Homogeneity ratio test",
  [
   "F(tx,ty)=F(x,y)\\quad(t>0)",
   "y'=F(x,y)=G(y/x)\\quad(x\\ne0)"
  ],
  "Numerator/denominator same degree ratio sufficient. Shifted x,y alone usually homogeneous nahi."
 ],
 [
  "Differential equations",
  "Homogeneous equilibrium lines",
  [
   "y'=F(y/x)",
   "F(v_0)=v_0\\Rightarrow y=v_0x"
  ],
  "v substitution mein F(v)−v se division constant v roots drop karta; separately retain."
 ],
 [
  "Differential equations",
  "Detect linearity in dependent variable",
  [
   "y'+P(x)y=Q(x)",
   "\\frac{dx}{dy}+P(y)x=Q(y)"
  ],
  "y², y·y′ or sin y not linear in y; swap roles if x and dx/dy form linear equation."
 ],
 [
  "Differential equations",
  "Integrating factor for reciprocal x",
  [
   "y'+\\frac{k}{x}y=Q(x),\\quad x\\ne0",
   "\\mu=e^{\\int k/x\\,dx}=|x|^k"
  ],
  "On x>0, IF=x^k; negative branch domain check (integer k alternative x^k works)."
 ],
 [
  "Differential equations",
  "Linear IVP as weighted accumulation",
  [
   "y'+P(x)y=Q(x),\\quad \\mu(x)=e^{\\int_{x_0}^xP(t)dt}",
   "y(x)=\\frac{y_0+\\int_{x_0}^x\\mu(t)Q(t)dt}{\\mu(x)}"
  ],
  "Normalized IF μ(x₀)=1; initial value built into integral."
 ],
 [
  "Differential equations",
  "Product differential recognition",
  [
   "y'+\\frac{u'}uy=\\frac fu",
   "(uy)'=f\\Rightarrow uy=\\int fdx+C"
  ],
  "u nonzero. Spot derivative of product u·y directly, IF derivation unnecessary."
 ],
 [
  "Differential equations",
  "Extension · Constant forcing and relaxation",
  [
   "y'=k(A-y)",
   "y=A+(y_0-A)e^{-k(x-x_0)}"
  ],
  "k>0 gives asymptotic approach to A forward in x; A itself equilibrium."
 ],
 [
  "Differential equations",
  "Extension · Bernoulli substitution",
  [
   "y'+P(x)y=Q(x)y^n",
   "v=y^{1-n}\\Rightarrow v'+(1-n)Pv=(1-n)Q"
  ],
  "n≠0,1 and y lies in appropriate nonzero real domain. Check zero solutions separately."
 ],
 [
  "Differential equations",
  "Extension · Linear-over-linear shift to homogeneous",
  [
   "y'=\\frac{ax+by+c}{dx+ey+f}",
   "ax_0+by_0+c=dx_0+ey_0+f=0"
  ],
  "If ae−bd≠0, translate X=x−x₀,Y=y−y₀ to homogeneous Y′=(aX+bY)/(dX+eY). Denominator nonzero."
 ],
 [
  "Trigonometric functions & identities",
  "Quadrant sign table from coordinates",
  [
   "(\\cos x,\\sin x)=(+,+),(-,+),(-,-),(+,-)",
   "\\tan x=\\sin x/\\cos x"
  ],
  "Quadrants I,II,III,IV respectively; reference angle magnitude positive, sign coordinate decides."
 ],
 [
  "Trigonometric functions & identities",
  "Horizontal versus vertical graph transforms",
  [
   "y=A\\sin(Bx+C)+D",
   "\\text{midline}=D,\\quad\\text{amplitude}=|A|,\\quad T=2\\pi/|B|",
   "\\text{phase shift}=-C/B"
  ],
  "A,B nonzero. Horizontal shift −C/B (not −C), range [D−|A|, D+|A|]."
 ],
 [
  "Trigonometric functions & identities",
  "Absolute-value trig periods",
  [
   "T_{|\\sin x|}=T_{|\\cos x|}=\\pi",
   "T_{\\sin^2x}=T_{\\cos^2x}=\\pi",
   "T_{|\\tan x|}=\\pi"
  ],
  "Folding negative half-wave gives π for sine and cosine; |tan| retains pole spacing π."
 ],
 [
  "Trigonometric functions & identities",
  "Cofunction sum identities",
  [
   "\\sin x+\\cos x=\\sqrt2\\sin(x+\\pi/4)",
   "\\sin x-\\cos x=\\sqrt2\\sin(x-\\pi/4)",
   "(\\sin x\\pm\\cos x)^2=1\\pm\\sin2x"
  ],
  "Sum/difference ko single sine or square invariant banao."
 ],
 [
  "Trigonometric functions & identities",
  "Power sums in sine and cosine",
  [
   "\\sin^4x+\\cos^4x=1-\\tfrac12\\sin^22x",
   "\\sin^6x+\\cos^6x=1-\\tfrac34\\sin^22x"
  ],
  "Let a=sin²x,b=cos²x; a+b=1, ab=sin²2x/4; use algebra."
 ],
 [
  "Trigonometric functions & identities",
  "Symmetric sine-cosine product range",
  [
   "-\\tfrac12\\le\\sin x\\cos x\\le\\tfrac12",
   "-\\sqrt2\\le\\sin x+\\cos x\\le\\sqrt2"
  ],
  "sin 2x=2sin x cos x; equality x=π/4+nπ/2 for product extrema, x=π/4+nπ for sum extrema."
 ],
 [
  "Trigonometric functions & identities",
  "Secant–tangent reciprocal identity",
  [
   "(\\sec x+\\tan x)(\\sec x-\\tan x)=1",
   "\\sec x=\\tfrac12(u+u^{-1}),\\quad\\tan x=\\tfrac12(u-u^{-1})"
  ],
  "u=sec x+tan x, cos x≠0. Algebraic shortcut for reciprocal expressions."
 ],
 [
  "Trigonometric functions & identities",
  "Cosecant–cotangent half-angle identity",
  [
   "\\csc x-\\cot x=\\tan(x/2)",
   "\\csc x+\\cot x=\\cot(x/2)"
  ],
  "sin x≠0 for original lhs. Half-angle equivalent may be defined at extra points; filter."
 ],
 [
  "Trigonometric functions & identities",
  "Cosine arithmetic progression sum",
  [
   "\\sum_{k=0}^{n-1}\\cos(a+kd)=\\frac{\\sin(nd/2)}{\\sin(d/2)}\\cos\\left(a+\\tfrac{n-1}{2}d\\right)"
  ],
  "denominator≠0; if d multiple 2π sum n cos a; geometric series real part."
 ],
 [
  "Trigonometric functions & identities",
  "Equally spaced roots-of-unity trig sums",
  [
   "\\sum_{k=0}^{n-1}\\cos(x+2\\pi k/n)=0",
   "\\sum_{k=0}^{n-1}\\sin(x+2\\pi k/n)=0\\quad(n\\ge2)"
  ],
  "Equally spaced unit vectors cancel. Complex rotation direct proof; all n points counted."
 ],
 [
  "Trigonometric functions & identities",
  "Trig solution counting in a half-open period",
  [
   "\\sin x=c,\\ |c|<1\\Rightarrow2\\text{ roots per }2\\pi",
   "c=\\pm1\\Rightarrow1\\text{ root per }2\\pi"
  ],
  "Interval length exactly 2π half-open; closed endpoints may count root twice across cycles; |c|>1 no solutions."
 ],
 [
  "Trigonometric functions & identities",
  "Quadratic trig equations as algebra",
  [
   "a\\sin^2x+b\\sin x+c=0\\Rightarrow at^2+bt+c=0,\\quad t\\in[-1,1]"
  ],
  "Algebraic roots outside allowed range reject, repeated roots only once. Then general angle solutions."
 ],
 [
  "Trigonometric functions & identities",
  "Combined sinusoid range for fixed coefficients",
  [
   "a\\sin x+b\\cos x+c\\in[c-R,c+R],\\quad R=\\sqrt{a^2+b^2}"
  ],
  "x all real; constrained interval may not attain envelope extrema. a=b=0 gives constant."
 ],
 [
  "Trigonometric functions & identities",
  "Extension · Triangle inradius half-angle product",
  [
   "\\tan(A/2)\\tan(B/2)+\\tan(B/2)\\tan(C/2)+\\tan(C/2)\\tan(A/2)=1",
   "\\sin(A/2)\\sin(B/2)\\sin(C/2)=r/(4R)"
  ],
  "A/2+B/2+C/2=π/2; cos sum expansion zero gives pairwise tangent sum=1. Half-angle product ties to inradius/circumradius."
 ],
 [
  "Trigonometric functions & identities",
  "Extension · Triangle circumradius and cosines",
  [
   "\\cos A+\\cos B+\\cos C=1+r/R",
   "\\sin A+\\sin B+\\sin C=s/R"
  ],
  "Nondegenerate triangle; sine rule gives sum sides over 2R, cosine sum via half-angle product."
 ],
 [
  "Inverse trigonometric functions",
  "Inverse notation is not reciprocal",
  [
   "\\sin^{-1}x=\\arcsin x\\ne(\\sin x)^{-1}=\\csc x"
  ],
  "Inverse functions angle return karte hain; reciprocal trigonometric number."
 ],
 [
  "Inverse trigonometric functions",
  "Domain constraint of a composite inverse",
  [
   "\\arcsin(f(x)),\\ \\arccos(f(x)):\\quad -1\\le f(x)\\le1",
   "\\operatorname{arcsec}(f(x)):\\quad |f(x)|\\ge1"
  ],
  "Inner expression real, denominator nonzero and log constraints bhi simultaneously intersect karo."
 ],
 [
  "Inverse trigonometric functions",
  "Tangent of principal inverse cosine",
  [
   "\\tan(\\arccos x)=\\frac{\\sqrt{1-x^2}}x\\quad(x\\ne0)",
   "\\tan(\\arcsin x)=\\frac{x}{\\sqrt{1-x^2}}\\quad(|x|<1)"
  ],
  "arccos range first/second quadrant, sine nonnegative; tangent sign depends denominator."
 ],
 [
  "Inverse trigonometric functions",
  "Secant and cosecant principal ranges",
  [
   "\\operatorname{arcsec}x\\in[0,\\pi]\\setminus\\{\\pi/2\\}",
   "\\operatorname{arccsc}x\\in[-\\pi/2,\\pi/2]\\setminus\\{0\\}"
  ],
  "Domains both |x|≥1; arcsec via arccos reciprocal, arccsc via arcsin reciprocal."
 ],
 [
  "Inverse trigonometric functions",
  "Negative arguments of remaining inverses",
  [
   "\\operatorname{arccot}(-x)=\\pi-\\operatorname{arccot}x",
   "\\operatorname{arcsec}(-x)=\\pi-\\operatorname{arcsec}x",
   "\\operatorname{arccsc}(-x)=-\\operatorname{arccsc}x"
  ],
  "Principal ranges decide odd/complement symmetry; valid domains only."
 ],
 [
  "Inverse trigonometric functions",
  "Arccotangent folding by periodicity",
  [
   "\\operatorname{arccot}(\\cot x)=x-n\\pi,\\quad n\\pi<x<(n+1)\\pi"
  ],
  "n integer; principal interval (0,π), x not integer π. Floor(x/π) finds n."
 ],
 [
  "Inverse trigonometric functions",
  "Reciprocal arcsine and arccosine conversion",
  [
   "\\arcsin\\frac1x=\\operatorname{arccsc}x",
   "\\arccos\\frac1x=\\operatorname{arcsec}x\\quad(|x|\\ge1)"
  ],
  "Real inverse domain automatically excludes 0; principal reciprocal angles consistent."
 ],
 [
  "Inverse trigonometric functions",
  "Arctangent subtraction quadrant correction",
  [
   "S=\\arctan a-\\arctan b",
   "\\tan S=\\frac{a-b}{1+ab}"
  ],
  "S∈(−π,π); denominator sign equals sign cos S. 1+ab=0 then S=sgn(a−b)π/2; when negative add ±π to principal value."
 ],
 [
  "Inverse trigonometric functions",
  "Equal-argument tangent double angle",
  [
   "\\tan(2\\arctan x)=\\frac{2x}{1-x^2}",
   "2\\arctan x=\\arctan\\frac{2x}{1-x^2}\\quad(|x|<1)"
  ],
  "Tangent ratio undefined at x=±1. For |x|>1 add sgn(x)π; at x=±1 doubled angle is ±π/2."
 ],
 [
  "Inverse trigonometric functions",
  "Arcsine of rational unit-circle expression",
  [
   "\\arcsin\\frac{2x}{1+x^2}=\\begin{cases}2\\arctan x&|x|\\le1\\\\\\operatorname{sgn}(x)\\pi-2\\arctan x&|x|>1\\end{cases}"
  ],
  "Put x=tan θ, then arcsin(sin2θ) fold back to [−π/2,π/2]."
 ],
 [
  "Inverse trigonometric functions",
  "Arccosine of rational unit-circle expression",
  [
   "\\arccos\\frac{1-x^2}{1+x^2}=2\\arctan|x|"
  ],
  "x real; 2arctan x in (−π,π), cosine even, arccos output nonnegative."
 ],
 [
  "Inverse trigonometric functions",
  "Principal square-root half-angle folds",
  [
   "\\arccos(1-2x^2)=2\\arcsin|x|,\\quad|x|\\le1",
   "\\arccos(2x^2-1)=2\\arccos|x|,\\quad|x|\\le1"
  ],
  "Absolute values keep doubled angle in [0,π]; use cos 2θ identity."
 ],
 [
  "Inverse trigonometric functions",
  "Inverse-angle equation reversible checks",
  [
   "\\arcsin u=\\theta\\iff u=\\sin\\theta,\\quad\\theta\\in[-\\pi/2,\\pi/2]",
   "\\arccos u=\\theta\\iff u=\\cos\\theta,\\quad\\theta\\in[0,\\pi]"
  ],
  "Applying sine/cos to equation without principal range condition introduces extraneous roots."
 ],
 [
  "Inverse trigonometric functions",
  "Arctangent telescoping with consecutive products",
  [
   "\\arctan(k+1)-\\arctan k=\\arctan\\frac1{k^2+k+1}"
  ],
  "k real denominator always positive; angle difference within (−π/2,π/2). Sum telescopes exactly."
 ],
 [
  "Inverse trigonometric functions",
  "Inverse complementary expression with a radical",
  [
   "\\arcsin x=\\arctan\\frac{x}{\\sqrt{1-x^2}}\\quad(|x|<1)",
   "\\arccos x=\\operatorname{arccot}\\frac{x}{\\sqrt{1-x^2}}\\quad(|x|<1)"
  ],
  "Endpoint values need separate evaluation because denominator zero. Cot inverse principal (0,π)."
 ],
 [
  "Definite integrals and area",
  "Unit-step integrals of floor and fractional part",
  [
   "x=n+r,\\quad n=\\lfloor x\\rfloor,\\quad0\\le r<1,\\quad x\\ge0",
   "\\int_0^x\\lfloor t\\rfloor\\,dt=\\frac{n(n-1)}2+nr",
   "\\int_0^x\\{t\\}\\,dt=\\frac n2+\\frac{r^2}2"
  ],
  "Har complete unit interval par floor constant integer, fractional part ramp 0→1 area 1/2. Last incomplete interval residual r alag add karo; isolated endpoints integral change nahi karte."
 ],
 [
  "Limits and continuity",
  "Continuous monotone map with one-sided endpoints",
  [
   "f\\text{ continuous and strictly increasing on }(a,b]",
   "f:(a,b]\\to(\\lim_{x\\to a^+}f(x),f(b)]\\text{ is bijective if lower limit is finite}",
   "D_{f^{-1}}=f((a,b]),\\quad R_{f^{-1}}=(a,b]"
  ],
  "Strictly increasing se injective. Continuity se intermediate values attain hoti hain; excluded left endpoint ka finite limit excluded hi rahega. Decreasing map mein range endpoint order reverse hota hai."
 ],
 [
  "Definite integrals and area",
  "Absolute sine accumulation with a leftover period",
  [
   "L=n\\pi+r,\\quad n=\\left\\lfloor\\frac L\\pi\\right\\rfloor,\\quad0\\le r<\\pi,\\quad L\\ge0",
   "\\int_0^L|\\sin x|\\,dx=2n+1-\\cos r"
  ],
  "Absolute sine ka period π hai, signed sine ka 2π. Har full absolute period area 2; residual angle r par positive sin x integrate karo."
 ],
 [
  "Integration techniques",
  "Half-angle rationalization of a sine denominator",
  [
   "t=\\tan(x/2),\\quad\\sin x=\\frac{2t}{1+t^2},\\quad dx=\\frac{2\\,dt}{1+t^2}",
   "\\int\\frac{dx}{a+b\\sin x}=2\\int\\frac{dt}{at^2+2bt+a}",
   "a>|b|\\Rightarrow\\frac{2}{\\sqrt{a^2-b^2}}\\arctan\\left(\\frac{a\\tan(x/2)+b}{\\sqrt{a^2-b^2}}\\right)+C"
  ],
  "Half-angle substitution denominator ko quadratic banata hai. Formula a>|b| case par, each interval excluding x=(2k+1)π; original integrand smooth ho sakta hai but substitution jumps. a²−b²≤0 cases separately factor/complete square and poles check."
 ],
 [
  "Coordinates & straight lines",
  "Oriented area and side tests",
  [
   "D=(x_B-x_A)(y_C-y_A)-(y_B-y_A)(x_C-x_A)",
   "\\Delta=\\frac12|D|"
  ],
  "D positive ho to A→B→C counterclockwise, negative clockwise. Same line ke dono side points compare karne ke liye sign use karo."
 ],
 [
  "Coordinates & straight lines",
  "Signed distance and half-planes",
  [
   "\\delta(P)=\\frac{Ax_P+By_P+C}{\\sqrt{A^2+B^2}}",
   "P,Q\\text{ opposite sides}\\iff L(P)L(Q)<0"
  ],
  "Magnitude distance hai, sign side batata hai. Boundary par product zero; strict opposite side nahi."
 ],
 [
  "Coordinates & straight lines",
  "Equal-distance locus of two points",
  [
   "|X-A|^2=|X-B|^2",
   "2X\\cdot(B-A)=|B|^2-|A|^2"
  ],
  "Expand karte hi x²,y² cancel. Perpendicular bisector milta hai. A=B ho to poora plane."
 ],
 [
  "Coordinates & straight lines",
  "Fixed distance from a line",
  [
   "|L(P)|=d\\sqrt{A^2+B^2}",
   "Ax+By+C=\\pm d\\sqrt{A^2+B^2}"
  ],
  "Unsigned distance d>0 ke liye do parallel lines; d=0 par single line."
 ],
 [
  "Coordinates & straight lines",
  "Directed ratio from line evaluations",
  [
   "\\lambda=-\\frac{L(A)}{L(B)-L(A)}",
   "X=A+\\lambda(B-A)"
  ],
  "AB aur line L=0 meet karne par section ratio λ:(1−λ). λ outside [0,1] means external division."
 ],
 [
  "Coordinates & straight lines",
  "Half-plane wedge bisector selection",
  [
   "\\frac{L_1(X)}{\\|n_1\\|}=\\pm\\frac{L_2(X)}{\\|n_2\\|}"
  ],
  "Wedge ke andar test point lo. Normalized signed values same sign ho to + equation; opposite sign ho to −. Sirf angle formula se internal label decide mat karo."
 ],
 [
  "Coordinates & straight lines",
  "Distance to a finite segment",
  [
   "t_0=\\frac{(P-A)\\cdot(B-A)}{|B-A|^2}",
   "t=\\min(1,\\max(0,t_0)),\\quad d=|P-A-t(B-A)|"
  ],
  "Infinite line ka perpendicular foot segment ke bahar ho to closest endpoint. Degenerate A=B mein directly point distance."
 ],
 [
  "Coordinates & straight lines",
  "Area intercepted by both axes",
  [
   "\\Delta=\\frac12|ab|=\\frac{C^2}{2|AB|}\\quad(A B\\ne0)"
  ],
  "Line Ax+By+C=0 ke intercepts −C/A,−C/B. C=0 case triangle collapses."
 ],
 [
  "Coordinates & straight lines",
  "Triangle side-length weighted test",
  [
   "a^2+b^2-c^2=2ab\\cos C",
   "R=\\frac{abc}{4\\Delta},\\quad r=\\frac{\\Delta}{s}"
  ],
  "Sides se acute/right/obtuse quickly check karo; s semiperimeter hai. R,r nondegenerate triangle ke liye."
 ],
 [
  "Coordinates & straight lines",
  "Median splits signed areas",
  [
   "[ABG]=[BCG]=[CAG]=\\Delta/3",
   "AG:GM=2:1"
  ],
  "Centroid se vertices join karo: 3 triangles equal area. Median par midpoint M hai."
 ],
 [
  "Coordinates & straight lines",
  "Two given parallel lines: equidistant line",
  [
   "L_1=Ax+By+C_1,\\quad L_2=Ax+By+C_2",
   "L_{\\rm mid}=Ax+By+\\frac{C_1+C_2}{2}=0"
  ],
  "Coefficients first normalize to same A,B then average C. Coincident case mein equal distance everywhere."
 ],
 [
  "Coordinates & straight lines",
  "Extension · Pair of lines from a homogeneous quadratic",
  [
   "ax^2+2hxy+by^2=0",
   "h^2\\ge ab,\\quad bm^2+2hm+a=0",
   "\\tan\\theta=\\frac{2\\sqrt{h^2-ab}}{|a+b|}"
  ],
  "Real distinct lines when h²>ab, repeated when equal (nonzero polynomial). b=0 slopes method vertical line miss karega. a+b=0 distinct lines perpendicular."
 ],
 [
  "Coordinates & straight lines",
  "Slope-free triangle height",
  [
   "2\\Delta=|AB|\\,d(C,AB)",
   "d(C,AB)=\\frac{|(B-A)\\times(C-A)|}{|B-A|}"
  ],
  "Cross in 2D scalar determinant hai. Vertical base ho tab bhi formula directly works."
 ],
 [
  "Circles",
  "Circle from centre and tangent line",
  [
   "r=\\frac{|L(O)|}{\\sqrt{A^2+B^2}}"
  ],
  "Given centre O aur tangent line L=0 se radius perpendicular distance hai. Centre on tangent ho to radius zero; proper circle nahi."
 ],
 [
  "Circles",
  "Central angle and chord length",
  [
   "\\ell=2r\\sin(\\theta/2)",
   "d=r|\\cos(\\theta/2)|"
  ],
  "Central minor angle 0 to π lo. Chord length radius aur half-angle se milta hai."
 ],
 [
  "Circles",
  "Length of common chord via centre distance",
  [
   "x=\\frac{d^2+r_1^2-r_2^2}{2d}",
   "\\ell=2\\sqrt{r_1^2-x^2}"
  ],
  "Common chord ke midpoint ka directed offset O1 se O2 direction mein hai. d>0; radicand negative means no real common chord."
 ],
 [
  "Circles",
  "Extension · Contact chord from an external point",
  [
   "(P-O)\\cdot(X-O)=r^2",
   "d_{O,\\mathrm{contact}}=r^2/|P-O|"
  ],
  "d=OP>r par do tangents ke contact points is line par. d=r single contact point, d<r real contacts nahi."
 ],
 [
  "Circles",
  "Extension · Angle between tangent rays",
  [
   "\\sin(\\theta/2)=r/d,\\quad\\cos(\\theta)=1-2r^2/d^2"
  ],
  "P external point (d>r), rays P→T1,P→T2 ka angle θ. Tangent lines ka acute angle alag ho sakta hai."
 ],
 [
  "Circles",
  "Circle touching coordinate axes",
  [
   "|h|=|k|=r",
   "(x-\\varepsilon_1r)^2+(y-\\varepsilon_2r)^2=r^2,\\quad\\varepsilon_i=\\pm1"
  ],
  "Quadrant condition given ho to sign fixed. Both axes touch karne ke liye centre angle bisector of axes par."
 ],
 [
  "Circles",
  "Circles through a fixed point with fixed radius",
  [
   "|O-P|=r",
   "|O-P|=|O-Q|=r"
  ],
  "One given point => centre locus circle about P. Two points => perpendicular bisector intersect radius-r circle, usually 0,1,2 centres."
 ],
 [
  "Circles",
  "Circle tangency via directed radii",
  [
   "d=r_1+r_2\\quad\\text{external}",
   "d=|r_1-r_2|\\quad\\text{internal}"
  ],
  "d>0 and positive radii; coincident circles ko internal tangent mat bolo. Point of tangency line of centres par hai."
 ],
 [
  "Circles",
  "Point of tangency for two circles",
  [
   "T=O_1+\\frac{r_1}{d}(O_2-O_1)\\quad\\text{external}",
   "T=O_1+\\frac{r_1}{r_1-r_2}(O_2-O_1)\\quad\\text{internal}"
  ],
  "Internal formula signed denominator rakho; O1 small circle ho to sign reverse. d≠0 for proper distinct circles."
 ],
 [
  "Circles",
  "Number of common tangents",
  [
   "d>r_1+r_2:\\ 4",
   "d=r_1+r_2:\\ 3",
   "|r_1-r_2|<d<r_1+r_2:\\ 2",
   "0<d=|r_1-r_2|:\\ 1",
   "d<|r_1-r_2|:\\ 0"
  ],
  "Positive radii; equal concentric circles have infinitely many common tangents. Intersecting circles ke transverse tangents nahi."
 ],
 [
  "Circles",
  "Concentric circles as exceptional radical loci",
  [
   "S_1-S_2=r_2^2-r_1^2"
  ],
  "Same centre par radii unequal => equal power locus empty. Same circle => entire plane, not a unique line."
 ],
 [
  "Circles",
  "Maximum and minimum distance to circumference",
  [
   "d_{\\max}=OP+r,\\quad d_{\\min}=|OP-r|"
  ],
  "P inside circle par minimum r−OP positive hai; distance to disk then 0. Circumference aur filled disk distinguish."
 ],
 [
  "Circles",
  "Extension · Angle of intersecting circles",
  [
   "\\cos\\phi=\\left|\\frac{r_1^2+r_2^2-d^2}{2r_1r_2}\\right|"
  ],
  "Acute/smaller angle between tangent lines equals smaller angle between normals. Actual angle of directed radii may be obtuse."
 ],
 [
  "Parabola",
  "Shifted horizontal or vertical parabola",
  [
   "(y-k)^2=4a(x-h)",
   "V=(h,k),\\quad F=(h+a,k),\\quad \\ell:x=h-a",
   "(x-h)^2=4a(y-k),\\quad F=(h,k+a)"
  ],
  "Signed a opening direction batata hai; latus rectum length 4|a|. Vertex shift se all standard formulas reuse."
 ],
 [
  "Parabola",
  "Vertex from focus and directrix",
  [
   "V=(F+H)/2,\\quad a_{\\rm dist}=FH/2"
  ],
  "H directrix par F ka perpendicular foot. Axis FH direction hai; F≠H required for nondegenerate parabola."
 ],
 [
  "Parabola",
  "Distance ratio and opening independent of coordinate choice",
  [
   "PF=d(P,\\ell)",
   "x_{\\rm axis}=\\frac{y_{\\rm transverse}^2}{4a}\\ge0\\quad(a>0)"
  ],
  "Vertex-based axes mein positive x focus ki taraf; directrix opposite. Focus-to-point distance a+x."
 ],
 [
  "Parabola",
  "Parabola as a quadratic graph",
  [
   "y=Ax^2+Bx+C=A(x-h)^2+k",
   "h=-B/(2A),\\quad k=C-B^2/(4A),\\quad a=1/(4A)"
  ],
  "A nonzero. Vertical parabola focus (h,k+a), directrix y=k−a. Coefficient A large magnitude => narrower graph."
 ],
 [
  "Parabola",
  "Focal chord endpoint distances",
  [
   "r_1=a(1+t^2),\\quad r_2=a(1+t^{-2})",
   "\\frac{1}{r_1}+\\frac{1}{r_2}=\\frac1a"
  ],
  "t nonzero finite. Real focal chord axis ke parallel (axis itself) unbounded single finite intersection; reciprocal relation for two finite endpoints."
 ],
 [
  "Parabola",
  "Shortest focal chord and its angle",
  [
   "\\ell=4a\\csc^2\\theta\\ge4a",
   "\\ell_{\\min}=4a\\quad(\\theta=\\pi/2)"
  ],
  "Focus se chord ka shortest length latus rectum. Axis ke nearly parallel chord length arbitrarily large."
 ],
 [
  "Parabola",
  "Parameter signs and point heights",
  [
   "t=y/(2a),\\quad x=at^2",
   "P(t)\\text{ and }P(-t)\\text{ share }x"
  ],
  "Upper/lower points signs of t se distinguish. t1+t2=0 gives vertical chord."
 ],
 [
  "Parabola",
  "Extension · Tangent intercepts on axis",
  [
   "P=(at^2,2at),\\quad T=(-at^2,0)",
   "F\\text{ midpoint of }TN\\ \\text{if }N=(at^2+2a,0)"
  ],
  "t≠0 for normal intercept N unique; t=0 par normal axis itself. Tangent x-intercept opposite to x of contact point."
 ],
 [
  "Parabola",
  "Extension · Focal chord tangents meet on directrix",
  [
   "t_1t_2=-1,\\quad Q=(-a,a(t_1+t_2))",
   "m_1m_2=\\frac1{t_1t_2}=-1"
  ],
  "Focal chord ends ke tangents perpendicular aur directrix par meet. Conversely tangents perpendicular ⇒ paired parameters product −1."
 ],
 [
  "Parabola",
  "Extension · Normal chord condition",
  [
   "t_1^2+t_1t_2+2=0\\quad(t_1\\ne t_2)"
  ],
  "Normal at P(t1) conic ko second P(t2) par cut kare to substitute. t1=0 par axis vertex ke alawa finite point nahi."
 ],
 [
  "Parabola",
  "Extension · Two real contacts from an external point",
  [
   "at^2-kt+h=0,\\quad D=k^2-4ah",
   "D>0\\Rightarrow 2,\\quad D=0\\Rightarrow 1,\\quad D<0\\Rightarrow0"
  ],
  "Q=(h,k), tangent equation in parameter. Interior (focus-containing side of curve) par D<0, exterior D>0."
 ],
 [
  "Parabola",
  "Extension · Tangent length and subnormal",
  [
   "TP=|t|\\sqrt{4a^2(1+t^2)},\\quad NP=2a\\sqrt{1+t^2}\\quad(t\\ne0)",
   "\\text{subnormal}=2a,\\quad\\text{subtangent}=2at^2"
  ],
  "T,N are tangent/normal x-intercepts; horizontal projection from P to axis. TP length = 2a|t|√(1+t²)."
 ],
 [
  "Parabola",
  "Horizontal slices and enclosed area",
  [
   "y=\\pm2\\sqrt{ax}",
   "\\mathcal A(0\\le x\\le h)=\\frac83\\sqrt a\\,h^{3/2}"
  ],
  "Vertical chord at x=h aur parabola ke between bounded area = integrate upper-minus-lower. a,h positive."
 ],
 [
  "Ellipse",
  "Shifted ellipse and vertical major axis",
  [
   "\\frac{(x-h)^2}{a^2}+\\frac{(y-k)^2}{b^2}=1,\\quad a>b>0",
   "F_\\pm=(h\\pm c,k),\\quad c^2=a^2-b^2",
   "\\text{vertical: }\\frac{(x-h)^2}{b^2}+\\frac{(y-k)^2}{a^2}=1"
  ],
  "Bigger denominator major axis choose karta hai. Vertical case focus (h,k±c), directrices y=k±a/e."
 ],
 [
  "Ellipse",
  "Focal radius extrema on ellipse",
  [
   "a-c\\le PF_\\pm\\le a+c",
   "PF_+\\,PF_-=a^2-e^2x^2"
  ],
  "Vertices par extrema; covertices x=0 par both focal distances a. Product minimum b², max a²."
 ],
 [
  "Ellipse",
  "Ellipse latus rectum endpoints",
  [
   "F_+=(c,0),\\quad x=c,\\quad y=\\pm b^2/a"
  ],
  "Right focus se major axis perpendicular chord: substitute c²=a²−b². Full length 2b²/a."
 ],
 [
  "Ellipse",
  "Focal distance sum and eccentricity limits",
  [
   "PF_++PF_-=2a,\\quad e=c/a\\in[0,1)",
   "b=a\\sqrt{1-e^2}"
  ],
  "e=0 gives circle (coincident foci, finite directrix representation not available). e→1 with a fixed b→0, segment limit."
 ],
 [
  "Ellipse",
  "Ellipse as an affine image",
  [
   "X=x/a,\\quad Y=y/b,\\quad X^2+Y^2=1",
   "\\Delta_{xy}=ab\\,\\Delta_{XY}"
  ],
  "Unit circle ko independent axis stretch karo. Area scale ab; lengths/angles general affine transform mein preserve nahi hote."
 ],
 [
  "Ellipse",
  "Radius in a prescribed polar direction",
  [
   "r(\\theta)=\\frac{ab}{\\sqrt{b^2\\cos^2\\theta+a^2\\sin^2\\theta}}",
   "\\tan\\theta=(b/a)\\tan t"
  ],
  "θ actual polar direction, t eccentric parameter. Quadrant sign check karo; vertical direction limit r=b."
 ],
 [
  "Ellipse",
  "Ellipse focal polar equation",
  [
   "r=\\frac{a(1-e^2)}{1+e\\cos\\phi}",
   "P=(c+r\\cos\\phi,r\\sin\\phi)"
  ],
  "Right focus as pole and φ measured toward positive x. Derive PF=a−ex by putting x=c+r cosφ."
 ],
 [
  "Ellipse",
  "Longest and shortest central chord",
  [
   "2b\\le \\ell(\\theta)=2r(\\theta)\\le2a"
  ],
  "Centre se passing chord diameters; major axis longest, minor shortest. Noncentral chords can be arbitrarily short."
 ],
 [
  "Ellipse",
  "Area inside ellipse between eccentric angles",
  [
   "A_{\\rm sector}=\\frac{ab}{2}(t_2-t_1)",
   "A_{\\rm segment}=\\frac{ab}{2}\\big(\\delta-\\sin\\delta\\big)"
  ],
  "Increasing eccentric angles choose with δ=t2−t1 between 0 and 2π. Elliptic sector about centre; segment between chord and chosen arc."
 ],
 [
  "Ellipse",
  "Extension · Ellipse focal reflection and tangent",
  [
   "\\nabla(PF_++PF_-)=\\frac{P-F_+}{PF_+}+\\frac{P-F_-}{PF_-}"
  ],
  "Gradient normal hai, dono focal unit directions ka bisector. Incident ray from one focus reflected at boundary goes through second."
 ],
 [
  "Ellipse",
  "Extension · Contact points test via scaled coordinates",
  [
   "Q=(h,k),\\quad R^2=h^2/a^2+k^2/b^2",
   "R^2>1:\\ 2\\text{ tangents};\\quad R^2=1:\\ 1;\\quad R^2<1:\\ 0"
  ],
  "Scale ellipse to unit circle; affine mapping tangent lines preserve karta hai even if angle changes."
 ],
 [
  "Ellipse",
  "Extension · Pair of diameters with conjugate slopes",
  [
   "m_1m_2=-b^2/a^2",
   "P(t)=(a\\cos t,b\\sin t),\\quad P(t+\\pi/2)=(-a\\sin t,b\\cos t)"
  ],
  "Tangents at one diameter ends parallel to conjugate diameter. Vertical-horizontal special pair; slope product undefined there."
 ],
 [
  "Ellipse",
  "Extension · Midpoint locus for parallel chords",
  [
   "\\frac{x_0}{a^2}+m\\frac{y_0}{b^2}=0"
  ],
  "Chord direction (1,m) par midpoint M condition: in scaled circle midpoint perpendicular to chord. Vertical chord ⇒ y0=0."
 ],
 [
  "Hyperbola",
  "Shifted hyperbola and vertical transverse axis",
  [
   "\\frac{(x-h)^2}{a^2}-\\frac{(y-k)^2}{b^2}=1",
   "F_\\pm=(h\\pm c,k),\\quad c=\\sqrt{a^2+b^2}",
   "\\text{vertical: }\\frac{(y-k)^2}{a^2}-\\frac{(x-h)^2}{b^2}=1"
  ],
  "Positive squared term transverse axis set karta hai, denominator size se nahi. Vertical case foci (h,k±c)."
 ],
 [
  "Hyperbola",
  "Right and left branch focal radii",
  [
   "x\\ge a:\\ PF_+=ex-a,\\quad PF_-=ex+a",
   "x\\le-a:\\ PF_+=a-ex,\\quad PF_-=-ex-a"
  ],
  "Focal distances always nonnegative; absolute relation holds |PF+−PF−|=2a. Sign of x selects branch."
 ],
 [
  "Hyperbola",
  "Hyperbola latus rectum endpoints",
  [
   "x=c,\\quad y=\\pm b^2/a,\\quad \\ell=2b^2/a"
  ],
  "Right focus se transverse axis perpendicular chord. Left focus par analogous x=−c."
 ],
 [
  "Hyperbola",
  "Asymptote angle from axis ratio",
  [
   "m_\\pm=\\pm b/a,\\quad \\alpha=\\arctan(b/a)",
   "\\tan\\theta=\\frac{2ab}{|a^2-b^2|}\\quad(a\\ne b)"
  ],
  "Each asymptote makes α with x-axis up to reflection; smaller angle between lines min(2α,π−2α). a=b gives 90°."
 ],
 [
  "Hyperbola",
  "Distance product to both asymptotes",
  [
   "d_1d_2=\\frac{|b^2x^2-a^2y^2|}{a^2+b^2}=\\frac{a^2b^2}{a^2+b^2}"
  ],
  "For any point of standard hyperbola distances to two asymptotes ka product constant; conjugate hyperbola shares same product."
 ],
 [
  "Hyperbola",
  "Geometric limiting asymptote gap",
  [
   "y=\\frac ba\\sqrt{x^2-a^2}\\quad(x\\ge a)",
   "\\frac ba x-y=\\frac{ab}{x+\\sqrt{x^2-a^2}}"
  ],
  "Right upper branch asymptote ke neeche; gap positive and tends to zero as x→∞. No finite intersection with own asymptotes."
 ],
 [
  "Hyperbola",
  "Extension · Hyperbolic-function parametrisation",
  [
   "P=(\\pm a\\cosh u,b\\sinh u),\\quad u\\in\\mathbb R",
   "\\cosh^2u-\\sinh^2u=1"
  ],
  "Extension · hyperbolic functions not needed for JEE Main; regular sec-tan parameter standard hai. Real u covers finite branch points without periodic duplicates."
 ],
 [
  "Hyperbola",
  "Hyperbola from intersecting asymptotes",
  [
   "(bx-ay)(bx+ay)=a^2b^2",
   "L_1L_2=K\\quad(K\\ne0)"
  ],
  "Shift to asymptote intersection as centre. Product of linear forms constant; K=0 gives two lines, not hyperbola."
 ],
 [
  "Hyperbola",
  "Eccentricity determines aspect ratio",
  [
   "e^2=1+b^2/a^2,\\quad b/a=\\sqrt{e^2-1}"
  ],
  "Rectangular hyperbola e=√2. Unlike ellipse, e may exceed √2; positive term still decides transverse axis."
 ],
 [
  "Hyperbola",
  "Extension · Tangency threshold in slope form",
  [
   "y=mx+k,\\quad k^2=a^2m^2-b^2",
   "|m|>b/a\\quad\\text{for finite nonvertical tangent}"
  ],
  "Equality yields asymptote through centre, no finite contact. Vertical tangents x=±a separately."
 ],
 [
  "Hyperbola",
  "Extension · Interior/exterior test for contact tangents",
  [
   "Q=(h,k),\\quad S_Q=h^2/a^2-k^2/b^2-1",
   "\\text{finite contact: }h x/a^2-k y/b^2=1"
  ],
  "Solve contact chord with hyperbola; unlike circle, S sign alone not enough at asymptote-parallel exceptional cases. At origin contact line impossible 0=1."
 ],
 [
  "Hyperbola",
  "Extension · Midpoint condition for parallel hyperbola chords",
  [
   "\\frac{x_0}{a^2}-m\\frac{y_0}{b^2}=0",
   "t^2\\left(\\frac1{a^2}-\\frac{m^2}{b^2}\\right)=1-\\frac{x_0^2}{a^2}+\\frac{y_0^2}{b^2}"
  ],
  "Chord points M±t(1,m). Need t²>0 and denominator nonzero for two distinct finite points. Asymptote direction gives linear/degenerate intersection."
 ],
 [
  "Hyperbola",
  "Central chords: which directions are possible?",
  [
   "\\ell=\\frac{2}{\\sqrt{\\cos^2\\theta/a^2-\\sin^2\\theta/b^2}}",
   "\\cos^2\\theta/a^2>\\sin^2\\theta/b^2"
  ],
  "Only directions strictly inside transverse angular wedges cross both branches. Criterion fails ⇒ no finite real central chord."
 ],
 [
  "Three-dimensional geometry",
  "Distance to coordinate axes and planes",
  [
   "d(P,xy)=|z|,\\quad d(P,yz)=|x|,\\quad d(P,zx)=|y|",
   "d(P,x\\text{-axis})=\\sqrt{y^2+z^2}"
  ],
  "Axis requires two perpendicular coordinate components, coordinate plane only one. Other axes by cyclic order."
 ],
 [
  "Three-dimensional geometry",
  "Reflection in coordinate planes and axes",
  [
   "R_{xy}(x,y,z)=(x,y,-z)",
   "R_{x\\text{-axis}}(x,y,z)=(x,-y,-z)",
   "R_O(x,y,z)=(-x,-y,-z)"
  ],
  "Coordinate plane reflection flips normal component; axis point reflection through foot flips both perpendicular components."
 ],
 [
  "Three-dimensional geometry",
  "Parameter at coordinate-plane intersection",
  [
   "\\vec r=\\vec p+t\\vec d,\\quad t_{xy}=-p_z/d_z\\quad(d_z\\ne0)"
  ],
  "z-direction component zero ho to line xy-plane mein entirely (pz=0) ya parallel outside. Parameter separately solve."
 ],
 [
  "Three-dimensional geometry",
  "Condition that a point lies on a line",
  [
   "(P-A)\\times u=\\vec0",
   "P=A+tu"
  ],
  "Nonzero direction vector u; cross test zero handles P=A and zero DR components without division."
 ],
 [
  "Three-dimensional geometry",
  "Line segment length from its parameter interval",
  [
   "\\vec r(t)=A+tu,\\quad |P(t_2)-P(t_1)|=|t_2-t_1|\\|u\\|"
  ],
  "Parameter unit distance nahi unless |u|=1. Negative parameter opposite direction."
 ],
 [
  "Three-dimensional geometry",
  "Line classes: decision sequence",
  [
   "u\\times v=0\\Rightarrow\\text{parallel directions}",
   "(B-A)\\times u=0\\Rightarrow\\text{coincident (parallel case)}",
   "(B-A)\\cdot(u\\times v)=0\\Rightarrow\\text{intersect (nonparallel case)}"
  ],
  "Parallel direction first check. Nonparallel coplanar lines intersect exactly once; otherwise skew."
 ],
 [
  "Three-dimensional geometry",
  "Closest point to a line by quadratic minimisation",
  [
   "f(t)=\\|A-P+tu\\|^2",
   "t_*=-\\frac{(A-P)\\cdot u}{u\\cdot u}"
  ],
  "Square distance quadratic convex positive coefficient |u|². At optimum segment to P perpendicular to u."
 ],
 [
  "Three-dimensional geometry",
  "Reflect a point across a line in space",
  [
   "P\\prime=2F-P,\\quad F=A+\\frac{(P-A)\\cdot u}{u\\cdot u}u"
  ],
  "This is 180° rotation about line, unlike unique reflection in a plane. F midpoint of P and image."
 ],
 [
  "Three-dimensional geometry",
  "Intersection parameters by cross-product ratios",
  [
   "w=B-A,\\quad t=\\frac{(w\\times v)\\cdot(u\\times v)}{\\|u\\times v\\|^2}",
   "s=\\frac{(w\\times u)\\cdot(u\\times v)}{\\|u\\times v\\|^2}"
  ],
  "For t u−s v=w, nonparallel intersecting lines use ratios. First coplanarity check; otherwise computed values may not satisfy equality."
 ],
 [
  "Three-dimensional geometry",
  "Closest endpoints explicit two-by-two system",
  [
   "a=u^2,\\ b=u\\cdot v,\\ c=v^2,\\ w=B-A,\\ D=ac-b^2",
   "t=\\frac{c(w\\cdot u)-b(w\\cdot v)}D",
   "s=\\frac{b(w\\cdot u)-a(w\\cdot v)}D"
  ],
  "F=A+tu, G=B+sv. D>0 nonparallel lines. Residual G−F perpendicular to both; D=0 use parallel branch."
 ],
 [
  "Three-dimensional geometry",
  "Directed direction cosine sign selection",
  [
   "l=\\cos\\alpha,\\ m=\\cos\\beta,\\ n=\\cos\\gamma",
   "\\alpha,\\beta,\\gamma\\in[0,\\pi],\\quad l^2+m^2+n^2=1"
  ],
  "Axis-angle obtuse means negative direction cosine. DR vector multiply negative se directed cosines reverse, line direction unchanged."
 ],
 [
  "Three-dimensional geometry",
  "Extension · Plane from point and normal",
  [
   "\\vec n\\cdot(\\vec r-\\vec r_0)=0",
   "d(P,\\Pi)=\\frac{|Ax+By+Cz+D|}{\\sqrt{A^2+B^2+C^2}}"
  ],
  "Plane questions outside explicit 2027 Main line syllabus; optional extension. Normal must nonzero."
 ],
 [
  "Three-dimensional geometry",
  "Extension · Line-plane angle and parallel case",
  [
   "\\sin\\theta=\\frac{|u\\cdot n|}{\\|u\\|\\,\\|n\\|}",
   "t=-\\frac{n\\cdot A+D}{n\\cdot u}\\quad(n\\cdot u\\ne0)"
  ],
  "Angle between line and plane complementary to direction-normal angle. n·u=0, line contained or parallel disjoint."
 ],
 [
  "Vector algebra",
  "Dot-product sign and orientation",
  [
   "a\\cdot b>0\\Rightarrow\\theta<\\pi/2",
   "a\\cdot b=0\\Rightarrow\\theta=\\pi/2",
   "a\\cdot b<0\\Rightarrow\\theta>\\pi/2"
  ],
  "Nonzero vectors only; zero vector angle undefined despite dot zero."
 ],
 [
  "Vector algebra",
  "Orthogonal decomposition of a vector",
  [
   "a_{\\perp}=a-\\frac{a\\cdot b}{b^2}b",
   "\\|a\\|^2=\\|a_{\\parallel}\\|^2+\\|a_{\\perp}\\|^2"
  ],
  "b nonzero. Signed scalar projection may negative; vector perpendicular part determined by subtraction."
 ],
 [
  "Vector algebra",
  "Cauchy–Schwarz equality and bounds",
  [
   "|a\\cdot b|\\le\\|a\\|\\|b\\|",
   "\\text{equality}\\iff a,b\\text{ linearly dependent}"
  ],
  "Nonzero vectors equality parallel/antiparallel. Zero vector equality trivially. Dot given with magnitudes se feasibility check."
 ],
 [
  "Vector algebra",
  "Triangle inequality for vector lengths",
  [
   "\\big|\\|a\\|-\\|b\\|\\big|\\le\\|a+b\\|\\le\\|a\\|+\\|b\\|"
  ],
  "Upper bound same direction; lower opposite direction for nonzero. Resultant magnitude range from geometry."
 ],
 [
  "Vector algebra",
  "Cross product component sign cycle",
  [
   "\\hat i\\times\\hat j=\\hat k,\\ \\hat j\\times\\hat k=\\hat i,\\ \\hat k\\times\\hat i=\\hat j",
   "a\\times b=-b\\times a"
  ],
  "Cycle i→j→k→i right-handed basis mein positive, reverse negative. Same direction basis with itself gives zero."
 ],
 [
  "Vector algebra",
  "Area from diagonal vectors",
  [
   "A_{\\rm parallelogram}=\\tfrac12\\|d_1\\times d_2\\|",
   "d_1=a+b,\\quad d_2=a-b"
  ],
  "Diagonals cross = −2(a×b). Triangle diagonal formula not directly use unless corresponding shape given."
 ],
 [
  "Vector algebra",
  "Coplanarity of four position vectors",
  [
   "(B-A)\\cdot[(C-A)\\times(D-A)]=0"
  ],
  "Four points coplanar iff displacement triple product zero, not raw position vectors unless origin included."
 ],
 [
  "Vector algebra",
  "Volume as base times perpendicular height",
  [
   "V=|a\\cdot(b\\times c)|=\\|b\\times c\\|h",
   "h=\\frac{|a\\cdot(b\\times c)|}{\\|b\\times c\\|}"
  ],
  "Nonzero base cross product. Triple product signed orientation; volume absolute."
 ],
 [
  "Vector algebra",
  "Vector equation for parallelism",
  [
   "a\\times b=0\\iff a,b\\text{ linearly dependent}",
   "a=\\lambda b\\quad(b\\ne0)"
  ],
  "No division by zero components. Includes a=0; angle with zero undefined."
 ],
 [
  "Vector algebra",
  "Recover vector from projections and two independent basis vectors",
  [
   "r=\\alpha a+\\beta b",
   "\\begin{pmatrix}a^2&a\\cdot b\\\\a\\cdot b&b^2\\end{pmatrix}\\binom\\alpha\\beta=\\binom{r\\cdot a}{r\\cdot b}"
  ],
  "For r in span(a,b) and independent a,b system invertible; outside span solution gives orthogonal projection onto span."
 ],
 [
  "Vector algebra",
  "Unit bisector length and degenerate case",
  [
   "\\|\\hat a+\\hat b\\|=2\\cos(\\theta/2)",
   "\\|\\hat a-\\hat b\\|=2\\sin(\\theta/2)"
  ],
  "At antiparallel θ=π sum zero, internal bisector not uniquely generated. At parallel θ=0 difference zero."
 ],
 [
  "Vector algebra",
  "Oriented projection onto plane normal",
  [
   "r_{\\rm plane}=r-(r\\cdot\\hat n)\\hat n",
   "d_{\\rm normal}=|r\\cdot\\hat n|"
  ],
  "Plane through origin; for shifted plane use displacement from given plane point. Vector projection removes normal component."
 ],
 [
  "Vector algebra",
  "Section and centroid as affine combinations",
  [
   "P=(1-t)A+tB,\\quad G=(A+B+C)/3",
   "G_{\\rm tetra}=(A+B+C+D)/4"
  ],
  "Position vectors weighted sum of coefficients 1 ⇒ origin shift result invariant. t outside [0,1] external point."
 ],
 [
  "Statistics",
  "Mean as balancing point",
  [
   "\\sum_i f_i(x_i-\\bar x)=0",
   "\\sum_i f_i(x_i-A)=N(\\bar x-A)"
  ],
  "Signed deviations cancel at mean. Missing mean quickly use weighted balance."
 ],
 [
  "Statistics",
  "Mean of arithmetic progression observations",
  [
   "\\bar x=\\frac{a_1+a_n}{2},\\quad \\sigma^2=d^2\\frac{n^2-1}{12}"
  ],
  "Equally weighted n consecutive AP terms. Common difference scaling; negative d still variance positive."
 ],
 [
  "Statistics",
  "Variance via assumed origin and step size",
  [
   "u_i=\\frac{x_i-A}{h}",
   "\\sigma^2=h^2\\left(\\frac{\\sum f_i u_i^2}{N}-\\left(\\frac{\\sum f_iu_i}{N}\\right)^2\\right)"
  ],
  "Large values ko near zero encode karo; h nonzero, frequencies same. Step deviation reduces calculations."
 ],
 [
  "Statistics",
  "Adding or deleting one observation",
  [
   "S=N\\bar x,\\quad Q=N(\\sigma^2+\\bar x^2)",
   "\\bar y=\\frac{S\\pm u}{N\\pm1}",
   "\\sigma_Y^2=\\frac{Q\\pm u^2}{N\\pm1}-\\bar y^2"
  ],
  "Addition consistent plus, deletion consistent minus and N>1. Deletion only existing observation."
 ],
 [
  "Statistics",
  "Replace one observation without changing count",
  [
   "\\bar y=\\bar x+(v-u)/N",
   "\\sigma_Y^2=\\sigma^2+\\bar x^2+(v^2-u^2)/N-\\bar y^2"
  ],
  "Old u replaced by v. Raw sum and squared sum separately correct karo."
 ],
 [
  "Statistics",
  "Minimum squared deviation at mean",
  [
   "\\sum f_i(x_i-A)^2=\\sum f_i(x_i-\\bar x)^2+N(A-\\bar x)^2"
  ],
  "For N>0 unique minimizer A=mean. Isse least squares question without calculus solve."
 ],
 [
  "Statistics",
  "Minimum absolute deviation at median",
  [
   "\\sum_i|x_i-A|\\text{ is minimized at any median}",
   "n=2k:\\ A\\in[x_{(k)},x_{(k+1)}]"
  ],
  "Even ordered observations mein entire middle interval minimizers, only textbook median average nahi. Weighted case weighted medians."
 ],
 [
  "Statistics",
  "Pairwise squared distance identity",
  [
   "\\sum_{i<j}(x_i-x_j)^2=n\\sum_i x_i^2-(\\sum_i x_i)^2=n^2\\sigma^2"
  ],
  "Unweighted dataset; every unordered pair once. Ordered pairs sum double. Same identity grouped with f_i f_j weights."
 ],
 [
  "Statistics",
  "Two-group cross term for pooled variance",
  [
   "\\sigma^2=\\frac{n_1\\sigma_1^2+n_2\\sigma_2^2}{n_1+n_2}+\\frac{n_1n_2(\\bar x_1-\\bar x_2)^2}{(n_1+n_2)^2}"
  ],
  "Within group spread + between mean spread. Group variance weighted average alone underestimates if means differ."
 ],
 [
  "Statistics",
  "Bounds on variance and mean deviation",
  [
   "0\\le\\sigma^2\\le(\\bar x-L)(U-\\bar x)\\le (U-L)^2/4",
   "\\operatorname{MD}(\\bar x)\\le\\sigma"
  ],
  "All values in [L,U]. Variance upper envelope via (X−L)(U−X)≥0. MD bound by Cauchy."
 ],
 [
  "Statistics",
  "Class boundaries and cumulative frequency",
  [
   "F_j=\\sum_{i\\le j}f_i",
   "f_j=F_j-F_{j-1}"
  ],
  "Inclusive integer intervals (10–19,20–29) ki continuous boundaries 9.5–19.5,19.5–29.5. Gap/2 adjustment only for regular contiguous classes."
 ],
 [
  "Statistics",
  "Histogram: unequal class widths",
  [
   "\\text{density}=f_i/h_i",
   "\\text{bar area}=h_i(f_i/h_i)=f_i"
  ],
  "Unequal bin width mein height frequency density; modal class by highest density, not necessarily highest frequency. Grouped interpolation mode assumptions separately."
 ],
 [
  "Statistics",
  "Extension · Population versus sample variance distinction",
  [
   "\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2",
   "s^2=\\frac1{n-1}\\sum(x_i-\\bar x)^2\\quad(n>1)"
  ],
  "JEE Main descriptive statistics uses denominator n/frequency total unless question explicitly says corrected sample variance. Convention read."
 ],
 [
  "Probability & random variables",
  "Exactly one of two events",
  [
   "P(A\\triangle B)=P(A)+P(B)-2P(A\\cap B)"
  ],
  "Only A + only B. Neither vs exactly one alag; symmetric difference intersection double subtract."
 ],
 [
  "Probability & random variables",
  "Conditional probability of complements",
  [
   "P(A^c\\mid B)=1-P(A\\mid B)",
   "P(A\\mid B^c)=\\frac{P(A)-P(A\\cap B)}{1-P(B)}"
  ],
  "Condition remains same when taking complement numerator; denominator nonzero. P(A|B) vs P(B|A) generally unequal."
 ],
 [
  "Probability & random variables",
  "Feasibility bounds on intersection",
  [
   "\\max(0,P(A)+P(B)-1)\\le P(A\\cap B)\\le\\min(P(A),P(B))"
  ],
  "Before using supplied probabilities check bounds. Union not exceeding 1 gives lower bound."
 ],
 [
  "Probability & random variables",
  "Partition into four elementary event regions",
  [
   "p_{11}=P(A\\cap B),\\quad p_{10}=P(A)-p_{11}",
   "p_{01}=P(B)-p_{11},\\quad p_{00}=1-P(A)-P(B)+p_{11}"
  ],
  "2×2 table sum 1. Given any compatible three independent entries recover remaining regions."
 ],
 [
  "Probability & random variables",
  "Exactly one and exactly two of three events",
  [
   "P(N=1)=\\sum P(A_i)-2\\sum_{i<j}P(A_i\\cap A_j)+3P(A_1\\cap A_2\\cap A_3)",
   "P(N=2)=\\sum_{i<j}P(A_i\\cap A_j)-3P(A_1\\cap A_2\\cap A_3)"
  ],
  "No independence assumption. N counts occurring events among 3; triple region overcount correct karo."
 ],
 [
  "Probability & random variables",
  "At least two successes from three events",
  [
   "P(N\\ge2)=\\sum_{i<j}P(A_i\\cap A_j)-2P(A_1\\cap A_2\\cap A_3)"
  ],
  "Pairs union includes triple three times; subtract twice. Works for dependent events too."
 ],
 [
  "Probability & random variables",
  "Bayes posterior odds shortcut",
  [
   "\\frac{P(H_1\\mid E)}{P(H_2\\mid E)}=\\frac{P(H_1)}{P(H_2)}\\cdot\\frac{P(E\\mid H_1)}{P(E\\mid H_2)}"
  ],
  "Positive denominator required. Two exhaustive hypotheses ho to odds w imply posterior w/(1+w). More hypotheses need full normalisation."
 ],
 [
  "Probability & random variables",
  "Sampling without replacement dependence",
  [
   "P(S_2\\mid S_1)=\\frac{K-1}{N-1},\\quad P(S_2)=\\frac KN"
  ],
  "Uniform random draw from N items K successes; marginal draw position same, conditional changes. N>1, K>0 for conditioning."
 ],
 [
  "Probability & random variables",
  "Indicator expectation for counts",
  [
   "I_A=\\begin{cases}1&A\\text{ occurs}\\\\0&\\text{otherwise}\\end{cases}",
   "E[I_A]=P(A),\\quad V(I_A)=p(1-p)",
   "E[N]=\\sum_i P(A_i)"
  ],
  "Expected count ke liye independence needed nahi. Variance sum requires zero covariances; indicator route useful even without replacement."
 ],
 [
  "Probability & random variables",
  "Extension · Hypergeometric mean and finite population correction",
  [
   "E[X]=n\\frac KN",
   "V(X)=n\\frac KN\\left(1-\\frac KN\\right)\\frac{N-n}{N-1}\\quad(N>1)"
  ],
  "Uniform sample without replacement; negative dependence reduces variance. n=N entire population ⇒ variance 0."
 ],
 [
  "Probability & random variables",
  "Extension · Consecutive binomial mass ratio and mode",
  [
   "\\frac{P(X=r+1)}{P(X=r)}=\\frac{n-r}{r+1}\\frac p{1-p}",
   "m=\\lfloor(n+1)p\\rfloor\\quad\\text{if }(n+1)p\\notin\\mathbb Z"
  ],
  "0<p<1. If (n+1)p integer k, r=k−1 and k both modes. Endpoints p=0 or 1 degenerate."
 ],
 [
  "Probability & random variables",
  "Extension · Binomial generating polynomial",
  [
   "G(z)=E[z^X]=(q+pz)^n",
   "P(X\\text{ even})=\\frac{1+(q-p)^n}{2}"
  ],
  "Even minus odd from z=−1, total 1 at z=1. Use for parity and weighted sums."
 ],
 [
  "Probability & random variables",
  "Expected value versus probability of an outcome",
  [
   "E[X]=\\sum_i x_ip_i,\\quad\\min_i x_i\\le E[X]\\le\\max_i x_i"
  ],
  "Mean need not be a possible value; e.g fair die mean 3.5. Expectation cannot lie beyond support bounds."
 ],
 [
  "Permutations and combinations",
  "Lexicographic rank with repeated letters",
  [
   "\\operatorname{rank}(w)=1+\\sum_i B_i",
   "B_i=\\sum_{c<w_i}\\frac{(n-i)!}{\\prod_j m_j(c)!}"
  ],
  "Har position i (1-based) par prefix fix karo. Remaining multiset se available smaller letter c choose karne ke baad m_j(c) remaining multiplicities hain. Each block ke distinct permutations count karo, phir given word ka one add karo."
 ],
 [
  "Permutations and combinations",
  "Digit divisibility filters before permutations",
  [
   "6\\mid N\\iff 2\\mid N\\ \\text{and}\\ 3\\mid N",
   "3\\mid N\\iff \\sum d_i\\equiv0\\pmod3",
   "4\\mid N\\iff 4\\mid(10d_{k-1}+d_k)",
   "11\\mid N\\iff \\sum_i(-1)^id_i\\equiv0\\pmod{11}"
  ],
  "Divisibility restriction ko first apply karo: units digit even for 2, last two digits for 4, digit sum for 3. First digit zero nahi ho sakta for multi-digit number. Same residues count karne ke baad actual digit choices gino."
 ],
 [
  "Binomial theorem",
  "Direct index of maximum numerical binomial term",
  [
   "q=\\frac{(n+1)\\lvert b\\rvert}{\\lvert a\\rvert+\\lvert b\\rvert}",
   "r=\\lfloor q\\rfloor\\quad(q\\notin\\mathbb Z)",
   "r=q-1,q\\quad(q\\in\\mathbb Z)"
  ],
  "a,b nonzero aur n positive integer; compare magnitudes of expansion terms T_{r+1}=nCr a^{n-r}b^r. Integer q in 1…n par two adjacent terms tie. Signs matter if question asks maximum signed value instead of magnitude."
 ],
 [
  "Sequences and series",
  "Rationalize adjacent radicals into telescoping differences",
  [
   "\\frac1{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k",
   "\\sum_{k=m}^n\\frac1{\\sqrt{k+1}+\\sqrt k}=\\sqrt{n+1}-\\sqrt m\\quad(0\\le m\\le n)"
  ],
  "Conjugate multiply karne se denominator difference of squares 1 banta hai. Consecutive radicals cancel; start/end index carefully read karo."
 ],
 [
  "Real functions and graphs",
  "Rational range and the disappearing quadratic coefficient",
  [
   "y=\\frac{P(x)}{Q(x)}\\Rightarrow yQ(x)-P(x)=0,\\quad Q(x)\\ne0",
   "A(y)x^2+B(y)x+C(y)=0"
  ],
  "A(y)≠0 par real-root discriminant Δ≥0; A=0 par actual linear/constant equation separately solve karo. Excluded denominator-zero roots ko reject karo. Range test ka goal at least one admissible real x hai."
 ],
 [
  "Circles",
  "Extension · Radical centre of three circles",
  [
   "S_i(P)=\\lVert P-O_i\\rVert^2-r_i^2",
   "S_1-S_2=0,\\quad S_2-S_3=0\\Rightarrow S_1-S_3=0"
  ],
  "Nonparallel radical axes meet at unique finite radical centre. Equal power ka matlab circles intersect karna nahi. Concentric unequal circles may have no radical axis; coincident/parallel axes may give no unique point."
 ],
 [
  "Statistics",
  "Grouped median and modal-class information loss",
  [
   "M=L+h\\frac{N/2-C}{f}",
   "Z=L+h\\frac{f_1-f_0}{2f_1-f_0-f_2}",
   "2f_1-f_0-f_2=0\\Rightarrow\\text{mode formula undefined}"
  ],
  "Continuous grouped data ke interpolation formulas actual raw observations recover nahi karte. Unique (equal-width) modal class assume karo; tied maxima ya flat frequency par class ambiguity discuss karo. Median class cumulative count se choose karo."
 ]
];
const mathematicsMethods = [
 [
  "Sets and relations",
  "Method",
  "Translate “neither” into universe count",
  "Out of 120 students, 72 study A, 65 study B and 9 study neither. How many study both?",
  "Union = 120−9, phir inclusion-exclusion.",
  "$|A\\cap B|=72+65-111=26$.",
  "Neither ko directly sum mein na add karo.",
  "Venn diagram mein both = u lo. A-only 72−u, B-only 65−u. In dono aur u ka sum 111; u=26."
 ],
 [
  "Sets and relations",
  "Method",
  "Fill the centre before the pair-only regions",
  "In a 100-person group, pairwise intersection sizes are 22, 20, 18 and 8 belong to all three sets. How many belong to exactly two?",
  "Every pair includes the centre; remove 8 from each pair.",
  "(22−8)+(20−8)+(18−8)=36.",
  "Triple term pairwise sum mein 3 times counted hai.",
  ""
 ],
 [
  "Sets and relations",
  "Method",
  "Use mandatory and forbidden set members",
  "How many subsets of {1,2,…,10} contain 1 and 2 but do not contain 9 or 10?",
  "Four statuses fixed, remaining six independent.",
  "$2^6=64$.",
  "Empty set excluded automatically kyunki two elements mandatory.",
  ""
 ],
 [
  "Sets and relations",
  "Method",
  "Force reflexivity and antisymmetry simultaneously",
  "How many reflexive antisymmetric relations exist on a 4-element set?",
  "All 4 loops fixed. For each of six distinct unordered pairs choose neither/forward/reverse.",
  "$3^6=729$.",
  "Transitivity required nahi hai.",
  ""
 ],
 [
  "Sets and relations",
  "Exception",
  "Antisymmetric can also be symmetric",
  "Is the identity relation on {1,2} both symmetric and antisymmetric?",
  "Both properties implications hain; distinct two-way pairs absent.",
  "Yes. R={(1,1),(2,2)}.",
  "Antisymmetric ko “not symmetric” samajhna galat hai.",
  ""
 ],
 [
  "Sets and relations",
  "Exception",
  "Power set does not distribute over union",
  "For A={1}, B={2}, exhibit a subset of A∪B not in P(A)∪P(B).",
  "Mixed subset choose karo.",
  "{1,2} is in P(A∪B), but in neither individual power set.",
  "Intersection identity valid, union equality generally false.",
  ""
 ],
 [
  "Functions and composition",
  "Method",
  "Composition domain from the inside",
  "For f(x)=√(x−1), g(t)=1/(t−2), find the domain of g∘f.",
  "Inner domain x≥1; outer denominator nonzero, √(x−1)≠2.",
  "$[1,\\infty)\\setminus\\{5\\}$.",
  "Outer domain test simplified formula ke baad bhi preserve karo.",
  ""
 ],
 [
  "Functions and composition",
  "Method",
  "Count functions with exactly two output values",
  "How many functions from a 4-element set to a 3-element set have image size exactly 2?",
  "2 target values choose, then all 2^4 maps minus two constant maps.",
  "$\\binom32(16-2)=42$.",
  "Different selected pairs do not overlap because image size exactly 2.",
  ""
 ],
 [
  "Functions and composition",
  "Method",
  "Invert a rational map in one cross multiplication",
  "Find the inverse of f(x)=(2x+3)/(x−4).",
  "Set y(x−4)=2x+3; collect x.",
  "$f^{-1}(y)=(4y+3)/(y-2)$, y≠2.",
  "Input x≠4 and inverse input y≠2.",
  ""
 ],
 [
  "Functions and composition",
  "Method",
  "Read f and g from an identity composition",
  "If f:A→B and g:B→A satisfy g∘f=I_A, what follows?",
  "If f(u)=f(v), apply g; then u=v. For each a, g(f(a))=a.",
  "f is injective and g is surjective.",
  "f onto and g one-one are not forced.",
  ""
 ],
 [
  "Functions and composition",
  "Exception",
  "Inverse exists only after selecting domain",
  "Find the inverse of f:R→R, f(x)=x².",
  "Distinct ±x have same square.",
  "No inverse function on R. On [0,∞) → [0,∞), inverse √x exists.",
  "Inverse relation ±√x is not single-valued.",
  ""
 ],
 [
  "Functions and composition",
  "Exception",
  "An injective composition need not have both factors injective",
  "Let f:{1}→{a,b}, f(1)=a and g:{a,b}→{0} be constant. Is g∘f injective?",
  "One-element domain means distinct inputs absent.",
  "Yes, but g is not injective.",
  "Composition may use only part of outer function domain.",
  ""
 ],
 [
  "Complex numbers",
  "Method",
  "Convert conjugate equation to x and y",
  "Solve z+2z̄=9+i.",
  "Set z=x+iy, then z+2z̄=3x−iy.",
  "3x=9, −y=1, so z=3−i.",
  "Real and imaginary equations simultaneously satisfy karo.",
  ""
 ],
 [
  "Complex numbers",
  "Method",
  "Use the midpoint instead of squaring every term",
  "Find the locus |z−2|=|z−6|.",
  "Points 2 and 6 on real axis; perpendicular bisector through midpoint 4.",
  "Re(z)=4.",
  "Endpoints distinct; both points themselves fail equality.",
  ""
 ],
 [
  "Complex numbers",
  "Method",
  "Get circle extrema without parametrising",
  "If |z−(3+4i)|=2, find maximum and minimum |z|.",
  "Centre distance is 5, radius 2; use triangle inequality and nearest/farthest points.",
  "Maximum 7, minimum 3.",
  "Circle not disk; equality attained along radial line.",
  ""
 ],
 [
  "Complex numbers",
  "Method",
  "Use root polygon distances",
  "Find the distance between two adjacent fourth roots of 16.",
  "All roots radius 2; central angle 90°, chord 2R sin(45°).",
  "$2\\sqrt2$.",
  "Fourth root modulus is 2, not 4.",
  "Adjacent points 2 and 2i lo. Pythagoras se |2−2i|=√(4+4)=2√2."
 ],
 [
  "Complex numbers",
  "Exception",
  "Argument addition needs principal wrapping",
  "If z=w=e^(3πi/4), find the principal argument of zw.",
  "Unwrapped sum 3π/2 is outside (−π,π].",
  "Principal arg = −π/2.",
  "Arg product equality only modulo 2π.",
  ""
 ],
 [
  "Complex numbers",
  "Exception",
  "Conjugate root theorem requires real coefficients",
  "Is 1−i necessarily a root of P(z)=z−1−i if 1+i is a root?",
  "Polynomial coefficient −1−i not real.",
  "No, P(1−i)=−2i.",
  "Conjugate theorem sirf real coefficients ke liye.",
  ""
 ],
 [
  "Quadratic equations",
  "Method",
  "Shift the zero before using sign criteria",
  "Find the range of k such that x²−4x+k=0 has both real roots strictly greater than 1.",
  "Vertex 2>1. f(1)=k−3>0; Δ=16−4k≥0.",
  "$3<k\\le4$.",
  "At k=4 repeated root 2 is allowed because distinct roots not requested.",
  ""
 ],
 [
  "Quadratic equations",
  "Method",
  "Locate the parameter without solving roots",
  "For which a does x²−ax+3 have roots on opposite sides of x=2?",
  "Since leading coeff positive, f(2)<0.",
  "7−2a<0 ⇒ a>7/2.",
  "Strict sign ensures distinct real roots.",
  ""
 ],
 [
  "Quadratic equations",
  "Method",
  "Compute transformed equation with Vieta",
  "If roots of x²−3x+1=0 are α,β, find monic equation with roots α²,β².",
  "S=3, P=1, squared root sum=9−2=7, product=1.",
  "$t^2-7t+1=0$.",
  "No need to separately find α,β.",
  ""
 ],
 [
  "Quadratic equations",
  "Method",
  "Eliminate common-root candidate",
  "Find the common root of x²−3x+2 and x²−5x+4.",
  "Subtract first minus second: 2x−2.",
  "x=1; check both give zero.",
  "Elimination candidate must verify substitution.",
  ""
 ],
 [
  "Quadratic equations",
  "Exception",
  "Positive sum and product alone are not enough",
  "Does x²−2x+2 have positive real roots because S=2 and P=2?",
  "Discriminant 4−8<0.",
  "No real roots.",
  "Always combine real-root condition with root sign test.",
  ""
 ],
 [
  "Quadratic equations",
  "Exception",
  "An endpoint sign test misses a double root",
  "Does f(0)f(2)>0 prove that f(x)=(x−1)² has no roots in (0,2)?",
  "Function touches axis at vertex without crossing.",
  "No. x=1 is a repeated root in (0,2).",
  "Sign-change test detects crossings; no sign change does not exclude tangency.",
  ""
 ],
 [
  "Matrices and determinants",
  "Method",
  "Use one row replacement before expanding",
  "Evaluate determinant with rows (1,2,3), (2,5,7), (3,8,11).",
  "R2−2R1=(0,1,1), R3−3R1=(0,2,2), proportional.",
  "Determinant = 0.",
  "Replacing one row by sum/difference preserves determinant; proportional rows zero.",
  ""
 ],
 [
  "Matrices and determinants",
  "Method",
  "Split a matrix into symmetric pieces",
  "Write A=[[1,5],[−1,2]] as symmetric plus skew-symmetric matrices.",
  "Average with transpose gives [[1,2],[2,2]], half-difference gives [[0,3],[−3,0]].",
  "S=[[1,2],[2,2]], K=[[0,3],[−3,0]].",
  "Check S+K=A and K diagonal zero.",
  ""
 ],
 [
  "Matrices and determinants",
  "Method",
  "Keep the left inverse on the left",
  "For A=[[1,1],[0,1]], AX=[[2,3],[4,5]], find X.",
  "A inverse [[1,−1],[0,1]]. Multiply on left.",
  "X=[[-2,−2],[4,5]].",
  "XA=B would be different.",
  ""
 ],
 [
  "Matrices and determinants",
  "Method",
  "Extract scalar from all rows",
  "If det A=−2 for a 3×3 matrix, find det(3A).",
  "Each of three rows scales by 3.",
  "$3^3(-2)=-54$.",
  "Not simply −6.",
  ""
 ],
 [
  "Matrices and determinants",
  "Exception",
  "Determinant is not additive",
  "For A=B=I₂, compare det(A+B) and det A+det B.",
  "A+B=2I₂.",
  "det(A+B)=4 while det A+det B=2.",
  "Multilinearity applies one row or column at a time.",
  ""
 ],
 [
  "Matrices and determinants",
  "Exception",
  "Singular equations can be consistent or inconsistent",
  "Compare systems x+y=2, 2x+2y=4 and x+y=2, 2x+2y=5.",
  "Both coefficient determinant zero; second equation in first redundant, second contradictory.",
  "First infinitely many, second no solution.",
  "Do not apply Cramer denominator zero.",
  ""
 ],
 [
  "Permutations and combinations",
  "Method",
  "Place a forbidden adjacent pair by complement",
  "How many arrangements of six distinct people do not place A and B next to each other?",
  "Total 6!, together internal 2 times 5!.",
  "720−240=480.",
  "Here linear arrangements, not round table.",
  "A aur B ki positions choose karo: 15 unordered pairs − 5 adjacent pairs = 10. Inko 2 orders mein fill karo; remaining 4! choices. 10×2×24=480."
 ],
 [
  "Permutations and combinations",
  "Method",
  "Choose independent gaps before filling distinct items",
  "How many arrangements of 4 distinct boys and 3 distinct girls have no two girls adjacent?",
  "4! boys, select 3 of 5 gaps, assign girls in 3!.",
  "$4!\\binom53 3!=1440$.",
  "Gaps include two ends.",
  ""
 ],
 [
  "Permutations and combinations",
  "Method",
  "Break the circle into two cases",
  "How many ways to choose 2 nonadjacent vertices of a labelled hexagon?",
  "All pairs minus 6 edges.",
  "$\\binom62-6=9$.",
  "Labelled positions; rotations not identified.",
  ""
 ],
 [
  "Permutations and combinations",
  "Method",
  "Lower bounds as prepaid items",
  "How many integer solutions of x+y+z=9 have x≥2, y≥1, z≥3?",
  "Prepay 6, leaving 3 among 3 variables.",
  "$\\binom52=10$.",
  "Variables distinguishable; no upper bounds.",
  ""
 ],
 [
  "Permutations and combinations",
  "Exception",
  "Two blocks cannot share an object",
  "In arrangements of A,B,C,D,E, how many have A next to B and B next to C?",
  "Shared B forces triple ABC or CBA only. Treat each order as one block with D,E.",
  "$2\\cdot3!=12$.",
  "Independent AB and BC blocks would count B twice.",
  ""
 ],
 [
  "Permutations and combinations",
  "Exception",
  "A necklace is not automatically a circular seating",
  "How many circular orders of 4 distinct people are there modulo rotation, and modulo reflection too?",
  "Anchor one person for rotations; reflection pairs distinct for 4 distinct labels.",
  "6 modulo rotation; 3 also identifying reflections.",
  "Only divide by two if explicitly equivalent and no fixed reflections.",
  ""
 ],
 [
  "Binomial theorem",
  "Method",
  "Solve exponent balance not the full expansion",
  "Find the constant term of (2x²−x⁻¹)^6.",
  "Exponent=2(6−r)−r=12−3r; r=4.",
  "$\\binom64 2^2(-1)^4=60$.",
  "r is term index minus one.",
  ""
 ],
 [
  "Binomial theorem",
  "Method",
  "Extract coefficient from a product",
  "Find coefficient of x³ in (1+x)^4(1+x²)^3.",
  "Pairs are x³×1 and x×x² only.",
  "$\\binom43+\\binom41\\binom31=4+12=16$.",
  "Do not count Stirling or mixed exponents separately when same degree.",
  ""
 ],
 [
  "Binomial theorem",
  "Method",
  "Differentiation plus evaluation for weights",
  "Evaluate Σ from r=0 to 5 of r² C(5,r).",
  "For P=(1+x)^5, use P″(1)+P′(1).",
  "20·8+5·16=240.",
  "r² is r(r−1)+r, not just second derivative.",
  ""
 ],
 [
  "Binomial theorem",
  "Method",
  "Discard higher powers modulo a small base",
  "Find remainder of 101^7 modulo 10000.",
  "101=1+100, terms r≥2 divisible by 10000.",
  "1+7×100=701.",
  "Check modulus matches square of 100.",
  ""
 ],
 [
  "Binomial theorem",
  "Exception",
  "Missing exponent means coefficient zero",
  "Find coefficient of x² in (1+x³)^8.",
  "Exponent must be 3r. 3r=2 has no integer r.",
  "0.",
  "Do not round r.",
  ""
 ],
 [
  "Binomial theorem",
  "Exception",
  "Maximum coefficient differs from largest weighted term",
  "In (1+3)^4, compare middle coefficient with greatest numerical term.",
  "Terms r=0,…,4 are 1,12,54,108,81.",
  "Largest numerical term at r=3, largest coefficient at r=2.",
  "Magnitude ratio uses base values too.",
  ""
 ],
 [
  "Sequences and series",
  "Method",
  "Index symmetry instead of finding a and d",
  "In an AP, a₃+a₁₁=30. Find a₇.",
  "Indices average to 7.",
  "a₇=15.",
  "AP required, not any sequence.",
  ""
 ],
 [
  "Sequences and series",
  "Method",
  "Tail starts after the counted terms",
  "Find the difference between sum to infinity and sum of first 4 terms of 3+1+1/3+….",
  "a=3,r=1/3; first omitted term 3(1/3)^4=1/27.",
  "$\\frac{1/27}{1-1/3}=1/18$.",
  "Tail starts at a r^n, not a r^(n−1).",
  ""
 ],
 [
  "Sequences and series",
  "Method",
  "Cancel only valid telescoping endpoints",
  "Evaluate Σ from k=1 to 10 of 1/[k(k+2)].",
  "Split half(1/k−1/(k+2)), cancel k=3,…,10.",
  "$\\frac12(1+1/2-1/11-1/12)=175/264$.",
  "m=2 leaves two terms each end.",
  ""
 ],
 [
  "Sequences and series",
  "Method",
  "Convert repeating decimals through one geometric ladder",
  "Express 0.1̅2̅ = 0.121212… as a fraction.",
  "Block 12 repeats every 2 decimal places.",
  "12/99=4/33.",
  "For nonrepeating digits prefix adjust separately.",
  "x=0.1212… rakho; 100x−x=12 gives 99x=12. x=4/33."
 ],
 [
  "Sequences and series",
  "Exception",
  "Geometric means require care with negatives",
  "Can a positive real geometric mean be inserted between −2 and 8 in a real GP?",
  "Middle square equals product −16.",
  "No real middle term.",
  "Do not apply positive-ratio formula on mixed signs.",
  ""
 ],
 [
  "Sequences and series",
  "Exception",
  "A zero term can break ratio inference",
  "Do a₁=1, a₂=0, a₃=0, a₄=7 define a GP because a₃²=a₂a₄?",
  "Last equation 0=0, but a₂/a₁=0 forces later terms zero.",
  "No.",
  "Test all necessary identities rather than one local equality.",
  ""
 ],
 [
  "Real functions and graphs",
  "Method",
  "Intersect log argument and base restrictions",
  "Find the real domain of log_(x−1)(4−x).",
  "x−1>0, x−1≠1, 4−x>0.",
  "(1,4)∖{2}.",
  "Base variable requires exclusions beyond positive argument.",
  ""
 ],
 [
  "Real functions and graphs",
  "Method",
  "Get a rational range by solving for x",
  "Find range of (3x+1)/(x−2).",
  "Set y(x−2)=3x+1 ⇒ x=(2y+1)/(y−3).",
  "R∖{3}.",
  "x=2 impossible for any valid y; check excluded y=3 gives contradiction.",
  "Rewrite y=3+7/(x−2). Reciprocal part zero nahi ho sakta, aur nonzero har real value attain karta hai."
 ],
 [
  "Real functions and graphs",
  "Method",
  "Use graph reflection selectively",
  "Sketch |x²−1|; where are its minima and local maximum between them?",
  "Reflect parabola portion below x-axis on |x|<1.",
  "Minima x=±1, y=0; local maximum x=0, y=1.",
  "Outside |x|≥1 unchanged.",
  ""
 ],
 [
  "Real functions and graphs",
  "Method",
  "Isolate the integer before a floor equation",
  "Solve floor(2x−1)=−3.",
  "−3≤2x−1<−2.",
  "$-1\\le x<-1/2$.",
  "Right endpoint strictly excluded.",
  ""
 ],
 [
  "Real functions and graphs",
  "Exception",
  "Cancellation cannot repair an original hole",
  "Find domain of (x²−1)/(x−1), even though it simplifies to x+1.",
  "Original denominator zero at x=1.",
  "R∖{1}; graph is line y=x+1 with hole (1,2).",
  "Simplified algebra equality valid only where original fraction defined.",
  ""
 ],
 [
  "Real functions and graphs",
  "Exception",
  "A transformed expression need not have the old domain",
  "For f(x)=√x, find domains of f(|x|) and |f(x)|.",
  "First always sqrt of nonnegative |x|, second requires original sqrt first.",
  "D_f(|x|)=R; D_|f(x)|=[0,∞).",
  "Input and output modulus are different operations.",
  ""
 ],
 [
  "Limits and continuity",
  "Method",
  "Rational pole multiplicity before expanding",
  "Evaluate the limit of (x³−1)/(x²−1) as x approaches 1.",
  "Common factor x−1 cancel karo; leftover numerator x²+x+1, denominator x+1.",
  "3/2.",
  "Original quotient at x=1 undefined; limit is valid from nearby points.",
  "Numerator/denominator each have a simple zero; derivative ratio 3/2."
 ],
 [
  "Limits and continuity",
  "Method",
  "Rationalize at negative infinity",
  "Evaluate lim as x→−∞ of √(x²−6x) + x.",
  "Put x=−t, t→∞. Expression √(t²+6t)−t = 6t/(√(t²+6t)+t).",
  "Limit = 3.",
  "√x²=|x|, not x for x negative.",
  "Divide numerator and denominator by t only after rationalization."
 ],
 [
  "Limits and continuity",
  "Method",
  "Scale the small angles independently",
  "Find lim as x→0 of (1−cos 3x)/sin²(2x).",
  "Rewrite numerator as 2sin²(3x/2); use sin z/z→1.",
  "2(3/2)²/2² = 9/8.",
  "Both angles in radians and both arguments approach zero.",
  "Numerator ≈9x²/2, denominator ≈4x²."
 ],
 [
  "Limits and continuity",
  "Exception",
  "A sign jump hidden in a quotient",
  "Does lim as x→0 of √(x²)/x exist?",
  "√x²=|x|; right quotient +1 and left −1.",
  "No two-sided limit.",
  "Cancellation incorrectly treating √x²=x loses the negative branch.",
  "Draw sign function with two open endpoints."
 ],
 [
  "Limits and continuity",
  "Method",
  "Match continuity at two joins",
  "A piecewise function equals x+1 for x<0, ax+b for 0≤x≤2, and 3x−1 for x>2. Find a,b for continuity.",
  "x=0 gives b=1; x=2 gives 2a+b=5.",
  "a=2, b=1.",
  "Two joins mean two independent equalities.",
  "Match each line's endpoint coordinates."
 ],
 [
  "Limits and continuity",
  "Exception",
  "Oscillation killed only by amplitude",
  "Evaluate lim as x→0 of x²cos(1/x), and of cos(1/x).",
  "First bounded between −x² and x²; second takes ±1 along sequences approaching zero.",
  "First 0; second does not exist.",
  "Do not multiply limits when one factor has no limit; squeeze works in first.",
  "Choose x=1/(2nπ) and 1/((2n+1)π) for the second."
 ],
 [
  "Limits and continuity",
  "Method",
  "Extract a dominant negative-infinity sign",
  "Evaluate lim as x→−∞ of (2x³+x)/(x²+1).",
  "Leading ratio 2x; sign follows odd unmatched power.",
  "−∞ (no finite limit).",
  "Degree numerator>denominator does not always mean positive infinity.",
  "Polynomial division: 2x−x/(x²+1)."
 ],
 [
  "Differentiation",
  "Exception",
  "Symmetric slope is not differentiability",
  "Compute the symmetric difference quotient at x=0 for f(x)=|x|; is f differentiable there?",
  "|h|−|−h|=0; left ordinary slope −1, right +1.",
  "Symmetric quotient 0; derivative does not exist.",
  "Symmetric quotient's existence alone proves nothing about ordinary derivative.",
  "Check the cusp directly with one-sided derivatives."
 ],
 [
  "Differentiation",
  "Method",
  "Differentiate a product with log ledger",
  "For x>1, differentiate y=(x²−1)³/(x+2)⁴.",
  "ln y=3ln(x²−1)−4ln(x+2); differentiate then multiply by y.",
  "y′=y[6x/(x²−1)−4/(x+2)].",
  "At roots where y=0 the log formula is invalid; differentiate original expression.",
  "Quotient rule plus factor common powers."
 ],
 [
  "Differentiation",
  "Method",
  "Extract the second implicit derivative",
  "For x²+y²=25 and y>0, find y″ at (3,4).",
  "y′=−x/y, y″=−1/y + xy′/y²=−(x²+y²)/y³.",
  "−25/64.",
  "At y=0, y as a function of x has vertical tangent; formula denominator zero.",
  "Differentiate y=√(25−x²) twice."
 ],
 [
  "Differentiation",
  "Method",
  "Chain implicit variable power",
  "Differentiate y=(sin x)^(cos x) for 0<x<π.",
  "ln y=cos x ln(sin x); derivative includes both exponent and base.",
  "y′=y[−sin x ln(sin x)+cos²x/sin x].",
  "sin x positive in given domain.",
  "Use variable-power rule directly."
 ],
 [
  "Differentiation",
  "Method",
  "Match differentiability of two pieces",
  "f(x)=x²+a for x<1 and bx+3 for x≥1. Find a,b for differentiability at x=1.",
  "Equal slopes: b=2. Continuity: 1+a=b+3.",
  "b=2, a=4.",
  "Slopes equal without value match still fail differentiability.",
  "Match line tangent to left parabola at x=1."
 ],
 [
  "Differentiation",
  "Exception",
  "Vertical slope despite smooth parameter",
  "Find tangent direction to x=t², y=t at t=0.",
  "dx/dt=0, dy/dt=1; tangent vector vertical.",
  "Tangent x=0. No finite dy/dx.",
  "Parametric curve smooth because vector is nonzero, x is not a good local independent variable.",
  "Eliminate t: x=y² has vertical tangent at origin."
 ],
 [
  "Differentiation",
  "Method",
  "Derivative of a floor-modulated function",
  "Find d/dx of x⌊x⌋ at x=2.3 and decide differentiability at x=2.",
  "Near 2.3 floor=2, so derivative 2. At 2 left limit 2 and value 4.",
  "Derivative 2 at 2.3; not differentiable at 2.",
  "Never treat floor as a global constant across jumps.",
  "Write piecewise function n x on n<x<n+1."
 ],
 [
  "Applications of derivatives",
  "Method",
  "Optimize a positive product by ratios",
  "For x,y≥0 with x+y=12, maximize x²y.",
  "Substitute y=12−x, derivative x(24−3x) gives x=8 inside; endpoints zero.",
  "Maximum 256 at x=8,y=4.",
  "Check feasibility and boundary values.",
  "Power-ratio rule gives x:y=2:1."
 ],
 [
  "Applications of derivatives",
  "Method",
  "Minimize a squared distance",
  "Find point on y=x² nearest to (0,2).",
  "d²=x²+(x²−2)²=x⁴−3x²+4. Derivative 2x(2x²−3), compare x=0 and ±√(3/2).",
  "Points (±√(3/2),3/2); distance √7/2.",
  "Both symmetric minima, not only positive branch.",
  "Complete square in t=x²: d²=(t−3/2)²+7/4."
 ],
 [
  "Applications of derivatives",
  "Method",
  "Related rates before numbers",
  "A ladder 10 m long has its base 6 m from the wall and moving away at 2 m/s. Find vertical speed of the top.",
  "x²+y²=100; y=8; 2x x′+2y y′=0.",
  "y′=−1.5 m/s, downward speed 1.5 m/s.",
  "Substitute x=6 only after differentiating the variable equation.",
  "Similar tangent geometry: y′/x′=−x/y."
 ],
 [
  "Applications of derivatives",
  "Exception",
  "Stationary points can both be non-extrema",
  "For f(x)=x³, is x=0 a local extremum?",
  "f′=3x² positive on both sides of zero.",
  "Neither maximum nor minimum.",
  "f′=0 is necessary for a smooth interior extremum, not sufficient.",
  "Values left negative, right positive."
 ],
 [
  "Applications of derivatives",
  "Exception",
  "Open interval has no attained endpoint",
  "Find maximum and minimum of f(x)=x² on 0<x<2.",
  "Strictly increasing on interval; values approach 0 and 4 but neither belongs to range.",
  "No attained minimum or maximum; infimum 0, supremum 4.",
  "Closed interval reasoning invalid for open endpoints.",
  "Range=(0,4)."
 ],
 [
  "Applications of derivatives",
  "Method",
  "Compare candidate endpoints against turning point",
  "Find absolute extrema of x³−3x on [−2,3].",
  "f′=3(x²−1); candidates −2,−1,1,3; values −2,2,−2,18.",
  "Max 18 at 3; min −2 at −2 and 1.",
  "Ties are possible, and endpoint may beat local extrema.",
  "Plot monotonic intervals from derivative signs."
 ],
 [
  "Applications of derivatives",
  "Method",
  "Turn inequality into one minimum",
  "Prove ln(1+x)≤x for x>−1.",
  "g=x−ln(1+x), derivative x/(1+x) negative left of zero then positive.",
  "g≥g(0)=0; equality at x=0.",
  "x=−1 excluded; derivative sign denominator positive.",
  "Integral comparison of 1/(1+t) with 1 on each side of 0."
 ],
 [
  "Standard antiderivatives",
  "Method",
  "Identify negative inner derivative",
  "Integrate x/√(9−x²) with respect to x.",
  "Set u=9−x², du=−2x dx.",
  "−√(9−x²)+C.",
  "Positive radicand; minus sign from inner derivative.",
  "Differentiate radical directly."
 ],
 [
  "Standard antiderivatives",
  "Method",
  "Scale an arctangent correctly",
  "Integrate dx/[4+(3x−1)²].",
  "t=(3x−1)/2; dx=2dt/3, denominator 4(1+t²).",
  "(1/6)arctan((3x−1)/2)+C.",
  "Coefficient 1/(ab)=1/6, not 1/3.",
  "Derivative of atan followed by chain."
 ],
 [
  "Standard antiderivatives",
  "Method",
  "Reciprocal linear sin denominator",
  "Integrate dx/(1−cos x).",
  "1−cos x=2sin²(x/2); integrate (1/2)csc²(x/2).",
  "−cot(x/2)+C.",
  "Exclude x=2nπ; constants may differ between intervals.",
  "Rationalization via (1+cos x)/sin²x."
 ],
 [
  "Standard antiderivatives",
  "Method",
  "Recognize a derivative through radical",
  "Integrate dx/(x√(x²+4)), x>0.",
  "Use x=2tanθ, then integral (1/2)∫cscθ dθ.",
  "(1/2)ln[x/(2+√(x²+4))]+C.",
  "x>0 chosen; log abs needed for negative intervals.",
  "Differentiate the log radical form."
 ],
 [
  "Standard antiderivatives",
  "Method",
  "Integrate inverse cosine by parts",
  "Find ∫arccos(2x)dx for |x|<1/2.",
  "u=arccos(2x), dv=dx; derivative −2/√(1−4x²).",
  "x arccos(2x) − (1/2)√(1−4x²)+C.",
  "Opposite radical sign from arcsine formula.",
  "t=2x and use direct arccos primitive."
 ],
 [
  "Standard antiderivatives",
  "Exception",
  "Power rule exception at exponent negative one",
  "Evaluate ∫(2x+1)^(−1)dx.",
  "Power formula denominator n+1 would be zero; substitute t=2x+1.",
  "(1/2)ln|2x+1|+C.",
  "x=−1/2 excluded.",
  "Spot derivative of logarithm."
 ],
 [
  "Standard antiderivatives",
  "Method",
  "Log power becomes a plain polynomial",
  "Integrate (ln x)⁴/x dx for x>0.",
  "t=ln x gives dt=dx/x.",
  "(ln x)⁵/5+C.",
  "No extra x term after substitution.",
  "Check derivative using chain rule."
 ],
 [
  "Integration techniques",
  "Method",
  "Divide improper rationals first",
  "Integrate (x³+x)/(x²+1) with respect to x.",
  "Numerator x(x²+1); divide or factor directly.",
  "x²/2+C.",
  "Polynomial cancellation may simplify before partial fractions.",
  "Long division gives quotient x and zero remainder."
 ],
 [
  "Integration techniques",
  "Method",
  "Cover-up at distinct real poles",
  "Find ∫dx/[(x−1)(x+2)].",
  "At x=1 coefficient 1/3; at x=−2 coefficient −1/3.",
  "(1/3)ln|(x−1)/(x+2)|+C.",
  "Distinct simple poles; constants independent per continuous interval.",
  "Equate coefficients after partial decomposition."
 ],
 [
  "Integration techniques",
  "Method",
  "Save one odd sine factor",
  "Evaluate ∫sin³x cos²x dx.",
  "sin³x=(1−cos²x)sin x; t=cos x then −∫(t²−t⁴)dt.",
  "−cos³x/3+cos⁵x/5+C.",
  "Keep sin x dx, not cos x dx.",
  "Differentiate candidate."
 ],
 [
  "Integration techniques",
  "Method",
  "Even powers become double angles",
  "Evaluate ∫sin²x cos²x dx.",
  "sin²x cos²x=sin²(2x)/4=(1−cos4x)/8.",
  "x/8−sin4x/32+C.",
  "Derivative of 4x contributes divide-by-four.",
  "Use product-to-sum twice."
 ],
 [
  "Integration techniques",
  "Method",
  "Exponential rationalization avoids by-parts",
  "Integrate eˣ/(1+eˣ)² dx.",
  "t=1+eˣ, dt=eˣdx, integral t⁻² dt.",
  "−1/(1+eˣ)+C.",
  "Do not treat eˣ as constant numerator.",
  "Equivalent primitive eˣ/(1+eˣ)+C."
 ],
 [
  "Integration techniques",
  "Exception",
  "Quadratic discriminant dictates log or arctan",
  "Are the integrals 1/(x²+4) and 1/(x²−4) both arctangent forms?",
  "Sum of squares gives arctan; real poles give log ratio.",
  "First (1/2)atan(x/2); second (1/4)ln|(x−2)/(x+2)|, plus constants.",
  "Sign under denominator critical.",
  "Complete square / factorization."
 ],
 [
  "Integration techniques",
  "Method",
  "Recognize derivative of a linear fractional ratio",
  "Evaluate ∫(2x+1)²/(x+3)⁴ dx.",
  "u=(2x+1)/(x+3), du=5 dx/(x+3)². Integrand u² du/5.",
  "[(2x+1)/(x+3)]³/15+C.",
  "x=−3 excluded.",
  "Expand numerator as 2(x+3)−5 and integrate powers."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Weight a symmetric kernel",
  "Evaluate ∫ from 0 to 2 of x/[1+(x−1)²] dx.",
  "Denominator is symmetric about 1, so replace x by midpoint average 1.",
  "∫₀² dx/[1+(x−1)²]=π/2.",
  "Only odd component about midpoint cancels.",
  "Substitute u=x−1, x=u+1; u/(1+u²) odd."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Pair sine and cosine to avoid a primitive",
  "Evaluate ∫₀^(π/2) sin⁵x/(sin⁵x+cos⁵x) dx.",
  "Reflect x→π/2−x; paired numerators sum to denominator.",
  "2I=π/2, I=π/4.",
  "Denominator positive on whole interval.",
  "Average integrand with its reflection, pointwise 1/2."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Riemann sum with a shifted interval",
  "Find lim as n→∞ of Σ from k=1 to n of 1/(n+k).",
  "Rearrange (1/n)Σ[1/(1+k/n)].",
  "∫₀¹ dx/(1+x)=ln2.",
  "Outside coefficient 1/n needed to identify grid.",
  "Regard 1+k/n as sampling [1,2]."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Differentiate moving integral and outside multiplier",
  "Let F(x)=∫₀ˣ (t²+x)dt. Find F′(x).",
  "Pull out x term: ∫₀ˣ t²dt+x·x=x³/3+x².",
  "F′(x)=x²+2x.",
  "FTC f(x) alone gives x²+x and misses derivative of inside x.",
  "Differentiate integrand term separately and add boundary contribution."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Use quadratic gap width shortcut",
  "Find area enclosed by y=x² and y=4x−3.",
  "Intersections x=1,3; difference = (x−1)(3−x).",
  "Width 2 gives A=2³/6=4/3.",
  "Difference must be nonnegative between chosen roots.",
  "Direct integral of −x²+4x−3."
 ],
 [
  "Definite integrals and area",
  "Exception",
  "Signed symmetry is not geometric area",
  "Find the signed integral and area for y=x³ on [−1,1].",
  "Odd function signed areas cancel; absolute area twice positive half.",
  "Integral 0; area 2∫₀¹x³dx=1/2.",
  "Absolute value must be inside integral or split intervals.",
  "Sketch two regions on opposite sides of x-axis."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Reverse transformed endpoints",
  "Evaluate ∫₀¹ 2x/(2−x²) dx.",
  "u=2−x² gives du=−2x dx, u:2→1.",
  "−∫₂¹ du/u=ln2.",
  "Keep minus sign AND descending limits until reversing.",
  "Antiderivative −ln(2−x²)."
 ],
 [
  "Differential equations",
  "Exception",
  "Highest order is not highest power",
  "State order and degree of (y″)²+(y′)⁵=x.",
  "Highest derivative y″, power 2 in a polynomial differential equation.",
  "Order 2, degree 2.",
  "Power 5 belongs to lower order derivative, ignored for degree.",
  "Circle highest order derivative first."
 ],
 [
  "Differential equations",
  "Method",
  "Initial condition resolves separation constant",
  "Solve y′=2xy with y(0)=3.",
  "dy/y=2x dx, ln|y|=x²+C; initial positive.",
  "y=3e^(x²).",
  "y=0 also solves original equation but fails initial condition.",
  "Linear IF e^(−x²)."
 ],
 [
  "Differential equations",
  "Exception",
  "Homogeneous substitution drops a line",
  "Solve y′=2y/x−1 for x>0 and identify the constant ratio solution.",
  "y=vx; v+xv′=2v−1, so dv/(v−1)=dx/x, v=1+Cx.",
  "y=x+Cx², including y=x at C=0.",
  "Dividing by v−1 temporarily excludes v=1; verify separately.",
  "Linear IF x^(−2)."
 ],
 [
  "Differential equations",
  "Method",
  "Spot linearity after swapping variables",
  "Solve dx/dy+2x=y with x(0)=1.",
  "IF e^(2y); multiply and integrate ∫ye^(2y)dy.",
  "x=y/2−1/4+(5/4)e^(−2y).",
  "Derivatives are with respect to y, not x.",
  "Verify at y=0 and by substitution."
 ],
 [
  "Differential equations",
  "Method",
  "Use product differential directly",
  "Solve xy′+2y=x³ for x>0.",
  "Multiply by x: x²y′+2xy=x⁴=(x²y)′ on left.",
  "x²y=x⁵/5+C, y=x³/5+C/x².",
  "Do not confuse d(x²y)/dx with x²y′ only.",
  "Standard IF x²."
 ],
 [
  "Differential equations",
  "Method",
  "Form equation by eliminating two constants",
  "Eliminate A,B from y=Aeˣ+Be^(−x).",
  "Differentiate twice: y″=Aeˣ+Be^(−x)=y.",
  "y″−y=0.",
  "One derivative alone does not generally remove both constants.",
  "Recognize characteristic exponential factors."
 ],
 [
  "Differential equations",
  "Exception",
  "Singular equation blocks arbitrary initial value",
  "Can xy′+y=1 have a differentiable solution with y(0)=0?",
  "At x=0 original equation gives y(0)=1.",
  "No.",
  "Dividing by x hides equation at x=0; check original.",
  "For x≠0, y=1+C/x; continuity at 0 requires C=0."
 ],
 [
  "Trigonometric functions & identities",
  "Method",
  "Collapse a symmetric quartic into one cosine",
  "Find the minimum of sin⁴x+cos⁴x.",
  "Expression=1−(1/2)sin²2x.",
  "Minimum 1/2 at x=π/4+nπ/2.",
  "Must maximize sin²2x, not minimize.",
  "Use a²+b²≥(a+b)²/2 for a=sin²x,b=cos²x."
 ],
 [
  "Trigonometric functions & identities",
  "Method",
  "Count roots after a range filter",
  "Solve 2sin²x−3sin x+1=0 on [0,2π).",
  "t=sin x gives (2t−1)(t−1)=0.",
  "x=π/6, π/2, 5π/6 (three roots).",
  "t=1 gives only one root per period.",
  "Horizontal lines on sine graph."
 ],
 [
  "Trigonometric functions & identities",
  "Method",
  "Single shifted sine gives exact range",
  "Find maximum of 3sin x+4cos x−2 for real x.",
  "R=5, constant shift −2.",
  "Maximum 3, minimum −7.",
  "If interval restricted, check phase reaches extremum.",
  "Cauchy-Schwarz bound equality cos x=4/5, sin x=3/5."
 ],
 [
  "Trigonometric functions & identities",
  "Method",
  "Use reciprocal secant-tangent pair",
  "Given sec x+tan x=3, find sec x and tan x.",
  "Product of plus and minus =1, so sec x−tan x=1/3.",
  "sec x=5/3, tan x=4/3.",
  "cos x≠0; u never zero.",
  "Solve sec²x−tan²x=1 directly."
 ],
 [
  "Trigonometric functions & identities",
  "Exception",
  "Squaring trig equations creates false roots",
  "Solve sin x=cos x on [0,2π).",
  "tan x=1 since cos x=0 cannot satisfy; angles π/4,5π/4.",
  "Two roots.",
  "Squaring produces four roots including sin x=−cos x.",
  "sin(x−π/4)=0."
 ],
 [
  "Trigonometric functions & identities",
  "Method",
  "Pair evenly spaced angles",
  "Evaluate cos 10°+cos 130°+cos 250°.",
  "Three unit directions 120° apart cancel as vectors.",
  "0.",
  "Equal angular spacing around full circle essential.",
  "cos130°+cos250°=2cos190°cos60°=−cos10°."
 ],
 [
  "Trigonometric functions & identities",
  "Exception",
  "Amplitude formula is not automatic on a restricted x",
  "Find maximum of sin x+cos x for x in [π/2,π].",
  "Derivative cos x−sin x<0 inside; endpoints 1 and −1.",
  "Maximum 1 at π/2.",
  "Global amplitude √2 is not attained on this interval.",
  "Check x+π/4 ∈[3π/4,5π/4]."
 ],
 [
  "Inverse trigonometric functions",
  "Method",
  "Fold double angle into principal range",
  "Evaluate arcsin(2t/(1+t²)) at t=2.",
  "Let θ=arctan(2); 2θ>π/2, so fold π−2θ.",
  "π−2 arctan(2).",
  "Cannot return 2 arctan(2) directly.",
  "Equivalent 2 arctan(1/2)."
 ],
 [
  "Inverse trigonometric functions",
  "Method",
  "Correct arctangent sum quadrant",
  "Evaluate arctan 2+arctan 3.",
  "Tan of sum=(2+3)/(1−6)=−1. Both positive, sum in quadrant II.",
  "3π/4.",
  "Principal arctan(−1)=−π/4 is not the sum.",
  "Use cosine sign from 1−xy<0."
 ],
 [
  "Inverse trigonometric functions",
  "Exception",
  "Applying sine forgets inverse range",
  "Solve arcsin x=2π/3.",
  "Taking sine gives √3/2, but RHS outside principal range.",
  "No real solution.",
  "Always restrict target to [−π/2,π/2].",
  "arcsin(√3/2)=π/3 directly."
 ],
 [
  "Inverse trigonometric functions",
  "Method",
  "Simplify with absolute value in half angle",
  "Evaluate arccos((1−x²)/(1+x²)) at x=−1.",
  "Principal arccos output nonnegative; formula 2atan|x|.",
  "π/2.",
  "2atan x would give −π/2.",
  "Algebra argument=0."
 ],
 [
  "Inverse trigonometric functions",
  "Method",
  "Domain from an inverse and a rational factor",
  "Find real domain of arcsin((x−1)/(x+1)).",
  "Need |x−1|≤|x+1| and x≠−1. Squaring gives x≥0.",
  "[0,∞).",
  "Squaring absolute values safe, but denominator restriction retained.",
  "Solve −1≤(x−1)/(x+1)≤1 by intervals."
 ],
 [
  "Inverse trigonometric functions",
  "Method",
  "Use arccot principal range for a negative input",
  "Evaluate arccot(−√3).",
  "Cotangent negative means second quadrant for principal interval (0,π). Reference angle π/6.",
  "5π/6.",
  "−π/6 lies outside chosen principal range.",
  "π−arccot√3."
 ],
 [
  "Inverse trigonometric functions",
  "Exception",
  "Arctangent subtraction at zero denominator",
  "Evaluate arctan 2−arctan(−1/2).",
  "Two angles complementary by reciprocal identity; 1+ab=0. Difference positive.",
  "π/2.",
  "Formula atan((a−b)/(1+ab)) has zero denominator; do not evaluate blindly.",
  "arctan2+arctan(1/2)=π/2."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Split a staircase integral into unit strips",
  "Evaluate both integrals of floor(t) and fractional part {t} from 0 to 7/2.",
  "Use n=3 and r=1/2. Floor rectangles 0,1,2, and last width 1/2 with height 3. Fractional ramps three unit triangles and one half-width triangle.",
  "Floor integral = 9/2. Fractional-part integral = 13/8.",
  "Do not assign floor(7/2)=3 over the entire interval.",
  "The two results sum to ∫₀^(7/2)t dt = 49/8."
 ],
 [
  "Limits and continuity",
  "Method",
  "Keep inverse range endpoints open or closed",
  "Find the domain and range of the inverse of f(x)=e^x restricted to 0<x≤1.",
  "f strictly increasing and continuous, approaches 1 at 0 but never attains 1; e attained at x=1.",
  "Inverse ln y has domain (1,e], range (0,1].",
  "The original endpoint 0 is excluded, so its limiting output 1 is excluded.",
  "Set y=e^x, solve x=ln y, translate 0<ln y≤1."
 ],
 [
  "Definite integrals and area",
  "Method",
  "Count complete absolute-sine lobes first",
  "Evaluate the integral of |sin x| from 0 to 7π/3.",
  "Two complete π-periods and r=π/3 remain. Full parts 2+2; last area 1−cos(π/3)=1/2.",
  "9/2.",
  "Signed sine integral use karne se positive geometric areas cancel ho sakte hain.",
  "Split at x=π and x=2π and negate sin on the middle period."
 ],
 [
  "Integration techniques",
  "Method",
  "Map a finite endpoint to infinity with half-angle substitution",
  "Evaluate the integral of 1/(2+sin x) from 0 to π.",
  "t=tan(x/2) changes bounds 0 to +∞. Integral becomes ∫₀^∞ dt/(t²+t+1). Complete square (t+1/2)²+3/4.",
  "2/√3 × (π/2−π/6) = 2π/(3√3).",
  "Upper endpoint x=π maps to t→∞; use one-sided limit instead of direct tan(π/2).",
  "Use antiderivative on [0,π) then take the limit at π."
 ],
 [
  "Coordinates & straight lines",
  "Method",
  "Locate a line crossing by signed evaluations",
  "Where does the segment from A=(0,0) to B=(6,3) meet x+y=6?",
  "On AB, x=6t and y=3t. Signed line value is −6+9t.",
  "t=2/3, intersection is (4,2), AP:PB=2:1.",
  "If t is outside [0,1], the infinite line crosses but the segment does not.",
  "Evaluate line at both endpoints and interpolate."
 ],
 [
  "Coordinates & straight lines",
  "Method",
  "Nearest point on a bounded segment",
  "Find the point of segment joining (0,0) and (2,0) nearest to (4,3).",
  "Projection onto x-axis gives (4,0), outside segment.",
  "Nearest endpoint (2,0); distance √13.",
  "Distance to infinite line is 3, not segment distance.",
  "Minimise (x−4)²+9 on 0≤x≤2."
 ],
 [
  "Coordinates & straight lines",
  "Exception",
  "Equal signed values are not equal distances in different scales",
  "Are the distances of (2,1) from x=0 and 2y=0 equal?",
  "Evaluate then divide by each normal magnitude.",
  "Raw line evaluations both 2; normalized distances are 2 and 1, so no.",
  "Raw coefficients of equations may be scaled arbitrarily.",
  "Axis-distance test: distance to y-axis is |x|, to x-axis |y|."
 ],
 [
  "Coordinates & straight lines",
  "Method",
  "Constant area using parallel loci",
  "Find locus of C when A=(0,0), B=(4,0) and area ABC=6.",
  "Base 4, so unsigned height 3.",
  "y=3 or y=−3.",
  "Both sides of the base allowed unless orientation stated.",
  "Determinant gives |4y|/2=6."
 ],
 [
  "Coordinates & straight lines",
  "Method",
  "Find line from a bounded intercept area",
  "A line has positive x-intercept 3 and positive y-intercept, and forms area 9 with axes. Find it.",
  "Triangle area = ab/2.",
  "b=6; x/3+y/6=1, i.e. 2x+y=6.",
  "Without positive intercept restriction, b=−6 also possible.",
  "Use L form and solve intercepts."
 ],
 [
  "Coordinates & straight lines",
  "Exception",
  "A determinant zero may describe parallel lines",
  "Do x=1, x=2, x=3 have a common point?",
  "Coefficient determinant zero because rows have zero y component, but first two equations contradict.",
  "No common finite point.",
  "Concurrence determinant only necessary in arbitrary line families; check intersection existence.",
  "Solve any two independent lines first; here none exist."
 ],
 [
  "Circles",
  "Method",
  "Recover radius from a tangent and centre",
  "A circle centred at (1,2) touches 3x+4y−1=0. Find radius.",
  "Centre-to-line distance uses denominator 5.",
  "r=|3+8−1|/5=2.",
  "Do not use intercept distance or raw line value.",
  "Construct orthogonal projection of centre onto the line."
 ],
 [
  "Circles",
  "Method",
  "Common chord using a right triangle",
  "Circles radii 5 and 4 have centres 3 units apart. Find common chord length.",
  "Directed distance from first centre is x=(9+25−16)/6=3.",
  "Chord length 2√(25−9)=8.",
  "x is directed; check radicand if circles disjoint.",
  "Subtract circle equations in a coordinate system along line of centres."
 ],
 [
  "Circles",
  "Method",
  "Count equal-radius circles through two points",
  "How many circles of radius 5 pass through (−3,0) and (3,0)? Find centres.",
  "Centres lie on y-axis; distance to either point is 5.",
  "(0,4) and (0,−4): two circles.",
  "When given distance equals diameter there is just one; greater means none.",
  "Solve intersection of two radius-5 circles about given points."
 ],
 [
  "Circles",
  "Exception",
  "The nearest point of the disk is not necessarily on circumference",
  "A filled disk has centre origin and radius 5. Find shortest distance from (1,0) to disk and to boundary.",
  "Point lies inside disk. Boundary lies 4 units away along +x.",
  "Disk distance 0; boundary distance 4.",
  "Word “circle” may refer to boundary; read target precisely.",
  "Compare OP with r before choosing |OP−r|."
 ],
 [
  "Circles",
  "Method",
  "Find internal touching point using a signed ratio",
  "Circles centred at (0,0) and (2,0), radii 5 and 3 respectively, internally touch. Where?",
  "The second centre is inside first; both touch on positive x-axis.",
  "T=(5,0); distances to centres 5 and 3.",
  "Internal touch is not between the centres.",
  "Use T=O1+r1/(r1−r2)(O2−O1)."
 ],
 [
  "Circles",
  "Exception",
  "Extension · Tangent ray angle and acute line angle",
  "From a point at distance 2 from centre, tangents to circle with radius √3 are drawn. Find angle between contact rays and acute angle between lines.",
  "Half-angle sine √3/2 gives 60°.",
  "Ray angle 120°; acute line angle 60°.",
  "Do not automatically choose acute when rays are specified.",
  "Use isosceles contact geometry and right triangles."
 ],
 [
  "Parabola",
  "Method",
  "Recover vertex and axis from focus/directrix",
  "Focus is (3,2), directrix x=−1. Write equation.",
  "Vertex midpoint of (3,2) and (−1,2), so V=(1,2), a=2.",
  "(y−2)²=8(x−1).",
  "Focus distance a half of focus-directrix distance, not full.",
  "Equate squared distance to focus with squared distance to x=−1."
 ],
 [
  "Parabola",
  "Method",
  "Get a focus by completing the square",
  "Find focus of y=2x²−8x+9.",
  "Complete square: y=2(x−2)²+1, so 4a=1/2.",
  "Focus (2,9/8).",
  "Vertex y-coordinate includes constant leftover; coefficient A is not a.",
  "Convert to (x−2)²=(y−1)/2."
 ],
 [
  "Parabola",
  "Method",
  "Recover other focal chord radius without coordinates",
  "One end of a focal chord of y²=8x is distance 6 from focus. Find other distance.",
  "a=2 and 1/r1+1/r2=1/a.",
  "1/r2=1/2−1/6=1/3, so r2=3.",
  "Focus lies between finite endpoints so chord length sum here 9.",
  "Get t²=6/2−1=2, other t²=1/2."
 ],
 [
  "Parabola",
  "Exception",
  "A horizontal focal line need not be a finite chord",
  "Find the finite intersections of y²=4x with the axis through its focus.",
  "Axis is y=0, substitution gives x=0.",
  "Only vertex (0,0), not a two-point finite chord.",
  "The focal chord length formula diverges as θ approaches zero.",
  "Distinguish ordinary secants from axis-parallel intersections."
 ],
 [
  "Parabola",
  "Method",
  "Compute vertical-slice parabolic area",
  "Find bounded area between y²=4x and x=9.",
  "Integrate 4√x from x=0 to 9.",
  "Area = (8/3)·27 = 72.",
  "The integral of upper branch alone gives half.",
  "Use width 9−y²/4 from y=−6 to 6."
 ],
 [
  "Parabola",
  "Exception",
  "Extension · One normal intercept may be nonunique",
  "For y²=4x, what is the x-intercept of its normal at the vertex?",
  "Tangent at vertex vertical, hence normal is x-axis.",
  "Every point of x-axis lies on normal; no unique intercept.",
  "Formula N=(at²+2a,0) assumes t≠0.",
  "Use derivative implicit: 2yy′=4a."
 ],
 [
  "Ellipse",
  "Method",
  "Find an ellipse from an unequal denominator",
  "Identify major axis, eccentricity and foci of (x−2)²/9+(y+1)²/25=1.",
  "Centre (2,−1), a=5 along y, b=3, c=4.",
  "Major axis vertical, e=4/5; foci (2,3),(2,−5).",
  "Do not assume horizontal major axis.",
  "Compare denominators before choosing focus coordinate."
 ],
 [
  "Ellipse",
  "Method",
  "Recover point coordinates using focal radii",
  "For x²/25+y²/9=1, PF+ = 3. Find x-coordinate.",
  "a=5, e=4/5, so PF+=a−ex.",
  "3=5−4x/5 ⇒ x=5/2.",
  "Focal distance expression sign depends on whether plus or minus focus.",
  "Use other radius 7 and subtract squared distances."
 ],
 [
  "Ellipse",
  "Method",
  "Find central chord using a direction",
  "Find length of central chord of x²/16+y²/9=1 along y=x.",
  "Sub x=y gives x²(1/16+1/9)=1, x=±12/5.",
  "Length = 24√2/5.",
  "Chord length is twice radial distance, not x-coordinate difference.",
  "Use r(π/4) formula."
 ],
 [
  "Ellipse",
  "Exception",
  "Affine circle map does not preserve angles",
  "In ellipse x²/9+y²/4=1, are diameters along (3,2) and (−3,2) perpendicular?",
  "Dot product = −9+4=−5.",
  "No; their scaled vectors (1,1) and (−1,1) are perpendicular in unit circle.",
  "Affine stretching preserves lines and ratios, not angle.",
  "Compute actual angle by dot product."
 ],
 [
  "Ellipse",
  "Method",
  "Area ratio from eccentric angles",
  "Find area of elliptical sector with t from 0 to π/3 for a=6,b=4.",
  "Map circle sector area δ/2 and multiply by ab.",
  "A=24π/6=4π.",
  "Do not use actual polar angle if asked by eccentric t.",
  "Integrate x dy−y dx over parametrised arc, divide by 2."
 ],
 [
  "Ellipse",
  "Exception",
  "A circle admits no finite ellipse directrix formula",
  "For an ellipse with equal semiaxes 4, compute eccentricity and directrices.",
  "c=0, e=0. a/e division undefined.",
  "It is a radius-4 circle; no finite directrices in nondegenerate focus-directrix convention.",
  "Do not report x=±0.",
  "Use distance-sum description: coincident foci at centre."
 ],
 [
  "Hyperbola",
  "Method",
  "Recover hyperbola from asymptotes and vertex",
  "Asymptotes are y=±2x and right vertex (3,0). Find equation and eccentricity.",
  "a=3 and b/a=2, so b=6.",
  "x²/9−y²/36=1; e=√5.",
  "Larger b does not switch to vertical transverse axis.",
  "Use product of asymptote linear forms and vertex."
 ],
 [
  "Hyperbola",
  "Method",
  "Identify branch using focal distance sign",
  "Hyperbola with foci (±5,0), a=3. On which branch does PF−−PF+=6 hold?",
  "Right branch is closer to positive focus, making distance to negative focus larger.",
  "Right branch x≥3.",
  "Absolute difference gives both branches; signed difference picks one.",
  "Use PF−=ex+a and PF+=ex−a on right."
 ],
 [
  "Hyperbola",
  "Method",
  "Get latus rectum from focal data",
  "For x²/9−y²/16=1, find endpoints of the right latus rectum.",
  "c=5. Insert x=5 in the equation.",
  "(5,16/3) and (5,−16/3).",
  "Length is 32/3, not individual y value.",
  "Use y=±b²/a."
 ],
 [
  "Hyperbola",
  "Exception",
  "Do not call an asymptote a tangent at a finite point",
  "For x²/4−y²/9=1, is y=3x/2 a tangent?",
  "Substitute: x²/4−(9x²/4)/9=0.",
  "No finite intersection, so not a finite tangent.",
  "Equal-slope threshold is asymptote, not legitimate contact.",
  "Gap tends to zero only at infinity."
 ],
 [
  "Hyperbola",
  "Method",
  "Test if a central line cuts both branches",
  "For x²/9−y²/4=1, does y=x/2 cut hyperbola?",
  "After substitute: x²(1/9−1/16)=1, positive coefficient.",
  "Yes; x=±12/√7, y=±6/√7.",
  "At asymptote slope ±2/3 no crossing; steeper slopes produce no real points.",
  "Compare |m| against b/a."
 ],
 [
  "Hyperbola",
  "Exception",
  "A hyperbola can have no tangent through centre",
  "Can a tangent at a finite point of x²/4−y²/9=1 pass through (0,0)?",
  "At any point (x1,y1), tangent is xx1/4−yy1/9=1.",
  "Substituting origin gives 0=1, impossible.",
  "Asymptotes pass through centre but no finite contact.",
  "Central line through two points or none, never ordinary tangent."
 ],
 [
  "Three-dimensional geometry",
  "Method",
  "Use a single coordinate equation to meet a coordinate plane",
  "Where does r=(1,2,3)+t(2,−1,−3) meet xy-plane?",
  "Set z=3−3t=0 ⇒ t=1.",
  "(3,1,0).",
  "Point lies on coordinate plane when corresponding coordinate vanishes.",
  "Substitution into symmetric ratios if all DR nonzero."
 ],
 [
  "Three-dimensional geometry",
  "Method",
  "Test a zero-direction-ratio line without division",
  "Does (3,5,1) lie on (1,1,1)+t(1,2,0)?",
  "Coordinates x,y require t=2; z remains 1 as required.",
  "Yes.",
  "Cannot divide by zero DR for z.",
  "Cross (P−A)=(2,4,0) with (1,2,0) gives zero."
 ],
 [
  "Three-dimensional geometry",
  "Method",
  "Choose correct shortest-distance branch",
  "Find distance between lines r=t(1,0,0) and r=(0,3,4)+s(2,0,0).",
  "Directions are parallel. Offset perpendicular to both has components (0,3,4).",
  "Distance 5.",
  "Skew-line formula has zero denominator and must not be used.",
  "Project offset onto normal complement."
 ],
 [
  "Three-dimensional geometry",
  "Method",
  "Solve shortest segment endpoints by dot equations",
  "Find shortest segment between x-axis and r=(1,2,3)+s(0,1,0).",
  "Endpoint F=(t,0,0), G=(1,2+s,3); perpendicular to x,y ⇒ t=1,s=−2.",
  "F=(1,0,0), G=(1,0,3); shortest distance 3.",
  "Directions are perpendicular but lines do not intersect, so lines are skew.",
  "Projection onto common normal z-axis yields distance 3."
 ],
 [
  "Three-dimensional geometry",
  "Exception",
  "Zero triple product alone does not imply distinct intersection",
  "Do lines r=t(1,0,0) and r=(0,1,0)+s(1,0,0) intersect?",
  "Triple product zero automatically because directions parallel.",
  "No; parallel lines separated by 1.",
  "Apply cross direction test before triple-product test.",
  "Equate y-coordinate gives 0=1."
 ],
 [
  "Three-dimensional geometry",
  "Method",
  "Mirror a point using its foot",
  "Reflect (2,3,4) in z-axis.",
  "Foot on axis (0,0,4).",
  "Image 2F−P=(−2,−3,4).",
  "Reflection in xy-plane would instead flip z only.",
  "A 180° rotation about z-axis flips x,y."
 ],
 [
  "Vector algebra",
  "Method",
  "Find perpendicular component without angles",
  "Find component of (2,3,4) perpendicular to (1,1,0).",
  "Parallel part =(5/2)(1,1,0). Subtract.",
  "Perpendicular part (−1/2,1/2,4).",
  "Scalar projection 5/√2 is not vector projection.",
  "Verify dot with (1,1,0)=0."
 ],
 [
  "Vector algebra",
  "Method",
  "Check feasibility before finding an angle",
  "Can |a|=3, |b|=4 and a·b=13 hold?",
  "Maximum possible dot is product magnitudes 12.",
  "No real vectors satisfy all conditions.",
  "Arccos of 13/12 invalid.",
  "Use Cauchy–Schwarz."
 ],
 [
  "Vector algebra",
  "Method",
  "Find area directly from parallelogram diagonals",
  "Diagonals are (2,0,0) and (0,6,0). Find area.",
  "Cross magnitude 12; factor 1/2 for diagonals.",
  "Area 6.",
  "Using diagonal cross as sides doubles area.",
  "Each of four triangles of halves has area 3/2."
 ],
 [
  "Vector algebra",
  "Method",
  "Find height from triple product",
  "A parallelepiped has edge vectors (2,0,0),(0,3,0),(1,1,4). Find height above first-two-edge base.",
  "Base cross magnitude 6; volume 24.",
  "Height 4.",
  "Length of third edge √18 is not perpendicular height.",
  "Projection onto unit normal (0,0,1)."
 ],
 [
  "Vector algebra",
  "Exception",
  "Zero dot does not always define a right angle",
  "Find angle between (0,0,0) and (1,2,3).",
  "Zero vector dot is 0, but denominator contains |0|.",
  "Angle undefined.",
  "Orthogonality in algebraic sense does not guarantee geometrically defined angle.",
  "A direction for zero vector does not exist."
 ],
 [
  "Vector algebra",
  "Method",
  "Solve a nonorthogonal basis using dots",
  "Given r=α(1,0,0)+β(1,1,0), r·(1,0,0)=5 and r·(1,1,0)=8. Find α,β.",
  "Equations α+β=5 and α+2β=8.",
  "β=3, α=2; r=(5,3,0).",
  "Projections onto oblique basis are not independent coefficients.",
  "Recover components from dot data."
 ],
 [
  "Statistics",
  "Method",
  "Correct wrong observation through the two-sum ledger",
  "Mean and variance of five observations are 6 and 8. Replace erroneous 3 by 8. Find new mean and variance.",
  "S=30,Q=5(8+36)=220. New S=35,Q=220−9+64=275.",
  "Mean 7; variance 275/5−49=6.",
  "Changing mean also changes squared deviations.",
  "Use replacement formula with raw second moments."
 ],
 [
  "Statistics",
  "Method",
  "Use the AP shortcut for variance",
  "Find variance of 2,5,8,11,14.",
  "n=5,d=3; AP variance d²(n²−1)/12.",
  "Variance 9×24/12=18.",
  "Square d; standard deviation √18.",
  "Centre at 8 and average squared deviations 36,9,0,9,36."
 ],
 [
  "Statistics",
  "Method",
  "Pool groups without individual data",
  "Two groups each contain 10 values, with means 2 and 6 and variances 1 and 3. Find overall variance.",
  "Within variance average 2, between means variance=(2−6)²/4=4.",
  "Overall variance 6.",
  "Average group SD not valid; average group variances alone omits spread.",
  "Compute combined mean 4 and pooled deviations."
 ],
 [
  "Statistics",
  "Exception",
  "Absolute-deviation minimizer is not always unique",
  "For data 1,3,7,11, which A minimizes sum |xi−A|?",
  "As A moves between middle values, 2 distances increase and 2 decrease equally.",
  "Every A∈[3,7].",
  "Conventional median 5 is one minimizer, not unique.",
  "Split absolute-value piecewise."
 ],
 [
  "Statistics",
  "Method",
  "Check a variance bound before computation",
  "All observations lie between 2 and 8, with mean 3. Can variance be 7?",
  "Upper bound (mean−2)(8−mean)=1×5.",
  "No; variance ≤5.",
  "Range²/4=9 is valid but weaker and cannot reject 7.",
  "Derive bound from x²≤10x−16."
 ],
 [
  "Statistics",
  "Exception",
  "Tallest frequency-density bar may not have largest frequency",
  "Classes [0,10) and [10,30) have frequencies 12 and 20. Which bar is taller in a proper histogram?",
  "Density 12/10=1.2 and 20/20=1.",
  "First class is taller despite smaller frequency.",
  "Equal-width rule does not extend to unequal widths.",
  "Compare areas separately from heights."
 ],
 [
  "Probability & random variables",
  "Method",
  "Fill a two-by-two table instead of juggling complements",
  "P(A)=0.6, P(B)=0.5, P(A∩B)=0.3. Find exactly one, neither and P(A|B).",
  "Only A=0.3, only B=0.2, neither=0.2.",
  "Exactly one=0.5; neither=0.2; P(A|B)=0.3/0.5=0.6.",
  "Neither is complement of union, not intersection.",
  "Draw Venn four regions."
 ],
 [
  "Probability & random variables",
  "Exception",
  "Incompatible event probabilities can violate a bound",
  "Can P(A)=0.8, P(B)=0.7 and P(A∩B)=0.4 hold?",
  "Union would be 0.8+0.7−0.4=1.1.",
  "No, intersection must be at least 0.5.",
  "All three individual values between 0 and 1 is insufficient.",
  "Use Fréchet bounds."
 ],
 [
  "Probability & random variables",
  "Method",
  "Compute posterior probability by weights",
  "Bag 1 selected with probability 1/3 gives red with probability 3/4. Bag 2 gives red with probability 1/4. Find P(Bag 1|red).",
  "Red branch weights 1/4 and 1/6.",
  "(1/4)/(1/4+1/6)=3/5.",
  "Prior bag probabilities are unequal; do not average likelihoods directly.",
  "Posterior odds (1:2)×(3:1)=3:2."
 ],
 [
  "Probability & random variables",
  "Method",
  "Use indicators for dependent sampling",
  "Three cards drawn without replacement from deck of 52. Find expected aces.",
  "Each draw marginal ace probability 4/52; add three indicators.",
  "Expected aces=3/13.",
  "Independence is not required for linearity.",
  "Probability distribution approach sums kP(k)."
 ],
 [
  "Probability & random variables",
  "Method",
  "Exactly two without enumerating every outcome",
  "For three events, each pair intersects with probability 0.2 and triple probability 0.1. Find probability exactly two.",
  "Each pair intersection includes triple; sum pair intersections counts triple three times.",
  "0.6−3×0.1=0.3.",
  "No independence assumed. At least two would be 0.4.",
  "Partition into exactly-two regions."
 ],
 [
  "Probability & random variables",
  "Exception",
  "Conditioning on an impossible event is undefined",
  "If P(B)=0, what is P(A|B) under elementary conditional probability definition?",
  "Definition ∩ over P(B) has zero denominator.",
  "Undefined under this definition.",
  "Do not assign 0 or P(A) automatically.",
  "Check denominator before probability formula."
 ],
 [
  "Permutations and combinations",
  "Method",
  "Count earlier words in blocks",
  "Find the lexicographic rank of BANANA among distinct permutations of its letters (rank starts at 1).",
  "B se pehle A-prefix ka block 5!/(2!2!)=30. BA ke baad third letter A choose karne ka block 3!/(1!2!)=3. BANA ke baad A choose karne ka block 1.",
  "Rank = 30+3+1+1 = 35.",
  "Repeated A aur N ke permutations ko overcount mat karo. Prefix fix hone par multiplicities update karo.",
  ""
 ],
 [
  "Permutations and combinations",
  "Method",
  "Fix units digit before counting divisible numbers",
  "How many three-digit numbers divisible by 6 can be formed from 0,1,2,3,4,5 without repetition?",
  "Last digit 0, 2 or 4. Units 0: first two residues must be 1+2, giving 8 orders. Units 2: remaining sum ≡1; residue 0+1 gives 8 orders, minus 2 leading-zero cases = 6. Units 4: same reasoning for residue 0+2 gives 6.",
  "8+6+6=20.",
  "Digit sum selects possible triples, but leading zero and repeated digits must still be removed.",
  "Three-digit multiples of 6 using allowed digits list by first digit. Counts for 1,2,3,4,5 respectively 4,4,4,4,4; total 20."
 ],
 [
  "Binomial theorem",
  "Method",
  "Detect a tied maximum without expanding",
  "Find the largest numerical terms of (1+2)^5.",
  "q=6×2/(1+2)=4 exactly integer; r=3 and r=4 tie.",
  "T4=T5=80.",
  "r is zero-based; term number r+1. If terms can be negative, largest magnitude and largest signed value differ.",
  "Use successive magnitude ratio 2(5−r)/(r+1). It equals 1 at r=3, increases up to this pair and decreases afterward."
 ],
 [
  "Sequences and series",
  "Method",
  "Reveal a hidden radical telescope",
  "Evaluate the sum of 1/(√(k+1)+√k) for k=1 to 24.",
  "Every term becomes √(k+1)−√k. Write first two and final two terms to see cancellation.",
  "√25−√1=4.",
  "Only matching intermediate terms cancel; n+1 is the final radical.",
  ""
 ],
 [
  "Real functions and graphs",
  "Exception",
  "A zero discriminant can falsely include a range endpoint",
  "Find the range of f(x)=(x²+1)/(x²+2).",
  "Cross multiply: (y−1)x²+(2y−1)=0. For y≠1 the discriminant condition gives 1/2≤y<1 after checking y=1 separately. At y=1 equation becomes 1=0.",
  "[1/2,1).",
  "A nonnegative discriminant at A=0 does not guarantee a root.",
  "Rewrite f(x)=1−1/(x²+2). Since 0<1/(x²+2)≤1/2, range follows directly."
 ],
 [
  "Circles",
  "Method",
  "Extension · Equal power without finding circle intersections",
  "Find the common equal-power point of circles centred at (0,0), (4,0), (0,6), each radius 2.",
  "Equal radii mean equal-power lines are perpendicular bisectors. First pair gives x=2; first and third give y=3.",
  "P=(2,3), common power 2²+3²−4=9.",
  "The equal-power point is outside all three circles here; equal power is not necessarily zero.",
  "Expand the three circle expressions, subtract first from second and third to cancel x²+y²."
 ],
 [
  "Statistics",
  "Exception",
  "Same grouped frequencies can hide different raw medians",
  "Two samples each have four observations in [0,10) and four in [10,20). Must their exact medians both be 10?",
  "Sample A: 1,2,3,4,11,12,13,14. Sample B: 6,7,8,9,16,17,18,19. Grouped counts identical but middle observations differ.",
  "Raw medians are 7.5 and 12.5; grouped interpolation estimates 10.",
  "Grouped formula estimates central position under interpolation; cannot reconstruct exact individual observations.",
  ""
 ]
];
const mathematicsDiagrams = {
 "Sets and relations": [
  [
   "Partition by two membership tests",
   "Four disjoint regions",
   "math_math-alg-set-zones",
   "Exactly one of the four regions contains each element.",
   "Which region describes neither A nor B?",
   "<rect x=\"12\" y=\"15\" width=\"316\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><circle cx=\"134\" cy=\"78\" r=\"59\" class=\"fill-soft\"/><circle cx=\"207\" cy=\"78\" r=\"59\" class=\"fill-soft\"/><text x=\"134\" y=\"36\" text-anchor=\"middle\">A</text><text x=\"207\" y=\"36\" text-anchor=\"middle\">B</text><text x=\"105\" y=\"82\" text-anchor=\"middle\">A only</text><text x=\"170\" y=\"82\" text-anchor=\"middle\">both</text><text x=\"237\" y=\"82\" text-anchor=\"middle\">B only</text><text x=\"290\" y=\"138\" text-anchor=\"middle\">neither</text>"
  ],
  [
   "Difference as a complement inside the universe",
   "Only A is selected",
   "math_math-alg-set-diff",
   "The overlap is excluded from A\\B.",
   "Which portion remains after removing B from A?",
   "<rect x=\"12\" y=\"15\" width=\"316\" height=\"125\" rx=\"5\" class=\"fill-soft\"/><circle cx=\"134\" cy=\"78\" r=\"59\" class=\"fill-soft\"/><circle cx=\"207\" cy=\"78\" r=\"59\" class=\"fill-soft\"/><path d=\"M 170.5 31.7 A 59 59 0 1 0 170.5 124.3 A 59 59 0 0 1 170.5 31.7\" class=\"accent\" fill=\"none\"/><text x=\"105\" y=\"79\" text-anchor=\"middle\">A only</text><text x=\"219\" y=\"79\" text-anchor=\"middle\">B</text><text x=\"170\" y=\"157\" text-anchor=\"middle\">A − B: boundary highlighted</text>"
  ],
  [
   "Bounding overlap from cardinalities",
   "Minimum and maximum overlap for 4 and 3 of 6",
   "math_math-alg-set-bounds",
   "For six people, overlap ranges from one to three.",
   "Why is at least one common person required?",
   "<text x=\"82\" y=\"20\" text-anchor=\"middle\">Minimum: 1</text><text x=\"253\" y=\"20\" text-anchor=\"middle\">Maximum: 3</text><rect x=\"12\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"22\" y=\"64\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"44\" y=\"64\" text-anchor=\"middle\">2</text><rect x=\"56\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"66\" y=\"64\" text-anchor=\"middle\">3</text><rect x=\"78\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-warn\"/><text x=\"88\" y=\"64\" text-anchor=\"middle\">4</text><rect x=\"100\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"110\" y=\"64\" text-anchor=\"middle\">5</text><rect x=\"122\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"132\" y=\"64\" text-anchor=\"middle\">6</text><rect x=\"182\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-warn\"/><text x=\"192\" y=\"64\" text-anchor=\"middle\">1</text><rect x=\"204\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-warn\"/><text x=\"214\" y=\"64\" text-anchor=\"middle\">2</text><rect x=\"226\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-warn\"/><text x=\"236\" y=\"64\" text-anchor=\"middle\">3</text><rect x=\"248\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"258\" y=\"64\" text-anchor=\"middle\">4</text><rect x=\"270\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"280\" y=\"64\" text-anchor=\"middle\">5</text><rect x=\"292\" y=\"47\" width=\"20\" height=\"27\" rx=\"2\" class=\"fill-soft\"/><text x=\"302\" y=\"64\" text-anchor=\"middle\">6</text><text x=\"78\" y=\"97\" text-anchor=\"middle\">A: 1,2,3,4</text><text x=\"78\" y=\"118\" text-anchor=\"middle\">B: 4,5,6</text><text x=\"248\" y=\"97\" text-anchor=\"middle\">A: 1,2,3,4</text><text x=\"248\" y=\"118\" text-anchor=\"middle\">B: 1,2,3</text>"
  ],
  [
   "Restricted subset count",
   "Required elements with free switches",
   "math_math-alg-set-free",
   "Three free choices yield eight subsets.",
   "How many subsets contain a,b when A has five elements?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">Required</text><text x=\"170\" y=\"91\" text-anchor=\"middle\">Optional</text><rect x=\"95\" y=\"30\" width=\"65\" height=\"35\" rx=\"5\" class=\"fill-warn\"/><rect x=\"180\" y=\"30\" width=\"65\" height=\"35\" rx=\"5\" class=\"fill-warn\"/><text x=\"127\" y=\"52\" text-anchor=\"middle\">a ✓</text><text x=\"212\" y=\"52\" text-anchor=\"middle\">b ✓</text><rect x=\"45\" y=\"101\" width=\"72\" height=\"34\" rx=\"5\" class=\"fill-soft\"/><text x=\"81\" y=\"122\" text-anchor=\"middle\">c ?</text><rect x=\"134\" y=\"101\" width=\"72\" height=\"34\" rx=\"5\" class=\"fill-soft\"/><text x=\"170\" y=\"122\" text-anchor=\"middle\">d ?</text><rect x=\"223\" y=\"101\" width=\"72\" height=\"34\" rx=\"5\" class=\"fill-soft\"/><text x=\"259\" y=\"122\" text-anchor=\"middle\">e ?</text><text x=\"170\" y=\"154\" text-anchor=\"middle\">2 × 2 × 2 = 8</text>"
  ],
  [
   "Antisymmetry versus asymmetry",
   "Allowed patterns on a distinct pair",
   "math_math-alg-set-antisym",
   "Antisymmetry permits no two-way arrow between distinct elements.",
   "Which pair-pattern is forbidden for antisymmetry?",
   "<rect x=\"16\" y=\"15.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"30.5\" text-anchor=\"middle\">aRb</text><rect x=\"119.33333333333333\" y=\"15.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"30.5\" text-anchor=\"middle\">bRa</text><rect x=\"222.66666666666666\" y=\"15.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"30.5\" text-anchor=\"middle\">Allowed?</text><rect x=\"16\" y=\"40.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"55.5\" text-anchor=\"middle\">No</text><rect x=\"119.33333333333333\" y=\"40.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"55.5\" text-anchor=\"middle\">No</text><rect x=\"222.66666666666666\" y=\"40.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"55.5\" text-anchor=\"middle\">Yes</text><rect x=\"16\" y=\"65.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"80.5\" text-anchor=\"middle\">Yes</text><rect x=\"119.33333333333333\" y=\"65.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"80.5\" text-anchor=\"middle\">No</text><rect x=\"222.66666666666666\" y=\"65.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"80.5\" text-anchor=\"middle\">Yes</text><rect x=\"16\" y=\"90.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"105.5\" text-anchor=\"middle\">No</text><rect x=\"119.33333333333333\" y=\"90.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"105.5\" text-anchor=\"middle\">Yes</text><rect x=\"222.66666666666666\" y=\"90.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"105.5\" text-anchor=\"middle\">Yes</text><rect x=\"16\" y=\"115.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"130.5\" text-anchor=\"middle\">Yes</text><rect x=\"119.33333333333333\" y=\"115.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"130.5\" text-anchor=\"middle\">Yes</text><rect x=\"222.66666666666666\" y=\"115.0\" width=\"101.33333333333333\" height=\"23.0\" rx=\"2\" class=\"fill-warn\"/><text x=\"273.3333333333333\" y=\"130.5\" text-anchor=\"middle\">No</text>"
  ],
  [
   "Disjoint cover means partition",
   "Three residue classes modulo 3",
   "math_math-alg-set-partition",
   "Three non-overlapping groups cover {0,1,…,8}.",
   "Which group contains 7?",
   "<rect x=\"18\" y=\"28\" width=\"93\" height=\"113\" rx=\"5\" class=\"fill-soft\"/><text x=\"64\" y=\"46\" text-anchor=\"middle\">remainder 0</text><text x=\"64\" y=\"73\" text-anchor=\"middle\">0</text><text x=\"64\" y=\"99\" text-anchor=\"middle\">3</text><text x=\"64\" y=\"125\" text-anchor=\"middle\">6</text><rect x=\"124\" y=\"28\" width=\"93\" height=\"113\" rx=\"5\" class=\"fill-soft\"/><text x=\"170\" y=\"46\" text-anchor=\"middle\">remainder 1</text><text x=\"170\" y=\"73\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"99\" text-anchor=\"middle\">4</text><text x=\"170\" y=\"125\" text-anchor=\"middle\">7</text><rect x=\"230\" y=\"28\" width=\"93\" height=\"113\" rx=\"5\" class=\"fill-soft\"/><text x=\"276\" y=\"46\" text-anchor=\"middle\">remainder 2</text><text x=\"276\" y=\"73\" text-anchor=\"middle\">2</text><text x=\"276\" y=\"99\" text-anchor=\"middle\">5</text><text x=\"276\" y=\"125\" text-anchor=\"middle\">8</text>"
  ]
 ],
 "Functions and composition": [
  [
   "Range versus codomain",
   "A target that is not reached",
   "math_math-alg-fun-range",
   "Three domain values reach only a,b; c is unused.",
   "Is this map onto?",
   "<rect x=\"20\" y=\"17\" width=\"87\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><rect x=\"233\" y=\"17\" width=\"87\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><text x=\"64\" y=\"33\" text-anchor=\"middle\">Domain</text><text x=\"276\" y=\"33\" text-anchor=\"middle\">Codomain</text><line x1=\"108\" y1=\"48.0\" x2=\"231\" y2=\"48.0\" class=\"accent\"/><path d=\"M 224.86 51.36 L 231 48.0 L 224.86 44.64\" class=\"accent\" fill=\"none\"/><line x1=\"108\" y1=\"89.5\" x2=\"231\" y2=\"89.5\" class=\"accent\"/><path d=\"M 224.86 92.86 L 231 89.5 L 224.86 86.14\" class=\"accent\" fill=\"none\"/><line x1=\"108\" y1=\"131.0\" x2=\"231\" y2=\"89.5\" class=\"accent\"/><path d=\"M 226.25 94.64 L 231 89.5 L 224.11 88.28\" class=\"accent\" fill=\"none\"/><text x=\"64\" y=\"52.0\" text-anchor=\"middle\">1</text><text x=\"64\" y=\"93.5\" text-anchor=\"middle\">2</text><text x=\"64\" y=\"135.0\" text-anchor=\"middle\">3</text><text x=\"276\" y=\"52.0\" text-anchor=\"middle\">a</text><text x=\"276\" y=\"93.5\" text-anchor=\"middle\">b</text><text x=\"276\" y=\"135.0\" text-anchor=\"middle\">c</text>"
  ],
  [
   "Count injective maps between finite sets",
   "Distinct target selection",
   "math_math-alg-fun-inj",
   "No selected target is repeated.",
   "Is the mapping injective even though c is unused?",
   "<rect x=\"20\" y=\"17\" width=\"87\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><rect x=\"233\" y=\"17\" width=\"87\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><text x=\"64\" y=\"33\" text-anchor=\"middle\">Domain</text><text x=\"276\" y=\"33\" text-anchor=\"middle\">Codomain</text><line x1=\"108\" y1=\"48.0\" x2=\"231\" y2=\"48.0\" class=\"accent\"/><path d=\"M 224.86 51.36 L 231 48.0 L 224.86 44.64\" class=\"accent\" fill=\"none\"/><line x1=\"108\" y1=\"131.0\" x2=\"231\" y2=\"89.5\" class=\"accent\"/><path d=\"M 226.25 94.64 L 231 89.5 L 224.11 88.28\" class=\"accent\" fill=\"none\"/><text x=\"64\" y=\"52.0\" text-anchor=\"middle\">1</text><text x=\"64\" y=\"135.0\" text-anchor=\"middle\">2</text><text x=\"276\" y=\"52.0\" text-anchor=\"middle\">a</text><text x=\"276\" y=\"93.5\" text-anchor=\"middle\">b</text><text x=\"276\" y=\"135.0\" text-anchor=\"middle\">c</text>"
  ],
  [
   "Count surjections by missing targets",
   "Every target receives an arrow",
   "math_math-alg-fun-surj",
   "All target elements are reached; collisions allowed.",
   "Can an onto map fail injectivity?",
   "<rect x=\"20\" y=\"17\" width=\"87\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><rect x=\"233\" y=\"17\" width=\"87\" height=\"132\" rx=\"5\" class=\"fill-soft\"/><text x=\"64\" y=\"33\" text-anchor=\"middle\">Domain</text><text x=\"276\" y=\"33\" text-anchor=\"middle\">Codomain</text><line x1=\"108\" y1=\"48.0\" x2=\"231\" y2=\"48.0\" class=\"accent\"/><path d=\"M 224.86 51.36 L 231 48.0 L 224.86 44.64\" class=\"accent\" fill=\"none\"/><line x1=\"108\" y1=\"89.5\" x2=\"231\" y2=\"48.0\" class=\"accent\"/><path d=\"M 226.25 53.14 L 231 48.0 L 224.11 46.78\" class=\"accent\" fill=\"none\"/><line x1=\"108\" y1=\"131.0\" x2=\"231\" y2=\"131.0\" class=\"accent\"/><path d=\"M 224.86 134.36 L 231 131.0 L 224.86 127.64\" class=\"accent\" fill=\"none\"/><text x=\"64\" y=\"52.0\" text-anchor=\"middle\">1</text><text x=\"64\" y=\"93.5\" text-anchor=\"middle\">2</text><text x=\"64\" y=\"135.0\" text-anchor=\"middle\">3</text><text x=\"276\" y=\"52.0\" text-anchor=\"middle\">a</text><text x=\"276\" y=\"135.0\" text-anchor=\"middle\">b</text>"
  ],
  [
   "Composition domain as preimage",
   "Input admissibility funnel",
   "math_math-alg-fun-comp",
   "Both input and intermediate value must pass domain tests.",
   "Which point is excluded from the composition if f(x)=√x and g(t)=1/(t−1)?",
   "<rect x=\"16\" y=\"34\" width=\"86\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><rect x=\"127\" y=\"34\" width=\"86\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><rect x=\"238\" y=\"34\" width=\"86\" height=\"42\" rx=\"5\" class=\"fill-soft\"/><text x=\"59\" y=\"52\" text-anchor=\"middle\">x ≥ 0</text><text x=\"59\" y=\"67\" text-anchor=\"middle\">input</text><text x=\"170\" y=\"52\" text-anchor=\"middle\">t = √x</text><text x=\"170\" y=\"67\" text-anchor=\"middle\">intermediate</text><text x=\"281\" y=\"52\" text-anchor=\"middle\">t ≠ 1</text><text x=\"281\" y=\"67\" text-anchor=\"middle\">outer test</text><line x1=\"103\" y1=\"55\" x2=\"125\" y2=\"55\"/><path d=\"M 118.86 58.36 L 125 55 L 118.86 51.64\" fill=\"none\"/><line x1=\"214\" y1=\"55\" x2=\"236\" y2=\"55\"/><path d=\"M 229.86 58.36 L 236 55 L 229.86 51.64\" fill=\"none\"/><rect x=\"67\" y=\"104\" width=\"206\" height=\"35\" rx=\"5\" class=\"fill-warn\"/><text x=\"170\" y=\"126\" text-anchor=\"middle\">x ≥ 0 and x ≠ 1</text><line x1=\"281\" y1=\"77\" x2=\"271\" y2=\"102\" class=\"accent\"/><path d=\"M 270.17 95.05 L 271 102 L 276.40 97.54\" class=\"accent\" fill=\"none\"/>"
  ],
  [
   "Fixed point under an involution",
   "One fixed point and a two-cycle",
   "math_math-alg-fun-invol",
   "Applying the map twice returns every element.",
   "What is f²(b) if f(a)=a, f(b)=c, f(c)=b?",
   "<circle cx=\"60\" cy=\"94\" r=\"24\" class=\"fill-soft\"/><circle cx=\"166\" cy=\"94\" r=\"24\" class=\"fill-soft\"/><circle cx=\"272\" cy=\"94\" r=\"24\" class=\"fill-soft\"/><text x=\"60\" y=\"99\" text-anchor=\"middle\">a</text><text x=\"166\" y=\"99\" text-anchor=\"middle\">b</text><text x=\"272\" y=\"99\" text-anchor=\"middle\">c</text><path d=\"M47 73 C8 15 109 15 79 73\" class=\"accent\" fill=\"none\"/><path d=\"M72 64 L79 73 L82 62\" class=\"accent\" fill=\"none\"/><line x1=\"190\" y1=\"82\" x2=\"248\" y2=\"82\" class=\"accent\"/><path d=\"M 241.86 85.36 L 248 82 L 241.86 78.64\" class=\"accent\" fill=\"none\"/><line x1=\"248\" y1=\"105\" x2=\"190\" y2=\"105\" class=\"accent\"/><path d=\"M 196.14 101.64 L 190 105 L 196.14 108.36\" class=\"accent\" fill=\"none\"/><text x=\"170\" y=\"149\" text-anchor=\"middle\">f² = identity</text>"
  ],
  [
   "Inverse after restricting a branch",
   "Square graph, branch and reflection",
   "math_math-alg-fun-inv",
   "The right-half parabola and its inverse are reflections in y=x.",
   "Which inverse branch belongs to x≥0?",
   "<line x1=\"55\" y1=\"141\" x2=\"210\" y2=\"141\"/><path d=\"M 203.86 144.36 L 210 141 L 203.86 137.64\" fill=\"none\"/><line x1=\"72\" y1=\"151\" x2=\"72\" y2=\"15\"/><path d=\"M 75.36 21.14 L 72 15 L 68.64 21.14\" fill=\"none\"/><text x=\"220\" y=\"145\" text-anchor=\"middle\">x</text><text x=\"60\" y=\"18\" text-anchor=\"middle\">y</text><path d=\"M72.000 141.000 L72.540 140.989 L73.080 140.957 L73.620 140.903 L74.160 140.827 L74.700 140.730 L75.240 140.611 L75.780 140.471 L76.320 140.309 L76.860 140.125 L77.400 139.920 L77.940 139.693 L78.480 139.445 L79.020 139.175 L79.560 138.883 L80.100 138.570 L80.640 138.235 L81.180 137.879 L81.720 137.501 L82.260 137.101 L82.800 136.680 L83.340 136.237 L83.880 135.773 L84.420 135.287 L84.960 134.779 L85.500 134.250 L86.040 133.699 L86.580 133.127 L87.120 132.533 L87.660 131.917 L88.200 131.280 L88.740 130.621 L89.280 129.941 L89.820 129.239 L90.360 128.515 L90.900 127.770 L91.440 127.003 L91.980 126.215 L92.520 125.405 L93.060 124.573 L93.600 123.720 L94.140 122.845 L94.680 121.949 L95.220 121.031 L95.760 120.091 L96.300 119.130 L96.840 118.147 L97.380 117.143 L97.920 116.117 L98.460 115.069 L99.000 114.000 L99.540 112.909 L100.080 111.797 L100.620 110.663 L101.160 109.507 L101.700 108.330 L102.240 107.131 L102.780 105.911 L103.320 104.669 L103.860 103.405 L104.400 102.120 L104.940 100.813 L105.480 99.485 L106.020 98.135 L106.560 96.763 L107.100 95.370 L107.640 93.955 L108.180 92.519 L108.720 91.061 L109.260 89.581 L109.800 88.080 L110.340 86.557 L110.880 85.013 L111.420 83.447 L111.960 81.859 L112.500 80.250 L113.040 78.619 L113.580 76.967 L114.120 75.293 L114.660 73.597 L115.200 71.880 L115.740 70.141 L116.280 68.381 L116.820 66.599 L117.360 64.795 L117.900 62.970 L118.440 61.123 L118.980 59.255 L119.520 57.365 L120.060 55.453 L120.600 53.520 L121.140 51.565 L121.680 49.589 L122.220 47.591 L122.760 45.571 L123.300 43.530 L123.840 41.467 L124.380 39.383 L124.920 37.277 L125.460 35.149 L126.000 33.000\" class=\"accent\" fill=\"none\"/><path d=\"M72.000 141.000 L72.011 140.460 L72.043 139.920 L72.097 139.380 L72.173 138.840 L72.270 138.300 L72.389 137.760 L72.529 137.220 L72.691 136.680 L72.875 136.140 L73.080 135.600 L73.307 135.060 L73.555 134.520 L73.825 133.980 L74.117 133.440 L74.430 132.900 L74.765 132.360 L75.121 131.820 L75.499 131.280 L75.899 130.740 L76.320 130.200 L76.763 129.660 L77.227 129.120 L77.713 128.580 L78.221 128.040 L78.750 127.500 L79.301 126.960 L79.873 126.420 L80.467 125.880 L81.083 125.340 L81.720 124.800 L82.379 124.260 L83.059 123.720 L83.761 123.180 L84.485 122.640 L85.230 122.100 L85.997 121.560 L86.785 121.020 L87.595 120.480 L88.427 119.940 L89.280 119.400 L90.155 118.860 L91.051 118.320 L91.969 117.780 L92.909 117.240 L93.870 116.700 L94.853 116.160 L95.857 115.620 L96.883 115.080 L97.931 114.540 L99.000 114.000 L100.091 113.460 L101.203 112.920 L102.337 112.380 L103.493 111.840 L104.670 111.300 L105.869 110.760 L107.089 110.220 L108.331 109.680 L109.595 109.140 L110.880 108.600 L112.187 108.060 L113.515 107.520 L114.865 106.980 L116.237 106.440 L117.630 105.900 L119.045 105.360 L120.481 104.820 L121.939 104.280 L123.419 103.740 L124.920 103.200 L126.443 102.660 L127.987 102.120 L129.553 101.580 L131.141 101.040 L132.750 100.500 L134.381 99.960 L136.033 99.420 L137.707 98.880 L139.403 98.340 L141.120 97.800 L142.859 97.260 L144.619 96.720 L146.401 96.180 L148.205 95.640 L150.030 95.100 L151.877 94.560 L153.745 94.020 L155.635 93.480 L157.547 92.940 L159.480 92.400 L161.435 91.860 L163.411 91.320 L165.409 90.780 L167.429 90.240 L169.470 89.700 L171.533 89.160 L173.617 88.620 L175.723 88.080 L177.851 87.540 L180.000 87.000\" fill=\"none\"/><line x1=\"72\" y1=\"141\" x2=\"180\" y2=\"33\" class=\"dash\"/><text x=\"240\" y=\"28\" text-anchor=\"start\">y=x²</text><text x=\"240\" y=\"53\" text-anchor=\"start\">y=√x</text><text x=\"240\" y=\"78\" text-anchor=\"start\">y=x</text><text x=\"180\" y=\"156\" text-anchor=\"middle\">4</text><text x=\"64\" y=\"37\" text-anchor=\"end\">4</text><line x1=\"214\" y1=\"24\" x2=\"235\" y2=\"24\" class=\"accent\"/><line x1=\"214\" y1=\"49\" x2=\"235\" y2=\"49\"/><line x1=\"214\" y1=\"74\" x2=\"235\" y2=\"74\" class=\"dash\"/>"
  ]
 ],
 "Complex numbers": [
  [
   "Argument from quadrant not plain arctangent",
   "Same slope in opposite quadrants",
   "math_math-alg-cx-quadrant",
   "Points 1+i and −1−i have equal tangent but arguments differ by π.",
   "What is principal argument of −1−i?",
   "<line x1=\"22\" y1=\"83\" x2=\"316\" y2=\"83\"/><path d=\"M 309.86 86.36 L 316 83 L 309.86 79.64\" fill=\"none\"/><line x1=\"170\" y1=\"144\" x2=\"170\" y2=\"15\"/><path d=\"M 173.36 21.14 L 170 15 L 166.64 21.14\" fill=\"none\"/><text x=\"328\" y=\"87\" text-anchor=\"middle\">Re</text><text x=\"183\" y=\"18\" text-anchor=\"middle\">Im</text><line x1=\"170\" y1=\"83\" x2=\"224\" y2=\"29\" class=\"accent\"/><line x1=\"170\" y1=\"83\" x2=\"116\" y2=\"137\" class=\"accent\"/><circle cx=\"224\" cy=\"29\" r=\"4\" class=\"head-ink\"/><circle cx=\"116\" cy=\"137\" r=\"4\" class=\"head-ink\"/><text x=\"251\" y=\"27\" text-anchor=\"middle\">1+i</text><text x=\"84\" y=\"150\" text-anchor=\"middle\">−1−i</text><text x=\"217\" y=\"65\" text-anchor=\"middle\">π/4</text>"
  ],
  [
   "Reciprocal as inversion and reflection",
   "A reciprocal in the Argand plane",
   "math_math-alg-cx-inverse",
   "2i maps to −i/2; distance reciprocates and angle negates.",
   "Where does 2i map under z↦1/z?",
   "<line x1=\"22\" y1=\"83\" x2=\"316\" y2=\"83\"/><path d=\"M 309.86 86.36 L 316 83 L 309.86 79.64\" fill=\"none\"/><line x1=\"170\" y1=\"144\" x2=\"170\" y2=\"15\"/><path d=\"M 173.36 21.14 L 170 15 L 166.64 21.14\" fill=\"none\"/><text x=\"328\" y=\"87\" text-anchor=\"middle\">Re</text><text x=\"183\" y=\"18\" text-anchor=\"middle\">Im</text><circle cx=\"170\" cy=\"31\" r=\"5\" class=\"head\"/><circle cx=\"170\" cy=\"96\" r=\"5\" class=\"head\"/><text x=\"213\" y=\"30\" text-anchor=\"middle\">z = 2i</text><text x=\"220\" y=\"110\" text-anchor=\"middle\">1/z = −i/2</text><line x1=\"170\" y1=\"31\" x2=\"170\" y2=\"96\" class=\"accent\"/>"
  ],
  [
   "Perpendicular bisector locus in linear form",
   "Equal distance from two real points",
   "math_math-alg-cx-bisect",
   "All points on Re(z)=4 lie equally far from 2 and 6.",
   "Which real coordinate is constant on the locus?",
   "<line x1=\"18\" y1=\"122\" x2=\"318\" y2=\"122\"/><path d=\"M 311.86 125.36 L 318 122 L 311.86 118.64\" fill=\"none\"/><line x1=\"28\" y1=\"145\" x2=\"28\" y2=\"18\"/><path d=\"M 31.36 24.14 L 28 18 L 24.64 24.14\" fill=\"none\"/><text x=\"328\" y=\"126\" text-anchor=\"middle\">Re</text><text x=\"38\" y=\"20\" text-anchor=\"middle\">Im</text><line x1=\"180\" y1=\"17\" x2=\"180\" y2=\"143\" class=\"accent\"/><circle cx=\"104\" cy=\"122\" r=\"4\" class=\"head-ink\"/><circle cx=\"256\" cy=\"122\" r=\"4\" class=\"head-ink\"/><circle cx=\"180\" cy=\"46\" r=\"4\" class=\"head-ink\"/><line x1=\"104\" y1=\"122\" x2=\"180\" y2=\"46\"/><line x1=\"256\" y1=\"122\" x2=\"180\" y2=\"46\"/><text x=\"104\" y=\"141\" text-anchor=\"middle\">2</text><text x=\"256\" y=\"141\" text-anchor=\"middle\">6</text><text x=\"196\" y=\"29\" text-anchor=\"start\">Re(z)=4</text><text x=\"190\" y=\"43\" text-anchor=\"start\">z</text>"
  ],
  [
   "Apollonius centre and radius",
   "Distance ratio of 2 to 1",
   "math_math-alg-cx-apo",
   "For a=0,b=3,k=2, circle centre 4 radius 2.",
   "Which two real-axis points lie on this locus?",
   "<line x1=\"28\" y1=\"82\" x2=\"318\" y2=\"82\"/><path d=\"M 311.86 85.36 L 318 82 L 311.86 78.64\" fill=\"none\"/><line x1=\"50\" y1=\"144\" x2=\"50\" y2=\"15\"/><path d=\"M 53.36 21.14 L 50 15 L 46.64 21.14\" fill=\"none\"/><text x=\"326\" y=\"86\" text-anchor=\"middle\">Re</text><circle cx=\"178\" cy=\"82\" r=\"64\" class=\"fill-soft\"/><circle cx=\"50\" cy=\"82\" r=\"4\" class=\"head-ink\"/><circle cx=\"146\" cy=\"82\" r=\"4\" class=\"head-ink\"/><circle cx=\"114\" cy=\"82\" r=\"4\" class=\"head\"/><circle cx=\"242\" cy=\"82\" r=\"4\" class=\"head\"/><circle cx=\"178\" cy=\"82\" r=\"4\" class=\"head-ink\"/><text x=\"50\" y=\"103\" text-anchor=\"middle\">0</text><text x=\"146\" y=\"103\" text-anchor=\"middle\">3</text><text x=\"114\" y=\"70\" text-anchor=\"middle\">2</text><text x=\"242\" y=\"70\" text-anchor=\"middle\">6</text><text x=\"178\" y=\"103\" text-anchor=\"middle\">4</text><text x=\"260\" y=\"22\" text-anchor=\"middle\">centre 4, r=2</text>"
  ],
  [
   "Root polygons and their centroid",
   "Fourth roots of 16",
   "math_math-alg-cx-poly",
   "The four roots sit at equally spaced right angles, modulus 2.",
   "Why does the sum of all four roots vanish?",
   "<line x1=\"22\" y1=\"83\" x2=\"316\" y2=\"83\"/><path d=\"M 309.86 86.36 L 316 83 L 309.86 79.64\" fill=\"none\"/><line x1=\"170\" y1=\"144\" x2=\"170\" y2=\"15\"/><path d=\"M 173.36 21.14 L 170 15 L 166.64 21.14\" fill=\"none\"/><text x=\"328\" y=\"87\" text-anchor=\"middle\">Re</text><text x=\"183\" y=\"18\" text-anchor=\"middle\">Im</text><circle cx=\"170\" cy=\"83\" r=\"53\" class=\"fill-soft\"/><path d=\"M223.000 83.000 L170.000 30.000 L117.000 83.000 L170.000 136.000 L223.000 83.000\" class=\"accent\" fill=\"none\"/><circle cx=\"223\" cy=\"83\" r=\"4\" class=\"head-ink\"/><circle cx=\"170\" cy=\"30\" r=\"4\" class=\"head-ink\"/><circle cx=\"117\" cy=\"83\" r=\"4\" class=\"head-ink\"/><circle cx=\"170\" cy=\"136\" r=\"4\" class=\"head-ink\"/><text x=\"244\" y=\"72\" text-anchor=\"middle\">2</text><text x=\"203\" y=\"37\" text-anchor=\"middle\">2i</text><text x=\"96\" y=\"72\" text-anchor=\"middle\">−2</text><text x=\"190\" y=\"145\" text-anchor=\"middle\">−2i</text>"
  ],
  [
   "Modulus extremum of points on a circle",
   "Nearest and farthest circle points",
   "math_math-alg-cx-extreme",
   "Circle centre distance 5 and radius 2 gives extreme distances 3 and 7.",
   "What is the maximum distance from the origin?",
   "<line x1=\"24\" y1=\"82\" x2=\"320\" y2=\"82\"/><path d=\"M 313.86 85.36 L 320 82 L 313.86 78.64\" fill=\"none\"/><circle cx=\"25\" cy=\"82\" r=\"4\" class=\"head-ink\"/><circle cx=\"200\" cy=\"82\" r=\"70\" class=\"fill-soft\"/><circle cx=\"130\" cy=\"82\" r=\"5\" class=\"head\"/><circle cx=\"270\" cy=\"82\" r=\"5\" class=\"head\"/><circle cx=\"200\" cy=\"82\" r=\"4\" class=\"head-ink\"/><text x=\"25\" y=\"103\" text-anchor=\"middle\">O</text><text x=\"130\" y=\"101\" text-anchor=\"middle\">3</text><text x=\"200\" y=\"103\" text-anchor=\"middle\">5</text><text x=\"270\" y=\"103\" text-anchor=\"middle\">7</text><line x1=\"200\" y1=\"47\" x2=\"270\" y2=\"47\" class=\"accent\"/><text x=\"235\" y=\"39\" text-anchor=\"middle\">r = 2</text>"
  ]
 ],
 "Quadratic equations": [
  [
   "Root midpoint and half-gap",
   "Vertex halfway between real roots",
   "math_math-alg-quad-gap",
   "For x²−4x+3 roots 1 and 3, midpoint 2.",
   "What is the x-coordinate of the vertex?",
   "<line x1=\"43\" y1=\"94.27272727272728\" x2=\"316\" y2=\"94.27272727272728\"/><path d=\"M 309.86 97.63 L 316 94.27272727272728 L 309.86 90.92\" fill=\"none\"/><text x=\"328\" y=\"98.27272727272728\" text-anchor=\"middle\">x</text><line x1=\"65.75\" y1=\"124\" x2=\"65.75\" y2=\"15\"/><path d=\"M 69.11 21.14 L 65.75 15 L 62.39 21.14\" fill=\"none\"/><text x=\"75.75\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"122.62499999999999\" y1=\"91.27272727272728\" x2=\"122.62499999999999\" y2=\"97.27272727272728\"/><text x=\"122.62499999999999\" y=\"109.27272727272728\" text-anchor=\"middle\">1</text><line x1=\"236.37499999999994\" y1=\"91.27272727272728\" x2=\"236.37499999999994\" y2=\"97.27272727272728\"/><text x=\"236.37499999999994\" y=\"109.27272727272728\" text-anchor=\"middle\">3</text><path d=\"M65.750 34.818 L67.267 36.918 L68.783 38.990 L70.300 41.033 L71.817 43.048 L73.333 45.036 L74.850 46.994 L76.367 48.925 L77.883 50.828 L79.400 52.702 L80.917 54.548 L82.433 56.366 L83.950 58.156 L85.467 59.918 L86.983 61.651 L88.500 63.356 L90.017 65.033 L91.533 66.682 L93.050 68.303 L94.567 69.895 L96.083 71.460 L97.600 72.996 L99.117 74.504 L100.633 75.984 L102.150 77.435 L103.667 78.859 L105.183 80.254 L106.700 81.621 L108.217 82.960 L109.733 84.270 L111.250 85.553 L112.767 86.807 L114.283 88.033 L115.800 89.231 L117.317 90.401 L118.833 91.542 L120.350 92.656 L121.867 93.741 L123.383 94.798 L124.900 95.826 L126.417 96.827 L127.933 97.799 L129.450 98.744 L130.967 99.660 L132.483 100.548 L134.000 101.407 L135.517 102.239 L137.033 103.042 L138.550 103.817 L140.067 104.564 L141.583 105.283 L143.100 105.973 L144.617 106.636 L146.133 107.270 L147.650 107.876 L149.167 108.454 L150.683 109.003 L152.200 109.525 L153.717 110.018 L155.233 110.483 L156.750 110.920 L158.267 111.329 L159.783 111.709 L161.300 112.062 L162.817 112.386 L164.333 112.682 L165.850 112.949 L167.367 113.189 L168.883 113.400 L170.400 113.584 L171.917 113.739 L173.433 113.865 L174.950 113.964 L176.467 114.035 L177.983 114.077 L179.500 114.091 L181.017 114.077 L182.533 114.035 L184.050 113.964 L185.567 113.865 L187.083 113.739 L188.600 113.584 L190.117 113.400 L191.633 113.189 L193.150 112.949 L194.667 112.682 L196.183 112.386 L197.700 112.062 L199.217 111.709 L200.733 111.329 L202.250 110.920 L203.767 110.483 L205.283 110.018 L206.800 109.525 L208.317 109.003 L209.833 108.454 L211.350 107.876 L212.867 107.270 L214.383 106.636 L215.900 105.973 L217.417 105.283 L218.933 104.564 L220.450 103.817 L221.967 103.042 L223.483 102.239 L225.000 101.407 L226.517 100.548 L228.033 99.660 L229.550 98.744 L231.067 97.799 L232.583 96.827 L234.100 95.826 L235.617 94.798 L237.133 93.741 L238.650 92.656 L240.167 91.542 L241.683 90.401 L243.200 89.231 L244.717 88.033 L246.233 86.807 L247.750 85.553 L249.267 84.270 L250.783 82.960 L252.300 81.621 L253.817 80.254 L255.333 78.859 L256.850 77.435 L258.367 75.984 L259.883 74.504 L261.400 72.996 L262.917 71.460 L264.433 69.895 L265.950 68.303 L267.467 66.682 L268.983 65.033 L270.500 63.356 L272.017 61.651 L273.533 59.918 L275.050 58.156 L276.567 56.366 L278.083 54.548 L279.600 52.702 L281.117 50.828 L282.633 48.925 L284.150 46.994 L285.667 45.036 L287.183 43.048 L288.700 41.033 L290.217 38.990 L291.733 36.918 L293.250 34.818\" class=\"accent\" fill=\"none\"/><circle cx=\"122.62499999999999\" cy=\"94.27272727272728\" r=\"4\" class=\"head\"/><circle cx=\"236.37499999999994\" cy=\"94.27272727272728\" r=\"4\" class=\"head\"/><circle cx=\"179.49999999999997\" cy=\"114.0909090909091\" r=\"4\" class=\"head-ink\"/><text x=\"170\" y=\"147\" text-anchor=\"middle\">vertex x = 2</text>"
  ],
  [
   "Opposite-side root test at a point",
   "Inside the root gap the normalized value is negative",
   "math_math-alg-quad-opposite",
   "f(2)=-1 for f(x)=(x−1)(x−3); point lies between roots.",
   "What sign indicates k lies between distinct roots?",
   "<line x1=\"43\" y1=\"92.0909090909091\" x2=\"316\" y2=\"92.0909090909091\"/><path d=\"M 309.86 95.45 L 316 92.0909090909091 L 309.86 88.73\" fill=\"none\"/><text x=\"328\" y=\"96.0909090909091\" text-anchor=\"middle\">x</text><line x1=\"65.75\" y1=\"121\" x2=\"65.75\" y2=\"15\"/><path d=\"M 69.11 21.14 L 65.75 15 L 62.39 21.14\" fill=\"none\"/><text x=\"75.75\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"122.62499999999999\" y1=\"89.0909090909091\" x2=\"122.62499999999999\" y2=\"95.0909090909091\"/><text x=\"122.62499999999999\" y=\"107.0909090909091\" text-anchor=\"middle\">1</text><line x1=\"236.37499999999994\" y1=\"89.0909090909091\" x2=\"236.37499999999994\" y2=\"95.0909090909091\"/><text x=\"236.37499999999994\" y=\"107.0909090909091\" text-anchor=\"middle\">3</text><path d=\"M65.750 34.273 L67.267 36.315 L68.783 38.329 L70.300 40.317 L71.817 42.276 L73.333 44.209 L74.850 46.114 L76.367 47.991 L77.883 49.842 L79.400 51.664 L80.917 53.460 L82.433 55.228 L83.950 56.968 L85.467 58.681 L86.983 60.367 L88.500 62.025 L90.017 63.656 L91.533 65.260 L93.050 66.836 L94.567 68.385 L96.083 69.906 L97.600 71.400 L99.117 72.866 L100.633 74.305 L102.150 75.717 L103.667 77.101 L105.183 78.458 L106.700 79.787 L108.217 81.089 L109.733 82.364 L111.250 83.611 L112.767 84.831 L114.283 86.023 L115.800 87.188 L117.317 88.325 L118.833 89.436 L120.350 90.518 L121.867 91.574 L123.383 92.601 L124.900 93.602 L126.417 94.575 L127.933 95.521 L129.450 96.439 L130.967 97.330 L132.483 98.193 L134.000 99.029 L135.517 99.838 L137.033 100.619 L138.550 101.373 L140.067 102.099 L141.583 102.798 L143.100 103.470 L144.617 104.114 L146.133 104.730 L147.650 105.320 L149.167 105.882 L150.683 106.416 L152.200 106.923 L153.717 107.403 L155.233 107.855 L156.750 108.280 L158.267 108.677 L159.783 109.047 L161.300 109.390 L162.817 109.705 L164.333 109.993 L165.850 110.254 L167.367 110.487 L168.883 110.692 L170.400 110.870 L171.917 111.021 L173.433 111.144 L174.950 111.240 L176.467 111.309 L177.983 111.350 L179.500 111.364 L181.017 111.350 L182.533 111.309 L184.050 111.240 L185.567 111.144 L187.083 111.021 L188.600 110.870 L190.117 110.692 L191.633 110.487 L193.150 110.254 L194.667 109.993 L196.183 109.705 L197.700 109.390 L199.217 109.047 L200.733 108.677 L202.250 108.280 L203.767 107.855 L205.283 107.403 L206.800 106.923 L208.317 106.416 L209.833 105.882 L211.350 105.320 L212.867 104.730 L214.383 104.114 L215.900 103.470 L217.417 102.798 L218.933 102.099 L220.450 101.373 L221.967 100.619 L223.483 99.838 L225.000 99.029 L226.517 98.193 L228.033 97.330 L229.550 96.439 L231.067 95.521 L232.583 94.575 L234.100 93.602 L235.617 92.601 L237.133 91.574 L238.650 90.518 L240.167 89.436 L241.683 88.325 L243.200 87.188 L244.717 86.023 L246.233 84.831 L247.750 83.611 L249.267 82.364 L250.783 81.089 L252.300 79.787 L253.817 78.458 L255.333 77.101 L256.850 75.717 L258.367 74.305 L259.883 72.866 L261.400 71.400 L262.917 69.906 L264.433 68.385 L265.950 66.836 L267.467 65.260 L268.983 63.656 L270.500 62.025 L272.017 60.367 L273.533 58.681 L275.050 56.968 L276.567 55.228 L278.083 53.460 L279.600 51.664 L281.117 49.842 L282.633 47.991 L284.150 46.114 L285.667 44.209 L287.183 42.276 L288.700 40.317 L290.217 38.329 L291.733 36.315 L293.250 34.273\" class=\"accent\" fill=\"none\"/><circle cx=\"179.49999999999997\" cy=\"111.36363636363636\" r=\"4\" class=\"head\"/><text x=\"188\" y=\"53\" text-anchor=\"middle\">f(2) &lt; 0</text><text x=\"170\" y=\"151\" text-anchor=\"middle\">1 &lt; 2 &lt; 3</text>"
  ],
  [
   "Both roots left or right of a threshold",
   "Both roots lie to the right of k=0",
   "math_math-alg-quad-threshold",
   "Roots 1 and 3; f(0)>0 and vertex x=2>0.",
   "Why do the two conditions jointly imply both roots positive?",
   "<line x1=\"43\" y1=\"93.54545454545455\" x2=\"316\" y2=\"93.54545454545455\"/><path d=\"M 309.86 96.90 L 316 93.54545454545455 L 309.86 90.19\" fill=\"none\"/><text x=\"328\" y=\"97.54545454545455\" text-anchor=\"middle\">x</text><line x1=\"65.75\" y1=\"123\" x2=\"65.75\" y2=\"15\"/><path d=\"M 69.11 21.14 L 65.75 15 L 62.39 21.14\" fill=\"none\"/><text x=\"75.75\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"122.62499999999999\" y1=\"90.54545454545455\" x2=\"122.62499999999999\" y2=\"96.54545454545455\"/><text x=\"122.62499999999999\" y=\"108.54545454545455\" text-anchor=\"middle\">1</text><line x1=\"236.37499999999994\" y1=\"90.54545454545455\" x2=\"236.37499999999994\" y2=\"96.54545454545455\"/><text x=\"236.37499999999994\" y=\"108.54545454545455\" text-anchor=\"middle\">3</text><path d=\"M65.750 34.636 L67.267 36.717 L68.783 38.770 L70.300 40.794 L71.817 42.791 L73.333 44.760 L74.850 46.701 L76.367 48.614 L77.883 50.499 L79.400 52.356 L80.917 54.185 L82.433 55.987 L83.950 57.760 L85.467 59.506 L86.983 61.223 L88.500 62.913 L90.017 64.574 L91.533 66.208 L93.050 67.814 L94.567 69.392 L96.083 70.942 L97.600 72.464 L99.117 73.958 L100.633 75.424 L102.150 76.862 L103.667 78.273 L105.183 79.655 L106.700 81.010 L108.217 82.336 L109.733 83.635 L111.250 84.905 L112.767 86.148 L114.283 87.363 L115.800 88.550 L117.317 89.709 L118.833 90.840 L120.350 91.943 L121.867 93.018 L123.383 94.066 L124.900 95.085 L126.417 96.076 L127.933 97.040 L129.450 97.975 L130.967 98.883 L132.483 99.763 L134.000 100.615 L135.517 101.438 L137.033 102.234 L138.550 103.002 L140.067 103.742 L141.583 104.455 L143.100 105.139 L144.617 105.795 L146.133 106.423 L147.650 107.024 L149.167 107.596 L150.683 108.141 L152.200 108.658 L153.717 109.146 L155.233 109.607 L156.750 110.040 L158.267 110.445 L159.783 110.822 L161.300 111.171 L162.817 111.492 L164.333 111.785 L165.850 112.051 L167.367 112.288 L168.883 112.498 L170.400 112.679 L171.917 112.833 L173.433 112.958 L174.950 113.056 L176.467 113.126 L177.983 113.168 L179.500 113.182 L181.017 113.168 L182.533 113.126 L184.050 113.056 L185.567 112.958 L187.083 112.833 L188.600 112.679 L190.117 112.498 L191.633 112.288 L193.150 112.051 L194.667 111.785 L196.183 111.492 L197.700 111.171 L199.217 110.822 L200.733 110.445 L202.250 110.040 L203.767 109.607 L205.283 109.146 L206.800 108.658 L208.317 108.141 L209.833 107.596 L211.350 107.024 L212.867 106.423 L214.383 105.795 L215.900 105.139 L217.417 104.455 L218.933 103.742 L220.450 103.002 L221.967 102.234 L223.483 101.438 L225.000 100.615 L226.517 99.763 L228.033 98.883 L229.550 97.975 L231.067 97.040 L232.583 96.076 L234.100 95.085 L235.617 94.066 L237.133 93.018 L238.650 91.943 L240.167 90.840 L241.683 89.709 L243.200 88.550 L244.717 87.363 L246.233 86.148 L247.750 84.905 L249.267 83.635 L250.783 82.336 L252.300 81.010 L253.817 79.655 L255.333 78.273 L256.850 76.862 L258.367 75.424 L259.883 73.958 L261.400 72.464 L262.917 70.942 L264.433 69.392 L265.950 67.814 L267.467 66.208 L268.983 64.574 L270.500 62.913 L272.017 61.223 L273.533 59.506 L275.050 57.760 L276.567 55.987 L278.083 54.185 L279.600 52.356 L281.117 50.499 L282.633 48.614 L284.150 46.701 L285.667 44.760 L287.183 42.791 L288.700 40.794 L290.217 38.770 L291.733 36.717 L293.250 34.636\" class=\"accent\" fill=\"none\"/><circle cx=\"65.75\" cy=\"34.63636363636364\" r=\"4\" class=\"head\"/><circle cx=\"122.62499999999999\" cy=\"93.54545454545455\" r=\"4\" class=\"head\"/><circle cx=\"236.37499999999994\" cy=\"93.54545454545455\" r=\"4\" class=\"head\"/><text x=\"126\" y=\"27\" text-anchor=\"middle\">f(0)&gt;0</text><text x=\"199\" y=\"150\" text-anchor=\"middle\">vertex at 2 &gt; 0</text>"
  ],
  [
   "Universal sign via normalized vertex",
   "Positive upward parabola never hits x-axis",
   "math_math-alg-quad-universal",
   "x²+1 has positive minimum, D<0.",
   "Why are no real zeros possible?",
   "<line x1=\"43\" y1=\"107.57142857142857\" x2=\"316\" y2=\"107.57142857142857\"/><path d=\"M 309.86 110.93 L 316 107.57142857142857 L 309.86 104.22\" fill=\"none\"/><text x=\"328\" y=\"111.57142857142857\" text-anchor=\"middle\">x</text><line x1=\"179.5\" y1=\"123\" x2=\"179.5\" y2=\"15\"/><path d=\"M 182.86 21.14 L 179.5 15 L 176.14 21.14\" fill=\"none\"/><text x=\"189.5\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"176.5\" y1=\"92.14285714285714\" x2=\"182.5\" y2=\"92.14285714285714\"/><text x=\"170.5\" y=\"96.14285714285714\" text-anchor=\"end\">1</text><path d=\"M59.380 17.469 L60.982 19.447 L62.583 21.398 L64.185 23.323 L65.786 25.221 L67.388 27.093 L68.990 28.939 L70.591 30.757 L72.193 32.549 L73.794 34.315 L75.396 36.054 L76.998 37.767 L78.599 39.453 L80.201 41.112 L81.802 42.745 L83.404 44.351 L85.006 45.931 L86.607 47.484 L88.209 49.011 L89.810 50.511 L91.412 51.985 L93.014 53.432 L94.615 54.852 L96.217 56.246 L97.818 57.613 L99.420 58.954 L101.022 60.269 L102.623 61.556 L104.225 62.817 L105.826 64.052 L107.428 65.260 L109.030 66.442 L110.631 67.597 L112.233 68.725 L113.834 69.827 L115.436 70.902 L117.038 71.951 L118.639 72.973 L120.241 73.969 L121.842 74.938 L123.444 75.880 L125.046 76.796 L126.647 77.686 L128.249 78.549 L129.850 79.385 L131.452 80.195 L133.054 80.978 L134.655 81.735 L136.257 82.465 L137.858 83.169 L139.460 83.846 L141.062 84.496 L142.663 85.120 L144.265 85.718 L145.866 86.288 L147.468 86.833 L149.070 87.350 L150.671 87.842 L152.273 88.306 L153.874 88.744 L155.476 89.156 L157.078 89.541 L158.679 89.899 L160.281 90.231 L161.882 90.537 L163.484 90.815 L165.086 91.068 L166.687 91.293 L168.289 91.492 L169.890 91.665 L171.492 91.811 L173.094 91.930 L174.695 92.023 L176.297 92.090 L177.898 92.130 L179.500 92.143 L181.102 92.130 L182.703 92.090 L184.305 92.023 L185.906 91.930 L187.508 91.811 L189.110 91.665 L190.711 91.492 L192.313 91.293 L193.914 91.068 L195.516 90.815 L197.118 90.537 L198.719 90.231 L200.321 89.899 L201.922 89.541 L203.524 89.156 L205.126 88.744 L206.727 88.306 L208.329 87.842 L209.930 87.350 L211.532 86.833 L213.134 86.288 L214.735 85.718 L216.337 85.120 L217.938 84.496 L219.540 83.846 L221.142 83.169 L222.743 82.465 L224.345 81.735 L225.946 80.978 L227.548 80.195 L229.150 79.385 L230.751 78.549 L232.353 77.686 L233.954 76.796 L235.556 75.880 L237.158 74.938 L238.759 73.969 L240.361 72.973 L241.962 71.951 L243.564 70.902 L245.166 69.827 L246.767 68.725 L248.369 67.597 L249.970 66.442 L251.572 65.260 L253.174 64.052 L254.775 62.817 L256.377 61.556 L257.978 60.269 L259.580 58.954 L261.182 57.613 L262.783 56.246 L264.385 54.852 L265.986 53.432 L267.588 51.985 L269.190 50.511 L270.791 49.011 L272.393 47.484 L273.994 45.931 L275.596 44.351 L277.198 42.745 L278.799 41.112 L280.401 39.453 L282.002 37.767 L283.604 36.054 L285.206 34.315 L286.807 32.549 L288.409 30.757 L290.010 28.939 L291.612 27.093 L293.214 25.221 L294.815 23.323 L296.417 21.398 L298.018 19.447 L299.620 17.469\" class=\"accent\" fill=\"none\"/><circle cx=\"179.5\" cy=\"92.14285714285714\" r=\"4\" class=\"head\"/><text x=\"254\" y=\"33\" text-anchor=\"middle\">y=x²+1</text><text x=\"170\" y=\"149\" text-anchor=\"middle\">minimum = 1</text>"
  ],
  [
   "Parameter count by horizontal line",
   "Three levels of intersection",
   "math_math-alg-quad-level",
   "For y=x², y=1 has two intersections, y=0 one, y=−1 none.",
   "At what k is there exactly one distinct root of x²=k?",
   "<line x1=\"43\" y1=\"97.96296296296296\" x2=\"316\" y2=\"97.96296296296296\"/><path d=\"M 309.86 101.32 L 316 97.96296296296296 L 309.86 94.61\" fill=\"none\"/><text x=\"328\" y=\"101.96296296296296\" text-anchor=\"middle\">x</text><line x1=\"179.5\" y1=\"127\" x2=\"179.5\" y2=\"15\"/><path d=\"M 182.86 21.14 L 179.5 15 L 176.14 21.14\" fill=\"none\"/><text x=\"189.5\" y=\"16\" text-anchor=\"middle\">y</text><path d=\"M65.750 15.000 L67.267 17.198 L68.783 19.366 L70.300 21.504 L71.817 23.613 L73.333 25.693 L74.850 27.743 L76.367 29.764 L77.883 31.755 L79.400 33.716 L80.917 35.649 L82.433 37.551 L83.950 39.424 L85.467 41.268 L86.983 43.082 L88.500 44.867 L90.017 46.622 L91.533 48.347 L93.050 50.044 L94.567 51.710 L96.083 53.347 L97.600 54.955 L99.117 56.533 L100.633 58.082 L102.150 59.601 L103.667 61.091 L105.183 62.551 L106.700 63.981 L108.217 65.382 L109.733 66.754 L111.250 68.096 L112.767 69.409 L114.283 70.692 L115.800 71.946 L117.317 73.170 L118.833 74.365 L120.350 75.530 L121.867 76.665 L123.383 77.772 L124.900 78.848 L126.417 79.895 L127.933 80.913 L129.450 81.901 L130.967 82.860 L132.483 83.789 L134.000 84.689 L135.517 85.559 L137.033 86.400 L138.550 87.211 L140.067 87.993 L141.583 88.745 L143.100 89.468 L144.617 90.161 L146.133 90.824 L147.650 91.459 L149.167 92.063 L150.683 92.639 L152.200 93.184 L153.717 93.701 L155.233 94.187 L156.750 94.644 L158.267 95.072 L159.783 95.470 L161.300 95.839 L162.817 96.178 L164.333 96.488 L165.850 96.768 L167.367 97.019 L168.883 97.240 L170.400 97.432 L171.917 97.594 L173.433 97.727 L174.950 97.830 L176.467 97.904 L177.983 97.948 L179.500 97.963 L181.017 97.948 L182.533 97.904 L184.050 97.830 L185.567 97.727 L187.083 97.594 L188.600 97.432 L190.117 97.240 L191.633 97.019 L193.150 96.768 L194.667 96.488 L196.183 96.178 L197.700 95.839 L199.217 95.470 L200.733 95.072 L202.250 94.644 L203.767 94.187 L205.283 93.701 L206.800 93.184 L208.317 92.639 L209.833 92.063 L211.350 91.459 L212.867 90.824 L214.383 90.161 L215.900 89.468 L217.417 88.745 L218.933 87.993 L220.450 87.211 L221.967 86.400 L223.483 85.559 L225.000 84.689 L226.517 83.789 L228.033 82.860 L229.550 81.901 L231.067 80.913 L232.583 79.895 L234.100 78.848 L235.617 77.772 L237.133 76.665 L238.650 75.530 L240.167 74.365 L241.683 73.170 L243.200 71.946 L244.717 70.692 L246.233 69.409 L247.750 68.096 L249.267 66.754 L250.783 65.382 L252.300 63.981 L253.817 62.551 L255.333 61.091 L256.850 59.601 L258.367 58.082 L259.883 56.533 L261.400 54.955 L262.917 53.347 L264.433 51.710 L265.950 50.044 L267.467 48.347 L268.983 46.622 L270.500 44.867 L272.017 43.082 L273.533 41.268 L275.050 39.424 L276.567 37.551 L278.083 35.649 L279.600 33.716 L281.117 31.755 L282.633 29.764 L284.150 27.743 L285.667 25.693 L287.183 23.613 L288.700 21.504 L290.217 19.366 L291.733 17.198 L293.250 15.000\" class=\"accent\" fill=\"none\"/><path d=\"M43.000 77.222 L44.820 77.222 L46.640 77.222 L48.460 77.222 L50.280 77.222 L52.100 77.222 L53.920 77.222 L55.740 77.222 L57.560 77.222 L59.380 77.222 L61.200 77.222 L63.020 77.222 L64.840 77.222 L66.660 77.222 L68.480 77.222 L70.300 77.222 L72.120 77.222 L73.940 77.222 L75.760 77.222 L77.580 77.222 L79.400 77.222 L81.220 77.222 L83.040 77.222 L84.860 77.222 L86.680 77.222 L88.500 77.222 L90.320 77.222 L92.140 77.222 L93.960 77.222 L95.780 77.222 L97.600 77.222 L99.420 77.222 L101.240 77.222 L103.060 77.222 L104.880 77.222 L106.700 77.222 L108.520 77.222 L110.340 77.222 L112.160 77.222 L113.980 77.222 L115.800 77.222 L117.620 77.222 L119.440 77.222 L121.260 77.222 L123.080 77.222 L124.900 77.222 L126.720 77.222 L128.540 77.222 L130.360 77.222 L132.180 77.222 L134.000 77.222 L135.820 77.222 L137.640 77.222 L139.460 77.222 L141.280 77.222 L143.100 77.222 L144.920 77.222 L146.740 77.222 L148.560 77.222 L150.380 77.222 L152.200 77.222 L154.020 77.222 L155.840 77.222 L157.660 77.222 L159.480 77.222 L161.300 77.222 L163.120 77.222 L164.940 77.222 L166.760 77.222 L168.580 77.222 L170.400 77.222 L172.220 77.222 L174.040 77.222 L175.860 77.222 L177.680 77.222 L179.500 77.222 L181.320 77.222 L183.140 77.222 L184.960 77.222 L186.780 77.222 L188.600 77.222 L190.420 77.222 L192.240 77.222 L194.060 77.222 L195.880 77.222 L197.700 77.222 L199.520 77.222 L201.340 77.222 L203.160 77.222 L204.980 77.222 L206.800 77.222 L208.620 77.222 L210.440 77.222 L212.260 77.222 L214.080 77.222 L215.900 77.222 L217.720 77.222 L219.540 77.222 L221.360 77.222 L223.180 77.222 L225.000 77.222 L226.820 77.222 L228.640 77.222 L230.460 77.222 L232.280 77.222 L234.100 77.222 L235.920 77.222 L237.740 77.222 L239.560 77.222 L241.380 77.222 L243.200 77.222 L245.020 77.222 L246.840 77.222 L248.660 77.222 L250.480 77.222 L252.300 77.222 L254.120 77.222 L255.940 77.222 L257.760 77.222 L259.580 77.222 L261.400 77.222 L263.220 77.222 L265.040 77.222 L266.860 77.222 L268.680 77.222 L270.500 77.222 L272.320 77.222 L274.140 77.222 L275.960 77.222 L277.780 77.222 L279.600 77.222 L281.420 77.222 L283.240 77.222 L285.060 77.222 L286.880 77.222 L288.700 77.222 L290.520 77.222 L292.340 77.222 L294.160 77.222 L295.980 77.222 L297.800 77.222 L299.620 77.222 L301.440 77.222 L303.260 77.222 L305.080 77.222 L306.900 77.222 L308.720 77.222 L310.540 77.222 L312.360 77.222 L314.180 77.222 L316.000 77.222\" class=\"dash\" fill=\"none\"/><path d=\"M43.000 118.704 L44.820 118.704 L46.640 118.704 L48.460 118.704 L50.280 118.704 L52.100 118.704 L53.920 118.704 L55.740 118.704 L57.560 118.704 L59.380 118.704 L61.200 118.704 L63.020 118.704 L64.840 118.704 L66.660 118.704 L68.480 118.704 L70.300 118.704 L72.120 118.704 L73.940 118.704 L75.760 118.704 L77.580 118.704 L79.400 118.704 L81.220 118.704 L83.040 118.704 L84.860 118.704 L86.680 118.704 L88.500 118.704 L90.320 118.704 L92.140 118.704 L93.960 118.704 L95.780 118.704 L97.600 118.704 L99.420 118.704 L101.240 118.704 L103.060 118.704 L104.880 118.704 L106.700 118.704 L108.520 118.704 L110.340 118.704 L112.160 118.704 L113.980 118.704 L115.800 118.704 L117.620 118.704 L119.440 118.704 L121.260 118.704 L123.080 118.704 L124.900 118.704 L126.720 118.704 L128.540 118.704 L130.360 118.704 L132.180 118.704 L134.000 118.704 L135.820 118.704 L137.640 118.704 L139.460 118.704 L141.280 118.704 L143.100 118.704 L144.920 118.704 L146.740 118.704 L148.560 118.704 L150.380 118.704 L152.200 118.704 L154.020 118.704 L155.840 118.704 L157.660 118.704 L159.480 118.704 L161.300 118.704 L163.120 118.704 L164.940 118.704 L166.760 118.704 L168.580 118.704 L170.400 118.704 L172.220 118.704 L174.040 118.704 L175.860 118.704 L177.680 118.704 L179.500 118.704 L181.320 118.704 L183.140 118.704 L184.960 118.704 L186.780 118.704 L188.600 118.704 L190.420 118.704 L192.240 118.704 L194.060 118.704 L195.880 118.704 L197.700 118.704 L199.520 118.704 L201.340 118.704 L203.160 118.704 L204.980 118.704 L206.800 118.704 L208.620 118.704 L210.440 118.704 L212.260 118.704 L214.080 118.704 L215.900 118.704 L217.720 118.704 L219.540 118.704 L221.360 118.704 L223.180 118.704 L225.000 118.704 L226.820 118.704 L228.640 118.704 L230.460 118.704 L232.280 118.704 L234.100 118.704 L235.920 118.704 L237.740 118.704 L239.560 118.704 L241.380 118.704 L243.200 118.704 L245.020 118.704 L246.840 118.704 L248.660 118.704 L250.480 118.704 L252.300 118.704 L254.120 118.704 L255.940 118.704 L257.760 118.704 L259.580 118.704 L261.400 118.704 L263.220 118.704 L265.040 118.704 L266.860 118.704 L268.680 118.704 L270.500 118.704 L272.320 118.704 L274.140 118.704 L275.960 118.704 L277.780 118.704 L279.600 118.704 L281.420 118.704 L283.240 118.704 L285.060 118.704 L286.880 118.704 L288.700 118.704 L290.520 118.704 L292.340 118.704 L294.160 118.704 L295.980 118.704 L297.800 118.704 L299.620 118.704 L301.440 118.704 L303.260 118.704 L305.080 118.704 L306.900 118.704 L308.720 118.704 L310.540 118.704 L312.360 118.704 L314.180 118.704 L316.000 118.704\" class=\"dash\" fill=\"none\"/><circle cx=\"122.625\" cy=\"77.22222222222223\" r=\"4\" class=\"head\"/><circle cx=\"236.375\" cy=\"77.22222222222223\" r=\"4\" class=\"head\"/><circle cx=\"179.5\" cy=\"97.96296296296296\" r=\"4\" class=\"head\"/><text x=\"300\" y=\"72\" text-anchor=\"middle\">k=1</text><text x=\"300\" y=\"92\" text-anchor=\"middle\">k=0</text><text x=\"300\" y=\"114\" text-anchor=\"middle\">k=−1</text>"
  ],
  [
   "Exactly one root in an open interval",
   "Sign change in an interval",
   "math_math-alg-quad-cross",
   "f(x)=x²−1, interval [0,2]; one real crossing inside.",
   "What guarantees exactly one simple root in (0,2)?",
   "<line x1=\"43\" y1=\"96.48148148148148\" x2=\"316\" y2=\"96.48148148148148\"/><path d=\"M 309.86 99.84 L 316 96.48148148148148 L 309.86 93.13\" fill=\"none\"/><text x=\"328\" y=\"100.48148148148148\" text-anchor=\"middle\">x</text><line x1=\"74.5\" y1=\"125\" x2=\"74.5\" y2=\"15\"/><path d=\"M 77.86 21.14 L 74.5 15 L 71.14 21.14\" fill=\"none\"/><text x=\"84.5\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"179.50000000000003\" y1=\"93.48148148148148\" x2=\"179.50000000000003\" y2=\"99.48148148148148\"/><text x=\"179.50000000000003\" y=\"111.48148148148148\" text-anchor=\"middle\">1</text><line x1=\"284.5\" y1=\"93.48148148148148\" x2=\"284.5\" y2=\"99.48148148148148\"/><text x=\"284.5\" y=\"111.48148148148148\" text-anchor=\"middle\">2</text><path d=\"M74.500 116.852 L75.900 116.848 L77.300 116.837 L78.700 116.819 L80.100 116.794 L81.500 116.761 L82.900 116.721 L84.300 116.674 L85.700 116.620 L87.100 116.559 L88.500 116.490 L89.900 116.414 L91.300 116.330 L92.700 116.240 L94.100 116.142 L95.500 116.037 L96.900 115.925 L98.300 115.805 L99.700 115.679 L101.100 115.545 L102.500 115.403 L103.900 115.255 L105.300 115.099 L106.700 114.936 L108.100 114.766 L109.500 114.588 L110.900 114.404 L112.300 114.212 L113.700 114.013 L115.100 113.806 L116.500 113.593 L117.900 113.372 L119.300 113.144 L120.700 112.908 L122.100 112.666 L123.500 112.416 L124.900 112.159 L126.300 111.894 L127.700 111.623 L129.100 111.344 L130.500 111.058 L131.900 110.764 L133.300 110.464 L134.700 110.156 L136.100 109.841 L137.500 109.519 L138.900 109.189 L140.300 108.852 L141.700 108.508 L143.100 108.157 L144.500 107.798 L145.900 107.433 L147.300 107.060 L148.700 106.679 L150.100 106.292 L151.500 105.897 L152.900 105.495 L154.300 105.086 L155.700 104.669 L157.100 104.246 L158.500 103.815 L159.900 103.377 L161.300 102.931 L162.700 102.479 L164.100 102.019 L165.500 101.551 L166.900 101.077 L168.300 100.595 L169.700 100.107 L171.100 99.610 L172.500 99.107 L173.900 98.596 L175.300 98.079 L176.700 97.553 L178.100 97.021 L179.500 96.481 L180.900 95.935 L182.300 95.381 L183.700 94.819 L185.100 94.251 L186.500 93.675 L187.900 93.092 L189.300 92.502 L190.700 91.904 L192.100 91.299 L193.500 90.687 L194.900 90.068 L196.300 89.441 L197.700 88.808 L199.100 88.167 L200.500 87.519 L201.900 86.863 L203.300 86.200 L204.700 85.530 L206.100 84.853 L207.500 84.169 L208.900 83.477 L210.300 82.778 L211.700 82.072 L213.100 81.359 L214.500 80.638 L215.900 79.910 L217.300 79.175 L218.700 78.432 L220.100 77.683 L221.500 76.926 L222.900 76.162 L224.300 75.390 L225.700 74.612 L227.100 73.826 L228.500 73.033 L229.900 72.233 L231.300 71.425 L232.700 70.610 L234.100 69.788 L235.500 68.959 L236.900 68.122 L238.300 67.279 L239.700 66.427 L241.100 65.569 L242.500 64.704 L243.900 63.831 L245.300 62.951 L246.700 62.064 L248.100 61.169 L249.500 60.267 L250.900 59.359 L252.300 58.442 L253.700 57.519 L255.100 56.588 L256.500 55.650 L257.900 54.705 L259.300 53.753 L260.700 52.793 L262.100 51.826 L263.500 50.852 L264.900 49.870 L266.300 48.882 L267.700 47.886 L269.100 46.883 L270.500 45.872 L271.900 44.855 L273.300 43.830 L274.700 42.798 L276.100 41.759 L277.500 40.712 L278.900 39.658 L280.300 38.597 L281.700 37.529 L283.100 36.453 L284.500 35.370\" class=\"accent\" fill=\"none\"/><circle cx=\"74.5\" cy=\"116.85185185185185\" r=\"4\" class=\"head\"/><circle cx=\"284.5\" cy=\"35.37037037037037\" r=\"4\" class=\"head\"/><circle cx=\"179.50000000000003\" cy=\"96.48148148148148\" r=\"4\" class=\"head\"/><text x=\"95\" y=\"139\" text-anchor=\"middle\">f(0)&lt;0</text><text x=\"266\" y=\"27\" text-anchor=\"middle\">f(2)&gt;0</text>"
  ]
 ],
 "Matrices and determinants": [
  [
   "Order compatibility for a matrix equation",
   "2×3 times 3×2 gives 2×2",
   "math_math-alg-mat-order",
   "The matching inner size is three; result dimensions two by two.",
   "What would be the size of AB if A were 2×3 and B were 3×2?",
   "<rect x=\"15\" y=\"45\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"28.0\" y=\"63.0\" text-anchor=\"middle\">a</text><rect x=\"43\" y=\"45\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"56.0\" y=\"63.0\" text-anchor=\"middle\">b</text><rect x=\"71\" y=\"45\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"84.0\" y=\"63.0\" text-anchor=\"middle\">c</text><rect x=\"15\" y=\"73\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"28.0\" y=\"91.0\" text-anchor=\"middle\">d</text><rect x=\"43\" y=\"73\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"56.0\" y=\"91.0\" text-anchor=\"middle\">e</text><rect x=\"71\" y=\"73\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"84.0\" y=\"91.0\" text-anchor=\"middle\">f</text><text x=\"111\" y=\"77\" text-anchor=\"middle\">×</text><rect x=\"123\" y=\"31\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"136.0\" y=\"49.0\" text-anchor=\"middle\">u</text><rect x=\"151\" y=\"31\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"164.0\" y=\"49.0\" text-anchor=\"middle\">v</text><rect x=\"123\" y=\"59\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"136.0\" y=\"77.0\" text-anchor=\"middle\">w</text><rect x=\"151\" y=\"59\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"164.0\" y=\"77.0\" text-anchor=\"middle\">x</text><rect x=\"123\" y=\"87\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"136.0\" y=\"105.0\" text-anchor=\"middle\">y</text><rect x=\"151\" y=\"87\" width=\"26\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"164.0\" y=\"105.0\" text-anchor=\"middle\">z</text><text x=\"193\" y=\"77\" text-anchor=\"middle\">=</text><rect x=\"216\" y=\"45\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"232.5\" y=\"66.5\" text-anchor=\"middle\">•</text><rect x=\"251\" y=\"45\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"267.5\" y=\"66.5\" text-anchor=\"middle\">•</text><rect x=\"216\" y=\"80\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"232.5\" y=\"101.5\" text-anchor=\"middle\">•</text><rect x=\"251\" y=\"80\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"267.5\" y=\"101.5\" text-anchor=\"middle\">•</text><text x=\"55\" y=\"120\" text-anchor=\"middle\">2×3</text><text x=\"150\" y=\"139\" text-anchor=\"middle\">3×2</text><text x=\"249\" y=\"129\" text-anchor=\"middle\">2×2</text>"
  ],
  [
   "Entry-by-entry multiplication identity",
   "Highlighted row and column build entry (1,2)",
   "math_math-alg-mat-entry",
   "Row 1 dot column 2: 1×6+2×8=22.",
   "What is entry (1,2) in the product?",
   "<rect x=\"22\" y=\"38\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-warn\"/><text x=\"38.5\" y=\"59.5\" text-anchor=\"middle\">1</text><rect x=\"57\" y=\"38\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-warn\"/><text x=\"73.5\" y=\"59.5\" text-anchor=\"middle\">2</text><rect x=\"22\" y=\"73\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"38.5\" y=\"94.5\" text-anchor=\"middle\">3</text><rect x=\"57\" y=\"73\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"73.5\" y=\"94.5\" text-anchor=\"middle\">4</text><text x=\"108\" y=\"76\" text-anchor=\"middle\">×</text><rect x=\"130\" y=\"38\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"146.5\" y=\"59.5\" text-anchor=\"middle\">5</text><rect x=\"165\" y=\"38\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-warn\"/><text x=\"181.5\" y=\"59.5\" text-anchor=\"middle\">6</text><rect x=\"130\" y=\"73\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"146.5\" y=\"94.5\" text-anchor=\"middle\">7</text><rect x=\"165\" y=\"73\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-warn\"/><text x=\"181.5\" y=\"94.5\" text-anchor=\"middle\">8</text><text x=\"218\" y=\"76\" text-anchor=\"middle\">=</text><rect x=\"241\" y=\"38\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"257.5\" y=\"59.5\" text-anchor=\"middle\">•</text><rect x=\"276\" y=\"38\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-warn\"/><text x=\"292.5\" y=\"59.5\" text-anchor=\"middle\">22</text><rect x=\"241\" y=\"73\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"257.5\" y=\"94.5\" text-anchor=\"middle\">•</text><rect x=\"276\" y=\"73\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"292.5\" y=\"94.5\" text-anchor=\"middle\">•</text><text x=\"170\" y=\"139\" text-anchor=\"middle\">row 1 · column 2</text>"
  ],
  [
   "Unique symmetric and skew-symmetric split",
   "Sum of two structured matrices",
   "math_math-alg-mat-split",
   "Symmetric entries match across diagonal; skew entries negate.",
   "What must the diagonal entries of a real skew-symmetric matrix be?",
   "<rect x=\"12\" y=\"47\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"29.0\" y=\"69.0\" text-anchor=\"middle\">1</text><rect x=\"48\" y=\"47\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"65.0\" y=\"69.0\" text-anchor=\"middle\">5</text><rect x=\"12\" y=\"83\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"29.0\" y=\"105.0\" text-anchor=\"middle\">−1</text><rect x=\"48\" y=\"83\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"65.0\" y=\"105.0\" text-anchor=\"middle\">2</text><text x=\"94\" y=\"82\" text-anchor=\"middle\">=</text><rect x=\"107\" y=\"47\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"124.0\" y=\"69.0\" text-anchor=\"middle\">1</text><rect x=\"143\" y=\"47\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-warn\"/><text x=\"160.0\" y=\"69.0\" text-anchor=\"middle\">2</text><rect x=\"107\" y=\"83\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-warn\"/><text x=\"124.0\" y=\"105.0\" text-anchor=\"middle\">2</text><rect x=\"143\" y=\"83\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"160.0\" y=\"105.0\" text-anchor=\"middle\">2</text><text x=\"190\" y=\"82\" text-anchor=\"middle\">+</text><rect x=\"205\" y=\"47\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"222.0\" y=\"69.0\" text-anchor=\"middle\">0</text><rect x=\"241\" y=\"47\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-warn\"/><text x=\"258.0\" y=\"69.0\" text-anchor=\"middle\">3</text><rect x=\"205\" y=\"83\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-warn\"/><text x=\"222.0\" y=\"105.0\" text-anchor=\"middle\">−3</text><rect x=\"241\" y=\"83\" width=\"34\" height=\"34\" rx=\"2\" class=\"fill-soft\"/><text x=\"258.0\" y=\"105.0\" text-anchor=\"middle\">0</text><text x=\"46\" y=\"138\" text-anchor=\"middle\">A</text><text x=\"143\" y=\"138\" text-anchor=\"middle\">S</text><text x=\"240\" y=\"138\" text-anchor=\"middle\">K</text>"
  ],
  [
   "Factor a common scalar one row at a time",
   "Three row scale factors",
   "math_math-alg-mat-scale",
   "Each row contributes one factor k; total k³.",
   "How does det A scale when all rows of a 3×3 matrix are multiplied by k?",
   "<rect x=\"30\" y=\"23\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.5\" y=\"44.5\" text-anchor=\"middle\">a</text><rect x=\"65\" y=\"23\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"81.5\" y=\"44.5\" text-anchor=\"middle\">b</text><rect x=\"100\" y=\"23\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"116.5\" y=\"44.5\" text-anchor=\"middle\">c</text><rect x=\"30\" y=\"58\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.5\" y=\"79.5\" text-anchor=\"middle\">d</text><rect x=\"65\" y=\"58\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"81.5\" y=\"79.5\" text-anchor=\"middle\">e</text><rect x=\"100\" y=\"58\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"116.5\" y=\"79.5\" text-anchor=\"middle\">f</text><rect x=\"30\" y=\"93\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.5\" y=\"114.5\" text-anchor=\"middle\">g</text><rect x=\"65\" y=\"93\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"81.5\" y=\"114.5\" text-anchor=\"middle\">h</text><rect x=\"100\" y=\"93\" width=\"33\" height=\"33\" rx=\"2\" class=\"fill-soft\"/><text x=\"116.5\" y=\"114.5\" text-anchor=\"middle\">i</text><text x=\"15\" y=\"44\" text-anchor=\"middle\">k</text><text x=\"15\" y=\"79\" text-anchor=\"middle\">k</text><text x=\"15\" y=\"114\" text-anchor=\"middle\">k</text><line x1=\"145\" y1=\"76\" x2=\"185\" y2=\"76\" class=\"accent\"/><path d=\"M 178.86 79.36 L 185 76 L 178.86 72.64\" class=\"accent\" fill=\"none\"/><rect x=\"200\" y=\"41\" width=\"119\" height=\"68\" rx=\"5\" class=\"fill-warn\"/><text x=\"260\" y=\"67\" text-anchor=\"middle\">k³ · det A</text><text x=\"260\" y=\"91\" text-anchor=\"middle\">3 factors</text>"
  ],
  [
   "Adjugate for a two-by-two matrix",
   "Swap diagonal, negate off-diagonal",
   "math_math-alg-mat-adj",
   "For A=[[a,b],[c,d]], adj(A)=[[d,−b],[−c,a]].",
   "What happens to the off-diagonal signs in a 2×2 adjugate?",
   "<rect x=\"38\" y=\"34\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-warn\"/><text x=\"58.5\" y=\"59.5\" text-anchor=\"middle\">a</text><rect x=\"81\" y=\"34\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-soft\"/><text x=\"101.5\" y=\"59.5\" text-anchor=\"middle\">b</text><rect x=\"38\" y=\"77\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-soft\"/><text x=\"58.5\" y=\"102.5\" text-anchor=\"middle\">c</text><rect x=\"81\" y=\"77\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-warn\"/><text x=\"101.5\" y=\"102.5\" text-anchor=\"middle\">d</text><line x1=\"135\" y1=\"76\" x2=\"199\" y2=\"76\" class=\"accent\"/><path d=\"M 192.86 79.36 L 199 76 L 192.86 72.64\" class=\"accent\" fill=\"none\"/><rect x=\"213\" y=\"34\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-warn\"/><text x=\"233.5\" y=\"59.5\" text-anchor=\"middle\">d</text><rect x=\"256\" y=\"34\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-soft\"/><text x=\"276.5\" y=\"59.5\" text-anchor=\"middle\">−b</text><rect x=\"213\" y=\"77\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-soft\"/><text x=\"233.5\" y=\"102.5\" text-anchor=\"middle\">−c</text><rect x=\"256\" y=\"77\" width=\"41\" height=\"41\" rx=\"2\" class=\"fill-warn\"/><text x=\"276.5\" y=\"102.5\" text-anchor=\"middle\">a</text><text x=\"170\" y=\"146\" text-anchor=\"middle\">diagonal swapped; off-diagonal negated</text>"
  ],
  [
   "Block triangular determinant",
   "Two diagonal blocks control determinant",
   "math_math-alg-mat-block",
   "For a block upper triangular matrix, off-diagonal B does not affect determinant.",
   "Which blocks determine the determinant?",
   "<rect x=\"47\" y=\"28\" width=\"51\" height=\"51\" rx=\"2\" class=\"fill-warn\"/><text x=\"72.5\" y=\"58.5\" text-anchor=\"middle\">A</text><rect x=\"100\" y=\"28\" width=\"51\" height=\"51\" rx=\"2\" class=\"fill-soft\"/><text x=\"125.5\" y=\"58.5\" text-anchor=\"middle\">B</text><rect x=\"47\" y=\"81\" width=\"51\" height=\"51\" rx=\"2\" class=\"fill-soft\"/><text x=\"72.5\" y=\"111.5\" text-anchor=\"middle\">0</text><rect x=\"100\" y=\"81\" width=\"51\" height=\"51\" rx=\"2\" class=\"fill-warn\"/><text x=\"125.5\" y=\"111.5\" text-anchor=\"middle\">D</text><line x1=\"173\" y1=\"80\" x2=\"212\" y2=\"80\" class=\"accent\"/><path d=\"M 205.86 83.36 L 212 80 L 205.86 76.64\" class=\"accent\" fill=\"none\"/><rect x=\"219\" y=\"50\" width=\"102\" height=\"55\" rx=\"5\" class=\"fill-warn\"/><text x=\"270\" y=\"81\" text-anchor=\"middle\">det A · det D</text>"
  ]
 ],
 "Permutations and combinations": [
  [
   "Adjacent pair by subtraction",
   "Collapse A and B into a movable block",
   "math_math-alg-pnc-block",
   "A and B together make one block with two internal orders.",
   "Why does the block contribute a factor 2?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">Example: one arrangement</text><rect x=\"20\" y=\"39\" width=\"40\" height=\"39\" rx=\"2\" class=\"fill-soft\"/><text x=\"40\" y=\"64\" text-anchor=\"middle\">C</text><rect x=\"65\" y=\"39\" width=\"40\" height=\"39\" rx=\"2\" class=\"fill-warn\"/><text x=\"85\" y=\"64\" text-anchor=\"middle\">A</text><rect x=\"107\" y=\"39\" width=\"40\" height=\"39\" rx=\"2\" class=\"fill-warn\"/><text x=\"127\" y=\"64\" text-anchor=\"middle\">B</text><rect x=\"153\" y=\"39\" width=\"40\" height=\"39\" rx=\"2\" class=\"fill-soft\"/><text x=\"173\" y=\"64\" text-anchor=\"middle\">D</text><rect x=\"198\" y=\"39\" width=\"40\" height=\"39\" rx=\"2\" class=\"fill-soft\"/><text x=\"218\" y=\"64\" text-anchor=\"middle\">E</text><rect x=\"243\" y=\"39\" width=\"40\" height=\"39\" rx=\"2\" class=\"fill-soft\"/><text x=\"263\" y=\"64\" text-anchor=\"middle\">F</text><path d=\"M65 83 L65 94 L147 94 L147 83\" class=\"accent\" fill=\"none\"/><text x=\"106\" y=\"111\" text-anchor=\"middle\">AB or BA</text><text x=\"170\" y=\"147\" text-anchor=\"middle\">5 units × 2 internal orders</text>"
  ],
  [
   "Gaps with distinct separators",
   "Five gaps around four distinct boys",
   "math_math-alg-pnc-gaps",
   "Choose three distinct gaps for three girls to avoid adjacency.",
   "How many gaps exist around four boys?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">Five insertion gaps</text><circle cx=\"24\" cy=\"82\" r=\"7\" class=\"head\"/><text x=\"24\" y=\"107\" text-anchor=\"middle\">g1</text><circle cx=\"97\" cy=\"82\" r=\"7\" class=\"head\"/><text x=\"97\" y=\"107\" text-anchor=\"middle\">g2</text><circle cx=\"170\" cy=\"82\" r=\"7\" class=\"head\"/><text x=\"170\" y=\"107\" text-anchor=\"middle\">g3</text><circle cx=\"243\" cy=\"82\" r=\"7\" class=\"head\"/><text x=\"243\" y=\"107\" text-anchor=\"middle\">g4</text><circle cx=\"316\" cy=\"82\" r=\"7\" class=\"head\"/><text x=\"316\" y=\"107\" text-anchor=\"middle\">g5</text><rect x=\"41\" y=\"59\" width=\"40\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"61\" y=\"85\" text-anchor=\"middle\">B1</text><rect x=\"114\" y=\"59\" width=\"40\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"134\" y=\"85\" text-anchor=\"middle\">B2</text><rect x=\"187\" y=\"59\" width=\"40\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"207\" y=\"85\" text-anchor=\"middle\">B3</text><rect x=\"260\" y=\"59\" width=\"40\" height=\"44\" rx=\"5\" class=\"fill-soft\"/><text x=\"280\" y=\"85\" text-anchor=\"middle\">B4</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">Choose 3 gaps; arrange 3 girls</text>"
  ],
  [
   "No adjacent selection on a line",
   "Compress separated positions",
   "math_math-alg-pnc-compress",
   "Selecting 2,4,7 from 7 maps to 2,3,5 from 5.",
   "What reduced universe size is used for n=7, r=3?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">Original positions</text><rect x=\"18\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-soft\"/><text x=\"37\" y=\"51\" text-anchor=\"middle\">1</text><rect x=\"62\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-warn\"/><text x=\"81\" y=\"51\" text-anchor=\"middle\">2</text><rect x=\"106\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-soft\"/><text x=\"125\" y=\"51\" text-anchor=\"middle\">3</text><rect x=\"150\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-warn\"/><text x=\"169\" y=\"51\" text-anchor=\"middle\">4</text><rect x=\"194\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-soft\"/><text x=\"213\" y=\"51\" text-anchor=\"middle\">5</text><rect x=\"238\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-soft\"/><text x=\"257\" y=\"51\" text-anchor=\"middle\">6</text><rect x=\"282\" y=\"31\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-warn\"/><text x=\"301\" y=\"51\" text-anchor=\"middle\">7</text><line x1=\"170\" y1=\"65\" x2=\"170\" y2=\"89\" class=\"accent\"/><path d=\"M 166.64 82.86 L 170 89 L 173.36 82.86\" class=\"accent\" fill=\"none\"/><rect x=\"62\" y=\"96\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-soft\"/><text x=\"81\" y=\"116\" text-anchor=\"middle\">1</text><rect x=\"106\" y=\"96\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-warn\"/><text x=\"125\" y=\"116\" text-anchor=\"middle\">2</text><rect x=\"150\" y=\"96\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-warn\"/><text x=\"169\" y=\"116\" text-anchor=\"middle\">3</text><rect x=\"194\" y=\"96\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-soft\"/><text x=\"213\" y=\"116\" text-anchor=\"middle\">4</text><rect x=\"238\" y=\"96\" width=\"39\" height=\"30\" rx=\"2\" class=\"fill-warn\"/><text x=\"257\" y=\"116\" text-anchor=\"middle\">5</text><text x=\"170\" y=\"151\" text-anchor=\"middle\">Subtract 0,1,2 from chosen indices</text>"
  ],
  [
   "No adjacent selection on a circle",
   "Hexagon: edges excluded",
   "math_math-alg-pnc-hex",
   "Highlighted opposite vertices are valid; adjacent edges invalid.",
   "How many unordered pairs of the six vertices are nonadjacent?",
   "<path d=\"M229.000 77.000 L199.500 128.095 L140.500 128.095 L111.000 77.000 L140.500 25.905 L199.500 25.905 L229.000 77.000\" fill=\"none\"/><circle cx=\"229.0\" cy=\"77.0\" r=\"6\" class=\"head\"/><circle cx=\"199.5\" cy=\"128.09549882328187\" r=\"6\" class=\"head-ink\"/><circle cx=\"140.5\" cy=\"128.0954988232819\" r=\"6\" class=\"head-ink\"/><circle cx=\"111.0\" cy=\"77.00000000000001\" r=\"6\" class=\"head\"/><circle cx=\"140.49999999999997\" cy=\"25.904501176718135\" r=\"6\" class=\"head-ink\"/><circle cx=\"199.5\" cy=\"25.90450117671812\" r=\"6\" class=\"head-ink\"/><line x1=\"111\" y1=\"77\" x2=\"229\" y2=\"77\" class=\"accent-dash\"/><text x=\"83\" y=\"82\" text-anchor=\"middle\">valid</text><text x=\"252\" y=\"82\" text-anchor=\"middle\">pair</text><text x=\"170\" y=\"154\" text-anchor=\"middle\">15 total − 6 edges = 9</text>"
  ],
  [
   "Stars and bars after lower bounds",
   "Distribute 5 identical stars to 3 boxes",
   "math_math-alg-pnc-stars",
   "One row of five stars and two separators gives counts (2,1,2).",
   "How many symbol positions are chosen for the 2 bars?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">One distribution</text><text x=\"32\" y=\"72\" text-anchor=\"middle\">★</text><text x=\"78\" y=\"72\" text-anchor=\"middle\">★</text><text x=\"124\" y=\"72\" text-anchor=\"middle\">│</text><text x=\"170\" y=\"72\" text-anchor=\"middle\">★</text><text x=\"216\" y=\"72\" text-anchor=\"middle\">│</text><text x=\"262\" y=\"72\" text-anchor=\"middle\">★</text><text x=\"308\" y=\"72\" text-anchor=\"middle\">★</text><path d=\"M15 90 L15 103 L105 103 L105 90\" class=\"accent\" fill=\"none\"/><path d=\"M150 90 L150 103 L190 103 L190 90\" class=\"accent\" fill=\"none\"/><path d=\"M235 90 L235 103 L325 103 L325 90\" class=\"accent\" fill=\"none\"/><text x=\"60\" y=\"121\" text-anchor=\"middle\">2</text><text x=\"170\" y=\"121\" text-anchor=\"middle\">1</text><text x=\"280\" y=\"121\" text-anchor=\"middle\">2</text><text x=\"170\" y=\"151\" text-anchor=\"middle\">C(7,2) arrangements</text>"
  ],
  [
   "Extension · Lattice paths and forbidden cell",
   "Right-up route through a marked cell",
   "math_math-alg-pnc-lattice",
   "Path through (1,1) splits into two independent monotone subpaths.",
   "How many paths from (0,0) to (3,2) pass through (1,1)?",
   "<line x1=\"72\" y1=\"123\" x2=\"72\" y2=\"23\" class=\"gridline\"/><line x1=\"132\" y1=\"123\" x2=\"132\" y2=\"23\" class=\"gridline\"/><line x1=\"192\" y1=\"123\" x2=\"192\" y2=\"23\" class=\"gridline\"/><line x1=\"252\" y1=\"123\" x2=\"252\" y2=\"23\" class=\"gridline\"/><line x1=\"72\" y1=\"123\" x2=\"252\" y2=\"123\" class=\"gridline\"/><line x1=\"72\" y1=\"73\" x2=\"252\" y2=\"73\" class=\"gridline\"/><line x1=\"72\" y1=\"23\" x2=\"252\" y2=\"23\" class=\"gridline\"/><path d=\"M72.000 123.000 L132.000 123.000 L132.000 73.000 L192.000 73.000 L252.000 73.000 L252.000 23.000\" class=\"accent\" fill=\"none\"/><circle cx=\"132\" cy=\"73\" r=\"5\" class=\"head\"/><text x=\"41\" y=\"129\" text-anchor=\"middle\">(0,0)</text><text x=\"132\" y=\"63\" text-anchor=\"middle\">(1,1)</text><text x=\"282\" y=\"25\" text-anchor=\"middle\">(3,2)</text><text x=\"170\" y=\"153\" text-anchor=\"middle\">2 × 3 = 6 paths</text>"
  ],
  [
   "Lexicographic rank with repeated letters",
   "Lexicographic blocks before BANANA",
   "math_qa-rank",
   "Smaller available prefix se complete permutation blocks count hote hain.",
   "Why do we divide by the factorial of repeated letters?",
   "<rect x=\"10\" y=\"12\" width=\"320\" height=\"30\" rx=\"4\" class=\"fill-soft\"/><text x=\"170\" y=\"31\" text-anchor=\"middle\">BANANA — count earlier prefixes</text><rect x=\"10\" y=\"58\" width=\"102\" height=\"56\" rx=\"4\" class=\"fill-warn\"/><text x=\"61\" y=\"78\" text-anchor=\"middle\">A…</text><text x=\"61\" y=\"98\" text-anchor=\"middle\">30 words</text><rect x=\"119\" y=\"58\" width=\"102\" height=\"56\" rx=\"4\" class=\"fill-warn\"/><text x=\"170\" y=\"78\" text-anchor=\"middle\">BAA…</text><text x=\"170\" y=\"98\" text-anchor=\"middle\">3 words</text><rect x=\"228\" y=\"58\" width=\"102\" height=\"56\" rx=\"4\" class=\"fill-warn\"/><text x=\"279\" y=\"78\" text-anchor=\"middle\">BANAA…</text><text x=\"279\" y=\"98\" text-anchor=\"middle\">1 word</text><rect x=\"62\" y=\"126\" width=\"216\" height=\"28\" rx=\"4\" class=\"fill-soft\"/><text x=\"170\" y=\"144\" text-anchor=\"middle\">30 + 3 + 1 + 1 = 35</text>"
  ],
  [
   "Digit divisibility filters before permutations",
   "Choose the last digit first",
   "math_qa-digit-filter",
   "Units condition aur sum modulo 3 ko combine karne se cases disjoint bante hain.",
   "What two divisibility tests must both hold for a multiple of 6?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">Divisible by 6 = even AND digit sum ≡ 0</text><rect x=\"20\" y=\"43\" width=\"96\" height=\"72\" rx=\"4\" class=\"fill-soft\"/><text x=\"68\" y=\"65\" text-anchor=\"middle\">Units 0</text><text x=\"68\" y=\"88\" text-anchor=\"middle\">8 valid</text><text x=\"68\" y=\"102\" text-anchor=\"middle\">numbers</text><rect x=\"122\" y=\"43\" width=\"96\" height=\"72\" rx=\"4\" class=\"fill-soft\"/><text x=\"170\" y=\"65\" text-anchor=\"middle\">Units 2</text><text x=\"170\" y=\"88\" text-anchor=\"middle\">6 valid</text><text x=\"170\" y=\"102\" text-anchor=\"middle\">numbers</text><rect x=\"224\" y=\"43\" width=\"96\" height=\"72\" rx=\"4\" class=\"fill-soft\"/><text x=\"272\" y=\"65\" text-anchor=\"middle\">Units 4</text><text x=\"272\" y=\"88\" text-anchor=\"middle\">6 valid</text><text x=\"272\" y=\"102\" text-anchor=\"middle\">numbers</text><text x=\"170\" y=\"143\" text-anchor=\"middle\">Leading-zero cases excluded: total 20</text>"
  ]
 ],
 "Binomial theorem": [
  [
   "Consecutive binomial coefficient ratio",
   "Pascal row n=6",
   "math_math-alg-bin-ratio",
   "The ratio crosses one at the centre, giving peak coefficient 20.",
   "Which binomial coefficient in row six is greatest?",
   "<rect x=\"19\" y=\"81\" width=\"37\" height=\"2\" rx=\"1\" class=\"fill-soft\"/><text x=\"37\" y=\"74\" text-anchor=\"middle\">1</text><text x=\"37\" y=\"102\" text-anchor=\"middle\">0</text><rect x=\"63\" y=\"71\" width=\"37\" height=\"12\" rx=\"1\" class=\"fill-soft\"/><text x=\"81\" y=\"64\" text-anchor=\"middle\">6</text><text x=\"81\" y=\"102\" text-anchor=\"middle\">1</text><rect x=\"107\" y=\"53\" width=\"37\" height=\"30\" rx=\"1\" class=\"fill-soft\"/><text x=\"125\" y=\"46\" text-anchor=\"middle\">15</text><text x=\"125\" y=\"102\" text-anchor=\"middle\">2</text><rect x=\"151\" y=\"43\" width=\"37\" height=\"40\" rx=\"1\" class=\"fill-warn\"/><text x=\"169\" y=\"36\" text-anchor=\"middle\">20</text><text x=\"169\" y=\"102\" text-anchor=\"middle\">3</text><rect x=\"195\" y=\"53\" width=\"37\" height=\"30\" rx=\"1\" class=\"fill-soft\"/><text x=\"213\" y=\"46\" text-anchor=\"middle\">15</text><text x=\"213\" y=\"102\" text-anchor=\"middle\">4</text><rect x=\"239\" y=\"71\" width=\"37\" height=\"12\" rx=\"1\" class=\"fill-soft\"/><text x=\"257\" y=\"64\" text-anchor=\"middle\">6</text><text x=\"257\" y=\"102\" text-anchor=\"middle\">5</text><rect x=\"283\" y=\"81\" width=\"37\" height=\"2\" rx=\"1\" class=\"fill-soft\"/><text x=\"301\" y=\"74\" text-anchor=\"middle\">1</text><text x=\"301\" y=\"102\" text-anchor=\"middle\">6</text><text x=\"170\" y=\"20\" text-anchor=\"middle\">C(6,r)</text><text x=\"170\" y=\"130\" text-anchor=\"middle\">r</text><line x1=\"17\" y1=\"83\" x2=\"325\" y2=\"83\"/>"
  ],
  [
   "Coefficient sum on a restricted parity",
   "Even and odd exponents alternate",
   "math_math-alg-bin-parity",
   "In row n=5, even coefficients total 16 and odd coefficients total 16.",
   "What does P(−1) subtract from P(1)?",
   "<rect x=\"16\" y=\"15.0\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"26.92857142857143\" text-anchor=\"middle\">r</text><rect x=\"119.33333333333333\" y=\"15.0\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"26.92857142857143\" text-anchor=\"middle\">Coefficient</text><rect x=\"222.66666666666666\" y=\"15.0\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"26.92857142857143\" text-anchor=\"middle\">Parity</text><rect x=\"16\" y=\"32.85714285714286\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"44.785714285714285\" text-anchor=\"middle\">0</text><rect x=\"119.33333333333333\" y=\"32.85714285714286\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"44.785714285714285\" text-anchor=\"middle\">1</text><rect x=\"222.66666666666666\" y=\"32.85714285714286\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-warn\"/><text x=\"273.3333333333333\" y=\"44.785714285714285\" text-anchor=\"middle\">even</text><rect x=\"16\" y=\"50.714285714285715\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"62.642857142857146\" text-anchor=\"middle\">1</text><rect x=\"119.33333333333333\" y=\"50.714285714285715\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"62.642857142857146\" text-anchor=\"middle\">5</text><rect x=\"222.66666666666666\" y=\"50.714285714285715\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"62.642857142857146\" text-anchor=\"middle\">odd</text><rect x=\"16\" y=\"68.57142857142857\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"80.5\" text-anchor=\"middle\">2</text><rect x=\"119.33333333333333\" y=\"68.57142857142857\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"80.5\" text-anchor=\"middle\">10</text><rect x=\"222.66666666666666\" y=\"68.57142857142857\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-warn\"/><text x=\"273.3333333333333\" y=\"80.5\" text-anchor=\"middle\">even</text><rect x=\"16\" y=\"86.42857142857143\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"98.35714285714286\" text-anchor=\"middle\">3</text><rect x=\"119.33333333333333\" y=\"86.42857142857143\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"98.35714285714286\" text-anchor=\"middle\">10</text><rect x=\"222.66666666666666\" y=\"86.42857142857143\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"98.35714285714286\" text-anchor=\"middle\">odd</text><rect x=\"16\" y=\"104.28571428571429\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"116.21428571428572\" text-anchor=\"middle\">4</text><rect x=\"119.33333333333333\" y=\"104.28571428571429\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"116.21428571428572\" text-anchor=\"middle\">5</text><rect x=\"222.66666666666666\" y=\"104.28571428571429\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-warn\"/><text x=\"273.3333333333333\" y=\"116.21428571428572\" text-anchor=\"middle\">even</text><rect x=\"16\" y=\"122.14285714285714\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"134.07142857142856\" text-anchor=\"middle\">5</text><rect x=\"119.33333333333333\" y=\"122.14285714285714\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"134.07142857142856\" text-anchor=\"middle\">1</text><rect x=\"222.66666666666666\" y=\"122.14285714285714\" width=\"101.33333333333333\" height=\"15.857142857142858\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"134.07142857142856\" text-anchor=\"middle\">odd</text><text x=\"170\" y=\"156\" text-anchor=\"middle\">E = O = 16</text>"
  ],
  [
   "Product coefficient via convolution",
   "Degree pairs that sum to three",
   "math_math-alg-bin-conv",
   "Degree 3 in (1+x)^4(1+x²)^3 arises only from (3,0) and (1,2).",
   "Which degree pairs contribute to x³?",
   "<rect x=\"16\" y=\"15\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"32.0\" text-anchor=\"middle\">deg P</text><rect x=\"119.33333333333333\" y=\"15\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"32.0\" text-anchor=\"middle\">deg Q</text><rect x=\"222.66666666666666\" y=\"15\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"32.0\" text-anchor=\"middle\">contribution</text><rect x=\"16\" y=\"43\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"60.0\" text-anchor=\"middle\">3</text><rect x=\"119.33333333333333\" y=\"43\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"60.0\" text-anchor=\"middle\">0</text><rect x=\"222.66666666666666\" y=\"43\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"60.0\" text-anchor=\"middle\">4×1</text><rect x=\"16\" y=\"71\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"88.0\" text-anchor=\"middle\">1</text><rect x=\"119.33333333333333\" y=\"71\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"88.0\" text-anchor=\"middle\">2</text><rect x=\"222.66666666666666\" y=\"71\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"88.0\" text-anchor=\"middle\">4×3</text><rect x=\"16\" y=\"99\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"116.0\" text-anchor=\"middle\">sum</text><rect x=\"119.33333333333333\" y=\"99\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"116.0\" text-anchor=\"middle\"></text><rect x=\"222.66666666666666\" y=\"99\" width=\"101.33333333333333\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"273.3333333333333\" y=\"116.0\" text-anchor=\"middle\">16</text>"
  ],
  [
   "General term when exponents have opposite sign",
   "Exponents in (x²+x⁻¹)^6",
   "math_math-alg-bin-exps",
   "Exponent decreases by 3 at each step; it vanishes at r=4.",
   "Which r gives a constant term?",
   "<rect x=\"16\" y=\"15.0\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"25.8125\" text-anchor=\"middle\">r</text><rect x=\"119.33333333333333\" y=\"15.0\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"25.8125\" text-anchor=\"middle\">Exponent</text><rect x=\"222.66666666666666\" y=\"15.0\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"25.8125\" text-anchor=\"middle\">Status</text><rect x=\"16\" y=\"30.625\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"41.4375\" text-anchor=\"middle\">0</text><rect x=\"119.33333333333333\" y=\"30.625\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"41.4375\" text-anchor=\"middle\">12</text><rect x=\"222.66666666666666\" y=\"30.625\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"41.4375\" text-anchor=\"middle\"></text><rect x=\"16\" y=\"46.25\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"57.0625\" text-anchor=\"middle\">1</text><rect x=\"119.33333333333333\" y=\"46.25\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"57.0625\" text-anchor=\"middle\">9</text><rect x=\"222.66666666666666\" y=\"46.25\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"57.0625\" text-anchor=\"middle\"></text><rect x=\"16\" y=\"61.875\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"72.6875\" text-anchor=\"middle\">2</text><rect x=\"119.33333333333333\" y=\"61.875\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"72.6875\" text-anchor=\"middle\">6</text><rect x=\"222.66666666666666\" y=\"61.875\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"72.6875\" text-anchor=\"middle\"></text><rect x=\"16\" y=\"77.5\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"88.3125\" text-anchor=\"middle\">3</text><rect x=\"119.33333333333333\" y=\"77.5\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"88.3125\" text-anchor=\"middle\">3</text><rect x=\"222.66666666666666\" y=\"77.5\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"88.3125\" text-anchor=\"middle\"></text><rect x=\"16\" y=\"93.125\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"103.9375\" text-anchor=\"middle\">4</text><rect x=\"119.33333333333333\" y=\"93.125\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-warn\"/><text x=\"170.0\" y=\"103.9375\" text-anchor=\"middle\">0</text><rect x=\"222.66666666666666\" y=\"93.125\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-warn\"/><text x=\"273.3333333333333\" y=\"103.9375\" text-anchor=\"middle\">constant</text><rect x=\"16\" y=\"108.75\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"119.5625\" text-anchor=\"middle\">5</text><rect x=\"119.33333333333333\" y=\"108.75\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"119.5625\" text-anchor=\"middle\">−3</text><rect x=\"222.66666666666666\" y=\"108.75\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"119.5625\" text-anchor=\"middle\"></text><rect x=\"16\" y=\"124.375\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"66.66666666666666\" y=\"135.1875\" text-anchor=\"middle\">6</text><rect x=\"119.33333333333333\" y=\"124.375\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"135.1875\" text-anchor=\"middle\">−6</text><rect x=\"222.66666666666666\" y=\"124.375\" width=\"101.33333333333333\" height=\"13.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"273.3333333333333\" y=\"135.1875\" text-anchor=\"middle\"></text>"
  ],
  [
   "Largest coefficient versus largest numerical term",
   "Weighted terms of (1+3)^4",
   "math_math-alg-bin-weight",
   "Numerical term maximum 108 at r=3.",
   "Why is the largest term not at r=2?",
   "<rect x=\"29\" y=\"129.08\" width=\"46\" height=\"2\" rx=\"2\" class=\"fill-soft\"/><text x=\"52\" y=\"120.08\" text-anchor=\"middle\">1</text><text x=\"52\" y=\"148\" text-anchor=\"middle\">0</text><rect x=\"91\" y=\"118.96\" width=\"46\" height=\"11.040000000000001\" rx=\"2\" class=\"fill-soft\"/><text x=\"114\" y=\"109.96\" text-anchor=\"middle\">12</text><text x=\"114\" y=\"148\" text-anchor=\"middle\">1</text><rect x=\"153\" y=\"80.32\" width=\"46\" height=\"49.68\" rx=\"2\" class=\"fill-soft\"/><text x=\"176\" y=\"71.32\" text-anchor=\"middle\">54</text><text x=\"176\" y=\"148\" text-anchor=\"middle\">2</text><rect x=\"215\" y=\"30.64\" width=\"46\" height=\"99.36\" rx=\"2\" class=\"fill-warn\"/><text x=\"238\" y=\"21.64\" text-anchor=\"middle\">108</text><text x=\"238\" y=\"148\" text-anchor=\"middle\">3</text><rect x=\"277\" y=\"55.47999999999999\" width=\"46\" height=\"74.52000000000001\" rx=\"2\" class=\"fill-soft\"/><text x=\"300\" y=\"46.47999999999999\" text-anchor=\"middle\">81</text><text x=\"300\" y=\"148\" text-anchor=\"middle\">4</text><line x1=\"19\" y1=\"130\" x2=\"328\" y2=\"130\"/>"
  ],
  [
   "Extension · Multinomial coefficient",
   "Two-stage slots for x²yz",
   "math_math-alg-bin-multi",
   "For degree 4, choose two x slots, then y from remaining two; last is z.",
   "What is coefficient of x²yz in (x+y+z)^4?",
   "<text x=\"170\" y=\"20\" text-anchor=\"middle\">One of the 12 words</text><rect x=\"72\" y=\"40\" width=\"45\" height=\"39\" rx=\"5\" class=\"fill-warn\"/><text x=\"94\" y=\"64\" text-anchor=\"middle\">x</text><rect x=\"122\" y=\"40\" width=\"45\" height=\"39\" rx=\"5\" class=\"fill-soft\"/><text x=\"144\" y=\"64\" text-anchor=\"middle\">y</text><rect x=\"172\" y=\"40\" width=\"45\" height=\"39\" rx=\"5\" class=\"fill-warn\"/><text x=\"194\" y=\"64\" text-anchor=\"middle\">x</text><rect x=\"222\" y=\"40\" width=\"45\" height=\"39\" rx=\"5\" class=\"fill-soft\"/><text x=\"244\" y=\"64\" text-anchor=\"middle\">z</text><rect x=\"62\" y=\"104\" width=\"216\" height=\"36\" rx=\"5\" class=\"fill-soft\"/><text x=\"170\" y=\"126\" text-anchor=\"middle\">C(4,2) × C(2,1) = 12</text>"
  ],
  [
   "Direct index of maximum numerical binomial term",
   "Numerical maximum can be a two-term tie",
   "math_qa-binomial-tie",
   "For (1+2)^5 the term magnitudes at r=3 and r=4 both equal 80.",
   "When does the maximum magnitude occur at two adjacent terms?",
   "<text x=\"170\" y=\"17\" text-anchor=\"middle\">Term magnitudes — two equal peaks</text><line x1=\"15\" y1=\"133\" x2=\"325\" y2=\"133\" class=\"\"/><rect x=\"25\" y=\"131\" width=\"35\" height=\"2\" rx=\"4\" class=\"fill-soft\"/><text x=\"42\" y=\"124\" text-anchor=\"middle\">1</text><text x=\"42\" y=\"149\" text-anchor=\"middle\">r=0</text><rect x=\"75\" y=\"122.6\" width=\"35\" height=\"10.4\" rx=\"4\" class=\"fill-soft\"/><text x=\"92\" y=\"115.6\" text-anchor=\"middle\">10</text><text x=\"92\" y=\"149\" text-anchor=\"middle\">r=1</text><rect x=\"125\" y=\"91.4\" width=\"35\" height=\"41.6\" rx=\"4\" class=\"fill-soft\"/><text x=\"142\" y=\"84.4\" text-anchor=\"middle\">40</text><text x=\"142\" y=\"149\" text-anchor=\"middle\">r=2</text><rect x=\"175\" y=\"49.8\" width=\"35\" height=\"83.2\" rx=\"4\" class=\"fill-warn\"/><text x=\"192\" y=\"42.8\" text-anchor=\"middle\">80</text><text x=\"192\" y=\"149\" text-anchor=\"middle\">r=3</text><rect x=\"225\" y=\"49.8\" width=\"35\" height=\"83.2\" rx=\"4\" class=\"fill-warn\"/><text x=\"242\" y=\"42.8\" text-anchor=\"middle\">80</text><text x=\"242\" y=\"149\" text-anchor=\"middle\">r=4</text><rect x=\"275\" y=\"99.72\" width=\"35\" height=\"33.28\" rx=\"4\" class=\"fill-soft\"/><text x=\"292\" y=\"92.72\" text-anchor=\"middle\">32</text><text x=\"292\" y=\"149\" text-anchor=\"middle\">r=5</text>"
  ]
 ],
 "Sequences and series": [
  [
   "Arithmetic progression from midpoint symmetry",
   "Equally spaced terms on a number line",
   "math_math-alg-seq-mid",
   "Terms at equal index distance from middle have the same average.",
   "If a3+a7=18, what is a5?",
   "<line x1=\"18\" y1=\"80\" x2=\"321\" y2=\"80\"/><path d=\"M 314.86 83.36 L 321 80 L 314.86 76.64\" fill=\"none\"/><circle cx=\"48\" cy=\"80\" r=\"5\" class=\"head-ink\"/><text x=\"48\" y=\"104\" text-anchor=\"middle\">a3</text><circle cx=\"109\" cy=\"80\" r=\"5\" class=\"head-ink\"/><text x=\"109\" y=\"104\" text-anchor=\"middle\">a4</text><circle cx=\"170\" cy=\"80\" r=\"5\" class=\"head\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\">a5</text><circle cx=\"231\" cy=\"80\" r=\"5\" class=\"head-ink\"/><text x=\"231\" y=\"104\" text-anchor=\"middle\">a6</text><circle cx=\"292\" cy=\"80\" r=\"5\" class=\"head-ink\"/><text x=\"292\" y=\"104\" text-anchor=\"middle\">a7</text><path d=\"M48 65 Q170 8 292 65\" class=\"accent\" fill=\"none\"/><text x=\"170\" y=\"26\" text-anchor=\"middle\">average = a5</text><path d=\"M109 115 Q170 151 231 115\" class=\"accent\" fill=\"none\"/>"
  ],
  [
   "AP sum when first and last term known",
   "Pair forward and reverse lists",
   "math_math-alg-seq-pair",
   "Every column in the two rows sums to 6, so two sums total 30.",
   "What is 1+2+3+4+5?",
   "<rect x=\"16\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.0\" y=\"32.0\" text-anchor=\"middle\">1</text><rect x=\"78.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"108.0\" y=\"32.0\" text-anchor=\"middle\">2</text><rect x=\"140.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"32.0\" text-anchor=\"middle\">3</text><rect x=\"202.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"232.0\" y=\"32.0\" text-anchor=\"middle\">4</text><rect x=\"264.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"294.0\" y=\"32.0\" text-anchor=\"middle\">5</text><rect x=\"16\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.0\" y=\"60.0\" text-anchor=\"middle\">5</text><rect x=\"78.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"108.0\" y=\"60.0\" text-anchor=\"middle\">4</text><rect x=\"140.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"60.0\" text-anchor=\"middle\">3</text><rect x=\"202.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"232.0\" y=\"60.0\" text-anchor=\"middle\">2</text><rect x=\"264.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"294.0\" y=\"60.0\" text-anchor=\"middle\">1</text><rect x=\"16\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"46.0\" y=\"88.0\" text-anchor=\"middle\">6</text><rect x=\"78.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"108.0\" y=\"88.0\" text-anchor=\"middle\">6</text><rect x=\"140.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"170.0\" y=\"88.0\" text-anchor=\"middle\">6</text><rect x=\"202.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"232.0\" y=\"88.0\" text-anchor=\"middle\">6</text><rect x=\"264.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"294.0\" y=\"88.0\" text-anchor=\"middle\">6</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">2S = 5 × 6; S = 15</text>"
  ],
  [
   "Infinite GP tail and truncation error",
   "Partial sums approach 2",
   "math_math-alg-seq-tail",
   "For 1+1/2+1/4+…, S_n=2−2^(1−n).",
   "What is the tail after three terms?",
   "<line x1=\"40\" y1=\"124\" x2=\"318\" y2=\"124\"/><path d=\"M 311.86 127.36 L 318 124 L 311.86 120.64\" fill=\"none\"/><line x1=\"40\" y1=\"124\" x2=\"40\" y2=\"19\"/><path d=\"M 43.36 25.14 L 40 19 L 36.64 25.14\" fill=\"none\"/><line x1=\"40\" y1=\"22\" x2=\"318\" y2=\"22\" class=\"dash\"/><text x=\"27\" y=\"26\" text-anchor=\"middle\">2</text><rect x=\"59\" y=\"73\" width=\"29\" height=\"51\" rx=\"2\" class=\"fill-soft\"/><text x=\"73\" y=\"141\" text-anchor=\"middle\">1</text><rect x=\"108\" y=\"47.5\" width=\"29\" height=\"76.5\" rx=\"2\" class=\"fill-soft\"/><text x=\"122\" y=\"141\" text-anchor=\"middle\">2</text><rect x=\"157\" y=\"34.75\" width=\"29\" height=\"89.25\" rx=\"2\" class=\"fill-warn\"/><text x=\"171\" y=\"141\" text-anchor=\"middle\">3</text><rect x=\"206\" y=\"28.375\" width=\"29\" height=\"95.625\" rx=\"2\" class=\"fill-soft\"/><text x=\"220\" y=\"141\" text-anchor=\"middle\">4</text><rect x=\"255\" y=\"25.1875\" width=\"29\" height=\"98.8125\" rx=\"2\" class=\"fill-soft\"/><text x=\"269\" y=\"141\" text-anchor=\"middle\">5</text><text x=\"174\" y=\"14\" text-anchor=\"middle\">S∞=2</text><text x=\"170\" y=\"158\" text-anchor=\"middle\">n</text>"
  ],
  [
   "Telescoping product from adjacent quotients",
   "Cancellation of neighboring ratios",
   "math_math-alg-seq-product",
   "Each intermediate numerator cancels next denominator.",
   "What remains of (a2/a1)(a3/a2)(a4/a3)?",
   "<text x=\"63\" y=\"42\" text-anchor=\"middle\">a₂</text><text x=\"151\" y=\"42\" text-anchor=\"middle\">a₃</text><text x=\"239\" y=\"42\" text-anchor=\"middle\">a₄</text><text x=\"63\" y=\"87\" text-anchor=\"middle\">a₁</text><text x=\"151\" y=\"87\" text-anchor=\"middle\">a₂</text><text x=\"239\" y=\"87\" text-anchor=\"middle\">a₃</text><text x=\"107\" y=\"65\" text-anchor=\"middle\">×</text><text x=\"195\" y=\"65\" text-anchor=\"middle\">×</text><line x1=\"44\" y1=\"57\" x2=\"82\" y2=\"57\"/><line x1=\"132\" y1=\"57\" x2=\"170\" y2=\"57\"/><line x1=\"220\" y1=\"57\" x2=\"258\" y2=\"57\"/><line x1=\"52\" y1=\"45\" x2=\"74\" y2=\"31\" class=\"accent\"/><line x1=\"140\" y1=\"91\" x2=\"162\" y2=\"77\" class=\"accent\"/><line x1=\"140\" y1=\"45\" x2=\"162\" y2=\"31\" class=\"accent-dash\"/><line x1=\"228\" y1=\"91\" x2=\"250\" y2=\"77\" class=\"accent-dash\"/><text x=\"170\" y=\"140\" text-anchor=\"middle\">a₄ / a₁</text>"
  ],
  [
   "Partial fraction telescoping with a gap",
   "Gap two cancellation across shifted rows",
   "math_math-alg-seq-telescope",
   "For k=1,…,5 and m=2, denominators 3,4,5 cancel.",
   "Which positive and negative endpoint denominators survive?",
   "<rect x=\"16\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.0\" y=\"32.0\" text-anchor=\"middle\">+</text><rect x=\"78.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"108.0\" y=\"32.0\" text-anchor=\"middle\">+</text><rect x=\"140.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"32.0\" text-anchor=\"middle\">+</text><rect x=\"202.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"232.0\" y=\"32.0\" text-anchor=\"middle\">+</text><rect x=\"264.0\" y=\"15\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"294.0\" y=\"32.0\" text-anchor=\"middle\">+</text><rect x=\"16\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"46.0\" y=\"60.0\" text-anchor=\"middle\">1</text><rect x=\"78.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"108.0\" y=\"60.0\" text-anchor=\"middle\">1/2</text><rect x=\"140.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"60.0\" text-anchor=\"middle\">1/3</text><rect x=\"202.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"232.0\" y=\"60.0\" text-anchor=\"middle\">1/4</text><rect x=\"264.0\" y=\"43\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"294.0\" y=\"60.0\" text-anchor=\"middle\">1/5</text><rect x=\"16\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"46.0\" y=\"88.0\" text-anchor=\"middle\">−1/3</text><rect x=\"78.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"108.0\" y=\"88.0\" text-anchor=\"middle\">−1/4</text><rect x=\"140.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-soft\"/><text x=\"170.0\" y=\"88.0\" text-anchor=\"middle\">−1/5</text><rect x=\"202.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"232.0\" y=\"88.0\" text-anchor=\"middle\">−1/6</text><rect x=\"264.0\" y=\"71\" width=\"60.0\" height=\"26\" rx=\"2\" class=\"fill-warn\"/><text x=\"294.0\" y=\"88.0\" text-anchor=\"middle\">−1/7</text><text x=\"170\" y=\"129\" text-anchor=\"middle\">Remaining: 1, 1/2, −1/6, −1/7</text><text x=\"170\" y=\"149\" text-anchor=\"middle\">multiply whole sum by 1/2</text>"
  ],
  [
   "Finite differences for quadratic sequences",
   "Second differences stay constant",
   "math_math-alg-seq-diffs",
   "Square numbers have first differences 3,5,7 and second differences 2,2.",
   "How does a constant second difference identify degree two?",
   "<text x=\"48\" y=\"28\" text-anchor=\"middle\">1</text><text x=\"128\" y=\"28\" text-anchor=\"middle\">4</text><text x=\"208\" y=\"28\" text-anchor=\"middle\">9</text><text x=\"288\" y=\"28\" text-anchor=\"middle\">16</text><text x=\"88\" y=\"80\" text-anchor=\"middle\">3</text><text x=\"168\" y=\"80\" text-anchor=\"middle\">5</text><text x=\"248\" y=\"80\" text-anchor=\"middle\">7</text><text x=\"128\" y=\"132\" text-anchor=\"middle\">2</text><text x=\"208\" y=\"132\" text-anchor=\"middle\">2</text><line x1=\"48\" y1=\"35\" x2=\"88\" y2=\"66\" class=\"dash\"/><line x1=\"128\" y1=\"35\" x2=\"88\" y2=\"66\" class=\"dash\"/><line x1=\"128\" y1=\"35\" x2=\"168\" y2=\"66\" class=\"dash\"/><line x1=\"208\" y1=\"35\" x2=\"168\" y2=\"66\" class=\"dash\"/><line x1=\"208\" y1=\"35\" x2=\"248\" y2=\"66\" class=\"dash\"/><line x1=\"288\" y1=\"35\" x2=\"248\" y2=\"66\" class=\"dash\"/><line x1=\"88\" y1=\"87\" x2=\"128\" y2=\"118\" class=\"dash\"/><line x1=\"168\" y1=\"87\" x2=\"128\" y2=\"118\" class=\"dash\"/><line x1=\"168\" y1=\"87\" x2=\"208\" y2=\"118\" class=\"dash\"/><line x1=\"248\" y1=\"87\" x2=\"208\" y2=\"118\" class=\"dash\"/>"
  ],
  [
   "Rationalize adjacent radicals into telescoping differences",
   "Cancel the middle square roots",
   "math_qa-radical-telescope",
   "After rationalization, each positive interior radical is cancelled by its negative copy.",
   "Which radical terms survive after summing k=1 to 24?",
   "<text x=\"170\" y=\"19\" text-anchor=\"middle\">Difference form reveals cancellation</text><rect x=\"5\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-warn\"/><text x=\"27\" y=\"82\" text-anchor=\"middle\">−√1</text><rect x=\"52\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-soft\"/><text x=\"74\" y=\"82\" text-anchor=\"middle\">+√2</text><rect x=\"99\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-soft\"/><text x=\"121\" y=\"82\" text-anchor=\"middle\">−√2</text><rect x=\"146\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-soft\"/><text x=\"168\" y=\"82\" text-anchor=\"middle\">+√3</text><rect x=\"193\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-soft\"/><text x=\"215\" y=\"82\" text-anchor=\"middle\">−√3</text><rect x=\"240\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-soft\"/><text x=\"262\" y=\"82\" text-anchor=\"middle\">…</text><rect x=\"287\" y=\"61\" width=\"44\" height=\"34\" rx=\"4\" class=\"fill-warn\"/><text x=\"309\" y=\"82\" text-anchor=\"middle\">+√25</text><line x1=\"64\" y1=\"70\" x2=\"90\" y2=\"87\" class=\"accent\"/><line x1=\"111\" y1=\"70\" x2=\"137\" y2=\"87\" class=\"accent\"/><line x1=\"158\" y1=\"70\" x2=\"184\" y2=\"87\" class=\"accent\"/><line x1=\"205\" y1=\"70\" x2=\"231\" y2=\"87\" class=\"accent\"/><text x=\"170\" y=\"133\" text-anchor=\"middle\">Only −√1 and +√25 survive</text>"
  ]
 ],
 "Real functions and graphs": [
  [
   "Range of linear fractional map",
   "Asymptotes of y=1+1/(x−2)",
   "math_math-alg-graph-rational",
   "x=2 excluded, output y=1 never attained.",
   "Which horizontal value is excluded from range?",
   "<line x1=\"43\" y1=\"81.28571428571428\" x2=\"316\" y2=\"81.28571428571428\"/><path d=\"M 309.86 84.64 L 316 81.28571428571428 L 309.86 77.93\" fill=\"none\"/><text x=\"328\" y=\"85.28571428571428\" text-anchor=\"middle\">x</text><line x1=\"111.25\" y1=\"131\" x2=\"111.25\" y2=\"15\"/><path d=\"M 114.61 21.14 L 111.25 15 L 107.89 21.14\" fill=\"none\"/><text x=\"121.25\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"179.5\" y1=\"78.28571428571428\" x2=\"179.5\" y2=\"84.28571428571428\"/><text x=\"179.5\" y=\"96.28571428571428\" text-anchor=\"middle\">2</text><line x1=\"108.25\" y1=\"64.71428571428571\" x2=\"114.25\" y2=\"64.71428571428571\"/><text x=\"102.25\" y=\"68.71428571428571\" text-anchor=\"end\">1</text><path d=\"M43.000 68.857 L43.853 68.883 L44.706 68.910 L45.559 68.936 L46.413 68.963 L47.266 68.991 L48.119 69.019 L48.972 69.047 L49.825 69.075 L50.678 69.104 L51.531 69.133 L52.384 69.163 L53.237 69.193 L54.091 69.224 L54.944 69.254 L55.797 69.286 L56.650 69.317 L57.503 69.350 L58.356 69.382 L59.209 69.415 L60.062 69.449 L60.916 69.483 L61.769 69.518 L62.622 69.553 L63.475 69.588 L64.328 69.624 L65.181 69.661 L66.034 69.698 L66.888 69.736 L67.741 69.774 L68.594 69.813 L69.447 69.853 L70.300 69.893 L71.153 69.934 L72.006 69.975 L72.859 70.017 L73.713 70.060 L74.566 70.103 L75.419 70.148 L76.272 70.192 L77.125 70.238 L77.978 70.285 L78.831 70.332 L79.684 70.380 L80.537 70.429 L81.391 70.478 L82.244 70.529 L83.097 70.580 L83.950 70.633 L84.803 70.686 L85.656 70.740 L86.509 70.796 L87.363 70.852 L88.216 70.909 L89.069 70.968 L89.922 71.027 L90.775 71.088 L91.628 71.150 L92.481 71.213 L93.334 71.277 L94.188 71.343 L95.041 71.410 L95.894 71.478 L96.747 71.548 L97.600 71.619 L98.453 71.692 L99.306 71.766 L100.159 71.842 L101.012 71.919 L101.866 71.998 L102.719 72.079 L103.572 72.162 L104.425 72.247 L105.278 72.333 L106.131 72.422 L106.984 72.513 L107.837 72.605 L108.691 72.701 L109.544 72.798 L110.397 72.898 L111.250 73.000 L112.103 73.105 L112.956 73.212 L113.809 73.323 L114.663 73.436 L115.516 73.552 L116.369 73.672 L117.222 73.795 L118.075 73.921 L118.928 74.050 L119.781 74.184 L120.634 74.321 L121.487 74.462 L122.341 74.608 L123.194 74.758 L124.047 74.912 L124.900 75.071 L125.753 75.236 L126.606 75.406 L127.459 75.581 L128.312 75.762 L129.166 75.949 L130.019 76.143 L130.872 76.343 L131.725 76.551 L132.578 76.766 L133.431 76.989 L134.284 77.221 L135.137 77.462 L135.991 77.711 L136.844 77.971 L137.697 78.242 L138.550 78.524 L139.403 78.818 L140.256 79.124 L141.109 79.444 L141.962 79.779 L142.816 80.130 L143.669 80.497 L144.522 80.882 L145.375 81.286 L146.228 81.711 L147.081 82.158 L147.934 82.629 L148.788 83.127 L149.641 83.653 L150.494 84.210 L151.347 84.801 L152.200 85.429 L153.053 86.097 L153.906 86.810 L154.759 87.571 L155.613 88.388 L156.466 89.265 L157.319 90.209 L158.172 91.229 L159.025 92.333 L159.878 93.534 L160.731 94.844 L161.584 96.279 L162.438 97.857 L163.291 99.602 L164.144 101.540 L164.997 103.706 L165.850 106.143 L166.703 108.905 L167.556 112.061 L168.409 115.703 L169.262 119.952 L170.116 124.974 L170.969 131.000\" class=\"accent\" fill=\"none\"/><path d=\"M191.102 15.975 L191.935 19.238 L192.768 22.092 L193.600 24.609 L194.433 26.845 L195.266 28.845 L196.098 30.645 L196.931 32.272 L197.764 33.751 L198.596 35.101 L199.429 36.339 L200.262 37.477 L201.094 38.527 L201.927 39.499 L202.760 40.402 L203.592 41.242 L204.425 42.026 L205.258 42.760 L206.090 43.447 L206.923 44.093 L207.755 44.700 L208.588 45.273 L209.421 45.814 L210.253 46.326 L211.086 46.811 L211.919 47.271 L212.751 47.707 L213.584 48.123 L214.417 48.519 L215.249 48.896 L216.082 49.256 L216.915 49.600 L217.747 49.929 L218.580 50.244 L219.413 50.546 L220.245 50.835 L221.078 51.113 L221.911 51.380 L222.743 51.637 L223.576 51.884 L224.409 52.122 L225.241 52.351 L226.074 52.572 L226.906 52.786 L227.739 52.991 L228.572 53.190 L229.404 53.383 L230.237 53.569 L231.070 53.749 L231.902 53.923 L232.735 54.092 L233.568 54.255 L234.400 54.414 L235.233 54.568 L236.066 54.717 L236.898 54.862 L237.731 55.003 L238.564 55.140 L239.396 55.273 L240.229 55.402 L241.061 55.528 L241.894 55.651 L242.727 55.770 L243.559 55.887 L244.392 56.000 L245.225 56.110 L246.057 56.218 L246.890 56.323 L247.723 56.425 L248.555 56.525 L249.388 56.623 L250.221 56.718 L251.053 56.811 L251.886 56.902 L252.719 56.991 L253.551 57.078 L254.384 57.163 L255.217 57.246 L256.049 57.327 L256.882 57.406 L257.714 57.484 L258.547 57.560 L259.380 57.635 L260.212 57.708 L261.045 57.779 L261.878 57.850 L262.710 57.918 L263.543 57.986 L264.376 58.052 L265.208 58.116 L266.041 58.180 L266.874 58.242 L267.706 58.303 L268.539 58.363 L269.372 58.422 L270.204 58.480 L271.037 58.536 L271.870 58.592 L272.702 58.647 L273.535 58.701 L274.367 58.753 L275.200 58.805 L276.033 58.856 L276.865 58.906 L277.698 58.956 L278.531 59.004 L279.363 59.052 L280.196 59.098 L281.029 59.144 L281.861 59.190 L282.694 59.234 L283.527 59.278 L284.359 59.321 L285.192 59.364 L286.025 59.406 L286.857 59.447 L287.690 59.487 L288.523 59.527 L289.355 59.567 L290.188 59.605 L291.021 59.643 L291.853 59.681 L292.686 59.718 L293.518 59.755 L294.351 59.791 L295.184 59.826 L296.016 59.861 L296.849 59.895 L297.682 59.929 L298.514 59.963 L299.347 59.996 L300.180 60.028 L301.012 60.060 L301.845 60.092 L302.678 60.123 L303.510 60.154 L304.343 60.185 L305.176 60.215 L306.008 60.244 L306.841 60.273 L307.673 60.302 L308.506 60.331 L309.339 60.359 L310.171 60.387 L311.004 60.414 L311.837 60.441 L312.669 60.468 L313.502 60.494 L314.335 60.520 L315.167 60.546 L316.000 60.571\" class=\"accent\" fill=\"none\"/><path d=\"M43.000 64.714 L44.820 64.714 L46.640 64.714 L48.460 64.714 L50.280 64.714 L52.100 64.714 L53.920 64.714 L55.740 64.714 L57.560 64.714 L59.380 64.714 L61.200 64.714 L63.020 64.714 L64.840 64.714 L66.660 64.714 L68.480 64.714 L70.300 64.714 L72.120 64.714 L73.940 64.714 L75.760 64.714 L77.580 64.714 L79.400 64.714 L81.220 64.714 L83.040 64.714 L84.860 64.714 L86.680 64.714 L88.500 64.714 L90.320 64.714 L92.140 64.714 L93.960 64.714 L95.780 64.714 L97.600 64.714 L99.420 64.714 L101.240 64.714 L103.060 64.714 L104.880 64.714 L106.700 64.714 L108.520 64.714 L110.340 64.714 L112.160 64.714 L113.980 64.714 L115.800 64.714 L117.620 64.714 L119.440 64.714 L121.260 64.714 L123.080 64.714 L124.900 64.714 L126.720 64.714 L128.540 64.714 L130.360 64.714 L132.180 64.714 L134.000 64.714 L135.820 64.714 L137.640 64.714 L139.460 64.714 L141.280 64.714 L143.100 64.714 L144.920 64.714 L146.740 64.714 L148.560 64.714 L150.380 64.714 L152.200 64.714 L154.020 64.714 L155.840 64.714 L157.660 64.714 L159.480 64.714 L161.300 64.714 L163.120 64.714 L164.940 64.714 L166.760 64.714 L168.580 64.714 L170.400 64.714 L172.220 64.714 L174.040 64.714 L175.860 64.714 L177.680 64.714 L179.500 64.714 L181.320 64.714 L183.140 64.714 L184.960 64.714 L186.780 64.714 L188.600 64.714 L190.420 64.714 L192.240 64.714 L194.060 64.714 L195.880 64.714 L197.700 64.714 L199.520 64.714 L201.340 64.714 L203.160 64.714 L204.980 64.714 L206.800 64.714 L208.620 64.714 L210.440 64.714 L212.260 64.714 L214.080 64.714 L215.900 64.714 L217.720 64.714 L219.540 64.714 L221.360 64.714 L223.180 64.714 L225.000 64.714 L226.820 64.714 L228.640 64.714 L230.460 64.714 L232.280 64.714 L234.100 64.714 L235.920 64.714 L237.740 64.714 L239.560 64.714 L241.380 64.714 L243.200 64.714 L245.020 64.714 L246.840 64.714 L248.660 64.714 L250.480 64.714 L252.300 64.714 L254.120 64.714 L255.940 64.714 L257.760 64.714 L259.580 64.714 L261.400 64.714 L263.220 64.714 L265.040 64.714 L266.860 64.714 L268.680 64.714 L270.500 64.714 L272.320 64.714 L274.140 64.714 L275.960 64.714 L277.780 64.714 L279.600 64.714 L281.420 64.714 L283.240 64.714 L285.060 64.714 L286.880 64.714 L288.700 64.714 L290.520 64.714 L292.340 64.714 L294.160 64.714 L295.980 64.714 L297.800 64.714 L299.620 64.714 L301.440 64.714 L303.260 64.714 L305.080 64.714 L306.900 64.714 L308.720 64.714 L310.540 64.714 L312.360 64.714 L314.180 64.714 L316.000 64.714\" class=\"dash\" fill=\"none\"/><text x=\"233\" y=\"21\" text-anchor=\"middle\">x = 2</text><text x=\"278\" y=\"51\" text-anchor=\"middle\">y = 1</text><line x1=\"179.5\" y1=\"15\" x2=\"179.5\" y2=\"131\" class=\"dash\"/>"
  ],
  [
   "Absolute value on output and input",
   "Reflect only below x-axis: |x²−1|",
   "math_math-alg-graph-mod",
   "Negative segment of x²−1 is reflected above the axis.",
   "Where are the two zero minima?",
   "<line x1=\"43\" y1=\"98.125\" x2=\"316\" y2=\"98.125\"/><path d=\"M 309.86 101.48 L 316 98.125 L 309.86 94.77\" fill=\"none\"/><text x=\"328\" y=\"102.125\" text-anchor=\"middle\">x</text><line x1=\"179.5\" y1=\"129\" x2=\"179.5\" y2=\"15\"/><path d=\"M 182.86 21.14 L 179.5 15 L 176.14 21.14\" fill=\"none\"/><text x=\"189.5\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"117.45454545454545\" y1=\"95.125\" x2=\"117.45454545454545\" y2=\"101.125\"/><text x=\"117.45454545454545\" y=\"113.125\" text-anchor=\"middle\">−1</text><line x1=\"241.54545454545453\" y1=\"95.125\" x2=\"241.54545454545453\" y2=\"101.125\"/><text x=\"241.54545454545453\" y=\"113.125\" text-anchor=\"middle\">1</text><path d=\"M55.409 26.875 L57.064 29.391 L58.718 31.874 L60.373 34.323 L62.027 36.738 L63.682 39.119 L65.336 41.467 L66.991 43.781 L68.645 46.061 L70.300 48.307 L71.955 50.519 L73.609 52.698 L75.264 54.843 L76.918 56.954 L78.573 59.031 L80.227 61.075 L81.882 63.085 L83.536 65.061 L85.191 67.003 L86.845 68.911 L88.500 70.786 L90.155 72.627 L91.809 74.434 L93.464 76.207 L95.118 77.947 L96.773 79.653 L98.427 81.325 L100.082 82.963 L101.736 84.567 L103.391 86.138 L105.045 87.675 L106.700 89.178 L108.355 90.647 L110.009 92.083 L111.664 93.485 L113.318 94.853 L114.973 96.187 L116.627 97.487 L118.282 98.754 L119.936 99.987 L121.591 101.186 L123.245 102.351 L124.900 103.483 L126.555 104.581 L128.209 105.645 L129.864 106.675 L131.518 107.671 L133.173 108.634 L134.827 109.563 L136.482 110.458 L138.136 111.319 L139.791 112.147 L141.445 112.941 L143.100 113.701 L144.755 114.427 L146.409 115.119 L148.064 115.778 L149.718 116.403 L151.373 116.994 L153.027 117.551 L154.682 118.075 L156.336 118.565 L157.991 119.021 L159.645 119.443 L161.300 119.831 L162.955 120.186 L164.609 120.507 L166.264 120.794 L167.918 121.047 L169.573 121.267 L171.227 121.453 L172.882 121.605 L174.536 121.723 L176.191 121.807 L177.845 121.858 L179.500 121.875 L181.155 121.858 L182.809 121.807 L184.464 121.723 L186.118 121.605 L187.773 121.453 L189.427 121.267 L191.082 121.047 L192.736 120.794 L194.391 120.507 L196.045 120.186 L197.700 119.831 L199.355 119.443 L201.009 119.021 L202.664 118.565 L204.318 118.075 L205.973 117.551 L207.627 116.994 L209.282 116.403 L210.936 115.778 L212.591 115.119 L214.245 114.427 L215.900 113.701 L217.555 112.941 L219.209 112.147 L220.864 111.319 L222.518 110.458 L224.173 109.563 L225.827 108.634 L227.482 107.671 L229.136 106.675 L230.791 105.645 L232.445 104.581 L234.100 103.483 L235.755 102.351 L237.409 101.186 L239.064 99.987 L240.718 98.754 L242.373 97.487 L244.027 96.187 L245.682 94.853 L247.336 93.485 L248.991 92.083 L250.645 90.647 L252.300 89.178 L253.955 87.675 L255.609 86.138 L257.264 84.567 L258.918 82.963 L260.573 81.325 L262.227 79.653 L263.882 77.947 L265.536 76.207 L267.191 74.434 L268.845 72.627 L270.500 70.786 L272.155 68.911 L273.809 67.003 L275.464 65.061 L277.118 63.085 L278.773 61.075 L280.427 59.031 L282.082 56.954 L283.736 54.843 L285.391 52.698 L287.045 50.519 L288.700 48.307 L290.355 46.061 L292.009 43.781 L293.664 41.467 L295.318 39.119 L296.973 36.738 L298.627 34.323 L300.282 31.874 L301.936 29.391 L303.591 26.875\" class=\"dash\" fill=\"none\"/><path d=\"M55.409 26.875 L57.064 29.391 L58.718 31.874 L60.373 34.323 L62.027 36.738 L63.682 39.119 L65.336 41.467 L66.991 43.781 L68.645 46.061 L70.300 48.307 L71.955 50.519 L73.609 52.698 L75.264 54.843 L76.918 56.954 L78.573 59.031 L80.227 61.075 L81.882 63.085 L83.536 65.061 L85.191 67.003 L86.845 68.911 L88.500 70.786 L90.155 72.627 L91.809 74.434 L93.464 76.207 L95.118 77.947 L96.773 79.653 L98.427 81.325 L100.082 82.963 L101.736 84.567 L103.391 86.138 L105.045 87.675 L106.700 89.178 L108.355 90.647 L110.009 92.083 L111.664 93.485 L113.318 94.853 L114.973 96.187 L116.627 97.487 L118.282 97.496 L119.936 96.263 L121.591 95.064 L123.245 93.899 L124.900 92.767 L126.555 91.669 L128.209 90.605 L129.864 89.575 L131.518 88.579 L133.173 87.616 L134.827 86.687 L136.482 85.792 L138.136 84.931 L139.791 84.103 L141.445 83.309 L143.100 82.549 L144.755 81.823 L146.409 81.131 L148.064 80.472 L149.718 79.847 L151.373 79.256 L153.027 78.699 L154.682 78.175 L156.336 77.685 L157.991 77.229 L159.645 76.807 L161.300 76.419 L162.955 76.064 L164.609 75.743 L166.264 75.456 L167.918 75.203 L169.573 74.983 L171.227 74.797 L172.882 74.645 L174.536 74.527 L176.191 74.443 L177.845 74.392 L179.500 74.375 L181.155 74.392 L182.809 74.443 L184.464 74.527 L186.118 74.645 L187.773 74.797 L189.427 74.983 L191.082 75.203 L192.736 75.456 L194.391 75.743 L196.045 76.064 L197.700 76.419 L199.355 76.807 L201.009 77.229 L202.664 77.685 L204.318 78.175 L205.973 78.699 L207.627 79.256 L209.282 79.847 L210.936 80.472 L212.591 81.131 L214.245 81.823 L215.900 82.549 L217.555 83.309 L219.209 84.103 L220.864 84.931 L222.518 85.792 L224.173 86.687 L225.827 87.616 L227.482 88.579 L229.136 89.575 L230.791 90.605 L232.445 91.669 L234.100 92.767 L235.755 93.899 L237.409 95.064 L239.064 96.263 L240.718 97.496 L242.373 97.487 L244.027 96.187 L245.682 94.853 L247.336 93.485 L248.991 92.083 L250.645 90.647 L252.300 89.178 L253.955 87.675 L255.609 86.138 L257.264 84.567 L258.918 82.963 L260.573 81.325 L262.227 79.653 L263.882 77.947 L265.536 76.207 L267.191 74.434 L268.845 72.627 L270.500 70.786 L272.155 68.911 L273.809 67.003 L275.464 65.061 L277.118 63.085 L278.773 61.075 L280.427 59.031 L282.082 56.954 L283.736 54.843 L285.391 52.698 L287.045 50.519 L288.700 48.307 L290.355 46.061 L292.009 43.781 L293.664 41.467 L295.318 39.119 L296.973 36.738 L298.627 34.323 L300.282 31.874 L301.936 29.391 L303.591 26.875\" class=\"accent\" fill=\"none\"/><circle cx=\"117.45454545454545\" cy=\"98.125\" r=\"4\" class=\"head\"/><circle cx=\"241.54545454545453\" cy=\"98.125\" r=\"4\" class=\"head\"/><text x=\"239\" y=\"26\" text-anchor=\"middle\">|x²−1|</text><text x=\"170\" y=\"153\" text-anchor=\"middle\">lower arc reflected</text>"
  ],
  [
   "Log inequality with base below one",
   "Increasing and decreasing log curves",
   "math_math-alg-graph-log",
   "For base 2 the log grows; base 1/2 the log decreases.",
   "Does log_(1/2)(4) exceed log_(1/2)(2)?",
   "<line x1=\"43\" y1=\"75.0\" x2=\"316\" y2=\"75.0\"/><path d=\"M 309.86 78.36 L 316 75.0 L 309.86 71.64\" fill=\"none\"/><text x=\"328\" y=\"79.0\" text-anchor=\"middle\">x</text><line x1=\"43.0\" y1=\"135\" x2=\"43.0\" y2=\"15\"/><path d=\"M 46.36 21.14 L 43.0 15 L 39.64 21.14\" fill=\"none\"/><text x=\"53.0\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"103.66666666666666\" y1=\"72.0\" x2=\"103.66666666666666\" y2=\"78.0\"/><text x=\"103.66666666666666\" y=\"90.0\" text-anchor=\"middle\">1</text><line x1=\"164.33333333333331\" y1=\"72.0\" x2=\"164.33333333333331\" y2=\"78.0\"/><text x=\"164.33333333333331\" y=\"90.0\" text-anchor=\"middle\">2</text><line x1=\"285.66666666666663\" y1=\"72.0\" x2=\"285.66666666666663\" y2=\"78.0\"/><text x=\"285.66666666666663\" y=\"90.0\" text-anchor=\"middle\">4</text><path d=\"M55.133 130.726 L56.751 126.393 L58.369 122.541 L59.987 119.076 L61.604 115.926 L63.222 113.039 L64.840 110.374 L66.458 107.900 L68.076 105.591 L69.693 103.426 L71.311 101.389 L72.929 99.465 L74.547 97.642 L76.164 95.910 L77.782 94.261 L79.400 92.687 L81.018 91.182 L82.636 89.739 L84.253 88.353 L85.871 87.022 L87.489 85.739 L89.107 84.502 L90.724 83.308 L92.342 82.154 L93.960 81.037 L95.578 79.955 L97.196 78.906 L98.813 77.887 L100.431 76.898 L102.049 75.936 L103.667 75.000 L105.284 74.089 L106.902 73.201 L108.520 72.335 L110.138 71.491 L111.756 70.666 L113.373 69.861 L114.991 69.074 L116.609 68.305 L118.227 67.552 L119.844 66.815 L121.462 66.094 L123.080 65.387 L124.698 64.695 L126.316 64.016 L127.933 63.350 L129.551 62.696 L131.169 62.055 L132.787 61.426 L134.404 60.807 L136.022 60.200 L137.640 59.603 L139.258 59.016 L140.876 58.439 L142.493 57.871 L144.111 57.313 L145.729 56.763 L147.347 56.222 L148.964 55.689 L150.582 55.165 L152.200 54.648 L153.818 54.139 L155.436 53.637 L157.053 53.142 L158.671 52.655 L160.289 52.174 L161.907 51.700 L163.524 51.232 L165.142 50.770 L166.760 50.314 L168.378 49.865 L169.996 49.421 L171.613 48.982 L173.231 48.550 L174.849 48.122 L176.467 47.700 L178.084 47.283 L179.702 46.871 L181.320 46.463 L182.938 46.061 L184.556 45.663 L186.173 45.269 L187.791 44.880 L189.409 44.495 L191.027 44.115 L192.644 43.738 L194.262 43.366 L195.880 42.998 L197.498 42.633 L199.116 42.273 L200.733 41.916 L202.351 41.562 L203.969 41.213 L205.587 40.866 L207.204 40.524 L208.822 40.184 L210.440 39.848 L212.058 39.515 L213.676 39.185 L215.293 38.859 L216.911 38.535 L218.529 38.214 L220.147 37.897 L221.764 37.582 L223.382 37.270 L225.000 36.961 L226.618 36.654 L228.236 36.351 L229.853 36.050 L231.471 35.751 L233.089 35.455 L234.707 35.162 L236.324 34.871 L237.942 34.582 L239.560 34.296 L241.178 34.012 L242.796 33.731 L244.413 33.452 L246.031 33.175 L247.649 32.900 L249.267 32.627 L250.884 32.357 L252.502 32.088 L254.120 31.822 L255.738 31.558 L257.356 31.295 L258.973 31.035 L260.591 30.777 L262.209 30.520 L263.827 30.265 L265.444 30.013 L267.062 29.762 L268.680 29.513 L270.298 29.265 L271.916 29.020 L273.533 28.776 L275.151 28.534 L276.769 28.293 L278.387 28.055 L280.004 27.817 L281.622 27.582 L283.240 27.348 L284.858 27.116 L286.476 26.885 L288.093 26.655 L289.711 26.428 L291.329 26.201 L292.947 25.977 L294.564 25.753 L296.182 25.531 L297.800 25.311\" class=\"accent\" fill=\"none\"/><path d=\"M55.133 19.274 L56.751 23.607 L58.369 27.459 L59.987 30.924 L61.604 34.074 L63.222 36.961 L64.840 39.626 L66.458 42.100 L68.076 44.409 L69.693 46.574 L71.311 48.611 L72.929 50.535 L74.547 52.358 L76.164 54.090 L77.782 55.739 L79.400 57.313 L81.018 58.818 L82.636 60.261 L84.253 61.647 L85.871 62.978 L87.489 64.261 L89.107 65.498 L90.724 66.692 L92.342 67.846 L93.960 68.963 L95.578 70.045 L97.196 71.094 L98.813 72.113 L100.431 73.102 L102.049 74.064 L103.667 75.000 L105.284 75.911 L106.902 76.799 L108.520 77.665 L110.138 78.509 L111.756 79.334 L113.373 80.139 L114.991 80.926 L116.609 81.695 L118.227 82.448 L119.844 83.185 L121.462 83.906 L123.080 84.613 L124.698 85.305 L126.316 85.984 L127.933 86.650 L129.551 87.304 L131.169 87.945 L132.787 88.574 L134.404 89.193 L136.022 89.800 L137.640 90.397 L139.258 90.984 L140.876 91.561 L142.493 92.129 L144.111 92.687 L145.729 93.237 L147.347 93.778 L148.964 94.311 L150.582 94.835 L152.200 95.352 L153.818 95.861 L155.436 96.363 L157.053 96.858 L158.671 97.345 L160.289 97.826 L161.907 98.300 L163.524 98.768 L165.142 99.230 L166.760 99.686 L168.378 100.135 L169.996 100.579 L171.613 101.018 L173.231 101.450 L174.849 101.878 L176.467 102.300 L178.084 102.717 L179.702 103.129 L181.320 103.537 L182.938 103.939 L184.556 104.337 L186.173 104.731 L187.791 105.120 L189.409 105.505 L191.027 105.885 L192.644 106.262 L194.262 106.634 L195.880 107.002 L197.498 107.367 L199.116 107.727 L200.733 108.084 L202.351 108.438 L203.969 108.787 L205.587 109.134 L207.204 109.476 L208.822 109.816 L210.440 110.152 L212.058 110.485 L213.676 110.815 L215.293 111.141 L216.911 111.465 L218.529 111.786 L220.147 112.103 L221.764 112.418 L223.382 112.730 L225.000 113.039 L226.618 113.346 L228.236 113.649 L229.853 113.950 L231.471 114.249 L233.089 114.545 L234.707 114.838 L236.324 115.129 L237.942 115.418 L239.560 115.704 L241.178 115.988 L242.796 116.269 L244.413 116.548 L246.031 116.825 L247.649 117.100 L249.267 117.373 L250.884 117.643 L252.502 117.912 L254.120 118.178 L255.738 118.442 L257.356 118.705 L258.973 118.965 L260.591 119.223 L262.209 119.480 L263.827 119.735 L265.444 119.987 L267.062 120.238 L268.680 120.487 L270.298 120.735 L271.916 120.980 L273.533 121.224 L275.151 121.466 L276.769 121.707 L278.387 121.945 L280.004 122.183 L281.622 122.418 L283.240 122.652 L284.858 122.884 L286.476 123.115 L288.093 123.345 L289.711 123.572 L291.329 123.799 L292.947 124.023 L294.564 124.247 L296.182 124.469 L297.800 124.689\" fill=\"none\"/><circle cx=\"103.66666666666666\" cy=\"75.0\" r=\"4\" class=\"head\"/><text x=\"270\" y=\"20\" text-anchor=\"middle\">base 2</text><text x=\"276\" y=\"151\" text-anchor=\"middle\">base 1/2</text>"
  ],
  [
   "Fractional part under sign reversal",
   "Sawtooth fractional part",
   "math_math-alg-graph-frac",
   "Each integer starts at zero; right endpoint y=1 is excluded.",
   "What is the fractional part of −0.2?",
   "<line x1=\"18\" y1=\"127\" x2=\"320\" y2=\"127\"/><path d=\"M 313.86 130.36 L 320 127 L 313.86 123.64\" fill=\"none\"/><line x1=\"170\" y1=\"142\" x2=\"170\" y2=\"18\"/><path d=\"M 173.36 24.14 L 170 18 L 166.64 24.14\" fill=\"none\"/><text x=\"330\" y=\"131\" text-anchor=\"middle\">x</text><text x=\"183\" y=\"20\" text-anchor=\"middle\">y</text><line x1=\"26\" y1=\"30\" x2=\"314\" y2=\"30\" class=\"dash\"/><text x=\"14\" y=\"34\" text-anchor=\"middle\">1</text><line x1=\"26\" y1=\"127\" x2=\"98\" y2=\"30\" class=\"accent\"/><circle cx=\"26\" cy=\"127\" r=\"4\" class=\"head\"/><circle cx=\"98\" cy=\"30\" r=\"4\" fill=\"var(--study-bg)\"/><line x1=\"98\" y1=\"127\" x2=\"170\" y2=\"30\" class=\"accent\"/><circle cx=\"98\" cy=\"127\" r=\"4\" class=\"head\"/><circle cx=\"170\" cy=\"30\" r=\"4\" fill=\"var(--study-bg)\"/><line x1=\"170\" y1=\"127\" x2=\"242\" y2=\"30\" class=\"accent\"/><circle cx=\"170\" cy=\"127\" r=\"4\" class=\"head\"/><circle cx=\"242\" cy=\"30\" r=\"4\" fill=\"var(--study-bg)\"/><line x1=\"242\" y1=\"127\" x2=\"314\" y2=\"30\" class=\"accent\"/><circle cx=\"242\" cy=\"127\" r=\"4\" class=\"head\"/><circle cx=\"314\" cy=\"30\" r=\"4\" fill=\"var(--study-bg)\"/><text x=\"26\" y=\"145\" text-anchor=\"middle\">−2</text><text x=\"98\" y=\"145\" text-anchor=\"middle\">−1</text><text x=\"170\" y=\"145\" text-anchor=\"middle\">0</text><text x=\"242\" y=\"145\" text-anchor=\"middle\">1</text><text x=\"314\" y=\"145\" text-anchor=\"middle\">2</text><circle cx=\"314\" cy=\"127\" r=\"4\" class=\"head\"/>"
  ],
  [
   "Floor inequality as half-open interval",
   "Step plot of the floor function",
   "math_math-alg-graph-floor",
   "Filled left and open right endpoints show floor convention.",
   "What is floor(−0.5)?",
   "<line x1=\"18\" y1=\"72\" x2=\"320\" y2=\"72\"/><path d=\"M 313.86 75.36 L 320 72 L 313.86 68.64\" fill=\"none\"/><line x1=\"170\" y1=\"146\" x2=\"170\" y2=\"15\"/><path d=\"M 173.36 21.14 L 170 15 L 166.64 21.14\" fill=\"none\"/><text x=\"330\" y=\"76\" text-anchor=\"middle\">x</text><text x=\"183\" y=\"20\" text-anchor=\"middle\">y</text><line x1=\"26\" y1=\"136\" x2=\"98\" y2=\"136\" class=\"accent\"/><circle cx=\"26\" cy=\"136\" r=\"4\" class=\"head\"/><circle cx=\"98\" cy=\"136\" r=\"4\" fill=\"var(--study-bg)\"/><line x1=\"98\" y1=\"104\" x2=\"170\" y2=\"104\" class=\"accent\"/><circle cx=\"98\" cy=\"104\" r=\"4\" class=\"head\"/><circle cx=\"170\" cy=\"104\" r=\"4\" fill=\"var(--study-bg)\"/><line x1=\"170\" y1=\"72\" x2=\"242\" y2=\"72\" class=\"accent\"/><circle cx=\"170\" cy=\"72\" r=\"4\" class=\"head\"/><circle cx=\"242\" cy=\"72\" r=\"4\" fill=\"var(--study-bg)\"/><line x1=\"242\" y1=\"40\" x2=\"314\" y2=\"40\" class=\"accent\"/><circle cx=\"242\" cy=\"40\" r=\"4\" class=\"head\"/><circle cx=\"314\" cy=\"40\" r=\"4\" fill=\"var(--study-bg)\"/><text x=\"26\" y=\"64\" text-anchor=\"middle\">−2</text><text x=\"98\" y=\"64\" text-anchor=\"middle\">−1</text><text x=\"314\" y=\"90\" text-anchor=\"middle\">2</text><text x=\"157\" y=\"151\" text-anchor=\"middle\">−2</text><text x=\"157\" y=\"117\" text-anchor=\"middle\">−1</text><text x=\"157\" y=\"45\" text-anchor=\"middle\">1</text>"
  ],
  [
   "Solving modulus inequalities via distance",
   "Interior versus exterior of a radius",
   "math_math-alg-graph-absdist",
   "|x−2|<1 means 1<x<3; endpoints open.",
   "What interval solves |x−2|<1?",
   "<line x1=\"20\" y1=\"80\" x2=\"320\" y2=\"80\"/><path d=\"M 313.86 83.36 L 320 80 L 313.86 76.64\" fill=\"none\"/><line x1=\"110\" y1=\"80\" x2=\"230\" y2=\"80\" class=\"accent\"/><circle cx=\"110\" cy=\"80\" r=\"5\" fill=\"var(--study-bg)\"/><circle cx=\"230\" cy=\"80\" r=\"5\" fill=\"var(--study-bg)\"/><circle cx=\"170\" cy=\"80\" r=\"4\" class=\"head-ink\"/><text x=\"110\" y=\"101\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"101\" text-anchor=\"middle\">2</text><text x=\"230\" y=\"101\" text-anchor=\"middle\">3</text><text x=\"170\" y=\"38\" text-anchor=\"middle\">radius = 1</text><path d=\"M110 65 L110 53 L170 53 L230 53 L230 65\" class=\"accent\" fill=\"none\"/><text x=\"170\" y=\"145\" text-anchor=\"middle\">strictly inside: (1,3)</text>"
  ],
  [
   "Vertical and horizontal scaling order",
   "Shift y=x² right by 2 and up by 1",
   "math_math-alg-graph-shift",
   "Vertex (0,0) moves to (2,1) under y=(x−2)²+1.",
   "Where is the transformed vertex?",
   "<line x1=\"43\" y1=\"113.27586206896552\" x2=\"316\" y2=\"113.27586206896552\"/><path d=\"M 309.86 116.63 L 316 113.27586206896552 L 309.86 109.92\" fill=\"none\"/><text x=\"328\" y=\"117.27586206896552\" text-anchor=\"middle\">x</text><line x1=\"129.66666666666669\" y1=\"129\" x2=\"129.66666666666669\" y2=\"15\"/><path d=\"M 133.02 21.14 L 129.66666666666669 15 L 126.31 21.14\" fill=\"none\"/><text x=\"139.66666666666669\" y=\"16\" text-anchor=\"middle\">y</text><line x1=\"216.33333333333334\" y1=\"110.27586206896552\" x2=\"216.33333333333334\" y2=\"116.27586206896552\"/><text x=\"216.33333333333334\" y=\"128.27586206896552\" text-anchor=\"middle\">2</text><path d=\"M43.000 34.655 L44.156 36.738 L45.311 38.792 L46.467 40.819 L47.622 42.818 L48.778 44.789 L49.933 46.731 L51.089 48.646 L52.244 50.533 L53.400 52.392 L54.556 54.223 L55.711 56.026 L56.867 57.801 L58.022 59.548 L59.178 61.267 L60.333 62.959 L61.489 64.622 L62.644 66.257 L63.800 67.865 L64.956 69.444 L66.111 70.995 L67.267 72.519 L68.422 74.014 L69.578 75.482 L70.733 76.922 L71.889 78.333 L73.044 79.717 L74.200 81.073 L75.356 82.401 L76.511 83.701 L77.667 84.972 L78.822 86.216 L79.978 87.432 L81.133 88.620 L82.289 89.781 L83.444 90.913 L84.600 92.017 L85.756 93.093 L86.911 94.141 L88.067 95.162 L89.222 96.154 L90.378 97.118 L91.533 98.055 L92.689 98.963 L93.844 99.844 L95.000 100.697 L96.156 101.521 L97.311 102.318 L98.467 103.087 L99.622 103.827 L100.778 104.540 L101.933 105.225 L103.089 105.882 L104.244 106.511 L105.400 107.112 L106.556 107.685 L107.711 108.230 L108.867 108.747 L110.022 109.237 L111.178 109.698 L112.333 110.131 L113.489 110.536 L114.644 110.914 L115.800 111.263 L116.956 111.585 L118.111 111.878 L119.267 112.144 L120.422 112.381 L121.578 112.591 L122.733 112.773 L123.889 112.926 L125.044 113.052 L126.200 113.150 L127.356 113.220 L128.511 113.262 L129.667 113.276 L130.822 113.262 L131.978 113.220 L133.133 113.150 L134.289 113.052 L135.444 112.926 L136.600 112.773 L137.756 112.591 L138.911 112.381 L140.067 112.144 L141.222 111.878 L142.378 111.585 L143.533 111.263 L144.689 110.914 L145.844 110.536 L147.000 110.131 L148.156 109.698 L149.311 109.237 L150.467 108.747 L151.622 108.230 L152.778 107.685 L153.933 107.112 L155.089 106.511 L156.244 105.882 L157.400 105.225 L158.556 104.540 L159.711 103.827 L160.867 103.087 L162.022 102.318 L163.178 101.521 L164.333 100.697 L165.489 99.844 L166.644 98.963 L167.800 98.055 L168.956 97.118 L170.111 96.154 L171.267 95.162 L172.422 94.141 L173.578 93.093 L174.733 92.017 L175.889 90.913 L177.044 89.781 L178.200 88.620 L179.356 87.432 L180.511 86.216 L181.667 84.972 L182.822 83.701 L183.978 82.401 L185.133 81.073 L186.289 79.717 L187.444 78.333 L188.600 76.922 L189.756 75.482 L190.911 74.014 L192.067 72.519 L193.222 70.995 L194.378 69.444 L195.533 67.865 L196.689 66.257 L197.844 64.622 L199.000 62.959 L200.156 61.267 L201.311 59.548 L202.467 57.801 L203.622 56.026 L204.778 54.223 L205.933 52.392 L207.089 50.533 L208.244 48.646 L209.400 46.731 L210.556 44.789 L211.711 42.818 L212.867 40.819 L214.022 38.792 L215.178 36.738 L216.333 34.655\" class=\"dash\" fill=\"none\"/><path d=\"M129.667 15.000 L130.822 17.083 L131.978 19.137 L133.133 21.164 L134.289 23.163 L135.444 25.133 L136.600 27.076 L137.756 28.991 L138.911 30.878 L140.067 32.737 L141.222 34.568 L142.378 36.371 L143.533 38.146 L144.689 39.893 L145.844 41.612 L147.000 43.303 L148.156 44.967 L149.311 46.602 L150.467 48.209 L151.622 49.789 L152.778 51.340 L153.933 52.864 L155.089 54.359 L156.244 55.827 L157.400 57.266 L158.556 58.678 L159.711 60.062 L160.867 61.418 L162.022 62.745 L163.178 64.045 L164.333 65.317 L165.489 66.561 L166.644 67.777 L167.800 68.965 L168.956 70.125 L170.111 71.257 L171.267 72.362 L172.422 73.438 L173.578 74.486 L174.733 75.506 L175.889 76.499 L177.044 77.463 L178.200 78.400 L179.356 79.308 L180.511 80.189 L181.667 81.041 L182.822 81.866 L183.978 82.663 L185.133 83.431 L186.289 84.172 L187.444 84.885 L188.600 85.570 L189.756 86.227 L190.911 86.856 L192.067 87.457 L193.222 88.030 L194.378 88.575 L195.533 89.092 L196.689 89.581 L197.844 90.043 L199.000 90.476 L200.156 90.881 L201.311 91.259 L202.467 91.608 L203.622 91.929 L204.778 92.223 L205.933 92.489 L207.089 92.726 L208.244 92.936 L209.400 93.118 L210.556 93.271 L211.711 93.397 L212.867 93.495 L214.022 93.565 L215.178 93.607 L216.333 93.621 L217.489 93.607 L218.644 93.565 L219.800 93.495 L220.956 93.397 L222.111 93.271 L223.267 93.118 L224.422 92.936 L225.578 92.726 L226.733 92.489 L227.889 92.223 L229.044 91.929 L230.200 91.608 L231.356 91.259 L232.511 90.881 L233.667 90.476 L234.822 90.043 L235.978 89.581 L237.133 89.092 L238.289 88.575 L239.444 88.030 L240.600 87.457 L241.756 86.856 L242.911 86.227 L244.067 85.570 L245.222 84.885 L246.378 84.172 L247.533 83.431 L248.689 82.663 L249.844 81.866 L251.000 81.041 L252.156 80.189 L253.311 79.308 L254.467 78.400 L255.622 77.463 L256.778 76.499 L257.933 75.506 L259.089 74.486 L260.244 73.438 L261.400 72.362 L262.556 71.257 L263.711 70.125 L264.867 68.965 L266.022 67.777 L267.178 66.561 L268.333 65.317 L269.489 64.045 L270.644 62.745 L271.800 61.418 L272.956 60.062 L274.111 58.678 L275.267 57.266 L276.422 55.827 L277.578 54.359 L278.733 52.864 L279.889 51.340 L281.044 49.789 L282.200 48.209 L283.356 46.602 L284.511 44.967 L285.667 43.303 L286.822 41.612 L287.978 39.893 L289.133 38.146 L290.289 36.371 L291.444 34.568 L292.600 32.737 L293.756 30.878 L294.911 28.991 L296.067 27.076 L297.222 25.133 L298.378 23.163 L299.533 21.164 L300.689 19.137 L301.844 17.083 L303.000 15.000\" class=\"accent\" fill=\"none\"/><circle cx=\"129.66666666666669\" cy=\"113.27586206896552\" r=\"4\" class=\"head-ink\"/><circle cx=\"216.33333333333334\" cy=\"93.62068965517241\" r=\"4\" class=\"head\"/><text x=\"101\" y=\"25\" text-anchor=\"middle\">y=x²</text><text x=\"274\" y=\"29\" text-anchor=\"middle\">shifted</text><text x=\"236\" y=\"145\" text-anchor=\"middle\">vertex (2,1)</text>"
  ],
  [
   "Rational range and the disappearing quadratic coefficient",
   "An unattained horizontal asymptote",
   "math_qa-rational-range",
   "At x=0 the output is 1/2; toward either infinity output approaches but never reaches 1.",
   "Why must y=1 be excluded even when the discriminant is zero?",
   "<text x=\"170\" y=\"19\" text-anchor=\"middle\">Upper asymptote is never attained</text><line x1=\"30\" y1=\"145\" x2=\"318\" y2=\"145\" class=\"\"/><line x1=\"170\" y1=\"145\" x2=\"170\" y2=\"34\" class=\"\"/><line x1=\"30\" y1=\"45\" x2=\"318\" y2=\"45\" class=\"dash\"/><text x=\"314\" y=\"39\" text-anchor=\"end\">y=1</text><text x=\"178\" y=\"100\" text-anchor=\"start\">1/2</text><path class=\"accent\" d=\"M34.0 47.9 L36.0 48.0 L38.0 48.1 L40.0 48.2 L42.0 48.3 L44.0 48.4 L46.0 48.5 L48.0 48.6 L50.0 48.7 L52.0 48.8 L54.0 48.9 L56.0 49.1 L58.0 49.2 L60.0 49.3 L62.0 49.5 L64.0 49.6 L66.0 49.8 L68.0 50.0 L70.0 50.2 L72.0 50.4 L74.0 50.6 L76.0 50.8 L78.0 51.0 L80.0 51.2 L82.0 51.5 L84.0 51.7 L86.0 52.0 L88.0 52.3 L90.0 52.6 L92.0 53.0 L94.0 53.3 L96.0 53.7 L98.0 54.1 L100.0 54.5 L102.0 55.0 L104.0 55.5 L106.0 56.0 L108.0 56.5 L110.0 57.1 L112.0 57.8 L114.0 58.4 L116.0 59.2 L118.0 59.9 L120.0 60.8 L122.0 61.7 L124.0 62.6 L126.0 63.7 L128.0 64.8 L130.0 65.9 L132.0 67.2 L134.0 68.5 L136.0 70.0 L138.0 71.5 L140.0 73.1 L142.0 74.8 L144.0 76.5 L146.0 78.3 L148.0 80.2 L150.0 82.1 L152.0 84.0 L154.0 85.9 L156.0 87.7 L158.0 89.4 L160.0 91.0 L162.0 92.4 L164.0 93.5 L166.0 94.3 L168.0 94.8 L170.0 95.0 L172.0 94.8 L174.0 94.3 L176.0 93.5 L178.0 92.4 L180.0 91.0 L182.0 89.4 L184.0 87.7 L186.0 85.9 L188.0 84.0 L190.0 82.1 L192.0 80.2 L194.0 78.3 L196.0 76.5 L198.0 74.8 L200.0 73.1 L202.0 71.5 L204.0 70.0 L206.0 68.5 L208.0 67.2 L210.0 65.9 L212.0 64.8 L214.0 63.7 L216.0 62.6 L218.0 61.7 L220.0 60.8 L222.0 59.9 L224.0 59.2 L226.0 58.4 L228.0 57.8 L230.0 57.1 L232.0 56.5 L234.0 56.0 L236.0 55.5 L238.0 55.0 L240.0 54.5 L242.0 54.1 L244.0 53.7 L246.0 53.3 L248.0 53.0 L250.0 52.6 L252.0 52.3 L254.0 52.0 L256.0 51.7 L258.0 51.5 L260.0 51.2 L262.0 51.0 L264.0 50.8 L266.0 50.6 L268.0 50.4 L270.0 50.2 L272.0 50.0 L274.0 49.8 L276.0 49.6 L278.0 49.5 L280.0 49.3 L282.0 49.2 L284.0 49.1 L286.0 48.9 L288.0 48.8 L290.0 48.7 L292.0 48.6 L294.0 48.5 L296.0 48.4 L298.0 48.3 L300.0 48.2 L302.0 48.1 L304.0 48.0 L306.0 47.9\"/><circle cx=\"170\" cy=\"95\" r=\"3.3\" class=\"head\"/><text x=\"319\" y=\"151\" text-anchor=\"end\">x</text>"
  ]
 ],
 "Limits and continuity": [
  [
   "One-sided finite and infinite limits",
   "Opposite infinite sides",
   "math_mc-001",
   "At x=0, the two branches of 1/x diverge in opposite directions.",
   "Does a two-sided extended limit of 1/x exist at zero?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Opposite signs</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−3</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−4</text><line x1=\"42.0\" y1=\"99.2\" x2=\"309.0\" y2=\"99.2\" class=\"gridline\"/><text x=\"34.0\" y=\"103.2\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"49.8\" x2=\"309.0\" y2=\"49.8\" class=\"gridline\"/><text x=\"34.0\" y=\"53.8\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">4</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,78.6 42.6,78.6 43.1,78.7 43.7,78.7 44.2,78.7 44.8,78.7 45.3,78.7 45.9,78.7 46.4,78.8 47.0,78.8 47.5,78.8 48.1,78.8 48.7,78.8 49.2,78.9 49.8,78.9 50.3,78.9 50.9,78.9 51.4,78.9 52.0,79.0 52.5,79.0 53.1,79.0 53.6,79.0 54.2,79.0 54.8,79.1 55.3,79.1 55.9,79.1 56.4,79.1 57.0,79.1 57.5,79.2 58.1,79.2 58.6,79.2 59.2,79.2 59.7,79.3 60.3,79.3 60.8,79.3 61.4,79.3 62.0,79.4 62.5,79.4 63.1,79.4 63.6,79.4 64.2,79.4 64.7,79.5 65.3,79.5 65.8,79.5 66.4,79.5 66.9,79.6 67.5,79.6 68.1,79.6 68.6,79.7 69.2,79.7 69.7,79.7 70.3,79.7 70.8,79.8 71.4,79.8 71.9,79.8 72.5,79.8 73.0,79.9 73.6,79.9 74.2,79.9 74.7,80.0 75.3,80.0 75.8,80.0 76.4,80.1 76.9,80.1 77.5,80.1 78.0,80.2 78.6,80.2 79.1,80.2 79.7,80.2 80.3,80.3 80.8,80.3 81.4,80.3 81.9,80.4 82.5,80.4 83.0,80.5 83.6,80.5 84.1,80.5 84.7,80.6 85.2,80.6 85.8,80.6 86.4,80.7 86.9,80.7 87.5,80.8 88.0,80.8 88.6,80.8 89.1,80.9 89.7,80.9 90.2,81.0 90.8,81.0 91.3,81.0 91.9,81.1 92.5,81.1 93.0,81.2 93.6,81.2 94.1,81.3 94.7,81.3 95.2,81.4 95.8,81.4 96.3,81.5 96.9,81.5 97.4,81.6 98.0,81.6 98.5,81.7 99.1,81.7 99.7,81.8 100.2,81.8 100.8,81.9 101.3,81.9 101.9,82.0 102.4,82.0 103.0,82.1 103.5,82.2 104.1,82.2 104.6,82.3 105.2,82.3 105.8,82.4 106.3,82.5 106.9,82.5 107.4,82.6 108.0,82.7 108.5,82.7 109.1,82.8 109.6,82.9 110.2,82.9 110.7,83.0 111.3,83.1 111.9,83.2 112.4,83.2 113.0,83.3 113.5,83.4 114.1,83.5 114.6,83.5 115.2,83.6 115.7,83.7 116.3,83.8 116.8,83.9 117.4,84.0 118.0,84.1 118.5,84.2 119.1,84.3 119.6,84.4 120.2,84.5 120.7,84.6 121.3,84.7 121.8,84.8 122.4,84.9 122.9,85.0 123.5,85.1 124.1,85.2 124.6,85.3 125.2,85.4 125.7,85.6 126.3,85.7 126.8,85.8 127.4,85.9 127.9,86.1 128.5,86.2 129.0,86.4 129.6,86.5 130.1,86.6 130.7,86.8 131.3,86.9 131.8,87.1 132.4,87.3 132.9,87.4 133.5,87.6 134.0,87.8 134.6,88.0 135.1,88.1 135.7,88.3 136.2,88.5 136.8,88.7 137.4,88.9 137.9,89.2 138.5,89.4 139.0,89.6 139.6,89.8 140.1,90.1 140.7,90.3 141.2,90.6 141.8,90.8 142.3,91.1 142.9,91.4 143.5,91.7 144.0,92.0 144.6,92.3 145.1,92.6 145.7,93.0 146.2,93.3 146.8,93.7 147.3,94.1 147.9,94.4 148.4,94.9 149.0,95.3 149.6,95.7 150.1,96.2 150.7,96.7 151.2,97.2 151.8,97.7 152.3,98.3 152.9,98.8 153.4,99.5 154.0,100.1 154.5,100.8 155.1,101.5 155.7,102.2 156.2,103.0 156.8,103.9 157.3,104.8 157.9,105.7 158.4,106.7 159.0,107.8 159.5,109.0 160.1,110.2 160.6,111.6 161.2,113.0 161.7,114.5 162.3,116.2 162.9,118.1 163.4,120.1 164.0,122.2\" class=\"accent\"/><polyline points=\"187.0,26.8 187.6,28.9 188.1,30.9 188.7,32.8 189.3,34.5 189.8,36.0 190.4,37.4 190.9,38.8 191.5,40.0 192.0,41.2 192.6,42.3 193.1,43.3 193.7,44.2 194.2,45.1 194.8,46.0 195.3,46.8 195.9,47.5 196.5,48.2 197.0,48.9 197.6,49.5 198.1,50.2 198.7,50.7 199.2,51.3 199.8,51.8 200.3,52.3 200.9,52.8 201.4,53.3 202.0,53.7 202.6,54.1 203.1,54.6 203.7,54.9 204.2,55.3 204.8,55.7 205.3,56.0 205.9,56.4 206.4,56.7 207.0,57.0 207.5,57.3 208.1,57.6 208.7,57.9 209.2,58.2 209.8,58.4 210.3,58.7 210.9,58.9 211.4,59.2 212.0,59.4 212.5,59.6 213.1,59.8 213.6,60.1 214.2,60.3 214.8,60.5 215.3,60.7 215.9,60.9 216.4,61.0 217.0,61.2 217.5,61.4 218.1,61.6 218.6,61.7 219.2,61.9 219.7,62.1 220.3,62.2 220.9,62.4 221.4,62.5 222.0,62.6 222.5,62.8 223.1,62.9 223.6,63.1 224.2,63.2 224.7,63.3 225.3,63.4 225.8,63.6 226.4,63.7 226.9,63.8 227.5,63.9 228.1,64.0 228.6,64.1 229.2,64.2 229.7,64.3 230.3,64.4 230.8,64.5 231.4,64.6 231.9,64.7 232.5,64.8 233.0,64.9 233.6,65.0 234.2,65.1 234.7,65.2 235.3,65.3 235.8,65.4 236.4,65.5 236.9,65.5 237.5,65.6 238.0,65.7 238.6,65.8 239.1,65.8 239.7,65.9 240.3,66.0 240.8,66.1 241.4,66.1 241.9,66.2 242.5,66.3 243.0,66.3 243.6,66.4 244.1,66.5 244.7,66.5 245.2,66.6 245.8,66.7 246.4,66.7 246.9,66.8 247.5,66.8 248.0,66.9 248.6,67.0 249.1,67.0 249.7,67.1 250.2,67.1 250.8,67.2 251.3,67.2 251.9,67.3 252.5,67.3 253.0,67.4 253.6,67.4 254.1,67.5 254.7,67.5 255.2,67.6 255.8,67.6 256.3,67.7 256.9,67.7 257.4,67.8 258.0,67.8 258.5,67.9 259.1,67.9 259.7,68.0 260.2,68.0 260.8,68.0 261.3,68.1 261.9,68.1 262.4,68.2 263.0,68.2 263.5,68.2 264.1,68.3 264.6,68.3 265.2,68.4 265.8,68.4 266.3,68.4 266.9,68.5 267.4,68.5 268.0,68.5 268.5,68.6 269.1,68.6 269.6,68.7 270.2,68.7 270.7,68.7 271.3,68.8 271.9,68.8 272.4,68.8 273.0,68.8 273.5,68.9 274.1,68.9 274.6,68.9 275.2,69.0 275.7,69.0 276.3,69.0 276.8,69.1 277.4,69.1 278.0,69.1 278.5,69.2 279.1,69.2 279.6,69.2 280.2,69.2 280.7,69.3 281.3,69.3 281.8,69.3 282.4,69.3 282.9,69.4 283.5,69.4 284.1,69.4 284.6,69.5 285.2,69.5 285.7,69.5 286.3,69.5 286.8,69.6 287.4,69.6 287.9,69.6 288.5,69.6 289.0,69.6 289.6,69.7 290.2,69.7 290.7,69.7 291.3,69.7 291.8,69.8 292.4,69.8 292.9,69.8 293.5,69.8 294.0,69.9 294.6,69.9 295.1,69.9 295.7,69.9 296.2,69.9 296.8,70.0 297.4,70.0 297.9,70.0 298.5,70.0 299.0,70.0 299.6,70.1 300.1,70.1 300.7,70.1 301.2,70.1 301.8,70.1 302.3,70.2 302.9,70.2 303.5,70.2 304.0,70.2 304.6,70.2 305.1,70.3 305.7,70.3 306.2,70.3 306.8,70.3 307.3,70.3 307.9,70.3 308.4,70.4 309.0,70.4\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/x</text>"
  ],
  [
   "Polynomial multiplicity at a point",
   "Cancel a removable factor",
   "math_mc-002",
   "The graph of (x²−1)/(x−1) is y=x+1 except for the open circle at (1,2).",
   "What value fills the hole continuously?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Hole at x=1</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"148.8\" y1=\"25.0\" x2=\"148.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"148.8\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"202.2\" y1=\"25.0\" x2=\"202.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"202.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"104.2\" x2=\"309.0\" y2=\"104.2\" class=\"gridline\"/><text x=\"34.0\" y=\"108.2\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"64.6\" x2=\"309.0\" y2=\"64.6\" class=\"gridline\"/><text x=\"34.0\" y=\"68.6\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">4</text><line x1=\"148.8\" y1=\"25.0\" x2=\"148.8\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"104.2\" x2=\"309.0\" y2=\"104.2\"/><polyline points=\"42.0,124.0 42.7,123.8 43.3,123.5 44.0,123.3 44.7,123.0 45.3,122.8 46.0,122.5 46.6,122.3 47.3,122.0 48.0,121.8 48.6,121.5 49.3,121.3 50.0,121.0 50.6,120.8 51.3,120.6 52.0,120.3 52.6,120.1 53.3,119.8 54.0,119.6 54.6,119.3 55.3,119.1 55.9,118.8 56.6,118.6 57.3,118.3 57.9,118.1 58.6,117.8 59.3,117.6 59.9,117.4 60.6,117.1 61.3,116.9 61.9,116.6 62.6,116.4 63.3,116.1 63.9,115.9 64.6,115.6 65.2,115.4 65.9,115.1 66.6,114.9 67.2,114.6 67.9,114.4 68.6,114.1 69.2,113.9 69.9,113.7 70.6,113.4 71.2,113.2 71.9,112.9 72.6,112.7 73.2,112.4 73.9,112.2 74.5,111.9 75.2,111.7 75.9,111.4 76.5,111.2 77.2,110.9 77.9,110.7 78.5,110.5 79.2,110.2 79.9,110.0 80.5,109.7 81.2,109.5 81.8,109.2 82.5,109.0 83.2,108.7 83.8,108.5 84.5,108.2 85.2,108.0 85.8,107.7 86.5,107.5 87.2,107.3 87.8,107.0 88.5,106.8 89.2,106.5 89.8,106.3 90.5,106.0 91.1,105.8 91.8,105.5 92.5,105.3 93.1,105.0 93.8,104.8 94.5,104.5 95.1,104.3 95.8,104.1 96.5,103.8 97.1,103.6 97.8,103.3 98.5,103.1 99.1,102.8 99.8,102.6 100.4,102.3 101.1,102.1 101.8,101.8 102.4,101.6 103.1,101.3 103.8,101.1 104.4,100.9 105.1,100.6 105.8,100.4 106.4,100.1 107.1,99.9 107.8,99.6 108.4,99.4 109.1,99.1 109.7,98.9 110.4,98.6 111.1,98.4 111.7,98.1 112.4,97.9 113.1,97.6 113.7,97.4 114.4,97.2 115.1,96.9 115.7,96.7 116.4,96.4 117.1,96.2 117.7,95.9 118.4,95.7 119.0,95.4 119.7,95.2 120.4,94.9 121.0,94.7 121.7,94.4 122.4,94.2 123.0,94.0 123.7,93.7 124.4,93.5 125.0,93.2 125.7,93.0 126.3,92.7 127.0,92.5 127.7,92.2 128.3,92.0 129.0,91.7 129.7,91.5 130.3,91.2 131.0,91.0 131.7,90.8 132.3,90.5 133.0,90.3 133.7,90.0 134.3,89.8 135.0,89.5 135.6,89.3 136.3,89.0 137.0,88.8 137.6,88.5 138.3,88.3 139.0,88.0 139.6,87.8 140.3,87.6 141.0,87.3 141.6,87.1 142.3,86.8 143.0,86.6 143.6,86.3 144.3,86.1 144.9,85.8 145.6,85.6 146.3,85.3 146.9,85.1 147.6,84.8 148.3,84.6 148.9,84.4 149.6,84.1 150.3,83.9 150.9,83.6 151.6,83.4 152.3,83.1 152.9,82.9 153.6,82.6 154.2,82.4 154.9,82.1 155.6,81.9 156.2,81.6 156.9,81.4 157.6,81.2 158.2,80.9 158.9,80.7 159.6,80.4 160.2,80.2 160.9,79.9 161.5,79.7 162.2,79.4 162.9,79.2 163.5,78.9 164.2,78.7 164.9,78.4 165.5,78.2 166.2,77.9 166.9,77.7 167.5,77.5 168.2,77.2 168.9,77.0 169.5,76.7 170.2,76.5 170.8,76.2 171.5,76.0 172.2,75.7 172.8,75.5 173.5,75.2 174.2,75.0 174.8,74.7 175.5,74.5 176.2,74.3 176.8,74.0 177.5,73.8 178.2,73.5 178.8,73.3 179.5,73.0 180.1,72.8 180.8,72.5 181.5,72.3 182.1,72.0 182.8,71.8 183.5,71.5 184.1,71.3 184.8,71.1 185.5,70.8 186.1,70.6 186.8,70.3 187.5,70.1 188.1,69.8 188.8,69.6 189.4,69.3 190.1,69.1 190.8,68.8 191.4,68.6 192.1,68.3 192.8,68.1 193.4,67.9 194.1,67.6 194.8,67.4 195.4,67.1 196.1,66.9 196.7,66.6 197.4,66.4 198.1,66.1 198.7,65.9 199.4,65.6 200.1,65.4 200.7,65.1 201.4,64.9\"/><polyline points=\"203.0,64.3 203.4,64.1 203.9,64.0 204.3,63.8 204.8,63.6 205.2,63.5 205.7,63.3 206.1,63.2 206.5,63.0 207.0,62.8 207.4,62.7 207.9,62.5 208.3,62.3 208.7,62.2 209.2,62.0 209.6,61.8 210.1,61.7 210.5,61.5 211.0,61.4 211.4,61.2 211.8,61.0 212.3,60.9 212.7,60.7 213.2,60.5 213.6,60.4 214.0,60.2 214.5,60.0 214.9,59.9 215.4,59.7 215.8,59.6 216.3,59.4 216.7,59.2 217.1,59.1 217.6,58.9 218.0,58.7 218.5,58.6 218.9,58.4 219.3,58.2 219.8,58.1 220.2,57.9 220.7,57.8 221.1,57.6 221.6,57.4 222.0,57.3 222.4,57.1 222.9,56.9 223.3,56.8 223.8,56.6 224.2,56.4 224.6,56.3 225.1,56.1 225.5,56.0 226.0,55.8 226.4,55.6 226.9,55.5 227.3,55.3 227.7,55.1 228.2,55.0 228.6,54.8 229.1,54.6 229.5,54.5 229.9,54.3 230.4,54.1 230.8,54.0 231.3,53.8 231.7,53.7 232.2,53.5 232.6,53.3 233.0,53.2 233.5,53.0 233.9,52.8 234.4,52.7 234.8,52.5 235.2,52.3 235.7,52.2 236.1,52.0 236.6,51.9 237.0,51.7 237.5,51.5 237.9,51.4 238.3,51.2 238.8,51.0 239.2,50.9 239.7,50.7 240.1,50.5 240.5,50.4 241.0,50.2 241.4,50.1 241.9,49.9 242.3,49.7 242.8,49.6 243.2,49.4 243.6,49.2 244.1,49.1 244.5,48.9 245.0,48.7 245.4,48.6 245.8,48.4 246.3,48.3 246.7,48.1 247.2,47.9 247.6,47.8 248.1,47.6 248.5,47.4 248.9,47.3 249.4,47.1 249.8,46.9 250.3,46.8 250.7,46.6 251.1,46.5 251.6,46.3 252.0,46.1 252.5,46.0 252.9,45.8 253.4,45.6 253.8,45.5 254.2,45.3 254.7,45.1 255.1,45.0 255.6,44.8 256.0,44.7 256.4,44.5 256.9,44.3 257.3,44.2 257.8,44.0 258.2,43.8 258.7,43.7 259.1,43.5 259.5,43.3 260.0,43.2 260.4,43.0 260.9,42.9 261.3,42.7 261.7,42.5 262.2,42.4 262.6,42.2 263.1,42.0 263.5,41.9 264.0,41.7 264.4,41.5 264.8,41.4 265.3,41.2 265.7,41.0 266.2,40.9 266.6,40.7 267.0,40.6 267.5,40.4 267.9,40.2 268.4,40.1 268.8,39.9 269.3,39.7 269.7,39.6 270.1,39.4 270.6,39.2 271.0,39.1 271.5,38.9 271.9,38.8 272.3,38.6 272.8,38.4 273.2,38.3 273.7,38.1 274.1,37.9 274.6,37.8 275.0,37.6 275.4,37.4 275.9,37.3 276.3,37.1 276.8,37.0 277.2,36.8 277.6,36.6 278.1,36.5 278.5,36.3 279.0,36.1 279.4,36.0 279.9,35.8 280.3,35.6 280.7,35.5 281.2,35.3 281.6,35.2 282.1,35.0 282.5,34.8 282.9,34.7 283.4,34.5 283.8,34.3 284.3,34.2 284.7,34.0 285.2,33.8 285.6,33.7 286.0,33.5 286.5,33.4 286.9,33.2 287.4,33.0 287.8,32.9 288.2,32.7 288.7,32.5 289.1,32.4 289.6,32.2 290.0,32.0 290.5,31.9 290.9,31.7 291.3,31.6 291.8,31.4 292.2,31.2 292.7,31.1 293.1,30.9 293.5,30.7 294.0,30.6 294.4,30.4 294.9,30.2 295.3,30.1 295.8,29.9 296.2,29.7 296.6,29.6 297.1,29.4 297.5,29.3 298.0,29.1 298.4,28.9 298.8,28.8 299.3,28.6 299.7,28.4 300.2,28.3 300.6,28.1 301.1,27.9 301.5,27.8 301.9,27.6 302.4,27.5 302.8,27.3 303.3,27.1 303.7,27.0 304.1,26.8 304.6,26.6 305.0,26.5 305.5,26.3 305.9,26.1 306.4,26.0 306.8,25.8 307.2,25.7 307.7,25.5 308.1,25.3 308.6,25.2 309.0,25.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x+1 (x≠1)</text><circle cx=\"202.2\" cy=\"64.6\" r=\"3.6\" fill=\"var(--study-bg)\"/>"
  ],
  [
   "Vanishing oscillatory factors",
   "An oscillation squeezed to zero",
   "math_mc-003",
   "The damped oscillation x sin(1/x) stays between ±|x|.",
   "Why does x sin(1/x) approach zero?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Shrinking envelope</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−0.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polygon points=\"42.0,25.0 45.3,26.2 48.7,27.5 52.0,28.7 55.3,30.0 58.7,31.2 62.0,32.4 65.4,33.7 68.7,34.9 72.0,36.1 75.4,37.4 78.7,38.6 82.1,39.9 85.4,41.1 88.7,42.3 92.1,43.6 95.4,44.8 98.7,46.0 102.1,47.3 105.4,48.5 108.8,49.8 112.1,51.0 115.4,52.2 118.8,53.5 122.1,54.7 125.4,55.9 128.8,57.2 132.1,58.4 135.4,59.6 138.8,60.9 142.1,62.1 145.5,63.4 148.8,64.6 152.1,65.8 155.5,67.1 158.8,68.3 162.2,69.5 165.5,70.8 168.8,72.0 172.2,73.3 175.5,74.5 178.8,73.3 182.2,72.0 185.5,70.8 188.9,69.5 192.2,68.3 195.5,67.1 198.9,65.8 202.2,64.6 205.5,63.4 208.9,62.1 212.2,60.9 215.6,59.6 218.9,58.4 222.2,57.2 225.6,55.9 228.9,54.7 232.2,53.5 235.6,52.2 238.9,51.0 242.2,49.8 245.6,48.5 248.9,47.3 252.3,46.0 255.6,44.8 258.9,43.6 262.3,42.3 265.6,41.1 268.9,39.9 272.3,38.6 275.6,37.4 279.0,36.1 282.3,34.9 285.6,33.7 289.0,32.4 292.3,31.2 295.6,30.0 299.0,28.7 302.3,27.5 305.7,26.2 309.0,25.0 309.0,124.0 305.7,122.8 302.3,121.5 299.0,120.3 295.6,119.0 292.3,117.8 289.0,116.6 285.6,115.3 282.3,114.1 279.0,112.9 275.6,111.6 272.3,110.4 268.9,109.2 265.6,107.9 262.3,106.7 258.9,105.4 255.6,104.2 252.3,103.0 248.9,101.7 245.6,100.5 242.2,99.2 238.9,98.0 235.6,96.8 232.2,95.5 228.9,94.3 225.6,93.1 222.2,91.8 218.9,90.6 215.6,89.3 212.2,88.1 208.9,86.9 205.5,85.6 202.2,84.4 198.9,83.2 195.5,81.9 192.2,80.7 188.9,79.5 185.5,78.2 182.2,77.0 178.8,75.7 175.5,74.5 172.2,75.7 168.8,77.0 165.5,78.2 162.2,79.4 158.8,80.7 155.5,81.9 152.1,83.2 148.8,84.4 145.5,85.6 142.1,86.9 138.8,88.1 135.4,89.3 132.1,90.6 128.8,91.8 125.4,93.1 122.1,94.3 118.8,95.5 115.4,96.8 112.1,98.0 108.8,99.2 105.4,100.5 102.1,101.7 98.7,103.0 95.4,104.2 92.1,105.4 88.7,106.7 85.4,107.9 82.1,109.2 78.7,110.4 75.4,111.6 72.0,112.9 68.7,114.1 65.4,115.3 62.0,116.6 58.7,117.8 55.3,119.0 52.0,120.3 48.7,121.5 45.3,122.8 42.0,124.0\" class=\"warn-fill\"/><polyline points=\"42.0,32.8 42.6,32.9 43.1,33.0 43.7,33.0 44.2,33.1 44.8,33.2 45.3,33.2 45.9,33.3 46.4,33.4 47.0,33.4 47.5,33.5 48.1,33.6 48.6,33.6 49.2,33.7 49.8,33.8 50.3,33.9 50.9,33.9 51.4,34.0 52.0,34.1 52.5,34.2 53.1,34.2 53.6,34.3 54.2,34.4 54.7,34.5 55.3,34.6 55.9,34.6 56.4,34.7 57.0,34.8 57.5,34.9 58.1,35.0 58.6,35.1 59.2,35.2 59.7,35.3 60.3,35.4 60.8,35.4 61.4,35.5 61.9,35.6 62.5,35.7 63.1,35.8 63.6,35.9 64.2,36.0 64.7,36.1 65.3,36.2 65.8,36.3 66.4,36.5 66.9,36.6 67.5,36.7 68.0,36.8 68.6,36.9 69.1,37.0 69.7,37.1 70.3,37.2 70.8,37.4 71.4,37.5 71.9,37.6 72.5,37.7 73.0,37.9 73.6,38.0 74.1,38.1 74.7,38.3 75.2,38.4 75.8,38.5 76.3,38.7 76.9,38.8 77.5,38.9 78.0,39.1 78.6,39.2 79.1,39.4 79.7,39.5 80.2,39.7 80.8,39.8 81.3,40.0 81.9,40.2 82.4,40.3 83.0,40.5 83.6,40.6 84.1,40.8 84.7,41.0 85.2,41.2 85.8,41.3 86.3,41.5 86.9,41.7 87.4,41.9 88.0,42.1 88.5,42.3 89.1,42.5 89.6,42.7 90.2,42.9 90.8,43.1 91.3,43.3 91.9,43.5 92.4,43.7 93.0,43.9 93.5,44.2 94.1,44.4 94.6,44.6 95.2,44.8 95.7,45.1 96.3,45.3 96.8,45.6 97.4,45.8 98.0,46.1 98.5,46.3 99.1,46.6 99.6,46.9 100.2,47.1 100.7,47.4 101.3,47.7 101.8,48.0 102.4,48.3 102.9,48.6 103.5,48.9 104.1,49.2 104.6,49.5 105.2,49.8 105.7,50.1 106.3,50.5 106.8,50.8 107.4,51.1 107.9,51.5 108.5,51.8 109.0,52.2 109.6,52.5 110.1,52.9 110.7,53.3 111.3,53.7 111.8,54.1 112.4,54.5 112.9,54.9 113.5,55.3 114.0,55.7 114.6,56.1 115.1,56.6 115.7,57.0 116.2,57.4 116.8,57.9 117.3,58.4 117.9,58.8 118.5,59.3 119.0,59.8 119.6,60.3 120.1,60.8 120.7,61.3 121.2,61.8 121.8,62.3 122.3,62.9 122.9,63.4 123.4,64.0 124.0,64.5 124.5,65.1 125.1,65.7 125.7,66.2 126.2,66.8 126.8,67.4 127.3,68.0 127.9,68.6 128.4,69.3 129.0,69.9 129.5,70.5 130.1,71.1 130.6,71.8 131.2,72.4 131.8,73.0 132.3,73.7 132.9,74.3 133.4,75.0 134.0,75.6 134.5,76.3 135.1,76.9 135.6,77.5 136.2,78.2 136.7,78.8 137.3,79.4 137.8,80.0 138.4,80.6 139.0,81.1 139.5,81.7 140.1,82.2 140.6,82.7 141.2,83.2 141.7,83.6 142.3,84.0 142.8,84.3 143.4,84.6 143.9,84.9 144.5,85.1 145.0,85.2 145.6,85.2 146.2,85.2 146.7,85.1 147.3,85.0 147.8,84.7 148.4,84.3 148.9,83.9 149.5,83.3 150.0,82.6 150.6,81.9 151.1,81.0 151.7,80.0 152.3,78.9 152.8,77.8 153.4,76.6 153.9,75.3 154.5,74.0 155.0,72.7 155.6,71.5 156.1,70.4 156.7,69.4 157.2,68.7 157.8,68.3 158.3,68.2 158.9,68.5 159.5,69.2 160.0,70.3 160.6,71.9 161.1,73.7 161.7,75.7 162.2,77.4 162.8,78.6 163.3,79.0 163.9,78.3 164.4,76.5 165.0,74.0 165.5,71.7 166.1,71.0 166.7,72.6 167.2,75.7 167.8,77.4 168.3,75.2 168.9,72.1 169.4,74.5 170.0,76.2 170.5,72.7 171.1,76.0 171.6,74.6 172.2,74.0 172.7,75.5 173.3,75.2 173.9,74.7 174.4,74.6 175.0,74.7\"/><polyline points=\"176.0,74.7 176.6,74.6 177.1,74.7 177.7,75.2 178.3,75.5 178.8,74.0 179.4,74.6 179.9,76.0 180.5,72.7 181.0,76.2 181.6,74.5 182.1,72.1 182.7,75.2 183.2,77.4 183.8,75.7 184.3,72.6 184.9,71.0 185.5,71.7 186.0,74.0 186.6,76.5 187.1,78.3 187.7,79.0 188.2,78.6 188.8,77.4 189.3,75.7 189.9,73.7 190.4,71.9 191.0,70.3 191.5,69.2 192.1,68.5 192.7,68.2 193.2,68.3 193.8,68.7 194.3,69.4 194.9,70.4 195.4,71.5 196.0,72.7 196.5,74.0 197.1,75.3 197.6,76.6 198.2,77.8 198.7,78.9 199.3,80.0 199.9,81.0 200.4,81.9 201.0,82.6 201.5,83.3 202.1,83.9 202.6,84.3 203.2,84.7 203.7,85.0 204.3,85.1 204.8,85.2 205.4,85.2 206.0,85.2 206.5,85.1 207.1,84.9 207.6,84.6 208.2,84.3 208.7,84.0 209.3,83.6 209.8,83.2 210.4,82.7 210.9,82.2 211.5,81.7 212.0,81.1 212.6,80.6 213.2,80.0 213.7,79.4 214.3,78.8 214.8,78.2 215.4,77.5 215.9,76.9 216.5,76.3 217.0,75.6 217.6,75.0 218.1,74.3 218.7,73.7 219.2,73.0 219.8,72.4 220.4,71.8 220.9,71.1 221.5,70.5 222.0,69.9 222.6,69.3 223.1,68.6 223.7,68.0 224.2,67.4 224.8,66.8 225.3,66.2 225.9,65.7 226.5,65.1 227.0,64.5 227.6,64.0 228.1,63.4 228.7,62.9 229.2,62.3 229.8,61.8 230.3,61.3 230.9,60.8 231.4,60.3 232.0,59.8 232.5,59.3 233.1,58.8 233.7,58.4 234.2,57.9 234.8,57.4 235.3,57.0 235.9,56.6 236.4,56.1 237.0,55.7 237.5,55.3 238.1,54.9 238.6,54.5 239.2,54.1 239.7,53.7 240.3,53.3 240.9,52.9 241.4,52.5 242.0,52.2 242.5,51.8 243.1,51.5 243.6,51.1 244.2,50.8 244.7,50.5 245.3,50.1 245.8,49.8 246.4,49.5 246.9,49.2 247.5,48.9 248.1,48.6 248.6,48.3 249.2,48.0 249.7,47.7 250.3,47.4 250.8,47.1 251.4,46.9 251.9,46.6 252.5,46.3 253.0,46.1 253.6,45.8 254.2,45.6 254.7,45.3 255.3,45.1 255.8,44.8 256.4,44.6 256.9,44.4 257.5,44.2 258.0,43.9 258.6,43.7 259.1,43.5 259.7,43.3 260.2,43.1 260.8,42.9 261.4,42.7 261.9,42.5 262.5,42.3 263.0,42.1 263.6,41.9 264.1,41.7 264.7,41.5 265.2,41.3 265.8,41.2 266.3,41.0 266.9,40.8 267.4,40.6 268.0,40.5 268.6,40.3 269.1,40.2 269.7,40.0 270.2,39.8 270.8,39.7 271.3,39.5 271.9,39.4 272.4,39.2 273.0,39.1 273.5,38.9 274.1,38.8 274.7,38.7 275.2,38.5 275.8,38.4 276.3,38.3 276.9,38.1 277.4,38.0 278.0,37.9 278.5,37.7 279.1,37.6 279.6,37.5 280.2,37.4 280.7,37.2 281.3,37.1 281.9,37.0 282.4,36.9 283.0,36.8 283.5,36.7 284.1,36.6 284.6,36.5 285.2,36.3 285.7,36.2 286.3,36.1 286.8,36.0 287.4,35.9 287.9,35.8 288.5,35.7 289.1,35.6 289.6,35.5 290.2,35.4 290.7,35.4 291.3,35.3 291.8,35.2 292.4,35.1 292.9,35.0 293.5,34.9 294.0,34.8 294.6,34.7 295.1,34.6 295.7,34.6 296.3,34.5 296.8,34.4 297.4,34.3 297.9,34.2 298.5,34.2 299.0,34.1 299.6,34.0 300.1,33.9 300.7,33.9 301.2,33.8 301.8,33.7 302.4,33.6 302.9,33.6 303.5,33.5 304.0,33.4 304.6,33.4 305.1,33.3 305.7,33.2 306.2,33.2 306.8,33.1 307.3,33.0 307.9,33.0 308.4,32.9 309.0,32.8\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x sin(1/x)</text><polyline points=\"42.0,25.0 43.1,25.4 44.2,25.8 45.3,26.2 46.5,26.6 47.6,27.1 48.7,27.5 49.8,27.9 50.9,28.3 52.0,28.7 53.1,29.1 54.2,29.5 55.3,30.0 56.5,30.4 57.6,30.8 58.7,31.2 59.8,31.6 60.9,32.0 62.0,32.4 63.1,32.8 64.2,33.2 65.4,33.7 66.5,34.1 67.6,34.5 68.7,34.9 69.8,35.3 70.9,35.7 72.0,36.1 73.2,36.5 74.3,37.0 75.4,37.4 76.5,37.8 77.6,38.2 78.7,38.6 79.8,39.0 80.9,39.4 82.1,39.9 83.2,40.3 84.3,40.7 85.4,41.1 86.5,41.5 87.6,41.9 88.7,42.3 89.8,42.7 91.0,43.2 92.1,43.6 93.2,44.0 94.3,44.4 95.4,44.8 96.5,45.2 97.6,45.6 98.7,46.0 99.8,46.5 101.0,46.9 102.1,47.3 103.2,47.7 104.3,48.1 105.4,48.5 106.5,48.9 107.6,49.3 108.8,49.8 109.9,50.2 111.0,50.6 112.1,51.0 113.2,51.4 114.3,51.8 115.4,52.2 116.5,52.6 117.6,53.0 118.8,53.5 119.9,53.9 121.0,54.3 122.1,54.7 123.2,55.1 124.3,55.5 125.4,55.9 126.5,56.3 127.7,56.8 128.8,57.2 129.9,57.6 131.0,58.0 132.1,58.4 133.2,58.8 134.3,59.2 135.4,59.6 136.6,60.1 137.7,60.5 138.8,60.9 139.9,61.3 141.0,61.7 142.1,62.1 143.2,62.5 144.4,62.9 145.5,63.4 146.6,63.8 147.7,64.2 148.8,64.6 149.9,65.0 151.0,65.4 152.1,65.8 153.2,66.2 154.4,66.7 155.5,67.1 156.6,67.5 157.7,67.9 158.8,68.3 159.9,68.7 161.0,69.1 162.2,69.5 163.3,70.0 164.4,70.4 165.5,70.8 166.6,71.2 167.7,71.6 168.8,72.0 169.9,72.4 171.1,72.9 172.2,73.3 173.3,73.7 174.4,74.1 175.5,74.5 176.6,74.1 177.7,73.7 178.8,73.3 180.0,72.8 181.1,72.4 182.2,72.0 183.3,71.6 184.4,71.2 185.5,70.8 186.6,70.4 187.7,70.0 188.9,69.5 190.0,69.1 191.1,68.7 192.2,68.3 193.3,67.9 194.4,67.5 195.5,67.1 196.6,66.7 197.8,66.2 198.9,65.8 200.0,65.4 201.1,65.0 202.2,64.6 203.3,64.2 204.4,63.8 205.5,63.4 206.7,62.9 207.8,62.5 208.9,62.1 210.0,61.7 211.1,61.3 212.2,60.9 213.3,60.5 214.4,60.1 215.6,59.6 216.7,59.2 217.8,58.8 218.9,58.4 220.0,58.0 221.1,57.6 222.2,57.2 223.3,56.8 224.5,56.3 225.6,55.9 226.7,55.5 227.8,55.1 228.9,54.7 230.0,54.3 231.1,53.9 232.2,53.5 233.3,53.0 234.5,52.6 235.6,52.2 236.7,51.8 237.8,51.4 238.9,51.0 240.0,50.6 241.1,50.2 242.2,49.8 243.4,49.3 244.5,48.9 245.6,48.5 246.7,48.1 247.8,47.7 248.9,47.3 250.0,46.9 251.2,46.5 252.3,46.0 253.4,45.6 254.5,45.2 255.6,44.8 256.7,44.4 257.8,44.0 258.9,43.6 260.0,43.2 261.2,42.7 262.3,42.3 263.4,41.9 264.5,41.5 265.6,41.1 266.7,40.7 267.8,40.3 268.9,39.9 270.1,39.4 271.2,39.0 272.3,38.6 273.4,38.2 274.5,37.8 275.6,37.4 276.7,37.0 277.9,36.5 279.0,36.1 280.1,35.7 281.2,35.3 282.3,34.9 283.4,34.5 284.5,34.1 285.6,33.7 286.8,33.2 287.9,32.8 289.0,32.4 290.1,32.0 291.2,31.6 292.3,31.2 293.4,30.8 294.5,30.4 295.6,30.0 296.8,29.5 297.9,29.1 299.0,28.7 300.1,28.3 301.2,27.9 302.3,27.5 303.4,27.1 304.6,26.7 305.7,26.2 306.8,25.8 307.9,25.4 309.0,25.0\" class=\"accent-dash\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent-dash\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">±|x|</text><line x1=\"42.0\" y1=\"124.0\" x2=\"175.5\" y2=\"74.5\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"74.5\" x2=\"309.0\" y2=\"124.0\" class=\"accent-dash\"/>"
  ],
  [
   "Sign and fractional part at a jump",
   "Fractional-part jumps",
   "math_mc-004",
   "Open circles are left limits at integers; filled circles are actual values 0.",
   "What are the one-sided limits at x=1?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Each period restarts</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"113.0\" x2=\"309.0\" y2=\"113.0\" class=\"gridline\"/><text x=\"34.0\" y=\"117.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"39.7\" x2=\"309.0\" y2=\"39.7\" class=\"gridline\"/><text x=\"34.0\" y=\"43.7\" text-anchor=\"end\">1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"113.0\" x2=\"309.0\" y2=\"113.0\"/><polyline points=\"42.0,113.0 42.3,112.7 42.6,112.4 42.8,112.1 43.1,111.8 43.4,111.5 43.7,111.2 43.9,110.9 44.2,110.6 44.5,110.3 44.8,110.0 45.1,109.6 45.3,109.3 45.6,109.0 45.9,108.7 46.2,108.4 46.4,108.1 46.7,107.8 47.0,107.5 47.3,107.2 47.6,106.9 47.8,106.6 48.1,106.3 48.4,106.0 48.7,105.7 48.9,105.4 49.2,105.1 49.5,104.8 49.8,104.5 50.0,104.2 50.3,103.9 50.6,103.5 50.9,103.2 51.2,102.9 51.4,102.6 51.7,102.3 52.0,102.0 52.3,101.7 52.5,101.4 52.8,101.1 53.1,100.8 53.4,100.5 53.7,100.2 53.9,99.9 54.2,99.6 54.5,99.3 54.8,99.0 55.0,98.7 55.3,98.4 55.6,98.1 55.9,97.8 56.2,97.4 56.4,97.1 56.7,96.8 57.0,96.5 57.3,96.2 57.5,95.9 57.8,95.6 58.1,95.3 58.4,95.0 58.7,94.7 58.9,94.4 59.2,94.1 59.5,93.8 59.8,93.5 60.0,93.2 60.3,92.9 60.6,92.6 60.9,92.3 61.2,92.0 61.4,91.7 61.7,91.3 62.0,91.0 62.3,90.7 62.5,90.4 62.8,90.1 63.1,89.8 63.4,89.5 63.7,89.2 63.9,88.9 64.2,88.6 64.5,88.3 64.8,88.0 65.0,87.7 65.3,87.4 65.6,87.1 65.9,86.8 66.1,86.5 66.4,86.2 66.7,85.9 67.0,85.6 67.3,85.3 67.5,84.9 67.8,84.6 68.1,84.3 68.4,84.0 68.6,83.7 68.9,83.4 69.2,83.1 69.5,82.8 69.8,82.5 70.0,82.2 70.3,81.9 70.6,81.6 70.9,81.3 71.1,81.0 71.4,80.7 71.7,80.4 72.0,80.1 72.3,79.8 72.5,79.5 72.8,79.2 73.1,78.8 73.4,78.5 73.6,78.2 73.9,77.9 74.2,77.6 74.5,77.3 74.8,77.0 75.0,76.7 75.3,76.4 75.6,76.1 75.9,75.8 76.1,75.5 76.4,75.2 76.7,74.9 77.0,74.6 77.3,74.3 77.5,74.0 77.8,73.7 78.1,73.4 78.4,73.1 78.6,72.7 78.9,72.4 79.2,72.1 79.5,71.8 79.7,71.5 80.0,71.2 80.3,70.9 80.6,70.6 80.9,70.3 81.1,70.0 81.4,69.7 81.7,69.4 82.0,69.1 82.2,68.8 82.5,68.5 82.8,68.2 83.1,67.9 83.4,67.6 83.6,67.3 83.9,67.0 84.2,66.6 84.5,66.3 84.7,66.0 85.0,65.7 85.3,65.4 85.6,65.1 85.9,64.8 86.1,64.5 86.4,64.2 86.7,63.9 87.0,63.6 87.2,63.3 87.5,63.0 87.8,62.7 88.1,62.4 88.4,62.1 88.6,61.8 88.9,61.5 89.2,61.2 89.5,60.9 89.7,60.5 90.0,60.2 90.3,59.9 90.6,59.6 90.9,59.3 91.1,59.0 91.4,58.7 91.7,58.4 92.0,58.1 92.2,57.8 92.5,57.5 92.8,57.2 93.1,56.9 93.4,56.6 93.6,56.3 93.9,56.0 94.2,55.7 94.5,55.4 94.7,55.1 95.0,54.8 95.3,54.5 95.6,54.1 95.8,53.8 96.1,53.5 96.4,53.2 96.7,52.9 97.0,52.6 97.2,52.3 97.5,52.0 97.8,51.7 98.1,51.4 98.3,51.1 98.6,50.8 98.9,50.5 99.2,50.2 99.5,49.9 99.7,49.6 100.0,49.3 100.3,49.0 100.6,48.7 100.8,48.4 101.1,48.0 101.4,47.7 101.7,47.4 102.0,47.1 102.2,46.8 102.5,46.5 102.8,46.2 103.1,45.9 103.3,45.6 103.6,45.3 103.9,45.0 104.2,44.7 104.5,44.4 104.7,44.1 105.0,43.8 105.3,43.5 105.6,43.2 105.8,42.9 106.1,42.6 106.4,42.3 106.7,41.9 107.0,41.6 107.2,41.3 107.5,41.0 107.8,40.7 108.1,40.4 108.3,40.1 108.6,39.8\" class=\"accent\"/><polyline points=\"108.8,113.0 109.0,112.7 109.3,112.4 109.6,112.1 109.9,111.8 110.1,111.5 110.4,111.2 110.7,110.9 111.0,110.6 111.2,110.3 111.5,110.0 111.8,109.6 112.1,109.3 112.4,109.0 112.6,108.7 112.9,108.4 113.2,108.1 113.5,107.8 113.7,107.5 114.0,107.2 114.3,106.9 114.6,106.6 114.9,106.3 115.1,106.0 115.4,105.7 115.7,105.4 116.0,105.1 116.2,104.8 116.5,104.5 116.8,104.2 117.1,103.9 117.4,103.5 117.6,103.2 117.9,102.9 118.2,102.6 118.5,102.3 118.7,102.0 119.0,101.7 119.3,101.4 119.6,101.1 119.9,100.8 120.1,100.5 120.4,100.2 120.7,99.9 121.0,99.6 121.2,99.3 121.5,99.0 121.8,98.7 122.1,98.4 122.4,98.1 122.6,97.8 122.9,97.4 123.2,97.1 123.5,96.8 123.7,96.5 124.0,96.2 124.3,95.9 124.6,95.6 124.8,95.3 125.1,95.0 125.4,94.7 125.7,94.4 126.0,94.1 126.2,93.8 126.5,93.5 126.8,93.2 127.1,92.9 127.3,92.6 127.6,92.3 127.9,92.0 128.2,91.7 128.5,91.3 128.7,91.0 129.0,90.7 129.3,90.4 129.6,90.1 129.8,89.8 130.1,89.5 130.4,89.2 130.7,88.9 131.0,88.6 131.2,88.3 131.5,88.0 131.8,87.7 132.1,87.4 132.3,87.1 132.6,86.8 132.9,86.5 133.2,86.2 133.5,85.9 133.7,85.6 134.0,85.3 134.3,84.9 134.6,84.6 134.8,84.3 135.1,84.0 135.4,83.7 135.7,83.4 136.0,83.1 136.2,82.8 136.5,82.5 136.8,82.2 137.1,81.9 137.3,81.6 137.6,81.3 137.9,81.0 138.2,80.7 138.4,80.4 138.7,80.1 139.0,79.8 139.3,79.5 139.6,79.2 139.8,78.8 140.1,78.5 140.4,78.2 140.7,77.9 140.9,77.6 141.2,77.3 141.5,77.0 141.8,76.7 142.1,76.4 142.3,76.1 142.6,75.8 142.9,75.5 143.2,75.2 143.4,74.9 143.7,74.6 144.0,74.3 144.3,74.0 144.6,73.7 144.8,73.4 145.1,73.1 145.4,72.7 145.7,72.4 145.9,72.1 146.2,71.8 146.5,71.5 146.8,71.2 147.1,70.9 147.3,70.6 147.6,70.3 147.9,70.0 148.2,69.7 148.4,69.4 148.7,69.1 149.0,68.8 149.3,68.5 149.6,68.2 149.8,67.9 150.1,67.6 150.4,67.3 150.7,67.0 150.9,66.6 151.2,66.3 151.5,66.0 151.8,65.7 152.1,65.4 152.3,65.1 152.6,64.8 152.9,64.5 153.2,64.2 153.4,63.9 153.7,63.6 154.0,63.3 154.3,63.0 154.5,62.7 154.8,62.4 155.1,62.1 155.4,61.8 155.7,61.5 155.9,61.2 156.2,60.9 156.5,60.5 156.8,60.2 157.0,59.9 157.3,59.6 157.6,59.3 157.9,59.0 158.2,58.7 158.4,58.4 158.7,58.1 159.0,57.8 159.3,57.5 159.5,57.2 159.8,56.9 160.1,56.6 160.4,56.3 160.7,56.0 160.9,55.7 161.2,55.4 161.5,55.1 161.8,54.8 162.0,54.5 162.3,54.1 162.6,53.8 162.9,53.5 163.2,53.2 163.4,52.9 163.7,52.6 164.0,52.3 164.3,52.0 164.5,51.7 164.8,51.4 165.1,51.1 165.4,50.8 165.7,50.5 165.9,50.2 166.2,49.9 166.5,49.6 166.8,49.3 167.0,49.0 167.3,48.7 167.6,48.4 167.9,48.0 168.1,47.7 168.4,47.4 168.7,47.1 169.0,46.8 169.3,46.5 169.5,46.2 169.8,45.9 170.1,45.6 170.4,45.3 170.6,45.0 170.9,44.7 171.2,44.4 171.5,44.1 171.8,43.8 172.0,43.5 172.3,43.2 172.6,42.9 172.9,42.6 173.1,42.3 173.4,41.9 173.7,41.6 174.0,41.3 174.3,41.0 174.5,40.7 174.8,40.4 175.1,40.1 175.4,39.8\" class=\"accent\"/><polyline points=\"175.5,113.0 175.8,112.7 176.1,112.4 176.3,112.1 176.6,111.8 176.9,111.5 177.2,111.2 177.4,110.9 177.7,110.6 178.0,110.3 178.3,110.0 178.6,109.6 178.8,109.3 179.1,109.0 179.4,108.7 179.7,108.4 179.9,108.1 180.2,107.8 180.5,107.5 180.8,107.2 181.1,106.9 181.3,106.6 181.6,106.3 181.9,106.0 182.2,105.7 182.4,105.4 182.7,105.1 183.0,104.8 183.3,104.5 183.5,104.2 183.8,103.9 184.1,103.5 184.4,103.2 184.7,102.9 184.9,102.6 185.2,102.3 185.5,102.0 185.8,101.7 186.0,101.4 186.3,101.1 186.6,100.8 186.9,100.5 187.2,100.2 187.4,99.9 187.7,99.6 188.0,99.3 188.3,99.0 188.5,98.7 188.8,98.4 189.1,98.1 189.4,97.8 189.7,97.4 189.9,97.1 190.2,96.8 190.5,96.5 190.8,96.2 191.0,95.9 191.3,95.6 191.6,95.3 191.9,95.0 192.2,94.7 192.4,94.4 192.7,94.1 193.0,93.8 193.3,93.5 193.5,93.2 193.8,92.9 194.1,92.6 194.4,92.3 194.7,92.0 194.9,91.7 195.2,91.3 195.5,91.0 195.8,90.7 196.0,90.4 196.3,90.1 196.6,89.8 196.9,89.5 197.2,89.2 197.4,88.9 197.7,88.6 198.0,88.3 198.3,88.0 198.5,87.7 198.8,87.4 199.1,87.1 199.4,86.8 199.6,86.5 199.9,86.2 200.2,85.9 200.5,85.6 200.8,85.3 201.0,84.9 201.3,84.6 201.6,84.3 201.9,84.0 202.1,83.7 202.4,83.4 202.7,83.1 203.0,82.8 203.3,82.5 203.5,82.2 203.8,81.9 204.1,81.6 204.4,81.3 204.6,81.0 204.9,80.7 205.2,80.4 205.5,80.1 205.8,79.8 206.0,79.5 206.3,79.2 206.6,78.8 206.9,78.5 207.1,78.2 207.4,77.9 207.7,77.6 208.0,77.3 208.3,77.0 208.5,76.7 208.8,76.4 209.1,76.1 209.4,75.8 209.6,75.5 209.9,75.2 210.2,74.9 210.5,74.6 210.8,74.3 211.0,74.0 211.3,73.7 211.6,73.4 211.9,73.1 212.1,72.7 212.4,72.4 212.7,72.1 213.0,71.8 213.2,71.5 213.5,71.2 213.8,70.9 214.1,70.6 214.4,70.3 214.6,70.0 214.9,69.7 215.2,69.4 215.5,69.1 215.7,68.8 216.0,68.5 216.3,68.2 216.6,67.9 216.9,67.6 217.1,67.3 217.4,67.0 217.7,66.6 218.0,66.3 218.2,66.0 218.5,65.7 218.8,65.4 219.1,65.1 219.4,64.8 219.6,64.5 219.9,64.2 220.2,63.9 220.5,63.6 220.7,63.3 221.0,63.0 221.3,62.7 221.6,62.4 221.9,62.1 222.1,61.8 222.4,61.5 222.7,61.2 223.0,60.9 223.2,60.5 223.5,60.2 223.8,59.9 224.1,59.6 224.4,59.3 224.6,59.0 224.9,58.7 225.2,58.4 225.5,58.1 225.7,57.8 226.0,57.5 226.3,57.2 226.6,56.9 226.9,56.6 227.1,56.3 227.4,56.0 227.7,55.7 228.0,55.4 228.2,55.1 228.5,54.8 228.8,54.5 229.1,54.1 229.3,53.8 229.6,53.5 229.9,53.2 230.2,52.9 230.5,52.6 230.7,52.3 231.0,52.0 231.3,51.7 231.6,51.4 231.8,51.1 232.1,50.8 232.4,50.5 232.7,50.2 233.0,49.9 233.2,49.6 233.5,49.3 233.8,49.0 234.1,48.7 234.3,48.4 234.6,48.0 234.9,47.7 235.2,47.4 235.5,47.1 235.7,46.8 236.0,46.5 236.3,46.2 236.6,45.9 236.8,45.6 237.1,45.3 237.4,45.0 237.7,44.7 238.0,44.4 238.2,44.1 238.5,43.8 238.8,43.5 239.1,43.2 239.3,42.9 239.6,42.6 239.9,42.3 240.2,41.9 240.5,41.6 240.7,41.3 241.0,41.0 241.3,40.7 241.6,40.4 241.8,40.1 242.1,39.8\" class=\"accent\"/><polyline points=\"242.2,113.0 242.5,112.7 242.8,112.4 243.1,112.1 243.4,111.8 243.6,111.5 243.9,111.2 244.2,110.9 244.5,110.6 244.7,110.3 245.0,110.0 245.3,109.6 245.6,109.3 245.9,109.0 246.1,108.7 246.4,108.4 246.7,108.1 247.0,107.8 247.2,107.5 247.5,107.2 247.8,106.9 248.1,106.6 248.4,106.3 248.6,106.0 248.9,105.7 249.2,105.4 249.5,105.1 249.7,104.8 250.0,104.5 250.3,104.2 250.6,103.9 250.9,103.5 251.1,103.2 251.4,102.9 251.7,102.6 252.0,102.3 252.2,102.0 252.5,101.7 252.8,101.4 253.1,101.1 253.4,100.8 253.6,100.5 253.9,100.2 254.2,99.9 254.5,99.6 254.7,99.3 255.0,99.0 255.3,98.7 255.6,98.4 255.9,98.1 256.1,97.8 256.4,97.4 256.7,97.1 257.0,96.8 257.2,96.5 257.5,96.2 257.8,95.9 258.1,95.6 258.3,95.3 258.6,95.0 258.9,94.7 259.2,94.4 259.5,94.1 259.7,93.8 260.0,93.5 260.3,93.2 260.6,92.9 260.8,92.6 261.1,92.3 261.4,92.0 261.7,91.7 262.0,91.3 262.2,91.0 262.5,90.7 262.8,90.4 263.1,90.1 263.3,89.8 263.6,89.5 263.9,89.2 264.2,88.9 264.5,88.6 264.7,88.3 265.0,88.0 265.3,87.7 265.6,87.4 265.8,87.1 266.1,86.8 266.4,86.5 266.7,86.2 267.0,85.9 267.2,85.6 267.5,85.3 267.8,84.9 268.1,84.6 268.3,84.3 268.6,84.0 268.9,83.7 269.2,83.4 269.5,83.1 269.7,82.8 270.0,82.5 270.3,82.2 270.6,81.9 270.8,81.6 271.1,81.3 271.4,81.0 271.7,80.7 271.9,80.4 272.2,80.1 272.5,79.8 272.8,79.5 273.1,79.2 273.3,78.8 273.6,78.5 273.9,78.2 274.2,77.9 274.4,77.6 274.7,77.3 275.0,77.0 275.3,76.7 275.6,76.4 275.8,76.1 276.1,75.8 276.4,75.5 276.7,75.2 276.9,74.9 277.2,74.6 277.5,74.3 277.8,74.0 278.1,73.7 278.3,73.4 278.6,73.1 278.9,72.7 279.2,72.4 279.4,72.1 279.7,71.8 280.0,71.5 280.3,71.2 280.6,70.9 280.8,70.6 281.1,70.3 281.4,70.0 281.7,69.7 281.9,69.4 282.2,69.1 282.5,68.8 282.8,68.5 283.1,68.2 283.3,67.9 283.6,67.6 283.9,67.3 284.2,67.0 284.4,66.6 284.7,66.3 285.0,66.0 285.3,65.7 285.6,65.4 285.8,65.1 286.1,64.8 286.4,64.5 286.7,64.2 286.9,63.9 287.2,63.6 287.5,63.3 287.8,63.0 288.0,62.7 288.3,62.4 288.6,62.1 288.9,61.8 289.2,61.5 289.4,61.2 289.7,60.9 290.0,60.5 290.3,60.2 290.5,59.9 290.8,59.6 291.1,59.3 291.4,59.0 291.7,58.7 291.9,58.4 292.2,58.1 292.5,57.8 292.8,57.5 293.0,57.2 293.3,56.9 293.6,56.6 293.9,56.3 294.2,56.0 294.4,55.7 294.7,55.4 295.0,55.1 295.3,54.8 295.5,54.5 295.8,54.1 296.1,53.8 296.4,53.5 296.7,53.2 296.9,52.9 297.2,52.6 297.5,52.3 297.8,52.0 298.0,51.7 298.3,51.4 298.6,51.1 298.9,50.8 299.2,50.5 299.4,50.2 299.7,49.9 300.0,49.6 300.3,49.3 300.5,49.0 300.8,48.7 301.1,48.4 301.4,48.0 301.6,47.7 301.9,47.4 302.2,47.1 302.5,46.8 302.8,46.5 303.0,46.2 303.3,45.9 303.6,45.6 303.9,45.3 304.1,45.0 304.4,44.7 304.7,44.4 305.0,44.1 305.3,43.8 305.5,43.5 305.8,43.2 306.1,42.9 306.4,42.6 306.6,42.3 306.9,41.9 307.2,41.6 307.5,41.3 307.8,41.0 308.0,40.7 308.3,40.4 308.6,40.1 308.9,39.8\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">fractional part</text><circle cx=\"42.0\" cy=\"113.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"108.8\" cy=\"113.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"175.5\" cy=\"113.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"242.2\" cy=\"113.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"309.0\" cy=\"113.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"108.8\" cy=\"39.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"175.5\" cy=\"39.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"242.2\" cy=\"39.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"309.0\" cy=\"39.7\" r=\"3.6\" fill=\"var(--study-bg)\"/>"
  ],
  [
   "Piecewise continuity with two constants",
   "A matched linear join",
   "math_mc-005",
   "The lines y=x+1, y=2x+1, y=3x−1 meet at x=0 and x=2.",
   "Which two conditions must hold at the joins?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Match value twice</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"106.5\" x2=\"309.0\" y2=\"106.5\" class=\"gridline\"/><text x=\"34.0\" y=\"110.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"59.9\" x2=\"309.0\" y2=\"59.9\" class=\"gridline\"/><text x=\"34.0\" y=\"63.9\" text-anchor=\"end\">5</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">8</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"118.2\" x2=\"309.0\" y2=\"118.2\"/><polyline points=\"42.0,118.2 42.3,118.1 42.6,118.1 42.8,118.0 43.1,118.0 43.4,117.9 43.7,117.9 43.9,117.8 44.2,117.8 44.5,117.7 44.8,117.7 45.1,117.6 45.3,117.6 45.6,117.5 45.9,117.5 46.2,117.4 46.5,117.4 46.7,117.4 47.0,117.3 47.3,117.3 47.6,117.2 47.8,117.2 48.1,117.1 48.4,117.1 48.7,117.0 49.0,117.0 49.2,116.9 49.5,116.9 49.8,116.8 50.1,116.8 50.3,116.7 50.6,116.7 50.9,116.6 51.2,116.6 51.5,116.5 51.7,116.5 52.0,116.4 52.3,116.4 52.6,116.3 52.8,116.3 53.1,116.2 53.4,116.2 53.7,116.1 54.0,116.1 54.2,116.0 54.5,116.0 54.8,115.9 55.1,115.9 55.3,115.8 55.6,115.8 55.9,115.8 56.2,115.7 56.5,115.7 56.7,115.6 57.0,115.6 57.3,115.5 57.6,115.5 57.9,115.4 58.1,115.4 58.4,115.3 58.7,115.3 59.0,115.2 59.2,115.2 59.5,115.1 59.8,115.1 60.1,115.0 60.4,115.0 60.6,114.9 60.9,114.9 61.2,114.8 61.5,114.8 61.7,114.7 62.0,114.7 62.3,114.6 62.6,114.6 62.9,114.5 63.1,114.5 63.4,114.4 63.7,114.4 64.0,114.3 64.2,114.3 64.5,114.2 64.8,114.2 65.1,114.1 65.4,114.1 65.6,114.1 65.9,114.0 66.2,114.0 66.5,113.9 66.8,113.9 67.0,113.8 67.3,113.8 67.6,113.7 67.9,113.7 68.1,113.6 68.4,113.6 68.7,113.5 69.0,113.5 69.3,113.4 69.5,113.4 69.8,113.3 70.1,113.3 70.4,113.2 70.6,113.2 70.9,113.1 71.2,113.1 71.5,113.0 71.8,113.0 72.0,112.9 72.3,112.9 72.6,112.8 72.9,112.8 73.2,112.7 73.4,112.7 73.7,112.6 74.0,112.6 74.3,112.5 74.5,112.5 74.8,112.5 75.1,112.4 75.4,112.4 75.7,112.3 75.9,112.3 76.2,112.2 76.5,112.2 76.8,112.1 77.0,112.1 77.3,112.0 77.6,112.0 77.9,111.9 78.2,111.9 78.4,111.8 78.7,111.8 79.0,111.7 79.3,111.7 79.5,111.6 79.8,111.6 80.1,111.5 80.4,111.5 80.7,111.4 80.9,111.4 81.2,111.3 81.5,111.3 81.8,111.2 82.0,111.2 82.3,111.1 82.6,111.1 82.9,111.0 83.2,111.0 83.4,110.9 83.7,110.9 84.0,110.8 84.3,110.8 84.6,110.8 84.8,110.7 85.1,110.7 85.4,110.6 85.7,110.6 85.9,110.5 86.2,110.5 86.5,110.4 86.8,110.4 87.1,110.3 87.3,110.3 87.6,110.2 87.9,110.2 88.2,110.1 88.4,110.1 88.7,110.0 89.0,110.0 89.3,109.9 89.6,109.9 89.8,109.8 90.1,109.8 90.4,109.7 90.7,109.7 90.9,109.6 91.2,109.6 91.5,109.5 91.8,109.5 92.1,109.4 92.3,109.4 92.6,109.3 92.9,109.3 93.2,109.2 93.5,109.2 93.7,109.2 94.0,109.1 94.3,109.1 94.6,109.0 94.8,109.0 95.1,108.9 95.4,108.9 95.7,108.8 96.0,108.8 96.2,108.7 96.5,108.7 96.8,108.6 97.1,108.6 97.3,108.5 97.6,108.5 97.9,108.4 98.2,108.4 98.5,108.3 98.7,108.3 99.0,108.2 99.3,108.2 99.6,108.1 99.8,108.1 100.1,108.0 100.4,108.0 100.7,107.9 101.0,107.9 101.2,107.8 101.5,107.8 101.8,107.7 102.1,107.7 102.4,107.6 102.6,107.6 102.9,107.5 103.2,107.5 103.5,107.5 103.7,107.4 104.0,107.4 104.3,107.3 104.6,107.3 104.9,107.2 105.1,107.2 105.4,107.1 105.7,107.1 106.0,107.0 106.2,107.0 106.5,106.9 106.8,106.9 107.1,106.8 107.4,106.8 107.6,106.7 107.9,106.7 108.2,106.6 108.5,106.6 108.8,106.5\"/><polyline points=\"242.2,59.9 242.5,59.8 242.8,59.6 243.1,59.5 243.4,59.4 243.6,59.2 243.9,59.1 244.2,58.9 244.5,58.8 244.8,58.6 245.0,58.5 245.3,58.3 245.6,58.2 245.9,58.0 246.1,57.9 246.4,57.8 246.7,57.6 247.0,57.5 247.3,57.3 247.5,57.2 247.8,57.0 248.1,56.9 248.4,56.7 248.6,56.6 248.9,56.4 249.2,56.3 249.5,56.2 249.8,56.0 250.0,55.9 250.3,55.7 250.6,55.6 250.9,55.4 251.2,55.3 251.4,55.1 251.7,55.0 252.0,54.8 252.3,54.7 252.5,54.6 252.8,54.4 253.1,54.3 253.4,54.1 253.7,54.0 253.9,53.8 254.2,53.7 254.5,53.5 254.8,53.4 255.0,53.2 255.3,53.1 255.6,53.0 255.9,52.8 256.2,52.7 256.4,52.5 256.7,52.4 257.0,52.2 257.3,52.1 257.5,51.9 257.8,51.8 258.1,51.6 258.4,51.5 258.7,51.4 258.9,51.2 259.2,51.1 259.5,50.9 259.8,50.8 260.0,50.6 260.3,50.5 260.6,50.3 260.9,50.2 261.2,50.0 261.4,49.9 261.7,49.8 262.0,49.6 262.3,49.5 262.6,49.3 262.8,49.2 263.1,49.0 263.4,48.9 263.7,48.7 263.9,48.6 264.2,48.4 264.5,48.3 264.8,48.1 265.1,48.0 265.3,47.9 265.6,47.7 265.9,47.6 266.2,47.4 266.4,47.3 266.7,47.1 267.0,47.0 267.3,46.8 267.6,46.7 267.8,46.5 268.1,46.4 268.4,46.3 268.7,46.1 268.9,46.0 269.2,45.8 269.5,45.7 269.8,45.5 270.1,45.4 270.3,45.2 270.6,45.1 270.9,44.9 271.2,44.8 271.5,44.7 271.7,44.5 272.0,44.4 272.3,44.2 272.6,44.1 272.8,43.9 273.1,43.8 273.4,43.6 273.7,43.5 274.0,43.3 274.2,43.2 274.5,43.1 274.8,42.9 275.1,42.8 275.3,42.6 275.6,42.5 275.9,42.3 276.2,42.2 276.5,42.0 276.7,41.9 277.0,41.7 277.3,41.6 277.6,41.5 277.9,41.3 278.1,41.2 278.4,41.0 278.7,40.9 279.0,40.7 279.2,40.6 279.5,40.4 279.8,40.3 280.1,40.1 280.4,40.0 280.6,39.8 280.9,39.7 281.2,39.6 281.5,39.4 281.7,39.3 282.0,39.1 282.3,39.0 282.6,38.8 282.9,38.7 283.1,38.5 283.4,38.4 283.7,38.2 284.0,38.1 284.2,38.0 284.5,37.8 284.8,37.7 285.1,37.5 285.4,37.4 285.6,37.2 285.9,37.1 286.2,36.9 286.5,36.8 286.8,36.6 287.0,36.5 287.3,36.4 287.6,36.2 287.9,36.1 288.1,35.9 288.4,35.8 288.7,35.6 289.0,35.5 289.3,35.3 289.5,35.2 289.8,35.0 290.1,34.9 290.4,34.8 290.6,34.6 290.9,34.5 291.2,34.3 291.5,34.2 291.8,34.0 292.0,33.9 292.3,33.7 292.6,33.6 292.9,33.4 293.1,33.3 293.4,33.2 293.7,33.0 294.0,32.9 294.3,32.7 294.5,32.6 294.8,32.4 295.1,32.3 295.4,32.1 295.6,32.0 295.9,31.8 296.2,31.7 296.5,31.6 296.8,31.4 297.0,31.3 297.3,31.1 297.6,31.0 297.9,30.8 298.2,30.7 298.4,30.5 298.7,30.4 299.0,30.2 299.3,30.1 299.5,30.0 299.8,29.8 300.1,29.7 300.4,29.5 300.7,29.4 300.9,29.2 301.2,29.1 301.5,28.9 301.8,28.8 302.0,28.6 302.3,28.5 302.6,28.3 302.9,28.2 303.2,28.1 303.4,27.9 303.7,27.8 304.0,27.6 304.3,27.5 304.6,27.3 304.8,27.2 305.1,27.0 305.4,26.9 305.7,26.7 305.9,26.6 306.2,26.5 306.5,26.3 306.8,26.2 307.1,26.0 307.3,25.9 307.6,25.7 307.9,25.6 308.2,25.4 308.4,25.3 308.7,25.1 309.0,25.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">outer pieces</text><polyline points=\"108.8,106.5 109.3,106.3 109.9,106.1 110.4,105.9 111.0,105.8 111.5,105.6 112.1,105.4 112.6,105.2 113.2,105.0 113.8,104.8 114.3,104.6 114.9,104.4 115.4,104.2 116.0,104.0 116.5,103.8 117.1,103.6 117.6,103.4 118.2,103.2 118.8,103.0 119.3,102.8 119.9,102.6 120.4,102.5 121.0,102.3 121.5,102.1 122.1,101.9 122.7,101.7 123.2,101.5 123.8,101.3 124.3,101.1 124.9,100.9 125.4,100.7 126.0,100.5 126.5,100.3 127.1,100.1 127.7,99.9 128.2,99.7 128.8,99.5 129.3,99.3 129.9,99.2 130.4,99.0 131.0,98.8 131.6,98.6 132.1,98.4 132.7,98.2 133.2,98.0 133.8,97.8 134.3,97.6 134.9,97.4 135.4,97.2 136.0,97.0 136.6,96.8 137.1,96.6 137.7,96.4 138.2,96.2 138.8,96.0 139.3,95.9 139.9,95.7 140.5,95.5 141.0,95.3 141.6,95.1 142.1,94.9 142.7,94.7 143.2,94.5 143.8,94.3 144.3,94.1 144.9,93.9 145.5,93.7 146.0,93.5 146.6,93.3 147.1,93.1 147.7,92.9 148.2,92.7 148.8,92.6 149.4,92.4 149.9,92.2 150.5,92.0 151.0,91.8 151.6,91.6 152.1,91.4 152.7,91.2 153.2,91.0 153.8,90.8 154.4,90.6 154.9,90.4 155.5,90.2 156.0,90.0 156.6,89.8 157.1,89.6 157.7,89.4 158.3,89.3 158.8,89.1 159.4,88.9 159.9,88.7 160.5,88.5 161.0,88.3 161.6,88.1 162.2,87.9 162.7,87.7 163.3,87.5 163.8,87.3 164.4,87.1 164.9,86.9 165.5,86.7 166.0,86.5 166.6,86.3 167.2,86.1 167.7,86.0 168.3,85.8 168.8,85.6 169.4,85.4 169.9,85.2 170.5,85.0 171.1,84.8 171.6,84.6 172.2,84.4 172.7,84.2 173.3,84.0 173.8,83.8 174.4,83.6 174.9,83.4 175.5,83.2 176.1,83.0 176.6,82.8 177.2,82.7 177.7,82.5 178.3,82.3 178.8,82.1 179.4,81.9 179.9,81.7 180.5,81.5 181.1,81.3 181.6,81.1 182.2,80.9 182.7,80.7 183.3,80.5 183.8,80.3 184.4,80.1 185.0,79.9 185.5,79.7 186.1,79.5 186.6,79.4 187.2,79.2 187.7,79.0 188.3,78.8 188.9,78.6 189.4,78.4 190.0,78.2 190.5,78.0 191.1,77.8 191.6,77.6 192.2,77.4 192.7,77.2 193.3,77.0 193.9,76.8 194.4,76.6 195.0,76.4 195.5,76.2 196.1,76.1 196.6,75.9 197.2,75.7 197.7,75.5 198.3,75.3 198.9,75.1 199.4,74.9 200.0,74.7 200.5,74.5 201.1,74.3 201.6,74.1 202.2,73.9 202.8,73.7 203.3,73.5 203.9,73.3 204.4,73.1 205.0,72.9 205.5,72.8 206.1,72.6 206.7,72.4 207.2,72.2 207.8,72.0 208.3,71.8 208.9,71.6 209.4,71.4 210.0,71.2 210.5,71.0 211.1,70.8 211.7,70.6 212.2,70.4 212.8,70.2 213.3,70.0 213.9,69.8 214.4,69.6 215.0,69.5 215.6,69.3 216.1,69.1 216.7,68.9 217.2,68.7 217.8,68.5 218.3,68.3 218.9,68.1 219.4,67.9 220.0,67.7 220.6,67.5 221.1,67.3 221.7,67.1 222.2,66.9 222.8,66.7 223.3,66.5 223.9,66.3 224.5,66.2 225.0,66.0 225.6,65.8 226.1,65.6 226.7,65.4 227.2,65.2 227.8,65.0 228.3,64.8 228.9,64.6 229.5,64.4 230.0,64.2 230.6,64.0 231.1,63.8 231.7,63.6 232.2,63.4 232.8,63.2 233.3,63.0 233.9,62.9 234.5,62.7 235.0,62.5 235.6,62.3 236.1,62.1 236.7,61.9 237.2,61.7 237.8,61.5 238.4,61.3 238.9,61.1 239.5,60.9 240.0,60.7 240.6,60.5 241.1,60.3 241.7,60.1 242.2,59.9\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">middle</text><circle cx=\"108.8\" cy=\"106.5\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"242.2\" cy=\"59.9\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Continuous patch at a removable hole",
   "Fill the missing value",
   "math_mc-006",
   "The quotient (x²−4)/(x−2) is x+2 away from 2; changing only f(2) from 1 to 4 repairs continuity.",
   "Which marked value gives continuity?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Filled dot is misplaced</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"115.8\" x2=\"309.0\" y2=\"115.8\" class=\"gridline\"/><text x=\"34.0\" y=\"119.8\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"99.2\" x2=\"309.0\" y2=\"99.2\" class=\"gridline\"/><text x=\"34.0\" y=\"103.2\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"82.8\" x2=\"309.0\" y2=\"82.8\" class=\"gridline\"/><text x=\"34.0\" y=\"86.8\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"49.8\" x2=\"309.0\" y2=\"49.8\" class=\"gridline\"/><text x=\"34.0\" y=\"53.8\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"33.2\" x2=\"309.0\" y2=\"33.2\" class=\"gridline\"/><text x=\"34.0\" y=\"37.2\" text-anchor=\"end\">5</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"115.8\" x2=\"309.0\" y2=\"115.8\"/><polyline points=\"42.0,99.2 42.8,99.0 43.7,98.8 44.5,98.6 45.3,98.4 46.1,98.2 47.0,98.0 47.8,97.8 48.6,97.6 49.5,97.4 50.3,97.2 51.1,97.0 51.9,96.8 52.8,96.6 53.6,96.4 54.4,96.2 55.3,96.0 56.1,95.8 56.9,95.6 57.7,95.4 58.6,95.2 59.4,94.9 60.2,94.7 61.1,94.5 61.9,94.3 62.7,94.1 63.5,93.9 64.4,93.7 65.2,93.5 66.0,93.3 66.9,93.1 67.7,92.9 68.5,92.7 69.4,92.5 70.2,92.3 71.0,92.1 71.8,91.9 72.7,91.7 73.5,91.5 74.3,91.3 75.2,91.1 76.0,90.9 76.8,90.6 77.6,90.4 78.5,90.2 79.3,90.0 80.1,89.8 81.0,89.6 81.8,89.4 82.6,89.2 83.4,89.0 84.3,88.8 85.1,88.6 85.9,88.4 86.8,88.2 87.6,88.0 88.4,87.8 89.2,87.6 90.1,87.4 90.9,87.2 91.7,87.0 92.6,86.8 93.4,86.5 94.2,86.3 95.0,86.1 95.9,85.9 96.7,85.7 97.5,85.5 98.4,85.3 99.2,85.1 100.0,84.9 100.8,84.7 101.7,84.5 102.5,84.3 103.3,84.1 104.2,83.9 105.0,83.7 105.8,83.5 106.6,83.3 107.5,83.1 108.3,82.9 109.1,82.7 110.0,82.5 110.8,82.2 111.6,82.0 112.4,81.8 113.3,81.6 114.1,81.4 114.9,81.2 115.8,81.0 116.6,80.8 117.4,80.6 118.3,80.4 119.1,80.2 119.9,80.0 120.7,79.8 121.6,79.6 122.4,79.4 123.2,79.2 124.1,79.0 124.9,78.8 125.7,78.6 126.5,78.4 127.4,78.1 128.2,77.9 129.0,77.7 129.9,77.5 130.7,77.3 131.5,77.1 132.3,76.9 133.2,76.7 134.0,76.5 134.8,76.3 135.7,76.1 136.5,75.9 137.3,75.7 138.1,75.5 139.0,75.3 139.8,75.1 140.6,74.9 141.5,74.7 142.3,74.5 143.1,74.3 143.9,74.1 144.8,73.8 145.6,73.6 146.4,73.4 147.3,73.2 148.1,73.0 148.9,72.8 149.7,72.6 150.6,72.4 151.4,72.2 152.2,72.0 153.1,71.8 153.9,71.6 154.7,71.4 155.5,71.2 156.4,71.0 157.2,70.8 158.0,70.6 158.9,70.4 159.7,70.2 160.5,70.0 161.3,69.7 162.2,69.5 163.0,69.3 163.8,69.1 164.7,68.9 165.5,68.7 166.3,68.5 167.2,68.3 168.0,68.1 168.8,67.9 169.6,67.7 170.5,67.5 171.3,67.3 172.1,67.1 173.0,66.9 173.8,66.7 174.6,66.5 175.4,66.3 176.3,66.1 177.1,65.9 177.9,65.7 178.8,65.4 179.6,65.2 180.4,65.0 181.2,64.8 182.1,64.6 182.9,64.4 183.7,64.2 184.6,64.0 185.4,63.8 186.2,63.6 187.0,63.4 187.9,63.2 188.7,63.0 189.5,62.8 190.4,62.6 191.2,62.4 192.0,62.2 192.8,62.0 193.7,61.8 194.5,61.6 195.3,61.3 196.2,61.1 197.0,60.9 197.8,60.7 198.6,60.5 199.5,60.3 200.3,60.1 201.1,59.9 202.0,59.7 202.8,59.5 203.6,59.3 204.4,59.1 205.3,58.9 206.1,58.7 206.9,58.5 207.8,58.3 208.6,58.1 209.4,57.9 210.2,57.7 211.1,57.5 211.9,57.3 212.7,57.0 213.6,56.8 214.4,56.6 215.2,56.4 216.1,56.2 216.9,56.0 217.7,55.8 218.5,55.6 219.4,55.4 220.2,55.2 221.0,55.0 221.9,54.8 222.7,54.6 223.5,54.4 224.3,54.2 225.2,54.0 226.0,53.8 226.8,53.6 227.7,53.4 228.5,53.2 229.3,52.9 230.1,52.7 231.0,52.5 231.8,52.3 232.6,52.1 233.5,51.9 234.3,51.7 235.1,51.5 235.9,51.3 236.8,51.1 237.6,50.9 238.4,50.7 239.3,50.5 240.1,50.3 240.9,50.1\" class=\"accent\"/><polyline points=\"243.6,49.4 243.9,49.4 244.1,49.3 244.4,49.2 244.7,49.2 244.9,49.1 245.2,49.0 245.5,48.9 245.8,48.9 246.0,48.8 246.3,48.7 246.6,48.7 246.9,48.6 247.1,48.5 247.4,48.5 247.7,48.4 247.9,48.3 248.2,48.3 248.5,48.2 248.8,48.1 249.0,48.1 249.3,48.0 249.6,47.9 249.9,47.9 250.1,47.8 250.4,47.7 250.7,47.7 250.9,47.6 251.2,47.5 251.5,47.5 251.8,47.4 252.0,47.3 252.3,47.3 252.6,47.2 252.9,47.1 253.1,47.1 253.4,47.0 253.7,46.9 253.9,46.9 254.2,46.8 254.5,46.7 254.8,46.7 255.0,46.6 255.3,46.5 255.6,46.5 255.9,46.4 256.1,46.3 256.4,46.3 256.7,46.2 256.9,46.1 257.2,46.1 257.5,46.0 257.8,45.9 258.0,45.8 258.3,45.8 258.6,45.7 258.8,45.6 259.1,45.6 259.4,45.5 259.7,45.4 259.9,45.4 260.2,45.3 260.5,45.2 260.8,45.2 261.0,45.1 261.3,45.0 261.6,45.0 261.8,44.9 262.1,44.8 262.4,44.8 262.7,44.7 262.9,44.6 263.2,44.6 263.5,44.5 263.8,44.4 264.0,44.4 264.3,44.3 264.6,44.2 264.8,44.2 265.1,44.1 265.4,44.0 265.7,44.0 265.9,43.9 266.2,43.8 266.5,43.8 266.8,43.7 267.0,43.6 267.3,43.6 267.6,43.5 267.8,43.4 268.1,43.4 268.4,43.3 268.7,43.2 268.9,43.2 269.2,43.1 269.5,43.0 269.8,43.0 270.0,42.9 270.3,42.8 270.6,42.7 270.8,42.7 271.1,42.6 271.4,42.5 271.7,42.5 271.9,42.4 272.2,42.3 272.5,42.3 272.7,42.2 273.0,42.1 273.3,42.1 273.6,42.0 273.8,41.9 274.1,41.9 274.4,41.8 274.7,41.7 274.9,41.7 275.2,41.6 275.5,41.5 275.7,41.5 276.0,41.4 276.3,41.3 276.6,41.3 276.8,41.2 277.1,41.1 277.4,41.1 277.7,41.0 277.9,40.9 278.2,40.9 278.5,40.8 278.7,40.7 279.0,40.7 279.3,40.6 279.6,40.5 279.8,40.5 280.1,40.4 280.4,40.3 280.7,40.3 280.9,40.2 281.2,40.1 281.5,40.1 281.7,40.0 282.0,39.9 282.3,39.9 282.6,39.8 282.8,39.7 283.1,39.7 283.4,39.6 283.7,39.5 283.9,39.4 284.2,39.4 284.5,39.3 284.7,39.2 285.0,39.2 285.3,39.1 285.6,39.0 285.8,39.0 286.1,38.9 286.4,38.8 286.6,38.8 286.9,38.7 287.2,38.6 287.5,38.6 287.7,38.5 288.0,38.4 288.3,38.4 288.6,38.3 288.8,38.2 289.1,38.2 289.4,38.1 289.6,38.0 289.9,38.0 290.2,37.9 290.5,37.8 290.7,37.8 291.0,37.7 291.3,37.6 291.6,37.6 291.8,37.5 292.1,37.4 292.4,37.4 292.6,37.3 292.9,37.2 293.2,37.2 293.5,37.1 293.7,37.0 294.0,37.0 294.3,36.9 294.6,36.8 294.8,36.8 295.1,36.7 295.4,36.6 295.6,36.6 295.9,36.5 296.2,36.4 296.5,36.3 296.7,36.3 297.0,36.2 297.3,36.1 297.6,36.1 297.8,36.0 298.1,35.9 298.4,35.9 298.6,35.8 298.9,35.7 299.2,35.7 299.5,35.6 299.7,35.5 300.0,35.5 300.3,35.4 300.6,35.3 300.8,35.3 301.1,35.2 301.4,35.1 301.6,35.1 301.9,35.0 302.2,34.9 302.5,34.9 302.7,34.8 303.0,34.7 303.3,34.7 303.5,34.6 303.8,34.5 304.1,34.5 304.4,34.4 304.6,34.3 304.9,34.3 305.2,34.2 305.5,34.1 305.7,34.1 306.0,34.0 306.3,33.9 306.5,33.9 306.8,33.8 307.1,33.7 307.4,33.7 307.6,33.6 307.9,33.5 308.2,33.5 308.5,33.4 308.7,33.3 309.0,33.2\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">nearby graph</text><circle cx=\"242.2\" cy=\"49.8\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"242.2\" cy=\"99.2\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Extension · Equivalent infinitesimal cancellation warning",
   "Sin x and x nearly coincide",
   "math_mc-007",
   "The two curves share a tangent at the origin, but x−sin x is not identically zero.",
   "Why can replacing sin x by x be unsafe in a difference?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Leading terms cancel</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"86.5\" y1=\"25.0\" x2=\"86.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"86.5\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"264.5\" y1=\"25.0\" x2=\"264.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"264.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"105.4\" x2=\"309.0\" y2=\"105.4\" class=\"gridline\"/><text x=\"34.0\" y=\"109.4\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"43.6\" x2=\"309.0\" y2=\"43.6\" class=\"gridline\"/><text x=\"34.0\" y=\"47.6\" text-anchor=\"end\">1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,105.4 43.1,105.3 44.2,105.3 45.3,105.3 46.5,105.2 47.6,105.2 48.7,105.1 49.8,105.1 50.9,105.0 52.0,104.9 53.1,104.8 54.2,104.8 55.3,104.7 56.5,104.6 57.6,104.5 58.7,104.4 59.8,104.3 60.9,104.2 62.0,104.1 63.1,104.0 64.2,103.9 65.4,103.7 66.5,103.6 67.6,103.5 68.7,103.3 69.8,103.2 70.9,103.0 72.0,102.9 73.2,102.7 74.3,102.6 75.4,102.4 76.5,102.2 77.6,102.1 78.7,101.9 79.8,101.7 80.9,101.5 82.0,101.3 83.2,101.1 84.3,100.9 85.4,100.7 86.5,100.5 87.6,100.3 88.7,100.1 89.8,99.9 91.0,99.7 92.1,99.4 93.2,99.2 94.3,99.0 95.4,98.7 96.5,98.5 97.6,98.2 98.7,98.0 99.8,97.7 101.0,97.5 102.1,97.2 103.2,97.0 104.3,96.7 105.4,96.4 106.5,96.1 107.6,95.9 108.8,95.6 109.9,95.3 111.0,95.0 112.1,94.7 113.2,94.4 114.3,94.1 115.4,93.8 116.5,93.5 117.6,93.2 118.8,92.9 119.9,92.6 121.0,92.3 122.1,92.0 123.2,91.6 124.3,91.3 125.4,91.0 126.5,90.7 127.7,90.3 128.8,90.0 129.9,89.7 131.0,89.3 132.1,89.0 133.2,88.6 134.3,88.3 135.4,88.0 136.6,87.6 137.7,87.3 138.8,86.9 139.9,86.5 141.0,86.2 142.1,85.8 143.2,85.5 144.3,85.1 145.5,84.7 146.6,84.4 147.7,84.0 148.8,83.6 149.9,83.3 151.0,82.9 152.1,82.5 153.2,82.2 154.4,81.8 155.5,81.4 156.6,81.0 157.7,80.6 158.8,80.3 159.9,79.9 161.0,79.5 162.2,79.1 163.3,78.7 164.4,78.4 165.5,78.0 166.6,77.6 167.7,77.2 168.8,76.8 169.9,76.4 171.1,76.0 172.2,75.7 173.3,75.3 174.4,74.9 175.5,74.5 176.6,74.1 177.7,73.7 178.8,73.3 180.0,73.0 181.1,72.6 182.2,72.2 183.3,71.8 184.4,71.4 185.5,71.0 186.6,70.6 187.7,70.3 188.8,69.9 190.0,69.5 191.1,69.1 192.2,68.7 193.3,68.4 194.4,68.0 195.5,67.6 196.6,67.2 197.8,66.8 198.9,66.5 200.0,66.1 201.1,65.7 202.2,65.4 203.3,65.0 204.4,64.6 205.5,64.3 206.7,63.9 207.8,63.5 208.9,63.2 210.0,62.8 211.1,62.5 212.2,62.1 213.3,61.7 214.4,61.4 215.6,61.0 216.7,60.7 217.8,60.4 218.9,60.0 220.0,59.7 221.1,59.3 222.2,59.0 223.3,58.7 224.4,58.3 225.6,58.0 226.7,57.7 227.8,57.4 228.9,57.0 230.0,56.7 231.1,56.4 232.2,56.1 233.3,55.8 234.5,55.5 235.6,55.2 236.7,54.9 237.8,54.6 238.9,54.3 240.0,54.0 241.1,53.7 242.2,53.4 243.4,53.1 244.5,52.9 245.6,52.6 246.7,52.3 247.8,52.0 248.9,51.8 250.0,51.5 251.2,51.3 252.3,51.0 253.4,50.8 254.5,50.5 255.6,50.3 256.7,50.0 257.8,49.8 258.9,49.6 260.1,49.3 261.2,49.1 262.3,48.9 263.4,48.7 264.5,48.5 265.6,48.3 266.7,48.1 267.8,47.9 268.9,47.7 270.1,47.5 271.2,47.3 272.3,47.1 273.4,46.9 274.5,46.8 275.6,46.6 276.7,46.4 277.9,46.3 279.0,46.1 280.1,46.0 281.2,45.8 282.3,45.7 283.4,45.5 284.5,45.4 285.6,45.3 286.8,45.1 287.9,45.0 289.0,44.9 290.1,44.8 291.2,44.7 292.3,44.6 293.4,44.5 294.5,44.4 295.6,44.3 296.8,44.2 297.9,44.2 299.0,44.1 300.1,44.0 301.2,43.9 302.3,43.9 303.4,43.8 304.6,43.8 305.7,43.7 306.8,43.7 307.9,43.7 309.0,43.6\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin x</text><polyline points=\"42.0,120.9 43.1,120.5 44.2,120.1 45.3,119.7 46.5,119.4 47.6,119.0 48.7,118.6 49.8,118.2 50.9,117.8 52.0,117.4 53.1,117.0 54.2,116.7 55.3,116.3 56.5,115.9 57.6,115.5 58.7,115.1 59.8,114.7 60.9,114.3 62.0,113.9 63.1,113.6 64.2,113.2 65.4,112.8 66.5,112.4 67.6,112.0 68.7,111.6 69.8,111.2 70.9,110.9 72.0,110.5 73.2,110.1 74.3,109.7 75.4,109.3 76.5,108.9 77.6,108.5 78.7,108.1 79.8,107.8 80.9,107.4 82.0,107.0 83.2,106.6 84.3,106.2 85.4,105.8 86.5,105.4 87.6,105.1 88.7,104.7 89.8,104.3 91.0,103.9 92.1,103.5 93.2,103.1 94.3,102.7 95.4,102.3 96.5,102.0 97.6,101.6 98.7,101.2 99.8,100.8 101.0,100.4 102.1,100.0 103.2,99.6 104.3,99.2 105.4,98.9 106.5,98.5 107.6,98.1 108.8,97.7 109.9,97.3 111.0,96.9 112.1,96.5 113.2,96.2 114.3,95.8 115.4,95.4 116.5,95.0 117.6,94.6 118.8,94.2 119.9,93.8 121.0,93.4 122.1,93.1 123.2,92.7 124.3,92.3 125.4,91.9 126.5,91.5 127.7,91.1 128.8,90.7 129.9,90.4 131.0,90.0 132.1,89.6 133.2,89.2 134.3,88.8 135.4,88.4 136.6,88.0 137.7,87.6 138.8,87.3 139.9,86.9 141.0,86.5 142.1,86.1 143.2,85.7 144.3,85.3 145.5,84.9 146.6,84.6 147.7,84.2 148.8,83.8 149.9,83.4 151.0,83.0 152.1,82.6 153.2,82.2 154.4,81.8 155.5,81.5 156.6,81.1 157.7,80.7 158.8,80.3 159.9,79.9 161.0,79.5 162.2,79.1 163.3,78.8 164.4,78.4 165.5,78.0 166.6,77.6 167.7,77.2 168.8,76.8 169.9,76.4 171.1,76.0 172.2,75.7 173.3,75.3 174.4,74.9 175.5,74.5 176.6,74.1 177.7,73.7 178.8,73.3 180.0,73.0 181.1,72.6 182.2,72.2 183.3,71.8 184.4,71.4 185.5,71.0 186.6,70.6 187.7,70.2 188.8,69.9 190.0,69.5 191.1,69.1 192.2,68.7 193.3,68.3 194.4,67.9 195.5,67.5 196.6,67.2 197.8,66.8 198.9,66.4 200.0,66.0 201.1,65.6 202.2,65.2 203.3,64.8 204.4,64.4 205.5,64.1 206.7,63.7 207.8,63.3 208.9,62.9 210.0,62.5 211.1,62.1 212.2,61.7 213.3,61.4 214.4,61.0 215.6,60.6 216.7,60.2 217.8,59.8 218.9,59.4 220.0,59.0 221.1,58.6 222.2,58.3 223.3,57.9 224.4,57.5 225.6,57.1 226.7,56.7 227.8,56.3 228.9,55.9 230.0,55.6 231.1,55.2 232.2,54.8 233.3,54.4 234.5,54.0 235.6,53.6 236.7,53.2 237.8,52.8 238.9,52.5 240.0,52.1 241.1,51.7 242.2,51.3 243.4,50.9 244.5,50.5 245.6,50.1 246.7,49.8 247.8,49.4 248.9,49.0 250.0,48.6 251.2,48.2 252.3,47.8 253.4,47.4 254.5,47.0 255.6,46.7 256.7,46.3 257.8,45.9 258.9,45.5 260.1,45.1 261.2,44.7 262.3,44.3 263.4,43.9 264.5,43.6 265.6,43.2 266.7,42.8 267.8,42.4 268.9,42.0 270.1,41.6 271.2,41.2 272.3,40.9 273.4,40.5 274.5,40.1 275.6,39.7 276.7,39.3 277.9,38.9 279.0,38.5 280.1,38.1 281.2,37.8 282.3,37.4 283.4,37.0 284.5,36.6 285.6,36.2 286.8,35.8 287.9,35.4 289.0,35.1 290.1,34.7 291.2,34.3 292.3,33.9 293.4,33.5 294.5,33.1 295.6,32.7 296.8,32.3 297.9,32.0 299.0,31.6 300.1,31.2 301.2,30.8 302.3,30.4 303.4,30.0 304.6,29.6 305.7,29.3 306.8,28.9 307.9,28.5 309.0,28.1\" class=\"accent-dash\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent-dash\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">x</text>"
  ],
  [
   "Continuous monotone map with one-sided endpoints",
   "Open input endpoint gives open output bound",
   "math_math-crossreview-inverse-endpoint",
   "An increasing exponential branch starts just above 1 and ends at e, so the inverse must accept (1,e].",
   "Which output endpoint is excluded, and why?",
   "<line x1=\"38.00\" y1=\"131.00\" x2=\"249.00\" y2=\"131.00\"/><line x1=\"78.00\" y1=\"142.00\" x2=\"78.00\" y2=\"14.00\"/><text x=\"258.00\" y=\"135.00\" text-anchor=\"middle\">x</text><text x=\"67.00\" y=\"18.00\" text-anchor=\"middle\">y</text><path d=\"M78.00 91.00 L79.28 90.60 L80.56 90.19 L81.84 89.78 L83.12 89.37 L84.40 88.95 L85.68 88.53 L86.96 88.10 L88.24 87.67 L89.52 87.23 L90.80 86.79 L92.08 86.35 L93.36 85.90 L94.64 85.45 L95.92 84.99 L97.20 84.53 L98.48 84.06 L99.76 83.59 L101.04 83.11 L102.32 82.63 L103.60 82.14 L104.88 81.65 L106.16 81.16 L107.44 80.66 L108.72 80.15 L110.00 79.64 L111.28 79.12 L112.56 78.60 L113.84 78.07 L115.12 77.54 L116.40 77.01 L117.68 76.46 L118.96 75.91 L120.24 75.36 L121.52 74.80 L122.80 74.24 L124.08 73.67 L125.36 73.09 L126.64 72.51 L127.92 71.92 L129.20 71.33 L130.48 70.73 L131.76 70.12 L133.04 69.51 L134.32 68.89 L135.60 68.27 L136.88 67.64 L138.16 67.00 L139.44 66.36 L140.72 65.71 L142.00 65.05 L143.28 64.39 L144.56 63.72 L145.84 63.04 L147.12 62.36 L148.40 61.67 L149.68 60.97 L150.96 60.27 L152.24 59.56 L153.52 58.84 L154.80 58.12 L156.08 57.38 L157.36 56.64 L158.64 55.90 L159.92 55.14 L161.20 54.38 L162.48 53.61 L163.76 52.83 L165.04 52.04 L166.32 51.25 L167.60 50.45 L168.88 49.64 L170.16 48.82 L171.44 48.00 L172.72 47.16 L174.00 46.32 L175.28 45.47 L176.56 44.61 L177.84 43.74 L179.12 42.86 L180.40 41.98 L181.68 41.08 L182.96 40.18 L184.24 39.27 L185.52 38.35 L186.80 37.41 L188.08 36.47 L189.36 35.52 L190.64 34.56 L191.92 33.59 L193.20 32.62 L194.48 31.63 L195.76 30.63 L197.04 29.62 L198.32 28.60 L199.60 27.57 L200.88 26.53 L202.16 25.48 L203.44 24.42 L204.72 23.35 L206.00 22.27\" class=\"accent\"/><circle cx=\"78.00\" cy=\"91.00\" r=\"4\" fill=\"var(--study-bg)\"/><circle cx=\"206.00\" cy=\"22.27\" r=\"4\" class=\"head\"/><line x1=\"78.00\" y1=\"91.00\" x2=\"270.00\" y2=\"91.00\" class=\"dash\"/><line x1=\"206.00\" y1=\"22.27\" x2=\"270.00\" y2=\"22.27\" class=\"dash\"/><line x1=\"270.00\" y1=\"91.00\" x2=\"270.00\" y2=\"22.27\" class=\"accent\"/><circle cx=\"270.00\" cy=\"91.00\" r=\"4\" fill=\"var(--study-bg)\"/><circle cx=\"270.00\" cy=\"22.27\" r=\"4\" class=\"head\"/><text x=\"289.00\" y=\"95.00\" text-anchor=\"start\">1</text><text x=\"289.00\" y=\"26.27\" text-anchor=\"start\">e</text><text x=\"78.00\" y=\"150.00\" text-anchor=\"middle\">0</text><text x=\"206.00\" y=\"150.00\" text-anchor=\"middle\">1</text><text x=\"303.00\" y=\"51.00\" text-anchor=\"middle\">range</text>"
  ]
 ],
 "Differentiation": [
  [
   "Derivative via symmetric difference",
   "A symmetric slope misses a cusp",
   "math_mc-008",
   "At the symmetric points −1 and +1, |x| has equal values: secant slope zero. Left and right slopes at 0 differ.",
   "Does a zero symmetric quotient prove differentiability?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Symmetric secant</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"112.1\" x2=\"309.0\" y2=\"112.1\" class=\"gridline\"/><text x=\"34.0\" y=\"116.1\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"72.5\" x2=\"309.0\" y2=\"72.5\" class=\"gridline\"/><text x=\"34.0\" y=\"76.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"32.9\" x2=\"309.0\" y2=\"32.9\" class=\"gridline\"/><text x=\"34.0\" y=\"36.9\" text-anchor=\"end\">2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"112.1\" x2=\"309.0\" y2=\"112.1\"/><polyline points=\"42.0,32.9 43.1,33.6 44.2,34.2 45.3,34.9 46.5,35.6 47.6,36.2 48.7,36.9 49.8,37.5 50.9,38.2 52.0,38.9 53.1,39.5 54.2,40.2 55.3,40.8 56.5,41.5 57.6,42.2 58.7,42.8 59.8,43.5 60.9,44.1 62.0,44.8 63.1,45.5 64.2,46.1 65.4,46.8 66.5,47.4 67.6,48.1 68.7,48.8 69.8,49.4 70.9,50.1 72.0,50.7 73.2,51.4 74.3,52.1 75.4,52.7 76.5,53.4 77.6,54.0 78.7,54.7 79.8,55.4 80.9,56.0 82.1,56.7 83.2,57.3 84.3,58.0 85.4,58.7 86.5,59.3 87.6,60.0 88.7,60.6 89.8,61.3 91.0,62.0 92.1,62.6 93.2,63.3 94.3,63.9 95.4,64.6 96.5,65.3 97.6,65.9 98.7,66.6 99.8,67.2 101.0,67.9 102.1,68.6 103.2,69.2 104.3,69.9 105.4,70.5 106.5,71.2 107.6,71.9 108.8,72.5 109.9,73.2 111.0,73.8 112.1,74.5 113.2,75.2 114.3,75.8 115.4,76.5 116.5,77.1 117.6,77.8 118.8,78.5 119.9,79.1 121.0,79.8 122.1,80.4 123.2,81.1 124.3,81.8 125.4,82.4 126.5,83.1 127.7,83.7 128.8,84.4 129.9,85.1 131.0,85.7 132.1,86.4 133.2,87.0 134.3,87.7 135.4,88.4 136.6,89.0 137.7,89.7 138.8,90.3 139.9,91.0 141.0,91.7 142.1,92.3 143.2,93.0 144.4,93.6 145.5,94.3 146.6,95.0 147.7,95.6 148.8,96.3 149.9,96.9 151.0,97.6 152.1,98.3 153.2,98.9 154.4,99.6 155.5,100.2 156.6,100.9 157.7,101.6 158.8,102.2 159.9,102.9 161.0,103.5 162.2,104.2 163.3,104.9 164.4,105.5 165.5,106.2 166.6,106.8 167.7,107.5 168.8,108.2 169.9,108.8 171.1,109.5 172.2,110.1 173.3,110.8 174.4,111.5 175.5,112.1 176.6,111.5 177.7,110.8 178.8,110.1 180.0,109.5 181.1,108.8 182.2,108.2 183.3,107.5 184.4,106.8 185.5,106.2 186.6,105.5 187.7,104.9 188.9,104.2 190.0,103.5 191.1,102.9 192.2,102.2 193.3,101.6 194.4,100.9 195.5,100.2 196.6,99.6 197.8,98.9 198.9,98.3 200.0,97.6 201.1,96.9 202.2,96.3 203.3,95.6 204.4,95.0 205.5,94.3 206.7,93.6 207.8,93.0 208.9,92.3 210.0,91.7 211.1,91.0 212.2,90.3 213.3,89.7 214.4,89.0 215.6,88.4 216.7,87.7 217.8,87.0 218.9,86.4 220.0,85.7 221.1,85.1 222.2,84.4 223.3,83.7 224.5,83.1 225.6,82.4 226.7,81.8 227.8,81.1 228.9,80.4 230.0,79.8 231.1,79.1 232.2,78.5 233.3,77.8 234.5,77.1 235.6,76.5 236.7,75.8 237.8,75.2 238.9,74.5 240.0,73.8 241.1,73.2 242.2,72.5 243.4,71.9 244.5,71.2 245.6,70.5 246.7,69.9 247.8,69.2 248.9,68.6 250.0,67.9 251.2,67.2 252.3,66.6 253.4,65.9 254.5,65.3 255.6,64.6 256.7,63.9 257.8,63.3 258.9,62.6 260.0,62.0 261.2,61.3 262.3,60.6 263.4,60.0 264.5,59.3 265.6,58.7 266.7,58.0 267.8,57.3 268.9,56.7 270.1,56.0 271.2,55.4 272.3,54.7 273.4,54.0 274.5,53.4 275.6,52.7 276.7,52.1 277.9,51.4 279.0,50.7 280.1,50.1 281.2,49.4 282.3,48.8 283.4,48.1 284.5,47.4 285.6,46.8 286.8,46.1 287.9,45.5 289.0,44.8 290.1,44.1 291.2,43.5 292.3,42.8 293.4,42.2 294.5,41.5 295.6,40.8 296.8,40.2 297.9,39.5 299.0,38.9 300.1,38.2 301.2,37.5 302.3,36.9 303.4,36.2 304.6,35.6 305.7,34.9 306.8,34.2 307.9,33.6 309.0,32.9\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">|x|</text><polyline points=\"108.8,72.5 109.3,72.5 109.9,72.5 110.4,72.5 111.0,72.5 111.5,72.5 112.1,72.5 112.6,72.5 113.2,72.5 113.8,72.5 114.3,72.5 114.9,72.5 115.4,72.5 116.0,72.5 116.5,72.5 117.1,72.5 117.6,72.5 118.2,72.5 118.8,72.5 119.3,72.5 119.9,72.5 120.4,72.5 121.0,72.5 121.5,72.5 122.1,72.5 122.7,72.5 123.2,72.5 123.8,72.5 124.3,72.5 124.9,72.5 125.4,72.5 126.0,72.5 126.5,72.5 127.1,72.5 127.7,72.5 128.2,72.5 128.8,72.5 129.3,72.5 129.9,72.5 130.4,72.5 131.0,72.5 131.6,72.5 132.1,72.5 132.7,72.5 133.2,72.5 133.8,72.5 134.3,72.5 134.9,72.5 135.4,72.5 136.0,72.5 136.6,72.5 137.1,72.5 137.7,72.5 138.2,72.5 138.8,72.5 139.3,72.5 139.9,72.5 140.5,72.5 141.0,72.5 141.6,72.5 142.1,72.5 142.7,72.5 143.2,72.5 143.8,72.5 144.3,72.5 144.9,72.5 145.5,72.5 146.0,72.5 146.6,72.5 147.1,72.5 147.7,72.5 148.2,72.5 148.8,72.5 149.4,72.5 149.9,72.5 150.5,72.5 151.0,72.5 151.6,72.5 152.1,72.5 152.7,72.5 153.2,72.5 153.8,72.5 154.4,72.5 154.9,72.5 155.5,72.5 156.0,72.5 156.6,72.5 157.1,72.5 157.7,72.5 158.3,72.5 158.8,72.5 159.4,72.5 159.9,72.5 160.5,72.5 161.0,72.5 161.6,72.5 162.2,72.5 162.7,72.5 163.3,72.5 163.8,72.5 164.4,72.5 164.9,72.5 165.5,72.5 166.0,72.5 166.6,72.5 167.2,72.5 167.7,72.5 168.3,72.5 168.8,72.5 169.4,72.5 169.9,72.5 170.5,72.5 171.1,72.5 171.6,72.5 172.2,72.5 172.7,72.5 173.3,72.5 173.8,72.5 174.4,72.5 174.9,72.5 175.5,72.5 176.1,72.5 176.6,72.5 177.2,72.5 177.7,72.5 178.3,72.5 178.8,72.5 179.4,72.5 179.9,72.5 180.5,72.5 181.1,72.5 181.6,72.5 182.2,72.5 182.7,72.5 183.3,72.5 183.8,72.5 184.4,72.5 185.0,72.5 185.5,72.5 186.1,72.5 186.6,72.5 187.2,72.5 187.7,72.5 188.3,72.5 188.9,72.5 189.4,72.5 190.0,72.5 190.5,72.5 191.1,72.5 191.6,72.5 192.2,72.5 192.7,72.5 193.3,72.5 193.9,72.5 194.4,72.5 195.0,72.5 195.5,72.5 196.1,72.5 196.6,72.5 197.2,72.5 197.7,72.5 198.3,72.5 198.9,72.5 199.4,72.5 200.0,72.5 200.5,72.5 201.1,72.5 201.6,72.5 202.2,72.5 202.8,72.5 203.3,72.5 203.9,72.5 204.4,72.5 205.0,72.5 205.5,72.5 206.1,72.5 206.7,72.5 207.2,72.5 207.8,72.5 208.3,72.5 208.9,72.5 209.4,72.5 210.0,72.5 210.5,72.5 211.1,72.5 211.7,72.5 212.2,72.5 212.8,72.5 213.3,72.5 213.9,72.5 214.4,72.5 215.0,72.5 215.6,72.5 216.1,72.5 216.7,72.5 217.2,72.5 217.8,72.5 218.3,72.5 218.9,72.5 219.4,72.5 220.0,72.5 220.6,72.5 221.1,72.5 221.7,72.5 222.2,72.5 222.8,72.5 223.3,72.5 223.9,72.5 224.5,72.5 225.0,72.5 225.6,72.5 226.1,72.5 226.7,72.5 227.2,72.5 227.8,72.5 228.3,72.5 228.9,72.5 229.5,72.5 230.0,72.5 230.6,72.5 231.1,72.5 231.7,72.5 232.2,72.5 232.8,72.5 233.3,72.5 233.9,72.5 234.5,72.5 235.0,72.5 235.6,72.5 236.1,72.5 236.7,72.5 237.2,72.5 237.8,72.5 238.4,72.5 238.9,72.5 239.5,72.5 240.0,72.5 240.6,72.5 241.1,72.5 241.7,72.5 242.2,72.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">secant</text><circle cx=\"108.8\" cy=\"72.5\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"242.2\" cy=\"72.5\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "One-sided derivative at a join",
   "Continuous but not smooth",
   "math_mc-009",
   "y=x for x<0 and y=2x for x≥0 join continuously but slopes 1 and 2 differ.",
   "Which derivative condition fails at zero?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Unequal slopes</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"58.0\" x2=\"309.0\" y2=\"58.0\" class=\"gridline\"/><text x=\"34.0\" y=\"62.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">4</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\"/><polyline points=\"42.0,124.0 42.6,123.9 43.1,123.7 43.7,123.6 44.2,123.5 44.8,123.3 45.3,123.2 45.9,123.0 46.5,122.9 47.0,122.8 47.6,122.6 48.1,122.5 48.7,122.3 49.2,122.2 49.8,122.1 50.3,121.9 50.9,121.8 51.5,121.7 52.0,121.5 52.6,121.4 53.1,121.2 53.7,121.1 54.2,121.0 54.8,120.8 55.3,120.7 55.9,120.6 56.5,120.4 57.0,120.3 57.6,120.2 58.1,120.0 58.7,119.9 59.2,119.7 59.8,119.6 60.4,119.5 60.9,119.3 61.5,119.2 62.0,119.0 62.6,118.9 63.1,118.8 63.7,118.6 64.2,118.5 64.8,118.4 65.4,118.2 65.9,118.1 66.5,118.0 67.0,117.8 67.6,117.7 68.1,117.5 68.7,117.4 69.3,117.3 69.8,117.1 70.4,117.0 70.9,116.8 71.5,116.7 72.0,116.6 72.6,116.4 73.2,116.3 73.7,116.2 74.3,116.0 74.8,115.9 75.4,115.8 75.9,115.6 76.5,115.5 77.0,115.3 77.6,115.2 78.2,115.1 78.7,114.9 79.3,114.8 79.8,114.7 80.4,114.5 80.9,114.4 81.5,114.2 82.1,114.1 82.6,114.0 83.2,113.8 83.7,113.7 84.3,113.5 84.8,113.4 85.4,113.3 85.9,113.1 86.5,113.0 87.1,112.9 87.6,112.7 88.2,112.6 88.7,112.5 89.3,112.3 89.8,112.2 90.4,112.0 91.0,111.9 91.5,111.8 92.1,111.6 92.6,111.5 93.2,111.3 93.7,111.2 94.3,111.1 94.8,110.9 95.4,110.8 96.0,110.7 96.5,110.5 97.1,110.4 97.6,110.2 98.2,110.1 98.7,110.0 99.3,109.8 99.8,109.7 100.4,109.6 101.0,109.4 101.5,109.3 102.1,109.2 102.6,109.0 103.2,108.9 103.7,108.7 104.3,108.6 104.9,108.5 105.4,108.3 106.0,108.2 106.5,108.0 107.1,107.9 107.6,107.8 108.2,107.6 108.8,107.5 109.3,107.4 109.9,107.2 110.4,107.1 111.0,106.9 111.5,106.8 112.1,106.7 112.6,106.5 113.2,106.4 113.8,106.3 114.3,106.1 114.9,106.0 115.4,105.8 116.0,105.7 116.5,105.6 117.1,105.4 117.6,105.3 118.2,105.2 118.8,105.0 119.3,104.9 119.9,104.8 120.4,104.6 121.0,104.5 121.5,104.3 122.1,104.2 122.7,104.1 123.2,103.9 123.8,103.8 124.3,103.7 124.9,103.5 125.4,103.4 126.0,103.2 126.5,103.1 127.1,103.0 127.7,102.8 128.2,102.7 128.8,102.5 129.3,102.4 129.9,102.3 130.4,102.1 131.0,102.0 131.6,101.9 132.1,101.7 132.7,101.6 133.2,101.5 133.8,101.3 134.3,101.2 134.9,101.0 135.4,100.9 136.0,100.8 136.6,100.6 137.1,100.5 137.7,100.3 138.2,100.2 138.8,100.1 139.3,99.9 139.9,99.8 140.5,99.7 141.0,99.5 141.6,99.4 142.1,99.2 142.7,99.1 143.2,99.0 143.8,98.8 144.4,98.7 144.9,98.6 145.5,98.4 146.0,98.3 146.6,98.2 147.1,98.0 147.7,97.9 148.2,97.7 148.8,97.6 149.4,97.5 149.9,97.3 150.5,97.2 151.0,97.0 151.6,96.9 152.1,96.8 152.7,96.6 153.2,96.5 153.8,96.4 154.4,96.2 154.9,96.1 155.5,96.0 156.0,95.8 156.6,95.7 157.1,95.5 157.7,95.4 158.3,95.3 158.8,95.1 159.4,95.0 159.9,94.8 160.5,94.7 161.0,94.6 161.6,94.4 162.2,94.3 162.7,94.2 163.3,94.0 163.8,93.9 164.4,93.8 164.9,93.6 165.5,93.5 166.0,93.3 166.6,93.2 167.2,93.1 167.7,92.9 168.3,92.8 168.8,92.7 169.4,92.5 169.9,92.4 170.5,92.2 171.1,92.1 171.6,92.0 172.2,91.8 172.7,91.7 173.3,91.5 173.8,91.4 174.4,91.3 174.9,91.1 175.5,91.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">left slope 1</text><polyline points=\"175.5,91.0 176.1,90.7 176.6,90.5 177.2,90.2 177.7,89.9 178.3,89.6 178.8,89.3 179.4,89.1 180.0,88.8 180.5,88.5 181.1,88.2 181.6,88.0 182.2,87.7 182.7,87.4 183.3,87.2 183.8,86.9 184.4,86.6 185.0,86.3 185.5,86.1 186.1,85.8 186.6,85.5 187.2,85.2 187.7,85.0 188.3,84.7 188.9,84.4 189.4,84.1 190.0,83.8 190.5,83.6 191.1,83.3 191.6,83.0 192.2,82.8 192.7,82.5 193.3,82.2 193.9,81.9 194.4,81.7 195.0,81.4 195.5,81.1 196.1,80.8 196.6,80.5 197.2,80.3 197.8,80.0 198.3,79.7 198.9,79.4 199.4,79.2 200.0,78.9 200.5,78.6 201.1,78.3 201.6,78.1 202.2,77.8 202.8,77.5 203.3,77.2 203.9,77.0 204.4,76.7 205.0,76.4 205.5,76.2 206.1,75.9 206.7,75.6 207.2,75.3 207.8,75.0 208.3,74.8 208.9,74.5 209.4,74.2 210.0,74.0 210.5,73.7 211.1,73.4 211.7,73.1 212.2,72.8 212.8,72.6 213.3,72.3 213.9,72.0 214.4,71.8 215.0,71.5 215.6,71.2 216.1,70.9 216.7,70.7 217.2,70.4 217.8,70.1 218.3,69.8 218.9,69.6 219.4,69.3 220.0,69.0 220.6,68.7 221.1,68.5 221.7,68.2 222.2,67.9 222.8,67.6 223.3,67.3 223.9,67.1 224.5,66.8 225.0,66.5 225.6,66.2 226.1,66.0 226.7,65.7 227.2,65.4 227.8,65.2 228.3,64.9 228.9,64.6 229.5,64.3 230.0,64.1 230.6,63.8 231.1,63.5 231.7,63.2 232.2,62.9 232.8,62.7 233.3,62.4 233.9,62.1 234.5,61.9 235.0,61.6 235.6,61.3 236.1,61.0 236.7,60.8 237.2,60.5 237.8,60.2 238.4,59.9 238.9,59.6 239.5,59.4 240.0,59.1 240.6,58.8 241.1,58.5 241.7,58.3 242.2,58.0 242.8,57.7 243.4,57.5 243.9,57.2 244.5,56.9 245.0,56.6 245.6,56.4 246.1,56.1 246.7,55.8 247.3,55.5 247.8,55.3 248.4,55.0 248.9,54.7 249.5,54.4 250.0,54.1 250.6,53.9 251.2,53.6 251.7,53.3 252.3,53.0 252.8,52.8 253.4,52.5 253.9,52.2 254.5,51.9 255.0,51.7 255.6,51.4 256.2,51.1 256.7,50.8 257.3,50.6 257.8,50.3 258.4,50.0 258.9,49.8 259.5,49.5 260.0,49.2 260.6,48.9 261.2,48.7 261.7,48.4 262.3,48.1 262.8,47.8 263.4,47.6 263.9,47.3 264.5,47.0 265.1,46.7 265.6,46.5 266.2,46.2 266.7,45.9 267.3,45.6 267.8,45.4 268.4,45.1 268.9,44.8 269.5,44.5 270.1,44.2 270.6,44.0 271.2,43.7 271.7,43.4 272.3,43.1 272.8,42.9 273.4,42.6 274.0,42.3 274.5,42.0 275.1,41.8 275.6,41.5 276.2,41.2 276.7,41.0 277.3,40.7 277.9,40.4 278.4,40.1 279.0,39.9 279.5,39.6 280.1,39.3 280.6,39.0 281.2,38.8 281.7,38.5 282.3,38.2 282.9,37.9 283.4,37.7 284.0,37.4 284.5,37.1 285.1,36.8 285.6,36.5 286.2,36.3 286.8,36.0 287.3,35.7 287.9,35.5 288.4,35.2 289.0,34.9 289.5,34.6 290.1,34.3 290.6,34.1 291.2,33.8 291.8,33.5 292.3,33.2 292.9,33.0 293.4,32.7 294.0,32.4 294.5,32.2 295.1,31.9 295.6,31.6 296.2,31.3 296.8,31.1 297.3,30.8 297.9,30.5 298.4,30.2 299.0,29.9 299.5,29.7 300.1,29.4 300.7,29.1 301.2,28.8 301.8,28.6 302.3,28.3 302.9,28.0 303.4,27.7 304.0,27.5 304.6,27.2 305.1,26.9 305.7,26.6 306.2,26.4 306.8,26.1 307.3,25.8 307.9,25.5 308.4,25.3 309.0,25.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">right slope 2</text><circle cx=\"175.5\" cy=\"91.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Modulus of higher-order zero",
   "A smooth modulus zero",
   "math_mc-010",
   "For g(x)=x², |g|=x² is smooth with derivative 0 at x=0, unlike |x|.",
   "Which zero has no cusp?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Simple vs double zero</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">4</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\"/><polyline points=\"42.0,74.5 43.1,74.9 44.2,75.2 45.3,75.6 46.5,76.0 47.6,76.4 48.7,76.8 49.8,77.1 50.9,77.5 52.0,77.9 53.1,78.2 54.2,78.6 55.3,79.0 56.5,79.4 57.6,79.8 58.7,80.1 59.8,80.5 60.9,80.9 62.0,81.2 63.1,81.6 64.2,82.0 65.4,82.4 66.5,82.8 67.6,83.1 68.7,83.5 69.8,83.9 70.9,84.2 72.0,84.6 73.2,85.0 74.3,85.4 75.4,85.8 76.5,86.1 77.6,86.5 78.7,86.9 79.8,87.2 80.9,87.6 82.1,88.0 83.2,88.4 84.3,88.8 85.4,89.1 86.5,89.5 87.6,89.9 88.7,90.2 89.8,90.6 91.0,91.0 92.1,91.4 93.2,91.8 94.3,92.1 95.4,92.5 96.5,92.9 97.6,93.2 98.7,93.6 99.8,94.0 101.0,94.4 102.1,94.8 103.2,95.1 104.3,95.5 105.4,95.9 106.5,96.2 107.6,96.6 108.8,97.0 109.9,97.4 111.0,97.8 112.1,98.1 113.2,98.5 114.3,98.9 115.4,99.2 116.5,99.6 117.6,100.0 118.8,100.4 119.9,100.8 121.0,101.1 122.1,101.5 123.2,101.9 124.3,102.2 125.4,102.6 126.5,103.0 127.7,103.4 128.8,103.8 129.9,104.1 131.0,104.5 132.1,104.9 133.2,105.2 134.3,105.6 135.4,106.0 136.6,106.4 137.7,106.8 138.8,107.1 139.9,107.5 141.0,107.9 142.1,108.2 143.2,108.6 144.4,109.0 145.5,109.4 146.6,109.8 147.7,110.1 148.8,110.5 149.9,110.9 151.0,111.2 152.1,111.6 153.2,112.0 154.4,112.4 155.5,112.8 156.6,113.1 157.7,113.5 158.8,113.9 159.9,114.2 161.0,114.6 162.2,115.0 163.3,115.4 164.4,115.8 165.5,116.1 166.6,116.5 167.7,116.9 168.8,117.2 169.9,117.6 171.1,118.0 172.2,118.4 173.3,118.8 174.4,119.1 175.5,119.5 176.6,119.1 177.7,118.8 178.8,118.4 180.0,118.0 181.1,117.6 182.2,117.2 183.3,116.9 184.4,116.5 185.5,116.1 186.6,115.8 187.7,115.4 188.9,115.0 190.0,114.6 191.1,114.2 192.2,113.9 193.3,113.5 194.4,113.1 195.5,112.8 196.6,112.4 197.8,112.0 198.9,111.6 200.0,111.2 201.1,110.9 202.2,110.5 203.3,110.1 204.4,109.8 205.5,109.4 206.7,109.0 207.8,108.6 208.9,108.2 210.0,107.9 211.1,107.5 212.2,107.1 213.3,106.8 214.4,106.4 215.6,106.0 216.7,105.6 217.8,105.2 218.9,104.9 220.0,104.5 221.1,104.1 222.2,103.8 223.3,103.4 224.5,103.0 225.6,102.6 226.7,102.2 227.8,101.9 228.9,101.5 230.0,101.1 231.1,100.8 232.2,100.4 233.3,100.0 234.5,99.6 235.6,99.2 236.7,98.9 237.8,98.5 238.9,98.1 240.0,97.8 241.1,97.4 242.2,97.0 243.4,96.6 244.5,96.2 245.6,95.9 246.7,95.5 247.8,95.1 248.9,94.8 250.0,94.4 251.2,94.0 252.3,93.6 253.4,93.2 254.5,92.9 255.6,92.5 256.7,92.1 257.8,91.8 258.9,91.4 260.0,91.0 261.2,90.6 262.3,90.2 263.4,89.9 264.5,89.5 265.6,89.1 266.7,88.8 267.8,88.4 268.9,88.0 270.1,87.6 271.2,87.3 272.3,86.9 273.4,86.5 274.5,86.1 275.6,85.8 276.7,85.4 277.9,85.0 279.0,84.6 280.1,84.2 281.2,83.9 282.3,83.5 283.4,83.1 284.5,82.8 285.6,82.4 286.8,82.0 287.9,81.6 289.0,81.2 290.1,80.9 291.2,80.5 292.3,80.1 293.4,79.8 294.5,79.4 295.6,79.0 296.8,78.6 297.9,78.2 299.0,77.9 300.1,77.5 301.2,77.1 302.3,76.8 303.4,76.4 304.6,76.0 305.7,75.6 306.8,75.2 307.9,74.9 309.0,74.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">|x|</text><polyline points=\"42.0,29.5 43.1,31.0 44.2,32.5 45.3,33.9 46.5,35.4 47.6,36.8 48.7,38.3 49.8,39.7 50.9,41.1 52.0,42.5 53.1,43.9 54.2,45.2 55.3,46.6 56.5,47.9 57.6,49.3 58.7,50.6 59.8,51.9 60.9,53.2 62.0,54.5 63.1,55.7 64.2,57.0 65.4,58.2 66.5,59.5 67.6,60.7 68.7,61.9 69.8,63.1 70.9,64.3 72.0,65.4 73.2,66.6 74.3,67.7 75.4,68.9 76.5,70.0 77.6,71.1 78.7,72.2 79.8,73.3 80.9,74.3 82.1,75.4 83.2,76.4 84.3,77.5 85.4,78.5 86.5,79.5 87.6,80.5 88.7,81.5 89.8,82.4 91.0,83.4 92.1,84.3 93.2,85.3 94.3,86.2 95.4,87.1 96.5,88.0 97.6,88.9 98.7,89.7 99.8,90.6 101.0,91.4 102.1,92.3 103.2,93.1 104.3,93.9 105.4,94.7 106.5,95.5 107.6,96.2 108.8,97.0 109.9,97.7 111.0,98.5 112.1,99.2 113.2,99.9 114.3,100.6 115.4,101.3 116.5,101.9 117.6,102.6 118.8,103.2 119.9,103.9 121.0,104.5 122.1,105.1 123.2,105.7 124.3,106.3 125.4,106.8 126.5,107.4 127.7,107.9 128.8,108.5 129.9,109.0 131.0,109.5 132.1,110.0 133.2,110.5 134.3,110.9 135.4,111.4 136.6,111.8 137.7,112.3 138.8,112.7 139.9,113.1 141.0,113.5 142.1,113.9 143.2,114.2 144.4,114.6 145.5,114.9 146.6,115.3 147.7,115.6 148.8,115.9 149.9,116.2 151.0,116.5 152.1,116.7 153.2,117.0 154.4,117.2 155.5,117.5 156.6,117.7 157.7,117.9 158.8,118.1 159.9,118.3 161.0,118.4 162.2,118.6 163.3,118.7 164.4,118.9 165.5,119.0 166.6,119.1 167.7,119.2 168.8,119.3 169.9,119.3 171.1,119.4 172.2,119.4 173.3,119.5 174.4,119.5 175.5,119.5 176.6,119.5 177.7,119.5 178.8,119.4 180.0,119.4 181.1,119.3 182.2,119.3 183.3,119.2 184.4,119.1 185.5,119.0 186.6,118.9 187.7,118.7 188.9,118.6 190.0,118.4 191.1,118.3 192.2,118.1 193.3,117.9 194.4,117.7 195.5,117.5 196.6,117.2 197.8,117.0 198.9,116.7 200.0,116.5 201.1,116.2 202.2,115.9 203.3,115.6 204.4,115.3 205.5,114.9 206.7,114.6 207.8,114.2 208.9,113.9 210.0,113.5 211.1,113.1 212.2,112.7 213.3,112.3 214.4,111.8 215.6,111.4 216.7,110.9 217.8,110.5 218.9,110.0 220.0,109.5 221.1,109.0 222.2,108.5 223.3,107.9 224.5,107.4 225.6,106.8 226.7,106.3 227.8,105.7 228.9,105.1 230.0,104.5 231.1,103.9 232.2,103.2 233.3,102.6 234.5,101.9 235.6,101.3 236.7,100.6 237.8,99.9 238.9,99.2 240.0,98.5 241.1,97.7 242.2,97.0 243.4,96.2 244.5,95.5 245.6,94.7 246.7,93.9 247.8,93.1 248.9,92.3 250.0,91.4 251.2,90.6 252.3,89.7 253.4,88.9 254.5,88.0 255.6,87.1 256.7,86.2 257.8,85.3 258.9,84.3 260.0,83.4 261.2,82.4 262.3,81.5 263.4,80.5 264.5,79.5 265.6,78.5 266.7,77.5 267.8,76.4 268.9,75.4 270.1,74.3 271.2,73.3 272.3,72.2 273.4,71.1 274.5,70.0 275.6,68.9 276.7,67.7 277.9,66.6 279.0,65.4 280.1,64.3 281.2,63.1 282.3,61.9 283.4,60.7 284.5,59.5 285.6,58.2 286.8,57.0 287.9,55.7 289.0,54.5 290.1,53.2 291.2,51.9 292.3,50.6 293.4,49.3 294.5,47.9 295.6,46.6 296.8,45.2 297.9,43.9 299.0,42.5 300.1,41.1 301.2,39.7 302.3,38.3 303.4,36.8 304.6,35.4 305.7,33.9 306.8,32.5 307.9,31.0 309.0,29.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">|x²|</text>"
  ],
  [
   "Floor and fractional-part derivatives",
   "Floor is flat between jumps",
   "math_mc-011",
   "Each integer interval has constant floor and derivative zero; jumps have no derivative.",
   "What is the floor derivative at x=1.2 and at x=1?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Horizontal steps</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"102.7\" y1=\"25.0\" x2=\"102.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"102.7\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"163.4\" y1=\"25.0\" x2=\"163.4\" y2=\"124.0\" class=\"gridline\"/><text x=\"163.4\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"224.0\" y1=\"25.0\" x2=\"224.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"224.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"284.7\" y1=\"25.0\" x2=\"284.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"284.7\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"97.0\" x2=\"309.0\" y2=\"97.0\" class=\"gridline\"/><text x=\"34.0\" y=\"101.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"52.0\" x2=\"309.0\" y2=\"52.0\" class=\"gridline\"/><text x=\"34.0\" y=\"56.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">2</text><line x1=\"163.4\" y1=\"25.0\" x2=\"163.4\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,119.5 42.3,119.5 42.5,119.5 42.8,119.5 43.0,119.5 43.3,119.5 43.5,119.5 43.8,119.5 44.0,119.5 44.3,119.5 44.5,119.5 44.8,119.5 45.0,119.5 45.3,119.5 45.5,119.5 45.8,119.5 46.0,119.5 46.3,119.5 46.5,119.5 46.8,119.5 47.0,119.5 47.3,119.5 47.5,119.5 47.8,119.5 48.0,119.5 48.3,119.5 48.6,119.5 48.8,119.5 49.1,119.5 49.3,119.5 49.6,119.5 49.8,119.5 50.1,119.5 50.3,119.5 50.6,119.5 50.8,119.5 51.1,119.5 51.3,119.5 51.6,119.5 51.8,119.5 52.1,119.5 52.3,119.5 52.6,119.5 52.8,119.5 53.1,119.5 53.3,119.5 53.6,119.5 53.8,119.5 54.1,119.5 54.4,119.5 54.6,119.5 54.9,119.5 55.1,119.5 55.4,119.5 55.6,119.5 55.9,119.5 56.1,119.5 56.4,119.5 56.6,119.5 56.9,119.5 57.1,119.5 57.4,119.5 57.6,119.5 57.9,119.5 58.1,119.5 58.4,119.5 58.6,119.5 58.9,119.5 59.1,119.5 59.4,119.5 59.6,119.5 59.9,119.5 60.1,119.5 60.4,119.5 60.7,119.5 60.9,119.5 61.2,119.5 61.4,119.5 61.7,119.5 61.9,119.5 62.2,119.5 62.4,119.5 62.7,119.5 62.9,119.5 63.2,119.5 63.4,119.5 63.7,119.5 63.9,119.5 64.2,119.5 64.4,119.5 64.7,119.5 64.9,119.5 65.2,119.5 65.4,119.5 65.7,119.5 65.9,119.5 66.2,119.5 66.5,119.5 66.7,119.5 67.0,119.5 67.2,119.5 67.5,119.5 67.7,119.5 68.0,119.5 68.2,119.5 68.5,119.5 68.7,119.5 69.0,119.5 69.2,119.5 69.5,119.5 69.7,119.5 70.0,119.5 70.2,119.5 70.5,119.5 70.7,119.5 71.0,119.5 71.2,119.5 71.5,119.5 71.7,119.5 72.0,119.5 72.2,119.5 72.5,119.5 72.8,119.5 73.0,119.5 73.3,119.5 73.5,119.5 73.8,119.5 74.0,119.5 74.3,119.5 74.5,119.5 74.8,119.5 75.0,119.5 75.3,119.5 75.5,119.5 75.8,119.5 76.0,119.5 76.3,119.5 76.5,119.5 76.8,119.5 77.0,119.5 77.3,119.5 77.5,119.5 77.8,119.5 78.0,119.5 78.3,119.5 78.6,119.5 78.8,119.5 79.1,119.5 79.3,119.5 79.6,119.5 79.8,119.5 80.1,119.5 80.3,119.5 80.6,119.5 80.8,119.5 81.1,119.5 81.3,119.5 81.6,119.5 81.8,119.5 82.1,119.5 82.3,119.5 82.6,119.5 82.8,119.5 83.1,119.5 83.3,119.5 83.6,119.5 83.8,119.5 84.1,119.5 84.3,119.5 84.6,119.5 84.9,119.5 85.1,119.5 85.4,119.5 85.6,119.5 85.9,119.5 86.1,119.5 86.4,119.5 86.6,119.5 86.9,119.5 87.1,119.5 87.4,119.5 87.6,119.5 87.9,119.5 88.1,119.5 88.4,119.5 88.6,119.5 88.9,119.5 89.1,119.5 89.4,119.5 89.6,119.5 89.9,119.5 90.1,119.5 90.4,119.5 90.7,119.5 90.9,119.5 91.2,119.5 91.4,119.5 91.7,119.5 91.9,119.5 92.2,119.5 92.4,119.5 92.7,119.5 92.9,119.5 93.2,119.5 93.4,119.5 93.7,119.5 93.9,119.5 94.2,119.5 94.4,119.5 94.7,119.5 94.9,119.5 95.2,119.5 95.4,119.5 95.7,119.5 95.9,119.5 96.2,119.5 96.4,119.5 96.7,119.5 97.0,119.5 97.2,119.5 97.5,119.5 97.7,119.5 98.0,119.5 98.2,119.5 98.5,119.5 98.7,119.5 99.0,119.5 99.2,119.5 99.5,119.5 99.7,119.5 100.0,119.5 100.2,119.5 100.5,119.5 100.7,119.5 101.0,119.5 101.2,119.5 101.5,119.5 101.7,119.5 102.0,119.5 102.2,119.5 102.5,119.5\" class=\"accent\"/><polyline points=\"102.7,97.0 102.9,97.0 103.2,97.0 103.4,97.0 103.7,97.0 103.9,97.0 104.2,97.0 104.4,97.0 104.7,97.0 105.0,97.0 105.2,97.0 105.5,97.0 105.7,97.0 106.0,97.0 106.2,97.0 106.5,97.0 106.7,97.0 107.0,97.0 107.2,97.0 107.5,97.0 107.7,97.0 108.0,97.0 108.2,97.0 108.5,97.0 108.7,97.0 109.0,97.0 109.2,97.0 109.5,97.0 109.7,97.0 110.0,97.0 110.2,97.0 110.5,97.0 110.7,97.0 111.0,97.0 111.3,97.0 111.5,97.0 111.8,97.0 112.0,97.0 112.3,97.0 112.5,97.0 112.8,97.0 113.0,97.0 113.3,97.0 113.5,97.0 113.8,97.0 114.0,97.0 114.3,97.0 114.5,97.0 114.8,97.0 115.0,97.0 115.3,97.0 115.5,97.0 115.8,97.0 116.0,97.0 116.3,97.0 116.5,97.0 116.8,97.0 117.1,97.0 117.3,97.0 117.6,97.0 117.8,97.0 118.1,97.0 118.3,97.0 118.6,97.0 118.8,97.0 119.1,97.0 119.3,97.0 119.6,97.0 119.8,97.0 120.1,97.0 120.3,97.0 120.6,97.0 120.8,97.0 121.1,97.0 121.3,97.0 121.6,97.0 121.8,97.0 122.1,97.0 122.3,97.0 122.6,97.0 122.8,97.0 123.1,97.0 123.4,97.0 123.6,97.0 123.9,97.0 124.1,97.0 124.4,97.0 124.6,97.0 124.9,97.0 125.1,97.0 125.4,97.0 125.6,97.0 125.9,97.0 126.1,97.0 126.4,97.0 126.6,97.0 126.9,97.0 127.1,97.0 127.4,97.0 127.6,97.0 127.9,97.0 128.1,97.0 128.4,97.0 128.6,97.0 128.9,97.0 129.2,97.0 129.4,97.0 129.7,97.0 129.9,97.0 130.2,97.0 130.4,97.0 130.7,97.0 130.9,97.0 131.2,97.0 131.4,97.0 131.7,97.0 131.9,97.0 132.2,97.0 132.4,97.0 132.7,97.0 132.9,97.0 133.2,97.0 133.4,97.0 133.7,97.0 133.9,97.0 134.2,97.0 134.4,97.0 134.7,97.0 134.9,97.0 135.2,97.0 135.5,97.0 135.7,97.0 136.0,97.0 136.2,97.0 136.5,97.0 136.7,97.0 137.0,97.0 137.2,97.0 137.5,97.0 137.7,97.0 138.0,97.0 138.2,97.0 138.5,97.0 138.7,97.0 139.0,97.0 139.2,97.0 139.5,97.0 139.7,97.0 140.0,97.0 140.2,97.0 140.5,97.0 140.7,97.0 141.0,97.0 141.3,97.0 141.5,97.0 141.8,97.0 142.0,97.0 142.3,97.0 142.5,97.0 142.8,97.0 143.0,97.0 143.3,97.0 143.5,97.0 143.8,97.0 144.0,97.0 144.3,97.0 144.5,97.0 144.8,97.0 145.0,97.0 145.3,97.0 145.5,97.0 145.8,97.0 146.0,97.0 146.3,97.0 146.5,97.0 146.8,97.0 147.0,97.0 147.3,97.0 147.6,97.0 147.8,97.0 148.1,97.0 148.3,97.0 148.6,97.0 148.8,97.0 149.1,97.0 149.3,97.0 149.6,97.0 149.8,97.0 150.1,97.0 150.3,97.0 150.6,97.0 150.8,97.0 151.1,97.0 151.3,97.0 151.6,97.0 151.8,97.0 152.1,97.0 152.3,97.0 152.6,97.0 152.8,97.0 153.1,97.0 153.4,97.0 153.6,97.0 153.9,97.0 154.1,97.0 154.4,97.0 154.6,97.0 154.9,97.0 155.1,97.0 155.4,97.0 155.6,97.0 155.9,97.0 156.1,97.0 156.4,97.0 156.6,97.0 156.9,97.0 157.1,97.0 157.4,97.0 157.6,97.0 157.9,97.0 158.1,97.0 158.4,97.0 158.6,97.0 158.9,97.0 159.1,97.0 159.4,97.0 159.7,97.0 159.9,97.0 160.2,97.0 160.4,97.0 160.7,97.0 160.9,97.0 161.2,97.0 161.4,97.0 161.7,97.0 161.9,97.0 162.2,97.0 162.4,97.0 162.7,97.0 162.9,97.0 163.2,97.0\" class=\"accent\"/><polyline points=\"163.4,74.5 163.6,74.5 163.9,74.5 164.1,74.5 164.4,74.5 164.6,74.5 164.9,74.5 165.1,74.5 165.4,74.5 165.6,74.5 165.9,74.5 166.1,74.5 166.4,74.5 166.6,74.5 166.9,74.5 167.1,74.5 167.4,74.5 167.6,74.5 167.9,74.5 168.2,74.5 168.4,74.5 168.7,74.5 168.9,74.5 169.2,74.5 169.4,74.5 169.7,74.5 169.9,74.5 170.2,74.5 170.4,74.5 170.7,74.5 170.9,74.5 171.2,74.5 171.4,74.5 171.7,74.5 171.9,74.5 172.2,74.5 172.4,74.5 172.7,74.5 172.9,74.5 173.2,74.5 173.4,74.5 173.7,74.5 174.0,74.5 174.2,74.5 174.5,74.5 174.7,74.5 175.0,74.5 175.2,74.5 175.5,74.5 175.7,74.5 176.0,74.5 176.2,74.5 176.5,74.5 176.7,74.5 177.0,74.5 177.2,74.5 177.5,74.5 177.7,74.5 178.0,74.5 178.2,74.5 178.5,74.5 178.7,74.5 179.0,74.5 179.2,74.5 179.5,74.5 179.7,74.5 180.0,74.5 180.3,74.5 180.5,74.5 180.8,74.5 181.0,74.5 181.3,74.5 181.5,74.5 181.8,74.5 182.0,74.5 182.3,74.5 182.5,74.5 182.8,74.5 183.0,74.5 183.3,74.5 183.5,74.5 183.8,74.5 184.0,74.5 184.3,74.5 184.5,74.5 184.8,74.5 185.0,74.5 185.3,74.5 185.5,74.5 185.8,74.5 186.1,74.5 186.3,74.5 186.6,74.5 186.8,74.5 187.1,74.5 187.3,74.5 187.6,74.5 187.8,74.5 188.1,74.5 188.3,74.5 188.6,74.5 188.8,74.5 189.1,74.5 189.3,74.5 189.6,74.5 189.8,74.5 190.1,74.5 190.3,74.5 190.6,74.5 190.8,74.5 191.1,74.5 191.3,74.5 191.6,74.5 191.8,74.5 192.1,74.5 192.4,74.5 192.6,74.5 192.9,74.5 193.1,74.5 193.4,74.5 193.6,74.5 193.9,74.5 194.1,74.5 194.4,74.5 194.6,74.5 194.9,74.5 195.1,74.5 195.4,74.5 195.6,74.5 195.9,74.5 196.1,74.5 196.4,74.5 196.6,74.5 196.9,74.5 197.1,74.5 197.4,74.5 197.6,74.5 197.9,74.5 198.2,74.5 198.4,74.5 198.7,74.5 198.9,74.5 199.2,74.5 199.4,74.5 199.7,74.5 199.9,74.5 200.2,74.5 200.4,74.5 200.7,74.5 200.9,74.5 201.2,74.5 201.4,74.5 201.7,74.5 201.9,74.5 202.2,74.5 202.4,74.5 202.7,74.5 202.9,74.5 203.2,74.5 203.4,74.5 203.7,74.5 203.9,74.5 204.2,74.5 204.5,74.5 204.7,74.5 205.0,74.5 205.2,74.5 205.5,74.5 205.7,74.5 206.0,74.5 206.2,74.5 206.5,74.5 206.7,74.5 207.0,74.5 207.2,74.5 207.5,74.5 207.7,74.5 208.0,74.5 208.2,74.5 208.5,74.5 208.7,74.5 209.0,74.5 209.2,74.5 209.5,74.5 209.7,74.5 210.0,74.5 210.3,74.5 210.5,74.5 210.8,74.5 211.0,74.5 211.3,74.5 211.5,74.5 211.8,74.5 212.0,74.5 212.3,74.5 212.5,74.5 212.8,74.5 213.0,74.5 213.3,74.5 213.5,74.5 213.8,74.5 214.0,74.5 214.3,74.5 214.5,74.5 214.8,74.5 215.0,74.5 215.3,74.5 215.5,74.5 215.8,74.5 216.0,74.5 216.3,74.5 216.6,74.5 216.8,74.5 217.1,74.5 217.3,74.5 217.6,74.5 217.8,74.5 218.1,74.5 218.3,74.5 218.6,74.5 218.8,74.5 219.1,74.5 219.3,74.5 219.6,74.5 219.8,74.5 220.1,74.5 220.3,74.5 220.6,74.5 220.8,74.5 221.1,74.5 221.3,74.5 221.6,74.5 221.8,74.5 222.1,74.5 222.4,74.5 222.6,74.5 222.9,74.5 223.1,74.5 223.4,74.5 223.6,74.5 223.9,74.5\" class=\"accent\"/><polyline points=\"224.0,52.0 224.3,52.0 224.5,52.0 224.8,52.0 225.1,52.0 225.3,52.0 225.6,52.0 225.8,52.0 226.1,52.0 226.3,52.0 226.6,52.0 226.8,52.0 227.1,52.0 227.3,52.0 227.6,52.0 227.8,52.0 228.1,52.0 228.3,52.0 228.6,52.0 228.8,52.0 229.1,52.0 229.3,52.0 229.6,52.0 229.8,52.0 230.1,52.0 230.3,52.0 230.6,52.0 230.9,52.0 231.1,52.0 231.4,52.0 231.6,52.0 231.9,52.0 232.1,52.0 232.4,52.0 232.6,52.0 232.9,52.0 233.1,52.0 233.4,52.0 233.6,52.0 233.9,52.0 234.1,52.0 234.4,52.0 234.6,52.0 234.9,52.0 235.1,52.0 235.4,52.0 235.6,52.0 235.9,52.0 236.1,52.0 236.4,52.0 236.6,52.0 236.9,52.0 237.2,52.0 237.4,52.0 237.7,52.0 237.9,52.0 238.2,52.0 238.4,52.0 238.7,52.0 238.9,52.0 239.2,52.0 239.4,52.0 239.7,52.0 239.9,52.0 240.2,52.0 240.4,52.0 240.7,52.0 240.9,52.0 241.2,52.0 241.4,52.0 241.7,52.0 241.9,52.0 242.2,52.0 242.4,52.0 242.7,52.0 243.0,52.0 243.2,52.0 243.5,52.0 243.7,52.0 244.0,52.0 244.2,52.0 244.5,52.0 244.7,52.0 245.0,52.0 245.2,52.0 245.5,52.0 245.7,52.0 246.0,52.0 246.2,52.0 246.5,52.0 246.7,52.0 247.0,52.0 247.2,52.0 247.5,52.0 247.7,52.0 248.0,52.0 248.2,52.0 248.5,52.0 248.7,52.0 249.0,52.0 249.3,52.0 249.5,52.0 249.8,52.0 250.0,52.0 250.3,52.0 250.5,52.0 250.8,52.0 251.0,52.0 251.3,52.0 251.5,52.0 251.8,52.0 252.0,52.0 252.3,52.0 252.5,52.0 252.8,52.0 253.0,52.0 253.3,52.0 253.5,52.0 253.8,52.0 254.0,52.0 254.3,52.0 254.5,52.0 254.8,52.0 255.1,52.0 255.3,52.0 255.6,52.0 255.8,52.0 256.1,52.0 256.3,52.0 256.6,52.0 256.8,52.0 257.1,52.0 257.3,52.0 257.6,52.0 257.8,52.0 258.1,52.0 258.3,52.0 258.6,52.0 258.8,52.0 259.1,52.0 259.3,52.0 259.6,52.0 259.8,52.0 260.1,52.0 260.3,52.0 260.6,52.0 260.8,52.0 261.1,52.0 261.4,52.0 261.6,52.0 261.9,52.0 262.1,52.0 262.4,52.0 262.6,52.0 262.9,52.0 263.1,52.0 263.4,52.0 263.6,52.0 263.9,52.0 264.1,52.0 264.4,52.0 264.6,52.0 264.9,52.0 265.1,52.0 265.4,52.0 265.6,52.0 265.9,52.0 266.1,52.0 266.4,52.0 266.6,52.0 266.9,52.0 267.2,52.0 267.4,52.0 267.7,52.0 267.9,52.0 268.2,52.0 268.4,52.0 268.7,52.0 268.9,52.0 269.2,52.0 269.4,52.0 269.7,52.0 269.9,52.0 270.2,52.0 270.4,52.0 270.7,52.0 270.9,52.0 271.2,52.0 271.4,52.0 271.7,52.0 271.9,52.0 272.2,52.0 272.4,52.0 272.7,52.0 272.9,52.0 273.2,52.0 273.5,52.0 273.7,52.0 274.0,52.0 274.2,52.0 274.5,52.0 274.7,52.0 275.0,52.0 275.2,52.0 275.5,52.0 275.7,52.0 276.0,52.0 276.2,52.0 276.5,52.0 276.7,52.0 277.0,52.0 277.2,52.0 277.5,52.0 277.7,52.0 278.0,52.0 278.2,52.0 278.5,52.0 278.7,52.0 279.0,52.0 279.3,52.0 279.5,52.0 279.8,52.0 280.0,52.0 280.3,52.0 280.5,52.0 280.8,52.0 281.0,52.0 281.3,52.0 281.5,52.0 281.8,52.0 282.0,52.0 282.3,52.0 282.5,52.0 282.8,52.0 283.0,52.0 283.3,52.0 283.5,52.0 283.8,52.0 284.0,52.0 284.3,52.0 284.5,52.0\" class=\"accent\"/><polyline points=\"284.7,29.5 284.8,29.5 284.9,29.5 285.0,29.5 285.1,29.5 285.2,29.5 285.3,29.5 285.4,29.5 285.5,29.5 285.6,29.5 285.7,29.5 285.8,29.5 285.9,29.5 286.0,29.5 286.1,29.5 286.2,29.5 286.3,29.5 286.4,29.5 286.5,29.5 286.6,29.5 286.8,29.5 286.9,29.5 287.0,29.5 287.1,29.5 287.2,29.5 287.3,29.5 287.4,29.5 287.5,29.5 287.6,29.5 287.7,29.5 287.8,29.5 287.9,29.5 288.0,29.5 288.1,29.5 288.2,29.5 288.3,29.5 288.4,29.5 288.5,29.5 288.6,29.5 288.7,29.5 288.8,29.5 288.9,29.5 289.0,29.5 289.1,29.5 289.2,29.5 289.3,29.5 289.4,29.5 289.5,29.5 289.6,29.5 289.7,29.5 289.8,29.5 289.9,29.5 290.0,29.5 290.1,29.5 290.2,29.5 290.3,29.5 290.4,29.5 290.5,29.5 290.6,29.5 290.7,29.5 290.8,29.5 290.9,29.5 291.0,29.5 291.1,29.5 291.2,29.5 291.3,29.5 291.4,29.5 291.5,29.5 291.6,29.5 291.7,29.5 291.8,29.5 291.9,29.5 292.0,29.5 292.1,29.5 292.2,29.5 292.3,29.5 292.4,29.5 292.5,29.5 292.6,29.5 292.7,29.5 292.8,29.5 292.9,29.5 293.0,29.5 293.1,29.5 293.2,29.5 293.3,29.5 293.4,29.5 293.5,29.5 293.6,29.5 293.7,29.5 293.8,29.5 293.9,29.5 294.0,29.5 294.1,29.5 294.2,29.5 294.3,29.5 294.4,29.5 294.5,29.5 294.6,29.5 294.7,29.5 294.8,29.5 294.9,29.5 295.0,29.5 295.1,29.5 295.2,29.5 295.3,29.5 295.4,29.5 295.5,29.5 295.6,29.5 295.8,29.5 295.9,29.5 296.0,29.5 296.1,29.5 296.2,29.5 296.3,29.5 296.4,29.5 296.5,29.5 296.6,29.5 296.7,29.5 296.8,29.5 296.9,29.5 297.0,29.5 297.1,29.5 297.2,29.5 297.3,29.5 297.4,29.5 297.5,29.5 297.6,29.5 297.7,29.5 297.8,29.5 297.9,29.5 298.0,29.5 298.1,29.5 298.2,29.5 298.3,29.5 298.4,29.5 298.5,29.5 298.6,29.5 298.7,29.5 298.8,29.5 298.9,29.5 299.0,29.5 299.1,29.5 299.2,29.5 299.3,29.5 299.4,29.5 299.5,29.5 299.6,29.5 299.7,29.5 299.8,29.5 299.9,29.5 300.0,29.5 300.1,29.5 300.2,29.5 300.3,29.5 300.4,29.5 300.5,29.5 300.6,29.5 300.7,29.5 300.8,29.5 300.9,29.5 301.0,29.5 301.1,29.5 301.2,29.5 301.3,29.5 301.4,29.5 301.5,29.5 301.6,29.5 301.7,29.5 301.8,29.5 301.9,29.5 302.0,29.5 302.1,29.5 302.2,29.5 302.3,29.5 302.4,29.5 302.5,29.5 302.6,29.5 302.7,29.5 302.8,29.5 302.9,29.5 303.0,29.5 303.1,29.5 303.2,29.5 303.3,29.5 303.4,29.5 303.5,29.5 303.6,29.5 303.7,29.5 303.8,29.5 303.9,29.5 304.0,29.5 304.1,29.5 304.2,29.5 304.3,29.5 304.4,29.5 304.5,29.5 304.7,29.5 304.8,29.5 304.9,29.5 305.0,29.5 305.1,29.5 305.2,29.5 305.3,29.5 305.4,29.5 305.5,29.5 305.6,29.5 305.7,29.5 305.8,29.5 305.9,29.5 306.0,29.5 306.1,29.5 306.2,29.5 306.3,29.5 306.4,29.5 306.5,29.5 306.6,29.5 306.7,29.5 306.8,29.5 306.9,29.5 307.0,29.5 307.1,29.5 307.2,29.5 307.3,29.5 307.4,29.5 307.5,29.5 307.6,29.5 307.7,29.5 307.8,29.5 307.9,29.5 308.0,29.5 308.1,29.5 308.2,29.5 308.3,29.5 308.4,29.5 308.5,29.5 308.6,29.5 308.7,29.5 308.8,29.5 308.9,29.5 309.0,29.5\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">floor x</text><circle cx=\"42.0\" cy=\"119.5\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"102.7\" cy=\"97.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"163.4\" cy=\"74.5\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"224.0\" cy=\"52.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"284.7\" cy=\"29.5\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"102.7\" cy=\"119.5\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"163.4\" cy=\"97.0\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"224.0\" cy=\"74.5\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"284.7\" cy=\"52.0\" r=\"3.6\" fill=\"var(--study-bg)\"/>"
  ],
  [
   "Inverse slope and second derivative",
   "Reflect a graph across y=x",
   "math_mc-012",
   "For y=x² on x≥0, its inverse y=√x reflects coordinates. Slopes at (2,4) and (4,2) are reciprocal.",
   "If original slope is 4, what is inverse slope?",
   "<text x=\"102.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Swap coordinates</text><text x=\"242.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"126.0\" y=\"25\" width=\"99.0\" height=\"99\" class=\"muted-fill\"/><line x1=\"126.0\" y1=\"25.0\" x2=\"126.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"126.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"149.6\" y1=\"25.0\" x2=\"149.6\" y2=\"124.0\" class=\"gridline\"/><text x=\"149.6\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"173.1\" y1=\"25.0\" x2=\"173.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"173.1\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"196.7\" y1=\"25.0\" x2=\"196.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"196.7\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"220.3\" y1=\"25.0\" x2=\"220.3\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.3\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"126.0\" y1=\"124.0\" x2=\"225.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"118.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"126.0\" y1=\"100.4\" x2=\"225.0\" y2=\"100.4\" class=\"gridline\"/><text x=\"118.0\" y=\"104.4\" text-anchor=\"end\">1</text><line x1=\"126.0\" y1=\"76.9\" x2=\"225.0\" y2=\"76.9\" class=\"gridline\"/><text x=\"118.0\" y=\"80.9\" text-anchor=\"end\">2</text><line x1=\"126.0\" y1=\"53.3\" x2=\"225.0\" y2=\"53.3\" class=\"gridline\"/><text x=\"118.0\" y=\"57.3\" text-anchor=\"end\">3</text><line x1=\"126.0\" y1=\"29.7\" x2=\"225.0\" y2=\"29.7\" class=\"gridline\"/><text x=\"118.0\" y=\"33.7\" text-anchor=\"end\">4</text><line x1=\"126.0\" y1=\"25.0\" x2=\"126.0\" y2=\"124.0\"/><line x1=\"126.0\" y1=\"124.0\" x2=\"225.0\" y2=\"124.0\"/><polyline points=\"126.0,124.0 126.2,124.0 126.4,124.0 126.6,124.0 126.8,124.0 127.0,124.0 127.2,123.9 127.4,123.9 127.6,123.9 127.8,123.9 128.0,123.8 128.2,123.8 128.4,123.8 128.6,123.7 128.8,123.7 128.9,123.6 129.1,123.6 129.3,123.5 129.5,123.5 129.7,123.4 129.9,123.3 130.1,123.3 130.3,123.2 130.5,123.1 130.7,123.1 130.9,123.0 131.1,122.9 131.3,122.8 131.5,122.7 131.7,122.6 131.9,122.5 132.1,122.4 132.3,122.3 132.5,122.2 132.7,122.1 132.9,122.0 133.1,121.9 133.3,121.8 133.5,121.6 133.7,121.5 133.9,121.4 134.1,121.2 134.2,121.1 134.4,121.0 134.6,120.8 134.8,120.7 135.0,120.5 135.2,120.4 135.4,120.2 135.6,120.1 135.8,119.9 136.0,119.7 136.2,119.6 136.4,119.4 136.6,119.2 136.8,119.0 137.0,118.9 137.2,118.7 137.4,118.5 137.6,118.3 137.8,118.1 138.0,117.9 138.2,117.7 138.4,117.5 138.6,117.3 138.8,117.1 139.0,116.9 139.2,116.7 139.4,116.4 139.6,116.2 139.8,116.0 139.9,115.7 140.1,115.5 140.3,115.3 140.5,115.0 140.7,114.8 140.9,114.5 141.1,114.3 141.3,114.0 141.5,113.8 141.7,113.5 141.9,113.3 142.1,113.0 142.3,112.7 142.5,112.5 142.7,112.2 142.9,111.9 143.1,111.6 143.3,111.3 143.5,111.0 143.7,110.7 143.9,110.4 144.1,110.1 144.3,109.8 144.5,109.5 144.7,109.2 144.9,108.9 145.1,108.6 145.2,108.3 145.4,108.0 145.6,107.6 145.8,107.3 146.0,107.0 146.2,106.6 146.4,106.3 146.6,106.0 146.8,105.6 147.0,105.3 147.2,104.9 147.4,104.6 147.6,104.2 147.8,103.8 148.0,103.5 148.2,103.1 148.4,102.7 148.6,102.4 148.8,102.0 149.0,101.6 149.2,101.2 149.4,100.8 149.6,100.4 149.8,100.0 150.0,99.6 150.2,99.2 150.4,98.8 150.6,98.4 150.8,98.0 150.9,97.6 151.1,97.2 151.3,96.8 151.5,96.3 151.7,95.9 151.9,95.5 152.1,95.0 152.3,94.6 152.5,94.2 152.7,93.7 152.9,93.3 153.1,92.8 153.3,92.4 153.5,91.9 153.7,91.5 153.9,91.0 154.1,90.5 154.3,90.1 154.5,89.6 154.7,89.1 154.9,88.6 155.1,88.1 155.3,87.7 155.5,87.2 155.7,86.7 155.9,86.2 156.1,85.7 156.2,85.2 156.4,84.7 156.6,84.2 156.8,83.7 157.0,83.1 157.2,82.6 157.4,82.1 157.6,81.6 157.8,81.0 158.0,80.5 158.2,80.0 158.4,79.4 158.6,78.9 158.8,78.3 159.0,77.8 159.2,77.2 159.4,76.7 159.6,76.1 159.8,75.6 160.0,75.0 160.2,74.4 160.4,73.9 160.6,73.3 160.8,72.7 161.0,72.1 161.2,71.6 161.4,71.0 161.6,70.4 161.8,69.8 161.9,69.2 162.1,68.6 162.3,68.0 162.5,67.4 162.7,66.8 162.9,66.1 163.1,65.5 163.3,64.9 163.5,64.3 163.7,63.7 163.9,63.0 164.1,62.4 164.3,61.8 164.5,61.1 164.7,60.5 164.9,59.8 165.1,59.2 165.3,58.5 165.5,57.9 165.7,57.2 165.9,56.5 166.1,55.9 166.3,55.2 166.5,54.5 166.7,53.9 166.9,53.2 167.1,52.5 167.2,51.8 167.4,51.1 167.6,50.4 167.8,49.7 168.0,49.0 168.2,48.3 168.4,47.6 168.6,46.9 168.8,46.2 169.0,45.5 169.2,44.8 169.4,44.1 169.6,43.3 169.8,42.6 170.0,41.9 170.2,41.1 170.4,40.4 170.6,39.7 170.8,38.9 171.0,38.2 171.2,37.4 171.4,36.7 171.6,35.9 171.8,35.1 172.0,34.4 172.2,33.6 172.4,32.8 172.6,32.1 172.8,31.3 172.9,30.5 173.1,29.7\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x² (x≥0)</text><polyline points=\"126.0,124.0 126.4,121.0 126.8,119.7 127.2,118.7 127.6,117.9 128.0,117.2 128.4,116.5 128.8,115.9 129.1,115.4 129.5,114.9 129.9,114.4 130.3,113.9 130.7,113.5 131.1,113.0 131.5,112.6 131.9,112.2 132.3,111.8 132.7,111.5 133.1,111.1 133.5,110.7 133.9,110.4 134.2,110.1 134.6,109.7 135.0,109.4 135.4,109.1 135.8,108.8 136.2,108.5 136.6,108.2 137.0,107.9 137.4,107.6 137.8,107.3 138.2,107.1 138.6,106.8 139.0,106.5 139.4,106.3 139.8,106.0 140.1,105.7 140.5,105.5 140.9,105.2 141.3,105.0 141.7,104.8 142.1,104.5 142.5,104.3 142.9,104.0 143.3,103.8 143.7,103.6 144.1,103.4 144.5,103.1 144.9,102.9 145.2,102.7 145.6,102.5 146.0,102.3 146.4,102.1 146.8,101.8 147.2,101.6 147.6,101.4 148.0,101.2 148.4,101.0 148.8,100.8 149.2,100.6 149.6,100.4 150.0,100.2 150.4,100.0 150.8,99.8 151.1,99.7 151.5,99.5 151.9,99.3 152.3,99.1 152.7,98.9 153.1,98.7 153.5,98.5 153.9,98.4 154.3,98.2 154.7,98.0 155.1,97.8 155.5,97.6 155.9,97.5 156.2,97.3 156.6,97.1 157.0,97.0 157.4,96.8 157.8,96.6 158.2,96.4 158.6,96.3 159.0,96.1 159.4,95.9 159.8,95.8 160.2,95.6 160.6,95.5 161.0,95.3 161.4,95.1 161.8,95.0 162.1,94.8 162.5,94.7 162.9,94.5 163.3,94.3 163.7,94.2 164.1,94.0 164.5,93.9 164.9,93.7 165.3,93.6 165.7,93.4 166.1,93.3 166.5,93.1 166.9,93.0 167.2,92.8 167.6,92.7 168.0,92.5 168.4,92.4 168.8,92.2 169.2,92.1 169.6,91.9 170.0,91.8 170.4,91.7 170.8,91.5 171.2,91.4 171.6,91.2 172.0,91.1 172.4,90.9 172.8,90.8 173.1,90.7 173.5,90.5 173.9,90.4 174.3,90.3 174.7,90.1 175.1,90.0 175.5,89.8 175.9,89.7 176.3,89.6 176.7,89.4 177.1,89.3 177.5,89.2 177.9,89.0 178.2,88.9 178.6,88.8 179.0,88.6 179.4,88.5 179.8,88.4 180.2,88.3 180.6,88.1 181.0,88.0 181.4,87.9 181.8,87.7 182.2,87.6 182.6,87.5 183.0,87.4 183.4,87.2 183.8,87.1 184.1,87.0 184.5,86.9 184.9,86.7 185.3,86.6 185.7,86.5 186.1,86.4 186.5,86.2 186.9,86.1 187.3,86.0 187.7,85.9 188.1,85.7 188.5,85.6 188.9,85.5 189.2,85.4 189.6,85.3 190.0,85.1 190.4,85.0 190.8,84.9 191.2,84.8 191.6,84.7 192.0,84.6 192.4,84.4 192.8,84.3 193.2,84.2 193.6,84.1 194.0,84.0 194.4,83.9 194.8,83.7 195.1,83.6 195.5,83.5 195.9,83.4 196.3,83.3 196.7,83.2 197.1,83.1 197.5,82.9 197.9,82.8 198.3,82.7 198.7,82.6 199.1,82.5 199.5,82.4 199.9,82.3 200.2,82.2 200.6,82.1 201.0,81.9 201.4,81.8 201.8,81.7 202.2,81.6 202.6,81.5 203.0,81.4 203.4,81.3 203.8,81.2 204.2,81.1 204.6,81.0 205.0,80.9 205.4,80.8 205.8,80.6 206.1,80.5 206.5,80.4 206.9,80.3 207.3,80.2 207.7,80.1 208.1,80.0 208.5,79.9 208.9,79.8 209.3,79.7 209.7,79.6 210.1,79.5 210.5,79.4 210.9,79.3 211.2,79.2 211.6,79.1 212.0,79.0 212.4,78.9 212.8,78.8 213.2,78.7 213.6,78.6 214.0,78.5 214.4,78.4 214.8,78.3 215.2,78.2 215.6,78.1 216.0,78.0 216.4,77.8 216.8,77.7 217.1,77.6 217.5,77.5 217.9,77.5 218.3,77.4 218.7,77.3 219.1,77.2 219.5,77.1 219.9,77.0 220.3,76.9\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">√x</text><polyline points=\"126.0,124.0 126.4,123.6 126.8,123.2 127.2,122.8 127.6,122.4 128.0,122.0 128.4,121.6 128.8,121.2 129.1,120.9 129.5,120.5 129.9,120.1 130.3,119.7 130.7,119.3 131.1,118.9 131.5,118.5 131.9,118.1 132.3,117.7 132.7,117.3 133.1,116.9 133.5,116.5 133.9,116.1 134.2,115.8 134.6,115.4 135.0,115.0 135.4,114.6 135.8,114.2 136.2,113.8 136.6,113.4 137.0,113.0 137.4,112.6 137.8,112.2 138.2,111.8 138.6,111.4 139.0,111.0 139.4,110.6 139.8,110.2 140.1,109.9 140.5,109.5 140.9,109.1 141.3,108.7 141.7,108.3 142.1,107.9 142.5,107.5 142.9,107.1 143.3,106.7 143.7,106.3 144.1,105.9 144.5,105.5 144.9,105.1 145.2,104.8 145.6,104.4 146.0,104.0 146.4,103.6 146.8,103.2 147.2,102.8 147.6,102.4 148.0,102.0 148.4,101.6 148.8,101.2 149.2,100.8 149.6,100.4 150.0,100.0 150.4,99.6 150.8,99.2 151.1,98.9 151.5,98.5 151.9,98.1 152.3,97.7 152.7,97.3 153.1,96.9 153.5,96.5 153.9,96.1 154.3,95.7 154.7,95.3 155.1,94.9 155.5,94.5 155.9,94.1 156.2,93.8 156.6,93.4 157.0,93.0 157.4,92.6 157.8,92.2 158.2,91.8 158.6,91.4 159.0,91.0 159.4,90.6 159.8,90.2 160.2,89.8 160.6,89.4 161.0,89.0 161.4,88.6 161.8,88.2 162.1,87.9 162.5,87.5 162.9,87.1 163.3,86.7 163.7,86.3 164.1,85.9 164.5,85.5 164.9,85.1 165.3,84.7 165.7,84.3 166.1,83.9 166.5,83.5 166.9,83.1 167.2,82.8 167.6,82.4 168.0,82.0 168.4,81.6 168.8,81.2 169.2,80.8 169.6,80.4 170.0,80.0 170.4,79.6 170.8,79.2 171.2,78.8 171.6,78.4 172.0,78.0 172.4,77.6 172.8,77.2 173.1,76.9 173.5,76.5 173.9,76.1 174.3,75.7 174.7,75.3 175.1,74.9 175.5,74.5 175.9,74.1 176.3,73.7 176.7,73.3 177.1,72.9 177.5,72.5 177.9,72.1 178.2,71.8 178.6,71.4 179.0,71.0 179.4,70.6 179.8,70.2 180.2,69.8 180.6,69.4 181.0,69.0 181.4,68.6 181.8,68.2 182.2,67.8 182.6,67.4 183.0,67.0 183.4,66.6 183.8,66.2 184.1,65.9 184.5,65.5 184.9,65.1 185.3,64.7 185.7,64.3 186.1,63.9 186.5,63.5 186.9,63.1 187.3,62.7 187.7,62.3 188.1,61.9 188.5,61.5 188.9,61.1 189.2,60.8 189.6,60.4 190.0,60.0 190.4,59.6 190.8,59.2 191.2,58.8 191.6,58.4 192.0,58.0 192.4,57.6 192.8,57.2 193.2,56.8 193.6,56.4 194.0,56.0 194.4,55.6 194.8,55.2 195.1,54.9 195.5,54.5 195.9,54.1 196.3,53.7 196.7,53.3 197.1,52.9 197.5,52.5 197.9,52.1 198.3,51.7 198.7,51.3 199.1,50.9 199.5,50.5 199.9,50.1 200.2,49.8 200.6,49.4 201.0,49.0 201.4,48.6 201.8,48.2 202.2,47.8 202.6,47.4 203.0,47.0 203.4,46.6 203.8,46.2 204.2,45.8 204.6,45.4 205.0,45.0 205.4,44.6 205.8,44.3 206.1,43.9 206.5,43.5 206.9,43.1 207.3,42.7 207.7,42.3 208.1,41.9 208.5,41.5 208.9,41.1 209.3,40.7 209.7,40.3 210.1,39.9 210.5,39.5 210.9,39.1 211.2,38.8 211.6,38.4 212.0,38.0 212.4,37.6 212.8,37.2 213.2,36.8 213.6,36.4 214.0,36.0 214.4,35.6 214.8,35.2 215.2,34.8 215.6,34.4 216.0,34.0 216.4,33.6 216.8,33.2 217.1,32.9 217.5,32.5 217.9,32.1 218.3,31.7 218.7,31.3 219.1,30.9 219.5,30.5 219.9,30.1 220.3,29.7\" class=\"dash\"/><line x1=\"240.0\" y1=\"43.0\" x2=\"255.0\" y2=\"43.0\" class=\"dash\"/><text x=\"261.0\" y=\"47.0\" text-anchor=\"start\">y=x</text><circle cx=\"173.1\" cy=\"29.7\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"220.3\" cy=\"76.9\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Parametric slope zero versus vertical",
   "Vertical tangent of a parabola",
   "math_mc-013",
   "x=t², y=t produces x=y²; both branches touch the vertical line x=0 at the origin.",
   "What happens to dy/dx at t=0?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Vertical tangent at 0</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"71.7\" y1=\"25.0\" x2=\"71.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"71.7\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"190.3\" y1=\"25.0\" x2=\"190.3\" y2=\"124.0\" class=\"gridline\"/><text x=\"190.3\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"249.7\" y1=\"25.0\" x2=\"249.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"249.7\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"99.2\" x2=\"309.0\" y2=\"99.2\" class=\"gridline\"/><text x=\"34.0\" y=\"103.2\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"49.8\" x2=\"309.0\" y2=\"49.8\" class=\"gridline\"/><text x=\"34.0\" y=\"53.8\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">2</text><line x1=\"71.7\" y1=\"25.0\" x2=\"71.7\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"71.7\" y1=\"25.0\" x2=\"71.7\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"71.7,74.5 72.7,71.3 73.6,70.0 74.6,69.0 75.6,68.1 76.6,67.4 77.6,66.7 78.6,66.0 79.6,65.5 80.6,64.9 81.6,64.4 82.5,63.9 83.5,63.4 84.5,63.0 85.5,62.5 86.5,62.1 87.5,61.7 88.5,61.3 89.5,60.9 90.5,60.6 91.4,60.2 92.4,59.9 93.4,59.5 94.4,59.2 95.4,58.8 96.4,58.5 97.4,58.2 98.4,57.9 99.4,57.6 100.3,57.3 101.3,57.0 102.3,56.7 103.3,56.4 104.3,56.1 105.3,55.9 106.3,55.6 107.3,55.3 108.3,55.1 109.2,54.8 110.2,54.5 111.2,54.3 112.2,54.0 113.2,53.8 114.2,53.5 115.2,53.3 116.2,53.1 117.2,52.8 118.1,52.6 119.1,52.4 120.1,52.1 121.1,51.9 122.1,51.7 123.1,51.5 124.1,51.2 125.1,51.0 126.1,50.8 127.0,50.6 128.0,50.4 129.0,50.2 130.0,50.0 131.0,49.8 132.0,49.5 133.0,49.3 134.0,49.1 135.0,48.9 135.9,48.7 136.9,48.5 137.9,48.3 138.9,48.2 139.9,48.0 140.9,47.8 141.9,47.6 142.9,47.4 143.9,47.2 144.8,47.0 145.8,46.8 146.8,46.6 147.8,46.5 148.8,46.3 149.8,46.1 150.8,45.9 151.8,45.7 152.8,45.6 153.7,45.4 154.7,45.2 155.7,45.0 156.7,44.9 157.7,44.7 158.7,44.5 159.7,44.4 160.7,44.2 161.7,44.0 162.6,43.9 163.6,43.7 164.6,43.5 165.6,43.4 166.6,43.2 167.6,43.0 168.6,42.9 169.6,42.7 170.6,42.5 171.5,42.4 172.5,42.2 173.5,42.1 174.5,41.9 175.5,41.8 176.5,41.6 177.5,41.4 178.5,41.3 179.5,41.1 180.4,41.0 181.4,40.8 182.4,40.7 183.4,40.5 184.4,40.4 185.4,40.2 186.4,40.1 187.4,39.9 188.4,39.8 189.3,39.6 190.3,39.5 191.3,39.4 192.3,39.2 193.3,39.1 194.3,38.9 195.3,38.8 196.3,38.6 197.3,38.5 198.2,38.4 199.2,38.2 200.2,38.1 201.2,37.9 202.2,37.8 203.2,37.7 204.2,37.5 205.2,37.4 206.2,37.2 207.1,37.1 208.1,37.0 209.1,36.8 210.1,36.7 211.1,36.6 212.1,36.4 213.1,36.3 214.1,36.2 215.1,36.0 216.0,35.9 217.0,35.8 218.0,35.6 219.0,35.5 220.0,35.4 221.0,35.2 222.0,35.1 223.0,35.0 224.0,34.8 224.9,34.7 225.9,34.6 226.9,34.5 227.9,34.3 228.9,34.2 229.9,34.1 230.9,34.0 231.9,33.8 232.9,33.7 233.8,33.6 234.8,33.5 235.8,33.3 236.8,33.2 237.8,33.1 238.8,33.0 239.8,32.8 240.8,32.7 241.8,32.6 242.7,32.5 243.7,32.4 244.7,32.2 245.7,32.1 246.7,32.0 247.7,31.9 248.7,31.8 249.7,31.6 250.7,31.5 251.6,31.4 252.6,31.3 253.6,31.2 254.6,31.0 255.6,30.9 256.6,30.8 257.6,30.7 258.6,30.6 259.6,30.5 260.5,30.3 261.5,30.2 262.5,30.1 263.5,30.0 264.5,29.9 265.5,29.8 266.5,29.7 267.5,29.5 268.5,29.4 269.4,29.3 270.4,29.2 271.4,29.1 272.4,29.0 273.4,28.9 274.4,28.8 275.4,28.6 276.4,28.5 277.4,28.4 278.3,28.3 279.3,28.2 280.3,28.1 281.3,28.0 282.3,27.9 283.3,27.8 284.3,27.6 285.3,27.5 286.3,27.4 287.2,27.3 288.2,27.2 289.2,27.1 290.2,27.0 291.2,26.9 292.2,26.8 293.2,26.7 294.2,26.6 295.2,26.5 296.1,26.4 297.1,26.3 298.1,26.1 299.1,26.0 300.1,25.9 301.1,25.8 302.1,25.7 303.1,25.6 304.1,25.5 305.0,25.4 306.0,25.3 307.0,25.2 308.0,25.1 309.0,25.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">upper</text><polyline points=\"71.7,74.5 72.7,77.7 73.6,79.0 74.6,80.0 75.6,80.9 76.6,81.6 77.6,82.3 78.6,83.0 79.6,83.5 80.6,84.1 81.6,84.6 82.5,85.1 83.5,85.6 84.5,86.0 85.5,86.5 86.5,86.9 87.5,87.3 88.5,87.7 89.5,88.1 90.5,88.4 91.4,88.8 92.4,89.1 93.4,89.5 94.4,89.8 95.4,90.2 96.4,90.5 97.4,90.8 98.4,91.1 99.4,91.4 100.3,91.7 101.3,92.0 102.3,92.3 103.3,92.6 104.3,92.9 105.3,93.1 106.3,93.4 107.3,93.7 108.3,93.9 109.2,94.2 110.2,94.5 111.2,94.7 112.2,95.0 113.2,95.2 114.2,95.5 115.2,95.7 116.2,95.9 117.2,96.2 118.1,96.4 119.1,96.6 120.1,96.9 121.1,97.1 122.1,97.3 123.1,97.5 124.1,97.8 125.1,98.0 126.1,98.2 127.0,98.4 128.0,98.6 129.0,98.8 130.0,99.0 131.0,99.2 132.0,99.5 133.0,99.7 134.0,99.9 135.0,100.1 135.9,100.3 136.9,100.5 137.9,100.7 138.9,100.8 139.9,101.0 140.9,101.2 141.9,101.4 142.9,101.6 143.9,101.8 144.8,102.0 145.8,102.2 146.8,102.4 147.8,102.5 148.8,102.7 149.8,102.9 150.8,103.1 151.8,103.3 152.8,103.4 153.7,103.6 154.7,103.8 155.7,104.0 156.7,104.1 157.7,104.3 158.7,104.5 159.7,104.6 160.7,104.8 161.7,105.0 162.6,105.1 163.6,105.3 164.6,105.5 165.6,105.6 166.6,105.8 167.6,106.0 168.6,106.1 169.6,106.3 170.6,106.5 171.5,106.6 172.5,106.8 173.5,106.9 174.5,107.1 175.5,107.2 176.5,107.4 177.5,107.6 178.5,107.7 179.5,107.9 180.4,108.0 181.4,108.2 182.4,108.3 183.4,108.5 184.4,108.6 185.4,108.8 186.4,108.9 187.4,109.1 188.4,109.2 189.3,109.4 190.3,109.5 191.3,109.6 192.3,109.8 193.3,109.9 194.3,110.1 195.3,110.2 196.3,110.4 197.3,110.5 198.2,110.6 199.2,110.8 200.2,110.9 201.2,111.1 202.2,111.2 203.2,111.3 204.2,111.5 205.2,111.6 206.2,111.8 207.1,111.9 208.1,112.0 209.1,112.2 210.1,112.3 211.1,112.4 212.1,112.6 213.1,112.7 214.1,112.8 215.1,113.0 216.0,113.1 217.0,113.2 218.0,113.4 219.0,113.5 220.0,113.6 221.0,113.8 222.0,113.9 223.0,114.0 224.0,114.2 224.9,114.3 225.9,114.4 226.9,114.5 227.9,114.7 228.9,114.8 229.9,114.9 230.9,115.0 231.9,115.2 232.9,115.3 233.8,115.4 234.8,115.5 235.8,115.7 236.8,115.8 237.8,115.9 238.8,116.0 239.8,116.2 240.8,116.3 241.8,116.4 242.7,116.5 243.7,116.6 244.7,116.8 245.7,116.9 246.7,117.0 247.7,117.1 248.7,117.2 249.7,117.4 250.7,117.5 251.6,117.6 252.6,117.7 253.6,117.8 254.6,118.0 255.6,118.1 256.6,118.2 257.6,118.3 258.6,118.4 259.6,118.5 260.5,118.7 261.5,118.8 262.5,118.9 263.5,119.0 264.5,119.1 265.5,119.2 266.5,119.3 267.5,119.5 268.5,119.6 269.4,119.7 270.4,119.8 271.4,119.9 272.4,120.0 273.4,120.1 274.4,120.2 275.4,120.4 276.4,120.5 277.4,120.6 278.3,120.7 279.3,120.8 280.3,120.9 281.3,121.0 282.3,121.1 283.3,121.2 284.3,121.4 285.3,121.5 286.3,121.6 287.2,121.7 288.2,121.8 289.2,121.9 290.2,122.0 291.2,122.1 292.2,122.2 293.2,122.3 294.2,122.4 295.2,122.5 296.1,122.6 297.1,122.7 298.1,122.9 299.1,123.0 300.1,123.1 301.1,123.2 302.1,123.3 303.1,123.4 304.1,123.5 305.0,123.6 306.0,123.7 307.0,123.8 308.0,123.9 309.0,124.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">lower</text><circle cx=\"71.7\" cy=\"74.5\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Implicit second derivative",
   "Circle slope from implicit differentiation",
   "math_mc-014",
   "At (3,4), the upper semicircle x²+y²=25 has tangent slope −3/4. The positive-y branch bends downward.",
   "What sign does y″ have along the upper branch?",
   "<text x=\"74.2\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Slope −3/4</text><text x=\"269.8\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"98.15625\" y=\"25\" width=\"154.6875\" height=\"99\" class=\"muted-fill\"/><line x1=\"98.2\" y1=\"25.0\" x2=\"98.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"98.2\" y=\"141.0\" text-anchor=\"middle\">−5</text><line x1=\"129.1\" y1=\"25.0\" x2=\"129.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"129.1\" y=\"141.0\" text-anchor=\"middle\">−3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"221.9\" y1=\"25.0\" x2=\"221.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"221.9\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"252.8\" y1=\"25.0\" x2=\"252.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"252.8\" y=\"141.0\" text-anchor=\"middle\">5</text><line x1=\"98.2\" y1=\"117.8\" x2=\"252.8\" y2=\"117.8\" class=\"gridline\"/><text x=\"90.2\" y=\"121.8\" text-anchor=\"end\">0</text><line x1=\"98.2\" y1=\"86.9\" x2=\"252.8\" y2=\"86.9\" class=\"gridline\"/><text x=\"90.2\" y=\"90.9\" text-anchor=\"end\">2</text><line x1=\"98.2\" y1=\"55.9\" x2=\"252.8\" y2=\"55.9\" class=\"gridline\"/><text x=\"90.2\" y=\"59.9\" text-anchor=\"end\">4</text><line x1=\"98.2\" y1=\"25.0\" x2=\"252.8\" y2=\"25.0\" class=\"gridline\"/><text x=\"90.2\" y=\"29.0\" text-anchor=\"end\">6</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"98.2\" y1=\"117.8\" x2=\"252.8\" y2=\"117.8\"/><polyline points=\"98.2,117.8 98.8,107.8 99.4,103.8 100.1,100.6 100.7,98.0 101.4,95.7 102.0,93.7 102.7,91.8 103.3,90.0 104.0,88.4 104.6,86.9 105.2,85.5 105.9,84.1 106.5,82.8 107.2,81.6 107.8,80.4 108.5,79.2 109.1,78.1 109.8,77.1 110.4,76.0 111.0,75.1 111.7,74.1 112.3,73.2 113.0,72.3 113.6,71.4 114.3,70.6 114.9,69.7 115.6,68.9 116.2,68.2 116.8,67.4 117.5,66.7 118.1,65.9 118.8,65.2 119.4,64.5 120.1,63.9 120.7,63.2 121.4,62.6 122.0,62.0 122.6,61.3 123.3,60.7 123.9,60.2 124.6,59.6 125.2,59.0 125.9,58.5 126.5,58.0 127.2,57.4 127.8,56.9 128.4,56.4 129.1,55.9 129.7,55.5 130.4,55.0 131.0,54.5 131.7,54.1 132.3,53.6 133.0,53.2 133.6,52.8 134.2,52.4 134.9,52.0 135.5,51.6 136.2,51.2 136.8,50.8 137.5,50.5 138.1,50.1 138.8,49.8 139.4,49.4 140.1,49.1 140.7,48.7 141.3,48.4 142.0,48.1 142.6,47.8 143.3,47.5 143.9,47.2 144.6,46.9 145.2,46.6 145.9,46.4 146.5,46.1 147.1,45.9 147.8,45.6 148.4,45.4 149.1,45.1 149.7,44.9 150.4,44.7 151.0,44.4 151.7,44.2 152.3,44.0 152.9,43.8 153.6,43.6 154.2,43.5 154.9,43.3 155.5,43.1 156.2,42.9 156.8,42.8 157.5,42.6 158.1,42.5 158.7,42.3 159.4,42.2 160.0,42.0 160.7,41.9 161.3,41.8 162.0,41.7 162.6,41.6 163.3,41.4 163.9,41.3 164.5,41.2 165.2,41.2 165.8,41.1 166.5,41.0 167.1,40.9 167.8,40.9 168.4,40.8 169.1,40.7 169.7,40.7 170.3,40.6 171.0,40.6 171.6,40.6 172.3,40.5 172.9,40.5 173.6,40.5 174.2,40.5 174.9,40.5 175.5,40.5 176.1,40.5 176.8,40.5 177.4,40.5 178.1,40.5 178.7,40.5 179.4,40.6 180.0,40.6 180.7,40.6 181.3,40.7 181.9,40.7 182.6,40.8 183.2,40.9 183.9,40.9 184.5,41.0 185.2,41.1 185.8,41.2 186.5,41.2 187.1,41.3 187.7,41.4 188.4,41.6 189.0,41.7 189.7,41.8 190.3,41.9 191.0,42.0 191.6,42.2 192.3,42.3 192.9,42.5 193.5,42.6 194.2,42.8 194.8,42.9 195.5,43.1 196.1,43.3 196.8,43.5 197.4,43.6 198.1,43.8 198.7,44.0 199.3,44.2 200.0,44.4 200.6,44.7 201.3,44.9 201.9,45.1 202.6,45.4 203.2,45.6 203.9,45.9 204.5,46.1 205.1,46.4 205.8,46.6 206.4,46.9 207.1,47.2 207.7,47.5 208.4,47.8 209.0,48.1 209.7,48.4 210.3,48.7 210.9,49.1 211.6,49.4 212.2,49.8 212.9,50.1 213.5,50.5 214.2,50.8 214.8,51.2 215.5,51.6 216.1,52.0 216.8,52.4 217.4,52.8 218.0,53.2 218.7,53.6 219.3,54.1 220.0,54.5 220.6,55.0 221.3,55.5 221.9,55.9 222.6,56.4 223.2,56.9 223.8,57.4 224.5,58.0 225.1,58.5 225.8,59.0 226.4,59.6 227.1,60.2 227.7,60.7 228.4,61.3 229.0,62.0 229.6,62.6 230.3,63.2 230.9,63.9 231.6,64.5 232.2,65.2 232.9,65.9 233.5,66.7 234.2,67.4 234.8,68.2 235.4,68.9 236.1,69.7 236.7,70.6 237.4,71.4 238.0,72.3 238.7,73.2 239.3,74.1 240.0,75.1 240.6,76.0 241.2,77.1 241.9,78.1 242.5,79.2 243.2,80.4 243.8,81.6 244.5,82.8 245.1,84.1 245.8,85.5 246.4,86.9 247.0,88.4 247.7,90.0 248.3,91.8 249.0,93.7 249.6,95.7 250.3,98.0 250.9,100.6 251.6,103.8 252.2,107.8 252.8,117.8\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">circle upper</text><polyline points=\"181.7,25.8 182.0,26.0 182.3,26.2 182.6,26.4 182.9,26.7 183.2,26.9 183.5,27.1 183.8,27.3 184.1,27.6 184.4,27.8 184.7,28.0 184.9,28.2 185.2,28.4 185.5,28.7 185.8,28.9 186.1,29.1 186.4,29.3 186.7,29.6 187.0,29.8 187.3,30.0 187.6,30.2 187.9,30.4 188.2,30.7 188.5,30.9 188.8,31.1 189.1,31.3 189.4,31.6 189.7,31.8 190.0,32.0 190.3,32.2 190.6,32.4 190.9,32.7 191.2,32.9 191.5,33.1 191.8,33.3 192.1,33.6 192.4,33.8 192.7,34.0 193.0,34.2 193.3,34.4 193.5,34.7 193.8,34.9 194.1,35.1 194.4,35.3 194.7,35.6 195.0,35.8 195.3,36.0 195.6,36.2 195.9,36.4 196.2,36.7 196.5,36.9 196.8,37.1 197.1,37.3 197.4,37.6 197.7,37.8 198.0,38.0 198.3,38.2 198.6,38.4 198.9,38.7 199.2,38.9 199.5,39.1 199.8,39.3 200.1,39.6 200.4,39.8 200.7,40.0 201.0,40.2 201.3,40.4 201.6,40.7 201.8,40.9 202.1,41.1 202.4,41.3 202.7,41.6 203.0,41.8 203.3,42.0 203.6,42.2 203.9,42.5 204.2,42.7 204.5,42.9 204.8,43.1 205.1,43.3 205.4,43.6 205.7,43.8 206.0,44.0 206.3,44.2 206.6,44.5 206.9,44.7 207.2,44.9 207.5,45.1 207.8,45.3 208.1,45.6 208.4,45.8 208.7,46.0 209.0,46.2 209.3,46.5 209.6,46.7 209.9,46.9 210.1,47.1 210.4,47.3 210.7,47.6 211.0,47.8 211.3,48.0 211.6,48.2 211.9,48.5 212.2,48.7 212.5,48.9 212.8,49.1 213.1,49.3 213.4,49.6 213.7,49.8 214.0,50.0 214.3,50.2 214.6,50.5 214.9,50.7 215.2,50.9 215.5,51.1 215.8,51.3 216.1,51.6 216.4,51.8 216.7,52.0 217.0,52.2 217.3,52.5 217.6,52.7 217.9,52.9 218.2,53.1 218.5,53.3 218.7,53.6 219.0,53.8 219.3,54.0 219.6,54.2 219.9,54.5 220.2,54.7 220.5,54.9 220.8,55.1 221.1,55.3 221.4,55.6 221.7,55.8 222.0,56.0 222.3,56.2 222.6,56.5 222.9,56.7 223.2,56.9 223.5,57.1 223.8,57.3 224.1,57.6 224.4,57.8 224.7,58.0 225.0,58.2 225.3,58.5 225.6,58.7 225.9,58.9 226.2,59.1 226.5,59.4 226.8,59.6 227.0,59.8 227.3,60.0 227.6,60.2 227.9,60.5 228.2,60.7 228.5,60.9 228.8,61.1 229.1,61.4 229.4,61.6 229.7,61.8 230.0,62.0 230.3,62.2 230.6,62.5 230.9,62.7 231.2,62.9 231.5,63.1 231.8,63.4 232.1,63.6 232.4,63.8 232.7,64.0 233.0,64.2 233.3,64.5 233.6,64.7 233.9,64.9 234.2,65.1 234.5,65.4 234.8,65.6 235.1,65.8 235.4,66.0 235.6,66.2 235.9,66.5 236.2,66.7 236.5,66.9 236.8,67.1 237.1,67.4 237.4,67.6 237.7,67.8 238.0,68.0 238.3,68.2 238.6,68.5 238.9,68.7 239.2,68.9 239.5,69.1 239.8,69.4 240.1,69.6 240.4,69.8 240.7,70.0 241.0,70.2 241.3,70.5 241.6,70.7 241.9,70.9 242.2,71.1 242.5,71.4 242.8,71.6 243.1,71.8 243.4,72.0 243.7,72.2 243.9,72.5 244.2,72.7 244.5,72.9 244.8,73.1 245.1,73.4 245.4,73.6 245.7,73.8 246.0,74.0 246.3,74.2 246.6,74.5 246.9,74.7 247.2,74.9 247.5,75.1 247.8,75.4 248.1,75.6 248.4,75.8 248.7,76.0 249.0,76.2 249.3,76.5 249.6,76.7 249.9,76.9 250.2,77.1 250.5,77.4 250.8,77.6 251.1,77.8 251.4,78.0 251.7,78.3 252.0,78.5 252.3,78.7 252.5,78.9 252.8,79.1\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">tangent</text><circle cx=\"221.9\" cy=\"55.9\" r=\"3.6\" fill=\"currentColor\"/>"
  ]
 ],
 "Applications of derivatives": [
  [
   "Stationary point need not be turning point",
   "A flat point on an increasing curve",
   "math_mc-015",
   "x³ increases through the origin although its tangent there is horizontal.",
   "Is x=0 a maximum, minimum or neither?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Stationary but rising</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"86.5\" y1=\"25.0\" x2=\"86.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"86.5\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"264.5\" y1=\"25.0\" x2=\"264.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"264.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"116.9\" x2=\"309.0\" y2=\"116.9\" class=\"gridline\"/><text x=\"34.0\" y=\"120.9\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"32.1\" x2=\"309.0\" y2=\"32.1\" class=\"gridline\"/><text x=\"34.0\" y=\"36.1\" text-anchor=\"end\">3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,122.2 43.1,121.0 44.2,119.9 45.3,118.7 46.5,117.6 47.6,116.5 48.7,115.4 49.8,114.4 50.9,113.3 52.0,112.3 53.1,111.3 54.2,110.3 55.3,109.3 56.5,108.3 57.6,107.4 58.7,106.5 59.8,105.6 60.9,104.7 62.0,103.8 63.1,103.0 64.2,102.1 65.4,101.3 66.5,100.5 67.6,99.7 68.7,98.9 69.8,98.2 70.9,97.4 72.0,96.7 73.2,96.0 74.3,95.3 75.4,94.6 76.5,94.0 77.6,93.3 78.7,92.7 79.8,92.1 80.9,91.5 82.0,90.9 83.2,90.3 84.3,89.7 85.4,89.2 86.5,88.6 87.6,88.1 88.7,87.6 89.8,87.1 91.0,86.6 92.1,86.2 93.2,85.7 94.3,85.2 95.4,84.8 96.5,84.4 97.6,84.0 98.7,83.6 99.8,83.2 101.0,82.8 102.1,82.4 103.2,82.1 104.3,81.7 105.4,81.4 106.5,81.1 107.6,80.8 108.8,80.5 109.9,80.2 111.0,79.9 112.1,79.6 113.2,79.4 114.3,79.1 115.4,78.8 116.5,78.6 117.6,78.4 118.8,78.2 119.9,78.0 121.0,77.7 122.1,77.6 123.2,77.4 124.3,77.2 125.4,77.0 126.5,76.9 127.7,76.7 128.8,76.5 129.9,76.4 131.0,76.3 132.1,76.1 133.2,76.0 134.3,75.9 135.4,75.8 136.6,75.7 137.7,75.6 138.8,75.5 139.9,75.4 141.0,75.3 142.1,75.2 143.2,75.2 144.3,75.1 145.5,75.0 146.6,75.0 147.7,74.9 148.8,74.9 149.9,74.8 151.0,74.8 152.1,74.8 153.2,74.7 154.4,74.7 155.5,74.7 156.6,74.6 157.7,74.6 158.8,74.6 159.9,74.6 161.0,74.6 162.2,74.5 163.3,74.5 164.4,74.5 165.5,74.5 166.6,74.5 167.7,74.5 168.8,74.5 169.9,74.5 171.1,74.5 172.2,74.5 173.3,74.5 174.4,74.5 175.5,74.5 176.6,74.5 177.7,74.5 178.8,74.5 180.0,74.5 181.1,74.5 182.2,74.5 183.3,74.5 184.4,74.5 185.5,74.5 186.6,74.5 187.7,74.5 188.8,74.5 190.0,74.4 191.1,74.4 192.2,74.4 193.3,74.4 194.4,74.4 195.5,74.3 196.6,74.3 197.8,74.3 198.9,74.2 200.0,74.2 201.1,74.2 202.2,74.1 203.3,74.1 204.4,74.0 205.5,74.0 206.7,73.9 207.8,73.8 208.9,73.8 210.0,73.7 211.1,73.6 212.2,73.5 213.3,73.4 214.4,73.3 215.6,73.2 216.7,73.1 217.8,73.0 218.9,72.9 220.0,72.7 221.1,72.6 222.2,72.5 223.3,72.3 224.4,72.1 225.6,72.0 226.7,71.8 227.8,71.6 228.9,71.4 230.0,71.3 231.1,71.0 232.2,70.8 233.3,70.6 234.5,70.4 235.6,70.2 236.7,69.9 237.8,69.6 238.9,69.4 240.0,69.1 241.1,68.8 242.2,68.5 243.4,68.2 244.5,67.9 245.6,67.6 246.7,67.3 247.8,66.9 248.9,66.6 250.0,66.2 251.2,65.8 252.3,65.4 253.4,65.0 254.5,64.6 255.6,64.2 256.7,63.8 257.8,63.3 258.9,62.8 260.1,62.4 261.2,61.9 262.3,61.4 263.4,60.9 264.5,60.4 265.6,59.8 266.7,59.3 267.8,58.7 268.9,58.1 270.1,57.5 271.2,56.9 272.3,56.3 273.4,55.7 274.5,55.0 275.6,54.4 276.7,53.7 277.9,53.0 279.0,52.3 280.1,51.6 281.2,50.8 282.3,50.1 283.4,49.3 284.5,48.5 285.6,47.7 286.8,46.9 287.9,46.0 289.0,45.2 290.1,44.3 291.2,43.4 292.3,42.5 293.4,41.6 294.5,40.7 295.6,39.7 296.8,38.7 297.9,37.7 299.0,36.7 300.1,35.7 301.2,34.6 302.3,33.6 303.4,32.5 304.6,31.4 305.7,30.3 306.8,29.1 307.9,28.0 309.0,26.8\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x³</text><polyline points=\"42.0,74.5 43.1,74.5 44.2,74.5 45.3,74.5 46.5,74.5 47.6,74.5 48.7,74.5 49.8,74.5 50.9,74.5 52.0,74.5 53.1,74.5 54.2,74.5 55.3,74.5 56.5,74.5 57.6,74.5 58.7,74.5 59.8,74.5 60.9,74.5 62.0,74.5 63.1,74.5 64.2,74.5 65.4,74.5 66.5,74.5 67.6,74.5 68.7,74.5 69.8,74.5 70.9,74.5 72.0,74.5 73.2,74.5 74.3,74.5 75.4,74.5 76.5,74.5 77.6,74.5 78.7,74.5 79.8,74.5 80.9,74.5 82.0,74.5 83.2,74.5 84.3,74.5 85.4,74.5 86.5,74.5 87.6,74.5 88.7,74.5 89.8,74.5 91.0,74.5 92.1,74.5 93.2,74.5 94.3,74.5 95.4,74.5 96.5,74.5 97.6,74.5 98.7,74.5 99.8,74.5 101.0,74.5 102.1,74.5 103.2,74.5 104.3,74.5 105.4,74.5 106.5,74.5 107.6,74.5 108.8,74.5 109.9,74.5 111.0,74.5 112.1,74.5 113.2,74.5 114.3,74.5 115.4,74.5 116.5,74.5 117.6,74.5 118.8,74.5 119.9,74.5 121.0,74.5 122.1,74.5 123.2,74.5 124.3,74.5 125.4,74.5 126.5,74.5 127.7,74.5 128.8,74.5 129.9,74.5 131.0,74.5 132.1,74.5 133.2,74.5 134.3,74.5 135.4,74.5 136.6,74.5 137.7,74.5 138.8,74.5 139.9,74.5 141.0,74.5 142.1,74.5 143.2,74.5 144.3,74.5 145.5,74.5 146.6,74.5 147.7,74.5 148.8,74.5 149.9,74.5 151.0,74.5 152.1,74.5 153.2,74.5 154.4,74.5 155.5,74.5 156.6,74.5 157.7,74.5 158.8,74.5 159.9,74.5 161.0,74.5 162.2,74.5 163.3,74.5 164.4,74.5 165.5,74.5 166.6,74.5 167.7,74.5 168.8,74.5 169.9,74.5 171.1,74.5 172.2,74.5 173.3,74.5 174.4,74.5 175.5,74.5 176.6,74.5 177.7,74.5 178.8,74.5 180.0,74.5 181.1,74.5 182.2,74.5 183.3,74.5 184.4,74.5 185.5,74.5 186.6,74.5 187.7,74.5 188.8,74.5 190.0,74.5 191.1,74.5 192.2,74.5 193.3,74.5 194.4,74.5 195.5,74.5 196.6,74.5 197.8,74.5 198.9,74.5 200.0,74.5 201.1,74.5 202.2,74.5 203.3,74.5 204.4,74.5 205.5,74.5 206.7,74.5 207.8,74.5 208.9,74.5 210.0,74.5 211.1,74.5 212.2,74.5 213.3,74.5 214.4,74.5 215.6,74.5 216.7,74.5 217.8,74.5 218.9,74.5 220.0,74.5 221.1,74.5 222.2,74.5 223.3,74.5 224.4,74.5 225.6,74.5 226.7,74.5 227.8,74.5 228.9,74.5 230.0,74.5 231.1,74.5 232.2,74.5 233.3,74.5 234.5,74.5 235.6,74.5 236.7,74.5 237.8,74.5 238.9,74.5 240.0,74.5 241.1,74.5 242.2,74.5 243.4,74.5 244.5,74.5 245.6,74.5 246.7,74.5 247.8,74.5 248.9,74.5 250.0,74.5 251.2,74.5 252.3,74.5 253.4,74.5 254.5,74.5 255.6,74.5 256.7,74.5 257.8,74.5 258.9,74.5 260.1,74.5 261.2,74.5 262.3,74.5 263.4,74.5 264.5,74.5 265.6,74.5 266.7,74.5 267.8,74.5 268.9,74.5 270.1,74.5 271.2,74.5 272.3,74.5 273.4,74.5 274.5,74.5 275.6,74.5 276.7,74.5 277.9,74.5 279.0,74.5 280.1,74.5 281.2,74.5 282.3,74.5 283.4,74.5 284.5,74.5 285.6,74.5 286.8,74.5 287.9,74.5 289.0,74.5 290.1,74.5 291.2,74.5 292.3,74.5 293.4,74.5 294.5,74.5 295.6,74.5 296.8,74.5 297.9,74.5 299.0,74.5 300.1,74.5 301.2,74.5 302.3,74.5 303.4,74.5 304.6,74.5 305.7,74.5 306.8,74.5 307.9,74.5 309.0,74.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">tangent</text><circle cx=\"175.5\" cy=\"74.5\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Non-differentiable extremum",
   "A cusp can be a minimum",
   "math_mc-016",
   "|x−1| has a global minimum at x=1 without an ordinary derivative there.",
   "Which necessary condition fails if differentiability was assumed?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Corner minimum</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"115.8\" x2=\"309.0\" y2=\"115.8\" class=\"gridline\"/><text x=\"34.0\" y=\"119.8\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"33.2\" x2=\"309.0\" y2=\"33.2\" class=\"gridline\"/><text x=\"34.0\" y=\"37.2\" text-anchor=\"end\">2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"115.8\" x2=\"309.0\" y2=\"115.8\"/><polyline points=\"42.0,33.2 43.1,33.9 44.2,34.6 45.3,35.3 46.5,36.0 47.6,36.7 48.7,37.4 49.8,38.1 50.9,38.8 52.0,39.4 53.1,40.1 54.2,40.8 55.3,41.5 56.5,42.2 57.6,42.9 58.7,43.6 59.8,44.3 60.9,44.9 62.0,45.6 63.1,46.3 64.2,47.0 65.4,47.7 66.5,48.4 67.6,49.1 68.7,49.8 69.8,50.4 70.9,51.1 72.0,51.8 73.2,52.5 74.3,53.2 75.4,53.9 76.5,54.6 77.6,55.2 78.7,55.9 79.8,56.6 80.9,57.3 82.0,58.0 83.2,58.7 84.3,59.4 85.4,60.1 86.5,60.8 87.6,61.4 88.7,62.1 89.8,62.8 90.9,63.5 92.1,64.2 93.2,64.9 94.3,65.6 95.4,66.2 96.5,66.9 97.6,67.6 98.7,68.3 99.8,69.0 101.0,69.7 102.1,70.4 103.2,71.1 104.3,71.8 105.4,72.4 106.5,73.1 107.6,73.8 108.8,74.5 109.9,75.2 111.0,75.9 112.1,76.6 113.2,77.2 114.3,77.9 115.4,78.6 116.5,79.3 117.6,80.0 118.8,80.7 119.9,81.4 121.0,82.1 122.1,82.8 123.2,83.4 124.3,84.1 125.4,84.8 126.5,85.5 127.7,86.2 128.8,86.9 129.9,87.6 131.0,88.2 132.1,88.9 133.2,89.6 134.3,90.3 135.4,91.0 136.6,91.7 137.7,92.4 138.8,93.1 139.9,93.8 141.0,94.4 142.1,95.1 143.2,95.8 144.4,96.5 145.5,97.2 146.6,97.9 147.7,98.6 148.8,99.2 149.9,99.9 151.0,100.6 152.1,101.3 153.2,102.0 154.4,102.7 155.5,103.4 156.6,104.1 157.7,104.8 158.8,105.4 159.9,106.1 161.0,106.8 162.2,107.5 163.3,108.2 164.4,108.9 165.5,109.6 166.6,110.2 167.7,110.9 168.8,111.6 169.9,112.3 171.1,113.0 172.2,113.7 173.3,114.4 174.4,115.1 175.5,115.8 176.6,115.1 177.7,114.4 178.8,113.7 180.0,113.0 181.1,112.3 182.2,111.6 183.3,110.9 184.4,110.2 185.5,109.6 186.6,108.9 187.7,108.2 188.9,107.5 190.0,106.8 191.1,106.1 192.2,105.4 193.3,104.8 194.4,104.1 195.5,103.4 196.6,102.7 197.8,102.0 198.9,101.3 200.0,100.6 201.1,99.9 202.2,99.2 203.3,98.6 204.4,97.9 205.5,97.2 206.7,96.5 207.8,95.8 208.9,95.1 210.0,94.4 211.1,93.8 212.2,93.1 213.3,92.4 214.4,91.7 215.6,91.0 216.7,90.3 217.8,89.6 218.9,88.9 220.0,88.3 221.1,87.6 222.2,86.9 223.3,86.2 224.5,85.5 225.6,84.8 226.7,84.1 227.8,83.4 228.9,82.8 230.0,82.1 231.1,81.4 232.2,80.7 233.3,80.0 234.5,79.3 235.6,78.6 236.7,77.9 237.8,77.3 238.9,76.6 240.0,75.9 241.1,75.2 242.2,74.5 243.4,73.8 244.5,73.1 245.6,72.4 246.7,71.8 247.8,71.1 248.9,70.4 250.0,69.7 251.2,69.0 252.3,68.3 253.4,67.6 254.5,66.9 255.6,66.2 256.7,65.6 257.8,64.9 258.9,64.2 260.0,63.5 261.2,62.8 262.3,62.1 263.4,61.4 264.5,60.8 265.6,60.1 266.7,59.4 267.8,58.7 268.9,58.0 270.1,57.3 271.2,56.6 272.3,55.9 273.4,55.2 274.5,54.6 275.6,53.9 276.7,53.2 277.9,52.5 279.0,51.8 280.1,51.1 281.2,50.4 282.3,49.8 283.4,49.1 284.5,48.4 285.6,47.7 286.8,47.0 287.9,46.3 289.0,45.6 290.1,44.9 291.2,44.3 292.3,43.6 293.4,42.9 294.5,42.2 295.6,41.5 296.8,40.8 297.9,40.1 299.0,39.4 300.1,38.8 301.2,38.1 302.3,37.4 303.4,36.7 304.6,36.0 305.7,35.3 306.8,34.6 307.9,33.9 309.0,33.2\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">|x−1|</text><circle cx=\"175.5\" cy=\"115.8\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Endpoint and open-interval extrema",
   "Approach without attainment",
   "math_mc-017",
   "For f(x)=x, 0<x<1, open endpoint circles show the unattained infimum and supremum.",
   "Does this function have a maximum?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Open endpoints</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"80.1\" y1=\"25.0\" x2=\"80.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"80.1\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"270.9\" y1=\"25.0\" x2=\"270.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"270.9\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"109.9\" x2=\"309.0\" y2=\"109.9\" class=\"gridline\"/><text x=\"34.0\" y=\"113.9\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0.5</text><line x1=\"42.0\" y1=\"39.1\" x2=\"309.0\" y2=\"39.1\" class=\"gridline\"/><text x=\"34.0\" y=\"43.1\" text-anchor=\"end\">1</text><line x1=\"80.1\" y1=\"25.0\" x2=\"80.1\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"109.9\" x2=\"309.0\" y2=\"109.9\"/><polyline points=\"81.5,109.4 82.3,109.1 83.0,108.8 83.8,108.5 84.6,108.2 85.4,107.9 86.2,107.6 87.0,107.3 87.7,107.0 88.5,106.7 89.3,106.5 90.1,106.2 90.9,105.9 91.7,105.6 92.4,105.3 93.2,105.0 94.0,104.7 94.8,104.4 95.6,104.1 96.4,103.8 97.1,103.6 97.9,103.3 98.7,103.0 99.5,102.7 100.3,102.4 101.1,102.1 101.8,101.8 102.6,101.5 103.4,101.2 104.2,100.9 105.0,100.6 105.8,100.4 106.6,100.1 107.3,99.8 108.1,99.5 108.9,99.2 109.7,98.9 110.5,98.6 111.3,98.3 112.0,98.0 112.8,97.7 113.6,97.5 114.4,97.2 115.2,96.9 116.0,96.6 116.7,96.3 117.5,96.0 118.3,95.7 119.1,95.4 119.9,95.1 120.7,94.8 121.4,94.5 122.2,94.3 123.0,94.0 123.8,93.7 124.6,93.4 125.4,93.1 126.1,92.8 126.9,92.5 127.7,92.2 128.5,91.9 129.3,91.6 130.1,91.4 130.8,91.1 131.6,90.8 132.4,90.5 133.2,90.2 134.0,89.9 134.8,89.6 135.5,89.3 136.3,89.0 137.1,88.7 137.9,88.4 138.7,88.2 139.5,87.9 140.2,87.6 141.0,87.3 141.8,87.0 142.6,86.7 143.4,86.4 144.2,86.1 144.9,85.8 145.7,85.5 146.5,85.2 147.3,85.0 148.1,84.7 148.9,84.4 149.6,84.1 150.4,83.8 151.2,83.5 152.0,83.2 152.8,82.9 153.6,82.6 154.3,82.3 155.1,82.1 155.9,81.8 156.7,81.5 157.5,81.2 158.3,80.9 159.0,80.6 159.8,80.3 160.6,80.0 161.4,79.7 162.2,79.4 163.0,79.1 163.7,78.9 164.5,78.6 165.3,78.3 166.1,78.0 166.9,77.7 167.7,77.4 168.4,77.1 169.2,76.8 170.0,76.5 170.8,76.2 171.6,76.0 172.4,75.7 173.1,75.4 173.9,75.1 174.7,74.8 175.5,74.5 176.3,74.2 177.1,73.9 177.9,73.6 178.6,73.3 179.4,73.0 180.2,72.8 181.0,72.5 181.8,72.2 182.6,71.9 183.3,71.6 184.1,71.3 184.9,71.0 185.7,70.7 186.5,70.4 187.3,70.1 188.0,69.9 188.8,69.6 189.6,69.3 190.4,69.0 191.2,68.7 192.0,68.4 192.7,68.1 193.5,67.8 194.3,67.5 195.1,67.2 195.9,66.9 196.7,66.7 197.4,66.4 198.2,66.1 199.0,65.8 199.8,65.5 200.6,65.2 201.4,64.9 202.1,64.6 202.9,64.3 203.7,64.0 204.5,63.8 205.3,63.5 206.1,63.2 206.8,62.9 207.6,62.6 208.4,62.3 209.2,62.0 210.0,61.7 210.8,61.4 211.5,61.1 212.3,60.8 213.1,60.6 213.9,60.3 214.7,60.0 215.5,59.7 216.2,59.4 217.0,59.1 217.8,58.8 218.6,58.5 219.4,58.2 220.2,57.9 220.9,57.6 221.7,57.4 222.5,57.1 223.3,56.8 224.1,56.5 224.9,56.2 225.6,55.9 226.4,55.6 227.2,55.3 228.0,55.0 228.8,54.7 229.6,54.5 230.3,54.2 231.1,53.9 231.9,53.6 232.7,53.3 233.5,53.0 234.3,52.7 235.0,52.4 235.8,52.1 236.6,51.8 237.4,51.5 238.2,51.3 239.0,51.0 239.7,50.7 240.5,50.4 241.3,50.1 242.1,49.8 242.9,49.5 243.7,49.2 244.4,48.9 245.2,48.6 246.0,48.4 246.8,48.1 247.6,47.8 248.4,47.5 249.2,47.2 249.9,46.9 250.7,46.6 251.5,46.3 252.3,46.0 253.1,45.7 253.9,45.4 254.6,45.2 255.4,44.9 256.2,44.6 257.0,44.3 257.8,44.0 258.6,43.7 259.3,43.4 260.1,43.1 260.9,42.8 261.7,42.5 262.5,42.3 263.3,42.0 264.0,41.7 264.8,41.4 265.6,41.1 266.4,40.8 267.2,40.5 268.0,40.2 268.7,39.9 269.5,39.6\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x on (0,1)</text><circle cx=\"80.1\" cy=\"109.9\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"270.9\" cy=\"39.1\" r=\"3.6\" fill=\"var(--study-bg)\"/>"
  ],
  [
   "Optimization with a constraint elimination",
   "Rectangle area as a quadratic",
   "math_mc-018",
   "For x+y=6, A=x(6−x) peaks at x=3, and vanishes at both endpoints.",
   "What dimensions maximize area?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Max at x=3</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"86.5\" y1=\"25.0\" x2=\"86.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"86.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"264.5\" y1=\"25.0\" x2=\"264.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"264.5\" y=\"141.0\" text-anchor=\"middle\">5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">6</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"94.3\" x2=\"309.0\" y2=\"94.3\" class=\"gridline\"/><text x=\"34.0\" y=\"98.3\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"64.6\" x2=\"309.0\" y2=\"64.6\" class=\"gridline\"/><text x=\"34.0\" y=\"68.6\" text-anchor=\"end\">6</text><line x1=\"42.0\" y1=\"34.9\" x2=\"309.0\" y2=\"34.9\" class=\"gridline\"/><text x=\"34.0\" y=\"38.9\" text-anchor=\"end\">9</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,124.0 43.1,122.5 44.2,121.1 45.3,119.6 46.5,118.2 47.6,116.7 48.7,115.3 49.8,113.9 50.9,112.5 52.0,111.1 53.1,109.8 54.2,108.4 55.4,107.1 56.5,105.7 57.6,104.4 58.7,103.1 59.8,101.8 60.9,100.5 62.0,99.3 63.1,98.0 64.2,96.8 65.4,95.5 66.5,94.3 67.6,93.1 68.7,91.9 69.8,90.7 70.9,89.6 72.0,88.4 73.1,87.3 74.3,86.1 75.4,85.0 76.5,83.9 77.6,82.8 78.7,81.7 79.8,80.7 80.9,79.6 82.0,78.6 83.2,77.5 84.3,76.5 85.4,75.5 86.5,74.5 87.6,73.5 88.7,72.5 89.8,71.6 91.0,70.6 92.1,69.7 93.2,68.8 94.3,67.9 95.4,67.0 96.5,66.1 97.6,65.2 98.7,64.4 99.8,63.5 101.0,62.7 102.1,61.9 103.2,61.0 104.3,60.2 105.4,59.5 106.5,58.7 107.6,57.9 108.8,57.2 109.9,56.4 111.0,55.7 112.1,55.0 113.2,54.3 114.3,53.6 115.4,52.9 116.5,52.3 117.6,51.6 118.8,51.0 119.9,50.4 121.0,49.8 122.1,49.2 123.2,48.6 124.3,48.0 125.4,47.4 126.5,46.9 127.7,46.3 128.8,45.8 129.9,45.3 131.0,44.8 132.1,44.3 133.2,43.8 134.3,43.4 135.4,42.9 136.6,42.5 137.7,42.1 138.8,41.6 139.9,41.2 141.0,40.8 142.1,40.5 143.2,40.1 144.3,39.8 145.5,39.4 146.6,39.1 147.7,38.8 148.8,38.5 149.9,38.2 151.0,37.9 152.1,37.6 153.2,37.4 154.4,37.1 155.5,36.9 156.6,36.7 157.7,36.5 158.8,36.3 159.9,36.1 161.0,35.9 162.2,35.8 163.3,35.6 164.4,35.5 165.5,35.4 166.6,35.3 167.7,35.2 168.8,35.1 169.9,35.1 171.1,35.0 172.2,35.0 173.3,34.9 174.4,34.9 175.5,34.9 176.6,34.9 177.7,34.9 178.8,35.0 180.0,35.0 181.1,35.1 182.2,35.1 183.3,35.2 184.4,35.3 185.5,35.4 186.6,35.5 187.7,35.6 188.8,35.8 190.0,35.9 191.1,36.1 192.2,36.3 193.3,36.5 194.4,36.7 195.5,36.9 196.6,37.1 197.8,37.4 198.9,37.6 200.0,37.9 201.1,38.2 202.2,38.5 203.3,38.8 204.4,39.1 205.5,39.4 206.7,39.8 207.8,40.1 208.9,40.5 210.0,40.8 211.1,41.2 212.2,41.6 213.3,42.1 214.4,42.5 215.6,42.9 216.7,43.4 217.8,43.8 218.9,44.3 220.0,44.8 221.1,45.3 222.2,45.8 223.3,46.3 224.4,46.9 225.6,47.4 226.7,48.0 227.8,48.6 228.9,49.2 230.0,49.8 231.1,50.4 232.2,51.0 233.3,51.6 234.5,52.3 235.6,52.9 236.7,53.6 237.8,54.3 238.9,55.0 240.0,55.7 241.1,56.4 242.2,57.2 243.4,57.9 244.5,58.7 245.6,59.5 246.7,60.2 247.8,61.0 248.9,61.9 250.0,62.7 251.2,63.5 252.3,64.4 253.4,65.2 254.5,66.1 255.6,67.0 256.7,67.9 257.8,68.8 258.9,69.7 260.1,70.6 261.2,71.6 262.3,72.5 263.4,73.5 264.5,74.5 265.6,75.5 266.7,76.5 267.8,77.5 268.9,78.6 270.1,79.6 271.2,80.7 272.3,81.7 273.4,82.8 274.5,83.9 275.6,85.0 276.7,86.1 277.9,87.3 279.0,88.4 280.1,89.6 281.2,90.7 282.3,91.9 283.4,93.1 284.5,94.3 285.6,95.5 286.8,96.8 287.9,98.0 289.0,99.3 290.1,100.5 291.2,101.8 292.3,103.1 293.4,104.4 294.5,105.7 295.6,107.1 296.8,108.4 297.9,109.8 299.0,111.1 300.1,112.5 301.2,113.9 302.3,115.3 303.4,116.7 304.6,118.2 305.7,119.6 306.8,121.1 307.9,122.5 309.0,124.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">area</text><circle cx=\"175.5\" cy=\"34.9\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Shortest-distance minimization",
   "Two symmetric nearest points",
   "math_mc-019",
   "Distance squared from (0,2) to (x,x²) is x⁴−3x²+4; its minima occur at x=±√(3/2).",
   "Why minimize squared distance instead of distance?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Two equal minima</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"102.0\" x2=\"309.0\" y2=\"102.0\" class=\"gridline\"/><text x=\"34.0\" y=\"106.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"80.0\" x2=\"309.0\" y2=\"80.0\" class=\"gridline\"/><text x=\"34.0\" y=\"84.0\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"36.0\" x2=\"309.0\" y2=\"36.0\" class=\"gridline\"/><text x=\"34.0\" y=\"40.0\" text-anchor=\"end\">8</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,36.0 43.1,39.6 44.2,43.1 45.3,46.4 46.5,49.7 47.6,52.8 48.7,55.8 49.8,58.7 50.9,61.4 52.0,64.1 53.1,66.6 54.2,69.1 55.3,71.4 56.5,73.7 57.6,75.8 58.7,77.9 59.8,79.9 60.9,81.7 62.0,83.5 63.1,85.2 64.2,86.8 65.4,88.3 66.5,89.7 67.6,91.1 68.7,92.4 69.8,93.6 70.9,94.7 72.0,95.8 73.2,96.8 74.3,97.7 75.4,98.6 76.5,99.4 77.6,100.1 78.7,100.8 79.8,101.4 80.9,101.9 82.1,102.4 83.2,102.9 84.3,103.3 85.4,103.6 86.5,103.9 87.6,104.1 88.7,104.4 89.8,104.5 91.0,104.6 92.1,104.7 93.2,104.7 94.3,104.7 95.4,104.7 96.5,104.6 97.6,104.5 98.7,104.4 99.8,104.2 101.0,104.0 102.1,103.8 103.2,103.6 104.3,103.3 105.4,103.0 106.5,102.7 107.6,102.4 108.8,102.0 109.9,101.6 111.0,101.2 112.1,100.8 113.2,100.4 114.3,100.0 115.4,99.5 116.5,99.1 117.6,98.6 118.8,98.1 119.9,97.6 121.0,97.1 122.1,96.6 123.2,96.1 124.3,95.6 125.4,95.1 126.5,94.6 127.7,94.0 128.8,93.5 129.9,93.0 131.0,92.5 132.1,92.0 133.2,91.5 134.3,91.0 135.4,90.5 136.6,90.0 137.7,89.5 138.8,89.0 139.9,88.5 141.0,88.0 142.1,87.6 143.2,87.1 144.4,86.7 145.5,86.2 146.6,85.8 147.7,85.4 148.8,85.0 149.9,84.6 151.0,84.2 152.1,83.9 153.2,83.5 154.4,83.2 155.5,82.9 156.6,82.6 157.7,82.3 158.8,82.0 159.9,81.8 161.0,81.5 162.2,81.3 163.3,81.1 164.4,80.9 165.5,80.7 166.6,80.6 167.7,80.4 168.8,80.3 169.9,80.2 171.1,80.1 172.2,80.1 173.3,80.0 174.4,80.0 175.5,80.0 176.6,80.0 177.7,80.0 178.8,80.1 180.0,80.1 181.1,80.2 182.2,80.3 183.3,80.4 184.4,80.6 185.5,80.7 186.6,80.9 187.7,81.1 188.9,81.3 190.0,81.5 191.1,81.8 192.2,82.0 193.3,82.3 194.4,82.6 195.5,82.9 196.6,83.2 197.8,83.5 198.9,83.9 200.0,84.2 201.1,84.6 202.2,85.0 203.3,85.4 204.4,85.8 205.5,86.2 206.7,86.7 207.8,87.1 208.9,87.6 210.0,88.0 211.1,88.5 212.2,89.0 213.3,89.5 214.4,90.0 215.6,90.5 216.7,91.0 217.8,91.5 218.9,92.0 220.0,92.5 221.1,93.0 222.2,93.5 223.3,94.0 224.5,94.6 225.6,95.1 226.7,95.6 227.8,96.1 228.9,96.6 230.0,97.1 231.1,97.6 232.2,98.1 233.3,98.6 234.5,99.1 235.6,99.5 236.7,100.0 237.8,100.4 238.9,100.8 240.0,101.2 241.1,101.6 242.2,102.0 243.4,102.4 244.5,102.7 245.6,103.0 246.7,103.3 247.8,103.6 248.9,103.8 250.0,104.0 251.2,104.2 252.3,104.4 253.4,104.5 254.5,104.6 255.6,104.7 256.7,104.7 257.8,104.7 258.9,104.7 260.0,104.6 261.2,104.5 262.3,104.4 263.4,104.1 264.5,103.9 265.6,103.6 266.7,103.3 267.8,102.9 268.9,102.4 270.1,101.9 271.2,101.4 272.3,100.8 273.4,100.1 274.5,99.4 275.6,98.6 276.7,97.7 277.9,96.8 279.0,95.8 280.1,94.7 281.2,93.6 282.3,92.4 283.4,91.1 284.5,89.7 285.6,88.3 286.8,86.8 287.9,85.2 289.0,83.5 290.1,81.7 291.2,79.9 292.3,77.9 293.4,75.8 294.5,73.7 295.6,71.4 296.8,69.1 297.9,66.6 299.0,64.1 300.1,61.4 301.2,58.7 302.3,55.8 303.4,52.8 304.6,49.7 305.7,46.4 306.8,43.1 307.9,39.6 309.0,36.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">distance²</text><circle cx=\"93.7\" cy=\"104.8\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"257.3\" cy=\"104.8\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"175.5\" cy=\"80.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Maximum product for fixed sum",
   "Power ratio determines optimum",
   "math_mc-020",
   "x²(12−x) has its interior maximum at x=8; endpoints have value 0.",
   "What is the optimal ratio x:y?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Max at x=8</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.0\" y=\"141.0\" text-anchor=\"middle\">8</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">12</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"88.6\" x2=\"309.0\" y2=\"88.6\" class=\"gridline\"/><text x=\"34.0\" y=\"92.6\" text-anchor=\"end\">100</text><line x1=\"42.0\" y1=\"53.3\" x2=\"309.0\" y2=\"53.3\" class=\"gridline\"/><text x=\"34.0\" y=\"57.3\" text-anchor=\"end\">200</text><line x1=\"42.0\" y1=\"33.5\" x2=\"309.0\" y2=\"33.5\" class=\"gridline\"/><text x=\"34.0\" y=\"37.5\" text-anchor=\"end\">256</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,124.0 43.1,124.0 44.2,124.0 45.3,123.9 46.5,123.8 47.6,123.7 48.7,123.6 49.8,123.5 50.9,123.3 52.0,123.2 53.1,123.0 54.2,122.8 55.4,122.5 56.5,122.3 57.6,122.0 58.7,121.8 59.8,121.5 60.9,121.2 62.0,120.8 63.1,120.5 64.2,120.1 65.4,119.7 66.5,119.3 67.6,118.9 68.7,118.5 69.8,118.1 70.9,117.6 72.0,117.1 73.1,116.7 74.3,116.2 75.4,115.6 76.5,115.1 77.6,114.6 78.7,114.0 79.8,113.5 80.9,112.9 82.0,112.3 83.2,111.7 84.3,111.1 85.4,110.5 86.5,109.9 87.6,109.2 88.7,108.6 89.8,107.9 91.0,107.2 92.1,106.5 93.2,105.9 94.3,105.2 95.4,104.4 96.5,103.7 97.6,103.0 98.7,102.3 99.8,101.5 101.0,100.8 102.1,100.0 103.2,99.3 104.3,98.5 105.4,97.7 106.5,96.9 107.6,96.2 108.8,95.4 109.9,94.6 111.0,93.8 112.1,93.0 113.2,92.1 114.3,91.3 115.4,90.5 116.5,89.7 117.6,88.8 118.8,88.0 119.9,87.2 121.0,86.3 122.1,85.5 123.2,84.7 124.3,83.8 125.4,83.0 126.5,82.1 127.7,81.3 128.8,80.4 129.9,79.6 131.0,78.7 132.1,77.9 133.2,77.0 134.3,76.2 135.4,75.4 136.6,74.5 137.7,73.7 138.8,72.8 139.9,72.0 141.0,71.1 142.1,70.3 143.2,69.5 144.3,68.6 145.5,67.8 146.6,67.0 147.7,66.2 148.8,65.3 149.9,64.5 151.0,63.7 152.1,62.9 153.2,62.1 154.4,61.3 155.5,60.5 156.6,59.8 157.7,59.0 158.8,58.2 159.9,57.5 161.0,56.7 162.2,56.0 163.3,55.2 164.4,54.5 165.5,53.8 166.6,53.0 167.7,52.3 168.8,51.6 169.9,50.9 171.1,50.3 172.2,49.6 173.3,48.9 174.4,48.3 175.5,47.6 176.6,47.0 177.7,46.4 178.8,45.8 180.0,45.2 181.1,44.6 182.2,44.0 183.3,43.4 184.4,42.9 185.5,42.4 186.6,41.8 187.7,41.3 188.8,40.8 190.0,40.3 191.1,39.9 192.2,39.4 193.3,39.0 194.4,38.6 195.5,38.1 196.6,37.8 197.8,37.4 198.9,37.0 200.0,36.7 201.1,36.3 202.2,36.0 203.3,35.7 204.4,35.4 205.5,35.2 206.7,34.9 207.8,34.7 208.9,34.5 210.0,34.3 211.1,34.1 212.2,34.0 213.3,33.9 214.4,33.7 215.6,33.7 216.7,33.6 217.8,33.5 218.9,33.5 220.0,33.5 221.1,33.5 222.2,33.5 223.3,33.6 224.4,33.7 225.6,33.8 226.7,33.9 227.8,34.0 228.9,34.2 230.0,34.4 231.1,34.6 232.2,34.8 233.3,35.1 234.5,35.4 235.6,35.7 236.7,36.0 237.8,36.4 238.9,36.8 240.0,37.2 241.1,37.6 242.2,38.1 243.4,38.6 244.5,39.1 245.6,39.6 246.7,40.2 247.8,40.8 248.9,41.4 250.0,42.1 251.2,42.8 252.3,43.5 253.4,44.2 254.5,45.0 255.6,45.8 256.7,46.6 257.8,47.5 258.9,48.4 260.1,49.3 261.2,50.2 262.3,51.2 263.4,52.2 264.5,53.3 265.6,54.4 266.7,55.5 267.8,56.6 268.9,57.8 270.1,59.0 271.2,60.2 272.3,61.5 273.4,62.8 274.5,64.2 275.6,65.5 276.7,66.9 277.9,68.4 279.0,69.9 280.1,71.4 281.2,72.9 282.3,74.5 283.4,76.1 284.5,77.8 285.6,79.5 286.8,81.2 287.9,83.0 289.0,84.8 290.1,86.6 291.2,88.5 292.3,90.4 293.4,92.4 294.5,94.4 295.6,96.4 296.8,98.5 297.9,100.6 299.0,102.8 300.1,105.0 301.2,107.2 302.3,109.5 303.4,111.8 304.6,114.2 305.7,116.6 306.8,119.0 307.9,121.5 309.0,124.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x²(12−x)</text><circle cx=\"220.0\" cy=\"33.5\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Global inequalities by derivative",
   "Compare log with its tangent",
   "math_mc-021",
   "On x>−1, ln(1+x) never lies above its tangent y=x at zero.",
   "When does equality hold?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Tangent upper bound</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"78.8\" y1=\"25.0\" x2=\"78.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"78.8\" y=\"141.0\" text-anchor=\"middle\">−0.5</text><line x1=\"124.9\" y1=\"25.0\" x2=\"124.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"124.9\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"216.9\" y1=\"25.0\" x2=\"216.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"216.9\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"113.0\" x2=\"309.0\" y2=\"113.0\" class=\"gridline\"/><text x=\"34.0\" y=\"117.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"69.0\" x2=\"309.0\" y2=\"69.0\" class=\"gridline\"/><text x=\"34.0\" y=\"73.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"47.0\" x2=\"309.0\" y2=\"47.0\" class=\"gridline\"/><text x=\"34.0\" y=\"51.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">2</text><line x1=\"124.9\" y1=\"25.0\" x2=\"124.9\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"69.0\" x2=\"309.0\" y2=\"69.0\"/><polyline points=\"42.0,119.7 43.1,117.1 44.2,114.9 45.3,112.9 46.5,111.0 47.6,109.3 48.7,107.7 49.8,106.2 50.9,104.8 52.0,103.5 53.1,102.2 54.2,101.1 55.4,99.9 56.5,98.9 57.6,97.9 58.7,96.9 59.8,96.0 60.9,95.1 62.0,94.2 63.1,93.4 64.2,92.6 65.4,91.9 66.5,91.1 67.6,90.4 68.7,89.7 69.8,89.0 70.9,88.4 72.0,87.8 73.1,87.1 74.3,86.5 75.4,86.0 76.5,85.4 77.6,84.8 78.7,84.3 79.8,83.8 80.9,83.3 82.0,82.8 83.2,82.3 84.3,81.8 85.4,81.3 86.5,80.9 87.6,80.4 88.7,80.0 89.8,79.5 90.9,79.1 92.1,78.7 93.2,78.3 94.3,77.9 95.4,77.5 96.5,77.1 97.6,76.7 98.7,76.3 99.8,76.0 101.0,75.6 102.1,75.3 103.2,74.9 104.3,74.6 105.4,74.2 106.5,73.9 107.6,73.6 108.8,73.2 109.9,72.9 111.0,72.6 112.1,72.3 113.2,72.0 114.3,71.7 115.4,71.4 116.5,71.1 117.6,70.8 118.8,70.5 119.9,70.2 121.0,69.9 122.1,69.7 123.2,69.4 124.3,69.1 125.4,68.9 126.5,68.6 127.7,68.3 128.8,68.1 129.9,67.8 131.0,67.6 132.1,67.3 133.2,67.1 134.3,66.8 135.4,66.6 136.6,66.4 137.7,66.1 138.8,65.9 139.9,65.7 141.0,65.4 142.1,65.2 143.2,65.0 144.4,64.8 145.5,64.6 146.6,64.3 147.7,64.1 148.8,63.9 149.9,63.7 151.0,63.5 152.1,63.3 153.2,63.1 154.4,62.9 155.5,62.7 156.6,62.5 157.7,62.3 158.8,62.1 159.9,61.9 161.0,61.7 162.2,61.5 163.3,61.3 164.4,61.1 165.5,61.0 166.6,60.8 167.7,60.6 168.8,60.4 169.9,60.2 171.1,60.1 172.2,59.9 173.3,59.7 174.4,59.5 175.5,59.4 176.6,59.2 177.7,59.0 178.8,58.8 180.0,58.7 181.1,58.5 182.2,58.4 183.3,58.2 184.4,58.0 185.5,57.9 186.6,57.7 187.7,57.5 188.9,57.4 190.0,57.2 191.1,57.1 192.2,56.9 193.3,56.8 194.4,56.6 195.5,56.5 196.6,56.3 197.8,56.2 198.9,56.0 200.0,55.9 201.1,55.7 202.2,55.6 203.3,55.4 204.4,55.3 205.5,55.2 206.7,55.0 207.8,54.9 208.9,54.7 210.0,54.6 211.1,54.5 212.2,54.3 213.3,54.2 214.4,54.1 215.6,53.9 216.7,53.8 217.8,53.7 218.9,53.5 220.0,53.4 221.1,53.3 222.2,53.1 223.3,53.0 224.4,52.9 225.6,52.7 226.7,52.6 227.8,52.5 228.9,52.4 230.0,52.2 231.1,52.1 232.2,52.0 233.4,51.9 234.5,51.7 235.6,51.6 236.7,51.5 237.8,51.4 238.9,51.3 240.0,51.2 241.1,51.0 242.2,50.9 243.4,50.8 244.5,50.7 245.6,50.6 246.7,50.5 247.8,50.3 248.9,50.2 250.0,50.1 251.2,50.0 252.3,49.9 253.4,49.8 254.5,49.7 255.6,49.6 256.7,49.4 257.8,49.3 258.9,49.2 260.0,49.1 261.2,49.0 262.3,48.9 263.4,48.8 264.5,48.7 265.6,48.6 266.7,48.5 267.8,48.4 269.0,48.3 270.1,48.2 271.2,48.1 272.3,48.0 273.4,47.9 274.5,47.8 275.6,47.7 276.7,47.6 277.9,47.5 279.0,47.4 280.1,47.3 281.2,47.2 282.3,47.1 283.4,47.0 284.5,46.9 285.6,46.8 286.8,46.7 287.9,46.6 289.0,46.5 290.1,46.4 291.2,46.3 292.3,46.2 293.4,46.1 294.5,46.0 295.6,45.9 296.8,45.8 297.9,45.7 299.0,45.6 300.1,45.6 301.2,45.5 302.3,45.4 303.4,45.3 304.6,45.2 305.7,45.1 306.8,45.0 307.9,44.9 309.0,44.8\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">ln(1+x)</text><polyline points=\"42.0,88.8 43.1,88.5 44.2,88.3 45.3,88.0 46.5,87.7 47.6,87.5 48.7,87.2 49.8,86.9 50.9,86.7 52.0,86.4 53.1,86.1 54.2,85.9 55.4,85.6 56.5,85.3 57.6,85.1 58.7,84.8 59.8,84.5 60.9,84.3 62.0,84.0 63.1,83.7 64.2,83.5 65.4,83.2 66.5,83.0 67.6,82.7 68.7,82.4 69.8,82.2 70.9,81.9 72.0,81.6 73.1,81.4 74.3,81.1 75.4,80.8 76.5,80.6 77.6,80.3 78.7,80.0 79.8,79.8 80.9,79.5 82.0,79.2 83.2,79.0 84.3,78.7 85.4,78.4 86.5,78.2 87.6,77.9 88.7,77.6 89.8,77.4 90.9,77.1 92.1,76.8 93.2,76.6 94.3,76.3 95.4,76.0 96.5,75.8 97.6,75.5 98.7,75.2 99.8,75.0 101.0,74.7 102.1,74.4 103.2,74.2 104.3,73.9 105.4,73.6 106.5,73.4 107.6,73.1 108.8,72.8 109.9,72.6 111.0,72.3 112.1,72.1 113.2,71.8 114.3,71.5 115.4,71.3 116.5,71.0 117.6,70.7 118.8,70.5 119.9,70.2 121.0,69.9 122.1,69.7 123.2,69.4 124.3,69.1 125.4,68.9 126.5,68.6 127.7,68.3 128.8,68.1 129.9,67.8 131.0,67.5 132.1,67.3 133.2,67.0 134.3,66.7 135.4,66.5 136.6,66.2 137.7,65.9 138.8,65.7 139.9,65.4 141.0,65.1 142.1,64.9 143.2,64.6 144.4,64.3 145.5,64.1 146.6,63.8 147.7,63.5 148.8,63.3 149.9,63.0 151.0,62.7 152.1,62.5 153.2,62.2 154.4,62.0 155.5,61.7 156.6,61.4 157.7,61.2 158.8,60.9 159.9,60.6 161.0,60.4 162.2,60.1 163.3,59.8 164.4,59.6 165.5,59.3 166.6,59.0 167.7,58.8 168.8,58.5 169.9,58.2 171.1,58.0 172.2,57.7 173.3,57.4 174.4,57.2 175.5,56.9 176.6,56.6 177.7,56.4 178.8,56.1 180.0,55.8 181.1,55.6 182.2,55.3 183.3,55.0 184.4,54.8 185.5,54.5 186.6,54.2 187.7,54.0 188.9,53.7 190.0,53.4 191.1,53.2 192.2,52.9 193.3,52.6 194.4,52.4 195.5,52.1 196.6,51.8 197.8,51.6 198.9,51.3 200.0,51.1 201.1,50.8 202.2,50.5 203.3,50.3 204.4,50.0 205.5,49.7 206.7,49.5 207.8,49.2 208.9,48.9 210.0,48.7 211.1,48.4 212.2,48.1 213.3,47.9 214.4,47.6 215.6,47.3 216.7,47.1 217.8,46.8 218.9,46.5 220.0,46.3 221.1,46.0 222.2,45.7 223.3,45.5 224.4,45.2 225.6,44.9 226.7,44.7 227.8,44.4 228.9,44.1 230.0,43.9 231.1,43.6 232.2,43.3 233.4,43.1 234.5,42.8 235.6,42.5 236.7,42.3 237.8,42.0 238.9,41.7 240.0,41.5 241.1,41.2 242.2,41.0 243.4,40.7 244.5,40.4 245.6,40.2 246.7,39.9 247.8,39.6 248.9,39.4 250.0,39.1 251.2,38.8 252.3,38.6 253.4,38.3 254.5,38.0 255.6,37.8 256.7,37.5 257.8,37.2 258.9,37.0 260.0,36.7 261.2,36.4 262.3,36.2 263.4,35.9 264.5,35.6 265.6,35.4 266.7,35.1 267.8,34.8 269.0,34.6 270.1,34.3 271.2,34.0 272.3,33.8 273.4,33.5 274.5,33.2 275.6,33.0 276.7,32.7 277.9,32.4 279.0,32.2 280.1,31.9 281.2,31.6 282.3,31.4 283.4,31.1 284.5,30.8 285.6,30.6 286.8,30.3 287.9,30.1 289.0,29.8 290.1,29.5 291.2,29.3 292.3,29.0 293.4,28.7 294.5,28.5 295.6,28.2 296.8,27.9 297.9,27.7 299.0,27.4 300.1,27.1 301.2,26.9 302.3,26.6 303.4,26.3 304.6,26.1 305.7,25.8 306.8,25.5 307.9,25.3 309.0,25.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">x</text><circle cx=\"124.9\" cy=\"69.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ]
 ],
 "Standard antiderivatives": [
  [
   "Reciprocal affine primitive",
   "Reciprocal and logarithm",
   "math_mc-022",
   "For x>−1/2, derivative of (1/2)ln(2x+1) is 1/(2x+1). The vertical dashed line marks the excluded pole.",
   "Which coefficient accounts for the inner factor 2?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Derivative and primitive</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"57.1\" y1=\"25.0\" x2=\"57.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"57.1\" y=\"141.0\" text-anchor=\"middle\">−1/2</text><line x1=\"107.5\" y1=\"25.0\" x2=\"107.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"107.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"208.2\" y1=\"25.0\" x2=\"208.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"208.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"115.0\" x2=\"309.0\" y2=\"115.0\" class=\"gridline\"/><text x=\"34.0\" y=\"119.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"97.0\" x2=\"309.0\" y2=\"97.0\" class=\"gridline\"/><text x=\"34.0\" y=\"101.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"79.0\" x2=\"309.0\" y2=\"79.0\" class=\"gridline\"/><text x=\"34.0\" y=\"83.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"61.0\" x2=\"309.0\" y2=\"61.0\" class=\"gridline\"/><text x=\"34.0\" y=\"65.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"43.0\" x2=\"309.0\" y2=\"43.0\" class=\"gridline\"/><text x=\"34.0\" y=\"47.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">3</text><line x1=\"57.1\" y1=\"25.0\" x2=\"57.1\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"107.5\" y1=\"25.0\" x2=\"107.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"79.0\" x2=\"309.0\" y2=\"79.0\"/><polyline points=\"74.8,27.9 75.9,30.7 76.9,33.3 78.0,35.5 79.0,37.6 80.1,39.5 81.1,41.2 82.2,42.8 83.2,44.3 84.3,45.6 85.3,46.8 86.3,48.0 87.4,49.0 88.4,50.0 89.5,51.0 90.5,51.9 91.6,52.7 92.6,53.5 93.7,54.2 94.7,54.9 95.8,55.5 96.8,56.2 97.8,56.7 98.9,57.3 99.9,57.8 101.0,58.3 102.0,58.8 103.1,59.3 104.1,59.7 105.2,60.1 106.2,60.5 107.3,60.9 108.3,61.3 109.3,61.6 110.4,62.0 111.4,62.3 112.5,62.6 113.5,62.9 114.6,63.2 115.6,63.5 116.7,63.8 117.7,64.0 118.7,64.3 119.8,64.5 120.8,64.8 121.9,65.0 122.9,65.2 124.0,65.4 125.0,65.6 126.1,65.8 127.1,66.0 128.2,66.2 129.2,66.4 130.2,66.6 131.3,66.8 132.3,66.9 133.4,67.1 134.4,67.3 135.5,67.4 136.5,67.6 137.6,67.7 138.6,67.9 139.7,68.0 140.7,68.2 141.7,68.3 142.8,68.4 143.8,68.5 144.9,68.7 145.9,68.8 147.0,68.9 148.0,69.0 149.1,69.1 150.1,69.2 151.2,69.4 152.2,69.5 153.2,69.6 154.3,69.7 155.3,69.8 156.4,69.9 157.4,70.0 158.5,70.1 159.5,70.1 160.6,70.2 161.6,70.3 162.7,70.4 163.7,70.5 164.7,70.6 165.8,70.7 166.8,70.7 167.9,70.8 168.9,70.9 170.0,71.0 171.0,71.0 172.1,71.1 173.1,71.2 174.2,71.3 175.2,71.3 176.2,71.4 177.3,71.5 178.3,71.5 179.4,71.6 180.4,71.6 181.5,71.7 182.5,71.8 183.6,71.8 184.6,71.9 185.7,71.9 186.7,72.0 187.7,72.1 188.8,72.1 189.8,72.2 190.9,72.2 191.9,72.3 193.0,72.3 194.0,72.4 195.1,72.4 196.1,72.5 197.1,72.5 198.2,72.6 199.2,72.6 200.3,72.7 201.3,72.7 202.4,72.8 203.4,72.8 204.5,72.8 205.5,72.9 206.6,72.9 207.6,73.0 208.6,73.0 209.7,73.1 210.7,73.1 211.8,73.1 212.8,73.2 213.9,73.2 214.9,73.3 216.0,73.3 217.0,73.3 218.1,73.4 219.1,73.4 220.1,73.4 221.2,73.5 222.2,73.5 223.3,73.5 224.3,73.6 225.4,73.6 226.4,73.6 227.5,73.7 228.5,73.7 229.6,73.7 230.6,73.8 231.6,73.8 232.7,73.8 233.7,73.9 234.8,73.9 235.8,73.9 236.9,74.0 237.9,74.0 239.0,74.0 240.0,74.0 241.1,74.1 242.1,74.1 243.1,74.1 244.2,74.2 245.2,74.2 246.3,74.2 247.3,74.2 248.4,74.3 249.4,74.3 250.5,74.3 251.5,74.3 252.6,74.4 253.6,74.4 254.6,74.4 255.7,74.4 256.7,74.5 257.8,74.5 258.8,74.5 259.9,74.5 260.9,74.6 262.0,74.6 263.0,74.6 264.1,74.6 265.1,74.6 266.1,74.7 267.2,74.7 268.2,74.7 269.3,74.7 270.3,74.7 271.4,74.8 272.4,74.8 273.5,74.8 274.5,74.8 275.5,74.8 276.6,74.9 277.6,74.9 278.7,74.9 279.7,74.9 280.8,74.9 281.8,75.0 282.9,75.0 283.9,75.0 285.0,75.0 286.0,75.0 287.0,75.1 288.1,75.1 289.1,75.1 290.2,75.1 291.2,75.1 292.3,75.1 293.3,75.2 294.4,75.2 295.4,75.2 296.5,75.2 297.5,75.2 298.5,75.2 299.6,75.3 300.6,75.3 301.7,75.3 302.7,75.3 303.8,75.3 304.8,75.3 305.9,75.4 306.9,75.4 308.0,75.4 309.0,75.4\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/(2x+1)</text><polyline points=\"58.1,114.2 59.2,107.8 60.2,104.1 61.3,101.5 62.3,99.5 63.3,97.8 64.4,96.4 65.4,95.2 66.5,94.1 67.5,93.2 68.6,92.3 69.6,91.5 70.7,90.8 71.7,90.1 72.8,89.5 73.8,88.9 74.8,88.4 75.9,87.9 76.9,87.4 78.0,86.9 79.0,86.5 80.1,86.1 81.1,85.7 82.2,85.3 83.2,84.9 84.3,84.6 85.3,84.2 86.3,83.9 87.4,83.6 88.4,83.3 89.5,83.0 90.5,82.7 91.6,82.4 92.6,82.1 93.7,81.9 94.7,81.6 95.8,81.4 96.8,81.1 97.8,80.9 98.9,80.7 99.9,80.5 101.0,80.2 102.0,80.0 103.1,79.8 104.1,79.6 105.2,79.4 106.2,79.2 107.3,79.0 108.3,78.9 109.3,78.7 110.4,78.5 111.4,78.3 112.5,78.2 113.5,78.0 114.6,77.8 115.6,77.7 116.7,77.5 117.7,77.3 118.7,77.2 119.8,77.0 120.8,76.9 121.9,76.7 122.9,76.6 124.0,76.5 125.0,76.3 126.1,76.2 127.1,76.0 128.2,75.9 129.2,75.8 130.2,75.6 131.3,75.5 132.3,75.4 133.4,75.3 134.4,75.1 135.5,75.0 136.5,74.9 137.6,74.8 138.6,74.7 139.7,74.6 140.7,74.4 141.7,74.3 142.8,74.2 143.8,74.1 144.9,74.0 145.9,73.9 147.0,73.8 148.0,73.7 149.1,73.6 150.1,73.5 151.2,73.4 152.2,73.3 153.2,73.2 154.3,73.1 155.3,73.0 156.4,72.9 157.4,72.8 158.5,72.7 159.5,72.6 160.6,72.5 161.6,72.4 162.7,72.3 163.7,72.3 164.7,72.2 165.8,72.1 166.8,72.0 167.9,71.9 168.9,71.8 170.0,71.7 171.0,71.7 172.1,71.6 173.1,71.5 174.2,71.4 175.2,71.3 176.2,71.3 177.3,71.2 178.3,71.1 179.4,71.0 180.4,70.9 181.5,70.9 182.5,70.8 183.6,70.7 184.6,70.6 185.7,70.6 186.7,70.5 187.7,70.4 188.8,70.4 189.8,70.3 190.9,70.2 191.9,70.1 193.0,70.1 194.0,70.0 195.1,69.9 196.1,69.9 197.1,69.8 198.2,69.7 199.2,69.7 200.3,69.6 201.3,69.5 202.4,69.5 203.4,69.4 204.5,69.3 205.5,69.3 206.6,69.2 207.6,69.2 208.6,69.1 209.7,69.0 210.7,69.0 211.8,68.9 212.8,68.8 213.9,68.8 214.9,68.7 216.0,68.7 217.0,68.6 218.1,68.5 219.1,68.5 220.1,68.4 221.2,68.4 222.2,68.3 223.3,68.3 224.3,68.2 225.4,68.1 226.4,68.1 227.5,68.0 228.5,68.0 229.6,67.9 230.6,67.9 231.6,67.8 232.7,67.8 233.7,67.7 234.8,67.7 235.8,67.6 236.9,67.6 237.9,67.5 239.0,67.4 240.0,67.4 241.1,67.3 242.1,67.3 243.1,67.2 244.2,67.2 245.2,67.1 246.3,67.1 247.3,67.0 248.4,67.0 249.4,66.9 250.5,66.9 251.5,66.8 252.6,66.8 253.6,66.8 254.6,66.7 255.7,66.7 256.7,66.6 257.8,66.6 258.8,66.5 259.9,66.5 260.9,66.4 262.0,66.4 263.0,66.3 264.1,66.3 265.1,66.2 266.1,66.2 267.2,66.1 268.2,66.1 269.3,66.1 270.3,66.0 271.4,66.0 272.4,65.9 273.5,65.9 274.5,65.8 275.5,65.8 276.6,65.8 277.6,65.7 278.7,65.7 279.7,65.6 280.8,65.6 281.8,65.5 282.9,65.5 283.9,65.5 285.0,65.4 286.0,65.4 287.0,65.3 288.1,65.3 289.1,65.3 290.2,65.2 291.2,65.2 292.3,65.1 293.3,65.1 294.4,65.1 295.4,65.0 296.5,65.0 297.5,64.9 298.5,64.9 299.6,64.9 300.6,64.8 301.7,64.8 302.7,64.7 303.8,64.7 304.8,64.7 305.9,64.6 306.9,64.6 308.0,64.6 309.0,64.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">ln(2x+1)/2</text>"
  ],
  [
   "Scaled inverse-sine pattern",
   "Arcsine derivative rises near endpoints",
   "math_mc-023",
   "On −2<x<2, derivative of arcsin(x/2) is 1/√(4−x²).",
   "Why is the reciprocal radical undefined at ±2?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Finite-angle endpoint</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"48.4\" y1=\"25.0\" x2=\"48.4\" y2=\"124.0\" class=\"gridline\"/><text x=\"48.4\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"111.9\" y1=\"25.0\" x2=\"111.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"111.9\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"239.1\" y1=\"25.0\" x2=\"239.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"239.1\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"302.6\" y1=\"25.0\" x2=\"302.6\" y2=\"124.0\" class=\"gridline\"/><text x=\"302.6\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"108.8\" x2=\"309.0\" y2=\"108.8\" class=\"gridline\"/><text x=\"34.0\" y=\"112.8\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"89.7\" x2=\"309.0\" y2=\"89.7\" class=\"gridline\"/><text x=\"34.0\" y=\"93.7\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"70.7\" x2=\"309.0\" y2=\"70.7\" class=\"gridline\"/><text x=\"34.0\" y=\"74.7\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"51.7\" x2=\"309.0\" y2=\"51.7\" class=\"gridline\"/><text x=\"34.0\" y=\"55.7\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"32.6\" x2=\"309.0\" y2=\"32.6\" class=\"gridline\"/><text x=\"34.0\" y=\"36.6\" text-anchor=\"end\">3</text><line x1=\"48.4\" y1=\"25.0\" x2=\"48.4\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"302.6\" y1=\"25.0\" x2=\"302.6\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"89.7\" x2=\"309.0\" y2=\"89.7\"/><polyline points=\"50.0,31.2 51.1,43.7 52.2,50.5 53.2,54.9 54.3,58.1 55.3,60.6 56.4,62.5 57.4,64.1 58.5,65.4 59.5,66.5 60.6,67.5 61.6,68.3 62.7,69.1 63.8,69.8 64.8,70.4 65.9,70.9 66.9,71.4 68.0,71.9 69.0,72.3 70.1,72.7 71.1,73.1 72.2,73.4 73.2,73.7 74.3,74.0 75.3,74.3 76.4,74.5 77.5,74.8 78.5,75.0 79.6,75.2 80.6,75.4 81.7,75.6 82.7,75.8 83.8,76.0 84.8,76.2 85.9,76.3 86.9,76.5 88.0,76.6 89.1,76.7 90.1,76.9 91.2,77.0 92.2,77.1 93.3,77.2 94.3,77.4 95.4,77.5 96.4,77.6 97.5,77.7 98.5,77.8 99.6,77.9 100.6,78.0 101.7,78.0 102.8,78.1 103.8,78.2 104.9,78.3 105.9,78.4 107.0,78.4 108.0,78.5 109.1,78.6 110.1,78.6 111.2,78.7 112.2,78.8 113.3,78.8 114.4,78.9 115.4,78.9 116.5,79.0 117.5,79.0 118.6,79.1 119.6,79.1 120.7,79.2 121.7,79.2 122.8,79.3 123.8,79.3 124.9,79.4 126.0,79.4 127.0,79.4 128.1,79.5 129.1,79.5 130.2,79.5 131.2,79.6 132.3,79.6 133.3,79.6 134.4,79.7 135.4,79.7 136.5,79.7 137.5,79.8 138.6,79.8 139.7,79.8 140.7,79.8 141.8,79.9 142.8,79.9 143.9,79.9 144.9,79.9 146.0,79.9 147.0,80.0 148.1,80.0 149.1,80.0 150.2,80.0 151.3,80.0 152.3,80.0 153.4,80.1 154.4,80.1 155.5,80.1 156.5,80.1 157.6,80.1 158.6,80.1 159.7,80.1 160.7,80.1 161.8,80.2 162.8,80.2 163.9,80.2 165.0,80.2 166.0,80.2 167.1,80.2 168.1,80.2 169.2,80.2 170.2,80.2 171.3,80.2 172.3,80.2 173.4,80.2 174.4,80.2 175.5,80.2 176.6,80.2 177.6,80.2 178.7,80.2 179.7,80.2 180.8,80.2 181.8,80.2 182.9,80.2 183.9,80.2 185.0,80.2 186.0,80.2 187.1,80.2 188.2,80.2 189.2,80.2 190.3,80.1 191.3,80.1 192.4,80.1 193.4,80.1 194.5,80.1 195.5,80.1 196.6,80.1 197.6,80.1 198.7,80.0 199.7,80.0 200.8,80.0 201.9,80.0 202.9,80.0 204.0,80.0 205.0,79.9 206.1,79.9 207.1,79.9 208.2,79.9 209.2,79.9 210.3,79.8 211.3,79.8 212.4,79.8 213.5,79.8 214.5,79.7 215.6,79.7 216.6,79.7 217.7,79.6 218.7,79.6 219.8,79.6 220.8,79.5 221.9,79.5 222.9,79.5 224.0,79.4 225.0,79.4 226.1,79.4 227.2,79.3 228.2,79.3 229.3,79.2 230.3,79.2 231.4,79.1 232.4,79.1 233.5,79.0 234.5,79.0 235.6,78.9 236.6,78.9 237.7,78.8 238.8,78.8 239.8,78.7 240.9,78.6 241.9,78.6 243.0,78.5 244.0,78.4 245.1,78.4 246.1,78.3 247.2,78.2 248.2,78.1 249.3,78.0 250.4,78.0 251.4,77.9 252.5,77.8 253.5,77.7 254.6,77.6 255.6,77.5 256.7,77.4 257.7,77.2 258.8,77.1 259.8,77.0 260.9,76.9 261.9,76.7 263.0,76.6 264.1,76.5 265.1,76.3 266.2,76.2 267.2,76.0 268.3,75.8 269.3,75.6 270.4,75.4 271.4,75.2 272.5,75.0 273.5,74.8 274.6,74.5 275.7,74.3 276.7,74.0 277.8,73.7 278.8,73.4 279.9,73.1 280.9,72.7 282.0,72.3 283.0,71.9 284.1,71.4 285.1,70.9 286.2,70.4 287.2,69.8 288.3,69.1 289.4,68.3 290.4,67.5 291.5,66.5 292.5,65.4 293.6,64.1 294.6,62.5 295.7,60.6 296.7,58.1 297.8,54.9 298.8,50.5 299.9,43.7 301.0,31.2\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/√(4−x²)</text><polyline points=\"48.4,119.6 49.4,117.2 50.5,116.2 51.5,115.4 52.6,114.7 53.7,114.1 54.7,113.6 55.8,113.1 56.8,112.6 57.9,112.2 59.0,111.8 60.0,111.4 61.1,111.0 62.1,110.7 63.2,110.3 64.2,110.0 65.3,109.7 66.4,109.4 67.4,109.1 68.5,108.8 69.5,108.5 70.6,108.2 71.7,107.9 72.7,107.7 73.8,107.4 74.8,107.1 75.9,106.9 77.0,106.6 78.0,106.4 79.1,106.1 80.1,105.9 81.2,105.6 82.3,105.4 83.3,105.2 84.4,104.9 85.4,104.7 86.5,104.5 87.6,104.3 88.6,104.1 89.7,103.8 90.7,103.6 91.8,103.4 92.9,103.2 93.9,103.0 95.0,102.8 96.0,102.6 97.1,102.4 98.2,102.2 99.2,102.0 100.3,101.8 101.3,101.6 102.4,101.4 103.5,101.2 104.5,101.0 105.6,100.8 106.6,100.6 107.7,100.4 108.8,100.3 109.8,100.1 110.9,99.9 111.9,99.7 113.0,99.5 114.0,99.3 115.1,99.2 116.2,99.0 117.2,98.8 118.3,98.6 119.3,98.4 120.4,98.3 121.5,98.1 122.5,97.9 123.6,97.7 124.6,97.6 125.7,97.4 126.8,97.2 127.8,97.0 128.9,96.9 129.9,96.7 131.0,96.5 132.1,96.4 133.1,96.2 134.2,96.0 135.2,95.9 136.3,95.7 137.4,95.5 138.4,95.4 139.5,95.2 140.5,95.0 141.6,94.9 142.7,94.7 143.7,94.5 144.8,94.4 145.8,94.2 146.9,94.1 148.0,93.9 149.0,93.7 150.1,93.6 151.1,93.4 152.2,93.2 153.2,93.1 154.3,92.9 155.4,92.8 156.4,92.6 157.5,92.4 158.5,92.3 159.6,92.1 160.7,92.0 161.7,91.8 162.8,91.6 163.8,91.5 164.9,91.3 166.0,91.2 167.0,91.0 168.1,90.8 169.1,90.7 170.2,90.5 171.3,90.4 172.3,90.2 173.4,90.0 174.4,89.9 175.5,89.7 176.6,89.6 177.6,89.4 178.7,89.3 179.7,89.1 180.8,88.9 181.9,88.8 182.9,88.6 184.0,88.5 185.0,88.3 186.1,88.1 187.2,88.0 188.2,87.8 189.3,87.7 190.3,87.5 191.4,87.3 192.5,87.2 193.5,87.0 194.6,86.9 195.6,86.7 196.7,86.5 197.8,86.4 198.8,86.2 199.9,86.1 200.9,85.9 202.0,85.7 203.0,85.6 204.1,85.4 205.2,85.2 206.2,85.1 207.3,84.9 208.3,84.8 209.4,84.6 210.5,84.4 211.5,84.3 212.6,84.1 213.6,83.9 214.7,83.8 215.8,83.6 216.8,83.4 217.9,83.3 218.9,83.1 220.0,82.9 221.1,82.8 222.1,82.6 223.2,82.4 224.2,82.2 225.3,82.1 226.4,81.9 227.4,81.7 228.5,81.5 229.5,81.4 230.6,81.2 231.7,81.0 232.7,80.8 233.8,80.7 234.8,80.5 235.9,80.3 237.0,80.1 238.0,79.9 239.1,79.8 240.1,79.6 241.2,79.4 242.2,79.2 243.3,79.0 244.4,78.8 245.4,78.6 246.5,78.5 247.5,78.3 248.6,78.1 249.7,77.9 250.7,77.7 251.8,77.5 252.8,77.3 253.9,77.1 255.0,76.9 256.0,76.7 257.1,76.5 258.1,76.3 259.2,76.0 260.3,75.8 261.3,75.6 262.4,75.4 263.4,75.2 264.5,75.0 265.6,74.7 266.6,74.5 267.7,74.3 268.7,74.1 269.8,73.8 270.9,73.6 271.9,73.3 273.0,73.1 274.0,72.8 275.1,72.6 276.2,72.3 277.2,72.1 278.3,71.8 279.3,71.5 280.4,71.3 281.5,71.0 282.5,70.7 283.6,70.4 284.6,70.1 285.7,69.8 286.8,69.4 287.8,69.1 288.9,68.8 289.9,68.4 291.0,68.0 292.0,67.7 293.1,67.2 294.2,66.8 295.2,66.4 296.3,65.9 297.3,65.3 298.4,64.8 299.5,64.1 300.5,63.3 301.6,62.3 302.6,59.8\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">arcsin(x/2)</text>"
  ],
  [
   "Scaled inverse-tangent pattern",
   "Arctangent has a bounded angle",
   "math_mc-024",
   "The derivative of (1/2)arctan(x/2) is 1/(4+x²), always positive.",
   "What coefficient sits outside the arctangent?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">No real pole</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"68.7\" y1=\"25.0\" x2=\"68.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"68.7\" y=\"141.0\" text-anchor=\"middle\">−4</text><line x1=\"122.1\" y1=\"25.0\" x2=\"122.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"122.1\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"228.9\" y1=\"25.0\" x2=\"228.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"228.9\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"282.3\" y1=\"25.0\" x2=\"282.3\" y2=\"124.0\" class=\"gridline\"/><text x=\"282.3\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"118.2\" x2=\"309.0\" y2=\"118.2\" class=\"gridline\"/><text x=\"34.0\" y=\"122.2\" text-anchor=\"end\">−0.75</text><line x1=\"42.0\" y1=\"103.6\" x2=\"309.0\" y2=\"103.6\" class=\"gridline\"/><text x=\"34.0\" y=\"107.6\" text-anchor=\"end\">−0.5</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"45.4\" x2=\"309.0\" y2=\"45.4\" class=\"gridline\"/><text x=\"34.0\" y=\"49.4\" text-anchor=\"end\">0.5</text><line x1=\"42.0\" y1=\"30.8\" x2=\"309.0\" y2=\"30.8\" class=\"gridline\"/><text x=\"34.0\" y=\"34.8\" text-anchor=\"end\">0.75</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,72.5 43.1,72.5 44.2,72.4 45.3,72.4 46.5,72.4 47.6,72.3 48.7,72.3 49.8,72.3 50.9,72.2 52.0,72.2 53.1,72.2 54.2,72.1 55.4,72.1 56.5,72.1 57.6,72.0 58.7,72.0 59.8,71.9 60.9,71.9 62.0,71.9 63.1,71.8 64.2,71.8 65.4,71.7 66.5,71.7 67.6,71.6 68.7,71.6 69.8,71.5 70.9,71.5 72.0,71.4 73.2,71.4 74.3,71.3 75.4,71.3 76.5,71.2 77.6,71.2 78.7,71.1 79.8,71.0 80.9,71.0 82.0,70.9 83.2,70.9 84.3,70.8 85.4,70.7 86.5,70.6 87.6,70.6 88.7,70.5 89.8,70.4 90.9,70.3 92.1,70.3 93.2,70.2 94.3,70.1 95.4,70.0 96.5,69.9 97.6,69.8 98.7,69.8 99.8,69.7 101.0,69.6 102.1,69.5 103.2,69.4 104.3,69.3 105.4,69.2 106.5,69.0 107.6,68.9 108.8,68.8 109.9,68.7 111.0,68.6 112.1,68.5 113.2,68.3 114.3,68.2 115.4,68.1 116.5,67.9 117.6,67.8 118.8,67.7 119.9,67.5 121.0,67.4 122.1,67.2 123.2,67.1 124.3,66.9 125.4,66.8 126.5,66.6 127.7,66.4 128.8,66.3 129.9,66.1 131.0,65.9 132.1,65.7 133.2,65.6 134.3,65.4 135.4,65.2 136.6,65.0 137.7,64.8 138.8,64.6 139.9,64.4 141.0,64.2 142.1,64.0 143.2,63.8 144.4,63.6 145.5,63.4 146.6,63.2 147.7,63.0 148.8,62.9 149.9,62.7 151.0,62.5 152.1,62.3 153.2,62.1 154.4,61.9 155.5,61.7 156.6,61.6 157.7,61.4 158.8,61.2 159.9,61.1 161.0,60.9 162.2,60.8 163.3,60.7 164.4,60.5 165.5,60.4 166.6,60.3 167.7,60.2 168.8,60.2 169.9,60.1 171.0,60.0 172.2,60.0 173.3,60.0 174.4,59.9 175.5,59.9 176.6,59.9 177.7,60.0 178.8,60.0 180.0,60.0 181.1,60.1 182.2,60.2 183.3,60.2 184.4,60.3 185.5,60.4 186.6,60.5 187.7,60.7 188.9,60.8 190.0,60.9 191.1,61.1 192.2,61.2 193.3,61.4 194.4,61.6 195.5,61.7 196.6,61.9 197.7,62.1 198.9,62.3 200.0,62.5 201.1,62.7 202.2,62.9 203.3,63.0 204.4,63.2 205.5,63.4 206.7,63.6 207.8,63.8 208.9,64.0 210.0,64.2 211.1,64.4 212.2,64.6 213.3,64.8 214.4,65.0 215.6,65.2 216.7,65.4 217.8,65.6 218.9,65.7 220.0,65.9 221.1,66.1 222.2,66.3 223.3,66.4 224.5,66.6 225.6,66.8 226.7,66.9 227.8,67.1 228.9,67.2 230.0,67.4 231.1,67.5 232.2,67.7 233.3,67.8 234.5,67.9 235.6,68.1 236.7,68.2 237.8,68.3 238.9,68.5 240.0,68.6 241.1,68.7 242.2,68.8 243.4,68.9 244.5,69.0 245.6,69.2 246.7,69.3 247.8,69.4 248.9,69.5 250.0,69.6 251.2,69.7 252.3,69.8 253.4,69.8 254.5,69.9 255.6,70.0 256.7,70.1 257.8,70.2 258.9,70.3 260.0,70.3 261.2,70.4 262.3,70.5 263.4,70.6 264.5,70.6 265.6,70.7 266.7,70.8 267.8,70.9 268.9,70.9 270.1,71.0 271.2,71.0 272.3,71.1 273.4,71.2 274.5,71.2 275.6,71.3 276.7,71.3 277.9,71.4 279.0,71.4 280.1,71.5 281.2,71.5 282.3,71.6 283.4,71.6 284.5,71.7 285.6,71.7 286.8,71.8 287.9,71.8 289.0,71.9 290.1,71.9 291.2,71.9 292.3,72.0 293.4,72.0 294.5,72.1 295.6,72.1 296.8,72.1 297.9,72.2 299.0,72.2 300.1,72.2 301.2,72.3 302.3,72.3 303.4,72.3 304.6,72.4 305.7,72.4 306.8,72.4 307.9,72.5 309.0,72.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/(4+x²)</text><polyline points=\"42.0,109.2 43.1,109.1 44.2,109.0 45.3,108.9 46.5,108.8 47.6,108.7 48.7,108.6 49.8,108.5 50.9,108.4 52.0,108.4 53.1,108.3 54.2,108.2 55.4,108.1 56.5,108.0 57.6,107.9 58.7,107.8 59.8,107.6 60.9,107.5 62.0,107.4 63.1,107.3 64.2,107.2 65.4,107.1 66.5,107.0 67.6,106.9 68.7,106.7 69.8,106.6 70.9,106.5 72.0,106.4 73.2,106.2 74.3,106.1 75.4,106.0 76.5,105.8 77.6,105.7 78.7,105.6 79.8,105.4 80.9,105.3 82.0,105.1 83.2,105.0 84.3,104.8 85.4,104.7 86.5,104.5 87.6,104.3 88.7,104.2 89.8,104.0 90.9,103.8 92.1,103.7 93.2,103.5 94.3,103.3 95.4,103.1 96.5,102.9 97.6,102.7 98.7,102.5 99.8,102.3 101.0,102.1 102.1,101.9 103.2,101.7 104.3,101.5 105.4,101.3 106.5,101.1 107.6,100.8 108.8,100.6 109.9,100.4 111.0,100.1 112.1,99.9 113.2,99.6 114.3,99.3 115.4,99.1 116.5,98.8 117.6,98.5 118.8,98.3 119.9,98.0 121.0,97.7 122.1,97.4 123.2,97.1 124.3,96.7 125.4,96.4 126.5,96.1 127.7,95.8 128.8,95.4 129.9,95.1 131.0,94.7 132.1,94.4 133.2,94.0 134.3,93.6 135.4,93.2 136.6,92.8 137.7,92.4 138.8,92.0 139.9,91.6 141.0,91.2 142.1,90.8 143.2,90.3 144.4,89.9 145.5,89.4 146.6,89.0 147.7,88.5 148.8,88.0 149.9,87.5 151.0,87.0 152.1,86.5 153.2,86.0 154.4,85.5 155.5,84.9 156.6,84.4 157.7,83.9 158.8,83.3 159.9,82.8 161.0,82.2 162.2,81.6 163.3,81.1 164.4,80.5 165.5,79.9 166.6,79.3 167.7,78.7 168.8,78.1 169.9,77.5 171.0,76.9 172.2,76.3 173.3,75.7 174.4,75.1 175.5,74.5 176.6,73.9 177.7,73.3 178.8,72.7 180.0,72.1 181.1,71.5 182.2,70.9 183.3,70.3 184.4,69.7 185.5,69.1 186.6,68.5 187.7,67.9 188.9,67.4 190.0,66.8 191.1,66.2 192.2,65.7 193.3,65.1 194.4,64.6 195.5,64.1 196.6,63.5 197.7,63.0 198.9,62.5 200.0,62.0 201.1,61.5 202.2,61.0 203.3,60.5 204.4,60.0 205.5,59.6 206.7,59.1 207.8,58.7 208.9,58.2 210.0,57.8 211.1,57.4 212.2,57.0 213.3,56.6 214.4,56.2 215.6,55.8 216.7,55.4 217.8,55.0 218.9,54.6 220.0,54.3 221.1,53.9 222.2,53.6 223.3,53.2 224.5,52.9 225.6,52.6 226.7,52.3 227.8,51.9 228.9,51.6 230.0,51.3 231.1,51.0 232.2,50.7 233.3,50.5 234.5,50.2 235.6,49.9 236.7,49.7 237.8,49.4 238.9,49.1 240.0,48.9 241.1,48.6 242.2,48.4 243.4,48.2 244.5,47.9 245.6,47.7 246.7,47.5 247.8,47.3 248.9,47.1 250.0,46.9 251.2,46.7 252.3,46.5 253.4,46.3 254.5,46.1 255.6,45.9 256.7,45.7 257.8,45.5 258.9,45.3 260.0,45.2 261.2,45.0 262.3,44.8 263.4,44.7 264.5,44.5 265.6,44.3 266.7,44.2 267.8,44.0 268.9,43.9 270.1,43.7 271.2,43.6 272.3,43.4 273.4,43.3 274.5,43.2 275.6,43.0 276.7,42.9 277.9,42.8 279.0,42.6 280.1,42.5 281.2,42.4 282.3,42.3 283.4,42.1 284.5,42.0 285.6,41.9 286.8,41.8 287.9,41.7 289.0,41.6 290.1,41.5 291.2,41.4 292.3,41.2 293.4,41.1 294.5,41.0 295.6,40.9 296.8,40.8 297.9,40.7 299.0,40.6 300.1,40.6 301.2,40.5 302.3,40.4 303.4,40.3 304.6,40.2 305.7,40.1 306.8,40.0 307.9,39.9 309.0,39.8\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">atan(x/2)/2</text>"
  ],
  [
   "Reciprocal sign-sensitive log form",
   "Two real poles lead to logarithms",
   "math_mc-025",
   "The integrand 1/(1−x²) has real poles at ±1; its sign is positive between them and negative outside.",
   "Why does this denominator not yield an arctangent primitive?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Three separate intervals</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−4</text><line x1=\"42.0\" y1=\"99.2\" x2=\"309.0\" y2=\"99.2\" class=\"gridline\"/><text x=\"34.0\" y=\"103.2\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"49.8\" x2=\"309.0\" y2=\"49.8\" class=\"gridline\"/><text x=\"34.0\" y=\"53.8\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">4</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,78.6 42.3,78.6 42.6,78.7 42.8,78.7 43.1,78.7 43.4,78.7 43.7,78.8 43.9,78.8 44.2,78.8 44.5,78.8 44.8,78.9 45.1,78.9 45.3,78.9 45.6,78.9 45.9,79.0 46.2,79.0 46.4,79.0 46.7,79.0 47.0,79.1 47.3,79.1 47.6,79.1 47.8,79.2 48.1,79.2 48.4,79.2 48.7,79.2 48.9,79.3 49.2,79.3 49.5,79.3 49.8,79.4 50.1,79.4 50.3,79.4 50.6,79.4 50.9,79.5 51.2,79.5 51.4,79.5 51.7,79.6 52.0,79.6 52.3,79.6 52.6,79.7 52.8,79.7 53.1,79.7 53.4,79.8 53.7,79.8 53.9,79.8 54.2,79.9 54.5,79.9 54.8,79.9 55.1,80.0 55.3,80.0 55.6,80.1 55.9,80.1 56.2,80.1 56.4,80.2 56.7,80.2 57.0,80.3 57.3,80.3 57.6,80.3 57.8,80.4 58.1,80.4 58.4,80.5 58.7,80.5 58.9,80.5 59.2,80.6 59.5,80.6 59.8,80.7 60.1,80.7 60.3,80.8 60.6,80.8 60.9,80.9 61.2,80.9 61.4,80.9 61.7,81.0 62.0,81.0 62.3,81.1 62.6,81.1 62.8,81.2 63.1,81.2 63.4,81.3 63.7,81.3 63.9,81.4 64.2,81.5 64.5,81.5 64.8,81.6 65.1,81.6 65.3,81.7 65.6,81.7 65.9,81.8 66.2,81.9 66.5,81.9 66.7,82.0 67.0,82.0 67.3,82.1 67.6,82.2 67.8,82.2 68.1,82.3 68.4,82.4 68.7,82.4 69.0,82.5 69.2,82.6 69.5,82.6 69.8,82.7 70.1,82.8 70.3,82.9 70.6,82.9 70.9,83.0 71.2,83.1 71.5,83.2 71.7,83.2 72.0,83.3 72.3,83.4 72.6,83.5 72.8,83.6 73.1,83.6 73.4,83.7 73.7,83.8 74.0,83.9 74.2,84.0 74.5,84.1 74.8,84.2 75.1,84.3 75.3,84.4 75.6,84.5 75.9,84.6 76.2,84.7 76.5,84.8 76.7,84.9 77.0,85.0 77.3,85.1 77.6,85.2 77.8,85.4 78.1,85.5 78.4,85.6 78.7,85.7 79.0,85.8 79.2,86.0 79.5,86.1 79.8,86.2 80.1,86.4 80.3,86.5 80.6,86.6 80.9,86.8 81.2,86.9 81.5,87.1 81.7,87.2 82.0,87.4 82.3,87.5 82.6,87.7 82.8,87.9 83.1,88.0 83.4,88.2 83.7,88.4 84.0,88.5 84.2,88.7 84.5,88.9 84.8,89.1 85.1,89.3 85.3,89.5 85.6,89.7 85.9,89.9 86.2,90.2 86.5,90.4 86.7,90.6 87.0,90.8 87.3,91.1 87.6,91.3 87.8,91.6 88.1,91.8 88.4,92.1 88.7,92.4 89.0,92.7 89.2,93.0 89.5,93.3 89.8,93.6 90.1,93.9 90.3,94.2 90.6,94.6 90.9,94.9 91.2,95.3 91.5,95.6 91.7,96.0 92.0,96.4 92.3,96.8 92.6,97.3 92.8,97.7 93.1,98.2 93.4,98.6 93.7,99.1 94.0,99.6 94.2,100.2 94.5,100.7 94.8,101.3 95.1,101.9 95.3,102.5 95.6,103.1 95.9,103.8 96.2,104.5 96.5,105.3 96.7,106.0 97.0,106.8 97.3,107.7 97.6,108.6 97.8,109.5 98.1,110.5 98.4,111.5 98.7,112.6 99.0,113.8 99.2,115.0 99.5,116.3 99.8,117.7 100.1,119.2 100.3,120.7 100.6,122.4\" class=\"accent\"/><polyline points=\"117.7,25.1 118.3,27.8 118.8,30.1 119.4,32.3 119.9,34.2 120.5,35.9 121.0,37.5 121.6,38.9 122.2,40.2 122.7,41.5 123.3,42.6 123.8,43.6 124.4,44.6 124.9,45.5 125.5,46.3 126.0,47.1 126.6,47.8 127.2,48.5 127.7,49.1 128.3,49.7 128.8,50.3 129.4,50.8 129.9,51.3 130.5,51.8 131.0,52.3 131.6,52.7 132.2,53.1 132.7,53.5 133.3,53.9 133.8,54.2 134.4,54.6 134.9,54.9 135.5,55.2 136.0,55.5 136.6,55.8 137.2,56.0 137.7,56.3 138.3,56.5 138.8,56.8 139.4,57.0 139.9,57.2 140.5,57.4 141.0,57.6 141.6,57.8 142.2,58.0 142.7,58.2 143.3,58.4 143.8,58.5 144.4,58.7 144.9,58.8 145.5,59.0 146.0,59.1 146.6,59.3 147.2,59.4 147.7,59.5 148.3,59.7 148.8,59.8 149.4,59.9 149.9,60.0 150.5,60.1 151.0,60.2 151.6,60.3 152.2,60.4 152.7,60.5 153.3,60.6 153.8,60.7 154.4,60.7 154.9,60.8 155.5,60.9 156.1,61.0 156.6,61.0 157.2,61.1 157.7,61.2 158.3,61.2 158.8,61.3 159.4,61.4 159.9,61.4 160.5,61.5 161.1,61.5 161.6,61.6 162.2,61.6 162.7,61.7 163.3,61.7 163.8,61.7 164.4,61.8 164.9,61.8 165.5,61.8 166.1,61.9 166.6,61.9 167.2,61.9 167.7,62.0 168.3,62.0 168.8,62.0 169.4,62.0 169.9,62.0 170.5,62.1 171.1,62.1 171.6,62.1 172.2,62.1 172.7,62.1 173.3,62.1 173.8,62.1 174.4,62.1 174.9,62.1 175.5,62.1 176.1,62.1 176.6,62.1 177.2,62.1 177.7,62.1 178.3,62.1 178.8,62.1 179.4,62.1 179.9,62.1 180.5,62.1 181.1,62.0 181.6,62.0 182.2,62.0 182.7,62.0 183.3,62.0 183.8,61.9 184.4,61.9 184.9,61.9 185.5,61.8 186.1,61.8 186.6,61.8 187.2,61.7 187.7,61.7 188.3,61.7 188.8,61.6 189.4,61.6 189.9,61.5 190.5,61.5 191.1,61.4 191.6,61.4 192.2,61.3 192.7,61.2 193.3,61.2 193.8,61.1 194.4,61.0 194.9,61.0 195.5,60.9 196.1,60.8 196.6,60.7 197.2,60.7 197.7,60.6 198.3,60.5 198.8,60.4 199.4,60.3 200.0,60.2 200.5,60.1 201.1,60.0 201.6,59.9 202.2,59.8 202.7,59.7 203.3,59.5 203.8,59.4 204.4,59.3 205.0,59.1 205.5,59.0 206.1,58.8 206.6,58.7 207.2,58.5 207.7,58.4 208.3,58.2 208.8,58.0 209.4,57.8 210.0,57.6 210.5,57.4 211.1,57.2 211.6,57.0 212.2,56.8 212.7,56.5 213.3,56.3 213.8,56.0 214.4,55.8 215.0,55.5 215.5,55.2 216.1,54.9 216.6,54.6 217.2,54.2 217.7,53.9 218.3,53.5 218.8,53.1 219.4,52.7 220.0,52.3 220.5,51.8 221.1,51.3 221.6,50.8 222.2,50.3 222.7,49.7 223.3,49.1 223.8,48.5 224.4,47.8 225.0,47.1 225.5,46.3 226.1,45.5 226.6,44.6 227.2,43.6 227.7,42.6 228.3,41.5 228.8,40.2 229.4,38.9 230.0,37.5 230.5,35.9 231.1,34.2 231.6,32.3 232.2,30.1 232.7,27.8 233.3,25.1\" class=\"accent\"/><polyline points=\"250.4,122.4 250.7,120.7 250.9,119.2 251.2,117.7 251.5,116.3 251.8,115.0 252.0,113.8 252.3,112.6 252.6,111.5 252.9,110.5 253.2,109.5 253.4,108.6 253.7,107.7 254.0,106.8 254.3,106.0 254.5,105.3 254.8,104.5 255.1,103.8 255.4,103.1 255.7,102.5 255.9,101.9 256.2,101.3 256.5,100.7 256.8,100.2 257.0,99.6 257.3,99.1 257.6,98.6 257.9,98.2 258.2,97.7 258.4,97.3 258.7,96.8 259.0,96.4 259.3,96.0 259.5,95.6 259.8,95.3 260.1,94.9 260.4,94.6 260.7,94.2 260.9,93.9 261.2,93.6 261.5,93.3 261.8,93.0 262.0,92.7 262.3,92.4 262.6,92.1 262.9,91.8 263.2,91.6 263.4,91.3 263.7,91.1 264.0,90.8 264.3,90.6 264.5,90.4 264.8,90.2 265.1,89.9 265.4,89.7 265.7,89.5 265.9,89.3 266.2,89.1 266.5,88.9 266.8,88.7 267.0,88.5 267.3,88.4 267.6,88.2 267.9,88.0 268.2,87.9 268.4,87.7 268.7,87.5 269.0,87.4 269.3,87.2 269.5,87.1 269.8,86.9 270.1,86.8 270.4,86.6 270.7,86.5 270.9,86.4 271.2,86.2 271.5,86.1 271.8,86.0 272.0,85.8 272.3,85.7 272.6,85.6 272.9,85.5 273.2,85.4 273.4,85.2 273.7,85.1 274.0,85.0 274.3,84.9 274.5,84.8 274.8,84.7 275.1,84.6 275.4,84.5 275.7,84.4 275.9,84.3 276.2,84.2 276.5,84.1 276.8,84.0 277.0,83.9 277.3,83.8 277.6,83.7 277.9,83.6 278.2,83.6 278.4,83.5 278.7,83.4 279.0,83.3 279.3,83.2 279.5,83.2 279.8,83.1 280.1,83.0 280.4,82.9 280.7,82.9 280.9,82.8 281.2,82.7 281.5,82.6 281.8,82.6 282.0,82.5 282.3,82.4 282.6,82.4 282.9,82.3 283.2,82.2 283.4,82.2 283.7,82.1 284.0,82.0 284.3,82.0 284.5,81.9 284.8,81.9 285.1,81.8 285.4,81.7 285.7,81.7 285.9,81.6 286.2,81.6 286.5,81.5 286.8,81.5 287.1,81.4 287.3,81.3 287.6,81.3 287.9,81.2 288.2,81.2 288.4,81.1 288.7,81.1 289.0,81.0 289.3,81.0 289.6,80.9 289.8,80.9 290.1,80.9 290.4,80.8 290.7,80.8 290.9,80.7 291.2,80.7 291.5,80.6 291.8,80.6 292.1,80.5 292.3,80.5 292.6,80.5 292.9,80.4 293.2,80.4 293.4,80.3 293.7,80.3 294.0,80.3 294.3,80.2 294.6,80.2 294.8,80.1 295.1,80.1 295.4,80.1 295.7,80.0 295.9,80.0 296.2,79.9 296.5,79.9 296.8,79.9 297.1,79.8 297.3,79.8 297.6,79.8 297.9,79.7 298.2,79.7 298.4,79.7 298.7,79.6 299.0,79.6 299.3,79.6 299.6,79.5 299.8,79.5 300.1,79.5 300.4,79.4 300.7,79.4 300.9,79.4 301.2,79.4 301.5,79.3 301.8,79.3 302.1,79.3 302.3,79.2 302.6,79.2 302.9,79.2 303.2,79.2 303.4,79.1 303.7,79.1 304.0,79.1 304.3,79.0 304.6,79.0 304.8,79.0 305.1,79.0 305.4,78.9 305.7,78.9 305.9,78.9 306.2,78.9 306.5,78.8 306.8,78.8 307.1,78.8 307.3,78.8 307.6,78.7 307.9,78.7 308.2,78.7 308.4,78.7 308.7,78.6 309.0,78.6\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/(1−x²)</text>"
  ],
  [
   "Numerator matching a radial denominator",
   "Radical derivative reversal",
   "math_mc-026",
   "For |x|<2, derivative of −√(4−x²) equals x/√(4−x²).",
   "Why is the primitive negative rather than positive?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Inner derivative −2x</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"107.5\" x2=\"309.0\" y2=\"107.5\" class=\"gridline\"/><text x=\"34.0\" y=\"111.5\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"41.5\" x2=\"309.0\" y2=\"41.5\" class=\"gridline\"/><text x=\"34.0\" y=\"45.5\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"49.3,122.3 50.4,118.7 51.5,115.8 52.6,113.3 53.7,111.2 54.8,109.3 56.0,107.7 57.1,106.2 58.2,104.9 59.3,103.7 60.4,102.6 61.5,101.6 62.6,100.7 63.7,99.8 64.8,99.0 65.9,98.2 67.0,97.5 68.1,96.8 69.2,96.2 70.3,95.6 71.4,95.0 72.6,94.5 73.7,94.0 74.8,93.5 75.9,93.0 77.0,92.5 78.1,92.1 79.2,91.7 80.3,91.3 81.4,90.9 82.5,90.5 83.6,90.2 84.7,89.8 85.8,89.5 86.9,89.1 88.1,88.8 89.2,88.5 90.3,88.2 91.4,87.9 92.5,87.6 93.6,87.3 94.7,87.0 95.8,86.8 96.9,86.5 98.0,86.3 99.1,86.0 100.2,85.8 101.3,85.5 102.4,85.3 103.5,85.1 104.7,84.8 105.8,84.6 106.9,84.4 108.0,84.2 109.1,84.0 110.2,83.8 111.3,83.6 112.4,83.3 113.5,83.2 114.6,83.0 115.7,82.8 116.8,82.6 117.9,82.4 119.0,82.2 120.2,82.0 121.3,81.8 122.4,81.7 123.5,81.5 124.6,81.3 125.7,81.1 126.8,81.0 127.9,80.8 129.0,80.6 130.1,80.5 131.2,80.3 132.3,80.1 133.4,80.0 134.5,79.8 135.7,79.7 136.8,79.5 137.9,79.3 139.0,79.2 140.1,79.0 141.2,78.9 142.3,78.7 143.4,78.6 144.5,78.4 145.6,78.3 146.7,78.1 147.8,78.0 148.9,77.9 150.0,77.7 151.1,77.6 152.3,77.4 153.4,77.3 154.5,77.1 155.6,77.0 156.7,76.8 157.8,76.7 158.9,76.6 160.0,76.4 161.1,76.3 162.2,76.1 163.3,76.0 164.4,75.9 165.5,75.7 166.6,75.6 167.8,75.5 168.9,75.3 170.0,75.2 171.1,75.0 172.2,74.9 173.3,74.8 174.4,74.6 175.5,74.5 176.6,74.4 177.7,74.2 178.8,74.1 179.9,74.0 181.0,73.8 182.1,73.7 183.2,73.5 184.4,73.4 185.5,73.3 186.6,73.1 187.7,73.0 188.8,72.9 189.9,72.7 191.0,72.6 192.1,72.4 193.2,72.3 194.3,72.2 195.4,72.0 196.5,71.9 197.6,71.7 198.7,71.6 199.9,71.4 201.0,71.3 202.1,71.1 203.2,71.0 204.3,70.9 205.4,70.7 206.5,70.6 207.6,70.4 208.7,70.3 209.8,70.1 210.9,70.0 212.0,69.8 213.1,69.7 214.2,69.5 215.3,69.3 216.5,69.2 217.6,69.0 218.7,68.9 219.8,68.7 220.9,68.5 222.0,68.4 223.1,68.2 224.2,68.0 225.3,67.9 226.4,67.7 227.5,67.5 228.6,67.3 229.7,67.2 230.8,67.0 232.0,66.8 233.1,66.6 234.2,66.4 235.3,66.2 236.4,66.0 237.5,65.8 238.6,65.7 239.7,65.4 240.8,65.2 241.9,65.0 243.0,64.8 244.1,64.6 245.2,64.4 246.3,64.2 247.5,63.9 248.6,63.7 249.7,63.5 250.8,63.2 251.9,63.0 253.0,62.7 254.1,62.5 255.2,62.2 256.3,62.0 257.4,61.7 258.5,61.4 259.6,61.1 260.7,60.8 261.8,60.5 262.9,60.2 264.1,59.9 265.2,59.5 266.3,59.2 267.4,58.8 268.5,58.5 269.6,58.1 270.7,57.7 271.8,57.3 272.9,56.9 274.0,56.5 275.1,56.0 276.2,55.5 277.3,55.0 278.4,54.5 279.6,54.0 280.7,53.4 281.8,52.8 282.9,52.2 284.0,51.5 285.1,50.8 286.2,50.0 287.3,49.2 288.4,48.3 289.5,47.4 290.6,46.4 291.7,45.3 292.8,44.1 293.9,42.8 295.0,41.3 296.2,39.7 297.3,37.8 298.4,35.7 299.5,33.2 300.6,30.3 301.7,26.7\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x/√(4−x²)</text><polyline points=\"42.0,74.5 43.1,78.8 44.2,80.5 45.3,81.8 46.5,82.9 47.6,83.9 48.7,84.8 49.8,85.6 50.9,86.3 52.0,87.0 53.1,87.7 54.2,88.3 55.3,88.9 56.5,89.4 57.6,90.0 58.7,90.5 59.8,91.0 60.9,91.4 62.0,91.9 63.1,92.3 64.2,92.7 65.4,93.1 66.5,93.5 67.6,93.9 68.7,94.3 69.8,94.7 70.9,95.0 72.0,95.4 73.2,95.7 74.3,96.0 75.4,96.3 76.5,96.6 77.6,96.9 78.7,97.2 79.8,97.5 80.9,97.8 82.1,98.1 83.2,98.3 84.3,98.6 85.4,98.8 86.5,99.1 87.6,99.3 88.7,99.6 89.8,99.8 91.0,100.0 92.1,100.3 93.2,100.5 94.3,100.7 95.4,100.9 96.5,101.1 97.6,101.3 98.7,101.5 99.8,101.7 101.0,101.9 102.1,102.1 103.2,102.2 104.3,102.4 105.4,102.6 106.5,102.8 107.6,102.9 108.8,103.1 109.9,103.2 111.0,103.4 112.1,103.5 113.2,103.7 114.3,103.8 115.4,104.0 116.5,104.1 117.6,104.2 118.8,104.4 119.9,104.5 121.0,104.6 122.1,104.7 123.2,104.9 124.3,105.0 125.4,105.1 126.5,105.2 127.7,105.3 128.8,105.4 129.9,105.5 131.0,105.6 132.1,105.7 133.2,105.8 134.3,105.9 135.4,106.0 136.6,106.1 137.7,106.1 138.8,106.2 139.9,106.3 141.0,106.4 142.1,106.5 143.2,106.5 144.4,106.6 145.5,106.7 146.6,106.7 147.7,106.8 148.8,106.8 149.9,106.9 151.0,106.9 152.1,107.0 153.2,107.0 154.4,107.1 155.5,107.1 156.6,107.2 157.7,107.2 158.8,107.2 159.9,107.3 161.0,107.3 162.2,107.3 163.3,107.4 164.4,107.4 165.5,107.4 166.6,107.4 167.7,107.4 168.8,107.5 169.9,107.5 171.1,107.5 172.2,107.5 173.3,107.5 174.4,107.5 175.5,107.5 176.6,107.5 177.7,107.5 178.8,107.5 180.0,107.5 181.1,107.5 182.2,107.5 183.3,107.4 184.4,107.4 185.5,107.4 186.6,107.4 187.7,107.4 188.9,107.3 190.0,107.3 191.1,107.3 192.2,107.2 193.3,107.2 194.4,107.2 195.5,107.1 196.6,107.1 197.8,107.0 198.9,107.0 200.0,106.9 201.1,106.9 202.2,106.8 203.3,106.8 204.4,106.7 205.5,106.7 206.7,106.6 207.8,106.5 208.9,106.5 210.0,106.4 211.1,106.3 212.2,106.2 213.3,106.1 214.4,106.1 215.6,106.0 216.7,105.9 217.8,105.8 218.9,105.7 220.0,105.6 221.1,105.5 222.2,105.4 223.3,105.3 224.5,105.2 225.6,105.1 226.7,105.0 227.8,104.9 228.9,104.7 230.0,104.6 231.1,104.5 232.2,104.4 233.3,104.2 234.5,104.1 235.6,104.0 236.7,103.8 237.8,103.7 238.9,103.5 240.0,103.4 241.1,103.2 242.2,103.1 243.4,102.9 244.5,102.8 245.6,102.6 246.7,102.4 247.8,102.2 248.9,102.1 250.0,101.9 251.2,101.7 252.3,101.5 253.4,101.3 254.5,101.1 255.6,100.9 256.7,100.7 257.8,100.5 258.9,100.3 260.0,100.0 261.2,99.8 262.3,99.6 263.4,99.3 264.5,99.1 265.6,98.8 266.7,98.6 267.8,98.3 268.9,98.1 270.1,97.8 271.2,97.5 272.3,97.2 273.4,96.9 274.5,96.6 275.6,96.3 276.7,96.0 277.9,95.7 279.0,95.4 280.1,95.0 281.2,94.7 282.3,94.3 283.4,93.9 284.5,93.5 285.6,93.1 286.8,92.7 287.9,92.3 289.0,91.9 290.1,91.4 291.2,91.0 292.3,90.5 293.4,90.0 294.5,89.4 295.6,88.9 296.8,88.3 297.9,87.7 299.0,87.0 300.1,86.3 301.2,85.6 302.3,84.8 303.4,83.9 304.6,82.9 305.7,81.8 306.8,80.5 307.9,78.8 309.0,74.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">−√(4−x²)</text>"
  ],
  [
   "Reciprocal trigonometric sum rationalizing",
   "Half-angle avoids a difficult reciprocal",
   "math_mc-027",
   "The derivative of tan(x/2) equals 1/(1+cos x), with poles at odd multiples of π.",
   "Which half-angle identity gives this primitive?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Derivative sec²/2</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−π</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−π/2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"58.0\" x2=\"309.0\" y2=\"58.0\" class=\"gridline\"/><text x=\"34.0\" y=\"62.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"78.7,27.5 79.9,30.1 81.0,32.4 82.1,34.5 83.2,36.5 84.3,38.3 85.4,40.0 86.5,41.5 87.6,43.0 88.8,44.3 89.9,45.6 91.0,46.7 92.1,47.8 93.2,48.8 94.3,49.8 95.4,50.6 96.5,51.5 97.6,52.3 98.8,53.0 99.9,53.7 101.0,54.3 102.1,55.0 103.2,55.5 104.3,56.1 105.4,56.6 106.5,57.1 107.7,57.6 108.8,58.0 109.9,58.4 111.0,58.8 112.1,59.2 113.2,59.6 114.3,59.9 115.4,60.2 116.6,60.5 117.7,60.8 118.8,61.1 119.9,61.4 121.0,61.7 122.1,61.9 123.2,62.1 124.3,62.4 125.5,62.6 126.6,62.8 127.7,63.0 128.8,63.2 129.9,63.3 131.0,63.5 132.1,63.7 133.2,63.8 134.4,64.0 135.5,64.1 136.6,64.2 137.7,64.4 138.8,64.5 139.9,64.6 141.0,64.7 142.1,64.8 143.2,64.9 144.4,65.0 145.5,65.1 146.6,65.2 147.7,65.3 148.8,65.4 149.9,65.5 151.0,65.5 152.1,65.6 153.3,65.7 154.4,65.7 155.5,65.8 156.6,65.8 157.7,65.9 158.8,65.9 159.9,66.0 161.0,66.0 162.2,66.0 163.3,66.1 164.4,66.1 165.5,66.1 166.6,66.2 167.7,66.2 168.8,66.2 169.9,66.2 171.1,66.2 172.2,66.2 173.3,66.2 174.4,66.2 175.5,66.2 176.6,66.2 177.7,66.2 178.8,66.2 179.9,66.2 181.1,66.2 182.2,66.2 183.3,66.2 184.4,66.2 185.5,66.1 186.6,66.1 187.7,66.1 188.8,66.0 190.0,66.0 191.1,66.0 192.2,65.9 193.3,65.9 194.4,65.8 195.5,65.8 196.6,65.7 197.7,65.7 198.9,65.6 200.0,65.5 201.1,65.5 202.2,65.4 203.3,65.3 204.4,65.2 205.5,65.1 206.6,65.0 207.8,64.9 208.9,64.8 210.0,64.7 211.1,64.6 212.2,64.5 213.3,64.4 214.4,64.2 215.5,64.1 216.6,64.0 217.8,63.8 218.9,63.7 220.0,63.5 221.1,63.3 222.2,63.2 223.3,63.0 224.4,62.8 225.5,62.6 226.7,62.4 227.8,62.1 228.9,61.9 230.0,61.7 231.1,61.4 232.2,61.1 233.3,60.8 234.4,60.5 235.6,60.2 236.7,59.9 237.8,59.6 238.9,59.2 240.0,58.8 241.1,58.4 242.2,58.0 243.3,57.6 244.5,57.1 245.6,56.6 246.7,56.1 247.8,55.5 248.9,55.0 250.0,54.3 251.1,53.7 252.2,53.0 253.4,52.3 254.5,51.5 255.6,50.6 256.7,49.8 257.8,48.8 258.9,47.8 260.0,46.7 261.1,45.6 262.2,44.3 263.4,43.0 264.5,41.5 265.6,40.0 266.7,38.3 267.8,36.5 268.9,34.5 270.0,32.4 271.1,30.1 272.3,27.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/(1+cos x)</text><polyline points=\"69.8,123.0 71.0,121.0 72.1,119.2 73.2,117.4 74.3,115.8 75.4,114.3 76.5,112.9 77.6,111.5 78.7,110.3 79.9,109.1 81.0,107.9 82.1,106.9 83.2,105.8 84.3,104.9 85.4,103.9 86.5,103.1 87.6,102.2 88.8,101.4 89.9,100.6 91.0,99.9 92.1,99.2 93.2,98.5 94.3,97.8 95.4,97.2 96.5,96.6 97.6,96.0 98.8,95.4 99.9,94.9 101.0,94.3 102.1,93.8 103.2,93.3 104.3,92.8 105.4,92.3 106.5,91.9 107.7,91.4 108.8,91.0 109.9,90.6 111.0,90.2 112.1,89.7 113.2,89.3 114.3,89.0 115.4,88.6 116.6,88.2 117.7,87.9 118.8,87.5 119.9,87.2 121.0,86.8 122.1,86.5 123.2,86.2 124.3,85.8 125.5,85.5 126.6,85.2 127.7,84.9 128.8,84.6 129.9,84.3 131.0,84.0 132.1,83.7 133.2,83.5 134.4,83.2 135.5,82.9 136.6,82.6 137.7,82.4 138.8,82.1 139.9,81.8 141.0,81.6 142.1,81.3 143.2,81.1 144.4,80.8 145.5,80.6 146.6,80.3 147.7,80.1 148.8,79.9 149.9,79.6 151.0,79.4 152.1,79.2 153.3,78.9 154.4,78.7 155.5,78.5 156.6,78.2 157.7,78.0 158.8,77.8 159.9,77.6 161.0,77.3 162.2,77.1 163.3,76.9 164.4,76.7 165.5,76.5 166.6,76.2 167.7,76.0 168.8,75.8 169.9,75.6 171.1,75.4 172.2,75.1 173.3,74.9 174.4,74.7 175.5,74.5 176.6,74.3 177.7,74.1 178.8,73.9 179.9,73.6 181.1,73.4 182.2,73.2 183.3,73.0 184.4,72.8 185.5,72.5 186.6,72.3 187.7,72.1 188.8,71.9 190.0,71.7 191.1,71.4 192.2,71.2 193.3,71.0 194.4,70.8 195.5,70.5 196.6,70.3 197.7,70.1 198.9,69.8 200.0,69.6 201.1,69.4 202.2,69.1 203.3,68.9 204.4,68.7 205.5,68.4 206.6,68.2 207.8,67.9 208.9,67.7 210.0,67.4 211.1,67.2 212.2,66.9 213.3,66.6 214.4,66.4 215.5,66.1 216.6,65.8 217.8,65.5 218.9,65.3 220.0,65.0 221.1,64.7 222.2,64.4 223.3,64.1 224.4,63.8 225.5,63.5 226.7,63.2 227.8,62.8 228.9,62.5 230.0,62.2 231.1,61.8 232.2,61.5 233.3,61.1 234.4,60.8 235.6,60.4 236.7,60.0 237.8,59.7 238.9,59.3 240.0,58.8 241.1,58.4 242.2,58.0 243.3,57.6 244.5,57.1 245.6,56.7 246.7,56.2 247.8,55.7 248.9,55.2 250.0,54.7 251.1,54.1 252.2,53.6 253.4,53.0 254.5,52.4 255.6,51.8 256.7,51.2 257.8,50.5 258.9,49.8 260.0,49.1 261.1,48.4 262.2,47.6 263.4,46.8 264.5,45.9 265.6,45.1 266.7,44.1 267.8,43.2 268.9,42.1 270.0,41.1 271.1,39.9 272.3,38.7 273.4,37.5 274.5,36.1 275.6,34.7 276.7,33.2 277.8,31.6 278.9,29.8 280.0,28.0 281.2,26.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">tan(x/2)</text>"
  ],
  [
   "Inverse cosine antiderivative",
   "Inverse cosine area primitive",
   "math_mc-028",
   "For −1≤x≤1, F=x arccos x−√(1−x²), whose derivative is arccos x in the interior.",
   "What sign precedes the square-root term?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">By parts cancels radical</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−0.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"89.5\" x2=\"309.0\" y2=\"89.5\" class=\"gridline\"/><text x=\"34.0\" y=\"93.5\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"59.5\" x2=\"309.0\" y2=\"59.5\" class=\"gridline\"/><text x=\"34.0\" y=\"63.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,27.4 43.1,29.3 44.2,30.1 45.3,30.7 46.5,31.3 47.6,31.7 48.7,32.1 49.8,32.5 50.9,32.9 52.0,33.2 53.1,33.5 54.2,33.8 55.3,34.1 56.5,34.4 57.6,34.7 58.7,35.0 59.8,35.2 60.9,35.5 62.0,35.7 63.1,35.9 64.2,36.2 65.4,36.4 66.5,36.6 67.6,36.8 68.7,37.0 69.8,37.2 70.9,37.4 72.0,37.6 73.2,37.8 74.3,38.0 75.4,38.2 76.5,38.4 77.6,38.6 78.7,38.8 79.8,39.0 80.9,39.1 82.1,39.3 83.2,39.5 84.3,39.7 85.4,39.8 86.5,40.0 87.6,40.2 88.7,40.3 89.8,40.5 91.0,40.7 92.1,40.8 93.2,41.0 94.3,41.1 95.4,41.3 96.5,41.4 97.6,41.6 98.7,41.7 99.8,41.9 101.0,42.1 102.1,42.2 103.2,42.4 104.3,42.5 105.4,42.6 106.5,42.8 107.6,42.9 108.8,43.1 109.9,43.2 111.0,43.4 112.1,43.5 113.2,43.7 114.3,43.8 115.4,43.9 116.5,44.1 117.6,44.2 118.8,44.4 119.9,44.5 121.0,44.6 122.1,44.8 123.2,44.9 124.3,45.0 125.4,45.2 126.5,45.3 127.7,45.4 128.8,45.6 129.9,45.7 131.0,45.8 132.1,46.0 133.2,46.1 134.3,46.2 135.4,46.4 136.6,46.5 137.7,46.6 138.8,46.8 139.9,46.9 141.0,47.0 142.1,47.1 143.2,47.3 144.4,47.4 145.5,47.5 146.6,47.7 147.7,47.8 148.8,47.9 149.9,48.0 151.0,48.2 152.1,48.3 153.2,48.4 154.4,48.6 155.5,48.7 156.6,48.8 157.7,48.9 158.8,49.1 159.9,49.2 161.0,49.3 162.2,49.4 163.3,49.6 164.4,49.7 165.5,49.8 166.6,49.9 167.7,50.1 168.8,50.2 169.9,50.3 171.1,50.4 172.2,50.6 173.3,50.7 174.4,50.8 175.5,50.9 176.6,51.1 177.7,51.2 178.8,51.3 180.0,51.4 181.1,51.6 182.2,51.7 183.3,51.8 184.4,51.9 185.5,52.1 186.6,52.2 187.7,52.3 188.9,52.4 190.0,52.6 191.1,52.7 192.2,52.8 193.3,52.9 194.4,53.1 195.5,53.2 196.6,53.3 197.8,53.4 198.9,53.6 200.0,53.7 201.1,53.8 202.2,54.0 203.3,54.1 204.4,54.2 205.5,54.3 206.7,54.5 207.8,54.6 208.9,54.7 210.0,54.9 211.1,55.0 212.2,55.1 213.3,55.2 214.4,55.4 215.6,55.5 216.7,55.6 217.8,55.8 218.9,55.9 220.0,56.0 221.1,56.2 222.2,56.3 223.3,56.4 224.5,56.6 225.6,56.7 226.7,56.8 227.8,57.0 228.9,57.1 230.0,57.2 231.1,57.4 232.2,57.5 233.3,57.7 234.5,57.8 235.6,57.9 236.7,58.1 237.8,58.2 238.9,58.4 240.0,58.5 241.1,58.6 242.2,58.8 243.4,58.9 244.5,59.1 245.6,59.2 246.7,59.4 247.8,59.5 248.9,59.7 250.0,59.8 251.2,60.0 252.3,60.1 253.4,60.3 254.5,60.4 255.6,60.6 256.7,60.7 257.8,60.9 258.9,61.1 260.0,61.2 261.2,61.4 262.3,61.6 263.4,61.7 264.5,61.9 265.6,62.1 266.7,62.2 267.8,62.4 268.9,62.6 270.1,62.7 271.2,62.9 272.3,63.1 273.4,63.3 274.5,63.5 275.6,63.7 276.7,63.8 277.9,64.0 279.0,64.2 280.1,64.4 281.2,64.6 282.3,64.8 283.4,65.1 284.5,65.3 285.6,65.5 286.8,65.7 287.9,65.9 289.0,66.2 290.1,66.4 291.2,66.7 292.3,66.9 293.4,67.2 294.5,67.5 295.6,67.7 296.8,68.0 297.9,68.3 299.0,68.7 300.1,69.0 301.2,69.4 302.3,69.7 303.4,70.2 304.6,70.6 305.7,71.1 306.8,71.8 307.9,72.6 309.0,74.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">arccos x</text><polyline points=\"42.0,121.6 43.1,121.2 44.2,120.9 45.3,120.5 46.5,120.1 47.6,119.8 48.7,119.4 49.8,119.1 50.9,118.7 52.0,118.4 53.1,118.0 54.2,117.7 55.3,117.4 56.5,117.0 57.6,116.7 58.7,116.4 59.8,116.0 60.9,115.7 62.0,115.4 63.1,115.1 64.2,114.7 65.4,114.4 66.5,114.1 67.6,113.8 68.7,113.5 69.8,113.2 70.9,112.9 72.0,112.5 73.2,112.2 74.3,111.9 75.4,111.6 76.5,111.3 77.6,111.0 78.7,110.7 79.8,110.4 80.9,110.1 82.1,109.8 83.2,109.6 84.3,109.3 85.4,109.0 86.5,108.7 87.6,108.4 88.7,108.1 89.8,107.8 91.0,107.5 92.1,107.3 93.2,107.0 94.3,106.7 95.4,106.4 96.5,106.2 97.6,105.9 98.7,105.6 99.8,105.3 101.0,105.1 102.1,104.8 103.2,104.5 104.3,104.3 105.4,104.0 106.5,103.7 107.6,103.5 108.8,103.2 109.9,102.9 111.0,102.7 112.1,102.4 113.2,102.2 114.3,101.9 115.4,101.6 116.5,101.4 117.6,101.1 118.8,100.9 119.9,100.6 121.0,100.4 122.1,100.1 123.2,99.9 124.3,99.6 125.4,99.4 126.5,99.2 127.7,98.9 128.8,98.7 129.9,98.4 131.0,98.2 132.1,98.0 133.2,97.7 134.3,97.5 135.4,97.2 136.6,97.0 137.7,96.8 138.8,96.6 139.9,96.3 141.0,96.1 142.1,95.9 143.2,95.6 144.4,95.4 145.5,95.2 146.6,95.0 147.7,94.7 148.8,94.5 149.9,94.3 151.0,94.1 152.1,93.9 153.2,93.6 154.4,93.4 155.5,93.2 156.6,93.0 157.7,92.8 158.8,92.6 159.9,92.4 161.0,92.1 162.2,91.9 163.3,91.7 164.4,91.5 165.5,91.3 166.6,91.1 167.7,90.9 168.8,90.7 169.9,90.5 171.1,90.3 172.2,90.1 173.3,89.9 174.4,89.7 175.5,89.5 176.6,89.3 177.7,89.1 178.8,88.9 180.0,88.7 181.1,88.5 182.2,88.3 183.3,88.2 184.4,88.0 185.5,87.8 186.6,87.6 187.7,87.4 188.9,87.2 190.0,87.0 191.1,86.9 192.2,86.7 193.3,86.5 194.4,86.3 195.5,86.1 196.6,86.0 197.8,85.8 198.9,85.6 200.0,85.4 201.1,85.3 202.2,85.1 203.3,84.9 204.4,84.7 205.5,84.6 206.7,84.4 207.8,84.2 208.9,84.1 210.0,83.9 211.1,83.8 212.2,83.6 213.3,83.4 214.4,83.3 215.6,83.1 216.7,83.0 217.8,82.8 218.9,82.6 220.0,82.5 221.1,82.3 222.2,82.2 223.3,82.0 224.5,81.9 225.6,81.7 226.7,81.6 227.8,81.4 228.9,81.3 230.0,81.1 231.1,81.0 232.2,80.9 233.3,80.7 234.5,80.6 235.6,80.4 236.7,80.3 237.8,80.2 238.9,80.0 240.0,79.9 241.1,79.8 242.2,79.6 243.4,79.5 244.5,79.4 245.6,79.2 246.7,79.1 247.8,79.0 248.9,78.9 250.0,78.7 251.2,78.6 252.3,78.5 253.4,78.4 254.5,78.3 255.6,78.2 256.7,78.0 257.8,77.9 258.9,77.8 260.0,77.7 261.2,77.6 262.3,77.5 263.4,77.4 264.5,77.3 265.6,77.2 266.7,77.1 267.8,77.0 268.9,76.9 270.1,76.8 271.2,76.7 272.3,76.6 273.4,76.5 274.5,76.4 275.6,76.3 276.7,76.2 277.9,76.1 279.0,76.0 280.1,75.9 281.2,75.9 282.3,75.8 283.4,75.7 284.5,75.6 285.6,75.5 286.8,75.5 287.9,75.4 289.0,75.3 290.1,75.3 291.2,75.2 292.3,75.1 293.4,75.1 294.5,75.0 295.6,74.9 296.8,74.9 297.9,74.8 299.0,74.8 300.1,74.7 301.2,74.7 302.3,74.7 303.4,74.6 304.6,74.6 305.7,74.6 306.8,74.5 307.9,74.5 309.0,74.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">F(x)</text>"
  ]
 ],
 "Integration techniques": [
  [
   "Improper rational function polynomial division",
   "Polynomial quotient and remainder",
   "math_mc-029",
   "(x²+2x+2)/(x+1)=x+1+1/(x+1). The rational curve approaches the dashed slanted line away from the pole.",
   "What should be done before partial fractions?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Divide first</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−4</text><line x1=\"118.3\" y1=\"25.0\" x2=\"118.3\" y2=\"124.0\" class=\"gridline\"/><text x=\"118.3\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"156.4\" y1=\"25.0\" x2=\"156.4\" y2=\"124.0\" class=\"gridline\"/><text x=\"156.4\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"194.6\" y1=\"25.0\" x2=\"194.6\" y2=\"124.0\" class=\"gridline\"/><text x=\"194.6\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"270.9\" y1=\"25.0\" x2=\"270.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"270.9\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−4</text><line x1=\"42.0\" y1=\"102.0\" x2=\"309.0\" y2=\"102.0\" class=\"gridline\"/><text x=\"34.0\" y=\"106.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"80.0\" x2=\"309.0\" y2=\"80.0\" class=\"gridline\"/><text x=\"34.0\" y=\"84.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"58.0\" x2=\"309.0\" y2=\"58.0\" class=\"gridline\"/><text x=\"34.0\" y=\"62.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"36.0\" x2=\"309.0\" y2=\"36.0\" class=\"gridline\"/><text x=\"34.0\" y=\"40.0\" text-anchor=\"end\">4</text><line x1=\"156.4\" y1=\"25.0\" x2=\"156.4\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"194.6\" y1=\"25.0\" x2=\"194.6\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"80.0\" x2=\"309.0\" y2=\"80.0\"/><polyline points=\"42.0,116.7 42.5,116.5 43.0,116.4 43.4,116.3 43.9,116.2 44.4,116.1 44.9,115.9 45.3,115.8 45.8,115.7 46.3,115.6 46.8,115.5 47.2,115.3 47.7,115.2 48.2,115.1 48.7,115.0 49.1,114.8 49.6,114.7 50.1,114.6 50.6,114.5 51.1,114.4 51.5,114.3 52.0,114.1 52.5,114.0 53.0,113.9 53.4,113.8 53.9,113.7 54.4,113.5 54.9,113.4 55.3,113.3 55.8,113.2 56.3,113.1 56.8,112.9 57.3,112.8 57.7,112.7 58.2,112.6 58.7,112.5 59.2,112.4 59.6,112.2 60.1,112.1 60.6,112.0 61.1,111.9 61.5,111.8 62.0,111.7 62.5,111.6 63.0,111.4 63.4,111.3 63.9,111.2 64.4,111.1 64.9,111.0 65.4,110.9 65.8,110.8 66.3,110.6 66.8,110.5 67.3,110.4 67.7,110.3 68.2,110.2 68.7,110.1 69.2,110.0 69.6,109.9 70.1,109.8 70.6,109.6 71.1,109.5 71.6,109.4 72.0,109.3 72.5,109.2 73.0,109.1 73.5,109.0 73.9,108.9 74.4,108.8 74.9,108.7 75.4,108.6 75.8,108.4 76.3,108.3 76.8,108.2 77.3,108.1 77.7,108.0 78.2,107.9 78.7,107.8 79.2,107.7 79.7,107.6 80.1,107.5 80.6,107.4 81.1,107.3 81.6,107.2 82.0,107.1 82.5,107.0 83.0,106.9 83.5,106.8 83.9,106.7 84.4,106.6 84.9,106.5 85.4,106.4 85.8,106.3 86.3,106.2 86.8,106.1 87.3,106.0 87.8,105.9 88.2,105.8 88.7,105.7 89.2,105.6 89.7,105.5 90.1,105.4 90.6,105.4 91.1,105.3 91.6,105.2 92.0,105.1 92.5,105.0 93.0,104.9 93.5,104.8 94.0,104.7 94.4,104.6 94.9,104.6 95.4,104.5 95.9,104.4 96.3,104.3 96.8,104.2 97.3,104.1 97.8,104.1 98.2,104.0 98.7,103.9 99.2,103.8 99.7,103.8 100.1,103.7 100.6,103.6 101.1,103.5 101.6,103.5 102.1,103.4 102.5,103.3 103.0,103.3 103.5,103.2 104.0,103.1 104.4,103.1 104.9,103.0 105.4,102.9 105.9,102.9 106.3,102.8 106.8,102.8 107.3,102.7 107.8,102.7 108.3,102.6 108.7,102.6 109.2,102.5 109.7,102.5 110.2,102.4 110.6,102.4 111.1,102.3 111.6,102.3 112.1,102.3 112.5,102.2 113.0,102.2 113.5,102.2 114.0,102.1 114.4,102.1 114.9,102.1 115.4,102.1 115.9,102.0 116.4,102.0 116.8,102.0 117.3,102.0 117.8,102.0 118.3,102.0 118.7,102.0 119.2,102.0 119.7,102.0 120.2,102.0 120.6,102.0 121.1,102.1 121.6,102.1 122.1,102.1 122.5,102.2 123.0,102.2 123.5,102.2 124.0,102.3 124.5,102.3 124.9,102.4 125.4,102.5 125.9,102.5 126.4,102.6 126.8,102.7 127.3,102.8 127.8,102.9 128.3,103.0 128.7,103.1 129.2,103.3 129.7,103.4 130.2,103.6 130.7,103.7 131.1,103.9 131.6,104.1 132.1,104.3 132.6,104.5 133.0,104.7 133.5,104.9 134.0,105.2 134.5,105.4 134.9,105.7 135.4,106.0 135.9,106.4 136.4,106.7 136.8,107.1 137.3,107.5 137.8,107.9 138.3,108.4 138.8,108.8 139.2,109.4 139.7,109.9 140.2,110.5 140.7,111.2 141.1,111.9 141.6,112.6 142.1,113.4 142.6,114.3 143.0,115.2 143.5,116.2 144.0,117.3 144.5,118.5 145.0,119.9 145.4,121.3 145.9,122.9\"/><polyline points=\"164.7,27.1 165.4,30.5 166.0,33.4 166.6,36.0 167.3,38.2 167.9,40.1 168.5,41.9 169.2,43.4 169.8,44.8 170.4,46.0 171.1,47.1 171.7,48.2 172.4,49.1 173.0,49.9 173.6,50.6 174.3,51.3 174.9,52.0 175.5,52.5 176.2,53.1 176.8,53.5 177.4,54.0 178.1,54.4 178.7,54.7 179.3,55.1 180.0,55.4 180.6,55.7 181.3,55.9 181.9,56.2 182.5,56.4 183.2,56.6 183.8,56.8 184.4,56.9 185.1,57.1 185.7,57.2 186.3,57.3 187.0,57.5 187.6,57.6 188.2,57.6 188.9,57.7 189.5,57.8 190.2,57.8 190.8,57.9 191.4,57.9 192.1,57.9 192.7,58.0 193.3,58.0 194.0,58.0 194.6,58.0 195.2,58.0 195.9,58.0 196.5,58.0 197.1,58.0 197.8,57.9 198.4,57.9 199.0,57.9 199.7,57.8 200.3,57.8 201.0,57.7 201.6,57.7 202.2,57.6 202.9,57.6 203.5,57.5 204.1,57.4 204.8,57.4 205.4,57.3 206.0,57.2 206.7,57.2 207.3,57.1 207.9,57.0 208.6,56.9 209.2,56.8 209.9,56.7 210.5,56.6 211.1,56.6 211.8,56.5 212.4,56.4 213.0,56.3 213.7,56.2 214.3,56.1 214.9,56.0 215.6,55.8 216.2,55.7 216.8,55.6 217.5,55.5 218.1,55.4 218.8,55.3 219.4,55.2 220.0,55.1 220.7,54.9 221.3,54.8 221.9,54.7 222.6,54.6 223.2,54.5 223.8,54.3 224.5,54.2 225.1,54.1 225.7,54.0 226.4,53.8 227.0,53.7 227.6,53.6 228.3,53.4 228.9,53.3 229.6,53.2 230.2,53.0 230.8,52.9 231.5,52.8 232.1,52.6 232.7,52.5 233.4,52.4 234.0,52.2 234.6,52.1 235.3,51.9 235.9,51.8 236.5,51.7 237.2,51.5 237.8,51.4 238.5,51.2 239.1,51.1 239.7,50.9 240.4,50.8 241.0,50.7 241.6,50.5 242.3,50.4 242.9,50.2 243.5,50.1 244.2,49.9 244.8,49.8 245.4,49.6 246.1,49.5 246.7,49.3 247.4,49.2 248.0,49.0 248.6,48.9 249.3,48.7 249.9,48.6 250.5,48.4 251.2,48.3 251.8,48.1 252.4,47.9 253.1,47.8 253.7,47.6 254.3,47.5 255.0,47.3 255.6,47.2 256.2,47.0 256.9,46.9 257.5,46.7 258.2,46.5 258.8,46.4 259.4,46.2 260.1,46.1 260.7,45.9 261.3,45.7 262.0,45.6 262.6,45.4 263.2,45.3 263.9,45.1 264.5,44.9 265.1,44.8 265.8,44.6 266.4,44.5 267.1,44.3 267.7,44.1 268.3,44.0 269.0,43.8 269.6,43.7 270.2,43.5 270.9,43.3 271.5,43.2 272.1,43.0 272.8,42.8 273.4,42.7 274.0,42.5 274.7,42.3 275.3,42.2 276.0,42.0 276.6,41.9 277.2,41.7 277.9,41.5 278.5,41.4 279.1,41.2 279.8,41.0 280.4,40.9 281.0,40.7 281.7,40.5 282.3,40.4 282.9,40.2 283.6,40.0 284.2,39.9 284.8,39.7 285.5,39.5 286.1,39.4 286.8,39.2 287.4,39.0 288.0,38.9 288.7,38.7 289.3,38.5 289.9,38.4 290.6,38.2 291.2,38.0 291.8,37.9 292.5,37.7 293.1,37.5 293.7,37.3 294.4,37.2 295.0,37.0 295.7,36.8 296.3,36.7 296.9,36.5 297.6,36.3 298.2,36.2 298.8,36.0 299.5,35.8 300.1,35.6 300.7,35.5 301.4,35.3 302.0,35.1 302.6,35.0 303.3,34.8 303.9,34.6 304.6,34.5 305.2,34.3 305.8,34.1 306.5,33.9 307.1,33.8 307.7,33.6 308.4,33.4 309.0,33.2\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">rational</text><polyline points=\"42.0,113.0 43.1,112.7 44.2,112.4 45.3,112.0 46.5,111.7 47.6,111.4 48.7,111.1 49.8,110.8 50.9,110.4 52.0,110.1 53.1,109.8 54.2,109.5 55.4,109.2 56.5,108.8 57.6,108.5 58.7,108.2 59.8,107.9 60.9,107.5 62.0,107.2 63.1,106.9 64.2,106.6 65.4,106.3 66.5,105.9 67.6,105.6 68.7,105.3 69.8,105.0 70.9,104.7 72.0,104.3 73.1,104.0 74.3,103.7 75.4,103.4 76.5,103.1 77.6,102.7 78.7,102.4 79.8,102.1 80.9,101.8 82.0,101.5 83.2,101.1 84.3,100.8 85.4,100.5 86.5,100.2 87.6,99.8 88.7,99.5 89.8,99.2 90.9,98.9 92.1,98.6 93.2,98.2 94.3,97.9 95.4,97.6 96.5,97.3 97.6,97.0 98.7,96.6 99.8,96.3 101.0,96.0 102.1,95.7 103.2,95.4 104.3,95.0 105.4,94.7 106.5,94.4 107.6,94.1 108.8,93.8 109.9,93.4 111.0,93.1 112.1,92.8 113.2,92.5 114.3,92.1 115.4,91.8 116.5,91.5 117.6,91.2 118.8,90.9 119.9,90.5 121.0,90.2 122.1,89.9 123.2,89.6 124.3,89.3 125.4,88.9 126.6,88.6 127.7,88.3 128.8,88.0 129.9,87.7 131.0,87.3 132.1,87.0 133.2,86.7 134.3,86.4 135.4,86.0 136.6,85.7 137.7,85.4 138.8,85.1 139.9,84.8 141.0,84.4 142.1,84.1 143.2,83.8 144.3,83.5 145.5,83.2 146.6,82.8 147.7,82.5 148.8,82.2 149.9,81.9 151.0,81.6 152.1,81.2 153.2,80.9 154.4,80.6 155.5,80.3 156.6,80.0 157.7,79.6 158.8,79.3 159.9,79.0 161.0,78.7 162.2,78.3 163.3,78.0 164.4,77.7 165.5,77.4 166.6,77.1 167.7,76.7 168.8,76.4 169.9,76.1 171.1,75.8 172.2,75.5 173.3,75.1 174.4,74.8 175.5,74.5 176.6,74.2 177.7,73.9 178.8,73.5 180.0,73.2 181.1,72.9 182.2,72.6 183.3,72.3 184.4,71.9 185.5,71.6 186.6,71.3 187.7,71.0 188.9,70.7 190.0,70.3 191.1,70.0 192.2,69.7 193.3,69.4 194.4,69.0 195.5,68.7 196.6,68.4 197.7,68.1 198.9,67.8 200.0,67.4 201.1,67.1 202.2,66.8 203.3,66.5 204.4,66.2 205.5,65.8 206.6,65.5 207.8,65.2 208.9,64.9 210.0,64.6 211.1,64.2 212.2,63.9 213.3,63.6 214.4,63.3 215.6,62.9 216.7,62.6 217.8,62.3 218.9,62.0 220.0,61.7 221.1,61.3 222.2,61.0 223.3,60.7 224.5,60.4 225.6,60.1 226.7,59.7 227.8,59.4 228.9,59.1 230.0,58.8 231.1,58.5 232.2,58.1 233.3,57.8 234.5,57.5 235.6,57.2 236.7,56.9 237.8,56.5 238.9,56.2 240.0,55.9 241.1,55.6 242.2,55.2 243.4,54.9 244.5,54.6 245.6,54.3 246.7,54.0 247.8,53.6 248.9,53.3 250.0,53.0 251.2,52.7 252.3,52.4 253.4,52.0 254.5,51.7 255.6,51.4 256.7,51.1 257.8,50.8 258.9,50.4 260.0,50.1 261.2,49.8 262.3,49.5 263.4,49.2 264.5,48.8 265.6,48.5 266.7,48.2 267.8,47.9 268.9,47.5 270.1,47.2 271.2,46.9 272.3,46.6 273.4,46.3 274.5,45.9 275.6,45.6 276.7,45.3 277.9,45.0 279.0,44.7 280.1,44.3 281.2,44.0 282.3,43.7 283.4,43.4 284.5,43.1 285.6,42.7 286.8,42.4 287.9,42.1 289.0,41.8 290.1,41.5 291.2,41.1 292.3,40.8 293.4,40.5 294.5,40.2 295.6,39.8 296.8,39.5 297.9,39.2 299.0,38.9 300.1,38.6 301.2,38.2 302.3,37.9 303.4,37.6 304.6,37.3 305.7,37.0 306.8,36.6 307.9,36.3 309.0,36.0\" class=\"accent-dash\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent-dash\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">quotient</text>"
  ],
  [
   "Linear repeated factor decomposition",
   "A repeated pole differs from a simple pole",
   "math_mc-030",
   "1/(x−1) changes sign across x=1; 1/(x−1)² stays positive. Each repeated power needs its own partial-fraction term.",
   "Which missing denominator term would break a decomposition?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Distinct pole powers</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"95.7\" x2=\"309.0\" y2=\"95.7\" class=\"gridline\"/><text x=\"34.0\" y=\"99.7\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"81.6\" x2=\"309.0\" y2=\"81.6\" class=\"gridline\"/><text x=\"34.0\" y=\"85.6\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"67.4\" x2=\"309.0\" y2=\"67.4\" class=\"gridline\"/><text x=\"34.0\" y=\"71.4\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"39.1\" x2=\"309.0\" y2=\"39.1\" class=\"gridline\"/><text x=\"34.0\" y=\"43.1\" text-anchor=\"end\">3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"81.6\" x2=\"309.0\" y2=\"81.6\"/><polyline points=\"42.0,88.6 42.6,88.7 43.1,88.7 43.7,88.7 44.2,88.8 44.8,88.8 45.3,88.8 45.9,88.9 46.4,88.9 47.0,88.9 47.6,89.0 48.1,89.0 48.7,89.0 49.2,89.0 49.8,89.1 50.3,89.1 50.9,89.1 51.5,89.2 52.0,89.2 52.6,89.3 53.1,89.3 53.7,89.3 54.2,89.4 54.8,89.4 55.3,89.4 55.9,89.5 56.5,89.5 57.0,89.5 57.6,89.6 58.1,89.6 58.7,89.7 59.2,89.7 59.8,89.7 60.3,89.8 60.9,89.8 61.5,89.8 62.0,89.9 62.6,89.9 63.1,90.0 63.7,90.0 64.2,90.1 64.8,90.1 65.4,90.1 65.9,90.2 66.5,90.2 67.0,90.3 67.6,90.3 68.1,90.4 68.7,90.4 69.2,90.5 69.8,90.5 70.4,90.5 70.9,90.6 71.5,90.6 72.0,90.7 72.6,90.7 73.1,90.8 73.7,90.8 74.2,90.9 74.8,90.9 75.4,91.0 75.9,91.1 76.5,91.1 77.0,91.2 77.6,91.2 78.1,91.3 78.7,91.3 79.3,91.4 79.8,91.4 80.4,91.5 80.9,91.6 81.5,91.6 82.0,91.7 82.6,91.7 83.1,91.8 83.7,91.9 84.3,91.9 84.8,92.0 85.4,92.0 85.9,92.1 86.5,92.2 87.0,92.2 87.6,92.3 88.1,92.4 88.7,92.4 89.3,92.5 89.8,92.6 90.4,92.7 90.9,92.7 91.5,92.8 92.0,92.9 92.6,93.0 93.1,93.0 93.7,93.1 94.3,93.2 94.8,93.3 95.4,93.4 95.9,93.4 96.5,93.5 97.0,93.6 97.6,93.7 98.2,93.8 98.7,93.9 99.3,94.0 99.8,94.0 100.4,94.1 100.9,94.2 101.5,94.3 102.0,94.4 102.6,94.5 103.2,94.6 103.7,94.7 104.3,94.8 104.8,94.9 105.4,95.0 105.9,95.1 106.5,95.3 107.0,95.4 107.6,95.5 108.2,95.6 108.7,95.7 109.3,95.8 109.8,95.9 110.4,96.1 110.9,96.2 111.5,96.3 112.1,96.5 112.6,96.6 113.2,96.7 113.7,96.9 114.3,97.0 114.8,97.1 115.4,97.3 115.9,97.4 116.5,97.6 117.1,97.7 117.6,97.9 118.2,98.0 118.7,98.2 119.3,98.4 119.8,98.5 120.4,98.7 120.9,98.9 121.5,99.1 122.1,99.2 122.6,99.4 123.2,99.6 123.7,99.8 124.3,100.0 124.8,100.2 125.4,100.4 126.0,100.6 126.5,100.8 127.1,101.1 127.6,101.3 128.2,101.5 128.7,101.8 129.3,102.0 129.8,102.2 130.4,102.5 131.0,102.8 131.5,103.0 132.1,103.3 132.6,103.6 133.2,103.9 133.7,104.2 134.3,104.5 134.8,104.8 135.4,105.1 136.0,105.4 136.5,105.8 137.1,106.1 137.6,106.5 138.2,106.9 138.7,107.3 139.3,107.6 139.9,108.1 140.4,108.5 141.0,108.9 141.5,109.4 142.1,109.8 142.6,110.3 143.2,110.8 143.7,111.3 144.3,111.8 144.9,112.4 145.4,112.9 146.0,113.5 146.5,114.1 147.1,114.8 147.6,115.4 148.2,116.1 148.7,116.9 149.3,117.6 149.9,118.4 150.4,119.2 151.0,120.1 151.5,120.9 152.1,121.9 152.6,122.9 153.2,123.9\"/><polyline points=\"192.2,25.2 192.8,27.0 193.4,28.7 193.9,30.3 194.5,31.8 195.0,33.2 195.6,34.6 196.1,35.8 196.7,37.0 197.2,38.2 197.8,39.2 198.4,40.3 198.9,41.3 199.5,42.2 200.0,43.1 200.6,43.9 201.1,44.8 201.7,45.5 202.3,46.3 202.8,47.0 203.4,47.7 203.9,48.4 204.5,49.0 205.0,49.6 205.6,50.2 206.1,50.8 206.7,51.3 207.3,51.8 207.8,52.4 208.4,52.9 208.9,53.3 209.5,53.8 210.0,54.2 210.6,54.7 211.1,55.1 211.7,55.5 212.3,55.9 212.8,56.3 213.4,56.6 213.9,57.0 214.5,57.4 215.0,57.7 215.6,58.0 216.2,58.3 216.7,58.7 217.3,59.0 217.8,59.3 218.4,59.6 218.9,59.8 219.5,60.1 220.0,60.4 220.6,60.6 221.2,60.9 221.7,61.1 222.3,61.4 222.8,61.6 223.4,61.9 223.9,62.1 224.5,62.3 225.0,62.5 225.6,62.7 226.2,62.9 226.7,63.1 227.3,63.3 227.8,63.5 228.4,63.7 228.9,63.9 229.5,64.1 230.1,64.3 230.6,64.4 231.2,64.6 231.7,64.8 232.3,64.9 232.8,65.1 233.4,65.3 233.9,65.4 234.5,65.6 235.1,65.7 235.6,65.9 236.2,66.0 236.7,66.2 237.3,66.3 237.8,66.4 238.4,66.6 238.9,66.7 239.5,66.8 240.1,66.9 240.6,67.1 241.2,67.2 241.7,67.3 242.3,67.4 242.8,67.6 243.4,67.7 244.0,67.8 244.5,67.9 245.1,68.0 245.6,68.1 246.2,68.2 246.7,68.3 247.3,68.4 247.8,68.5 248.4,68.6 249.0,68.7 249.5,68.8 250.1,68.9 250.6,69.0 251.2,69.1 251.7,69.2 252.3,69.3 252.8,69.4 253.4,69.5 254.0,69.5 254.5,69.6 255.1,69.7 255.6,69.8 256.2,69.9 256.7,70.0 257.3,70.0 257.9,70.1 258.4,70.2 259.0,70.3 259.5,70.3 260.1,70.4 260.6,70.5 261.2,70.6 261.7,70.6 262.3,70.7 262.9,70.8 263.4,70.8 264.0,70.9 264.5,71.0 265.1,71.0 265.6,71.1 266.2,71.2 266.7,71.2 267.3,71.3 267.9,71.3 268.4,71.4 269.0,71.5 269.5,71.5 270.1,71.6 270.6,71.6 271.2,71.7 271.7,71.8 272.3,71.8 272.9,71.9 273.4,71.9 274.0,72.0 274.5,72.0 275.1,72.1 275.6,72.1 276.2,72.2 276.8,72.2 277.3,72.3 277.9,72.3 278.4,72.4 279.0,72.4 279.5,72.5 280.1,72.5 280.6,72.6 281.2,72.6 281.8,72.7 282.3,72.7 282.9,72.8 283.4,72.8 284.0,72.9 284.5,72.9 285.1,73.0 285.6,73.0 286.2,73.0 286.8,73.1 287.3,73.1 287.9,73.2 288.4,73.2 289.0,73.3 289.5,73.3 290.1,73.3 290.7,73.4 291.2,73.4 291.8,73.5 292.3,73.5 292.9,73.5 293.4,73.6 294.0,73.6 294.5,73.6 295.1,73.7 295.7,73.7 296.2,73.8 296.8,73.8 297.3,73.8 297.9,73.9 298.4,73.9 299.0,73.9 299.5,74.0 300.1,74.0 300.7,74.0 301.2,74.1 301.8,74.1 302.3,74.1 302.9,74.2 303.4,74.2 304.0,74.2 304.6,74.3 305.1,74.3 305.7,74.3 306.2,74.3 306.8,74.4 307.3,74.4 307.9,74.4 308.4,74.5 309.0,74.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">1/(x−1)</text><polyline points=\"42.0,78.0 42.6,78.0 43.1,78.0 43.7,77.9 44.2,77.9 44.8,77.9 45.3,77.9 45.9,77.8 46.4,77.8 47.0,77.8 47.6,77.7 48.1,77.7 48.7,77.7 49.2,77.6 49.8,77.6 50.3,77.5 50.9,77.5 51.5,77.5 52.0,77.4 52.6,77.4 53.1,77.4 53.7,77.3 54.2,77.3 54.8,77.2 55.3,77.2 55.9,77.2 56.5,77.1 57.0,77.1 57.6,77.0 58.1,77.0 58.7,77.0 59.2,76.9 59.8,76.9 60.3,76.8 60.9,76.8 61.5,76.7 62.0,76.7 62.6,76.6 63.1,76.6 63.7,76.5 64.2,76.5 64.8,76.4 65.4,76.4 65.9,76.3 66.5,76.3 67.0,76.2 67.6,76.2 68.1,76.1 68.7,76.0 69.2,76.0 69.8,75.9 70.4,75.9 70.9,75.8 71.5,75.7 72.0,75.7 72.6,75.6 73.1,75.6 73.7,75.5 74.2,75.4 74.8,75.4 75.4,75.3 75.9,75.2 76.5,75.1 77.0,75.1 77.6,75.0 78.1,74.9 78.7,74.8 79.3,74.8 79.8,74.7 80.4,74.6 80.9,74.5 81.5,74.4 82.0,74.4 82.6,74.3 83.1,74.2 83.7,74.1 84.3,74.0 84.8,73.9 85.4,73.8 85.9,73.7 86.5,73.6 87.0,73.5 87.6,73.4 88.1,73.3 88.7,73.2 89.3,73.1 89.8,73.0 90.4,72.9 90.9,72.8 91.5,72.6 92.0,72.5 92.6,72.4 93.1,72.3 93.7,72.2 94.3,72.0 94.8,71.9 95.4,71.8 95.9,71.6 96.5,71.5 97.0,71.3 97.6,71.2 98.2,71.0 98.7,70.9 99.3,70.7 99.8,70.6 100.4,70.4 100.9,70.2 101.5,70.1 102.0,69.9 102.6,69.7 103.2,69.5 103.7,69.3 104.3,69.2 104.8,69.0 105.4,68.8 105.9,68.5 106.5,68.3 107.0,68.1 107.6,67.9 108.2,67.7 108.7,67.4 109.3,67.2 109.8,67.0 110.4,66.7 110.9,66.5 111.5,66.2 112.1,65.9 112.6,65.6 113.2,65.4 113.7,65.1 114.3,64.8 114.8,64.5 115.4,64.1 115.9,63.8 116.5,63.5 117.1,63.1 117.6,62.8 118.2,62.4 118.7,62.0 119.3,61.6 119.8,61.2 120.4,60.8 120.9,60.4 121.5,60.0 122.1,59.5 122.6,59.0 123.2,58.6 123.7,58.1 124.3,57.5 124.8,57.0 125.4,56.5 126.0,55.9 126.5,55.3 127.1,54.7 127.6,54.1 128.2,53.4 128.7,52.8 129.3,52.1 129.8,51.3 130.4,50.6 131.0,49.8 131.5,49.0 132.1,48.2 132.6,47.3 133.2,46.4 133.7,45.4 134.3,44.5 134.8,43.4 135.4,42.4 136.0,41.3 136.5,40.1 137.1,38.9 137.6,37.6 138.2,36.3 138.7,34.9 139.3,33.5 139.9,32.0 140.4,30.4 141.0,28.7 141.5,27.0 142.1,25.2\" class=\"accent\"/><polyline points=\"208.9,25.2 209.5,27.0 210.0,28.7 210.6,30.4 211.1,32.0 211.7,33.5 212.3,34.9 212.8,36.3 213.4,37.6 213.9,38.9 214.5,40.1 215.0,41.3 215.6,42.4 216.2,43.4 216.7,44.5 217.3,45.4 217.8,46.4 218.4,47.3 218.9,48.2 219.5,49.0 220.0,49.8 220.6,50.6 221.2,51.3 221.7,52.1 222.3,52.8 222.8,53.4 223.4,54.1 223.9,54.7 224.5,55.3 225.0,55.9 225.6,56.5 226.2,57.0 226.7,57.5 227.3,58.1 227.8,58.6 228.4,59.0 228.9,59.5 229.5,60.0 230.1,60.4 230.6,60.8 231.2,61.2 231.7,61.6 232.3,62.0 232.8,62.4 233.4,62.8 233.9,63.1 234.5,63.5 235.1,63.8 235.6,64.1 236.2,64.5 236.7,64.8 237.3,65.1 237.8,65.4 238.4,65.6 238.9,65.9 239.5,66.2 240.1,66.5 240.6,66.7 241.2,67.0 241.7,67.2 242.3,67.4 242.8,67.7 243.4,67.9 244.0,68.1 244.5,68.3 245.1,68.5 245.6,68.8 246.2,69.0 246.7,69.2 247.3,69.3 247.8,69.5 248.4,69.7 249.0,69.9 249.5,70.1 250.1,70.2 250.6,70.4 251.2,70.6 251.7,70.7 252.3,70.9 252.8,71.0 253.4,71.2 254.0,71.3 254.5,71.5 255.1,71.6 255.6,71.8 256.2,71.9 256.7,72.0 257.3,72.2 257.9,72.3 258.4,72.4 259.0,72.5 259.5,72.6 260.1,72.8 260.6,72.9 261.2,73.0 261.7,73.1 262.3,73.2 262.9,73.3 263.4,73.4 264.0,73.5 264.5,73.6 265.1,73.7 265.6,73.8 266.2,73.9 266.7,74.0 267.3,74.1 267.9,74.2 268.4,74.3 269.0,74.4 269.5,74.4 270.1,74.5 270.6,74.6 271.2,74.7 271.7,74.8 272.3,74.8 272.9,74.9 273.4,75.0 274.0,75.1 274.5,75.1 275.1,75.2 275.6,75.3 276.2,75.4 276.8,75.4 277.3,75.5 277.9,75.6 278.4,75.6 279.0,75.7 279.5,75.7 280.1,75.8 280.6,75.9 281.2,75.9 281.8,76.0 282.3,76.0 282.9,76.1 283.4,76.2 284.0,76.2 284.5,76.3 285.1,76.3 285.6,76.4 286.2,76.4 286.8,76.5 287.3,76.5 287.9,76.6 288.4,76.6 289.0,76.7 289.5,76.7 290.1,76.8 290.7,76.8 291.2,76.9 291.8,76.9 292.3,77.0 292.9,77.0 293.4,77.0 294.0,77.1 294.5,77.1 295.1,77.2 295.7,77.2 296.2,77.2 296.8,77.3 297.3,77.3 297.9,77.4 298.4,77.4 299.0,77.4 299.5,77.5 300.1,77.5 300.7,77.5 301.2,77.6 301.8,77.6 302.3,77.7 302.9,77.7 303.4,77.7 304.0,77.8 304.6,77.8 305.1,77.8 305.7,77.9 306.2,77.9 306.8,77.9 307.3,77.9 307.9,78.0 308.4,78.0 309.0,78.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">1/(x−1)²</text>"
  ],
  [
   "Sine-cosine odd power stripping",
   "Keep cos-powered substitution monotonic",
   "math_mc-031",
   "On [0,π], u=cos x decreases with derivative −sin x. A factor sin x dx becomes −du.",
   "What differential replaces sin x dx?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">One sine factor</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"97.0\" x2=\"309.0\" y2=\"97.0\" class=\"gridline\"/><text x=\"34.0\" y=\"101.0\" text-anchor=\"end\">−0.5</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"52.0\" x2=\"309.0\" y2=\"52.0\" class=\"gridline\"/><text x=\"34.0\" y=\"56.0\" text-anchor=\"end\">0.5</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,29.5 43.1,29.5 44.2,29.5 45.3,29.5 46.5,29.6 47.6,29.6 48.7,29.6 49.8,29.7 50.9,29.7 52.0,29.8 53.1,29.9 54.2,30.0 55.4,30.1 56.5,30.1 57.6,30.3 58.7,30.4 59.8,30.5 60.9,30.6 62.0,30.7 63.1,30.9 64.2,31.0 65.4,31.2 66.5,31.4 67.6,31.5 68.7,31.7 69.8,31.9 70.9,32.1 72.0,32.3 73.2,32.5 74.3,32.7 75.4,32.9 76.5,33.2 77.6,33.4 78.7,33.6 79.8,33.9 80.9,34.1 82.0,34.4 83.2,34.7 84.3,35.0 85.4,35.2 86.5,35.5 87.6,35.8 88.7,36.1 89.8,36.4 90.9,36.8 92.1,37.1 93.2,37.4 94.3,37.8 95.4,38.1 96.5,38.4 97.6,38.8 98.7,39.2 99.9,39.5 101.0,39.9 102.1,40.3 103.2,40.7 104.3,41.1 105.4,41.5 106.5,41.9 107.6,42.3 108.7,42.7 109.9,43.1 111.0,43.5 112.1,44.0 113.2,44.4 114.3,44.8 115.4,45.3 116.5,45.7 117.6,46.2 118.8,46.6 119.9,47.1 121.0,47.6 122.1,48.0 123.2,48.5 124.3,49.0 125.4,49.5 126.5,50.0 127.7,50.5 128.8,51.0 129.9,51.5 131.0,52.0 132.1,52.5 133.2,53.0 134.3,53.5 135.4,54.1 136.6,54.6 137.7,55.1 138.8,55.7 139.9,56.2 141.0,56.7 142.1,57.3 143.2,57.8 144.3,58.4 145.5,58.9 146.6,59.5 147.7,60.0 148.8,60.6 149.9,61.2 151.0,61.7 152.1,62.3 153.2,62.9 154.4,63.4 155.5,64.0 156.6,64.6 157.7,65.1 158.8,65.7 159.9,66.3 161.0,66.9 162.2,67.5 163.3,68.0 164.4,68.6 165.5,69.2 166.6,69.8 167.7,70.4 168.8,71.0 169.9,71.6 171.1,72.1 172.2,72.7 173.3,73.3 174.4,73.9 175.5,74.5 176.6,75.1 177.7,75.7 178.8,76.3 179.9,76.9 181.1,77.4 182.2,78.0 183.3,78.6 184.4,79.2 185.5,79.8 186.6,80.4 187.7,81.0 188.9,81.5 190.0,82.1 191.1,82.7 192.2,83.3 193.3,83.9 194.4,84.4 195.5,85.0 196.6,85.6 197.7,86.1 198.9,86.7 200.0,87.3 201.1,87.8 202.2,88.4 203.3,89.0 204.4,89.5 205.5,90.1 206.7,90.6 207.8,91.2 208.9,91.7 210.0,92.3 211.1,92.8 212.2,93.3 213.3,93.9 214.4,94.4 215.6,94.9 216.7,95.5 217.8,96.0 218.9,96.5 220.0,97.0 221.1,97.5 222.2,98.0 223.3,98.5 224.4,99.0 225.6,99.5 226.7,100.0 227.8,100.5 228.9,101.0 230.0,101.4 231.1,101.9 232.2,102.4 233.3,102.8 234.5,103.3 235.6,103.7 236.7,104.2 237.8,104.6 238.9,105.0 240.0,105.5 241.1,105.9 242.2,106.3 243.4,106.7 244.5,107.1 245.6,107.5 246.7,107.9 247.8,108.3 248.9,108.7 250.0,109.1 251.2,109.5 252.3,109.8 253.4,110.2 254.5,110.6 255.6,110.9 256.7,111.2 257.8,111.6 258.9,111.9 260.0,112.2 261.2,112.6 262.3,112.9 263.4,113.2 264.5,113.5 265.6,113.8 266.7,114.0 267.8,114.3 268.9,114.6 270.1,114.9 271.2,115.1 272.3,115.4 273.4,115.6 274.5,115.8 275.6,116.1 276.7,116.3 277.9,116.5 279.0,116.7 280.1,116.9 281.2,117.1 282.3,117.3 283.4,117.5 284.5,117.6 285.6,117.8 286.8,118.0 287.9,118.1 289.0,118.3 290.1,118.4 291.2,118.5 292.3,118.6 293.4,118.7 294.5,118.9 295.6,118.9 296.8,119.0 297.9,119.1 299.0,119.2 300.1,119.3 301.2,119.3 302.3,119.4 303.4,119.4 304.6,119.4 305.7,119.5 306.8,119.5 307.9,119.5 309.0,119.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">u = cos x</text><polyline points=\"42.0,74.5 43.1,75.1 44.2,75.7 45.3,76.3 46.5,76.9 47.6,77.4 48.7,78.0 49.8,78.6 50.9,79.2 52.0,79.8 53.1,80.4 54.2,81.0 55.4,81.5 56.5,82.1 57.6,82.7 58.7,83.3 59.8,83.9 60.9,84.4 62.0,85.0 63.1,85.6 64.2,86.1 65.4,86.7 66.5,87.3 67.6,87.8 68.7,88.4 69.8,89.0 70.9,89.5 72.0,90.1 73.2,90.6 74.3,91.2 75.4,91.7 76.5,92.3 77.6,92.8 78.7,93.3 79.8,93.9 80.9,94.4 82.0,94.9 83.2,95.5 84.3,96.0 85.4,96.5 86.5,97.0 87.6,97.5 88.7,98.0 89.8,98.5 90.9,99.0 92.1,99.5 93.2,100.0 94.3,100.5 95.4,101.0 96.5,101.4 97.6,101.9 98.7,102.4 99.9,102.8 101.0,103.3 102.1,103.7 103.2,104.2 104.3,104.6 105.4,105.0 106.5,105.5 107.6,105.9 108.7,106.3 109.9,106.7 111.0,107.1 112.1,107.5 113.2,107.9 114.3,108.3 115.4,108.7 116.5,109.1 117.6,109.5 118.8,109.8 119.9,110.2 121.0,110.6 122.1,110.9 123.2,111.2 124.3,111.6 125.4,111.9 126.5,112.2 127.7,112.6 128.8,112.9 129.9,113.2 131.0,113.5 132.1,113.8 133.2,114.0 134.3,114.3 135.4,114.6 136.6,114.9 137.7,115.1 138.8,115.4 139.9,115.6 141.0,115.8 142.1,116.1 143.2,116.3 144.3,116.5 145.5,116.7 146.6,116.9 147.7,117.1 148.8,117.3 149.9,117.5 151.0,117.6 152.1,117.8 153.2,118.0 154.4,118.1 155.5,118.3 156.6,118.4 157.7,118.5 158.8,118.6 159.9,118.7 161.0,118.9 162.2,118.9 163.3,119.0 164.4,119.1 165.5,119.2 166.6,119.3 167.7,119.3 168.8,119.4 169.9,119.4 171.1,119.4 172.2,119.5 173.3,119.5 174.4,119.5 175.5,119.5 176.6,119.5 177.7,119.5 178.8,119.5 179.9,119.4 181.1,119.4 182.2,119.4 183.3,119.3 184.4,119.3 185.5,119.2 186.6,119.1 187.7,119.0 188.9,118.9 190.0,118.9 191.1,118.7 192.2,118.6 193.3,118.5 194.4,118.4 195.5,118.3 196.6,118.1 197.7,118.0 198.9,117.8 200.0,117.6 201.1,117.5 202.2,117.3 203.3,117.1 204.4,116.9 205.5,116.7 206.7,116.5 207.8,116.3 208.9,116.1 210.0,115.8 211.1,115.6 212.2,115.4 213.3,115.1 214.4,114.9 215.6,114.6 216.7,114.3 217.8,114.0 218.9,113.8 220.0,113.5 221.1,113.2 222.2,112.9 223.3,112.6 224.4,112.2 225.6,111.9 226.7,111.6 227.8,111.2 228.9,110.9 230.0,110.6 231.1,110.2 232.2,109.8 233.3,109.5 234.5,109.1 235.6,108.7 236.7,108.3 237.8,107.9 238.9,107.5 240.0,107.1 241.1,106.7 242.2,106.3 243.4,105.9 244.5,105.5 245.6,105.0 246.7,104.6 247.8,104.2 248.9,103.7 250.0,103.3 251.2,102.8 252.3,102.4 253.4,101.9 254.5,101.4 255.6,101.0 256.7,100.5 257.8,100.0 258.9,99.5 260.0,99.0 261.2,98.5 262.3,98.0 263.4,97.5 264.5,97.0 265.6,96.5 266.7,96.0 267.8,95.5 268.9,94.9 270.1,94.4 271.2,93.9 272.3,93.3 273.4,92.8 274.5,92.3 275.6,91.7 276.7,91.2 277.9,90.6 279.0,90.1 280.1,89.5 281.2,89.0 282.3,88.4 283.4,87.8 284.5,87.3 285.6,86.7 286.8,86.1 287.9,85.6 289.0,85.0 290.1,84.4 291.2,83.9 292.3,83.3 293.4,82.7 294.5,82.1 295.6,81.5 296.8,81.0 297.9,80.4 299.0,79.8 300.1,79.2 301.2,78.6 302.3,78.0 303.4,77.4 304.6,76.9 305.7,76.3 306.8,75.7 307.9,75.1 309.0,74.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">du/dx</text>"
  ],
  [
   "Even sine and cosine powers",
   "Use a lower-frequency identity",
   "math_mc-032",
   "sin²x cos²x=(1−cos4x)/8; both sides describe the same nonnegative peaks of height 1/4.",
   "Which identity turns the product into one cosine?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Power reduction</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/4</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/4</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"42.0\" y1=\"115.0\" x2=\"309.0\" y2=\"115.0\" class=\"gridline\"/><text x=\"34.0\" y=\"119.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"77.5\" x2=\"309.0\" y2=\"77.5\" class=\"gridline\"/><text x=\"34.0\" y=\"81.5\" text-anchor=\"end\">1/8</text><line x1=\"42.0\" y1=\"40.0\" x2=\"309.0\" y2=\"40.0\" class=\"gridline\"/><text x=\"34.0\" y=\"44.0\" text-anchor=\"end\">1/4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"115.0\" x2=\"309.0\" y2=\"115.0\"/><polyline points=\"42.0,115.0 43.1,114.9 44.2,114.8 45.3,114.5 46.5,114.2 47.6,113.7 48.7,113.2 49.8,112.5 50.9,111.8 52.0,110.9 53.1,110.0 54.2,109.0 55.4,107.8 56.5,106.6 57.6,105.4 58.7,104.0 59.8,102.6 60.9,101.1 62.0,99.5 63.1,97.9 64.2,96.2 65.4,94.5 66.5,92.8 67.6,90.9 68.7,89.1 69.8,87.2 70.9,85.3 72.0,83.4 73.2,81.4 74.3,79.5 75.4,77.5 76.5,75.5 77.6,73.6 78.7,71.6 79.8,69.7 80.9,67.8 82.0,65.9 83.2,64.1 84.3,62.2 85.4,60.5 86.5,58.8 87.6,57.1 88.7,55.5 89.8,53.9 90.9,52.4 92.1,51.0 93.2,49.6 94.3,48.4 95.4,47.2 96.5,46.0 97.6,45.0 98.7,44.1 99.9,43.2 101.0,42.5 102.1,41.8 103.2,41.3 104.3,40.8 105.4,40.5 106.5,40.2 107.6,40.1 108.7,40.0 109.9,40.1 111.0,40.2 112.1,40.5 113.2,40.8 114.3,41.3 115.4,41.8 116.5,42.5 117.6,43.2 118.8,44.1 119.9,45.0 121.0,46.0 122.1,47.2 123.2,48.4 124.3,49.6 125.4,51.0 126.5,52.4 127.7,53.9 128.8,55.5 129.9,57.1 131.0,58.7 132.1,60.5 133.2,62.2 134.3,64.1 135.4,65.9 136.6,67.8 137.7,69.7 138.8,71.6 139.9,73.6 141.0,75.5 142.1,77.5 143.2,79.5 144.3,81.4 145.5,83.4 146.6,85.3 147.7,87.2 148.8,89.1 149.9,90.9 151.0,92.8 152.1,94.5 153.2,96.2 154.4,97.9 155.5,99.5 156.6,101.1 157.7,102.6 158.8,104.0 159.9,105.4 161.0,106.6 162.2,107.8 163.3,109.0 164.4,110.0 165.5,110.9 166.6,111.8 167.7,112.5 168.8,113.2 169.9,113.7 171.1,114.2 172.2,114.5 173.3,114.8 174.4,114.9 175.5,115.0 176.6,114.9 177.7,114.8 178.8,114.5 179.9,114.2 181.1,113.7 182.2,113.2 183.3,112.5 184.4,111.8 185.5,110.9 186.6,110.0 187.7,109.0 188.9,107.8 190.0,106.6 191.1,105.4 192.2,104.0 193.3,102.6 194.4,101.1 195.5,99.5 196.6,97.9 197.7,96.3 198.9,94.5 200.0,92.8 201.1,90.9 202.2,89.1 203.3,87.2 204.4,85.3 205.5,83.4 206.7,81.4 207.8,79.5 208.9,77.5 210.0,75.5 211.1,73.6 212.2,71.6 213.3,69.7 214.4,67.8 215.6,65.9 216.7,64.1 217.8,62.2 218.9,60.5 220.0,58.8 221.1,57.1 222.2,55.5 223.3,53.9 224.4,52.4 225.6,51.0 226.7,49.6 227.8,48.4 228.9,47.2 230.0,46.0 231.1,45.0 232.2,44.1 233.3,43.2 234.5,42.5 235.6,41.8 236.7,41.3 237.8,40.8 238.9,40.5 240.0,40.2 241.1,40.1 242.2,40.0 243.4,40.1 244.5,40.2 245.6,40.5 246.7,40.8 247.8,41.3 248.9,41.8 250.0,42.5 251.2,43.2 252.3,44.1 253.4,45.0 254.5,46.0 255.6,47.2 256.7,48.4 257.8,49.6 258.9,51.0 260.0,52.4 261.2,53.9 262.3,55.5 263.4,57.1 264.5,58.8 265.6,60.5 266.7,62.2 267.8,64.1 268.9,65.9 270.1,67.8 271.2,69.7 272.3,71.6 273.4,73.6 274.5,75.5 275.6,77.5 276.7,79.5 277.9,81.4 279.0,83.4 280.1,85.3 281.2,87.2 282.3,89.1 283.4,90.9 284.5,92.8 285.6,94.5 286.8,96.3 287.9,97.9 289.0,99.5 290.1,101.1 291.2,102.6 292.3,104.0 293.4,105.4 294.5,106.6 295.6,107.8 296.8,109.0 297.9,110.0 299.0,110.9 300.1,111.8 301.2,112.5 302.3,113.2 303.4,113.7 304.6,114.2 305.7,114.5 306.8,114.8 307.9,114.9 309.0,115.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin²x cos²x</text>"
  ],
  [
   "Trig substitution domain map",
   "Circular radical is a positive semicircle",
   "math_mc-033",
   "y=√(4−x²) is the upper half of x²+y²=4; x=2sinθ gives y=2cosθ when θ∈[−π/2,π/2].",
   "Why choose a branch with nonnegative cos θ?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Upper branch only</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"79.0\" x2=\"309.0\" y2=\"79.0\" class=\"gridline\"/><text x=\"34.0\" y=\"83.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"34.0\" x2=\"309.0\" y2=\"34.0\" class=\"gridline\"/><text x=\"34.0\" y=\"38.0\" text-anchor=\"end\">2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polygon points=\"42.0,124.0 45.3,104.0 48.7,95.9 52.0,89.8 55.3,84.8 58.7,80.4 62.0,76.6 65.4,73.1 68.7,70.0 72.0,67.1 75.4,64.5 78.7,62.0 82.1,59.7 85.4,57.6 88.7,55.6 92.1,53.7 95.4,52.0 98.7,50.4 102.1,48.8 105.4,47.4 108.8,46.1 112.1,44.8 115.4,43.6 118.8,42.5 122.1,41.5 125.4,40.6 128.8,39.7 132.1,38.9 135.4,38.1 138.8,37.5 142.1,36.9 145.5,36.3 148.8,35.8 152.1,35.4 155.5,35.0 158.8,34.7 162.2,34.5 165.5,34.3 168.8,34.1 172.2,34.0 175.5,34.0 178.8,34.0 182.2,34.1 185.5,34.3 188.9,34.5 192.2,34.7 195.5,35.0 198.9,35.4 202.2,35.8 205.5,36.3 208.9,36.9 212.2,37.5 215.6,38.1 218.9,38.9 222.2,39.7 225.6,40.6 228.9,41.5 232.2,42.5 235.6,43.6 238.9,44.8 242.2,46.1 245.6,47.4 248.9,48.8 252.3,50.4 255.6,52.0 258.9,53.7 262.3,55.6 265.6,57.6 268.9,59.7 272.3,62.0 275.6,64.5 279.0,67.1 282.3,70.0 285.6,73.1 289.0,76.6 292.3,80.4 295.6,84.8 299.0,89.8 302.3,95.9 305.7,104.0 309.0,124.0 309.0,124.0 305.7,124.0 302.3,124.0 299.0,124.0 295.6,124.0 292.3,124.0 289.0,124.0 285.6,124.0 282.3,124.0 279.0,124.0 275.6,124.0 272.3,124.0 268.9,124.0 265.6,124.0 262.3,124.0 258.9,124.0 255.6,124.0 252.3,124.0 248.9,124.0 245.6,124.0 242.2,124.0 238.9,124.0 235.6,124.0 232.2,124.0 228.9,124.0 225.6,124.0 222.2,124.0 218.9,124.0 215.6,124.0 212.2,124.0 208.9,124.0 205.5,124.0 202.2,124.0 198.9,124.0 195.5,124.0 192.2,124.0 188.9,124.0 185.5,124.0 182.2,124.0 178.8,124.0 175.5,124.0 172.2,124.0 168.8,124.0 165.5,124.0 162.2,124.0 158.8,124.0 155.5,124.0 152.1,124.0 148.8,124.0 145.5,124.0 142.1,124.0 138.8,124.0 135.4,124.0 132.1,124.0 128.8,124.0 125.4,124.0 122.1,124.0 118.8,124.0 115.4,124.0 112.1,124.0 108.8,124.0 105.4,124.0 102.1,124.0 98.7,124.0 95.4,124.0 92.1,124.0 88.7,124.0 85.4,124.0 82.1,124.0 78.7,124.0 75.4,124.0 72.0,124.0 68.7,124.0 65.4,124.0 62.0,124.0 58.7,124.0 55.3,124.0 52.0,124.0 48.7,124.0 45.3,124.0 42.0,124.0\" class=\"warn-fill\"/><polyline points=\"42.0,124.0 43.1,112.4 44.2,107.6 45.3,104.0 46.5,101.0 47.6,98.3 48.7,95.9 49.8,93.7 50.9,91.7 52.0,89.8 53.1,88.0 54.2,86.4 55.3,84.8 56.5,83.3 57.6,81.8 58.7,80.4 59.8,79.1 60.9,77.8 62.0,76.6 63.1,75.4 64.2,74.3 65.4,73.1 66.5,72.1 67.6,71.0 68.7,70.0 69.8,69.0 70.9,68.1 72.0,67.1 73.2,66.2 74.3,65.3 75.4,64.5 76.5,63.6 77.6,62.8 78.7,62.0 79.8,61.2 80.9,60.5 82.1,59.7 83.2,59.0 84.3,58.3 85.4,57.6 86.5,56.9 87.6,56.3 88.7,55.6 89.8,55.0 91.0,54.4 92.1,53.7 93.2,53.1 94.3,52.6 95.4,52.0 96.5,51.4 97.6,50.9 98.7,50.4 99.8,49.8 101.0,49.3 102.1,48.8 103.2,48.3 104.3,47.9 105.4,47.4 106.5,46.9 107.6,46.5 108.8,46.1 109.9,45.6 111.0,45.2 112.1,44.8 113.2,44.4 114.3,44.0 115.4,43.6 116.5,43.3 117.6,42.9 118.8,42.5 119.9,42.2 121.0,41.8 122.1,41.5 123.2,41.2 124.3,40.9 125.4,40.6 126.5,40.3 127.7,40.0 128.8,39.7 129.9,39.4 131.0,39.1 132.1,38.9 133.2,38.6 134.3,38.4 135.4,38.1 136.6,37.9 137.7,37.7 138.8,37.5 139.9,37.3 141.0,37.1 142.1,36.9 143.2,36.7 144.4,36.5 145.5,36.3 146.6,36.1 147.7,36.0 148.8,35.8 149.9,35.7 151.0,35.5 152.1,35.4 153.2,35.3 154.4,35.1 155.5,35.0 156.6,34.9 157.7,34.8 158.8,34.7 159.9,34.6 161.0,34.5 162.2,34.5 163.3,34.4 164.4,34.3 165.5,34.3 166.6,34.2 167.7,34.2 168.8,34.1 169.9,34.1 171.1,34.1 172.2,34.0 173.3,34.0 174.4,34.0 175.5,34.0 176.6,34.0 177.7,34.0 178.8,34.0 180.0,34.1 181.1,34.1 182.2,34.1 183.3,34.2 184.4,34.2 185.5,34.3 186.6,34.3 187.7,34.4 188.9,34.5 190.0,34.5 191.1,34.6 192.2,34.7 193.3,34.8 194.4,34.9 195.5,35.0 196.6,35.1 197.8,35.3 198.9,35.4 200.0,35.5 201.1,35.7 202.2,35.8 203.3,36.0 204.4,36.1 205.5,36.3 206.7,36.5 207.8,36.7 208.9,36.9 210.0,37.1 211.1,37.3 212.2,37.5 213.3,37.7 214.4,37.9 215.6,38.1 216.7,38.4 217.8,38.6 218.9,38.9 220.0,39.1 221.1,39.4 222.2,39.7 223.3,40.0 224.5,40.3 225.6,40.6 226.7,40.9 227.8,41.2 228.9,41.5 230.0,41.8 231.1,42.2 232.2,42.5 233.3,42.9 234.5,43.3 235.6,43.6 236.7,44.0 237.8,44.4 238.9,44.8 240.0,45.2 241.1,45.6 242.2,46.1 243.4,46.5 244.5,46.9 245.6,47.4 246.7,47.9 247.8,48.3 248.9,48.8 250.0,49.3 251.2,49.8 252.3,50.4 253.4,50.9 254.5,51.4 255.6,52.0 256.7,52.6 257.8,53.1 258.9,53.7 260.0,54.4 261.2,55.0 262.3,55.6 263.4,56.3 264.5,56.9 265.6,57.6 266.7,58.3 267.8,59.0 268.9,59.7 270.1,60.5 271.2,61.2 272.3,62.0 273.4,62.8 274.5,63.6 275.6,64.5 276.7,65.3 277.9,66.2 279.0,67.1 280.1,68.1 281.2,69.0 282.3,70.0 283.4,71.0 284.5,72.1 285.6,73.1 286.8,74.3 287.9,75.4 289.0,76.6 290.1,77.8 291.2,79.1 292.3,80.4 293.4,81.8 294.5,83.3 295.6,84.8 296.8,86.4 297.9,88.0 299.0,89.8 300.1,91.7 301.2,93.7 302.3,95.9 303.4,98.3 304.6,101.0 305.7,104.0 306.8,107.6 307.9,112.4 309.0,124.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">√(4−x²)</text>"
  ],
  [
   "Exponential rational substitution",
   "Exponential substitution is positive",
   "math_mc-034",
   "The exponential maps all x to positive t and dt/dx=eˣ=t. The point (0,1) anchors the map.",
   "What factor replaces dx under t=eˣ?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">dt = t dx</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"111.6\" x2=\"309.0\" y2=\"111.6\" class=\"gridline\"/><text x=\"34.0\" y=\"115.6\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">8</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,122.3 43.1,122.3 44.2,122.3 45.3,122.2 46.5,122.2 47.6,122.2 48.7,122.1 49.8,122.1 50.9,122.1 52.0,122.1 53.1,122.0 54.2,122.0 55.3,122.0 56.5,121.9 57.6,121.9 58.7,121.8 59.8,121.8 60.9,121.8 62.0,121.7 63.1,121.7 64.2,121.7 65.4,121.6 66.5,121.6 67.6,121.5 68.7,121.5 69.8,121.5 70.9,121.4 72.0,121.4 73.2,121.3 74.3,121.3 75.4,121.2 76.5,121.2 77.6,121.1 78.7,121.1 79.8,121.0 80.9,121.0 82.1,120.9 83.2,120.9 84.3,120.8 85.4,120.8 86.5,120.7 87.6,120.7 88.7,120.6 89.8,120.6 91.0,120.5 92.1,120.5 93.2,120.4 94.3,120.3 95.4,120.3 96.5,120.2 97.6,120.1 98.7,120.1 99.8,120.0 101.0,119.9 102.1,119.9 103.2,119.8 104.3,119.7 105.4,119.7 106.5,119.6 107.6,119.5 108.8,119.4 109.9,119.4 111.0,119.3 112.1,119.2 113.2,119.1 114.3,119.1 115.4,119.0 116.5,118.9 117.6,118.8 118.8,118.7 119.9,118.6 121.0,118.5 122.1,118.4 123.2,118.3 124.3,118.3 125.4,118.2 126.5,118.1 127.7,118.0 128.8,117.9 129.9,117.8 131.0,117.6 132.1,117.5 133.2,117.4 134.3,117.3 135.4,117.2 136.6,117.1 137.7,117.0 138.8,116.9 139.9,116.7 141.0,116.6 142.1,116.5 143.2,116.4 144.4,116.2 145.5,116.1 146.6,116.0 147.7,115.8 148.8,115.7 149.9,115.6 151.0,115.4 152.1,115.3 153.2,115.1 154.4,115.0 155.5,114.8 156.6,114.7 157.7,114.5 158.8,114.4 159.9,114.2 161.0,114.0 162.2,113.9 163.3,113.7 164.4,113.5 165.5,113.3 166.6,113.2 167.7,113.0 168.8,112.8 169.9,112.6 171.1,112.4 172.2,112.2 173.3,112.0 174.4,111.8 175.5,111.6 176.6,111.4 177.7,111.2 178.8,111.0 180.0,110.8 181.1,110.5 182.2,110.3 183.3,110.1 184.4,109.9 185.5,109.6 186.6,109.4 187.7,109.1 188.9,108.9 190.0,108.6 191.1,108.4 192.2,108.1 193.3,107.8 194.4,107.6 195.5,107.3 196.6,107.0 197.8,106.7 198.9,106.4 200.0,106.1 201.1,105.8 202.2,105.5 203.3,105.2 204.4,104.9 205.5,104.6 206.7,104.3 207.8,103.9 208.9,103.6 210.0,103.3 211.1,102.9 212.2,102.6 213.3,102.2 214.4,101.8 215.6,101.5 216.7,101.1 217.8,100.7 218.9,100.3 220.0,99.9 221.1,99.5 222.2,99.1 223.3,98.7 224.5,98.2 225.6,97.8 226.7,97.4 227.8,96.9 228.9,96.5 230.0,96.0 231.1,95.5 232.2,95.0 233.3,94.6 234.5,94.1 235.6,93.6 236.7,93.1 237.8,92.5 238.9,92.0 240.0,91.5 241.1,90.9 242.2,90.4 243.4,89.8 244.5,89.2 245.6,88.6 246.7,88.0 247.8,87.4 248.9,86.8 250.0,86.2 251.2,85.6 252.3,84.9 253.4,84.3 254.5,83.6 255.6,82.9 256.7,82.2 257.8,81.5 258.9,80.8 260.0,80.1 261.2,79.3 262.3,78.6 263.4,77.8 264.5,77.1 265.6,76.3 266.7,75.5 267.8,74.6 268.9,73.8 270.1,73.0 271.2,72.1 272.3,71.2 273.4,70.4 274.5,69.5 275.6,68.5 276.7,67.6 277.9,66.7 279.0,65.7 280.1,64.7 281.2,63.7 282.3,62.7 283.4,61.7 284.5,60.6 285.6,59.6 286.8,58.5 287.9,57.4 289.0,56.3 290.1,55.1 291.2,54.0 292.3,52.8 293.4,51.6 294.5,50.4 295.6,49.1 296.8,47.9 297.9,46.6 299.0,45.3 300.1,44.0 301.2,42.6 302.3,41.3 303.4,39.9 304.6,38.5 305.7,37.0 306.8,35.6 307.9,34.1 309.0,32.6\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">t = exp(x)</text><circle cx=\"175.5\" cy=\"111.6\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Linear fractional substitution",
   "A ratio with one excluded pole",
   "math_mc-035",
   "u=(2x+1)/(x+3)=2−5/(x+3), with derivative 5/(x+3)² and horizontal asymptote u=2.",
   "Where is the derivative factor found?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Ratio substitution</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−6</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">−3</text><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"69.0\" x2=\"309.0\" y2=\"69.0\" class=\"gridline\"/><text x=\"34.0\" y=\"73.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"47.0\" x2=\"309.0\" y2=\"47.0\" class=\"gridline\"/><text x=\"34.0\" y=\"51.0\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">6</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"69.0\" x2=\"309.0\" y2=\"69.0\" class=\"accent-dash\"/><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\"/><polyline points=\"42.0,50.7 42.4,50.6 42.7,50.5 43.1,50.4 43.5,50.4 43.9,50.3 44.2,50.2 44.6,50.1 45.0,50.0 45.3,50.0 45.7,49.9 46.1,49.8 46.4,49.7 46.8,49.6 47.2,49.5 47.6,49.4 47.9,49.4 48.3,49.3 48.7,49.2 49.0,49.1 49.4,49.0 49.8,48.9 50.2,48.8 50.5,48.7 50.9,48.6 51.3,48.5 51.6,48.4 52.0,48.3 52.4,48.2 52.8,48.1 53.1,48.0 53.5,47.9 53.9,47.8 54.2,47.7 54.6,47.6 55.0,47.5 55.3,47.4 55.7,47.3 56.1,47.2 56.5,47.1 56.8,47.0 57.2,46.9 57.6,46.8 57.9,46.7 58.3,46.6 58.7,46.4 59.1,46.3 59.4,46.2 59.8,46.1 60.2,46.0 60.5,45.8 60.9,45.7 61.3,45.6 61.6,45.5 62.0,45.3 62.4,45.2 62.8,45.1 63.1,45.0 63.5,44.8 63.9,44.7 64.2,44.6 64.6,44.4 65.0,44.3 65.4,44.1 65.7,44.0 66.1,43.9 66.5,43.7 66.8,43.6 67.2,43.4 67.6,43.3 67.9,43.1 68.3,43.0 68.7,42.8 69.1,42.7 69.4,42.5 69.8,42.3 70.2,42.2 70.5,42.0 70.9,41.8 71.3,41.7 71.7,41.5 72.0,41.3 72.4,41.2 72.8,41.0 73.1,40.8 73.5,40.6 73.9,40.4 74.3,40.2 74.6,40.1 75.0,39.9 75.4,39.7 75.7,39.5 76.1,39.3 76.5,39.1 76.8,38.9 77.2,38.7 77.6,38.5 78.0,38.2 78.3,38.0 78.7,37.8 79.1,37.6 79.4,37.4 79.8,37.1 80.2,36.9 80.6,36.7 80.9,36.4 81.3,36.2 81.7,35.9 82.0,35.7 82.4,35.4 82.8,35.2 83.1,34.9 83.5,34.6 83.9,34.4 84.3,34.1 84.6,33.8 85.0,33.5 85.4,33.2 85.7,32.9 86.1,32.6 86.5,32.3 86.9,32.0 87.2,31.7 87.6,31.4 88.0,31.1 88.3,30.8 88.7,30.4 89.1,30.1 89.5,29.7 89.8,29.4 90.2,29.0 90.6,28.6 90.9,28.3 91.3,27.9 91.7,27.5 92.0,27.1 92.4,26.7 92.8,26.3 93.2,25.9 93.5,25.5 93.9,25.0\" class=\"accent\"/><polyline points=\"160.7,124.0 161.4,122.6 162.2,121.3 162.9,120.1 163.7,119.0 164.4,117.9 165.1,116.8 165.9,115.8 166.6,114.8 167.4,113.9 168.1,113.0 168.8,112.1 169.6,111.3 170.3,110.5 171.1,109.7 171.8,109.0 172.6,108.3 173.3,107.6 174.0,106.9 174.8,106.3 175.5,105.6 176.3,105.0 177.0,104.5 177.7,103.9 178.5,103.4 179.2,102.8 180.0,102.3 180.7,101.8 181.5,101.3 182.2,100.9 182.9,100.4 183.7,100.0 184.4,99.5 185.2,99.1 185.9,98.7 186.6,98.3 187.4,97.9 188.1,97.6 188.9,97.2 189.6,96.8 190.4,96.5 191.1,96.2 191.8,95.8 192.6,95.5 193.3,95.2 194.1,94.9 194.8,94.6 195.5,94.3 196.3,94.0 197.0,93.7 197.8,93.4 198.5,93.2 199.3,92.9 200.0,92.6 200.7,92.4 201.5,92.2 202.2,91.9 203.0,91.7 203.7,91.4 204.4,91.2 205.2,91.0 205.9,90.8 206.7,90.6 207.4,90.4 208.2,90.1 208.9,89.9 209.6,89.8 210.4,89.6 211.1,89.4 211.9,89.2 212.6,89.0 213.3,88.8 214.1,88.6 214.8,88.5 215.6,88.3 216.3,88.1 217.0,88.0 217.8,87.8 218.5,87.6 219.3,87.5 220.0,87.3 220.8,87.2 221.5,87.0 222.2,86.9 223.0,86.7 223.7,86.6 224.5,86.5 225.2,86.3 225.9,86.2 226.7,86.1 227.4,85.9 228.2,85.8 228.9,85.7 229.7,85.5 230.4,85.4 231.1,85.3 231.9,85.2 232.6,85.1 233.4,84.9 234.1,84.8 234.8,84.7 235.6,84.6 236.3,84.5 237.1,84.4 237.8,84.3 238.6,84.2 239.3,84.1 240.0,84.0 240.8,83.9 241.5,83.8 242.3,83.7 243.0,83.6 243.7,83.5 244.5,83.4 245.2,83.3 246.0,83.2 246.7,83.1 247.5,83.0 248.2,82.9 248.9,82.8 249.7,82.7 250.4,82.7 251.2,82.6 251.9,82.5 252.6,82.4 253.4,82.3 254.1,82.3 254.9,82.2 255.6,82.1 256.4,82.0 257.1,81.9 257.8,81.9 258.6,81.8 259.3,81.7 260.1,81.6 260.8,81.6 261.5,81.5 262.3,81.4 263.0,81.4 263.8,81.3 264.5,81.2 265.2,81.2 266.0,81.1 266.7,81.0 267.5,81.0 268.2,80.9 269.0,80.8 269.7,80.8 270.4,80.7 271.2,80.6 271.9,80.6 272.7,80.5 273.4,80.5 274.1,80.4 274.9,80.3 275.6,80.3 276.4,80.2 277.1,80.2 277.9,80.1 278.6,80.1 279.3,80.0 280.1,79.9 280.8,79.9 281.6,79.8 282.3,79.8 283.0,79.7 283.8,79.7 284.5,79.6 285.3,79.6 286.0,79.5 286.8,79.5 287.5,79.4 288.2,79.4 289.0,79.3 289.7,79.3 290.5,79.2 291.2,79.2 291.9,79.1 292.7,79.1 293.4,79.0 294.2,79.0 294.9,79.0 295.7,78.9 296.4,78.9 297.1,78.8 297.9,78.8 298.6,78.7 299.4,78.7 300.1,78.6 300.8,78.6 301.6,78.6 302.3,78.5 303.1,78.5 303.8,78.4 304.6,78.4 305.3,78.4 306.0,78.3 306.8,78.3 307.5,78.2 308.3,78.2\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">u</text>"
  ],
  [
   "Half-angle rationalization of a sine denominator",
   "Half-angle map approaches infinity at π",
   "math_math-crossreview-half-angle-sine",
   "A finite original interval becomes t∈[0,∞); tan(x/2) has a pole at the endpoint.",
   "What upper bound replaces x=π under t=tan(x/2)?",
   "<line x1=\"28.00\" y1=\"124.00\" x2=\"316.00\" y2=\"124.00\"/><line x1=\"42.00\" y1=\"141.00\" x2=\"42.00\" y2=\"15.00\"/><text x=\"26.00\" y=\"17.00\" text-anchor=\"middle\">t</text><text x=\"328.00\" y=\"128.00\" text-anchor=\"middle\">x</text><line x1=\"294.00\" y1=\"20.00\" x2=\"294.00\" y2=\"124.00\" class=\"accent-dash\"/><path d=\"M42.00 124.00 L43.52 123.76 L45.04 123.53 L46.56 123.29 L48.08 123.05 L49.60 122.82 L51.12 122.58 L52.63 122.34 L54.15 122.10 L55.67 121.86 L57.19 121.63 L58.71 121.39 L60.23 121.15 L61.75 120.91 L63.27 120.67 L64.79 120.42 L66.31 120.18 L67.83 119.94 L69.35 119.70 L70.87 119.45 L72.39 119.21 L73.90 118.96 L75.42 118.71 L76.94 118.47 L78.46 118.22 L79.98 117.97 L81.50 117.72 L83.02 117.46 L84.54 117.21 L86.06 116.96 L87.58 116.70 L89.10 116.44 L90.62 116.18 L92.14 115.92 L93.66 115.66 L95.17 115.40 L96.69 115.13 L98.21 114.86 L99.73 114.59 L101.25 114.32 L102.77 114.05 L104.29 113.77 L105.81 113.50 L107.33 113.22 L108.85 112.93 L110.37 112.65 L111.89 112.36 L113.41 112.07 L114.93 111.78 L116.44 111.49 L117.96 111.19 L119.48 110.89 L121.00 110.59 L122.52 110.28 L124.04 109.97 L125.56 109.66 L127.08 109.34 L128.60 109.02 L130.12 108.70 L131.64 108.37 L133.16 108.04 L134.68 107.70 L136.20 107.36 L137.71 107.02 L139.23 106.67 L140.75 106.32 L142.27 105.96 L143.79 105.60 L145.31 105.23 L146.83 104.86 L148.35 104.48 L149.87 104.10 L151.39 103.71 L152.91 103.31 L154.43 102.91 L155.95 102.50 L157.46 102.09 L158.98 101.66 L160.50 101.23 L162.02 100.80 L163.54 100.35 L165.06 99.90 L166.58 99.44 L168.10 98.97 L169.62 98.49 L171.14 98.00 L172.66 97.50 L174.18 97.00 L175.70 96.48 L177.22 95.95 L178.73 95.41 L180.25 94.86 L181.77 94.29 L183.29 93.71 L184.81 93.12 L186.33 92.52 L187.85 91.90 L189.37 91.26 L190.89 90.61 L192.41 89.95 L193.93 89.26 L195.45 88.56 L196.97 87.83 L198.49 87.09 L200.00 86.33 L201.52 85.54 L203.04 84.73 L204.56 83.90 L206.08 83.04 L207.60 82.16 L209.12 81.24 L210.64 80.30 L212.16 79.32 L213.68 78.31 L215.20 77.27 L216.72 76.18 L218.24 75.06 L219.76 73.89 L221.27 72.68 L222.79 71.42 L224.31 70.11 L225.83 68.75 L227.35 67.33 L228.87 65.84 L230.39 64.29 L231.91 62.66 L233.43 60.96 L234.95 59.18 L236.47 57.30 L237.99 55.33 L239.51 53.25 L241.03 51.06 L242.54 48.75 L244.06 46.29 L245.58 43.69 L247.10 40.93 L248.62 37.99 L250.14 34.84 L251.66 31.48 L253.18 27.88 L254.70 24.00\" class=\"accent\"/><circle cx=\"42.00\" cy=\"124.00\" r=\"4\" class=\"head\"/><circle cx=\"168.00\" cy=\"99.00\" r=\"4\" class=\"head\"/><line x1=\"168.00\" y1=\"99.00\" x2=\"168.00\" y2=\"124.00\" class=\"dash\"/><text x=\"168.00\" y=\"143.00\" text-anchor=\"middle\">π/2</text><text x=\"294.00\" y=\"143.00\" text-anchor=\"middle\">π</text><text x=\"42.00\" y=\"143.00\" text-anchor=\"middle\">0</text><text x=\"61.00\" y=\"99.00\" text-anchor=\"middle\">1</text><text x=\"205.00\" y=\"27.00\" text-anchor=\"middle\">t = tan(x/2)</text><text x=\"273.00\" y=\"53.00\" text-anchor=\"middle\">t → ∞</text>"
  ]
 ],
 "Definite integrals and area": [
  [
   "Mean value of an integrable function",
   "Equal area average rectangle",
   "math_mc-036",
   "The area under y=x² on [0,2] equals the rectangle of height 4/3 over the same interval.",
   "What horizontal level represents the average function value?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Same area</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1.5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"92.6\" x2=\"309.0\" y2=\"92.6\" class=\"gridline\"/><text x=\"34.0\" y=\"96.6\" text-anchor=\"end\">4/3</text><line x1=\"42.0\" y1=\"53.3\" x2=\"309.0\" y2=\"53.3\" class=\"gridline\"/><text x=\"34.0\" y=\"57.3\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"29.7\" x2=\"309.0\" y2=\"29.7\" class=\"gridline\"/><text x=\"34.0\" y=\"33.7\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polygon points=\"42.0,92.6 45.3,92.6 48.7,92.6 52.0,92.6 55.4,92.6 58.7,92.6 62.0,92.6 65.4,92.6 68.7,92.6 72.0,92.6 75.4,92.6 78.7,92.6 82.0,92.6 85.4,92.6 88.7,92.6 92.1,92.6 95.4,92.6 98.7,92.6 102.1,92.6 105.4,92.6 108.8,92.6 112.1,92.6 115.4,92.6 118.8,92.6 122.1,92.6 125.4,92.6 128.8,92.6 132.1,92.6 135.4,92.6 138.8,92.6 142.1,92.6 145.5,92.6 148.8,92.6 152.1,92.6 155.5,92.6 158.8,92.6 162.2,92.6 165.5,92.6 168.8,92.6 172.2,92.6 175.5,92.6 178.8,92.6 182.2,92.6 185.5,92.6 188.9,92.6 192.2,92.6 195.5,92.6 198.9,92.6 202.2,92.6 205.5,92.6 208.9,92.6 212.2,92.6 215.6,92.6 218.9,92.6 222.2,92.6 225.6,92.6 228.9,92.6 232.2,92.6 235.6,92.6 238.9,92.6 242.2,92.6 245.6,92.6 248.9,92.6 252.3,92.6 255.6,92.6 258.9,92.6 262.3,92.6 265.6,92.6 268.9,92.6 272.3,92.6 275.6,92.6 279.0,92.6 282.3,92.6 285.6,92.6 289.0,92.6 292.3,92.6 295.6,92.6 299.0,92.6 302.3,92.6 305.7,92.6 309.0,92.6 309.0,124.0 305.7,124.0 302.3,124.0 299.0,124.0 295.6,124.0 292.3,124.0 289.0,124.0 285.6,124.0 282.3,124.0 279.0,124.0 275.6,124.0 272.3,124.0 268.9,124.0 265.6,124.0 262.3,124.0 258.9,124.0 255.6,124.0 252.3,124.0 248.9,124.0 245.6,124.0 242.2,124.0 238.9,124.0 235.6,124.0 232.2,124.0 228.9,124.0 225.6,124.0 222.2,124.0 218.9,124.0 215.6,124.0 212.2,124.0 208.9,124.0 205.5,124.0 202.2,124.0 198.9,124.0 195.5,124.0 192.2,124.0 188.9,124.0 185.5,124.0 182.2,124.0 178.8,124.0 175.5,124.0 172.2,124.0 168.8,124.0 165.5,124.0 162.2,124.0 158.8,124.0 155.5,124.0 152.1,124.0 148.8,124.0 145.5,124.0 142.1,124.0 138.8,124.0 135.4,124.0 132.1,124.0 128.8,124.0 125.4,124.0 122.1,124.0 118.8,124.0 115.4,124.0 112.1,124.0 108.8,124.0 105.4,124.0 102.1,124.0 98.7,124.0 95.4,124.0 92.1,124.0 88.7,124.0 85.4,124.0 82.0,124.0 78.7,124.0 75.4,124.0 72.0,124.0 68.7,124.0 65.4,124.0 62.0,124.0 58.7,124.0 55.4,124.0 52.0,124.0 48.7,124.0 45.3,124.0 42.0,124.0\" class=\"warn-fill\"/><polyline points=\"42.0,124.0 43.1,124.0 44.2,124.0 45.3,124.0 46.5,124.0 47.6,124.0 48.7,123.9 49.8,123.9 50.9,123.9 52.0,123.9 53.1,123.8 54.2,123.8 55.4,123.8 56.5,123.7 57.6,123.7 58.7,123.6 59.8,123.6 60.9,123.5 62.0,123.5 63.1,123.4 64.2,123.3 65.4,123.3 66.5,123.2 67.6,123.1 68.7,123.1 69.8,123.0 70.9,122.9 72.0,122.8 73.2,122.7 74.3,122.6 75.4,122.5 76.5,122.4 77.6,122.3 78.7,122.2 79.8,122.1 80.9,122.0 82.0,121.9 83.2,121.8 84.3,121.6 85.4,121.5 86.5,121.4 87.6,121.2 88.7,121.1 89.8,121.0 90.9,120.8 92.1,120.7 93.2,120.5 94.3,120.4 95.4,120.2 96.5,120.1 97.6,119.9 98.7,119.7 99.8,119.6 101.0,119.4 102.1,119.2 103.2,119.0 104.3,118.9 105.4,118.7 106.5,118.5 107.6,118.3 108.8,118.1 109.9,117.9 111.0,117.7 112.1,117.5 113.2,117.3 114.3,117.1 115.4,116.9 116.5,116.7 117.6,116.4 118.8,116.2 119.9,116.0 121.0,115.7 122.1,115.5 123.2,115.3 124.3,115.0 125.4,114.8 126.5,114.5 127.7,114.3 128.8,114.0 129.9,113.8 131.0,113.5 132.1,113.3 133.2,113.0 134.3,112.7 135.4,112.5 136.6,112.2 137.7,111.9 138.8,111.6 139.9,111.3 141.0,111.0 142.1,110.7 143.2,110.4 144.4,110.1 145.5,109.8 146.6,109.5 147.7,109.2 148.8,108.9 149.9,108.6 151.0,108.3 152.1,108.0 153.2,107.6 154.4,107.3 155.5,107.0 156.6,106.6 157.7,106.3 158.8,106.0 159.9,105.6 161.0,105.3 162.2,104.9 163.3,104.6 164.4,104.2 165.5,103.8 166.6,103.5 167.7,103.1 168.8,102.7 169.9,102.4 171.1,102.0 172.2,101.6 173.3,101.2 174.4,100.8 175.5,100.4 176.6,100.0 177.7,99.6 178.8,99.2 180.0,98.8 181.1,98.4 182.2,98.0 183.3,97.6 184.4,97.2 185.5,96.8 186.6,96.3 187.7,95.9 188.9,95.5 190.0,95.0 191.1,94.6 192.2,94.2 193.3,93.7 194.4,93.3 195.5,92.8 196.6,92.4 197.8,91.9 198.9,91.5 200.0,91.0 201.1,90.5 202.2,90.1 203.3,89.6 204.4,89.1 205.5,88.6 206.7,88.1 207.8,87.7 208.9,87.2 210.0,86.7 211.1,86.2 212.2,85.7 213.3,85.2 214.4,84.7 215.6,84.2 216.7,83.7 217.8,83.1 218.9,82.6 220.0,82.1 221.1,81.6 222.2,81.0 223.3,80.5 224.5,80.0 225.6,79.4 226.7,78.9 227.8,78.3 228.9,77.8 230.0,77.2 231.1,76.7 232.2,76.1 233.3,75.6 234.5,75.0 235.6,74.4 236.7,73.9 237.8,73.3 238.9,72.7 240.0,72.1 241.1,71.6 242.2,71.0 243.4,70.4 244.5,69.8 245.6,69.2 246.7,68.6 247.8,68.0 248.9,67.4 250.0,66.8 251.2,66.1 252.3,65.5 253.4,64.9 254.5,64.3 255.6,63.7 256.7,63.0 257.8,62.4 258.9,61.8 260.0,61.1 261.2,60.5 262.3,59.8 263.4,59.2 264.5,58.5 265.6,57.9 266.7,57.2 267.8,56.5 268.9,55.9 270.1,55.2 271.2,54.5 272.3,53.9 273.4,53.2 274.5,52.5 275.6,51.8 276.7,51.1 277.9,50.4 279.0,49.7 280.1,49.0 281.2,48.3 282.3,47.6 283.4,46.9 284.5,46.2 285.6,45.5 286.8,44.8 287.9,44.1 289.0,43.3 290.1,42.6 291.2,41.9 292.3,41.1 293.4,40.4 294.5,39.7 295.6,38.9 296.8,38.2 297.9,37.4 299.0,36.7 300.1,35.9 301.2,35.1 302.3,34.4 303.4,33.6 304.6,32.8 305.7,32.1 306.8,31.3 307.9,30.5 309.0,29.7\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x²</text><polyline points=\"42.0,92.6 43.1,92.6 44.2,92.6 45.3,92.6 46.5,92.6 47.6,92.6 48.7,92.6 49.8,92.6 50.9,92.6 52.0,92.6 53.1,92.6 54.2,92.6 55.4,92.6 56.5,92.6 57.6,92.6 58.7,92.6 59.8,92.6 60.9,92.6 62.0,92.6 63.1,92.6 64.2,92.6 65.4,92.6 66.5,92.6 67.6,92.6 68.7,92.6 69.8,92.6 70.9,92.6 72.0,92.6 73.2,92.6 74.3,92.6 75.4,92.6 76.5,92.6 77.6,92.6 78.7,92.6 79.8,92.6 80.9,92.6 82.0,92.6 83.2,92.6 84.3,92.6 85.4,92.6 86.5,92.6 87.6,92.6 88.7,92.6 89.8,92.6 90.9,92.6 92.1,92.6 93.2,92.6 94.3,92.6 95.4,92.6 96.5,92.6 97.6,92.6 98.7,92.6 99.8,92.6 101.0,92.6 102.1,92.6 103.2,92.6 104.3,92.6 105.4,92.6 106.5,92.6 107.6,92.6 108.8,92.6 109.9,92.6 111.0,92.6 112.1,92.6 113.2,92.6 114.3,92.6 115.4,92.6 116.5,92.6 117.6,92.6 118.8,92.6 119.9,92.6 121.0,92.6 122.1,92.6 123.2,92.6 124.3,92.6 125.4,92.6 126.5,92.6 127.7,92.6 128.8,92.6 129.9,92.6 131.0,92.6 132.1,92.6 133.2,92.6 134.3,92.6 135.4,92.6 136.6,92.6 137.7,92.6 138.8,92.6 139.9,92.6 141.0,92.6 142.1,92.6 143.2,92.6 144.4,92.6 145.5,92.6 146.6,92.6 147.7,92.6 148.8,92.6 149.9,92.6 151.0,92.6 152.1,92.6 153.2,92.6 154.4,92.6 155.5,92.6 156.6,92.6 157.7,92.6 158.8,92.6 159.9,92.6 161.0,92.6 162.2,92.6 163.3,92.6 164.4,92.6 165.5,92.6 166.6,92.6 167.7,92.6 168.8,92.6 169.9,92.6 171.1,92.6 172.2,92.6 173.3,92.6 174.4,92.6 175.5,92.6 176.6,92.6 177.7,92.6 178.8,92.6 180.0,92.6 181.1,92.6 182.2,92.6 183.3,92.6 184.4,92.6 185.5,92.6 186.6,92.6 187.7,92.6 188.9,92.6 190.0,92.6 191.1,92.6 192.2,92.6 193.3,92.6 194.4,92.6 195.5,92.6 196.6,92.6 197.8,92.6 198.9,92.6 200.0,92.6 201.1,92.6 202.2,92.6 203.3,92.6 204.4,92.6 205.5,92.6 206.7,92.6 207.8,92.6 208.9,92.6 210.0,92.6 211.1,92.6 212.2,92.6 213.3,92.6 214.4,92.6 215.6,92.6 216.7,92.6 217.8,92.6 218.9,92.6 220.0,92.6 221.1,92.6 222.2,92.6 223.3,92.6 224.5,92.6 225.6,92.6 226.7,92.6 227.8,92.6 228.9,92.6 230.0,92.6 231.1,92.6 232.2,92.6 233.3,92.6 234.5,92.6 235.6,92.6 236.7,92.6 237.8,92.6 238.9,92.6 240.0,92.6 241.1,92.6 242.2,92.6 243.4,92.6 244.5,92.6 245.6,92.6 246.7,92.6 247.8,92.6 248.9,92.6 250.0,92.6 251.2,92.6 252.3,92.6 253.4,92.6 254.5,92.6 255.6,92.6 256.7,92.6 257.8,92.6 258.9,92.6 260.0,92.6 261.2,92.6 262.3,92.6 263.4,92.6 264.5,92.6 265.6,92.6 266.7,92.6 267.8,92.6 268.9,92.6 270.1,92.6 271.2,92.6 272.3,92.6 273.4,92.6 274.5,92.6 275.6,92.6 276.7,92.6 277.9,92.6 279.0,92.6 280.1,92.6 281.2,92.6 282.3,92.6 283.4,92.6 284.5,92.6 285.6,92.6 286.8,92.6 287.9,92.6 289.0,92.6 290.1,92.6 291.2,92.6 292.3,92.6 293.4,92.6 294.5,92.6 295.6,92.6 296.8,92.6 297.9,92.6 299.0,92.6 300.1,92.6 301.2,92.6 302.3,92.6 303.4,92.6 304.6,92.6 305.7,92.6 306.8,92.6 307.9,92.6 309.0,92.6\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">average</text>"
  ],
  [
   "Reflection for a weighted symmetric kernel",
   "Reflect around the midpoint",
   "math_mc-037",
   "f(x)=1/(1+(x−1)²) is symmetric around x=1; the paired points x=0.5 and 1.5 have equal heights.",
   "What does x average to after pairing x and 2−x?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Pair equal heights</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1.5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"79.0\" x2=\"309.0\" y2=\"79.0\" class=\"gridline\"/><text x=\"34.0\" y=\"83.0\" text-anchor=\"end\">0.5</text><line x1=\"42.0\" y1=\"34.0\" x2=\"309.0\" y2=\"34.0\" class=\"gridline\"/><text x=\"34.0\" y=\"38.0\" text-anchor=\"end\">1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,79.0 43.1,78.6 44.2,78.2 45.3,77.9 46.5,77.5 47.6,77.1 48.7,76.7 49.8,76.3 50.9,75.9 52.0,75.5 53.1,75.1 54.2,74.7 55.4,74.3 56.5,73.9 57.6,73.4 58.7,73.0 59.8,72.6 60.9,72.2 62.0,71.8 63.1,71.3 64.2,70.9 65.4,70.4 66.5,70.0 67.6,69.6 68.7,69.1 69.8,68.7 70.9,68.2 72.0,67.8 73.2,67.3 74.3,66.9 75.4,66.4 76.5,65.9 77.6,65.5 78.7,65.0 79.8,64.5 80.9,64.1 82.0,63.6 83.2,63.1 84.3,62.6 85.4,62.2 86.5,61.7 87.6,61.2 88.7,60.7 89.8,60.2 90.9,59.8 92.1,59.3 93.2,58.8 94.3,58.3 95.4,57.8 96.5,57.3 97.6,56.8 98.7,56.4 99.8,55.9 101.0,55.4 102.1,54.9 103.2,54.4 104.3,53.9 105.4,53.4 106.5,53.0 107.6,52.5 108.8,52.0 109.9,51.5 111.0,51.0 112.1,50.6 113.2,50.1 114.3,49.6 115.4,49.2 116.5,48.7 117.6,48.2 118.8,47.8 119.9,47.3 121.0,46.9 122.1,46.4 123.2,46.0 124.3,45.5 125.4,45.1 126.5,44.7 127.7,44.2 128.8,43.8 129.9,43.4 131.0,43.0 132.1,42.6 133.2,42.2 134.3,41.8 135.4,41.4 136.6,41.1 137.7,40.7 138.8,40.3 139.9,40.0 141.0,39.6 142.1,39.3 143.2,39.0 144.4,38.6 145.5,38.3 146.6,38.0 147.7,37.7 148.8,37.5 149.9,37.2 151.0,36.9 152.1,36.7 153.2,36.4 154.4,36.2 155.5,36.0 156.6,35.8 157.7,35.6 158.8,35.4 159.9,35.2 161.0,35.0 162.2,34.9 163.3,34.7 164.4,34.6 165.5,34.5 166.6,34.4 167.7,34.3 168.8,34.2 169.9,34.2 171.1,34.1 172.2,34.1 173.3,34.0 174.4,34.0 175.5,34.0 176.6,34.0 177.7,34.0 178.8,34.1 180.0,34.1 181.1,34.2 182.2,34.2 183.3,34.3 184.4,34.4 185.5,34.5 186.6,34.6 187.7,34.7 188.9,34.9 190.0,35.0 191.1,35.2 192.2,35.4 193.3,35.6 194.4,35.8 195.5,36.0 196.6,36.2 197.8,36.4 198.9,36.7 200.0,36.9 201.1,37.2 202.2,37.5 203.3,37.7 204.4,38.0 205.5,38.3 206.7,38.6 207.8,39.0 208.9,39.3 210.0,39.6 211.1,40.0 212.2,40.3 213.3,40.7 214.4,41.1 215.6,41.4 216.7,41.8 217.8,42.2 218.9,42.6 220.0,43.0 221.1,43.4 222.2,43.8 223.3,44.2 224.5,44.7 225.6,45.1 226.7,45.5 227.8,46.0 228.9,46.4 230.0,46.9 231.1,47.3 232.2,47.8 233.3,48.2 234.5,48.7 235.6,49.2 236.7,49.6 237.8,50.1 238.9,50.6 240.0,51.0 241.1,51.5 242.2,52.0 243.4,52.5 244.5,53.0 245.6,53.4 246.7,53.9 247.8,54.4 248.9,54.9 250.0,55.4 251.2,55.9 252.3,56.4 253.4,56.8 254.5,57.3 255.6,57.8 256.7,58.3 257.8,58.8 258.9,59.3 260.0,59.8 261.2,60.2 262.3,60.7 263.4,61.2 264.5,61.7 265.6,62.2 266.7,62.6 267.8,63.1 268.9,63.6 270.1,64.1 271.2,64.5 272.3,65.0 273.4,65.5 274.5,65.9 275.6,66.4 276.7,66.9 277.9,67.3 279.0,67.8 280.1,68.2 281.2,68.7 282.3,69.1 283.4,69.6 284.5,70.0 285.6,70.4 286.8,70.9 287.9,71.3 289.0,71.8 290.1,72.2 291.2,72.6 292.3,73.0 293.4,73.4 294.5,73.9 295.6,74.3 296.8,74.7 297.9,75.1 299.0,75.5 300.1,75.9 301.2,76.3 302.3,76.7 303.4,77.1 304.6,77.5 305.7,77.9 306.8,78.2 307.9,78.6 309.0,79.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">f(x)</text><circle cx=\"108.8\" cy=\"52.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"242.2\" cy=\"52.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Half-period sign reversal",
   "Signed areas cancel over a period",
   "math_mc-038",
   "One full sine cycle has equal positive and negative signed area; absolute area is positive.",
   "Why is integral of sin over [0,2π] zero?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Opposite half cycles</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"117.5\" x2=\"309.0\" y2=\"117.5\" class=\"gridline\"/><text x=\"34.0\" y=\"121.5\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"31.5\" x2=\"309.0\" y2=\"31.5\" class=\"gridline\"/><text x=\"34.0\" y=\"35.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polygon points=\"42.0,74.5 43.7,72.8 45.3,71.1 47.0,69.4 48.7,67.8 50.3,66.1 52.0,64.5 53.7,62.8 55.4,61.2 57.0,59.6 58.7,58.0 60.4,56.5 62.0,55.0 63.7,53.5 65.4,52.0 67.0,50.6 68.7,49.2 70.4,47.9 72.0,46.5 73.7,45.3 75.4,44.1 77.0,42.9 78.7,41.8 80.4,40.7 82.0,39.7 83.7,38.7 85.4,37.8 87.1,36.9 88.7,36.1 90.4,35.4 92.1,34.7 93.7,34.1 95.4,33.6 97.1,33.1 98.7,32.6 100.4,32.3 102.1,32.0 103.7,31.8 105.4,31.6 107.1,31.5 108.8,31.5 110.4,31.5 112.1,31.6 113.8,31.8 115.4,32.0 117.1,32.3 118.8,32.6 120.4,33.1 122.1,33.6 123.8,34.1 125.4,34.7 127.1,35.4 128.8,36.1 130.4,36.9 132.1,37.8 133.8,38.7 135.4,39.7 137.1,40.7 138.8,41.8 140.5,42.9 142.1,44.1 143.8,45.3 145.5,46.5 147.1,47.9 148.8,49.2 150.5,50.6 152.1,52.0 153.8,53.5 155.5,55.0 157.1,56.5 158.8,58.0 160.5,59.6 162.2,61.2 163.8,62.8 165.5,64.5 167.2,66.1 168.8,67.8 170.5,69.4 172.2,71.1 173.8,72.8 175.5,74.5 175.5,74.5 173.8,74.5 172.2,74.5 170.5,74.5 168.8,74.5 167.2,74.5 165.5,74.5 163.8,74.5 162.2,74.5 160.5,74.5 158.8,74.5 157.1,74.5 155.5,74.5 153.8,74.5 152.1,74.5 150.5,74.5 148.8,74.5 147.1,74.5 145.5,74.5 143.8,74.5 142.1,74.5 140.5,74.5 138.8,74.5 137.1,74.5 135.4,74.5 133.8,74.5 132.1,74.5 130.4,74.5 128.8,74.5 127.1,74.5 125.4,74.5 123.8,74.5 122.1,74.5 120.4,74.5 118.8,74.5 117.1,74.5 115.4,74.5 113.8,74.5 112.1,74.5 110.4,74.5 108.8,74.5 107.1,74.5 105.4,74.5 103.7,74.5 102.1,74.5 100.4,74.5 98.7,74.5 97.1,74.5 95.4,74.5 93.7,74.5 92.1,74.5 90.4,74.5 88.7,74.5 87.1,74.5 85.4,74.5 83.7,74.5 82.0,74.5 80.4,74.5 78.7,74.5 77.0,74.5 75.4,74.5 73.7,74.5 72.0,74.5 70.4,74.5 68.7,74.5 67.0,74.5 65.4,74.5 63.7,74.5 62.0,74.5 60.4,74.5 58.7,74.5 57.0,74.5 55.4,74.5 53.7,74.5 52.0,74.5 50.3,74.5 48.7,74.5 47.0,74.5 45.3,74.5 43.7,74.5 42.0,74.5\" class=\"warn-fill\"/><polygon points=\"175.5,74.5 177.2,76.2 178.8,77.9 180.5,79.6 182.2,81.2 183.8,82.9 185.5,84.5 187.2,86.2 188.9,87.8 190.5,89.4 192.2,91.0 193.9,92.5 195.5,94.0 197.2,95.5 198.9,97.0 200.5,98.4 202.2,99.8 203.9,101.1 205.5,102.5 207.2,103.7 208.9,104.9 210.5,106.1 212.2,107.2 213.9,108.3 215.6,109.3 217.2,110.3 218.9,111.2 220.6,112.1 222.2,112.9 223.9,113.6 225.6,114.3 227.2,114.9 228.9,115.4 230.6,115.9 232.2,116.4 233.9,116.7 235.6,117.0 237.2,117.2 238.9,117.4 240.6,117.5 242.2,117.5 243.9,117.5 245.6,117.4 247.3,117.2 248.9,117.0 250.6,116.7 252.3,116.4 253.9,115.9 255.6,115.4 257.3,114.9 258.9,114.3 260.6,113.6 262.3,112.9 263.9,112.1 265.6,111.2 267.3,110.3 268.9,109.3 270.6,108.3 272.3,107.2 274.0,106.1 275.6,104.9 277.3,103.7 279.0,102.5 280.6,101.1 282.3,99.8 284.0,98.4 285.6,97.0 287.3,95.5 289.0,94.0 290.6,92.5 292.3,91.0 294.0,89.4 295.6,87.8 297.3,86.2 299.0,84.5 300.7,82.9 302.3,81.2 304.0,79.6 305.7,77.9 307.3,76.2 309.0,74.5 309.0,74.5 307.3,74.5 305.7,74.5 304.0,74.5 302.3,74.5 300.7,74.5 299.0,74.5 297.3,74.5 295.6,74.5 294.0,74.5 292.3,74.5 290.6,74.5 289.0,74.5 287.3,74.5 285.6,74.5 284.0,74.5 282.3,74.5 280.6,74.5 279.0,74.5 277.3,74.5 275.6,74.5 274.0,74.5 272.3,74.5 270.6,74.5 268.9,74.5 267.3,74.5 265.6,74.5 263.9,74.5 262.3,74.5 260.6,74.5 258.9,74.5 257.3,74.5 255.6,74.5 253.9,74.5 252.3,74.5 250.6,74.5 248.9,74.5 247.3,74.5 245.6,74.5 243.9,74.5 242.2,74.5 240.6,74.5 238.9,74.5 237.2,74.5 235.6,74.5 233.9,74.5 232.2,74.5 230.6,74.5 228.9,74.5 227.2,74.5 225.6,74.5 223.9,74.5 222.2,74.5 220.6,74.5 218.9,74.5 217.2,74.5 215.6,74.5 213.9,74.5 212.2,74.5 210.5,74.5 208.9,74.5 207.2,74.5 205.5,74.5 203.9,74.5 202.2,74.5 200.5,74.5 198.9,74.5 197.2,74.5 195.5,74.5 193.9,74.5 192.2,74.5 190.5,74.5 188.9,74.5 187.2,74.5 185.5,74.5 183.8,74.5 182.2,74.5 180.5,74.5 178.8,74.5 177.2,74.5 175.5,74.5\" class=\"warn-fill\"/><polyline points=\"42.0,74.5 43.1,73.4 44.2,72.2 45.3,71.1 46.5,70.0 47.6,68.9 48.7,67.8 49.8,66.7 50.9,65.6 52.0,64.5 53.1,63.4 54.2,62.3 55.4,61.2 56.5,60.1 57.6,59.1 58.7,58.0 59.8,57.0 60.9,56.0 62.0,55.0 63.1,54.0 64.2,53.0 65.4,52.0 66.5,51.1 67.6,50.1 68.7,49.2 69.8,48.3 70.9,47.4 72.0,46.5 73.2,45.7 74.3,44.9 75.4,44.1 76.5,43.3 77.6,42.5 78.7,41.8 79.8,41.0 80.9,40.4 82.0,39.7 83.2,39.0 84.3,38.4 85.4,37.8 86.5,37.2 87.6,36.7 88.7,36.1 89.8,35.6 90.9,35.2 92.1,34.7 93.2,34.3 94.3,33.9 95.4,33.6 96.5,33.2 97.6,32.9 98.7,32.6 99.9,32.4 101.0,32.2 102.1,32.0 103.2,31.8 104.3,31.7 105.4,31.6 106.5,31.5 107.6,31.5 108.7,31.5 109.9,31.5 111.0,31.5 112.1,31.6 113.2,31.7 114.3,31.8 115.4,32.0 116.5,32.2 117.6,32.4 118.8,32.6 119.9,32.9 121.0,33.2 122.1,33.6 123.2,33.9 124.3,34.3 125.4,34.7 126.5,35.2 127.7,35.6 128.8,36.1 129.9,36.7 131.0,37.2 132.1,37.8 133.2,38.4 134.3,39.0 135.4,39.7 136.6,40.4 137.7,41.0 138.8,41.8 139.9,42.5 141.0,43.3 142.1,44.1 143.2,44.9 144.3,45.7 145.5,46.5 146.6,47.4 147.7,48.3 148.8,49.2 149.9,50.1 151.0,51.1 152.1,52.0 153.2,53.0 154.4,54.0 155.5,55.0 156.6,56.0 157.7,57.0 158.8,58.0 159.9,59.1 161.0,60.1 162.2,61.2 163.3,62.3 164.4,63.4 165.5,64.5 166.6,65.6 167.7,66.7 168.8,67.8 169.9,68.9 171.1,70.0 172.2,71.1 173.3,72.2 174.4,73.4 175.5,74.5 176.6,75.6 177.7,76.8 178.8,77.9 179.9,79.0 181.1,80.1 182.2,81.2 183.3,82.3 184.4,83.4 185.5,84.5 186.6,85.6 187.7,86.7 188.9,87.8 190.0,88.9 191.1,89.9 192.2,91.0 193.3,92.0 194.4,93.0 195.5,94.0 196.6,95.0 197.7,96.0 198.9,97.0 200.0,97.9 201.1,98.9 202.2,99.8 203.3,100.7 204.4,101.6 205.5,102.5 206.7,103.3 207.8,104.1 208.9,104.9 210.0,105.7 211.1,106.5 212.2,107.2 213.3,108.0 214.4,108.6 215.6,109.3 216.7,110.0 217.8,110.6 218.9,111.2 220.0,111.8 221.1,112.3 222.2,112.9 223.3,113.4 224.4,113.8 225.6,114.3 226.7,114.7 227.8,115.1 228.9,115.4 230.0,115.8 231.1,116.1 232.2,116.4 233.3,116.6 234.5,116.8 235.6,117.0 236.7,117.2 237.8,117.3 238.9,117.4 240.0,117.5 241.1,117.5 242.2,117.5 243.4,117.5 244.5,117.5 245.6,117.4 246.7,117.3 247.8,117.2 248.9,117.0 250.0,116.8 251.2,116.6 252.3,116.4 253.4,116.1 254.5,115.8 255.6,115.4 256.7,115.1 257.8,114.7 258.9,114.3 260.0,113.8 261.2,113.4 262.3,112.9 263.4,112.3 264.5,111.8 265.6,111.2 266.7,110.6 267.8,110.0 268.9,109.3 270.1,108.6 271.2,108.0 272.3,107.2 273.4,106.5 274.5,105.7 275.6,104.9 276.7,104.1 277.9,103.3 279.0,102.5 280.1,101.6 281.2,100.7 282.3,99.8 283.4,98.9 284.5,97.9 285.6,97.0 286.8,96.0 287.9,95.0 289.0,94.0 290.1,93.0 291.2,92.0 292.3,91.0 293.4,89.9 294.5,88.9 295.6,87.8 296.8,86.7 297.9,85.6 299.0,84.5 300.1,83.4 301.2,82.3 302.3,81.2 303.4,80.1 304.6,79.0 305.7,77.9 306.8,76.8 307.9,75.6 309.0,74.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin x</text>"
  ],
  [
   "Area with an x-axis intersection",
   "Split positive and negative areas",
   "math_mc-039",
   "For y=x²−1 on [−2,2], the graph crosses the x-axis at −1 and +1. Integrate the absolute value by three intervals.",
   "At which x values do the area signs change?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Split at both zeros</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"97.0\" x2=\"309.0\" y2=\"97.0\" class=\"gridline\"/><text x=\"34.0\" y=\"101.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"52.0\" x2=\"309.0\" y2=\"52.0\" class=\"gridline\"/><text x=\"34.0\" y=\"56.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"97.0\" x2=\"309.0\" y2=\"97.0\"/><polygon points=\"42.0,29.5 42.8,30.6 43.7,31.7 44.5,32.8 45.3,33.9 46.2,35.0 47.0,36.1 47.8,37.2 48.7,38.3 49.5,39.3 50.3,40.4 51.2,41.4 52.0,42.5 52.8,43.5 53.7,44.6 54.5,45.6 55.3,46.6 56.2,47.6 57.0,48.6 57.9,49.6 58.7,50.6 59.5,51.6 60.4,52.5 61.2,53.5 62.0,54.5 62.9,55.4 63.7,56.4 64.5,57.3 65.4,58.2 66.2,59.2 67.0,60.1 67.9,61.0 68.7,61.9 69.5,62.8 70.4,63.7 71.2,64.6 72.0,65.4 72.9,66.3 73.7,67.2 74.5,68.0 75.4,68.9 76.2,69.7 77.0,70.5 77.9,71.4 78.7,72.2 79.5,73.0 80.4,73.8 81.2,74.6 82.1,75.4 82.9,76.2 83.7,77.0 84.6,77.7 85.4,78.5 86.2,79.2 87.1,80.0 87.9,80.7 88.7,81.5 89.6,82.2 90.4,82.9 91.2,83.6 92.1,84.3 92.9,85.0 93.7,85.7 94.6,86.4 95.4,87.1 96.2,87.8 97.1,88.4 97.9,89.1 98.7,89.7 99.6,90.4 100.4,91.0 101.2,91.7 102.1,92.3 102.9,92.9 103.7,93.5 104.6,94.1 105.4,94.7 106.2,95.3 107.1,95.9 107.9,96.4 108.8,97.0 108.8,97.0 107.9,97.0 107.1,97.0 106.2,97.0 105.4,97.0 104.6,97.0 103.7,97.0 102.9,97.0 102.1,97.0 101.2,97.0 100.4,97.0 99.6,97.0 98.7,97.0 97.9,97.0 97.1,97.0 96.2,97.0 95.4,97.0 94.6,97.0 93.7,97.0 92.9,97.0 92.1,97.0 91.2,97.0 90.4,97.0 89.6,97.0 88.7,97.0 87.9,97.0 87.1,97.0 86.2,97.0 85.4,97.0 84.6,97.0 83.7,97.0 82.9,97.0 82.1,97.0 81.2,97.0 80.4,97.0 79.5,97.0 78.7,97.0 77.9,97.0 77.0,97.0 76.2,97.0 75.4,97.0 74.5,97.0 73.7,97.0 72.9,97.0 72.0,97.0 71.2,97.0 70.4,97.0 69.5,97.0 68.7,97.0 67.9,97.0 67.0,97.0 66.2,97.0 65.4,97.0 64.5,97.0 63.7,97.0 62.9,97.0 62.0,97.0 61.2,97.0 60.4,97.0 59.5,97.0 58.7,97.0 57.9,97.0 57.0,97.0 56.2,97.0 55.3,97.0 54.5,97.0 53.7,97.0 52.8,97.0 52.0,97.0 51.2,97.0 50.3,97.0 49.5,97.0 48.7,97.0 47.8,97.0 47.0,97.0 46.2,97.0 45.3,97.0 44.5,97.0 43.7,97.0 42.8,97.0 42.0,97.0\" class=\"warn-fill\"/><polygon points=\"108.8,97.0 110.4,98.1 112.1,99.2 113.8,100.2 115.4,101.3 117.1,102.3 118.8,103.2 120.4,104.2 122.1,105.1 123.8,106.0 125.4,106.8 127.1,107.7 128.8,108.5 130.4,109.2 132.1,110.0 133.8,110.7 135.4,111.4 137.1,112.1 138.8,112.7 140.5,113.3 142.1,113.9 143.8,114.4 145.5,114.9 147.1,115.4 148.8,115.9 150.5,116.3 152.1,116.7 153.8,117.1 155.5,117.5 157.1,117.8 158.8,118.1 160.5,118.4 162.2,118.6 163.8,118.8 165.5,119.0 167.2,119.1 168.8,119.3 170.5,119.4 172.2,119.4 173.8,119.5 175.5,119.5 177.2,119.5 178.8,119.4 180.5,119.4 182.2,119.3 183.8,119.1 185.5,119.0 187.2,118.8 188.9,118.6 190.5,118.4 192.2,118.1 193.9,117.8 195.5,117.5 197.2,117.1 198.9,116.7 200.5,116.3 202.2,115.9 203.9,115.4 205.5,114.9 207.2,114.4 208.9,113.9 210.5,113.3 212.2,112.7 213.9,112.1 215.6,111.4 217.2,110.7 218.9,110.0 220.6,109.2 222.2,108.5 223.9,107.7 225.6,106.8 227.2,106.0 228.9,105.1 230.6,104.2 232.2,103.2 233.9,102.3 235.6,101.3 237.2,100.2 238.9,99.2 240.6,98.1 242.2,97.0 242.2,97.0 240.6,97.0 238.9,97.0 237.2,97.0 235.6,97.0 233.9,97.0 232.2,97.0 230.6,97.0 228.9,97.0 227.2,97.0 225.6,97.0 223.9,97.0 222.2,97.0 220.6,97.0 218.9,97.0 217.2,97.0 215.6,97.0 213.9,97.0 212.2,97.0 210.5,97.0 208.9,97.0 207.2,97.0 205.5,97.0 203.9,97.0 202.2,97.0 200.5,97.0 198.9,97.0 197.2,97.0 195.5,97.0 193.9,97.0 192.2,97.0 190.5,97.0 188.9,97.0 187.2,97.0 185.5,97.0 183.8,97.0 182.2,97.0 180.5,97.0 178.8,97.0 177.2,97.0 175.5,97.0 173.8,97.0 172.2,97.0 170.5,97.0 168.8,97.0 167.2,97.0 165.5,97.0 163.8,97.0 162.2,97.0 160.5,97.0 158.8,97.0 157.1,97.0 155.5,97.0 153.8,97.0 152.1,97.0 150.5,97.0 148.8,97.0 147.1,97.0 145.5,97.0 143.8,97.0 142.1,97.0 140.5,97.0 138.8,97.0 137.1,97.0 135.4,97.0 133.8,97.0 132.1,97.0 130.4,97.0 128.8,97.0 127.1,97.0 125.4,97.0 123.8,97.0 122.1,97.0 120.4,97.0 118.8,97.0 117.1,97.0 115.4,97.0 113.8,97.0 112.1,97.0 110.4,97.0 108.8,97.0\" class=\"warn-fill\"/><polygon points=\"242.2,97.0 243.1,96.4 243.9,95.9 244.8,95.3 245.6,94.7 246.4,94.1 247.3,93.5 248.1,92.9 248.9,92.3 249.8,91.7 250.6,91.0 251.4,90.4 252.3,89.7 253.1,89.1 253.9,88.4 254.8,87.8 255.6,87.1 256.4,86.4 257.3,85.7 258.1,85.0 258.9,84.3 259.8,83.6 260.6,82.9 261.4,82.2 262.3,81.5 263.1,80.7 263.9,80.0 264.8,79.2 265.6,78.5 266.4,77.7 267.3,77.0 268.1,76.2 268.9,75.4 269.8,74.6 270.6,73.8 271.5,73.0 272.3,72.2 273.1,71.4 274.0,70.5 274.8,69.7 275.6,68.9 276.5,68.0 277.3,67.2 278.1,66.3 279.0,65.4 279.8,64.6 280.6,63.7 281.5,62.8 282.3,61.9 283.1,61.0 284.0,60.1 284.8,59.2 285.6,58.2 286.5,57.3 287.3,56.4 288.1,55.4 289.0,54.5 289.8,53.5 290.6,52.5 291.5,51.6 292.3,50.6 293.1,49.6 294.0,48.6 294.8,47.6 295.6,46.6 296.5,45.6 297.3,44.6 298.2,43.5 299.0,42.5 299.8,41.4 300.7,40.4 301.5,39.3 302.3,38.3 303.2,37.2 304.0,36.1 304.8,35.0 305.7,33.9 306.5,32.8 307.3,31.7 308.2,30.6 309.0,29.5 309.0,97.0 308.2,97.0 307.3,97.0 306.5,97.0 305.7,97.0 304.8,97.0 304.0,97.0 303.2,97.0 302.3,97.0 301.5,97.0 300.7,97.0 299.8,97.0 299.0,97.0 298.2,97.0 297.3,97.0 296.5,97.0 295.6,97.0 294.8,97.0 294.0,97.0 293.1,97.0 292.3,97.0 291.5,97.0 290.6,97.0 289.8,97.0 289.0,97.0 288.1,97.0 287.3,97.0 286.5,97.0 285.6,97.0 284.8,97.0 284.0,97.0 283.1,97.0 282.3,97.0 281.5,97.0 280.6,97.0 279.8,97.0 279.0,97.0 278.1,97.0 277.3,97.0 276.5,97.0 275.6,97.0 274.8,97.0 274.0,97.0 273.1,97.0 272.3,97.0 271.5,97.0 270.6,97.0 269.8,97.0 268.9,97.0 268.1,97.0 267.3,97.0 266.4,97.0 265.6,97.0 264.8,97.0 263.9,97.0 263.1,97.0 262.3,97.0 261.4,97.0 260.6,97.0 259.8,97.0 258.9,97.0 258.1,97.0 257.3,97.0 256.4,97.0 255.6,97.0 254.8,97.0 253.9,97.0 253.1,97.0 252.3,97.0 251.4,97.0 250.6,97.0 249.8,97.0 248.9,97.0 248.1,97.0 247.3,97.0 246.4,97.0 245.6,97.0 244.8,97.0 243.9,97.0 243.1,97.0 242.2,97.0\" class=\"warn-fill\"/><polyline points=\"42.0,29.5 43.1,31.0 44.2,32.5 45.3,33.9 46.5,35.4 47.6,36.8 48.7,38.3 49.8,39.7 50.9,41.1 52.0,42.5 53.1,43.9 54.2,45.2 55.3,46.6 56.5,47.9 57.6,49.3 58.7,50.6 59.8,51.9 60.9,53.2 62.0,54.5 63.1,55.7 64.2,57.0 65.4,58.2 66.5,59.5 67.6,60.7 68.7,61.9 69.8,63.1 70.9,64.3 72.0,65.4 73.2,66.6 74.3,67.7 75.4,68.9 76.5,70.0 77.6,71.1 78.7,72.2 79.8,73.3 80.9,74.3 82.1,75.4 83.2,76.4 84.3,77.5 85.4,78.5 86.5,79.5 87.6,80.5 88.7,81.5 89.8,82.4 91.0,83.4 92.1,84.3 93.2,85.3 94.3,86.2 95.4,87.1 96.5,88.0 97.6,88.9 98.7,89.7 99.8,90.6 101.0,91.4 102.1,92.3 103.2,93.1 104.3,93.9 105.4,94.7 106.5,95.5 107.6,96.2 108.8,97.0 109.9,97.7 111.0,98.5 112.1,99.2 113.2,99.9 114.3,100.6 115.4,101.3 116.5,101.9 117.6,102.6 118.8,103.2 119.9,103.9 121.0,104.5 122.1,105.1 123.2,105.7 124.3,106.3 125.4,106.8 126.5,107.4 127.7,107.9 128.8,108.5 129.9,109.0 131.0,109.5 132.1,110.0 133.2,110.5 134.3,110.9 135.4,111.4 136.6,111.8 137.7,112.3 138.8,112.7 139.9,113.1 141.0,113.5 142.1,113.9 143.2,114.2 144.4,114.6 145.5,114.9 146.6,115.3 147.7,115.6 148.8,115.9 149.9,116.2 151.0,116.5 152.1,116.7 153.2,117.0 154.4,117.2 155.5,117.5 156.6,117.7 157.7,117.9 158.8,118.1 159.9,118.3 161.0,118.4 162.2,118.6 163.3,118.7 164.4,118.9 165.5,119.0 166.6,119.1 167.7,119.2 168.8,119.3 169.9,119.3 171.1,119.4 172.2,119.4 173.3,119.5 174.4,119.5 175.5,119.5 176.6,119.5 177.7,119.5 178.8,119.4 180.0,119.4 181.1,119.3 182.2,119.3 183.3,119.2 184.4,119.1 185.5,119.0 186.6,118.9 187.7,118.7 188.9,118.6 190.0,118.4 191.1,118.3 192.2,118.1 193.3,117.9 194.4,117.7 195.5,117.5 196.6,117.2 197.8,117.0 198.9,116.7 200.0,116.5 201.1,116.2 202.2,115.9 203.3,115.6 204.4,115.3 205.5,114.9 206.7,114.6 207.8,114.2 208.9,113.9 210.0,113.5 211.1,113.1 212.2,112.7 213.3,112.3 214.4,111.8 215.6,111.4 216.7,110.9 217.8,110.5 218.9,110.0 220.0,109.5 221.1,109.0 222.2,108.5 223.3,107.9 224.5,107.4 225.6,106.8 226.7,106.3 227.8,105.7 228.9,105.1 230.0,104.5 231.1,103.9 232.2,103.2 233.3,102.6 234.5,101.9 235.6,101.3 236.7,100.6 237.8,99.9 238.9,99.2 240.0,98.5 241.1,97.7 242.2,97.0 243.4,96.2 244.5,95.5 245.6,94.7 246.7,93.9 247.8,93.1 248.9,92.3 250.0,91.4 251.2,90.6 252.3,89.7 253.4,88.9 254.5,88.0 255.6,87.1 256.7,86.2 257.8,85.3 258.9,84.3 260.0,83.4 261.2,82.4 262.3,81.5 263.4,80.5 264.5,79.5 265.6,78.5 266.7,77.5 267.8,76.4 268.9,75.4 270.1,74.3 271.2,73.3 272.3,72.2 273.4,71.1 274.5,70.0 275.6,68.9 276.7,67.7 277.9,66.6 279.0,65.4 280.1,64.3 281.2,63.1 282.3,61.9 283.4,60.7 284.5,59.5 285.6,58.2 286.8,57.0 287.9,55.7 289.0,54.5 290.1,53.2 291.2,51.9 292.3,50.6 293.4,49.3 294.5,47.9 295.6,46.6 296.8,45.2 297.9,43.9 299.0,42.5 300.1,41.1 301.2,39.7 302.3,38.3 303.4,36.8 304.6,35.4 305.7,33.9 306.8,32.5 307.9,31.0 309.0,29.5\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x²−1</text>"
  ],
  [
   "Area of a parabolic cap",
   "A parabola cap occupies two-thirds of its box",
   "math_mc-040",
   "For a=2 and h=3, cap y=3(1−x²/4) has area 8 while its bounding rectangle has area 12.",
   "What fraction of the bounding rectangle is the cap?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Width 4, height 3</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"48.4\" y1=\"25.0\" x2=\"48.4\" y2=\"124.0\" class=\"gridline\"/><text x=\"48.4\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"111.9\" y1=\"25.0\" x2=\"111.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"111.9\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"239.1\" y1=\"25.0\" x2=\"239.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"239.1\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"302.6\" y1=\"25.0\" x2=\"302.6\" y2=\"124.0\" class=\"gridline\"/><text x=\"302.6\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"94.0\" x2=\"309.0\" y2=\"94.0\" class=\"gridline\"/><text x=\"34.0\" y=\"98.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"64.0\" x2=\"309.0\" y2=\"64.0\" class=\"gridline\"/><text x=\"34.0\" y=\"68.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"34.0\" x2=\"309.0\" y2=\"34.0\" class=\"gridline\"/><text x=\"34.0\" y=\"38.0\" text-anchor=\"end\">3</text><line x1=\"48.4\" y1=\"25.0\" x2=\"48.4\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"302.6\" y1=\"25.0\" x2=\"302.6\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"34.0\" x2=\"309.0\" y2=\"34.0\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polygon points=\"48.4,124.0 51.5,119.6 54.7,115.2 57.9,111.0 61.1,106.9 64.2,102.9 67.4,99.0 70.6,95.3 73.8,91.6 77.0,88.1 80.1,84.6 83.3,81.3 86.5,78.1 89.7,75.0 92.9,72.0 96.0,69.2 99.2,66.4 102.4,63.8 105.6,61.2 108.8,58.8 111.9,56.5 115.1,54.3 118.3,52.2 121.5,50.3 124.6,48.4 127.8,46.7 131.0,45.0 134.2,43.5 137.4,42.1 140.5,40.8 143.7,39.6 146.9,38.6 150.1,37.6 153.2,36.8 156.4,36.0 159.6,35.4 162.8,34.9 166.0,34.5 169.1,34.2 172.3,34.1 175.5,34.0 178.7,34.1 181.9,34.2 185.0,34.5 188.2,34.9 191.4,35.4 194.6,36.0 197.8,36.8 200.9,37.6 204.1,38.6 207.3,39.6 210.5,40.8 213.6,42.1 216.8,43.5 220.0,45.0 223.2,46.7 226.4,48.4 229.5,50.3 232.7,52.2 235.9,54.3 239.1,56.5 242.2,58.8 245.4,61.2 248.6,63.8 251.8,66.4 255.0,69.2 258.1,72.0 261.3,75.0 264.5,78.1 267.7,81.3 270.9,84.6 274.0,88.1 277.2,91.6 280.4,95.3 283.6,99.0 286.8,102.9 289.9,106.9 293.1,111.0 296.3,115.2 299.5,119.6 302.6,124.0 302.6,124.0 299.5,124.0 296.3,124.0 293.1,124.0 289.9,124.0 286.8,124.0 283.6,124.0 280.4,124.0 277.2,124.0 274.0,124.0 270.9,124.0 267.7,124.0 264.5,124.0 261.3,124.0 258.1,124.0 255.0,124.0 251.8,124.0 248.6,124.0 245.4,124.0 242.2,124.0 239.1,124.0 235.9,124.0 232.7,124.0 229.5,124.0 226.4,124.0 223.2,124.0 220.0,124.0 216.8,124.0 213.6,124.0 210.5,124.0 207.3,124.0 204.1,124.0 200.9,124.0 197.8,124.0 194.6,124.0 191.4,124.0 188.2,124.0 185.0,124.0 181.9,124.0 178.7,124.0 175.5,124.0 172.3,124.0 169.1,124.0 166.0,124.0 162.8,124.0 159.6,124.0 156.4,124.0 153.2,124.0 150.1,124.0 146.9,124.0 143.7,124.0 140.5,124.0 137.4,124.0 134.2,124.0 131.0,124.0 127.8,124.0 124.6,124.0 121.5,124.0 118.3,124.0 115.1,124.0 111.9,124.0 108.8,124.0 105.6,124.0 102.4,124.0 99.2,124.0 96.0,124.0 92.9,124.0 89.7,124.0 86.5,124.0 83.3,124.0 80.1,124.0 77.0,124.0 73.8,124.0 70.6,124.0 67.4,124.0 64.2,124.0 61.1,124.0 57.9,124.0 54.7,124.0 51.5,124.0 48.4,124.0\" class=\"warn-fill\"/><polyline points=\"48.4,124.0 49.4,122.5 50.5,121.0 51.5,119.6 52.6,118.1 53.7,116.7 54.7,115.2 55.8,113.8 56.8,112.4 57.9,111.0 59.0,109.6 60.0,108.3 61.1,106.9 62.1,105.6 63.2,104.2 64.2,102.9 65.3,101.6 66.4,100.3 67.4,99.0 68.5,97.8 69.5,96.5 70.6,95.3 71.7,94.0 72.7,92.8 73.8,91.6 74.8,90.4 75.9,89.2 77.0,88.1 78.0,86.9 79.1,85.8 80.1,84.6 81.2,83.5 82.3,82.4 83.3,81.3 84.4,80.2 85.4,79.2 86.5,78.1 87.6,77.1 88.6,76.0 89.7,75.0 90.7,74.0 91.8,73.0 92.9,72.0 93.9,71.1 95.0,70.1 96.0,69.2 97.1,68.2 98.2,67.3 99.2,66.4 100.3,65.5 101.3,64.6 102.4,63.8 103.5,62.9 104.5,62.1 105.6,61.2 106.6,60.4 107.7,59.6 108.8,58.8 109.8,58.0 110.9,57.3 111.9,56.5 113.0,55.8 114.0,55.0 115.1,54.3 116.2,53.6 117.2,52.9 118.3,52.2 119.3,51.6 120.4,50.9 121.5,50.3 122.5,49.6 123.6,49.0 124.6,48.4 125.7,47.8 126.8,47.2 127.8,46.7 128.9,46.1 129.9,45.6 131.0,45.0 132.1,44.5 133.1,44.0 134.2,43.5 135.2,43.0 136.3,42.6 137.4,42.1 138.4,41.7 139.5,41.2 140.5,40.8 141.6,40.4 142.7,40.0 143.7,39.6 144.8,39.3 145.8,38.9 146.9,38.6 148.0,38.2 149.0,37.9 150.1,37.6 151.1,37.3 152.2,37.0 153.2,36.8 154.3,36.5 155.4,36.3 156.4,36.0 157.5,35.8 158.5,35.6 159.6,35.4 160.7,35.2 161.7,35.1 162.8,34.9 163.8,34.8 164.9,34.6 166.0,34.5 167.0,34.4 168.1,34.3 169.1,34.2 170.2,34.2 171.3,34.1 172.3,34.1 173.4,34.0 174.4,34.0 175.5,34.0 176.6,34.0 177.6,34.0 178.7,34.1 179.7,34.1 180.8,34.2 181.9,34.2 182.9,34.3 184.0,34.4 185.0,34.5 186.1,34.6 187.2,34.8 188.2,34.9 189.3,35.1 190.3,35.2 191.4,35.4 192.5,35.6 193.5,35.8 194.6,36.0 195.6,36.3 196.7,36.5 197.8,36.8 198.8,37.0 199.9,37.3 200.9,37.6 202.0,37.9 203.0,38.2 204.1,38.6 205.2,38.9 206.2,39.3 207.3,39.6 208.3,40.0 209.4,40.4 210.5,40.8 211.5,41.2 212.6,41.7 213.6,42.1 214.7,42.6 215.8,43.0 216.8,43.5 217.9,44.0 218.9,44.5 220.0,45.0 221.1,45.6 222.1,46.1 223.2,46.7 224.2,47.2 225.3,47.8 226.4,48.4 227.4,49.0 228.5,49.6 229.5,50.3 230.6,50.9 231.7,51.6 232.7,52.2 233.8,52.9 234.8,53.6 235.9,54.3 237.0,55.0 238.0,55.8 239.1,56.5 240.1,57.3 241.2,58.0 242.2,58.8 243.3,59.6 244.4,60.4 245.4,61.2 246.5,62.1 247.5,62.9 248.6,63.8 249.7,64.6 250.7,65.5 251.8,66.4 252.8,67.3 253.9,68.2 255.0,69.2 256.0,70.1 257.1,71.1 258.1,72.0 259.2,73.0 260.3,74.0 261.3,75.0 262.4,76.0 263.4,77.1 264.5,78.1 265.6,79.2 266.6,80.2 267.7,81.3 268.7,82.4 269.8,83.5 270.9,84.6 271.9,85.8 273.0,86.9 274.0,88.1 275.1,89.2 276.2,90.4 277.2,91.6 278.3,92.8 279.3,94.0 280.4,95.3 281.5,96.5 282.5,97.8 283.6,99.0 284.6,100.3 285.7,101.6 286.8,102.9 287.8,104.2 288.9,105.6 289.9,106.9 291.0,108.3 292.0,109.6 293.1,111.0 294.2,112.4 295.2,113.8 296.3,115.2 297.3,116.7 298.4,118.1 299.5,119.6 300.5,121.0 301.6,122.5 302.6,124.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">cap</text>"
  ],
  [
   "Area between parabola and secant line",
   "Width-cubed shortcut",
   "math_mc-041",
   "The line 4x−3 and parabola x² intersect at x=1,3; the region is the area of their quadratic difference.",
   "What is the area when the gap coefficient is 1 and width equals 2?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Shade between curves</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"72.8\" y1=\"25.0\" x2=\"72.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"72.8\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"124.2\" y1=\"25.0\" x2=\"124.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"124.2\" y=\"141.0\" text-anchor=\"middle\">1.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"226.8\" y1=\"25.0\" x2=\"226.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"226.8\" y=\"141.0\" text-anchor=\"middle\">2.5</text><line x1=\"278.2\" y1=\"25.0\" x2=\"278.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"278.2\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"116.9\" x2=\"309.0\" y2=\"116.9\" class=\"gridline\"/><text x=\"34.0\" y=\"120.9\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"96.4\" x2=\"309.0\" y2=\"96.4\" class=\"gridline\"/><text x=\"34.0\" y=\"100.4\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"76.0\" x2=\"309.0\" y2=\"76.0\" class=\"gridline\"/><text x=\"34.0\" y=\"80.0\" text-anchor=\"end\">5</text><line x1=\"42.0\" y1=\"55.6\" x2=\"309.0\" y2=\"55.6\" class=\"gridline\"/><text x=\"34.0\" y=\"59.6\" text-anchor=\"end\">7</text><line x1=\"42.0\" y1=\"35.2\" x2=\"309.0\" y2=\"35.2\" class=\"gridline\"/><text x=\"34.0\" y=\"39.2\" text-anchor=\"end\">9</text><polygon points=\"72.8,116.9 75.4,115.8 77.9,114.8 80.5,113.8 83.1,112.8 85.6,111.8 88.2,110.7 90.8,109.7 93.3,108.7 95.9,107.7 98.5,106.6 101.0,105.6 103.6,104.6 106.2,103.6 108.8,102.6 111.3,101.5 113.9,100.5 116.5,99.5 119.0,98.5 121.6,97.5 124.2,96.4 126.7,95.4 129.3,94.4 131.9,93.4 134.4,92.4 137.0,91.3 139.6,90.3 142.1,89.3 144.7,88.3 147.3,87.3 149.8,86.2 152.4,85.2 155.0,84.2 157.5,83.2 160.1,82.2 162.7,81.1 165.2,80.1 167.8,79.1 170.4,78.1 172.9,77.1 175.5,76.0 178.1,75.0 180.6,74.0 183.2,73.0 185.8,71.9 188.3,70.9 190.9,69.9 193.5,68.9 196.0,67.9 198.6,66.8 201.2,65.8 203.7,64.8 206.3,63.8 208.9,62.8 211.4,61.7 214.0,60.7 216.6,59.7 219.1,58.7 221.7,57.7 224.3,56.6 226.8,55.6 229.4,54.6 232.0,53.6 234.5,52.6 237.1,51.5 239.7,50.5 242.3,49.5 244.8,48.5 247.4,47.5 250.0,46.4 252.5,45.4 255.1,44.4 257.7,43.4 260.2,42.4 262.8,41.3 265.4,40.3 267.9,39.3 270.5,38.3 273.1,37.2 275.6,36.2 278.2,35.2 278.2,35.2 275.6,36.7 273.1,38.2 270.5,39.7 267.9,41.2 265.4,42.7 262.8,44.2 260.2,45.6 257.7,47.0 255.1,48.5 252.5,49.9 250.0,51.3 247.4,52.7 244.8,54.0 242.3,55.4 239.7,56.7 237.1,58.1 234.5,59.4 232.0,60.7 229.4,62.0 226.8,63.3 224.3,64.5 221.7,65.8 219.1,67.0 216.6,68.3 214.0,69.5 211.4,70.7 208.9,71.9 206.3,73.1 203.7,74.2 201.2,75.4 198.6,76.5 196.0,77.7 193.5,78.8 190.9,79.9 188.3,81.0 185.8,82.1 183.2,83.1 180.6,84.2 178.1,85.2 175.5,86.2 172.9,87.3 170.4,88.3 167.8,89.2 165.2,90.2 162.7,91.2 160.1,92.1 157.5,93.1 155.0,94.0 152.4,94.9 149.8,95.8 147.3,96.7 144.7,97.6 142.1,98.4 139.6,99.3 137.0,100.1 134.4,100.9 131.9,101.7 129.3,102.5 126.7,103.3 124.2,104.1 121.6,104.9 119.0,105.6 116.5,106.3 113.9,107.1 111.3,107.8 108.8,108.5 106.2,109.1 103.6,109.8 101.0,110.5 98.5,111.1 95.9,111.7 93.3,112.4 90.8,113.0 88.2,113.6 85.6,114.1 83.1,114.7 80.5,115.3 77.9,115.8 75.4,116.3 72.8,116.9\" class=\"warn-fill\"/><polyline points=\"42.0,122.1 43.0,121.9 44.1,121.8 45.1,121.6 46.2,121.5 47.2,121.3 48.3,121.1 49.3,121.0 50.4,120.8 51.4,120.7 52.5,120.5 53.5,120.3 54.6,120.2 55.6,120.0 56.7,119.8 57.7,119.6 58.8,119.5 59.8,119.3 60.9,119.1 61.9,118.9 63.0,118.7 64.0,118.5 65.1,118.3 66.1,118.1 67.2,117.9 68.2,117.7 69.3,117.5 70.3,117.3 71.4,117.1 72.4,116.9 73.4,116.7 74.5,116.5 75.5,116.3 76.6,116.1 77.6,115.9 78.7,115.7 79.7,115.4 80.8,115.2 81.8,115.0 82.9,114.8 83.9,114.5 85.0,114.3 86.0,114.1 87.1,113.8 88.1,113.6 89.2,113.3 90.2,113.1 91.3,112.9 92.3,112.6 93.4,112.4 94.4,112.1 95.5,111.9 96.5,111.6 97.6,111.3 98.6,111.1 99.7,110.8 100.7,110.6 101.8,110.3 102.8,110.0 103.9,109.8 104.9,109.5 105.9,109.2 107.0,108.9 108.0,108.7 109.1,108.4 110.1,108.1 111.2,107.8 112.2,107.5 113.3,107.2 114.3,106.9 115.4,106.6 116.4,106.3 117.5,106.0 118.5,105.7 119.6,105.4 120.6,105.1 121.7,104.8 122.7,104.5 123.8,104.2 124.8,103.9 125.9,103.6 126.9,103.3 128.0,102.9 129.0,102.6 130.1,102.3 131.1,102.0 132.2,101.7 133.2,101.3 134.3,101.0 135.3,100.7 136.3,100.3 137.4,100.0 138.4,99.6 139.5,99.3 140.5,99.0 141.6,98.6 142.6,98.3 143.7,97.9 144.7,97.6 145.8,97.2 146.8,96.8 147.9,96.5 148.9,96.1 150.0,95.8 151.0,95.4 152.1,95.0 153.1,94.6 154.2,94.3 155.2,93.9 156.3,93.5 157.3,93.1 158.4,92.8 159.4,92.4 160.5,92.0 161.5,91.6 162.6,91.2 163.6,90.8 164.7,90.4 165.7,90.0 166.7,89.6 167.8,89.2 168.8,88.8 169.9,88.4 170.9,88.0 172.0,87.6 173.0,87.2 174.1,86.8 175.1,86.4 176.2,86.0 177.2,85.5 178.3,85.1 179.3,84.7 180.4,84.3 181.4,83.8 182.5,83.4 183.5,83.0 184.6,82.6 185.6,82.1 186.7,81.7 187.7,81.2 188.8,80.8 189.8,80.3 190.9,79.9 191.9,79.5 193.0,79.0 194.0,78.5 195.1,78.1 196.1,77.6 197.2,77.2 198.2,76.7 199.2,76.3 200.3,75.8 201.3,75.3 202.4,74.8 203.4,74.4 204.5,73.9 205.5,73.4 206.6,72.9 207.6,72.5 208.7,72.0 209.7,71.5 210.8,71.0 211.8,70.5 212.9,70.0 213.9,69.5 215.0,69.0 216.0,68.5 217.1,68.0 218.1,67.5 219.2,67.0 220.2,66.5 221.3,66.0 222.3,65.5 223.4,65.0 224.4,64.5 225.5,64.0 226.5,63.4 227.6,62.9 228.6,62.4 229.6,61.9 230.7,61.3 231.7,60.8 232.8,60.3 233.8,59.7 234.9,59.2 235.9,58.7 237.0,58.1 238.0,57.6 239.1,57.0 240.1,56.5 241.2,56.0 242.2,55.4 243.3,54.8 244.3,54.3 245.4,53.7 246.4,53.2 247.5,52.6 248.5,52.0 249.6,51.5 250.6,50.9 251.7,50.3 252.7,49.8 253.8,49.2 254.8,48.6 255.9,48.0 256.9,47.5 258.0,46.9 259.0,46.3 260.0,45.7 261.1,45.1 262.1,44.5 263.2,43.9 264.2,43.3 265.3,42.7 266.3,42.1 267.4,41.5 268.4,40.9 269.5,40.3 270.5,39.7 271.6,39.1 272.6,38.5 273.7,37.9 274.7,37.3 275.8,36.6 276.8,36.0 277.9,35.4 278.9,34.8 280.0,34.1 281.0,33.5 282.1,32.9 283.1,32.2 284.2,31.6 285.2,31.0 286.3,30.3 287.3,29.7 288.4,29.0 289.4,28.4 290.5,27.8 291.5,27.1 292.5,26.4 293.6,25.8\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">x²</text><polyline points=\"57.4,123.0 58.4,122.6 59.5,122.2 60.5,121.8 61.5,121.3 62.5,120.9 63.6,120.5 64.6,120.1 65.6,119.7 66.6,119.3 67.7,118.9 68.7,118.5 69.7,118.1 70.8,117.7 71.8,117.3 72.8,116.9 73.8,116.4 74.9,116.0 75.9,115.6 76.9,115.2 77.9,114.8 79.0,114.4 80.0,114.0 81.0,113.6 82.0,113.2 83.1,112.8 84.1,112.4 85.1,112.0 86.2,111.5 87.2,111.1 88.2,110.7 89.2,110.3 90.3,109.9 91.3,109.5 92.3,109.1 93.3,108.7 94.4,108.3 95.4,107.9 96.4,107.5 97.5,107.1 98.5,106.6 99.5,106.2 100.5,105.8 101.6,105.4 102.6,105.0 103.6,104.6 104.6,104.2 105.7,103.8 106.7,103.4 107.7,103.0 108.8,102.6 109.8,102.2 110.8,101.8 111.8,101.3 112.9,100.9 113.9,100.5 114.9,100.1 115.9,99.7 117.0,99.3 118.0,98.9 119.0,98.5 120.0,98.1 121.1,97.7 122.1,97.3 123.1,96.9 124.2,96.4 125.2,96.0 126.2,95.6 127.2,95.2 128.3,94.8 129.3,94.4 130.3,94.0 131.3,93.6 132.4,93.2 133.4,92.8 134.4,92.4 135.4,92.0 136.5,91.5 137.5,91.1 138.5,90.7 139.6,90.3 140.6,89.9 141.6,89.5 142.6,89.1 143.7,88.7 144.7,88.3 145.7,87.9 146.7,87.5 147.8,87.1 148.8,86.6 149.8,86.2 150.9,85.8 151.9,85.4 152.9,85.0 153.9,84.6 155.0,84.2 156.0,83.8 157.0,83.4 158.0,83.0 159.1,82.6 160.1,82.2 161.1,81.7 162.2,81.3 163.2,80.9 164.2,80.5 165.2,80.1 166.3,79.7 167.3,79.3 168.3,78.9 169.3,78.5 170.4,78.1 171.4,77.7 172.4,77.3 173.4,76.8 174.5,76.4 175.5,76.0 176.5,75.6 177.6,75.2 178.6,74.8 179.6,74.4 180.6,74.0 181.7,73.6 182.7,73.2 183.7,72.8 184.7,72.4 185.8,71.9 186.8,71.5 187.8,71.1 188.9,70.7 189.9,70.3 190.9,69.9 191.9,69.5 193.0,69.1 194.0,68.7 195.0,68.3 196.0,67.9 197.1,67.5 198.1,67.0 199.1,66.6 200.1,66.2 201.2,65.8 202.2,65.4 203.2,65.0 204.3,64.6 205.3,64.2 206.3,63.8 207.3,63.4 208.4,63.0 209.4,62.6 210.4,62.2 211.4,61.7 212.5,61.3 213.5,60.9 214.5,60.5 215.6,60.1 216.6,59.7 217.6,59.3 218.6,58.9 219.7,58.5 220.7,58.1 221.7,57.7 222.7,57.3 223.8,56.8 224.8,56.4 225.8,56.0 226.8,55.6 227.9,55.2 228.9,54.8 229.9,54.4 231.0,54.0 232.0,53.6 233.0,53.2 234.0,52.8 235.1,52.4 236.1,51.9 237.1,51.5 238.1,51.1 239.2,50.7 240.2,50.3 241.2,49.9 242.3,49.5 243.3,49.1 244.3,48.7 245.3,48.3 246.4,47.9 247.4,47.5 248.4,47.0 249.4,46.6 250.5,46.2 251.5,45.8 252.5,45.4 253.5,45.0 254.6,44.6 255.6,44.2 256.6,43.8 257.7,43.4 258.7,43.0 259.7,42.6 260.7,42.1 261.8,41.7 262.8,41.3 263.8,40.9 264.8,40.5 265.9,40.1 266.9,39.7 267.9,39.3 269.0,38.9 270.0,38.5 271.0,38.1 272.0,37.7 273.1,37.2 274.1,36.8 275.1,36.4 276.1,36.0 277.2,35.6 278.2,35.2 279.2,34.8 280.2,34.4 281.3,34.0 282.3,33.6 283.3,33.2 284.4,32.8 285.4,32.3 286.4,31.9 287.4,31.5 288.5,31.1 289.5,30.7 290.5,30.3 291.5,29.9 292.6,29.5 293.6,29.1 294.6,28.7 295.6,28.3 296.7,27.9 297.7,27.4 298.7,27.0 299.8,26.6 300.8,26.2 301.8,25.8 302.8,25.4 303.9,25.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">4x−3</text><circle cx=\"72.8\" cy=\"116.9\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"278.2\" cy=\"35.2\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Horizontal-segment method for sideways parabola",
   "Horizontal strips avoid splitting branches",
   "math_mc-042",
   "Between x=y² and x=4, each horizontal strip extends from y² to 4, for −2≤y≤2.",
   "What is the width of a horizontal strip at height y?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Right minus left</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"102.7\" y1=\"25.0\" x2=\"102.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"102.7\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"163.4\" y1=\"25.0\" x2=\"163.4\" y2=\"124.0\" class=\"gridline\"/><text x=\"163.4\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"224.0\" y1=\"25.0\" x2=\"224.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"224.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"284.7\" y1=\"25.0\" x2=\"284.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"284.7\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"97.0\" x2=\"309.0\" y2=\"97.0\" class=\"gridline\"/><text x=\"34.0\" y=\"101.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"52.0\" x2=\"309.0\" y2=\"52.0\" class=\"gridline\"/><text x=\"34.0\" y=\"56.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">2</text><line x1=\"284.7\" y1=\"25.0\" x2=\"284.7\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polygon points=\"42.0,74.5 45.0,69.5 48.1,67.4 51.1,65.8 54.1,64.4 57.2,63.2 60.2,62.2 63.2,61.2 66.3,60.3 69.3,59.4 72.3,58.6 75.4,57.8 78.4,57.1 81.4,56.4 84.5,55.7 87.5,55.0 90.5,54.4 93.6,53.8 96.6,53.2 99.6,52.6 102.7,52.0 105.7,51.4 108.8,50.9 111.8,50.4 114.8,49.9 117.9,49.3 120.9,48.8 123.9,48.4 127.0,47.9 130.0,47.4 133.0,46.9 136.1,46.5 139.1,46.0 142.1,45.6 145.2,45.2 148.2,44.7 151.2,44.3 154.3,43.9 157.3,43.5 160.3,43.1 163.4,42.7 166.4,42.3 169.4,41.9 172.5,41.5 175.5,41.1 178.5,40.8 181.6,40.4 184.6,40.0 187.6,39.6 190.7,39.3 193.7,38.9 196.7,38.6 199.8,38.2 202.8,37.9 205.8,37.5 208.9,37.2 211.9,36.9 214.9,36.5 218.0,36.2 221.0,35.9 224.0,35.5 227.1,35.2 230.1,34.9 233.1,34.6 236.2,34.3 239.2,33.9 242.2,33.6 245.3,33.3 248.3,33.0 251.4,32.7 254.4,32.4 257.4,32.1 260.5,31.8 263.5,31.5 266.5,31.2 269.6,30.9 272.6,30.6 275.6,30.4 278.7,30.1 281.7,29.8 284.7,29.5 284.7,119.5 281.7,119.2 278.7,118.9 275.6,118.6 272.6,118.4 269.6,118.1 266.5,117.8 263.5,117.5 260.5,117.2 257.4,116.9 254.4,116.6 251.4,116.3 248.3,116.0 245.3,115.7 242.2,115.4 239.2,115.1 236.2,114.7 233.1,114.4 230.1,114.1 227.1,113.8 224.0,113.5 221.0,113.1 218.0,112.8 214.9,112.5 211.9,112.1 208.9,111.8 205.8,111.5 202.8,111.1 199.8,110.8 196.7,110.4 193.7,110.1 190.7,109.7 187.6,109.4 184.6,109.0 181.6,108.6 178.5,108.2 175.5,107.9 172.5,107.5 169.4,107.1 166.4,106.7 163.4,106.3 160.3,105.9 157.3,105.5 154.3,105.1 151.2,104.7 148.2,104.3 145.2,103.8 142.1,103.4 139.1,103.0 136.1,102.5 133.0,102.1 130.0,101.6 127.0,101.1 123.9,100.6 120.9,100.2 117.9,99.7 114.8,99.1 111.8,98.6 108.8,98.1 105.7,97.6 102.7,97.0 99.6,96.4 96.6,95.8 93.6,95.2 90.5,94.6 87.5,94.0 84.5,93.3 81.4,92.6 78.4,91.9 75.4,91.2 72.3,90.4 69.3,89.6 66.3,88.7 63.2,87.8 60.2,86.8 57.2,85.8 54.1,84.6 51.1,83.2 48.1,81.6 45.0,79.5 42.0,74.5\" class=\"warn-fill\"/><polyline points=\"42.0,74.5 43.0,71.6 44.0,70.4 45.0,69.5 46.0,68.7 47.1,68.0 48.1,67.4 49.1,66.8 50.1,66.3 51.1,65.8 52.1,65.3 53.1,64.9 54.1,64.4 55.1,64.0 56.2,63.6 57.2,63.2 58.2,62.9 59.2,62.5 60.2,62.2 61.2,61.8 62.2,61.5 63.2,61.2 64.2,60.9 65.3,60.6 66.3,60.3 67.3,60.0 68.3,59.7 69.3,59.4 70.3,59.1 71.3,58.9 72.3,58.6 73.4,58.3 74.4,58.1 75.4,57.8 76.4,57.6 77.4,57.3 78.4,57.1 79.4,56.8 80.4,56.6 81.4,56.4 82.5,56.1 83.5,55.9 84.5,55.7 85.5,55.5 86.5,55.2 87.5,55.0 88.5,54.8 89.5,54.6 90.5,54.4 91.6,54.2 92.6,54.0 93.6,53.8 94.6,53.6 95.6,53.4 96.6,53.2 97.6,53.0 98.6,52.8 99.6,52.6 100.7,52.4 101.7,52.2 102.7,52.0 103.7,51.8 104.7,51.6 105.7,51.4 106.7,51.3 107.7,51.1 108.8,50.9 109.8,50.7 110.8,50.5 111.8,50.4 112.8,50.2 113.8,50.0 114.8,49.9 115.8,49.7 116.8,49.5 117.9,49.3 118.9,49.2 119.9,49.0 120.9,48.8 121.9,48.7 122.9,48.5 123.9,48.4 124.9,48.2 125.9,48.0 127.0,47.9 128.0,47.7 129.0,47.6 130.0,47.4 131.0,47.3 132.0,47.1 133.0,46.9 134.0,46.8 135.0,46.6 136.1,46.5 137.1,46.3 138.1,46.2 139.1,46.0 140.1,45.9 141.1,45.7 142.1,45.6 143.1,45.5 144.1,45.3 145.2,45.2 146.2,45.0 147.2,44.9 148.2,44.7 149.2,44.6 150.2,44.5 151.2,44.3 152.2,44.2 153.2,44.0 154.3,43.9 155.3,43.8 156.3,43.6 157.3,43.5 158.3,43.4 159.3,43.2 160.3,43.1 161.3,42.9 162.4,42.8 163.4,42.7 164.4,42.5 165.4,42.4 166.4,42.3 167.4,42.2 168.4,42.0 169.4,41.9 170.4,41.8 171.5,41.6 172.5,41.5 173.5,41.4 174.5,41.3 175.5,41.1 176.5,41.0 177.5,40.9 178.5,40.8 179.5,40.6 180.6,40.5 181.6,40.4 182.6,40.3 183.6,40.1 184.6,40.0 185.6,39.9 186.6,39.8 187.6,39.6 188.6,39.5 189.7,39.4 190.7,39.3 191.7,39.2 192.7,39.0 193.7,38.9 194.7,38.8 195.7,38.7 196.7,38.6 197.8,38.5 198.8,38.3 199.8,38.2 200.8,38.1 201.8,38.0 202.8,37.9 203.8,37.8 204.8,37.6 205.8,37.5 206.9,37.4 207.9,37.3 208.9,37.2 209.9,37.1 210.9,37.0 211.9,36.9 212.9,36.7 213.9,36.6 214.9,36.5 216.0,36.4 217.0,36.3 218.0,36.2 219.0,36.1 220.0,36.0 221.0,35.9 222.0,35.7 223.0,35.6 224.0,35.5 225.1,35.4 226.1,35.3 227.1,35.2 228.1,35.1 229.1,35.0 230.1,34.9 231.1,34.8 232.1,34.7 233.1,34.6 234.2,34.5 235.2,34.4 236.2,34.3 237.2,34.1 238.2,34.0 239.2,33.9 240.2,33.8 241.2,33.7 242.2,33.6 243.3,33.5 244.3,33.4 245.3,33.3 246.3,33.2 247.3,33.1 248.3,33.0 249.3,32.9 250.3,32.8 251.4,32.7 252.4,32.6 253.4,32.5 254.4,32.4 255.4,32.3 256.4,32.2 257.4,32.1 258.4,32.0 259.4,31.9 260.5,31.8 261.5,31.7 262.5,31.6 263.5,31.5 264.5,31.4 265.5,31.3 266.5,31.2 267.5,31.1 268.5,31.0 269.6,30.9 270.6,30.8 271.6,30.7 272.6,30.6 273.6,30.5 274.6,30.4 275.6,30.4 276.6,30.3 277.6,30.2 278.7,30.1 279.7,30.0 280.7,29.9 281.7,29.8 282.7,29.7 283.7,29.6 284.7,29.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">y = √x</text><polyline points=\"42.0,74.5 43.0,77.4 44.0,78.6 45.0,79.5 46.0,80.3 47.1,81.0 48.1,81.6 49.1,82.2 50.1,82.7 51.1,83.2 52.1,83.7 53.1,84.1 54.1,84.6 55.1,85.0 56.2,85.4 57.2,85.8 58.2,86.1 59.2,86.5 60.2,86.8 61.2,87.2 62.2,87.5 63.2,87.8 64.2,88.1 65.3,88.4 66.3,88.7 67.3,89.0 68.3,89.3 69.3,89.6 70.3,89.9 71.3,90.1 72.3,90.4 73.4,90.7 74.4,90.9 75.4,91.2 76.4,91.4 77.4,91.7 78.4,91.9 79.4,92.2 80.4,92.4 81.4,92.6 82.5,92.9 83.5,93.1 84.5,93.3 85.5,93.5 86.5,93.8 87.5,94.0 88.5,94.2 89.5,94.4 90.5,94.6 91.6,94.8 92.6,95.0 93.6,95.2 94.6,95.4 95.6,95.6 96.6,95.8 97.6,96.0 98.6,96.2 99.6,96.4 100.7,96.6 101.7,96.8 102.7,97.0 103.7,97.2 104.7,97.4 105.7,97.6 106.7,97.7 107.7,97.9 108.8,98.1 109.8,98.3 110.8,98.5 111.8,98.6 112.8,98.8 113.8,99.0 114.8,99.1 115.8,99.3 116.8,99.5 117.9,99.7 118.9,99.8 119.9,100.0 120.9,100.2 121.9,100.3 122.9,100.5 123.9,100.6 124.9,100.8 125.9,101.0 127.0,101.1 128.0,101.3 129.0,101.4 130.0,101.6 131.0,101.7 132.0,101.9 133.0,102.1 134.0,102.2 135.0,102.4 136.1,102.5 137.1,102.7 138.1,102.8 139.1,103.0 140.1,103.1 141.1,103.3 142.1,103.4 143.1,103.5 144.1,103.7 145.2,103.8 146.2,104.0 147.2,104.1 148.2,104.3 149.2,104.4 150.2,104.5 151.2,104.7 152.2,104.8 153.2,105.0 154.3,105.1 155.3,105.2 156.3,105.4 157.3,105.5 158.3,105.6 159.3,105.8 160.3,105.9 161.3,106.1 162.4,106.2 163.4,106.3 164.4,106.5 165.4,106.6 166.4,106.7 167.4,106.8 168.4,107.0 169.4,107.1 170.4,107.2 171.5,107.4 172.5,107.5 173.5,107.6 174.5,107.7 175.5,107.9 176.5,108.0 177.5,108.1 178.5,108.2 179.5,108.4 180.6,108.5 181.6,108.6 182.6,108.7 183.6,108.9 184.6,109.0 185.6,109.1 186.6,109.2 187.6,109.4 188.6,109.5 189.7,109.6 190.7,109.7 191.7,109.8 192.7,110.0 193.7,110.1 194.7,110.2 195.7,110.3 196.7,110.4 197.8,110.5 198.8,110.7 199.8,110.8 200.8,110.9 201.8,111.0 202.8,111.1 203.8,111.2 204.8,111.4 205.8,111.5 206.9,111.6 207.9,111.7 208.9,111.8 209.9,111.9 210.9,112.0 211.9,112.1 212.9,112.3 213.9,112.4 214.9,112.5 216.0,112.6 217.0,112.7 218.0,112.8 219.0,112.9 220.0,113.0 221.0,113.1 222.0,113.3 223.0,113.4 224.0,113.5 225.1,113.6 226.1,113.7 227.1,113.8 228.1,113.9 229.1,114.0 230.1,114.1 231.1,114.2 232.1,114.3 233.1,114.4 234.2,114.5 235.2,114.6 236.2,114.7 237.2,114.9 238.2,115.0 239.2,115.1 240.2,115.2 241.2,115.3 242.2,115.4 243.3,115.5 244.3,115.6 245.3,115.7 246.3,115.8 247.3,115.9 248.3,116.0 249.3,116.1 250.3,116.2 251.4,116.3 252.4,116.4 253.4,116.5 254.4,116.6 255.4,116.7 256.4,116.8 257.4,116.9 258.4,117.0 259.4,117.1 260.5,117.2 261.5,117.3 262.5,117.4 263.5,117.5 264.5,117.6 265.5,117.7 266.5,117.8 267.5,117.9 268.5,118.0 269.6,118.1 270.6,118.2 271.6,118.3 272.6,118.4 273.6,118.5 274.6,118.6 275.6,118.6 276.6,118.7 277.6,118.8 278.7,118.9 279.7,119.0 280.7,119.1 281.7,119.2 282.7,119.3 283.7,119.4 284.7,119.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">y = −√x</text>"
  ],
  [
   "Unit-step integrals of floor and fractional part",
   "Floor integral as a staircase of rectangles",
   "math_math-crossreview-floor-integrals",
   "Three full unit intervals plus a partial interval of length 1/2 give total area 4.5.",
   "How does the incomplete rectangle from t=3 to t=3.5 contribute?",
   "<line x1=\"24.00\" y1=\"123.00\" x2=\"321.00\" y2=\"123.00\"/><line x1=\"35.00\" y1=\"135.00\" x2=\"35.00\" y2=\"18.00\"/><text x=\"328.00\" y=\"127.00\" text-anchor=\"middle\">x</text><text x=\"23.00\" y=\"19.00\" text-anchor=\"middle\">y</text><line x1=\"35.00\" y1=\"123.00\" x2=\"111.00\" y2=\"123.00\" class=\"accent\"/><circle cx=\"35.00\" cy=\"123.00\" r=\"4\" class=\"head\"/><circle cx=\"111.00\" cy=\"123.00\" r=\"4\" fill=\"var(--study-bg)\"/><rect x=\"111.00\" y=\"96.00\" width=\"76.00\" height=\"27.00\" class=\"fill-warn\"/><line x1=\"111.00\" y1=\"96.00\" x2=\"187.00\" y2=\"96.00\" class=\"accent\"/><circle cx=\"111.00\" cy=\"96.00\" r=\"4\" class=\"head\"/><circle cx=\"187.00\" cy=\"96.00\" r=\"4\" fill=\"var(--study-bg)\"/><text x=\"149.00\" y=\"114.00\" text-anchor=\"middle\">1</text><rect x=\"187.00\" y=\"69.00\" width=\"76.00\" height=\"54.00\" class=\"fill-warn\"/><line x1=\"187.00\" y1=\"69.00\" x2=\"263.00\" y2=\"69.00\" class=\"accent\"/><circle cx=\"187.00\" cy=\"69.00\" r=\"4\" class=\"head\"/><circle cx=\"263.00\" cy=\"69.00\" r=\"4\" fill=\"var(--study-bg)\"/><text x=\"225.00\" y=\"87.00\" text-anchor=\"middle\">2</text><rect x=\"263.00\" y=\"42.00\" width=\"38.00\" height=\"81.00\" class=\"fill-warn\"/><line x1=\"263.00\" y1=\"42.00\" x2=\"301.00\" y2=\"42.00\" class=\"accent\"/><circle cx=\"263.00\" cy=\"42.00\" r=\"4\" class=\"head\"/><circle cx=\"301.00\" cy=\"42.00\" r=\"4\" class=\"head\"/><text x=\"282.00\" y=\"60.00\" text-anchor=\"middle\">1.5</text><text x=\"35.00\" y=\"142.00\" text-anchor=\"middle\">0</text><text x=\"111.00\" y=\"142.00\" text-anchor=\"middle\">1</text><text x=\"187.00\" y=\"142.00\" text-anchor=\"middle\">2</text><text x=\"263.00\" y=\"142.00\" text-anchor=\"middle\">3</text><text x=\"301.00\" y=\"142.00\" text-anchor=\"middle\">3.5</text><text x=\"170.00\" y=\"16.00\" text-anchor=\"middle\">Floor integral = 0 + 1 + 2 + 1.5</text>"
  ],
  [
   "Absolute sine accumulation with a leftover period",
   "Two full lobes and a partial lobe",
   "math_math-crossreview-sine-remainder",
   "Each full lobe contributes 2; highlighted final portion contributes 1/2.",
   "How much area is added after x=2π?",
   "<line x1=\"20.00\" y1=\"123.00\" x2=\"321.00\" y2=\"123.00\"/><line x1=\"30.00\" y1=\"135.00\" x2=\"30.00\" y2=\"22.00\"/><text x=\"330.00\" y=\"127.00\" text-anchor=\"middle\">x</text><text x=\"17.00\" y=\"44.00\" text-anchor=\"middle\">1</text><line x1=\"30.00\" y1=\"39.00\" x2=\"310.00\" y2=\"39.00\" class=\"gridline\"/><path d=\"M30.00 123.00 L30.00 123.00 L31.00 120.80 L32.00 118.60 L33.00 116.41 L34.00 114.22 L35.00 112.04 L36.00 109.86 L37.00 107.69 L38.00 105.54 L39.00 103.39 L40.00 101.26 L41.00 99.14 L42.00 97.04 L43.00 94.96 L44.00 92.90 L45.00 90.85 L46.00 88.83 L47.00 86.84 L48.00 84.86 L49.00 82.92 L50.00 81.00 L51.00 79.11 L52.00 77.25 L53.00 75.42 L54.00 73.63 L55.00 71.86 L56.00 70.14 L57.00 68.45 L58.00 66.79 L59.00 65.18 L60.00 63.60 L61.00 62.07 L62.00 60.58 L63.00 59.13 L64.00 57.72 L65.00 56.36 L66.00 55.04 L67.00 53.77 L68.00 52.55 L69.00 51.38 L70.00 50.25 L71.00 49.18 L72.00 48.16 L73.00 47.18 L74.00 46.26 L75.00 45.39 L76.00 44.58 L77.00 43.82 L78.00 43.11 L79.00 42.46 L80.00 41.86 L81.00 41.32 L82.00 40.84 L83.00 40.41 L84.00 40.03 L85.00 39.72 L86.00 39.46 L87.00 39.26 L88.00 39.12 L89.00 39.03 L90.00 39.00 L91.00 39.03 L92.00 39.12 L93.00 39.26 L94.00 39.46 L95.00 39.72 L96.00 40.03 L97.00 40.41 L98.00 40.84 L99.00 41.32 L100.00 41.86 L101.00 42.46 L102.00 43.11 L103.00 43.82 L104.00 44.58 L105.00 45.39 L106.00 46.26 L107.00 47.18 L108.00 48.16 L109.00 49.18 L110.00 50.25 L111.00 51.38 L112.00 52.55 L113.00 53.77 L114.00 55.04 L115.00 56.36 L116.00 57.72 L117.00 59.13 L118.00 60.58 L119.00 62.07 L120.00 63.60 L121.00 65.18 L122.00 66.79 L123.00 68.45 L124.00 70.14 L125.00 71.86 L126.00 73.63 L127.00 75.42 L128.00 77.25 L129.00 79.11 L130.00 81.00 L131.00 82.92 L132.00 84.86 L133.00 86.84 L134.00 88.83 L135.00 90.85 L136.00 92.90 L137.00 94.96 L138.00 97.04 L139.00 99.14 L140.00 101.26 L141.00 103.39 L142.00 105.54 L143.00 107.69 L144.00 109.86 L145.00 112.04 L146.00 114.22 L147.00 116.41 L148.00 118.60 L149.00 120.80 L150.00 123.00 L150.00 123.00 Z\" class=\"fill-soft\"/><path d=\"M30.00 123.00 L31.00 120.80 L32.00 118.60 L33.00 116.41 L34.00 114.22 L35.00 112.04 L36.00 109.86 L37.00 107.69 L38.00 105.54 L39.00 103.39 L40.00 101.26 L41.00 99.14 L42.00 97.04 L43.00 94.96 L44.00 92.90 L45.00 90.85 L46.00 88.83 L47.00 86.84 L48.00 84.86 L49.00 82.92 L50.00 81.00 L51.00 79.11 L52.00 77.25 L53.00 75.42 L54.00 73.63 L55.00 71.86 L56.00 70.14 L57.00 68.45 L58.00 66.79 L59.00 65.18 L60.00 63.60 L61.00 62.07 L62.00 60.58 L63.00 59.13 L64.00 57.72 L65.00 56.36 L66.00 55.04 L67.00 53.77 L68.00 52.55 L69.00 51.38 L70.00 50.25 L71.00 49.18 L72.00 48.16 L73.00 47.18 L74.00 46.26 L75.00 45.39 L76.00 44.58 L77.00 43.82 L78.00 43.11 L79.00 42.46 L80.00 41.86 L81.00 41.32 L82.00 40.84 L83.00 40.41 L84.00 40.03 L85.00 39.72 L86.00 39.46 L87.00 39.26 L88.00 39.12 L89.00 39.03 L90.00 39.00 L91.00 39.03 L92.00 39.12 L93.00 39.26 L94.00 39.46 L95.00 39.72 L96.00 40.03 L97.00 40.41 L98.00 40.84 L99.00 41.32 L100.00 41.86 L101.00 42.46 L102.00 43.11 L103.00 43.82 L104.00 44.58 L105.00 45.39 L106.00 46.26 L107.00 47.18 L108.00 48.16 L109.00 49.18 L110.00 50.25 L111.00 51.38 L112.00 52.55 L113.00 53.77 L114.00 55.04 L115.00 56.36 L116.00 57.72 L117.00 59.13 L118.00 60.58 L119.00 62.07 L120.00 63.60 L121.00 65.18 L122.00 66.79 L123.00 68.45 L124.00 70.14 L125.00 71.86 L126.00 73.63 L127.00 75.42 L128.00 77.25 L129.00 79.11 L130.00 81.00 L131.00 82.92 L132.00 84.86 L133.00 86.84 L134.00 88.83 L135.00 90.85 L136.00 92.90 L137.00 94.96 L138.00 97.04 L139.00 99.14 L140.00 101.26 L141.00 103.39 L142.00 105.54 L143.00 107.69 L144.00 109.86 L145.00 112.04 L146.00 114.22 L147.00 116.41 L148.00 118.60 L149.00 120.80 L150.00 123.00\" class=\"accent\"/><path d=\"M150.00 123.00 L150.00 123.00 L151.00 120.80 L152.00 118.60 L153.00 116.41 L154.00 114.22 L155.00 112.04 L156.00 109.86 L157.00 107.69 L158.00 105.54 L159.00 103.39 L160.00 101.26 L161.00 99.14 L162.00 97.04 L163.00 94.96 L164.00 92.90 L165.00 90.85 L166.00 88.83 L167.00 86.84 L168.00 84.86 L169.00 82.92 L170.00 81.00 L171.00 79.11 L172.00 77.25 L173.00 75.42 L174.00 73.63 L175.00 71.86 L176.00 70.14 L177.00 68.45 L178.00 66.79 L179.00 65.18 L180.00 63.60 L181.00 62.07 L182.00 60.58 L183.00 59.13 L184.00 57.72 L185.00 56.36 L186.00 55.04 L187.00 53.77 L188.00 52.55 L189.00 51.38 L190.00 50.25 L191.00 49.18 L192.00 48.16 L193.00 47.18 L194.00 46.26 L195.00 45.39 L196.00 44.58 L197.00 43.82 L198.00 43.11 L199.00 42.46 L200.00 41.86 L201.00 41.32 L202.00 40.84 L203.00 40.41 L204.00 40.03 L205.00 39.72 L206.00 39.46 L207.00 39.26 L208.00 39.12 L209.00 39.03 L210.00 39.00 L211.00 39.03 L212.00 39.12 L213.00 39.26 L214.00 39.46 L215.00 39.72 L216.00 40.03 L217.00 40.41 L218.00 40.84 L219.00 41.32 L220.00 41.86 L221.00 42.46 L222.00 43.11 L223.00 43.82 L224.00 44.58 L225.00 45.39 L226.00 46.26 L227.00 47.18 L228.00 48.16 L229.00 49.18 L230.00 50.25 L231.00 51.38 L232.00 52.55 L233.00 53.77 L234.00 55.04 L235.00 56.36 L236.00 57.72 L237.00 59.13 L238.00 60.58 L239.00 62.07 L240.00 63.60 L241.00 65.18 L242.00 66.79 L243.00 68.45 L244.00 70.14 L245.00 71.86 L246.00 73.63 L247.00 75.42 L248.00 77.25 L249.00 79.11 L250.00 81.00 L251.00 82.92 L252.00 84.86 L253.00 86.84 L254.00 88.83 L255.00 90.85 L256.00 92.90 L257.00 94.96 L258.00 97.04 L259.00 99.14 L260.00 101.26 L261.00 103.39 L262.00 105.54 L263.00 107.69 L264.00 109.86 L265.00 112.04 L266.00 114.22 L267.00 116.41 L268.00 118.60 L269.00 120.80 L270.00 123.00 L270.00 123.00 Z\" class=\"fill-soft\"/><path d=\"M150.00 123.00 L151.00 120.80 L152.00 118.60 L153.00 116.41 L154.00 114.22 L155.00 112.04 L156.00 109.86 L157.00 107.69 L158.00 105.54 L159.00 103.39 L160.00 101.26 L161.00 99.14 L162.00 97.04 L163.00 94.96 L164.00 92.90 L165.00 90.85 L166.00 88.83 L167.00 86.84 L168.00 84.86 L169.00 82.92 L170.00 81.00 L171.00 79.11 L172.00 77.25 L173.00 75.42 L174.00 73.63 L175.00 71.86 L176.00 70.14 L177.00 68.45 L178.00 66.79 L179.00 65.18 L180.00 63.60 L181.00 62.07 L182.00 60.58 L183.00 59.13 L184.00 57.72 L185.00 56.36 L186.00 55.04 L187.00 53.77 L188.00 52.55 L189.00 51.38 L190.00 50.25 L191.00 49.18 L192.00 48.16 L193.00 47.18 L194.00 46.26 L195.00 45.39 L196.00 44.58 L197.00 43.82 L198.00 43.11 L199.00 42.46 L200.00 41.86 L201.00 41.32 L202.00 40.84 L203.00 40.41 L204.00 40.03 L205.00 39.72 L206.00 39.46 L207.00 39.26 L208.00 39.12 L209.00 39.03 L210.00 39.00 L211.00 39.03 L212.00 39.12 L213.00 39.26 L214.00 39.46 L215.00 39.72 L216.00 40.03 L217.00 40.41 L218.00 40.84 L219.00 41.32 L220.00 41.86 L221.00 42.46 L222.00 43.11 L223.00 43.82 L224.00 44.58 L225.00 45.39 L226.00 46.26 L227.00 47.18 L228.00 48.16 L229.00 49.18 L230.00 50.25 L231.00 51.38 L232.00 52.55 L233.00 53.77 L234.00 55.04 L235.00 56.36 L236.00 57.72 L237.00 59.13 L238.00 60.58 L239.00 62.07 L240.00 63.60 L241.00 65.18 L242.00 66.79 L243.00 68.45 L244.00 70.14 L245.00 71.86 L246.00 73.63 L247.00 75.42 L248.00 77.25 L249.00 79.11 L250.00 81.00 L251.00 82.92 L252.00 84.86 L253.00 86.84 L254.00 88.83 L255.00 90.85 L256.00 92.90 L257.00 94.96 L258.00 97.04 L259.00 99.14 L260.00 101.26 L261.00 103.39 L262.00 105.54 L263.00 107.69 L264.00 109.86 L265.00 112.04 L266.00 114.22 L267.00 116.41 L268.00 118.60 L269.00 120.80 L270.00 123.00\" class=\"accent\"/><path d=\"M270.00 123.00 L270.00 123.00 L270.33 122.27 L270.67 121.53 L271.00 120.80 L271.33 120.07 L271.67 119.34 L272.00 118.60 L272.33 117.87 L272.67 117.14 L273.00 116.41 L273.33 115.68 L273.67 114.95 L274.00 114.22 L274.33 113.49 L274.67 112.76 L275.00 112.04 L275.33 111.31 L275.67 110.58 L276.00 109.86 L276.33 109.14 L276.67 108.41 L277.00 107.69 L277.33 106.97 L277.67 106.25 L278.00 105.54 L278.33 104.82 L278.67 104.10 L279.00 103.39 L279.33 102.68 L279.67 101.97 L280.00 101.26 L280.33 100.55 L280.67 99.85 L281.00 99.14 L281.33 98.44 L281.67 97.74 L282.00 97.04 L282.33 96.35 L282.67 95.65 L283.00 94.96 L283.33 94.27 L283.67 93.58 L284.00 92.90 L284.33 92.21 L284.67 91.53 L285.00 90.85 L285.33 90.18 L285.67 89.51 L286.00 88.83 L286.33 88.17 L286.67 87.50 L287.00 86.84 L287.33 86.18 L287.67 85.52 L288.00 84.86 L288.33 84.21 L288.67 83.56 L289.00 82.92 L289.33 82.28 L289.67 81.64 L290.00 81.00 L290.33 80.37 L290.67 79.74 L291.00 79.11 L291.33 78.49 L291.67 77.87 L292.00 77.25 L292.33 76.64 L292.67 76.03 L293.00 75.42 L293.33 74.82 L293.67 74.22 L294.00 73.63 L294.33 73.03 L294.67 72.45 L295.00 71.86 L295.33 71.28 L295.67 70.71 L296.00 70.14 L296.33 69.57 L296.67 69.01 L297.00 68.45 L297.33 67.89 L297.67 67.34 L298.00 66.79 L298.33 66.25 L298.67 65.71 L299.00 65.18 L299.33 64.65 L299.67 64.12 L300.00 63.60 L300.33 63.09 L300.67 62.58 L301.00 62.07 L301.33 61.57 L301.67 61.07 L302.00 60.58 L302.33 60.09 L302.67 59.60 L303.00 59.13 L303.33 58.65 L303.67 58.18 L304.00 57.72 L304.33 57.26 L304.67 56.81 L305.00 56.36 L305.33 55.91 L305.67 55.48 L306.00 55.04 L306.33 54.61 L306.67 54.19 L307.00 53.77 L307.33 53.36 L307.67 52.95 L308.00 52.55 L308.33 52.16 L308.67 51.76 L309.00 51.38 L309.33 51.00 L309.67 50.62 L310.00 50.25 L310.00 123.00 Z\" class=\"fill-warn\"/><path d=\"M270.00 123.00 L270.33 122.27 L270.67 121.53 L271.00 120.80 L271.33 120.07 L271.67 119.34 L272.00 118.60 L272.33 117.87 L272.67 117.14 L273.00 116.41 L273.33 115.68 L273.67 114.95 L274.00 114.22 L274.33 113.49 L274.67 112.76 L275.00 112.04 L275.33 111.31 L275.67 110.58 L276.00 109.86 L276.33 109.14 L276.67 108.41 L277.00 107.69 L277.33 106.97 L277.67 106.25 L278.00 105.54 L278.33 104.82 L278.67 104.10 L279.00 103.39 L279.33 102.68 L279.67 101.97 L280.00 101.26 L280.33 100.55 L280.67 99.85 L281.00 99.14 L281.33 98.44 L281.67 97.74 L282.00 97.04 L282.33 96.35 L282.67 95.65 L283.00 94.96 L283.33 94.27 L283.67 93.58 L284.00 92.90 L284.33 92.21 L284.67 91.53 L285.00 90.85 L285.33 90.18 L285.67 89.51 L286.00 88.83 L286.33 88.17 L286.67 87.50 L287.00 86.84 L287.33 86.18 L287.67 85.52 L288.00 84.86 L288.33 84.21 L288.67 83.56 L289.00 82.92 L289.33 82.28 L289.67 81.64 L290.00 81.00 L290.33 80.37 L290.67 79.74 L291.00 79.11 L291.33 78.49 L291.67 77.87 L292.00 77.25 L292.33 76.64 L292.67 76.03 L293.00 75.42 L293.33 74.82 L293.67 74.22 L294.00 73.63 L294.33 73.03 L294.67 72.45 L295.00 71.86 L295.33 71.28 L295.67 70.71 L296.00 70.14 L296.33 69.57 L296.67 69.01 L297.00 68.45 L297.33 67.89 L297.67 67.34 L298.00 66.79 L298.33 66.25 L298.67 65.71 L299.00 65.18 L299.33 64.65 L299.67 64.12 L300.00 63.60 L300.33 63.09 L300.67 62.58 L301.00 62.07 L301.33 61.57 L301.67 61.07 L302.00 60.58 L302.33 60.09 L302.67 59.60 L303.00 59.13 L303.33 58.65 L303.67 58.18 L304.00 57.72 L304.33 57.26 L304.67 56.81 L305.00 56.36 L305.33 55.91 L305.67 55.48 L306.00 55.04 L306.33 54.61 L306.67 54.19 L307.00 53.77 L307.33 53.36 L307.67 52.95 L308.00 52.55 L308.33 52.16 L308.67 51.76 L309.00 51.38 L309.33 51.00 L309.67 50.62 L310.00 50.25\" class=\"accent\"/><text x=\"30.00\" y=\"142.00\" text-anchor=\"middle\">0</text><text x=\"150.00\" y=\"142.00\" text-anchor=\"middle\">π</text><text x=\"270.00\" y=\"142.00\" text-anchor=\"middle\">2π</text><text x=\"310.00\" y=\"142.00\" text-anchor=\"middle\">7π/3</text><text x=\"90.00\" y=\"95.00\" text-anchor=\"middle\">area 2</text><text x=\"210.00\" y=\"95.00\" text-anchor=\"middle\">area 2</text><text x=\"304.00\" y=\"82.00\" text-anchor=\"middle\">½</text><text x=\"170.00\" y=\"20.00\" text-anchor=\"middle\">Two complete periods + one remainder</text>"
  ]
 ],
 "Differential equations": [
  [
   "Initial value fixes integration constant",
   "Same primitive, different initial values",
   "math_mc-043",
   "Solutions of y′=2x are y=x²+C. Their vertical offset C changes the value at x=0, not their slope.",
   "Which C satisfies y(0)=1?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">One parameter family</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"109.9\" x2=\"309.0\" y2=\"109.9\" class=\"gridline\"/><text x=\"34.0\" y=\"113.9\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"95.7\" x2=\"309.0\" y2=\"95.7\" class=\"gridline\"/><text x=\"34.0\" y=\"99.7\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"67.4\" x2=\"309.0\" y2=\"67.4\" class=\"gridline\"/><text x=\"34.0\" y=\"71.4\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"39.1\" x2=\"309.0\" y2=\"39.1\" class=\"gridline\"/><text x=\"34.0\" y=\"43.1\" text-anchor=\"end\">5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"109.9\" x2=\"309.0\" y2=\"109.9\"/><polyline points=\"42.0,67.4 43.1,68.4 44.2,69.3 45.3,70.2 46.5,71.1 47.6,72.0 48.7,72.9 49.8,73.8 50.9,74.7 52.0,75.6 53.1,76.5 54.2,77.3 55.3,78.2 56.5,79.0 57.6,79.9 58.7,80.7 59.8,81.5 60.9,82.3 62.0,83.1 63.1,83.9 64.2,84.7 65.4,85.5 66.5,86.3 67.6,87.0 68.7,87.8 69.8,88.5 70.9,89.3 72.0,90.0 73.2,90.7 74.3,91.5 75.4,92.2 76.5,92.9 77.6,93.6 78.7,94.3 79.8,94.9 80.9,95.6 82.1,96.3 83.2,96.9 84.3,97.6 85.4,98.2 86.5,98.9 87.6,99.5 88.7,100.1 89.8,100.7 91.0,101.3 92.1,101.9 93.2,102.5 94.3,103.1 95.4,103.6 96.5,104.2 97.6,104.8 98.7,105.3 99.8,105.8 101.0,106.4 102.1,106.9 103.2,107.4 104.3,107.9 105.4,108.4 106.5,108.9 107.6,109.4 108.8,109.9 109.9,110.3 111.0,110.8 112.1,111.2 113.2,111.7 114.3,112.1 115.4,112.5 116.5,113.0 117.6,113.4 118.8,113.8 119.9,114.2 121.0,114.6 122.1,114.9 123.2,115.3 124.3,115.7 125.4,116.0 126.5,116.4 127.7,116.7 128.8,117.1 129.9,117.4 131.0,117.7 132.1,118.0 133.2,118.3 134.3,118.6 135.4,118.9 136.6,119.2 137.7,119.5 138.8,119.7 139.9,120.0 141.0,120.2 142.1,120.5 143.2,120.7 144.4,120.9 145.5,121.1 146.6,121.3 147.7,121.5 148.8,121.7 149.9,121.9 151.0,122.1 152.1,122.3 153.2,122.4 154.4,122.6 155.5,122.7 156.6,122.9 157.7,123.0 158.8,123.1 159.9,123.2 161.0,123.3 162.2,123.4 163.3,123.5 164.4,123.6 165.5,123.7 166.6,123.7 167.7,123.8 168.8,123.9 169.9,123.9 171.1,123.9 172.2,124.0 173.3,124.0 174.4,124.0 175.5,124.0 176.6,124.0 177.7,124.0 178.8,124.0 180.0,123.9 181.1,123.9 182.2,123.9 183.3,123.8 184.4,123.7 185.5,123.7 186.6,123.6 187.7,123.5 188.9,123.4 190.0,123.3 191.1,123.2 192.2,123.1 193.3,123.0 194.4,122.9 195.5,122.7 196.6,122.6 197.8,122.4 198.9,122.3 200.0,122.1 201.1,121.9 202.2,121.7 203.3,121.5 204.4,121.3 205.5,121.1 206.7,120.9 207.8,120.7 208.9,120.5 210.0,120.2 211.1,120.0 212.2,119.7 213.3,119.5 214.4,119.2 215.6,118.9 216.7,118.6 217.8,118.3 218.9,118.0 220.0,117.7 221.1,117.4 222.2,117.1 223.3,116.7 224.5,116.4 225.6,116.0 226.7,115.7 227.8,115.3 228.9,114.9 230.0,114.6 231.1,114.2 232.2,113.8 233.3,113.4 234.5,113.0 235.6,112.5 236.7,112.1 237.8,111.7 238.9,111.2 240.0,110.8 241.1,110.3 242.2,109.9 243.4,109.4 244.5,108.9 245.6,108.4 246.7,107.9 247.8,107.4 248.9,106.9 250.0,106.4 251.2,105.8 252.3,105.3 253.4,104.8 254.5,104.2 255.6,103.6 256.7,103.1 257.8,102.5 258.9,101.9 260.0,101.3 261.2,100.7 262.3,100.1 263.4,99.5 264.5,98.9 265.6,98.2 266.7,97.6 267.8,96.9 268.9,96.3 270.1,95.6 271.2,94.9 272.3,94.3 273.4,93.6 274.5,92.9 275.6,92.2 276.7,91.5 277.9,90.7 279.0,90.0 280.1,89.3 281.2,88.5 282.3,87.8 283.4,87.0 284.5,86.3 285.6,85.5 286.8,84.7 287.9,83.9 289.0,83.1 290.1,82.3 291.2,81.5 292.3,80.7 293.4,79.9 294.5,79.0 295.6,78.2 296.8,77.3 297.9,76.5 299.0,75.6 300.1,74.7 301.2,73.8 302.3,72.9 303.4,72.0 304.6,71.1 305.7,70.2 306.8,69.3 307.9,68.4 309.0,67.4\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">C=−1</text><polyline points=\"42.0,39.1 43.1,40.1 44.2,41.0 45.3,41.9 46.5,42.9 47.6,43.8 48.7,44.7 49.8,45.6 50.9,46.4 52.0,47.3 53.1,48.2 54.2,49.0 55.3,49.9 56.5,50.7 57.6,51.6 58.7,52.4 59.8,53.2 60.9,54.0 62.0,54.8 63.1,55.6 64.2,56.4 65.4,57.2 66.5,58.0 67.6,58.8 68.7,59.5 69.8,60.3 70.9,61.0 72.0,61.7 73.2,62.5 74.3,63.2 75.4,63.9 76.5,64.6 77.6,65.3 78.7,66.0 79.8,66.7 80.9,67.3 82.1,68.0 83.2,68.7 84.3,69.3 85.4,69.9 86.5,70.6 87.6,71.2 88.7,71.8 89.8,72.4 91.0,73.0 92.1,73.6 93.2,74.2 94.3,74.8 95.4,75.3 96.5,75.9 97.6,76.5 98.7,77.0 99.8,77.5 101.0,78.1 102.1,78.6 103.2,79.1 104.3,79.6 105.4,80.1 106.5,80.6 107.6,81.1 108.8,81.6 109.9,82.0 111.0,82.5 112.1,83.0 113.2,83.4 114.3,83.8 115.4,84.3 116.5,84.7 117.6,85.1 118.8,85.5 119.9,85.9 121.0,86.3 122.1,86.7 123.2,87.0 124.3,87.4 125.4,87.8 126.5,88.1 127.7,88.5 128.8,88.8 129.9,89.1 131.0,89.4 132.1,89.7 133.2,90.0 134.3,90.3 135.4,90.6 136.6,90.9 137.7,91.2 138.8,91.4 139.9,91.7 141.0,91.9 142.1,92.2 143.2,92.4 144.4,92.6 145.5,92.9 146.6,93.1 147.7,93.3 148.8,93.5 149.9,93.6 151.0,93.8 152.1,94.0 153.2,94.1 154.4,94.3 155.5,94.4 156.6,94.6 157.7,94.7 158.8,94.8 159.9,94.9 161.0,95.1 162.2,95.1 163.3,95.2 164.4,95.3 165.5,95.4 166.6,95.5 167.7,95.5 168.8,95.6 169.9,95.6 171.1,95.7 172.2,95.7 173.3,95.7 174.4,95.7 175.5,95.7 176.6,95.7 177.7,95.7 178.8,95.7 180.0,95.7 181.1,95.6 182.2,95.6 183.3,95.5 184.4,95.5 185.5,95.4 186.6,95.3 187.7,95.2 188.9,95.1 190.0,95.1 191.1,94.9 192.2,94.8 193.3,94.7 194.4,94.6 195.5,94.4 196.6,94.3 197.8,94.1 198.9,94.0 200.0,93.8 201.1,93.6 202.2,93.5 203.3,93.3 204.4,93.1 205.5,92.9 206.7,92.6 207.8,92.4 208.9,92.2 210.0,91.9 211.1,91.7 212.2,91.4 213.3,91.2 214.4,90.9 215.6,90.6 216.7,90.3 217.8,90.0 218.9,89.7 220.0,89.4 221.1,89.1 222.2,88.8 223.3,88.5 224.5,88.1 225.6,87.8 226.7,87.4 227.8,87.0 228.9,86.7 230.0,86.3 231.1,85.9 232.2,85.5 233.3,85.1 234.5,84.7 235.6,84.3 236.7,83.8 237.8,83.4 238.9,83.0 240.0,82.5 241.1,82.0 242.2,81.6 243.4,81.1 244.5,80.6 245.6,80.1 246.7,79.6 247.8,79.1 248.9,78.6 250.0,78.1 251.2,77.5 252.3,77.0 253.4,76.5 254.5,75.9 255.6,75.3 256.7,74.8 257.8,74.2 258.9,73.6 260.0,73.0 261.2,72.4 262.3,71.8 263.4,71.2 264.5,70.6 265.6,69.9 266.7,69.3 267.8,68.7 268.9,68.0 270.1,67.3 271.2,66.7 272.3,66.0 273.4,65.3 274.5,64.6 275.6,63.9 276.7,63.2 277.9,62.5 279.0,61.7 280.1,61.0 281.2,60.3 282.3,59.5 283.4,58.8 284.5,58.0 285.6,57.2 286.8,56.4 287.9,55.6 289.0,54.8 290.1,54.0 291.2,53.2 292.3,52.4 293.4,51.6 294.5,50.7 295.6,49.9 296.8,49.0 297.9,48.2 299.0,47.3 300.1,46.4 301.2,45.6 302.3,44.7 303.4,43.8 304.6,42.9 305.7,41.9 306.8,41.0 307.9,40.1 309.0,39.1\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">C=1</text><circle cx=\"175.5\" cy=\"95.7\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"175.5\" cy=\"124.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Separable equilibrium preservation",
   "Zero remains a solution",
   "math_mc-044",
   "y′=y gives y=Ceˣ. The equilibrium y=0 must be retained even after dividing by y.",
   "Which solution is temporarily lost by division?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Zero solution</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"104.2\" x2=\"309.0\" y2=\"104.2\" class=\"gridline\"/><text x=\"34.0\" y=\"108.2\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"84.4\" x2=\"309.0\" y2=\"84.4\" class=\"gridline\"/><text x=\"34.0\" y=\"88.4\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"64.6\" x2=\"309.0\" y2=\"64.6\" class=\"gridline\"/><text x=\"34.0\" y=\"68.6\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">8</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"104.2\" x2=\"309.0\" y2=\"104.2\"/><polyline points=\"42.0,102.9 43.1,102.8 44.2,102.8 45.3,102.8 46.5,102.8 47.6,102.7 48.7,102.7 49.8,102.7 50.9,102.7 52.0,102.6 53.1,102.6 54.2,102.6 55.3,102.6 56.5,102.5 57.6,102.5 58.7,102.5 59.8,102.5 60.9,102.4 62.0,102.4 63.1,102.4 64.2,102.3 65.4,102.3 66.5,102.3 67.6,102.2 68.7,102.2 69.8,102.2 70.9,102.1 72.0,102.1 73.2,102.1 74.3,102.0 75.4,102.0 76.5,102.0 77.6,101.9 78.7,101.9 79.8,101.8 80.9,101.8 82.1,101.8 83.2,101.7 84.3,101.7 85.4,101.6 86.5,101.6 87.6,101.5 88.7,101.5 89.8,101.5 91.0,101.4 92.1,101.4 93.2,101.3 94.3,101.3 95.4,101.2 96.5,101.2 97.6,101.1 98.7,101.1 99.8,101.0 101.0,101.0 102.1,100.9 103.2,100.8 104.3,100.8 105.4,100.7 106.5,100.7 107.6,100.6 108.8,100.6 109.9,100.5 111.0,100.4 112.1,100.4 113.2,100.3 114.3,100.2 115.4,100.2 116.5,100.1 117.6,100.0 118.8,100.0 119.9,99.9 121.0,99.8 122.1,99.8 123.2,99.7 124.3,99.6 125.4,99.5 126.5,99.4 127.7,99.4 128.8,99.3 129.9,99.2 131.0,99.1 132.1,99.0 133.2,98.9 134.3,98.9 135.4,98.8 136.6,98.7 137.7,98.6 138.8,98.5 139.9,98.4 141.0,98.3 142.1,98.2 143.2,98.1 144.4,98.0 145.5,97.9 146.6,97.8 147.7,97.7 148.8,97.6 149.9,97.5 151.0,97.3 152.1,97.2 153.2,97.1 154.4,97.0 155.5,96.9 156.6,96.7 157.7,96.6 158.8,96.5 159.9,96.4 161.0,96.2 162.2,96.1 163.3,96.0 164.4,95.8 165.5,95.7 166.6,95.5 167.7,95.4 168.8,95.2 169.9,95.1 171.1,94.9 172.2,94.8 173.3,94.6 174.4,94.5 175.5,94.3 176.6,94.1 177.7,94.0 178.8,93.8 180.0,93.6 181.1,93.4 182.2,93.3 183.3,93.1 184.4,92.9 185.5,92.7 186.6,92.5 187.7,92.3 188.9,92.1 190.0,91.9 191.1,91.7 192.2,91.5 193.3,91.3 194.4,91.1 195.5,90.8 196.6,90.6 197.8,90.4 198.9,90.2 200.0,89.9 201.1,89.7 202.2,89.4 203.3,89.2 204.4,88.9 205.5,88.7 206.7,88.4 207.8,88.1 208.9,87.9 210.0,87.6 211.1,87.3 212.2,87.0 213.3,86.8 214.4,86.5 215.6,86.2 216.7,85.9 217.8,85.5 218.9,85.2 220.0,84.9 221.1,84.6 222.2,84.3 223.3,83.9 224.5,83.6 225.6,83.2 226.7,82.9 227.8,82.5 228.9,82.2 230.0,81.8 231.1,81.4 232.2,81.0 233.3,80.6 234.5,80.3 235.6,79.8 236.7,79.4 237.8,79.0 238.9,78.6 240.0,78.2 241.1,77.7 242.2,77.3 243.4,76.8 244.5,76.4 245.6,75.9 246.7,75.4 247.8,75.0 248.9,74.5 250.0,74.0 251.2,73.5 252.3,72.9 253.4,72.4 254.5,71.9 255.6,71.3 256.7,70.8 257.8,70.2 258.9,69.6 260.0,69.1 261.2,68.5 262.3,67.9 263.4,67.3 264.5,66.6 265.6,66.0 266.7,65.4 267.8,64.7 268.9,64.1 270.1,63.4 271.2,62.7 272.3,62.0 273.4,61.3 274.5,60.6 275.6,59.8 276.7,59.1 277.9,58.3 279.0,57.6 280.1,56.8 281.2,56.0 282.3,55.2 283.4,54.3 284.5,53.5 285.6,52.7 286.8,51.8 287.9,50.9 289.0,50.0 290.1,49.1 291.2,48.2 292.3,47.2 293.4,46.3 294.5,45.3 295.6,44.3 296.8,43.3 297.9,42.3 299.0,41.2 300.1,40.2 301.2,39.1 302.3,38.0 303.4,36.9 304.6,35.8 305.7,34.6 306.8,33.4 307.9,32.3 309.0,31.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">y=exp(x)</text><polyline points=\"42.0,104.2 43.1,104.2 44.2,104.2 45.3,104.2 46.5,104.2 47.6,104.2 48.7,104.2 49.8,104.2 50.9,104.2 52.0,104.2 53.1,104.2 54.2,104.2 55.3,104.2 56.5,104.2 57.6,104.2 58.7,104.2 59.8,104.2 60.9,104.2 62.0,104.2 63.1,104.2 64.2,104.2 65.4,104.2 66.5,104.2 67.6,104.2 68.7,104.2 69.8,104.2 70.9,104.2 72.0,104.2 73.2,104.2 74.3,104.2 75.4,104.2 76.5,104.2 77.6,104.2 78.7,104.2 79.8,104.2 80.9,104.2 82.1,104.2 83.2,104.2 84.3,104.2 85.4,104.2 86.5,104.2 87.6,104.2 88.7,104.2 89.8,104.2 91.0,104.2 92.1,104.2 93.2,104.2 94.3,104.2 95.4,104.2 96.5,104.2 97.6,104.2 98.7,104.2 99.8,104.2 101.0,104.2 102.1,104.2 103.2,104.2 104.3,104.2 105.4,104.2 106.5,104.2 107.6,104.2 108.8,104.2 109.9,104.2 111.0,104.2 112.1,104.2 113.2,104.2 114.3,104.2 115.4,104.2 116.5,104.2 117.6,104.2 118.8,104.2 119.9,104.2 121.0,104.2 122.1,104.2 123.2,104.2 124.3,104.2 125.4,104.2 126.5,104.2 127.7,104.2 128.8,104.2 129.9,104.2 131.0,104.2 132.1,104.2 133.2,104.2 134.3,104.2 135.4,104.2 136.6,104.2 137.7,104.2 138.8,104.2 139.9,104.2 141.0,104.2 142.1,104.2 143.2,104.2 144.4,104.2 145.5,104.2 146.6,104.2 147.7,104.2 148.8,104.2 149.9,104.2 151.0,104.2 152.1,104.2 153.2,104.2 154.4,104.2 155.5,104.2 156.6,104.2 157.7,104.2 158.8,104.2 159.9,104.2 161.0,104.2 162.2,104.2 163.3,104.2 164.4,104.2 165.5,104.2 166.6,104.2 167.7,104.2 168.8,104.2 169.9,104.2 171.1,104.2 172.2,104.2 173.3,104.2 174.4,104.2 175.5,104.2 176.6,104.2 177.7,104.2 178.8,104.2 180.0,104.2 181.1,104.2 182.2,104.2 183.3,104.2 184.4,104.2 185.5,104.2 186.6,104.2 187.7,104.2 188.9,104.2 190.0,104.2 191.1,104.2 192.2,104.2 193.3,104.2 194.4,104.2 195.5,104.2 196.6,104.2 197.8,104.2 198.9,104.2 200.0,104.2 201.1,104.2 202.2,104.2 203.3,104.2 204.4,104.2 205.5,104.2 206.7,104.2 207.8,104.2 208.9,104.2 210.0,104.2 211.1,104.2 212.2,104.2 213.3,104.2 214.4,104.2 215.6,104.2 216.7,104.2 217.8,104.2 218.9,104.2 220.0,104.2 221.1,104.2 222.2,104.2 223.3,104.2 224.5,104.2 225.6,104.2 226.7,104.2 227.8,104.2 228.9,104.2 230.0,104.2 231.1,104.2 232.2,104.2 233.3,104.2 234.5,104.2 235.6,104.2 236.7,104.2 237.8,104.2 238.9,104.2 240.0,104.2 241.1,104.2 242.2,104.2 243.4,104.2 244.5,104.2 245.6,104.2 246.7,104.2 247.8,104.2 248.9,104.2 250.0,104.2 251.2,104.2 252.3,104.2 253.4,104.2 254.5,104.2 255.6,104.2 256.7,104.2 257.8,104.2 258.9,104.2 260.0,104.2 261.2,104.2 262.3,104.2 263.4,104.2 264.5,104.2 265.6,104.2 266.7,104.2 267.8,104.2 268.9,104.2 270.1,104.2 271.2,104.2 272.3,104.2 273.4,104.2 274.5,104.2 275.6,104.2 276.7,104.2 277.9,104.2 279.0,104.2 280.1,104.2 281.2,104.2 282.3,104.2 283.4,104.2 284.5,104.2 285.6,104.2 286.8,104.2 287.9,104.2 289.0,104.2 290.1,104.2 291.2,104.2 292.3,104.2 293.4,104.2 294.5,104.2 295.6,104.2 296.8,104.2 297.9,104.2 299.0,104.2 300.1,104.2 301.2,104.2 302.3,104.2 303.4,104.2 304.6,104.2 305.7,104.2 306.8,104.2 307.9,104.2 309.0,104.2\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">equilibrium</text>"
  ],
  [
   "Homogeneous equilibrium lines",
   "Constant ratios give straight solutions",
   "math_mc-045",
   "For y′=y/x on x>0, every y=Cx is a constant-ratio solution; two examples shown.",
   "What happens to v=y/x along these lines?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">v is constant</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.0\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−3</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"58.0\" x2=\"309.0\" y2=\"58.0\" class=\"gridline\"/><text x=\"34.0\" y=\"62.0\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">6</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\"/><polyline points=\"42.9,90.8 44.0,90.5 45.1,90.2 46.2,90.0 47.3,89.7 48.4,89.4 49.5,89.1 50.7,88.9 51.8,88.6 52.9,88.3 54.0,88.0 55.1,87.8 56.2,87.5 57.3,87.2 58.4,86.9 59.5,86.7 60.6,86.4 61.7,86.1 62.8,85.8 64.0,85.6 65.1,85.3 66.2,85.0 67.3,84.8 68.4,84.5 69.5,84.2 70.6,83.9 71.7,83.7 72.8,83.4 73.9,83.1 75.0,82.8 76.2,82.6 77.3,82.3 78.4,82.0 79.5,81.7 80.6,81.5 81.7,81.2 82.8,80.9 83.9,80.6 85.0,80.4 86.1,80.1 87.2,79.8 88.4,79.5 89.5,79.3 90.6,79.0 91.7,78.7 92.8,78.4 93.9,78.2 95.0,77.9 96.1,77.6 97.2,77.3 98.3,77.1 99.4,76.8 100.5,76.5 101.7,76.3 102.8,76.0 103.9,75.7 105.0,75.4 106.1,75.2 107.2,74.9 108.3,74.6 109.4,74.3 110.5,74.1 111.6,73.8 112.7,73.5 113.9,73.2 115.0,73.0 116.1,72.7 117.2,72.4 118.3,72.1 119.4,71.9 120.5,71.6 121.6,71.3 122.7,71.0 123.8,70.8 124.9,70.5 126.0,70.2 127.2,69.9 128.3,69.7 129.4,69.4 130.5,69.1 131.6,68.9 132.7,68.6 133.8,68.3 134.9,68.0 136.0,67.8 137.1,67.5 138.2,67.2 139.4,66.9 140.5,66.7 141.6,66.4 142.7,66.1 143.8,65.8 144.9,65.6 146.0,65.3 147.1,65.0 148.2,64.7 149.3,64.5 150.4,64.2 151.6,63.9 152.7,63.6 153.8,63.4 154.9,63.1 156.0,62.8 157.1,62.5 158.2,62.3 159.3,62.0 160.4,61.7 161.5,61.5 162.6,61.2 163.7,60.9 164.9,60.6 166.0,60.4 167.1,60.1 168.2,59.8 169.3,59.5 170.4,59.3 171.5,59.0 172.6,58.7 173.7,58.4 174.8,58.2 175.9,57.9 177.1,57.6 178.2,57.3 179.3,57.1 180.4,56.8 181.5,56.5 182.6,56.2 183.7,56.0 184.8,55.7 185.9,55.4 187.0,55.1 188.1,54.9 189.3,54.6 190.4,54.3 191.5,54.1 192.6,53.8 193.7,53.5 194.8,53.2 195.9,53.0 197.0,52.7 198.1,52.4 199.2,52.1 200.3,51.9 201.4,51.6 202.6,51.3 203.7,51.0 204.8,50.8 205.9,50.5 207.0,50.2 208.1,49.9 209.2,49.7 210.3,49.4 211.4,49.1 212.5,48.8 213.6,48.6 214.8,48.3 215.9,48.0 217.0,47.7 218.1,47.5 219.2,47.2 220.3,46.9 221.4,46.7 222.5,46.4 223.6,46.1 224.7,45.8 225.8,45.6 226.9,45.3 228.1,45.0 229.2,44.7 230.3,44.5 231.4,44.2 232.5,43.9 233.6,43.6 234.7,43.4 235.8,43.1 236.9,42.8 238.0,42.5 239.1,42.3 240.3,42.0 241.4,41.7 242.5,41.4 243.6,41.2 244.7,40.9 245.8,40.6 246.9,40.3 248.0,40.1 249.1,39.8 250.2,39.5 251.3,39.3 252.5,39.0 253.6,38.7 254.7,38.4 255.8,38.2 256.9,37.9 258.0,37.6 259.1,37.3 260.2,37.1 261.3,36.8 262.4,36.5 263.5,36.2 264.6,36.0 265.8,35.7 266.9,35.4 268.0,35.1 269.1,34.9 270.2,34.6 271.3,34.3 272.4,34.0 273.5,33.8 274.6,33.5 275.7,33.2 276.8,32.9 278.0,32.7 279.1,32.4 280.2,32.1 281.3,31.9 282.4,31.6 283.5,31.3 284.6,31.0 285.7,30.8 286.8,30.5 287.9,30.2 289.0,29.9 290.2,29.7 291.3,29.4 292.4,29.1 293.5,28.8 294.6,28.6 295.7,28.3 296.8,28.0 297.9,27.7 299.0,27.5 300.1,27.2 301.2,26.9 302.3,26.6 303.5,26.4 304.6,26.1 305.7,25.8 306.8,25.5 307.9,25.3 309.0,25.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">y=2x</text><polyline points=\"42.9,91.1 44.0,91.2 45.1,91.4 46.2,91.5 47.3,91.7 48.4,91.8 49.5,91.9 50.7,92.1 51.8,92.2 52.9,92.3 54.0,92.5 55.1,92.6 56.2,92.8 57.3,92.9 58.4,93.0 59.5,93.2 60.6,93.3 61.7,93.4 62.8,93.6 64.0,93.7 65.1,93.9 66.2,94.0 67.3,94.1 68.4,94.3 69.5,94.4 70.6,94.5 71.7,94.7 72.8,94.8 73.9,94.9 75.0,95.1 76.2,95.2 77.3,95.4 78.4,95.5 79.5,95.6 80.6,95.8 81.7,95.9 82.8,96.0 83.9,96.2 85.0,96.3 86.1,96.5 87.2,96.6 88.4,96.7 89.5,96.9 90.6,97.0 91.7,97.1 92.8,97.3 93.9,97.4 95.0,97.6 96.1,97.7 97.2,97.8 98.3,98.0 99.4,98.1 100.5,98.2 101.7,98.4 102.8,98.5 103.9,98.6 105.0,98.8 106.1,98.9 107.2,99.1 108.3,99.2 109.4,99.3 110.5,99.5 111.6,99.6 112.7,99.7 113.9,99.9 115.0,100.0 116.1,100.2 117.2,100.3 118.3,100.4 119.4,100.6 120.5,100.7 121.6,100.8 122.7,101.0 123.8,101.1 124.9,101.3 126.0,101.4 127.2,101.5 128.3,101.7 129.4,101.8 130.5,101.9 131.6,102.1 132.7,102.2 133.8,102.3 134.9,102.5 136.0,102.6 137.1,102.8 138.2,102.9 139.4,103.0 140.5,103.2 141.6,103.3 142.7,103.4 143.8,103.6 144.9,103.7 146.0,103.9 147.1,104.0 148.2,104.1 149.3,104.3 150.4,104.4 151.6,104.5 152.7,104.7 153.8,104.8 154.9,105.0 156.0,105.1 157.1,105.2 158.2,105.4 159.3,105.5 160.4,105.6 161.5,105.8 162.6,105.9 163.7,106.0 164.9,106.2 166.0,106.3 167.1,106.5 168.2,106.6 169.3,106.7 170.4,106.9 171.5,107.0 172.6,107.1 173.7,107.3 174.8,107.4 175.9,107.6 177.1,107.7 178.2,107.8 179.3,108.0 180.4,108.1 181.5,108.2 182.6,108.4 183.7,108.5 184.8,108.7 185.9,108.8 187.0,108.9 188.1,109.1 189.3,109.2 190.4,109.3 191.5,109.5 192.6,109.6 193.7,109.7 194.8,109.9 195.9,110.0 197.0,110.2 198.1,110.3 199.2,110.4 200.3,110.6 201.4,110.7 202.6,110.8 203.7,111.0 204.8,111.1 205.9,111.3 207.0,111.4 208.1,111.5 209.2,111.7 210.3,111.8 211.4,111.9 212.5,112.1 213.6,112.2 214.8,112.4 215.9,112.5 217.0,112.6 218.1,112.8 219.2,112.9 220.3,113.0 221.4,113.2 222.5,113.3 223.6,113.4 224.7,113.6 225.8,113.7 226.9,113.9 228.1,114.0 229.2,114.1 230.3,114.3 231.4,114.4 232.5,114.5 233.6,114.7 234.7,114.8 235.8,115.0 236.9,115.1 238.0,115.2 239.1,115.4 240.3,115.5 241.4,115.6 242.5,115.8 243.6,115.9 244.7,116.1 245.8,116.2 246.9,116.3 248.0,116.5 249.1,116.6 250.2,116.7 251.3,116.9 252.5,117.0 253.6,117.1 254.7,117.3 255.8,117.4 256.9,117.6 258.0,117.7 259.1,117.8 260.2,118.0 261.3,118.1 262.4,118.2 263.5,118.4 264.6,118.5 265.8,118.7 266.9,118.8 268.0,118.9 269.1,119.1 270.2,119.2 271.3,119.3 272.4,119.5 273.5,119.6 274.6,119.8 275.7,119.9 276.8,120.0 278.0,120.2 279.1,120.3 280.2,120.4 281.3,120.6 282.4,120.7 283.5,120.8 284.6,121.0 285.7,121.1 286.8,121.3 287.9,121.4 289.0,121.5 290.2,121.7 291.3,121.8 292.4,121.9 293.5,122.1 294.6,122.2 295.7,122.4 296.8,122.5 297.9,122.6 299.0,122.8 300.1,122.9 301.2,123.0 302.3,123.2 303.5,123.3 304.6,123.5 305.7,123.6 306.8,123.7 307.9,123.9 309.0,124.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">y=−x</text><circle cx=\"42.0\" cy=\"91.0\" r=\"3.6\" fill=\"var(--study-bg)\"/>"
  ],
  [
   "Integrating factor for reciprocal x",
   "A singular coefficient splits the domain",
   "math_mc-046",
   "For y′+2y/x=0, the nonzero solution y=1/x² is defined on separate intervals around the singular x=0.",
   "Why must the initial condition stay in one interval?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Never cross the pole</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−3</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"58.0\" x2=\"309.0\" y2=\"58.0\" class=\"gridline\"/><text x=\"34.0\" y=\"62.0\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">6</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,122.2 42.6,122.2 43.1,122.1 43.7,122.1 44.2,122.1 44.8,122.1 45.3,122.1 45.9,122.1 46.4,122.0 47.0,122.0 47.5,122.0 48.1,122.0 48.7,122.0 49.2,122.0 49.8,121.9 50.3,121.9 50.9,121.9 51.4,121.9 52.0,121.9 52.5,121.8 53.1,121.8 53.6,121.8 54.2,121.8 54.8,121.8 55.3,121.7 55.9,121.7 56.4,121.7 57.0,121.7 57.5,121.7 58.1,121.6 58.6,121.6 59.2,121.6 59.7,121.6 60.3,121.5 60.8,121.5 61.4,121.5 62.0,121.5 62.5,121.4 63.1,121.4 63.6,121.4 64.2,121.4 64.7,121.3 65.3,121.3 65.8,121.3 66.4,121.3 66.9,121.2 67.5,121.2 68.1,121.2 68.6,121.1 69.2,121.1 69.7,121.1 70.3,121.0 70.8,121.0 71.4,121.0 71.9,121.0 72.5,120.9 73.0,120.9 73.6,120.9 74.2,120.8 74.7,120.8 75.3,120.7 75.8,120.7 76.4,120.7 76.9,120.6 77.5,120.6 78.0,120.6 78.6,120.5 79.1,120.5 79.7,120.4 80.3,120.4 80.8,120.4 81.4,120.3 81.9,120.3 82.5,120.2 83.0,120.2 83.6,120.1 84.1,120.1 84.7,120.0 85.2,120.0 85.8,119.9 86.4,119.9 86.9,119.8 87.5,119.8 88.0,119.7 88.6,119.7 89.1,119.6 89.7,119.6 90.2,119.5 90.8,119.4 91.3,119.4 91.9,119.3 92.5,119.3 93.0,119.2 93.6,119.1 94.1,119.1 94.7,119.0 95.2,118.9 95.8,118.9 96.3,118.8 96.9,118.7 97.4,118.6 98.0,118.6 98.5,118.5 99.1,118.4 99.7,118.3 100.2,118.2 100.8,118.1 101.3,118.1 101.9,118.0 102.4,117.9 103.0,117.8 103.5,117.7 104.1,117.6 104.6,117.5 105.2,117.4 105.8,117.3 106.3,117.2 106.9,117.1 107.4,117.0 108.0,116.8 108.5,116.7 109.1,116.6 109.6,116.5 110.2,116.3 110.7,116.2 111.3,116.1 111.9,115.9 112.4,115.8 113.0,115.6 113.5,115.5 114.1,115.3 114.6,115.2 115.2,115.0 115.7,114.9 116.3,114.7 116.8,114.5 117.4,114.3 118.0,114.1 118.5,113.9 119.1,113.7 119.6,113.5 120.2,113.3 120.7,113.1 121.3,112.9 121.8,112.7 122.4,112.4 122.9,112.2 123.5,111.9 124.1,111.7 124.6,111.4 125.2,111.1 125.7,110.8 126.3,110.5 126.8,110.2 127.4,109.9 127.9,109.6 128.5,109.2 129.0,108.9 129.6,108.5 130.1,108.1 130.7,107.7 131.3,107.3 131.8,106.9 132.4,106.4 132.9,106.0 133.5,105.5 134.0,105.0 134.6,104.5 135.1,103.9 135.7,103.4 136.2,102.8 136.8,102.2 137.4,101.5 137.9,100.9 138.5,100.2 139.0,99.4 139.6,98.7 140.1,97.9 140.7,97.0 141.2,96.2 141.8,95.2 142.3,94.3 142.9,93.3 143.5,92.2 144.0,91.1 144.6,89.9 145.1,88.6 145.7,87.3 146.2,85.9 146.8,84.4 147.3,82.8 147.9,81.1 148.4,79.4 149.0,77.5 149.6,75.5 150.1,73.3 150.7,71.0 151.2,68.6 151.8,66.0 152.3,63.2 152.9,60.1 153.4,56.9 154.0,53.4 154.5,49.6 155.1,45.5 155.7,41.1 156.2,36.2 156.8,31.0 157.3,25.2\" class=\"accent\"/><polyline points=\"193.7,25.2 194.2,31.0 194.8,36.2 195.3,41.1 195.9,45.5 196.5,49.6 197.0,53.4 197.6,56.9 198.1,60.1 198.7,63.2 199.2,66.0 199.8,68.6 200.3,71.0 200.9,73.3 201.4,75.5 202.0,77.5 202.6,79.4 203.1,81.1 203.7,82.8 204.2,84.4 204.8,85.9 205.3,87.3 205.9,88.6 206.4,89.9 207.0,91.1 207.5,92.2 208.1,93.3 208.7,94.3 209.2,95.2 209.8,96.2 210.3,97.0 210.9,97.9 211.4,98.7 212.0,99.4 212.5,100.2 213.1,100.9 213.6,101.5 214.2,102.2 214.8,102.8 215.3,103.4 215.9,103.9 216.4,104.5 217.0,105.0 217.5,105.5 218.1,106.0 218.6,106.4 219.2,106.9 219.7,107.3 220.3,107.7 220.9,108.1 221.4,108.5 222.0,108.9 222.5,109.2 223.1,109.6 223.6,109.9 224.2,110.2 224.7,110.5 225.3,110.8 225.8,111.1 226.4,111.4 226.9,111.7 227.5,111.9 228.1,112.2 228.6,112.4 229.2,112.7 229.7,112.9 230.3,113.1 230.8,113.3 231.4,113.5 231.9,113.7 232.5,113.9 233.0,114.1 233.6,114.3 234.2,114.5 234.7,114.7 235.3,114.9 235.8,115.0 236.4,115.2 236.9,115.3 237.5,115.5 238.0,115.6 238.6,115.8 239.1,115.9 239.7,116.1 240.3,116.2 240.8,116.3 241.4,116.5 241.9,116.6 242.5,116.7 243.0,116.8 243.6,117.0 244.1,117.1 244.7,117.2 245.2,117.3 245.8,117.4 246.4,117.5 246.9,117.6 247.5,117.7 248.0,117.8 248.6,117.9 249.1,118.0 249.7,118.1 250.2,118.1 250.8,118.2 251.3,118.3 251.9,118.4 252.5,118.5 253.0,118.6 253.6,118.6 254.1,118.7 254.7,118.8 255.2,118.9 255.8,118.9 256.3,119.0 256.9,119.1 257.4,119.1 258.0,119.2 258.5,119.3 259.1,119.3 259.7,119.4 260.2,119.4 260.8,119.5 261.3,119.6 261.9,119.6 262.4,119.7 263.0,119.7 263.5,119.8 264.1,119.8 264.6,119.9 265.2,119.9 265.8,120.0 266.3,120.0 266.9,120.1 267.4,120.1 268.0,120.2 268.5,120.2 269.1,120.3 269.6,120.3 270.2,120.4 270.7,120.4 271.3,120.4 271.9,120.5 272.4,120.5 273.0,120.6 273.5,120.6 274.1,120.6 274.6,120.7 275.2,120.7 275.7,120.7 276.3,120.8 276.8,120.8 277.4,120.9 278.0,120.9 278.5,120.9 279.1,121.0 279.6,121.0 280.2,121.0 280.7,121.0 281.3,121.1 281.8,121.1 282.4,121.1 282.9,121.2 283.5,121.2 284.1,121.2 284.6,121.3 285.2,121.3 285.7,121.3 286.3,121.3 286.8,121.4 287.4,121.4 287.9,121.4 288.5,121.4 289.0,121.5 289.6,121.5 290.2,121.5 290.7,121.5 291.3,121.6 291.8,121.6 292.4,121.6 292.9,121.6 293.5,121.7 294.0,121.7 294.6,121.7 295.1,121.7 295.7,121.7 296.2,121.8 296.8,121.8 297.4,121.8 297.9,121.8 298.5,121.8 299.0,121.9 299.6,121.9 300.1,121.9 300.7,121.9 301.2,121.9 301.8,122.0 302.3,122.0 302.9,122.0 303.5,122.0 304.0,122.0 304.6,122.0 305.1,122.1 305.7,122.1 306.2,122.1 306.8,122.1 307.3,122.1 307.9,122.1 308.4,122.2 309.0,122.2\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">y=1/x²</text>"
  ],
  [
   "Product differential recognition",
   "A product becomes the integrated state",
   "math_mc-047",
   "xy′+y=1 has xy=x+C. For C=1, y=1+1/x and product xy=x+1.",
   "Which product differentiates to 1?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Product linearized</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"50.6\" y1=\"25.0\" x2=\"50.6\" y2=\"124.0\" class=\"gridline\"/><text x=\"50.6\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"93.7\" y1=\"25.0\" x2=\"93.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"93.7\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"179.8\" y1=\"25.0\" x2=\"179.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"179.8\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"265.9\" y1=\"25.0\" x2=\"265.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"265.9\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"104.2\" x2=\"309.0\" y2=\"104.2\" class=\"gridline\"/><text x=\"34.0\" y=\"108.2\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"84.4\" x2=\"309.0\" y2=\"84.4\" class=\"gridline\"/><text x=\"34.0\" y=\"88.4\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"64.6\" x2=\"309.0\" y2=\"64.6\" class=\"gridline\"/><text x=\"34.0\" y=\"68.6\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"44.8\" x2=\"309.0\" y2=\"44.8\" class=\"gridline\"/><text x=\"34.0\" y=\"48.8\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">5</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,54.7 43.1,56.2 44.2,57.7 45.3,59.1 46.4,60.4 47.6,61.6 48.7,62.7 49.8,63.8 50.9,64.9 52.0,65.8 53.1,66.8 54.2,67.7 55.4,68.5 56.5,69.3 57.6,70.1 58.7,70.9 59.8,71.6 60.9,72.2 62.0,72.9 63.1,73.5 64.2,74.1 65.4,74.7 66.5,75.3 67.6,75.8 68.7,76.3 69.8,76.8 70.9,77.3 72.0,77.8 73.2,78.2 74.3,78.6 75.4,79.1 76.5,79.5 77.6,79.9 78.7,80.2 79.8,80.6 80.9,81.0 82.0,81.3 83.2,81.6 84.3,82.0 85.4,82.3 86.5,82.6 87.6,82.9 88.7,83.2 89.8,83.5 91.0,83.8 92.1,84.0 93.2,84.3 94.3,84.5 95.4,84.8 96.5,85.0 97.6,85.3 98.7,85.5 99.8,85.7 101.0,85.9 102.1,86.2 103.2,86.4 104.3,86.6 105.4,86.8 106.5,87.0 107.6,87.2 108.8,87.3 109.9,87.5 111.0,87.7 112.1,87.9 113.2,88.1 114.3,88.2 115.4,88.4 116.5,88.6 117.6,88.7 118.8,88.9 119.9,89.0 121.0,89.2 122.1,89.3 123.2,89.5 124.3,89.6 125.4,89.7 126.6,89.9 127.7,90.0 128.8,90.1 129.9,90.3 131.0,90.4 132.1,90.5 133.2,90.6 134.3,90.7 135.5,90.9 136.6,91.0 137.7,91.1 138.8,91.2 139.9,91.3 141.0,91.4 142.1,91.5 143.2,91.6 144.4,91.7 145.5,91.8 146.6,91.9 147.7,92.0 148.8,92.1 149.9,92.2 151.0,92.3 152.1,92.4 153.2,92.5 154.4,92.6 155.5,92.7 156.6,92.8 157.7,92.8 158.8,92.9 159.9,93.0 161.0,93.1 162.2,93.2 163.3,93.2 164.4,93.3 165.5,93.4 166.6,93.5 167.7,93.6 168.8,93.6 169.9,93.7 171.1,93.8 172.2,93.8 173.3,93.9 174.4,94.0 175.5,94.0 176.6,94.1 177.7,94.2 178.8,94.2 180.0,94.3 181.1,94.4 182.2,94.4 183.3,94.5 184.4,94.6 185.5,94.6 186.6,94.7 187.7,94.7 188.9,94.8 190.0,94.9 191.1,94.9 192.2,95.0 193.3,95.0 194.4,95.1 195.5,95.1 196.6,95.2 197.8,95.2 198.9,95.3 200.0,95.3 201.1,95.4 202.2,95.4 203.3,95.5 204.4,95.5 205.5,95.6 206.6,95.6 207.8,95.7 208.9,95.7 210.0,95.8 211.1,95.8 212.2,95.9 213.3,95.9 214.4,96.0 215.6,96.0 216.7,96.0 217.8,96.1 218.9,96.1 220.0,96.2 221.1,96.2 222.2,96.3 223.3,96.3 224.5,96.3 225.6,96.4 226.7,96.4 227.8,96.5 228.9,96.5 230.0,96.5 231.1,96.6 232.2,96.6 233.3,96.6 234.5,96.7 235.6,96.7 236.7,96.8 237.8,96.8 238.9,96.8 240.0,96.9 241.1,96.9 242.2,96.9 243.4,97.0 244.5,97.0 245.6,97.0 246.7,97.1 247.8,97.1 248.9,97.1 250.0,97.2 251.2,97.2 252.3,97.2 253.4,97.3 254.5,97.3 255.6,97.3 256.7,97.4 257.8,97.4 258.9,97.4 260.0,97.4 261.2,97.5 262.3,97.5 263.4,97.5 264.5,97.6 265.6,97.6 266.7,97.6 267.8,97.6 268.9,97.7 270.1,97.7 271.2,97.7 272.3,97.8 273.4,97.8 274.5,97.8 275.6,97.8 276.7,97.9 277.9,97.9 279.0,97.9 280.1,97.9 281.2,98.0 282.3,98.0 283.4,98.0 284.5,98.0 285.6,98.1 286.8,98.1 287.9,98.1 289.0,98.1 290.1,98.2 291.2,98.2 292.3,98.2 293.4,98.2 294.5,98.3 295.6,98.3 296.8,98.3 297.9,98.3 299.0,98.3 300.1,98.4 301.2,98.4 302.3,98.4 303.4,98.4 304.6,98.5 305.7,98.5 306.8,98.5 307.9,98.5 309.0,98.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">y=1+1/x</text><polyline points=\"42.0,96.3 43.1,96.0 44.2,95.8 45.3,95.5 46.4,95.3 47.6,95.0 48.7,94.7 49.8,94.5 50.9,94.2 52.0,94.0 53.1,93.7 54.2,93.5 55.4,93.2 56.5,93.0 57.6,92.7 58.7,92.4 59.8,92.2 60.9,91.9 62.0,91.7 63.1,91.4 64.2,91.2 65.4,90.9 66.5,90.7 67.6,90.4 68.7,90.1 69.8,89.9 70.9,89.6 72.0,89.4 73.2,89.1 74.3,88.9 75.4,88.6 76.5,88.4 77.6,88.1 78.7,87.8 79.8,87.6 80.9,87.3 82.0,87.1 83.2,86.8 84.3,86.6 85.4,86.3 86.5,86.0 87.6,85.8 88.7,85.5 89.8,85.3 91.0,85.0 92.1,84.8 93.2,84.5 94.3,84.3 95.4,84.0 96.5,83.7 97.6,83.5 98.7,83.2 99.8,83.0 101.0,82.7 102.1,82.5 103.2,82.2 104.3,82.0 105.4,81.7 106.5,81.4 107.6,81.2 108.8,80.9 109.9,80.7 111.0,80.4 112.1,80.2 113.2,79.9 114.3,79.7 115.4,79.4 116.5,79.1 117.6,78.9 118.8,78.6 119.9,78.4 121.0,78.1 122.1,77.9 123.2,77.6 124.3,77.4 125.4,77.1 126.6,76.8 127.7,76.6 128.8,76.3 129.9,76.1 131.0,75.8 132.1,75.6 133.2,75.3 134.3,75.1 135.5,74.8 136.6,74.5 137.7,74.3 138.8,74.0 139.9,73.8 141.0,73.5 142.1,73.3 143.2,73.0 144.4,72.8 145.5,72.5 146.6,72.2 147.7,72.0 148.8,71.7 149.9,71.5 151.0,71.2 152.1,71.0 153.2,70.7 154.4,70.4 155.5,70.2 156.6,69.9 157.7,69.7 158.8,69.4 159.9,69.2 161.0,68.9 162.2,68.7 163.3,68.4 164.4,68.1 165.5,67.9 166.6,67.6 167.7,67.4 168.8,67.1 169.9,66.9 171.1,66.6 172.2,66.4 173.3,66.1 174.4,65.8 175.5,65.6 176.6,65.3 177.7,65.1 178.8,64.8 180.0,64.6 181.1,64.3 182.2,64.1 183.3,63.8 184.4,63.5 185.5,63.3 186.6,63.0 187.7,62.8 188.9,62.5 190.0,62.3 191.1,62.0 192.2,61.8 193.3,61.5 194.4,61.2 195.5,61.0 196.6,60.7 197.8,60.5 198.9,60.2 200.0,60.0 201.1,59.7 202.2,59.5 203.3,59.2 204.4,58.9 205.5,58.7 206.6,58.4 207.8,58.2 208.9,57.9 210.0,57.7 211.1,57.4 212.2,57.2 213.3,56.9 214.4,56.6 215.6,56.4 216.7,56.1 217.8,55.9 218.9,55.6 220.0,55.4 221.1,55.1 222.2,54.8 223.3,54.6 224.5,54.3 225.6,54.1 226.7,53.8 227.8,53.6 228.9,53.3 230.0,53.1 231.1,52.8 232.2,52.5 233.3,52.3 234.5,52.0 235.6,51.8 236.7,51.5 237.8,51.3 238.9,51.0 240.0,50.8 241.1,50.5 242.2,50.2 243.4,50.0 244.5,49.7 245.6,49.5 246.7,49.2 247.8,49.0 248.9,48.7 250.0,48.5 251.2,48.2 252.3,47.9 253.4,47.7 254.5,47.4 255.6,47.2 256.7,46.9 257.8,46.7 258.9,46.4 260.0,46.2 261.2,45.9 262.3,45.6 263.4,45.4 264.5,45.1 265.6,44.9 266.7,44.6 267.8,44.4 268.9,44.1 270.1,43.9 271.2,43.6 272.3,43.3 273.4,43.1 274.5,42.8 275.6,42.6 276.7,42.3 277.9,42.1 279.0,41.8 280.1,41.5 281.2,41.3 282.3,41.0 283.4,40.8 284.5,40.5 285.6,40.3 286.8,40.0 287.9,39.8 289.0,39.5 290.1,39.2 291.2,39.0 292.3,38.7 293.4,38.5 294.5,38.2 295.6,38.0 296.8,37.7 297.9,37.5 299.0,37.2 300.1,36.9 301.2,36.7 302.3,36.4 303.4,36.2 304.6,35.9 305.7,35.7 306.8,35.4 307.9,35.2 309.0,34.9\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">xy=x+1</text>"
  ],
  [
   "Extension · Constant forcing and relaxation",
   "Approach an equilibrium level",
   "math_mc-048",
   "For y′=2−y, solutions y=2−2e⁻ˣ and y=2+2e⁻ˣ approach y=2 from below and above.",
   "What horizontal level is stable?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Equilibrium y=2</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"100.4\" x2=\"309.0\" y2=\"100.4\" class=\"gridline\"/><text x=\"34.0\" y=\"104.4\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"76.9\" x2=\"309.0\" y2=\"76.9\" class=\"gridline\"/><text x=\"34.0\" y=\"80.9\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"53.3\" x2=\"309.0\" y2=\"53.3\" class=\"gridline\"/><text x=\"34.0\" y=\"57.3\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"29.7\" x2=\"309.0\" y2=\"29.7\" class=\"gridline\"/><text x=\"34.0\" y=\"33.7\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"76.9\" x2=\"309.0\" y2=\"76.9\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,124.0 43.1,123.2 44.2,122.5 45.3,121.7 46.5,121.0 47.6,120.2 48.7,119.5 49.8,118.8 50.9,118.1 52.0,117.4 53.1,116.8 54.2,116.1 55.4,115.5 56.5,114.8 57.6,114.2 58.7,113.6 59.8,113.0 60.9,112.4 62.0,111.8 63.1,111.2 64.2,110.6 65.4,110.1 66.5,109.5 67.6,109.0 68.7,108.5 69.8,107.9 70.9,107.4 72.0,106.9 73.2,106.4 74.3,105.9 75.4,105.5 76.5,105.0 77.6,104.5 78.7,104.1 79.8,103.6 80.9,103.2 82.0,102.7 83.2,102.3 84.3,101.9 85.4,101.5 86.5,101.1 87.6,100.7 88.7,100.3 89.8,99.9 90.9,99.5 92.1,99.1 93.2,98.8 94.3,98.4 95.4,98.0 96.5,97.7 97.6,97.3 98.7,97.0 99.8,96.7 101.0,96.3 102.1,96.0 103.2,95.7 104.3,95.4 105.4,95.1 106.5,94.8 107.6,94.5 108.8,94.2 109.9,93.9 111.0,93.6 112.1,93.4 113.2,93.1 114.3,92.8 115.4,92.5 116.5,92.3 117.6,92.0 118.8,91.8 119.9,91.5 121.0,91.3 122.1,91.1 123.2,90.8 124.3,90.6 125.4,90.4 126.5,90.1 127.7,89.9 128.8,89.7 129.9,89.5 131.0,89.3 132.1,89.1 133.2,88.9 134.3,88.7 135.4,88.5 136.6,88.3 137.7,88.1 138.8,87.9 139.9,87.7 141.0,87.6 142.1,87.4 143.2,87.2 144.4,87.0 145.5,86.9 146.6,86.7 147.7,86.5 148.8,86.4 149.9,86.2 151.0,86.1 152.1,85.9 153.2,85.8 154.4,85.6 155.5,85.5 156.6,85.3 157.7,85.2 158.8,85.0 159.9,84.9 161.0,84.8 162.2,84.6 163.3,84.5 164.4,84.4 165.5,84.3 166.6,84.1 167.7,84.0 168.8,83.9 169.9,83.8 171.1,83.7 172.2,83.6 173.3,83.5 174.4,83.3 175.5,83.2 176.6,83.1 177.7,83.0 178.8,82.9 180.0,82.8 181.1,82.7 182.2,82.6 183.3,82.5 184.4,82.4 185.5,82.3 186.6,82.3 187.7,82.2 188.9,82.1 190.0,82.0 191.1,81.9 192.2,81.8 193.3,81.7 194.4,81.7 195.5,81.6 196.6,81.5 197.8,81.4 198.9,81.4 200.0,81.3 201.1,81.2 202.2,81.1 203.3,81.1 204.4,81.0 205.5,80.9 206.7,80.9 207.8,80.8 208.9,80.7 210.0,80.7 211.1,80.6 212.2,80.5 213.3,80.5 214.4,80.4 215.6,80.4 216.7,80.3 217.8,80.2 218.9,80.2 220.0,80.1 221.1,80.1 222.2,80.0 223.3,80.0 224.5,79.9 225.6,79.9 226.7,79.8 227.8,79.8 228.9,79.7 230.0,79.7 231.1,79.6 232.2,79.6 233.3,79.5 234.5,79.5 235.6,79.5 236.7,79.4 237.8,79.4 238.9,79.3 240.0,79.3 241.1,79.2 242.2,79.2 243.4,79.2 244.5,79.1 245.6,79.1 246.7,79.1 247.8,79.0 248.9,79.0 250.0,78.9 251.2,78.9 252.3,78.9 253.4,78.8 254.5,78.8 255.6,78.8 256.7,78.7 257.8,78.7 258.9,78.7 260.0,78.7 261.2,78.6 262.3,78.6 263.4,78.6 264.5,78.5 265.6,78.5 266.7,78.5 267.8,78.5 268.9,78.4 270.1,78.4 271.2,78.4 272.3,78.4 273.4,78.3 274.5,78.3 275.6,78.3 276.7,78.3 277.9,78.2 279.0,78.2 280.1,78.2 281.2,78.2 282.3,78.1 283.4,78.1 284.5,78.1 285.6,78.1 286.8,78.1 287.9,78.0 289.0,78.0 290.1,78.0 291.2,78.0 292.3,78.0 293.4,77.9 294.5,77.9 295.6,77.9 296.8,77.9 297.9,77.9 299.0,77.9 300.1,77.8 301.2,77.8 302.3,77.8 303.4,77.8 304.6,77.8 305.7,77.8 306.8,77.7 307.9,77.7 309.0,77.7\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">y(0)=0</text><polyline points=\"42.0,29.7 43.1,30.5 44.2,31.3 45.3,32.0 46.5,32.8 47.6,33.5 48.7,34.2 49.8,34.9 50.9,35.6 52.0,36.3 53.1,37.0 54.2,37.6 55.4,38.3 56.5,38.9 57.6,39.5 58.7,40.1 59.8,40.7 60.9,41.3 62.0,41.9 63.1,42.5 64.2,43.1 65.4,43.6 66.5,44.2 67.6,44.7 68.7,45.3 69.8,45.8 70.9,46.3 72.0,46.8 73.2,47.3 74.3,47.8 75.4,48.3 76.5,48.7 77.6,49.2 78.7,49.7 79.8,50.1 80.9,50.5 82.0,51.0 83.2,51.4 84.3,51.8 85.4,52.2 86.5,52.7 87.6,53.1 88.7,53.4 89.8,53.8 90.9,54.2 92.1,54.6 93.2,55.0 94.3,55.3 95.4,55.7 96.5,56.0 97.6,56.4 98.7,56.7 99.8,57.0 101.0,57.4 102.1,57.7 103.2,58.0 104.3,58.3 105.4,58.6 106.5,58.9 107.6,59.2 108.8,59.5 109.9,59.8 111.0,60.1 112.1,60.4 113.2,60.6 114.3,60.9 115.4,61.2 116.5,61.4 117.6,61.7 118.8,61.9 119.9,62.2 121.0,62.4 122.1,62.7 123.2,62.9 124.3,63.1 125.4,63.4 126.5,63.6 127.7,63.8 128.8,64.0 129.9,64.2 131.0,64.4 132.1,64.6 133.2,64.8 134.3,65.0 135.4,65.2 136.6,65.4 137.7,65.6 138.8,65.8 139.9,66.0 141.0,66.2 142.1,66.3 143.2,66.5 144.4,66.7 145.5,66.9 146.6,67.0 147.7,67.2 148.8,67.3 149.9,67.5 151.0,67.7 152.1,67.8 153.2,68.0 154.4,68.1 155.5,68.2 156.6,68.4 157.7,68.5 158.8,68.7 159.9,68.8 161.0,68.9 162.2,69.1 163.3,69.2 164.4,69.3 165.5,69.4 166.6,69.6 167.7,69.7 168.8,69.8 169.9,69.9 171.1,70.0 172.2,70.1 173.3,70.3 174.4,70.4 175.5,70.5 176.6,70.6 177.7,70.7 178.8,70.8 180.0,70.9 181.1,71.0 182.2,71.1 183.3,71.2 184.4,71.3 185.5,71.4 186.6,71.5 187.7,71.5 188.9,71.6 190.0,71.7 191.1,71.8 192.2,71.9 193.3,72.0 194.4,72.1 195.5,72.1 196.6,72.2 197.8,72.3 198.9,72.4 200.0,72.4 201.1,72.5 202.2,72.6 203.3,72.7 204.4,72.7 205.5,72.8 206.7,72.9 207.8,72.9 208.9,73.0 210.0,73.1 211.1,73.1 212.2,73.2 213.3,73.2 214.4,73.3 215.6,73.4 216.7,73.4 217.8,73.5 218.9,73.5 220.0,73.6 221.1,73.6 222.2,73.7 223.3,73.7 224.5,73.8 225.6,73.8 226.7,73.9 227.8,73.9 228.9,74.0 230.0,74.0 231.1,74.1 232.2,74.1 233.3,74.2 234.5,74.2 235.6,74.3 236.7,74.3 237.8,74.3 238.9,74.4 240.0,74.4 241.1,74.5 242.2,74.5 243.4,74.5 244.5,74.6 245.6,74.6 246.7,74.7 247.8,74.7 248.9,74.7 250.0,74.8 251.2,74.8 252.3,74.8 253.4,74.9 254.5,74.9 255.6,74.9 256.7,75.0 257.8,75.0 258.9,75.0 260.0,75.1 261.2,75.1 262.3,75.1 263.4,75.1 264.5,75.2 265.6,75.2 266.7,75.2 267.8,75.3 268.9,75.3 270.1,75.3 271.2,75.3 272.3,75.4 273.4,75.4 274.5,75.4 275.6,75.4 276.7,75.5 277.9,75.5 279.0,75.5 280.1,75.5 281.2,75.5 282.3,75.6 283.4,75.6 284.5,75.6 285.6,75.6 286.8,75.7 287.9,75.7 289.0,75.7 290.1,75.7 291.2,75.7 292.3,75.7 293.4,75.8 294.5,75.8 295.6,75.8 296.8,75.8 297.9,75.8 299.0,75.9 300.1,75.9 301.2,75.9 302.3,75.9 303.4,75.9 304.6,75.9 305.7,75.9 306.8,76.0 307.9,76.0 309.0,76.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">y(0)=4</text>"
  ],
  [
   "One constant family of translated curves",
   "Translate without changing shape",
   "math_mc-049",
   "The family y=(x−C)² contains parabolas shifted horizontally. Both shown obey (y′)²=4y.",
   "Which arbitrary constant disappears after differentiation and squaring?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Same differential law</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"68.7\" y1=\"25.0\" x2=\"68.7\" y2=\"124.0\" class=\"gridline\"/><text x=\"68.7\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"122.1\" y1=\"25.0\" x2=\"122.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"122.1\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"228.9\" y1=\"25.0\" x2=\"228.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"228.9\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"282.3\" y1=\"25.0\" x2=\"282.3\" y2=\"124.0\" class=\"gridline\"/><text x=\"282.3\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"91.0\" x2=\"309.0\" y2=\"91.0\" class=\"gridline\"/><text x=\"34.0\" y=\"95.0\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"58.0\" x2=\"309.0\" y2=\"58.0\" class=\"gridline\"/><text x=\"34.0\" y=\"62.0\" text-anchor=\"end\">6</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">9</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,99.2 43.1,99.9 44.2,100.6 45.3,101.3 46.5,101.9 47.6,102.6 48.7,103.2 49.8,103.8 50.9,104.4 52.0,105.1 53.1,105.6 54.2,106.2 55.4,106.8 56.5,107.4 57.6,107.9 58.7,108.5 59.8,109.0 60.9,109.6 62.0,110.1 63.1,110.6 64.2,111.1 65.4,111.6 66.5,112.1 67.6,112.5 68.7,113.0 69.8,113.5 70.9,113.9 72.0,114.3 73.2,114.8 74.3,115.2 75.4,115.6 76.5,116.0 77.6,116.4 78.7,116.7 79.8,117.1 80.9,117.5 82.0,117.8 83.2,118.2 84.3,118.5 85.4,118.8 86.5,119.1 87.6,119.4 88.7,119.7 89.8,120.0 90.9,120.3 92.1,120.5 93.2,120.8 94.3,121.0 95.4,121.2 96.5,121.5 97.6,121.7 98.7,121.9 99.8,122.1 101.0,122.3 102.1,122.5 103.2,122.6 104.3,122.8 105.4,122.9 106.5,123.1 107.6,123.2 108.8,123.3 109.9,123.4 111.0,123.5 112.1,123.6 113.2,123.7 114.3,123.8 115.4,123.8 116.5,123.9 117.6,123.9 118.8,124.0 119.9,124.0 121.0,124.0 122.1,124.0 123.2,124.0 124.3,124.0 125.4,124.0 126.5,123.9 127.7,123.9 128.8,123.8 129.9,123.8 131.0,123.7 132.1,123.6 133.2,123.5 134.3,123.4 135.4,123.3 136.6,123.2 137.7,123.1 138.8,122.9 139.9,122.8 141.0,122.6 142.1,122.5 143.2,122.3 144.4,122.1 145.5,121.9 146.6,121.7 147.7,121.5 148.8,121.2 149.9,121.0 151.0,120.8 152.1,120.5 153.2,120.3 154.4,120.0 155.5,119.7 156.6,119.4 157.7,119.1 158.8,118.8 159.9,118.5 161.0,118.2 162.2,117.8 163.3,117.5 164.4,117.1 165.5,116.7 166.6,116.4 167.7,116.0 168.8,115.6 169.9,115.2 171.0,114.8 172.2,114.3 173.3,113.9 174.4,113.5 175.5,113.0 176.6,112.5 177.7,112.1 178.8,111.6 180.0,111.1 181.1,110.6 182.2,110.1 183.3,109.6 184.4,109.0 185.5,108.5 186.6,107.9 187.7,107.4 188.9,106.8 190.0,106.2 191.1,105.6 192.2,105.1 193.3,104.4 194.4,103.8 195.5,103.2 196.6,102.6 197.7,101.9 198.9,101.3 200.0,100.6 201.1,99.9 202.2,99.2 203.3,98.6 204.4,97.9 205.5,97.1 206.7,96.4 207.8,95.7 208.9,95.0 210.0,94.2 211.1,93.4 212.2,92.7 213.3,91.9 214.4,91.1 215.6,90.3 216.7,89.5 217.8,88.7 218.9,87.9 220.0,87.0 221.1,86.2 222.2,85.3 223.3,84.5 224.5,83.6 225.6,82.7 226.7,81.8 227.8,80.9 228.9,80.0 230.0,79.1 231.1,78.1 232.2,77.2 233.3,76.3 234.5,75.3 235.6,74.3 236.7,73.3 237.8,72.4 238.9,71.4 240.0,70.4 241.1,69.3 242.2,68.3 243.4,67.3 244.5,66.2 245.6,65.2 246.7,64.1 247.8,63.0 248.9,62.0 250.0,60.9 251.2,59.8 252.3,58.6 253.4,57.5 254.5,56.4 255.6,55.2 256.7,54.1 257.8,52.9 258.9,51.8 260.0,50.6 261.2,49.4 262.3,48.2 263.4,47.0 264.5,45.8 265.6,44.6 266.7,43.3 267.8,42.1 268.9,40.8 270.1,39.5 271.2,38.3 272.3,37.0 273.4,35.7 274.5,34.4 275.6,33.1 276.7,31.8 277.9,30.4 279.0,29.1 280.1,27.7 281.2,26.4 282.3,25.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">C=−1</text><polyline points=\"68.7,25.0 69.8,26.4 70.9,27.7 72.0,29.1 73.2,30.4 74.3,31.8 75.4,33.1 76.5,34.4 77.6,35.7 78.7,37.0 79.8,38.3 80.9,39.5 82.0,40.8 83.2,42.1 84.3,43.3 85.4,44.6 86.5,45.8 87.6,47.0 88.7,48.2 89.8,49.4 90.9,50.6 92.1,51.8 93.2,52.9 94.3,54.1 95.4,55.2 96.5,56.4 97.6,57.5 98.7,58.6 99.8,59.8 101.0,60.9 102.1,62.0 103.2,63.0 104.3,64.1 105.4,65.2 106.5,66.2 107.6,67.3 108.8,68.3 109.9,69.3 111.0,70.4 112.1,71.4 113.2,72.4 114.3,73.3 115.4,74.3 116.5,75.3 117.6,76.3 118.8,77.2 119.9,78.1 121.0,79.1 122.1,80.0 123.2,80.9 124.3,81.8 125.4,82.7 126.5,83.6 127.7,84.5 128.8,85.3 129.9,86.2 131.0,87.0 132.1,87.9 133.2,88.7 134.3,89.5 135.4,90.3 136.6,91.1 137.7,91.9 138.8,92.7 139.9,93.4 141.0,94.2 142.1,95.0 143.2,95.7 144.4,96.4 145.5,97.1 146.6,97.9 147.7,98.6 148.8,99.2 149.9,99.9 151.0,100.6 152.1,101.3 153.2,101.9 154.4,102.6 155.5,103.2 156.6,103.8 157.7,104.4 158.8,105.1 159.9,105.6 161.0,106.2 162.2,106.8 163.3,107.4 164.4,107.9 165.5,108.5 166.6,109.0 167.7,109.6 168.8,110.1 169.9,110.6 171.0,111.1 172.2,111.6 173.3,112.1 174.4,112.5 175.5,113.0 176.6,113.5 177.7,113.9 178.8,114.3 180.0,114.8 181.1,115.2 182.2,115.6 183.3,116.0 184.4,116.4 185.5,116.7 186.6,117.1 187.7,117.5 188.9,117.8 190.0,118.2 191.1,118.5 192.2,118.8 193.3,119.1 194.4,119.4 195.5,119.7 196.6,120.0 197.7,120.3 198.9,120.5 200.0,120.8 201.1,121.0 202.2,121.2 203.3,121.5 204.4,121.7 205.5,121.9 206.7,122.1 207.8,122.3 208.9,122.5 210.0,122.6 211.1,122.8 212.2,122.9 213.3,123.1 214.4,123.2 215.6,123.3 216.7,123.4 217.8,123.5 218.9,123.6 220.0,123.7 221.1,123.8 222.2,123.8 223.3,123.9 224.5,123.9 225.6,124.0 226.7,124.0 227.8,124.0 228.9,124.0 230.0,124.0 231.1,124.0 232.2,124.0 233.3,123.9 234.5,123.9 235.6,123.8 236.7,123.8 237.8,123.7 238.9,123.6 240.0,123.5 241.1,123.4 242.2,123.3 243.4,123.2 244.5,123.1 245.6,122.9 246.7,122.8 247.8,122.6 248.9,122.5 250.0,122.3 251.2,122.1 252.3,121.9 253.4,121.7 254.5,121.5 255.6,121.2 256.7,121.0 257.8,120.8 258.9,120.5 260.0,120.3 261.2,120.0 262.3,119.7 263.4,119.4 264.5,119.1 265.6,118.8 266.7,118.5 267.8,118.2 268.9,117.8 270.1,117.5 271.2,117.1 272.3,116.7 273.4,116.4 274.5,116.0 275.6,115.6 276.7,115.2 277.9,114.8 279.0,114.3 280.1,113.9 281.2,113.5 282.3,113.0 283.4,112.5 284.5,112.1 285.6,111.6 286.8,111.1 287.9,110.6 289.0,110.1 290.1,109.6 291.2,109.0 292.3,108.5 293.4,107.9 294.5,107.4 295.6,106.8 296.8,106.2 297.9,105.6 299.0,105.1 300.1,104.4 301.2,103.8 302.3,103.2 303.4,102.6 304.6,101.9 305.7,101.3 306.8,100.6 307.9,99.9 309.0,99.2\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">C=1</text>"
  ]
 ],
 "Trigonometric functions & identities": [
  [
   "Horizontal versus vertical graph transforms",
   "Amplitude, midline and period",
   "math_mc-050",
   "y=2sin(2x)+1 has range [−1,3], period π and midline y=1.",
   "Read the amplitude and period from this curve.",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Midline y=1</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"115.8\" x2=\"309.0\" y2=\"115.8\" class=\"gridline\"/><text x=\"34.0\" y=\"119.8\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"95.1\" x2=\"309.0\" y2=\"95.1\" class=\"gridline\"/><text x=\"34.0\" y=\"99.1\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"53.9\" x2=\"309.0\" y2=\"53.9\" class=\"gridline\"/><text x=\"34.0\" y=\"57.9\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"33.2\" x2=\"309.0\" y2=\"33.2\" class=\"gridline\"/><text x=\"34.0\" y=\"37.2\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"95.1\" x2=\"309.0\" y2=\"95.1\"/><polyline points=\"42.0,74.5 43.1,72.3 44.2,70.2 45.3,68.0 46.5,65.9 47.6,63.8 48.7,61.8 49.8,59.7 50.9,57.7 52.0,55.8 53.1,53.9 54.2,52.0 55.4,50.3 56.5,48.5 57.6,46.9 58.7,45.3 59.8,43.8 60.9,42.4 62.0,41.1 63.1,39.9 64.2,38.8 65.4,37.7 66.5,36.8 67.6,36.0 68.7,35.3 69.8,34.7 70.9,34.2 72.0,33.8 73.2,33.5 74.3,33.3 75.4,33.2 76.5,33.3 77.6,33.5 78.7,33.8 79.8,34.2 80.9,34.7 82.0,35.3 83.2,36.0 84.3,36.8 85.4,37.7 86.5,38.8 87.6,39.9 88.7,41.1 89.8,42.4 90.9,43.8 92.1,45.3 93.2,46.9 94.3,48.5 95.4,50.3 96.5,52.0 97.6,53.9 98.7,55.8 99.9,57.7 101.0,59.7 102.1,61.8 103.2,63.8 104.3,65.9 105.4,68.0 106.5,70.2 107.6,72.3 108.7,74.5 109.9,76.7 111.0,78.8 112.1,81.0 113.2,83.1 114.3,85.2 115.4,87.2 116.5,89.3 117.6,91.3 118.8,93.2 119.9,95.1 121.0,97.0 122.1,98.7 123.2,100.5 124.3,102.1 125.4,103.7 126.5,105.2 127.7,106.6 128.8,107.9 129.9,109.1 131.0,110.2 132.1,111.3 133.2,112.2 134.3,113.0 135.4,113.7 136.6,114.3 137.7,114.8 138.8,115.2 139.9,115.5 141.0,115.7 142.1,115.8 143.2,115.7 144.3,115.5 145.5,115.2 146.6,114.8 147.7,114.3 148.8,113.7 149.9,113.0 151.0,112.2 152.1,111.3 153.2,110.2 154.4,109.1 155.5,107.9 156.6,106.6 157.7,105.2 158.8,103.7 159.9,102.1 161.0,100.5 162.2,98.7 163.3,97.0 164.4,95.1 165.5,93.2 166.6,91.3 167.7,89.3 168.8,87.2 169.9,85.2 171.1,83.1 172.2,81.0 173.3,78.8 174.4,76.7 175.5,74.5 176.6,72.3 177.7,70.2 178.8,68.0 179.9,65.9 181.1,63.8 182.2,61.8 183.3,59.7 184.4,57.7 185.5,55.8 186.6,53.9 187.7,52.0 188.9,50.3 190.0,48.5 191.1,46.9 192.2,45.3 193.3,43.8 194.4,42.4 195.5,41.1 196.6,39.9 197.7,38.8 198.9,37.7 200.0,36.8 201.1,36.0 202.2,35.3 203.3,34.7 204.4,34.2 205.5,33.8 206.7,33.5 207.8,33.3 208.9,33.2 210.0,33.3 211.1,33.5 212.2,33.8 213.3,34.2 214.4,34.7 215.6,35.3 216.7,36.0 217.8,36.8 218.9,37.7 220.0,38.8 221.1,39.9 222.2,41.1 223.3,42.4 224.4,43.8 225.6,45.3 226.7,46.9 227.8,48.5 228.9,50.3 230.0,52.0 231.1,53.9 232.2,55.8 233.3,57.7 234.5,59.7 235.6,61.8 236.7,63.8 237.8,65.9 238.9,68.0 240.0,70.2 241.1,72.3 242.2,74.5 243.4,76.7 244.5,78.8 245.6,81.0 246.7,83.1 247.8,85.2 248.9,87.2 250.0,89.3 251.2,91.3 252.3,93.2 253.4,95.1 254.5,97.0 255.6,98.7 256.7,100.5 257.8,102.1 258.9,103.7 260.0,105.2 261.2,106.6 262.3,107.9 263.4,109.1 264.5,110.2 265.6,111.3 266.7,112.2 267.8,113.0 268.9,113.7 270.1,114.3 271.2,114.8 272.3,115.2 273.4,115.5 274.5,115.7 275.6,115.8 276.7,115.7 277.9,115.5 279.0,115.2 280.1,114.8 281.2,114.3 282.3,113.7 283.4,113.0 284.5,112.2 285.6,111.3 286.8,110.2 287.9,109.1 289.0,107.9 290.1,106.6 291.2,105.2 292.3,103.7 293.4,102.1 294.5,100.5 295.6,98.7 296.8,97.0 297.9,95.1 299.0,93.2 300.1,91.3 301.2,89.3 302.3,87.2 303.4,85.2 304.6,83.1 305.7,81.0 306.8,78.8 307.9,76.7 309.0,74.5\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">2sin(2x)+1</text>"
  ],
  [
   "Absolute-value trig periods",
   "Fold the negative sine lobe",
   "math_mc-051",
   "The graph |sin x| repeats after π, unlike sin x. Negative lobes become positive.",
   "What is the fundamental period of |sin x|?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Period halves</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"117.5\" x2=\"309.0\" y2=\"117.5\" class=\"gridline\"/><text x=\"34.0\" y=\"121.5\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"31.5\" x2=\"309.0\" y2=\"31.5\" class=\"gridline\"/><text x=\"34.0\" y=\"35.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,74.5 43.1,73.4 44.2,72.2 45.3,71.1 46.5,70.0 47.6,68.9 48.7,67.8 49.8,66.7 50.9,65.6 52.0,64.5 53.1,63.4 54.2,62.3 55.4,61.2 56.5,60.1 57.6,59.1 58.7,58.0 59.8,57.0 60.9,56.0 62.0,55.0 63.1,54.0 64.2,53.0 65.4,52.0 66.5,51.1 67.6,50.1 68.7,49.2 69.8,48.3 70.9,47.4 72.0,46.5 73.2,45.7 74.3,44.9 75.4,44.1 76.5,43.3 77.6,42.5 78.7,41.8 79.8,41.0 80.9,40.4 82.0,39.7 83.2,39.0 84.3,38.4 85.4,37.8 86.5,37.2 87.6,36.7 88.7,36.1 89.8,35.6 90.9,35.2 92.1,34.7 93.2,34.3 94.3,33.9 95.4,33.6 96.5,33.2 97.6,32.9 98.7,32.6 99.9,32.4 101.0,32.2 102.1,32.0 103.2,31.8 104.3,31.7 105.4,31.6 106.5,31.5 107.6,31.5 108.7,31.5 109.9,31.5 111.0,31.5 112.1,31.6 113.2,31.7 114.3,31.8 115.4,32.0 116.5,32.2 117.6,32.4 118.8,32.6 119.9,32.9 121.0,33.2 122.1,33.6 123.2,33.9 124.3,34.3 125.4,34.7 126.5,35.2 127.7,35.6 128.8,36.1 129.9,36.7 131.0,37.2 132.1,37.8 133.2,38.4 134.3,39.0 135.4,39.7 136.6,40.4 137.7,41.0 138.8,41.8 139.9,42.5 141.0,43.3 142.1,44.1 143.2,44.9 144.3,45.7 145.5,46.5 146.6,47.4 147.7,48.3 148.8,49.2 149.9,50.1 151.0,51.1 152.1,52.0 153.2,53.0 154.4,54.0 155.5,55.0 156.6,56.0 157.7,57.0 158.8,58.0 159.9,59.1 161.0,60.1 162.2,61.2 163.3,62.3 164.4,63.4 165.5,64.5 166.6,65.6 167.7,66.7 168.8,67.8 169.9,68.9 171.1,70.0 172.2,71.1 173.3,72.2 174.4,73.4 175.5,74.5 176.6,75.6 177.7,76.8 178.8,77.9 179.9,79.0 181.1,80.1 182.2,81.2 183.3,82.3 184.4,83.4 185.5,84.5 186.6,85.6 187.7,86.7 188.9,87.8 190.0,88.9 191.1,89.9 192.2,91.0 193.3,92.0 194.4,93.0 195.5,94.0 196.6,95.0 197.7,96.0 198.9,97.0 200.0,97.9 201.1,98.9 202.2,99.8 203.3,100.7 204.4,101.6 205.5,102.5 206.7,103.3 207.8,104.1 208.9,104.9 210.0,105.7 211.1,106.5 212.2,107.2 213.3,108.0 214.4,108.6 215.6,109.3 216.7,110.0 217.8,110.6 218.9,111.2 220.0,111.8 221.1,112.3 222.2,112.9 223.3,113.4 224.4,113.8 225.6,114.3 226.7,114.7 227.8,115.1 228.9,115.4 230.0,115.8 231.1,116.1 232.2,116.4 233.3,116.6 234.5,116.8 235.6,117.0 236.7,117.2 237.8,117.3 238.9,117.4 240.0,117.5 241.1,117.5 242.2,117.5 243.4,117.5 244.5,117.5 245.6,117.4 246.7,117.3 247.8,117.2 248.9,117.0 250.0,116.8 251.2,116.6 252.3,116.4 253.4,116.1 254.5,115.8 255.6,115.4 256.7,115.1 257.8,114.7 258.9,114.3 260.0,113.8 261.2,113.4 262.3,112.9 263.4,112.3 264.5,111.8 265.6,111.2 266.7,110.6 267.8,110.0 268.9,109.3 270.1,108.6 271.2,108.0 272.3,107.2 273.4,106.5 274.5,105.7 275.6,104.9 276.7,104.1 277.9,103.3 279.0,102.5 280.1,101.6 281.2,100.7 282.3,99.8 283.4,98.9 284.5,97.9 285.6,97.0 286.8,96.0 287.9,95.0 289.0,94.0 290.1,93.0 291.2,92.0 292.3,91.0 293.4,89.9 294.5,88.9 295.6,87.8 296.8,86.7 297.9,85.6 299.0,84.5 300.1,83.4 301.2,82.3 302.3,81.2 303.4,80.1 304.6,79.0 305.7,77.9 306.8,76.8 307.9,75.6 309.0,74.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin x</text><polyline points=\"42.0,74.5 43.1,73.4 44.2,72.2 45.3,71.1 46.5,70.0 47.6,68.9 48.7,67.8 49.8,66.7 50.9,65.6 52.0,64.5 53.1,63.4 54.2,62.3 55.4,61.2 56.5,60.1 57.6,59.1 58.7,58.0 59.8,57.0 60.9,56.0 62.0,55.0 63.1,54.0 64.2,53.0 65.4,52.0 66.5,51.1 67.6,50.1 68.7,49.2 69.8,48.3 70.9,47.4 72.0,46.5 73.2,45.7 74.3,44.9 75.4,44.1 76.5,43.3 77.6,42.5 78.7,41.8 79.8,41.0 80.9,40.4 82.0,39.7 83.2,39.0 84.3,38.4 85.4,37.8 86.5,37.2 87.6,36.7 88.7,36.1 89.8,35.6 90.9,35.2 92.1,34.7 93.2,34.3 94.3,33.9 95.4,33.6 96.5,33.2 97.6,32.9 98.7,32.6 99.9,32.4 101.0,32.2 102.1,32.0 103.2,31.8 104.3,31.7 105.4,31.6 106.5,31.5 107.6,31.5 108.7,31.5 109.9,31.5 111.0,31.5 112.1,31.6 113.2,31.7 114.3,31.8 115.4,32.0 116.5,32.2 117.6,32.4 118.8,32.6 119.9,32.9 121.0,33.2 122.1,33.6 123.2,33.9 124.3,34.3 125.4,34.7 126.5,35.2 127.7,35.6 128.8,36.1 129.9,36.7 131.0,37.2 132.1,37.8 133.2,38.4 134.3,39.0 135.4,39.7 136.6,40.4 137.7,41.0 138.8,41.8 139.9,42.5 141.0,43.3 142.1,44.1 143.2,44.9 144.3,45.7 145.5,46.5 146.6,47.4 147.7,48.3 148.8,49.2 149.9,50.1 151.0,51.1 152.1,52.0 153.2,53.0 154.4,54.0 155.5,55.0 156.6,56.0 157.7,57.0 158.8,58.0 159.9,59.1 161.0,60.1 162.2,61.2 163.3,62.3 164.4,63.4 165.5,64.5 166.6,65.6 167.7,66.7 168.8,67.8 169.9,68.9 171.1,70.0 172.2,71.1 173.3,72.2 174.4,73.4 175.5,74.5 176.6,73.4 177.7,72.2 178.8,71.1 179.9,70.0 181.1,68.9 182.2,67.8 183.3,66.7 184.4,65.6 185.5,64.5 186.6,63.4 187.7,62.3 188.9,61.2 190.0,60.1 191.1,59.1 192.2,58.0 193.3,57.0 194.4,56.0 195.5,55.0 196.6,54.0 197.7,53.0 198.9,52.0 200.0,51.1 201.1,50.1 202.2,49.2 203.3,48.3 204.4,47.4 205.5,46.5 206.7,45.7 207.8,44.9 208.9,44.1 210.0,43.3 211.1,42.5 212.2,41.8 213.3,41.0 214.4,40.4 215.6,39.7 216.7,39.0 217.8,38.4 218.9,37.8 220.0,37.2 221.1,36.7 222.2,36.1 223.3,35.6 224.4,35.2 225.6,34.7 226.7,34.3 227.8,33.9 228.9,33.6 230.0,33.2 231.1,32.9 232.2,32.6 233.3,32.4 234.5,32.2 235.6,32.0 236.7,31.8 237.8,31.7 238.9,31.6 240.0,31.5 241.1,31.5 242.2,31.5 243.4,31.5 244.5,31.5 245.6,31.6 246.7,31.7 247.8,31.8 248.9,32.0 250.0,32.2 251.2,32.4 252.3,32.6 253.4,32.9 254.5,33.2 255.6,33.6 256.7,33.9 257.8,34.3 258.9,34.7 260.0,35.2 261.2,35.6 262.3,36.1 263.4,36.7 264.5,37.2 265.6,37.8 266.7,38.4 267.8,39.0 268.9,39.7 270.1,40.4 271.2,41.0 272.3,41.8 273.4,42.5 274.5,43.3 275.6,44.1 276.7,44.9 277.9,45.7 279.0,46.5 280.1,47.4 281.2,48.3 282.3,49.2 283.4,50.1 284.5,51.1 285.6,52.0 286.8,53.0 287.9,54.0 289.0,55.0 290.1,56.0 291.2,57.0 292.3,58.0 293.4,59.1 294.5,60.1 295.6,61.2 296.8,62.3 297.9,63.4 299.0,64.5 300.1,65.6 301.2,66.7 302.3,67.8 303.4,68.9 304.6,70.0 305.7,71.1 306.8,72.2 307.9,73.4 309.0,74.5\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">|sin x|</text>"
  ],
  [
   "Cofunction sum identities",
   "Sine-cosine sum is a phase shift",
   "math_mc-052",
   "sin x+cos x reaches √2 at π/4 and −√2 at 5π/4.",
   "What amplitude results from adding equal sine and cosine coefficients?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Peak at π/4</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"75.4\" y1=\"25.0\" x2=\"75.4\" y2=\"124.0\" class=\"gridline\"/><text x=\"75.4\" y=\"141.0\" text-anchor=\"middle\">π/4</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"208.9\" y1=\"25.0\" x2=\"208.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"208.9\" y=\"141.0\" text-anchor=\"middle\">5π/4</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"118.3\" x2=\"309.0\" y2=\"118.3\" class=\"gridline\"/><text x=\"34.0\" y=\"122.3\" text-anchor=\"end\">−√2</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"30.7\" x2=\"309.0\" y2=\"30.7\" class=\"gridline\"/><text x=\"34.0\" y=\"34.7\" text-anchor=\"end\">√2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,43.6 43.1,42.8 44.2,42.0 45.3,41.2 46.5,40.5 47.6,39.8 48.7,39.1 49.8,38.4 50.9,37.8 52.0,37.2 53.1,36.6 54.2,36.0 55.4,35.5 56.5,35.0 57.6,34.5 58.7,34.1 59.8,33.7 60.9,33.3 62.0,32.9 63.1,32.5 64.2,32.2 65.4,32.0 66.5,31.7 67.6,31.5 68.7,31.3 69.8,31.1 70.9,31.0 72.0,30.9 73.2,30.8 74.3,30.8 75.4,30.7 76.5,30.8 77.6,30.8 78.7,30.9 79.8,31.0 80.9,31.1 82.0,31.3 83.2,31.5 84.3,31.7 85.4,32.0 86.5,32.2 87.6,32.5 88.7,32.9 89.8,33.3 90.9,33.7 92.1,34.1 93.2,34.5 94.3,35.0 95.4,35.5 96.5,36.0 97.6,36.6 98.7,37.2 99.9,37.8 101.0,38.4 102.1,39.1 103.2,39.8 104.3,40.5 105.4,41.2 106.5,42.0 107.6,42.8 108.7,43.6 109.9,44.4 111.0,45.2 112.1,46.1 113.2,47.0 114.3,47.9 115.4,48.8 116.5,49.7 117.6,50.7 118.8,51.6 119.9,52.6 121.0,53.6 122.1,54.6 123.2,55.7 124.3,56.7 125.4,57.8 126.5,58.8 127.7,59.9 128.8,61.0 129.9,62.1 131.0,63.2 132.1,64.3 133.2,65.4 134.3,66.5 135.4,67.7 136.6,68.8 137.7,69.9 138.8,71.1 139.9,72.2 141.0,73.4 142.1,74.5 143.2,75.6 144.3,76.8 145.5,77.9 146.6,79.1 147.7,80.2 148.8,81.3 149.9,82.5 151.0,83.6 152.1,84.7 153.2,85.8 154.4,86.9 155.5,88.0 156.6,89.1 157.7,90.2 158.8,91.2 159.9,92.3 161.0,93.3 162.2,94.4 163.3,95.4 164.4,96.4 165.5,97.4 166.6,98.3 167.7,99.3 168.8,100.2 169.9,101.1 171.1,102.0 172.2,102.9 173.3,103.8 174.4,104.6 175.5,105.4 176.6,106.2 177.7,107.0 178.8,107.8 179.9,108.5 181.1,109.2 182.2,109.9 183.3,110.6 184.4,111.2 185.5,111.8 186.6,112.4 187.7,113.0 188.9,113.5 190.0,114.0 191.1,114.5 192.2,114.9 193.3,115.3 194.4,115.7 195.5,116.1 196.6,116.5 197.7,116.8 198.9,117.0 200.0,117.3 201.1,117.5 202.2,117.7 203.3,117.9 204.4,118.0 205.5,118.1 206.7,118.2 207.8,118.2 208.9,118.3 210.0,118.2 211.1,118.2 212.2,118.1 213.3,118.0 214.4,117.9 215.6,117.7 216.7,117.5 217.8,117.3 218.9,117.0 220.0,116.8 221.1,116.5 222.2,116.1 223.3,115.7 224.4,115.3 225.6,114.9 226.7,114.5 227.8,114.0 228.9,113.5 230.0,113.0 231.1,112.4 232.2,111.8 233.3,111.2 234.5,110.6 235.6,109.9 236.7,109.2 237.8,108.5 238.9,107.8 240.0,107.0 241.1,106.2 242.2,105.4 243.4,104.6 244.5,103.8 245.6,102.9 246.7,102.0 247.8,101.1 248.9,100.2 250.0,99.3 251.2,98.3 252.3,97.4 253.4,96.4 254.5,95.4 255.6,94.4 256.7,93.3 257.8,92.3 258.9,91.2 260.0,90.2 261.2,89.1 262.3,88.0 263.4,86.9 264.5,85.8 265.6,84.7 266.7,83.6 267.8,82.5 268.9,81.3 270.1,80.2 271.2,79.1 272.3,77.9 273.4,76.8 274.5,75.6 275.6,74.5 276.7,73.4 277.9,72.2 279.0,71.1 280.1,69.9 281.2,68.8 282.3,67.7 283.4,66.5 284.5,65.4 285.6,64.3 286.8,63.2 287.9,62.1 289.0,61.0 290.1,59.9 291.2,58.8 292.3,57.8 293.4,56.7 294.5,55.7 295.6,54.6 296.8,53.6 297.9,52.6 299.0,51.6 300.1,50.7 301.2,49.7 302.3,48.8 303.4,47.9 304.6,47.0 305.7,46.1 306.8,45.2 307.9,44.4 309.0,43.6\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin x+cos x</text><circle cx=\"75.4\" cy=\"30.7\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"208.9\" cy=\"118.3\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Power sums in sine and cosine",
   "A quartic ranges from one-half to one",
   "math_mc-053",
   "sin⁴x+cos⁴x is 1−sin²2x/2 and oscillates between 1/2 and 1.",
   "Where do sin and cos have equal squared values?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Minimum at π/4</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/4</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/4</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"79.0\" x2=\"309.0\" y2=\"79.0\" class=\"gridline\"/><text x=\"34.0\" y=\"83.0\" text-anchor=\"end\">0.5</text><line x1=\"42.0\" y1=\"34.0\" x2=\"309.0\" y2=\"34.0\" class=\"gridline\"/><text x=\"34.0\" y=\"38.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,34.0 43.1,34.0 44.2,34.1 45.3,34.3 46.5,34.5 47.6,34.8 48.7,35.1 49.8,35.5 50.9,35.9 52.0,36.5 53.1,37.0 54.2,37.6 55.4,38.3 56.5,39.0 57.6,39.8 58.7,40.6 59.8,41.4 60.9,42.3 62.0,43.3 63.1,44.2 64.2,45.2 65.4,46.3 66.5,47.3 67.6,48.4 68.7,49.5 69.8,50.7 70.9,51.8 72.0,53.0 73.2,54.1 74.3,55.3 75.4,56.5 76.5,57.7 77.6,58.9 78.7,60.0 79.8,61.2 80.9,62.3 82.0,63.5 83.2,64.6 84.3,65.7 85.4,66.7 86.5,67.8 87.6,68.8 88.7,69.7 89.8,70.7 90.9,71.6 92.1,72.4 93.2,73.2 94.3,74.0 95.4,74.7 96.5,75.4 97.6,76.0 98.7,76.5 99.9,77.1 101.0,77.5 102.1,77.9 103.2,78.2 104.3,78.5 105.4,78.7 106.5,78.9 107.6,79.0 108.7,79.0 109.9,79.0 111.0,78.9 112.1,78.7 113.2,78.5 114.3,78.2 115.4,77.9 116.5,77.5 117.6,77.1 118.8,76.5 119.9,76.0 121.0,75.4 122.1,74.7 123.2,74.0 124.3,73.2 125.4,72.4 126.5,71.6 127.7,70.7 128.8,69.7 129.9,68.8 131.0,67.8 132.1,66.7 133.2,65.7 134.3,64.6 135.4,63.5 136.6,62.3 137.7,61.2 138.8,60.0 139.9,58.9 141.0,57.7 142.1,56.5 143.2,55.3 144.3,54.1 145.5,53.0 146.6,51.8 147.7,50.7 148.8,49.5 149.9,48.4 151.0,47.3 152.1,46.3 153.2,45.2 154.4,44.2 155.5,43.3 156.6,42.3 157.7,41.4 158.8,40.6 159.9,39.8 161.0,39.0 162.2,38.3 163.3,37.6 164.4,37.0 165.5,36.5 166.6,35.9 167.7,35.5 168.8,35.1 169.9,34.8 171.1,34.5 172.2,34.3 173.3,34.1 174.4,34.0 175.5,34.0 176.6,34.0 177.7,34.1 178.8,34.3 179.9,34.5 181.1,34.8 182.2,35.1 183.3,35.5 184.4,35.9 185.5,36.5 186.6,37.0 187.7,37.6 188.9,38.3 190.0,39.0 191.1,39.8 192.2,40.6 193.3,41.4 194.4,42.3 195.5,43.3 196.6,44.2 197.7,45.2 198.9,46.3 200.0,47.3 201.1,48.4 202.2,49.5 203.3,50.7 204.4,51.8 205.5,53.0 206.7,54.1 207.8,55.3 208.9,56.5 210.0,57.7 211.1,58.9 212.2,60.0 213.3,61.2 214.4,62.3 215.6,63.5 216.7,64.6 217.8,65.7 218.9,66.7 220.0,67.8 221.1,68.8 222.2,69.7 223.3,70.7 224.4,71.6 225.6,72.4 226.7,73.2 227.8,74.0 228.9,74.7 230.0,75.4 231.1,76.0 232.2,76.5 233.3,77.1 234.5,77.5 235.6,77.9 236.7,78.2 237.8,78.5 238.9,78.7 240.0,78.9 241.1,79.0 242.2,79.0 243.4,79.0 244.5,78.9 245.6,78.7 246.7,78.5 247.8,78.2 248.9,77.9 250.0,77.5 251.2,77.1 252.3,76.5 253.4,76.0 254.5,75.4 255.6,74.7 256.7,74.0 257.8,73.2 258.9,72.4 260.0,71.6 261.2,70.7 262.3,69.7 263.4,68.8 264.5,67.8 265.6,66.7 266.7,65.7 267.8,64.6 268.9,63.5 270.1,62.3 271.2,61.2 272.3,60.0 273.4,58.9 274.5,57.7 275.6,56.5 276.7,55.3 277.9,54.1 279.0,53.0 280.1,51.8 281.2,50.7 282.3,49.5 283.4,48.4 284.5,47.3 285.6,46.3 286.8,45.2 287.9,44.2 289.0,43.3 290.1,42.3 291.2,41.4 292.3,40.6 293.4,39.8 294.5,39.0 295.6,38.3 296.8,37.6 297.9,37.0 299.0,36.5 300.1,35.9 301.2,35.5 302.3,35.1 303.4,34.8 304.6,34.5 305.7,34.3 306.8,34.1 307.9,34.0 309.0,34.0\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin⁴x+cos⁴x</text><circle cx=\"108.8\" cy=\"79.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"242.2\" cy=\"79.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Secant–tangent reciprocal identity",
   "Two factors are reciprocals",
   "math_mc-054",
   "On −π/2<x<π/2, sec x+tan x increases and sec x−tan x decreases. Their product stays 1.",
   "If one factor is 3, what is the other?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Meet at (0,1)</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"80.1\" y1=\"25.0\" x2=\"80.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"80.1\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"270.9\" y1=\"25.0\" x2=\"270.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"270.9\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"105.0\" x2=\"309.0\" y2=\"105.0\" class=\"gridline\"/><text x=\"34.0\" y=\"109.0\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"85.9\" x2=\"309.0\" y2=\"85.9\" class=\"gridline\"/><text x=\"34.0\" y=\"89.9\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"66.9\" x2=\"309.0\" y2=\"66.9\" class=\"gridline\"/><text x=\"34.0\" y=\"70.9\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"47.8\" x2=\"309.0\" y2=\"47.8\" class=\"gridline\"/><text x=\"34.0\" y=\"51.8\" text-anchor=\"end\">4</text><line x1=\"42.0\" y1=\"28.8\" x2=\"309.0\" y2=\"28.8\" class=\"gridline\"/><text x=\"34.0\" y=\"32.8\" text-anchor=\"end\">5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,122.4 43.1,122.3 44.2,122.1 45.3,122.0 46.4,121.9 47.6,121.8 48.7,121.7 49.8,121.6 50.9,121.5 52.0,121.4 53.1,121.2 54.2,121.1 55.3,121.0 56.5,120.9 57.6,120.8 58.7,120.7 59.8,120.6 60.9,120.4 62.0,120.3 63.1,120.2 64.2,120.1 65.4,120.0 66.5,119.9 67.6,119.8 68.7,119.6 69.8,119.5 70.9,119.4 72.0,119.3 73.2,119.2 74.3,119.0 75.4,118.9 76.5,118.8 77.6,118.7 78.7,118.6 79.8,118.4 80.9,118.3 82.0,118.2 83.2,118.1 84.3,118.0 85.4,117.8 86.5,117.7 87.6,117.6 88.7,117.5 89.8,117.3 91.0,117.2 92.1,117.1 93.2,117.0 94.3,116.8 95.4,116.7 96.5,116.6 97.6,116.5 98.7,116.3 99.8,116.2 101.0,116.1 102.1,115.9 103.2,115.8 104.3,115.7 105.4,115.5 106.5,115.4 107.6,115.3 108.8,115.1 109.9,115.0 111.0,114.9 112.1,114.7 113.2,114.6 114.3,114.5 115.4,114.3 116.5,114.2 117.6,114.0 118.8,113.9 119.9,113.8 121.0,113.6 122.1,113.5 123.2,113.3 124.3,113.2 125.4,113.0 126.5,112.9 127.7,112.7 128.8,112.6 129.9,112.4 131.0,112.3 132.1,112.1 133.2,112.0 134.3,111.8 135.4,111.7 136.6,111.5 137.7,111.3 138.8,111.2 139.9,111.0 141.0,110.8 142.1,110.7 143.2,110.5 144.3,110.3 145.5,110.2 146.6,110.0 147.7,109.8 148.8,109.7 149.9,109.5 151.0,109.3 152.1,109.1 153.2,109.0 154.4,108.8 155.5,108.6 156.6,108.4 157.7,108.2 158.8,108.0 159.9,107.8 161.0,107.7 162.2,107.5 163.3,107.3 164.4,107.1 165.5,106.9 166.6,106.7 167.7,106.5 168.8,106.2 169.9,106.0 171.0,105.8 172.2,105.6 173.3,105.4 174.4,105.2 175.5,105.0 176.6,104.7 177.7,104.5 178.8,104.3 179.9,104.1 181.1,103.8 182.2,103.6 183.3,103.3 184.4,103.1 185.5,102.8 186.6,102.6 187.7,102.3 188.8,102.1 190.0,101.8 191.1,101.6 192.2,101.3 193.3,101.0 194.4,100.8 195.5,100.5 196.6,100.2 197.8,99.9 198.9,99.6 200.0,99.3 201.1,99.0 202.2,98.7 203.3,98.4 204.4,98.1 205.5,97.8 206.7,97.4 207.8,97.1 208.9,96.8 210.0,96.4 211.1,96.1 212.2,95.7 213.3,95.4 214.4,95.0 215.6,94.6 216.7,94.3 217.8,93.9 218.9,93.5 220.0,93.1 221.1,92.7 222.2,92.3 223.3,91.8 224.5,91.4 225.6,91.0 226.7,90.5 227.8,90.1 228.9,89.6 230.0,89.1 231.1,88.6 232.2,88.1 233.3,87.6 234.5,87.1 235.6,86.6 236.7,86.0 237.8,85.5 238.9,84.9 240.0,84.3 241.1,83.7 242.2,83.1 243.4,82.4 244.5,81.8 245.6,81.1 246.7,80.4 247.8,79.7 248.9,79.0 250.0,78.3 251.2,77.5 252.3,76.7 253.4,75.9 254.5,75.1 255.6,74.2 256.7,73.4 257.8,72.4 258.9,71.5 260.0,70.5 261.2,69.5 262.3,68.5 263.4,67.4 264.5,66.3 265.6,65.2 266.7,64.0 267.8,62.7 268.9,61.4 270.1,60.1 271.2,58.7 272.3,57.3 273.4,55.8 274.5,54.2 275.6,52.5 276.7,50.8 277.9,49.0 279.0,47.2 280.1,45.2 281.2,43.1 282.3,41.0 283.4,38.7 284.5,36.3 285.6,33.7 286.8,31.1 287.9,28.2 289.0,25.2\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sec x+tan x</text><polyline points=\"62.0,25.2 63.1,28.2 64.2,31.1 65.4,33.7 66.5,36.3 67.6,38.7 68.7,41.0 69.8,43.1 70.9,45.2 72.0,47.2 73.2,49.0 74.3,50.8 75.4,52.5 76.5,54.2 77.6,55.8 78.7,57.3 79.8,58.7 80.9,60.1 82.0,61.4 83.2,62.7 84.3,64.0 85.4,65.2 86.5,66.3 87.6,67.4 88.7,68.5 89.8,69.5 91.0,70.5 92.1,71.5 93.2,72.4 94.3,73.4 95.4,74.2 96.5,75.1 97.6,75.9 98.7,76.7 99.8,77.5 101.0,78.3 102.1,79.0 103.2,79.7 104.3,80.4 105.4,81.1 106.5,81.8 107.6,82.4 108.8,83.1 109.9,83.7 111.0,84.3 112.1,84.9 113.2,85.5 114.3,86.0 115.4,86.6 116.5,87.1 117.6,87.6 118.8,88.1 119.9,88.6 121.0,89.1 122.1,89.6 123.2,90.1 124.3,90.5 125.4,91.0 126.5,91.4 127.7,91.8 128.8,92.3 129.9,92.7 131.0,93.1 132.1,93.5 133.2,93.9 134.3,94.3 135.4,94.6 136.6,95.0 137.7,95.4 138.8,95.7 139.9,96.1 141.0,96.4 142.1,96.8 143.2,97.1 144.3,97.4 145.5,97.8 146.6,98.1 147.7,98.4 148.8,98.7 149.9,99.0 151.0,99.3 152.1,99.6 153.2,99.9 154.4,100.2 155.5,100.5 156.6,100.8 157.7,101.0 158.8,101.3 159.9,101.6 161.0,101.8 162.2,102.1 163.3,102.3 164.4,102.6 165.5,102.8 166.6,103.1 167.7,103.3 168.8,103.6 169.9,103.8 171.0,104.1 172.2,104.3 173.3,104.5 174.4,104.7 175.5,105.0 176.6,105.2 177.7,105.4 178.8,105.6 179.9,105.8 181.1,106.0 182.2,106.2 183.3,106.5 184.4,106.7 185.5,106.9 186.6,107.1 187.7,107.3 188.8,107.5 190.0,107.7 191.1,107.8 192.2,108.0 193.3,108.2 194.4,108.4 195.5,108.6 196.6,108.8 197.8,109.0 198.9,109.1 200.0,109.3 201.1,109.5 202.2,109.7 203.3,109.8 204.4,110.0 205.5,110.2 206.7,110.3 207.8,110.5 208.9,110.7 210.0,110.8 211.1,111.0 212.2,111.2 213.3,111.3 214.4,111.5 215.6,111.7 216.7,111.8 217.8,112.0 218.9,112.1 220.0,112.3 221.1,112.4 222.2,112.6 223.3,112.7 224.5,112.9 225.6,113.0 226.7,113.2 227.8,113.3 228.9,113.5 230.0,113.6 231.1,113.8 232.2,113.9 233.3,114.0 234.5,114.2 235.6,114.3 236.7,114.5 237.8,114.6 238.9,114.7 240.0,114.9 241.1,115.0 242.2,115.1 243.4,115.3 244.5,115.4 245.6,115.5 246.7,115.7 247.8,115.8 248.9,115.9 250.0,116.1 251.2,116.2 252.3,116.3 253.4,116.5 254.5,116.6 255.6,116.7 256.7,116.8 257.8,117.0 258.9,117.1 260.0,117.2 261.2,117.3 262.3,117.5 263.4,117.6 264.5,117.7 265.6,117.8 266.7,118.0 267.8,118.1 268.9,118.2 270.1,118.3 271.2,118.4 272.3,118.6 273.4,118.7 274.5,118.8 275.6,118.9 276.7,119.0 277.9,119.2 279.0,119.3 280.1,119.4 281.2,119.5 282.3,119.6 283.4,119.8 284.5,119.9 285.6,120.0 286.8,120.1 287.9,120.2 289.0,120.3 290.1,120.4 291.2,120.6 292.3,120.7 293.4,120.8 294.5,120.9 295.6,121.0 296.8,121.1 297.9,121.2 299.0,121.4 300.1,121.5 301.2,121.6 302.3,121.7 303.4,121.8 304.6,121.9 305.7,122.0 306.8,122.1 307.9,122.3 309.0,122.4\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">sec x−tan x</text><circle cx=\"175.5\" cy=\"105.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Trig solution counting in a half-open period",
   "A horizontal line meets sine twice",
   "math_mc-055",
   "For sin x=1/2 on [0,2π), intersections are π/6 and 5π/6. At height 1 only one intersection remains.",
   "How many solutions remain when target rises to 1?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Two roots for |c|&lt;1</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"117.5\" x2=\"309.0\" y2=\"117.5\" class=\"gridline\"/><text x=\"34.0\" y=\"121.5\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"53.0\" x2=\"309.0\" y2=\"53.0\" class=\"gridline\"/><text x=\"34.0\" y=\"57.0\" text-anchor=\"end\">0.5</text><line x1=\"42.0\" y1=\"31.5\" x2=\"309.0\" y2=\"31.5\" class=\"gridline\"/><text x=\"34.0\" y=\"35.5\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,74.5 43.1,73.4 44.2,72.2 45.3,71.1 46.5,70.0 47.6,68.9 48.7,67.8 49.8,66.7 50.9,65.6 52.0,64.5 53.1,63.4 54.2,62.3 55.4,61.2 56.5,60.1 57.6,59.1 58.7,58.0 59.8,57.0 60.9,56.0 62.0,55.0 63.1,54.0 64.2,53.0 65.4,52.0 66.5,51.1 67.6,50.1 68.7,49.2 69.8,48.3 70.9,47.4 72.0,46.5 73.2,45.7 74.3,44.9 75.4,44.1 76.5,43.3 77.6,42.5 78.7,41.8 79.8,41.0 80.9,40.4 82.0,39.7 83.2,39.0 84.3,38.4 85.4,37.8 86.5,37.2 87.6,36.7 88.7,36.1 89.8,35.6 90.9,35.2 92.1,34.7 93.2,34.3 94.3,33.9 95.4,33.6 96.5,33.2 97.6,32.9 98.7,32.6 99.9,32.4 101.0,32.2 102.1,32.0 103.2,31.8 104.3,31.7 105.4,31.6 106.5,31.5 107.6,31.5 108.7,31.5 109.9,31.5 111.0,31.5 112.1,31.6 113.2,31.7 114.3,31.8 115.4,32.0 116.5,32.2 117.6,32.4 118.8,32.6 119.9,32.9 121.0,33.2 122.1,33.6 123.2,33.9 124.3,34.3 125.4,34.7 126.5,35.2 127.7,35.6 128.8,36.1 129.9,36.7 131.0,37.2 132.1,37.8 133.2,38.4 134.3,39.0 135.4,39.7 136.6,40.4 137.7,41.0 138.8,41.8 139.9,42.5 141.0,43.3 142.1,44.1 143.2,44.9 144.3,45.7 145.5,46.5 146.6,47.4 147.7,48.3 148.8,49.2 149.9,50.1 151.0,51.1 152.1,52.0 153.2,53.0 154.4,54.0 155.5,55.0 156.6,56.0 157.7,57.0 158.8,58.0 159.9,59.1 161.0,60.1 162.2,61.2 163.3,62.3 164.4,63.4 165.5,64.5 166.6,65.6 167.7,66.7 168.8,67.8 169.9,68.9 171.1,70.0 172.2,71.1 173.3,72.2 174.4,73.4 175.5,74.5 176.6,75.6 177.7,76.8 178.8,77.9 179.9,79.0 181.1,80.1 182.2,81.2 183.3,82.3 184.4,83.4 185.5,84.5 186.6,85.6 187.7,86.7 188.9,87.8 190.0,88.9 191.1,89.9 192.2,91.0 193.3,92.0 194.4,93.0 195.5,94.0 196.6,95.0 197.7,96.0 198.9,97.0 200.0,97.9 201.1,98.9 202.2,99.8 203.3,100.7 204.4,101.6 205.5,102.5 206.7,103.3 207.8,104.1 208.9,104.9 210.0,105.7 211.1,106.5 212.2,107.2 213.3,108.0 214.4,108.6 215.6,109.3 216.7,110.0 217.8,110.6 218.9,111.2 220.0,111.8 221.1,112.3 222.2,112.9 223.3,113.4 224.4,113.8 225.6,114.3 226.7,114.7 227.8,115.1 228.9,115.4 230.0,115.8 231.1,116.1 232.2,116.4 233.3,116.6 234.5,116.8 235.6,117.0 236.7,117.2 237.8,117.3 238.9,117.4 240.0,117.5 241.1,117.5 242.2,117.5 243.4,117.5 244.5,117.5 245.6,117.4 246.7,117.3 247.8,117.2 248.9,117.0 250.0,116.8 251.2,116.6 252.3,116.4 253.4,116.1 254.5,115.8 255.6,115.4 256.7,115.1 257.8,114.7 258.9,114.3 260.0,113.8 261.2,113.4 262.3,112.9 263.4,112.3 264.5,111.8 265.6,111.2 266.7,110.6 267.8,110.0 268.9,109.3 270.1,108.6 271.2,108.0 272.3,107.2 273.4,106.5 274.5,105.7 275.6,104.9 276.7,104.1 277.9,103.3 279.0,102.5 280.1,101.6 281.2,100.7 282.3,99.8 283.4,98.9 284.5,97.9 285.6,97.0 286.8,96.0 287.9,95.0 289.0,94.0 290.1,93.0 291.2,92.0 292.3,91.0 293.4,89.9 294.5,88.9 295.6,87.8 296.8,86.7 297.9,85.6 299.0,84.5 300.1,83.4 301.2,82.3 302.3,81.2 303.4,80.1 304.6,79.0 305.7,77.9 306.8,76.8 307.9,75.6 309.0,74.5\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">sin x</text><polyline points=\"42.0,53.0 43.1,53.0 44.2,53.0 45.3,53.0 46.5,53.0 47.6,53.0 48.7,53.0 49.8,53.0 50.9,53.0 52.0,53.0 53.1,53.0 54.2,53.0 55.4,53.0 56.5,53.0 57.6,53.0 58.7,53.0 59.8,53.0 60.9,53.0 62.0,53.0 63.1,53.0 64.2,53.0 65.4,53.0 66.5,53.0 67.6,53.0 68.7,53.0 69.8,53.0 70.9,53.0 72.0,53.0 73.2,53.0 74.3,53.0 75.4,53.0 76.5,53.0 77.6,53.0 78.7,53.0 79.8,53.0 80.9,53.0 82.0,53.0 83.2,53.0 84.3,53.0 85.4,53.0 86.5,53.0 87.6,53.0 88.7,53.0 89.8,53.0 90.9,53.0 92.1,53.0 93.2,53.0 94.3,53.0 95.4,53.0 96.5,53.0 97.6,53.0 98.7,53.0 99.9,53.0 101.0,53.0 102.1,53.0 103.2,53.0 104.3,53.0 105.4,53.0 106.5,53.0 107.6,53.0 108.7,53.0 109.9,53.0 111.0,53.0 112.1,53.0 113.2,53.0 114.3,53.0 115.4,53.0 116.5,53.0 117.6,53.0 118.8,53.0 119.9,53.0 121.0,53.0 122.1,53.0 123.2,53.0 124.3,53.0 125.4,53.0 126.5,53.0 127.7,53.0 128.8,53.0 129.9,53.0 131.0,53.0 132.1,53.0 133.2,53.0 134.3,53.0 135.4,53.0 136.6,53.0 137.7,53.0 138.8,53.0 139.9,53.0 141.0,53.0 142.1,53.0 143.2,53.0 144.3,53.0 145.5,53.0 146.6,53.0 147.7,53.0 148.8,53.0 149.9,53.0 151.0,53.0 152.1,53.0 153.2,53.0 154.4,53.0 155.5,53.0 156.6,53.0 157.7,53.0 158.8,53.0 159.9,53.0 161.0,53.0 162.2,53.0 163.3,53.0 164.4,53.0 165.5,53.0 166.6,53.0 167.7,53.0 168.8,53.0 169.9,53.0 171.1,53.0 172.2,53.0 173.3,53.0 174.4,53.0 175.5,53.0 176.6,53.0 177.7,53.0 178.8,53.0 179.9,53.0 181.1,53.0 182.2,53.0 183.3,53.0 184.4,53.0 185.5,53.0 186.6,53.0 187.7,53.0 188.9,53.0 190.0,53.0 191.1,53.0 192.2,53.0 193.3,53.0 194.4,53.0 195.5,53.0 196.6,53.0 197.7,53.0 198.9,53.0 200.0,53.0 201.1,53.0 202.2,53.0 203.3,53.0 204.4,53.0 205.5,53.0 206.7,53.0 207.8,53.0 208.9,53.0 210.0,53.0 211.1,53.0 212.2,53.0 213.3,53.0 214.4,53.0 215.6,53.0 216.7,53.0 217.8,53.0 218.9,53.0 220.0,53.0 221.1,53.0 222.2,53.0 223.3,53.0 224.4,53.0 225.6,53.0 226.7,53.0 227.8,53.0 228.9,53.0 230.0,53.0 231.1,53.0 232.2,53.0 233.3,53.0 234.5,53.0 235.6,53.0 236.7,53.0 237.8,53.0 238.9,53.0 240.0,53.0 241.1,53.0 242.2,53.0 243.4,53.0 244.5,53.0 245.6,53.0 246.7,53.0 247.8,53.0 248.9,53.0 250.0,53.0 251.2,53.0 252.3,53.0 253.4,53.0 254.5,53.0 255.6,53.0 256.7,53.0 257.8,53.0 258.9,53.0 260.0,53.0 261.2,53.0 262.3,53.0 263.4,53.0 264.5,53.0 265.6,53.0 266.7,53.0 267.8,53.0 268.9,53.0 270.1,53.0 271.2,53.0 272.3,53.0 273.4,53.0 274.5,53.0 275.6,53.0 276.7,53.0 277.9,53.0 279.0,53.0 280.1,53.0 281.2,53.0 282.3,53.0 283.4,53.0 284.5,53.0 285.6,53.0 286.8,53.0 287.9,53.0 289.0,53.0 290.1,53.0 291.2,53.0 292.3,53.0 293.4,53.0 294.5,53.0 295.6,53.0 296.8,53.0 297.9,53.0 299.0,53.0 300.1,53.0 301.2,53.0 302.3,53.0 303.4,53.0 304.6,53.0 305.7,53.0 306.8,53.0 307.9,53.0 309.0,53.0\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">y=1/2</text><circle cx=\"64.2\" cy=\"53.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"153.2\" cy=\"53.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Combined sinusoid range for fixed coefficients",
   "Amplitude plus vertical offset",
   "math_mc-056",
   "3sin x+4cos x−2 has envelope [−7,3], regardless of phase.",
   "What are the maximum and minimum on all real x?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Range −7 to 3</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">π/2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">3π/2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"gridline\"/><text x=\"34.0\" y=\"123.5\" text-anchor=\"end\">−7</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"56.5\" x2=\"309.0\" y2=\"56.5\" class=\"gridline\"/><text x=\"34.0\" y=\"60.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">3</text><line x1=\"42.0\" y1=\"119.5\" x2=\"309.0\" y2=\"119.5\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"56.5\" x2=\"309.0\" y2=\"56.5\"/><polyline points=\"42.0,38.5 43.1,37.8 44.2,37.1 45.3,36.5 46.5,35.9 47.6,35.3 48.7,34.7 49.8,34.2 50.9,33.7 52.0,33.2 53.1,32.7 54.2,32.3 55.4,31.9 56.5,31.6 57.6,31.2 58.7,30.9 59.8,30.6 60.9,30.4 62.0,30.2 63.1,30.0 64.2,29.8 65.4,29.7 66.5,29.6 67.6,29.5 68.7,29.5 69.8,29.5 70.9,29.5 72.0,29.6 73.2,29.7 74.3,29.8 75.4,30.0 76.5,30.1 77.6,30.3 78.7,30.6 79.8,30.9 80.9,31.2 82.0,31.5 83.2,31.9 84.3,32.2 85.4,32.7 86.5,33.1 87.6,33.6 88.7,34.1 89.8,34.6 90.9,35.2 92.1,35.8 93.2,36.4 94.3,37.0 95.4,37.7 96.5,38.4 97.6,39.1 98.7,39.8 99.9,40.6 101.0,41.4 102.1,42.2 103.2,43.0 104.3,43.9 105.4,44.8 106.5,45.7 107.6,46.6 108.7,47.5 109.9,48.5 111.0,49.4 112.1,50.4 113.2,51.4 114.3,52.4 115.4,53.5 116.5,54.5 117.6,55.6 118.8,56.7 119.9,57.7 121.0,58.8 122.1,59.9 123.2,61.1 124.3,62.2 125.4,63.3 126.5,64.5 127.7,65.6 128.8,66.8 129.9,67.9 131.0,69.1 132.1,70.3 133.2,71.5 134.3,72.6 135.4,73.8 136.6,75.0 137.7,76.2 138.8,77.3 139.9,78.5 141.0,79.7 142.1,80.9 143.2,82.0 144.3,83.2 145.5,84.3 146.6,85.5 147.7,86.6 148.8,87.8 149.9,88.9 151.0,90.0 152.1,91.1 153.2,92.2 154.4,93.3 155.5,94.3 156.6,95.4 157.7,96.4 158.8,97.4 159.9,98.4 161.0,99.4 162.2,100.4 163.3,101.3 164.4,102.3 165.5,103.2 166.6,104.1 167.7,105.0 168.8,105.8 169.9,106.7 171.1,107.5 172.2,108.3 173.3,109.0 174.4,109.8 175.5,110.5 176.6,111.2 177.7,111.9 178.8,112.5 179.9,113.1 181.1,113.7 182.2,114.3 183.3,114.8 184.4,115.3 185.5,115.8 186.6,116.3 187.7,116.7 188.9,117.1 190.0,117.4 191.1,117.8 192.2,118.1 193.3,118.4 194.4,118.6 195.5,118.8 196.6,119.0 197.7,119.2 198.9,119.3 200.0,119.4 201.1,119.5 202.2,119.5 203.3,119.5 204.4,119.5 205.5,119.4 206.7,119.3 207.8,119.2 208.9,119.0 210.0,118.9 211.1,118.7 212.2,118.4 213.3,118.1 214.4,117.8 215.6,117.5 216.7,117.1 217.8,116.8 218.9,116.3 220.0,115.9 221.1,115.4 222.2,114.9 223.3,114.4 224.4,113.8 225.6,113.2 226.7,112.6 227.8,112.0 228.9,111.3 230.0,110.6 231.1,109.9 232.2,109.2 233.3,108.4 234.5,107.6 235.6,106.8 236.7,106.0 237.8,105.1 238.9,104.2 240.0,103.3 241.1,102.4 242.2,101.5 243.4,100.5 244.5,99.6 245.6,98.6 246.7,97.6 247.8,96.6 248.9,95.5 250.0,94.5 251.2,93.4 252.3,92.3 253.4,91.3 254.5,90.2 255.6,89.1 256.7,87.9 257.8,86.8 258.9,85.7 260.0,84.5 261.2,83.4 262.3,82.2 263.4,81.1 264.5,79.9 265.6,78.7 266.7,77.5 267.8,76.4 268.9,75.2 270.1,74.0 271.2,72.8 272.3,71.7 273.4,70.5 274.5,69.3 275.6,68.1 276.7,67.0 277.9,65.8 279.0,64.7 280.1,63.5 281.2,62.4 282.3,61.2 283.4,60.1 284.5,59.0 285.6,57.9 286.8,56.8 287.9,55.7 289.0,54.7 290.1,53.6 291.2,52.6 292.3,51.6 293.4,50.6 294.5,49.6 295.6,48.6 296.8,47.7 297.9,46.7 299.0,45.8 300.1,44.9 301.2,44.0 302.3,43.2 303.4,42.3 304.6,41.5 305.7,40.7 306.8,40.0 307.9,39.2 309.0,38.5\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">3sin+4cos−2</text>"
  ]
 ],
 "Inverse trigonometric functions": [
  [
   "Domain constraint of a composite inverse",
   "Argument must stay between −1 and 1",
   "math_mc-057",
   "For arcsin(2x), the allowed interval is −1/2≤x≤1/2. The argument line fits the horizontal strip only there.",
   "What is the real domain of arcsin(2x)?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Intersect the strip</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−0.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">−2</text><line x1=\"42.0\" y1=\"99.2\" x2=\"309.0\" y2=\"99.2\" class=\"gridline\"/><text x=\"34.0\" y=\"103.2\" text-anchor=\"end\">−1</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"49.8\" x2=\"309.0\" y2=\"49.8\" class=\"gridline\"/><text x=\"34.0\" y=\"53.8\" text-anchor=\"end\">1</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">2</text><line x1=\"42.0\" y1=\"99.2\" x2=\"309.0\" y2=\"99.2\" class=\"accent-dash\"/><line x1=\"42.0\" y1=\"49.8\" x2=\"309.0\" y2=\"49.8\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,124.0 43.1,123.6 44.2,123.2 45.3,122.8 46.5,122.3 47.6,121.9 48.7,121.5 49.8,121.1 50.9,120.7 52.0,120.3 53.1,119.9 54.2,119.5 55.3,119.0 56.5,118.6 57.6,118.2 58.7,117.8 59.8,117.4 60.9,117.0 62.0,116.6 63.1,116.2 64.2,115.8 65.4,115.3 66.5,114.9 67.6,114.5 68.7,114.1 69.8,113.7 70.9,113.3 72.0,112.9 73.2,112.5 74.3,112.0 75.4,111.6 76.5,111.2 77.6,110.8 78.7,110.4 79.8,110.0 80.9,109.6 82.1,109.2 83.2,108.7 84.3,108.3 85.4,107.9 86.5,107.5 87.6,107.1 88.7,106.7 89.8,106.3 91.0,105.8 92.1,105.4 93.2,105.0 94.3,104.6 95.4,104.2 96.5,103.8 97.6,103.4 98.7,103.0 99.8,102.5 101.0,102.1 102.1,101.7 103.2,101.3 104.3,100.9 105.4,100.5 106.5,100.1 107.6,99.7 108.8,99.2 109.9,98.8 111.0,98.4 112.1,98.0 113.2,97.6 114.3,97.2 115.4,96.8 116.5,96.4 117.6,96.0 118.8,95.5 119.9,95.1 121.0,94.7 122.1,94.3 123.2,93.9 124.3,93.5 125.4,93.1 126.5,92.7 127.7,92.2 128.8,91.8 129.9,91.4 131.0,91.0 132.1,90.6 133.2,90.2 134.3,89.8 135.4,89.3 136.6,88.9 137.7,88.5 138.8,88.1 139.9,87.7 141.0,87.3 142.1,86.9 143.2,86.5 144.4,86.0 145.5,85.6 146.6,85.2 147.7,84.8 148.8,84.4 149.9,84.0 151.0,83.6 152.1,83.2 153.2,82.8 154.4,82.3 155.5,81.9 156.6,81.5 157.7,81.1 158.8,80.7 159.9,80.3 161.0,79.9 162.2,79.4 163.3,79.0 164.4,78.6 165.5,78.2 166.6,77.8 167.7,77.4 168.8,77.0 169.9,76.6 171.1,76.2 172.2,75.7 173.3,75.3 174.4,74.9 175.5,74.5 176.6,74.1 177.7,73.7 178.8,73.3 180.0,72.8 181.1,72.4 182.2,72.0 183.3,71.6 184.4,71.2 185.5,70.8 186.6,70.4 187.7,70.0 188.9,69.5 190.0,69.1 191.1,68.7 192.2,68.3 193.3,67.9 194.4,67.5 195.5,67.1 196.6,66.7 197.8,66.2 198.9,65.8 200.0,65.4 201.1,65.0 202.2,64.6 203.3,64.2 204.4,63.8 205.5,63.4 206.7,62.9 207.8,62.5 208.9,62.1 210.0,61.7 211.1,61.3 212.2,60.9 213.3,60.5 214.4,60.1 215.6,59.6 216.7,59.2 217.8,58.8 218.9,58.4 220.0,58.0 221.1,57.6 222.2,57.2 223.3,56.8 224.5,56.3 225.6,55.9 226.7,55.5 227.8,55.1 228.9,54.7 230.0,54.3 231.1,53.9 232.2,53.5 233.3,53.0 234.5,52.6 235.6,52.2 236.7,51.8 237.8,51.4 238.9,51.0 240.0,50.6 241.1,50.2 242.2,49.8 243.4,49.3 244.5,48.9 245.6,48.5 246.7,48.1 247.8,47.7 248.9,47.3 250.0,46.9 251.2,46.5 252.3,46.0 253.4,45.6 254.5,45.2 255.6,44.8 256.7,44.4 257.8,44.0 258.9,43.6 260.0,43.2 261.2,42.7 262.3,42.3 263.4,41.9 264.5,41.5 265.6,41.1 266.7,40.7 267.8,40.3 268.9,39.9 270.1,39.4 271.2,39.0 272.3,38.6 273.4,38.2 274.5,37.8 275.6,37.4 276.7,37.0 277.9,36.5 279.0,36.1 280.1,35.7 281.2,35.3 282.3,34.9 283.4,34.5 284.5,34.1 285.6,33.7 286.8,33.2 287.9,32.8 289.0,32.4 290.1,32.0 291.2,31.6 292.3,31.2 293.4,30.8 294.5,30.4 295.6,30.0 296.8,29.5 297.9,29.1 299.0,28.7 300.1,28.3 301.2,27.9 302.3,27.5 303.4,27.1 304.6,26.7 305.7,26.2 306.8,25.8 307.9,25.4 309.0,25.0\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">argument 2x</text><polyline points=\"108.8,99.2 109.3,99.0 109.9,98.8 110.4,98.6 111.0,98.4 111.5,98.2 112.1,98.0 112.6,97.8 113.2,97.6 113.8,97.4 114.3,97.2 114.9,97.0 115.4,96.8 116.0,96.6 116.5,96.4 117.1,96.2 117.6,96.0 118.2,95.7 118.8,95.5 119.3,95.3 119.9,95.1 120.4,94.9 121.0,94.7 121.5,94.5 122.1,94.3 122.7,94.1 123.2,93.9 123.8,93.7 124.3,93.5 124.9,93.3 125.4,93.1 126.0,92.9 126.5,92.7 127.1,92.4 127.7,92.2 128.2,92.0 128.8,91.8 129.3,91.6 129.9,91.4 130.4,91.2 131.0,91.0 131.6,90.8 132.1,90.6 132.7,90.4 133.2,90.2 133.8,90.0 134.3,89.8 134.9,89.6 135.4,89.3 136.0,89.1 136.6,88.9 137.1,88.7 137.7,88.5 138.2,88.3 138.8,88.1 139.3,87.9 139.9,87.7 140.5,87.5 141.0,87.3 141.6,87.1 142.1,86.9 142.7,86.7 143.2,86.5 143.8,86.3 144.3,86.1 144.9,85.8 145.5,85.6 146.0,85.4 146.6,85.2 147.1,85.0 147.7,84.8 148.2,84.6 148.8,84.4 149.4,84.2 149.9,84.0 150.5,83.8 151.0,83.6 151.6,83.4 152.1,83.2 152.7,83.0 153.2,82.8 153.8,82.5 154.4,82.3 154.9,82.1 155.5,81.9 156.0,81.7 156.6,81.5 157.1,81.3 157.7,81.1 158.3,80.9 158.8,80.7 159.4,80.5 159.9,80.3 160.5,80.1 161.0,79.9 161.6,79.7 162.2,79.4 162.7,79.2 163.3,79.0 163.8,78.8 164.4,78.6 164.9,78.4 165.5,78.2 166.0,78.0 166.6,77.8 167.2,77.6 167.7,77.4 168.3,77.2 168.8,77.0 169.4,76.8 169.9,76.6 170.5,76.4 171.1,76.2 171.6,75.9 172.2,75.7 172.7,75.5 173.3,75.3 173.8,75.1 174.4,74.9 174.9,74.7 175.5,74.5 176.1,74.3 176.6,74.1 177.2,73.9 177.7,73.7 178.3,73.5 178.8,73.3 179.4,73.1 179.9,72.9 180.5,72.6 181.1,72.4 181.6,72.2 182.2,72.0 182.7,71.8 183.3,71.6 183.8,71.4 184.4,71.2 185.0,71.0 185.5,70.8 186.1,70.6 186.6,70.4 187.2,70.2 187.7,70.0 188.3,69.8 188.9,69.5 189.4,69.3 190.0,69.1 190.5,68.9 191.1,68.7 191.6,68.5 192.2,68.3 192.7,68.1 193.3,67.9 193.9,67.7 194.4,67.5 195.0,67.3 195.5,67.1 196.1,66.9 196.6,66.7 197.2,66.5 197.7,66.2 198.3,66.0 198.9,65.8 199.4,65.6 200.0,65.4 200.5,65.2 201.1,65.0 201.6,64.8 202.2,64.6 202.8,64.4 203.3,64.2 203.9,64.0 204.4,63.8 205.0,63.6 205.5,63.4 206.1,63.2 206.7,62.9 207.2,62.7 207.8,62.5 208.3,62.3 208.9,62.1 209.4,61.9 210.0,61.7 210.5,61.5 211.1,61.3 211.7,61.1 212.2,60.9 212.8,60.7 213.3,60.5 213.9,60.3 214.4,60.1 215.0,59.9 215.6,59.6 216.1,59.4 216.7,59.2 217.2,59.0 217.8,58.8 218.3,58.6 218.9,58.4 219.4,58.2 220.0,58.0 220.6,57.8 221.1,57.6 221.7,57.4 222.2,57.2 222.8,57.0 223.3,56.8 223.9,56.6 224.5,56.3 225.0,56.1 225.6,55.9 226.1,55.7 226.7,55.5 227.2,55.3 227.8,55.1 228.3,54.9 228.9,54.7 229.5,54.5 230.0,54.3 230.6,54.1 231.1,53.9 231.7,53.7 232.2,53.5 232.8,53.3 233.3,53.0 233.9,52.8 234.5,52.6 235.0,52.4 235.6,52.2 236.1,52.0 236.7,51.8 237.2,51.6 237.8,51.4 238.4,51.2 238.9,51.0 239.5,50.8 240.0,50.6 240.6,50.4 241.1,50.2 241.7,50.0 242.2,49.8\" class=\"accent\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">allowed part</text><circle cx=\"108.8\" cy=\"99.2\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"242.2\" cy=\"49.8\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Secant and cosecant principal ranges",
   "Arcsecant has two separate branches",
   "math_mc-058",
   "The principal arcsecant is arccos(1/x), defined for |x|≥1. Its output approaches π/2 from either side, but never equals π/2.",
   "Which x interval is excluded and which angle is omitted?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Domain outside (−1,1)</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−4</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"142.1\" y1=\"25.0\" x2=\"142.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"142.1\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"208.9\" y1=\"25.0\" x2=\"208.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"208.9\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">π/2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">π</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,66.5 42.4,66.5 42.8,66.5 43.3,66.5 43.7,66.4 44.1,66.4 44.5,66.4 44.9,66.4 45.3,66.3 45.8,66.3 46.2,66.3 46.6,66.2 47.0,66.2 47.4,66.2 47.8,66.2 48.3,66.1 48.7,66.1 49.1,66.1 49.5,66.1 49.9,66.0 50.3,66.0 50.8,66.0 51.2,65.9 51.6,65.9 52.0,65.9 52.4,65.8 52.8,65.8 53.3,65.8 53.7,65.8 54.1,65.7 54.5,65.7 54.9,65.7 55.3,65.6 55.8,65.6 56.2,65.6 56.6,65.5 57.0,65.5 57.4,65.5 57.9,65.4 58.3,65.4 58.7,65.4 59.1,65.3 59.5,65.3 59.9,65.3 60.4,65.2 60.8,65.2 61.2,65.2 61.6,65.1 62.0,65.1 62.4,65.1 62.9,65.0 63.3,65.0 63.7,64.9 64.1,64.9 64.5,64.9 64.9,64.8 65.4,64.8 65.8,64.8 66.2,64.7 66.6,64.7 67.0,64.6 67.4,64.6 67.9,64.6 68.3,64.5 68.7,64.5 69.1,64.4 69.5,64.4 70.0,64.4 70.4,64.3 70.8,64.3 71.2,64.2 71.6,64.2 72.0,64.1 72.5,64.1 72.9,64.1 73.3,64.0 73.7,64.0 74.1,63.9 74.5,63.9 75.0,63.8 75.4,63.8 75.8,63.7 76.2,63.7 76.6,63.6 77.0,63.6 77.5,63.6 77.9,63.5 78.3,63.5 78.7,63.4 79.1,63.4 79.5,63.3 80.0,63.3 80.4,63.2 80.8,63.2 81.2,63.1 81.6,63.0 82.1,63.0 82.5,62.9 82.9,62.9 83.3,62.8 83.7,62.8 84.1,62.7 84.6,62.7 85.0,62.6 85.4,62.5 85.8,62.5 86.2,62.4 86.6,62.4 87.1,62.3 87.5,62.2 87.9,62.2 88.3,62.1 88.7,62.1 89.1,62.0 89.6,61.9 90.0,61.9 90.4,61.8 90.8,61.7 91.2,61.7 91.6,61.6 92.1,61.5 92.5,61.5 92.9,61.4 93.3,61.3 93.7,61.3 94.1,61.2 94.6,61.1 95.0,61.0 95.4,61.0 95.8,60.9 96.2,60.8 96.7,60.7 97.1,60.6 97.5,60.6 97.9,60.5 98.3,60.4 98.7,60.3 99.2,60.2 99.6,60.2 100.0,60.1 100.4,60.0 100.8,59.9 101.2,59.8 101.7,59.7 102.1,59.6 102.5,59.5 102.9,59.4 103.3,59.4 103.7,59.3 104.2,59.2 104.6,59.1 105.0,59.0 105.4,58.9 105.8,58.8 106.2,58.7 106.7,58.5 107.1,58.4 107.5,58.3 107.9,58.2 108.3,58.1 108.8,58.0 109.2,57.9 109.6,57.8 110.0,57.7 110.4,57.5 110.8,57.4 111.3,57.3 111.7,57.2 112.1,57.0 112.5,56.9 112.9,56.8 113.3,56.6 113.8,56.5 114.2,56.4 114.6,56.2 115.0,56.1 115.4,55.9 115.8,55.8 116.3,55.6 116.7,55.5 117.1,55.3 117.5,55.2 117.9,55.0 118.3,54.8 118.8,54.7 119.2,54.5 119.6,54.3 120.0,54.2 120.4,54.0 120.8,53.8 121.3,53.6 121.7,53.4 122.1,53.2 122.5,53.0 122.9,52.8 123.4,52.6 123.8,52.4 124.2,52.2 124.6,52.0 125.0,51.7 125.4,51.5 125.9,51.3 126.3,51.0 126.7,50.8 127.1,50.5 127.5,50.3 127.9,50.0 128.4,49.7 128.8,49.4 129.2,49.1 129.6,48.8 130.0,48.5 130.4,48.2 130.9,47.9 131.3,47.5 131.7,47.2 132.1,46.8 132.5,46.5 132.9,46.1 133.4,45.7 133.8,45.3 134.2,44.9 134.6,44.4 135.0,43.9 135.4,43.5 135.9,43.0 136.3,42.4 136.7,41.9 137.1,41.3 137.5,40.7 138.0,40.0 138.4,39.3 138.8,38.5 139.2,37.7 139.6,36.8 140.0,35.9 140.5,34.8 140.9,33.5 141.3,32.0 141.7,30.0 142.1,25.0\" class=\"accent\"/><polyline points=\"208.9,124.0 209.3,119.0 209.7,117.0 210.1,115.5 210.5,114.2 211.0,113.1 211.4,112.2 211.8,111.3 212.2,110.5 212.6,109.7 213.0,109.0 213.5,108.3 213.9,107.7 214.3,107.1 214.7,106.6 215.1,106.0 215.6,105.5 216.0,105.1 216.4,104.6 216.8,104.1 217.2,103.7 217.6,103.3 218.1,102.9 218.5,102.5 218.9,102.2 219.3,101.8 219.7,101.5 220.1,101.1 220.6,100.8 221.0,100.5 221.4,100.2 221.8,99.9 222.2,99.6 222.6,99.3 223.1,99.0 223.5,98.7 223.9,98.5 224.3,98.2 224.7,98.0 225.1,97.7 225.6,97.5 226.0,97.3 226.4,97.0 226.8,96.8 227.2,96.6 227.6,96.4 228.1,96.2 228.5,96.0 228.9,95.8 229.3,95.6 229.7,95.4 230.2,95.2 230.6,95.0 231.0,94.8 231.4,94.7 231.8,94.5 232.2,94.3 232.7,94.2 233.1,94.0 233.5,93.8 233.9,93.7 234.3,93.5 234.7,93.4 235.2,93.2 235.6,93.1 236.0,92.9 236.4,92.8 236.8,92.6 237.2,92.5 237.7,92.4 238.1,92.2 238.5,92.1 238.9,92.0 239.3,91.8 239.7,91.7 240.2,91.6 240.6,91.5 241.0,91.3 241.4,91.2 241.8,91.1 242.2,91.0 242.7,90.9 243.1,90.8 243.5,90.7 243.9,90.6 244.3,90.5 244.8,90.3 245.2,90.2 245.6,90.1 246.0,90.0 246.4,89.9 246.8,89.8 247.3,89.7 247.7,89.6 248.1,89.6 248.5,89.5 248.9,89.4 249.3,89.3 249.8,89.2 250.2,89.1 250.6,89.0 251.0,88.9 251.4,88.8 251.8,88.8 252.3,88.7 252.7,88.6 253.1,88.5 253.5,88.4 253.9,88.4 254.3,88.3 254.8,88.2 255.2,88.1 255.6,88.0 256.0,88.0 256.4,87.9 256.9,87.8 257.3,87.7 257.7,87.7 258.1,87.6 258.5,87.5 258.9,87.5 259.4,87.4 259.8,87.3 260.2,87.3 260.6,87.2 261.0,87.1 261.4,87.1 261.9,87.0 262.3,86.9 262.7,86.9 263.1,86.8 263.5,86.8 263.9,86.7 264.4,86.6 264.8,86.6 265.2,86.5 265.6,86.5 266.0,86.4 266.4,86.3 266.9,86.3 267.3,86.2 267.7,86.2 268.1,86.1 268.5,86.1 268.9,86.0 269.4,86.0 269.8,85.9 270.2,85.8 270.6,85.8 271.0,85.7 271.5,85.7 271.9,85.6 272.3,85.6 272.7,85.5 273.1,85.5 273.5,85.4 274.0,85.4 274.4,85.4 274.8,85.3 275.2,85.3 275.6,85.2 276.0,85.2 276.5,85.1 276.9,85.1 277.3,85.0 277.7,85.0 278.1,84.9 278.5,84.9 279.0,84.9 279.4,84.8 279.8,84.8 280.2,84.7 280.6,84.7 281.0,84.6 281.5,84.6 281.9,84.6 282.3,84.5 282.7,84.5 283.1,84.4 283.6,84.4 284.0,84.4 284.4,84.3 284.8,84.3 285.2,84.2 285.6,84.2 286.1,84.2 286.5,84.1 286.9,84.1 287.3,84.1 287.7,84.0 288.1,84.0 288.6,83.9 289.0,83.9 289.4,83.9 289.8,83.8 290.2,83.8 290.6,83.8 291.1,83.7 291.5,83.7 291.9,83.7 292.3,83.6 292.7,83.6 293.1,83.6 293.6,83.5 294.0,83.5 294.4,83.5 294.8,83.4 295.2,83.4 295.6,83.4 296.1,83.3 296.5,83.3 296.9,83.3 297.3,83.2 297.7,83.2 298.2,83.2 298.6,83.2 299.0,83.1 299.4,83.1 299.8,83.1 300.2,83.0 300.7,83.0 301.1,83.0 301.5,82.9 301.9,82.9 302.3,82.9 302.7,82.9 303.2,82.8 303.6,82.8 304.0,82.8 304.4,82.8 304.8,82.7 305.2,82.7 305.7,82.7 306.1,82.6 306.5,82.6 306.9,82.6 307.3,82.6 307.7,82.5 308.2,82.5 308.6,82.5 309.0,82.5\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">arcsec x</text><circle cx=\"142.1\" cy=\"25.0\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"208.9\" cy=\"124.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Negative arguments of remaining inverses",
   "Arccotangent principal branch",
   "math_mc-059",
   "arccot x=π/2−arctan x decreases from near π to near 0, passing π/2 at x=0.",
   "Where must arccot of a negative argument lie?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Range (0,π)</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−4</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">π/2</text><line x1=\"42.0\" y1=\"25.0\" x2=\"309.0\" y2=\"25.0\" class=\"gridline\"/><text x=\"34.0\" y=\"29.0\" text-anchor=\"end\">π</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,32.7 43.1,32.8 44.2,32.8 45.3,32.9 46.5,33.0 47.6,33.0 48.7,33.1 49.8,33.2 50.9,33.2 52.0,33.3 53.1,33.4 54.2,33.5 55.3,33.5 56.5,33.6 57.6,33.7 58.7,33.8 59.8,33.8 60.9,33.9 62.0,34.0 63.1,34.1 64.2,34.2 65.4,34.3 66.5,34.4 67.6,34.5 68.7,34.5 69.8,34.6 70.9,34.7 72.0,34.8 73.2,34.9 74.3,35.0 75.4,35.1 76.5,35.2 77.6,35.4 78.7,35.5 79.8,35.6 80.9,35.7 82.1,35.8 83.2,35.9 84.3,36.1 85.4,36.2 86.5,36.3 87.6,36.4 88.7,36.6 89.8,36.7 91.0,36.8 92.1,37.0 93.2,37.1 94.3,37.3 95.4,37.4 96.5,37.6 97.6,37.8 98.7,37.9 99.8,38.1 101.0,38.3 102.1,38.4 103.2,38.6 104.3,38.8 105.4,39.0 106.5,39.2 107.6,39.4 108.8,39.6 109.9,39.8 111.0,40.0 112.1,40.3 113.2,40.5 114.3,40.7 115.4,41.0 116.5,41.2 117.6,41.5 118.8,41.8 119.9,42.0 121.0,42.3 122.1,42.6 123.2,42.9 124.3,43.2 125.4,43.5 126.5,43.9 127.7,44.2 128.8,44.5 129.9,44.9 131.0,45.3 132.1,45.7 133.2,46.1 134.3,46.5 135.4,46.9 136.6,47.3 137.7,47.8 138.8,48.3 139.9,48.7 141.0,49.2 142.1,49.8 143.2,50.3 144.4,50.8 145.5,51.4 146.6,52.0 147.7,52.6 148.8,53.2 149.9,53.9 151.0,54.6 152.1,55.3 153.2,56.0 154.4,56.7 155.5,57.5 156.6,58.3 157.7,59.1 158.8,59.9 159.9,60.7 161.0,61.6 162.2,62.5 163.3,63.4 164.4,64.4 165.5,65.3 166.6,66.3 167.7,67.3 168.8,68.3 169.9,69.3 171.1,70.3 172.2,71.4 173.3,72.4 174.4,73.4 175.5,74.5 176.6,75.6 177.7,76.6 178.8,77.6 180.0,78.7 181.1,79.7 182.2,80.7 183.3,81.7 184.4,82.7 185.5,83.7 186.6,84.6 187.7,85.6 188.9,86.5 190.0,87.4 191.1,88.3 192.2,89.1 193.3,89.9 194.4,90.7 195.5,91.5 196.6,92.3 197.8,93.0 198.9,93.7 200.0,94.4 201.1,95.1 202.2,95.8 203.3,96.4 204.4,97.0 205.5,97.6 206.7,98.2 207.8,98.7 208.9,99.2 210.0,99.8 211.1,100.3 212.2,100.7 213.3,101.2 214.4,101.7 215.6,102.1 216.7,102.5 217.8,102.9 218.9,103.3 220.0,103.7 221.1,104.1 222.2,104.5 223.3,104.8 224.5,105.1 225.6,105.5 226.7,105.8 227.8,106.1 228.9,106.4 230.0,106.7 231.1,107.0 232.2,107.2 233.3,107.5 234.5,107.8 235.6,108.0 236.7,108.3 237.8,108.5 238.9,108.7 240.0,109.0 241.1,109.2 242.2,109.4 243.4,109.6 244.5,109.8 245.6,110.0 246.7,110.2 247.8,110.4 248.9,110.6 250.0,110.7 251.2,110.9 252.3,111.1 253.4,111.2 254.5,111.4 255.6,111.6 256.7,111.7 257.8,111.9 258.9,112.0 260.0,112.2 261.2,112.3 262.3,112.4 263.4,112.6 264.5,112.7 265.6,112.8 266.7,112.9 267.8,113.1 268.9,113.2 270.1,113.3 271.2,113.4 272.3,113.5 273.4,113.6 274.5,113.8 275.6,113.9 276.7,114.0 277.9,114.1 279.0,114.2 280.1,114.3 281.2,114.4 282.3,114.5 283.4,114.5 284.5,114.6 285.6,114.7 286.8,114.8 287.9,114.9 289.0,115.0 290.1,115.1 291.2,115.2 292.3,115.2 293.4,115.3 294.5,115.4 295.6,115.5 296.8,115.5 297.9,115.6 299.0,115.7 300.1,115.8 301.2,115.8 302.3,115.9 303.4,116.0 304.6,116.0 305.7,116.1 306.8,116.2 307.9,116.2 309.0,116.3\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">arccot x</text><circle cx=\"175.5\" cy=\"74.5\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Arccotangent folding by periodicity",
   "Cotangent angle folds into (0,π)",
   "math_mc-060",
   "arccot(cot x)=x−nπ, an ascending sawtooth with open jumps at integer multiples of π.",
   "Which period must be subtracted for π<x<2π?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Open branch endpoints</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−π</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"131.0\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"220.0\" y1=\"25.0\" x2=\"220.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"220.0\" y=\"141.0\" text-anchor=\"middle\">π</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">2π</text><line x1=\"42.0\" y1=\"119.7\" x2=\"309.0\" y2=\"119.7\" class=\"gridline\"/><text x=\"34.0\" y=\"123.7\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">π/2</text><line x1=\"42.0\" y1=\"29.3\" x2=\"309.0\" y2=\"29.3\" class=\"gridline\"/><text x=\"34.0\" y=\"33.3\" text-anchor=\"end\">π</text><line x1=\"131.0\" y1=\"25.0\" x2=\"131.0\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"119.7\" x2=\"309.0\" y2=\"119.7\"/><polyline points=\"42.2,119.5 42.6,119.1 43.0,118.7 43.3,118.3 43.7,118.0 44.1,117.6 44.4,117.2 44.8,116.8 45.2,116.5 45.5,116.1 45.9,115.7 46.3,115.3 46.7,115.0 47.0,114.6 47.4,114.2 47.8,113.8 48.1,113.5 48.5,113.1 48.9,112.7 49.2,112.3 49.6,112.0 50.0,111.6 50.3,111.2 50.7,110.8 51.1,110.5 51.5,110.1 51.8,109.7 52.2,109.3 52.6,109.0 52.9,108.6 53.3,108.2 53.7,107.8 54.0,107.5 54.4,107.1 54.8,106.7 55.1,106.3 55.5,106.0 55.9,105.6 56.2,105.2 56.6,104.8 57.0,104.5 57.4,104.1 57.7,103.7 58.1,103.3 58.5,103.0 58.8,102.6 59.2,102.2 59.6,101.8 59.9,101.5 60.3,101.1 60.7,100.7 61.0,100.3 61.4,100.0 61.8,99.6 62.1,99.2 62.5,98.9 62.9,98.5 63.3,98.1 63.6,97.7 64.0,97.4 64.4,97.0 64.7,96.6 65.1,96.2 65.5,95.9 65.8,95.5 66.2,95.1 66.6,94.7 66.9,94.4 67.3,94.0 67.7,93.6 68.1,93.2 68.4,92.9 68.8,92.5 69.2,92.1 69.5,91.7 69.9,91.4 70.3,91.0 70.6,90.6 71.0,90.2 71.4,89.9 71.7,89.5 72.1,89.1 72.5,88.7 72.8,88.4 73.2,88.0 73.6,87.6 74.0,87.2 74.3,86.9 74.7,86.5 75.1,86.1 75.4,85.7 75.8,85.4 76.2,85.0 76.5,84.6 76.9,84.2 77.3,83.9 77.6,83.5 78.0,83.1 78.4,82.7 78.8,82.4 79.1,82.0 79.5,81.6 79.9,81.2 80.2,80.9 80.6,80.5 81.0,80.1 81.3,79.7 81.7,79.4 82.1,79.0 82.4,78.6 82.8,78.2 83.2,77.9 83.5,77.5 83.9,77.1 84.3,76.7 84.7,76.4 85.0,76.0 85.4,75.6 85.8,75.2 86.1,74.9 86.5,74.5 86.9,74.1 87.2,73.8 87.6,73.4 88.0,73.0 88.3,72.6 88.7,72.3 89.1,71.9 89.5,71.5 89.8,71.1 90.2,70.8 90.6,70.4 90.9,70.0 91.3,69.6 91.7,69.3 92.0,68.9 92.4,68.5 92.8,68.1 93.1,67.8 93.5,67.4 93.9,67.0 94.2,66.6 94.6,66.3 95.0,65.9 95.4,65.5 95.7,65.1 96.1,64.8 96.5,64.4 96.8,64.0 97.2,63.6 97.6,63.3 97.9,62.9 98.3,62.5 98.7,62.1 99.0,61.8 99.4,61.4 99.8,61.0 100.2,60.6 100.5,60.3 100.9,59.9 101.3,59.5 101.6,59.1 102.0,58.8 102.4,58.4 102.7,58.0 103.1,57.6 103.5,57.3 103.8,56.9 104.2,56.5 104.6,56.1 104.9,55.8 105.3,55.4 105.7,55.0 106.1,54.6 106.4,54.3 106.8,53.9 107.2,53.5 107.5,53.1 107.9,52.8 108.3,52.4 108.6,52.0 109.0,51.6 109.4,51.3 109.7,50.9 110.1,50.5 110.5,50.1 110.9,49.8 111.2,49.4 111.6,49.0 112.0,48.7 112.3,48.3 112.7,47.9 113.1,47.5 113.4,47.2 113.8,46.8 114.2,46.4 114.5,46.0 114.9,45.7 115.3,45.3 115.6,44.9 116.0,44.5 116.4,44.2 116.8,43.8 117.1,43.4 117.5,43.0 117.9,42.7 118.2,42.3 118.6,41.9 119.0,41.5 119.3,41.2 119.7,40.8 120.1,40.4 120.4,40.0 120.8,39.7 121.2,39.3 121.5,38.9 121.9,38.5 122.3,38.2 122.7,37.8 123.0,37.4 123.4,37.0 123.8,36.7 124.1,36.3 124.5,35.9 124.9,35.5 125.2,35.2 125.6,34.8 126.0,34.4 126.3,34.0 126.7,33.7 127.1,33.3 127.5,32.9 127.8,32.5 128.2,32.2 128.6,31.8 128.9,31.4 129.3,31.0 129.7,30.7 130.0,30.3 130.4,29.9 130.8,29.5\" class=\"accent\"/><polyline points=\"131.2,119.5 131.6,119.1 132.0,118.7 132.3,118.3 132.7,118.0 133.1,117.6 133.4,117.2 133.8,116.8 134.2,116.5 134.5,116.1 134.9,115.7 135.3,115.3 135.7,115.0 136.0,114.6 136.4,114.2 136.8,113.8 137.1,113.5 137.5,113.1 137.9,112.7 138.2,112.3 138.6,112.0 139.0,111.6 139.3,111.2 139.7,110.8 140.1,110.5 140.5,110.1 140.8,109.7 141.2,109.3 141.6,109.0 141.9,108.6 142.3,108.2 142.7,107.8 143.0,107.5 143.4,107.1 143.8,106.7 144.1,106.3 144.5,106.0 144.9,105.6 145.2,105.2 145.6,104.8 146.0,104.5 146.4,104.1 146.7,103.7 147.1,103.3 147.5,103.0 147.8,102.6 148.2,102.2 148.6,101.8 148.9,101.5 149.3,101.1 149.7,100.7 150.0,100.3 150.4,100.0 150.8,99.6 151.1,99.2 151.5,98.9 151.9,98.5 152.3,98.1 152.6,97.7 153.0,97.4 153.4,97.0 153.7,96.6 154.1,96.2 154.5,95.9 154.8,95.5 155.2,95.1 155.6,94.7 155.9,94.4 156.3,94.0 156.7,93.6 157.1,93.2 157.4,92.9 157.8,92.5 158.2,92.1 158.5,91.7 158.9,91.4 159.3,91.0 159.6,90.6 160.0,90.2 160.4,89.9 160.7,89.5 161.1,89.1 161.5,88.7 161.8,88.4 162.2,88.0 162.6,87.6 163.0,87.2 163.3,86.9 163.7,86.5 164.1,86.1 164.4,85.7 164.8,85.4 165.2,85.0 165.5,84.6 165.9,84.2 166.3,83.9 166.6,83.5 167.0,83.1 167.4,82.7 167.8,82.4 168.1,82.0 168.5,81.6 168.9,81.2 169.2,80.9 169.6,80.5 170.0,80.1 170.3,79.7 170.7,79.4 171.1,79.0 171.4,78.6 171.8,78.2 172.2,77.9 172.5,77.5 172.9,77.1 173.3,76.7 173.7,76.4 174.0,76.0 174.4,75.6 174.8,75.2 175.1,74.9 175.5,74.5 175.9,74.1 176.2,73.8 176.6,73.4 177.0,73.0 177.3,72.6 177.7,72.3 178.1,71.9 178.5,71.5 178.8,71.1 179.2,70.8 179.6,70.4 179.9,70.0 180.3,69.6 180.7,69.3 181.0,68.9 181.4,68.5 181.8,68.1 182.1,67.8 182.5,67.4 182.9,67.0 183.2,66.6 183.6,66.3 184.0,65.9 184.4,65.5 184.7,65.1 185.1,64.8 185.5,64.4 185.8,64.0 186.2,63.6 186.6,63.3 186.9,62.9 187.3,62.5 187.7,62.1 188.0,61.8 188.4,61.4 188.8,61.0 189.2,60.6 189.5,60.3 189.9,59.9 190.3,59.5 190.6,59.1 191.0,58.8 191.4,58.4 191.7,58.0 192.1,57.6 192.5,57.3 192.8,56.9 193.2,56.5 193.6,56.1 193.9,55.8 194.3,55.4 194.7,55.0 195.1,54.6 195.4,54.3 195.8,53.9 196.2,53.5 196.5,53.1 196.9,52.8 197.3,52.4 197.6,52.0 198.0,51.6 198.4,51.3 198.7,50.9 199.1,50.5 199.5,50.1 199.9,49.8 200.2,49.4 200.6,49.0 201.0,48.7 201.3,48.3 201.7,47.9 202.1,47.5 202.4,47.2 202.8,46.8 203.2,46.4 203.5,46.0 203.9,45.7 204.3,45.3 204.6,44.9 205.0,44.5 205.4,44.2 205.8,43.8 206.1,43.4 206.5,43.0 206.9,42.7 207.2,42.3 207.6,41.9 208.0,41.5 208.3,41.2 208.7,40.8 209.1,40.4 209.4,40.0 209.8,39.7 210.2,39.3 210.5,38.9 210.9,38.5 211.3,38.2 211.7,37.8 212.0,37.4 212.4,37.0 212.8,36.7 213.1,36.3 213.5,35.9 213.9,35.5 214.2,35.2 214.6,34.8 215.0,34.4 215.3,34.0 215.7,33.7 216.1,33.3 216.5,32.9 216.8,32.5 217.2,32.2 217.6,31.8 217.9,31.4 218.3,31.0 218.7,30.7 219.0,30.3 219.4,29.9 219.8,29.5\" class=\"accent\"/><polyline points=\"220.2,119.5 220.6,119.1 221.0,118.7 221.3,118.3 221.7,118.0 222.1,117.6 222.4,117.2 222.8,116.8 223.2,116.5 223.5,116.1 223.9,115.7 224.3,115.3 224.7,115.0 225.0,114.6 225.4,114.2 225.8,113.8 226.1,113.5 226.5,113.1 226.9,112.7 227.2,112.3 227.6,112.0 228.0,111.6 228.3,111.2 228.7,110.8 229.1,110.5 229.5,110.1 229.8,109.7 230.2,109.3 230.6,109.0 230.9,108.6 231.3,108.2 231.7,107.8 232.0,107.5 232.4,107.1 232.8,106.7 233.1,106.3 233.5,106.0 233.9,105.6 234.2,105.2 234.6,104.8 235.0,104.5 235.4,104.1 235.7,103.7 236.1,103.3 236.5,103.0 236.8,102.6 237.2,102.2 237.6,101.8 237.9,101.5 238.3,101.1 238.7,100.7 239.0,100.3 239.4,100.0 239.8,99.6 240.1,99.2 240.5,98.9 240.9,98.5 241.3,98.1 241.6,97.7 242.0,97.4 242.4,97.0 242.7,96.6 243.1,96.2 243.5,95.9 243.8,95.5 244.2,95.1 244.6,94.7 244.9,94.4 245.3,94.0 245.7,93.6 246.1,93.2 246.4,92.9 246.8,92.5 247.2,92.1 247.5,91.7 247.9,91.4 248.3,91.0 248.6,90.6 249.0,90.2 249.4,89.9 249.7,89.5 250.1,89.1 250.5,88.7 250.8,88.4 251.2,88.0 251.6,87.6 252.0,87.2 252.3,86.9 252.7,86.5 253.1,86.1 253.4,85.7 253.8,85.4 254.2,85.0 254.5,84.6 254.9,84.2 255.3,83.9 255.6,83.5 256.0,83.1 256.4,82.7 256.8,82.4 257.1,82.0 257.5,81.6 257.9,81.2 258.2,80.9 258.6,80.5 259.0,80.1 259.3,79.7 259.7,79.4 260.1,79.0 260.4,78.6 260.8,78.2 261.2,77.9 261.5,77.5 261.9,77.1 262.3,76.7 262.7,76.4 263.0,76.0 263.4,75.6 263.8,75.2 264.1,74.9 264.5,74.5 264.9,74.1 265.2,73.8 265.6,73.4 266.0,73.0 266.3,72.6 266.7,72.3 267.1,71.9 267.5,71.5 267.8,71.1 268.2,70.8 268.6,70.4 268.9,70.0 269.3,69.6 269.7,69.3 270.0,68.9 270.4,68.5 270.8,68.1 271.1,67.8 271.5,67.4 271.9,67.0 272.2,66.6 272.6,66.3 273.0,65.9 273.4,65.5 273.7,65.1 274.1,64.8 274.5,64.4 274.8,64.0 275.2,63.6 275.6,63.3 275.9,62.9 276.3,62.5 276.7,62.1 277.0,61.8 277.4,61.4 277.8,61.0 278.2,60.6 278.5,60.3 278.9,59.9 279.3,59.5 279.6,59.1 280.0,58.8 280.4,58.4 280.7,58.0 281.1,57.6 281.5,57.3 281.8,56.9 282.2,56.5 282.6,56.1 282.9,55.8 283.3,55.4 283.7,55.0 284.1,54.6 284.4,54.3 284.8,53.9 285.2,53.5 285.5,53.1 285.9,52.8 286.3,52.4 286.6,52.0 287.0,51.6 287.4,51.3 287.7,50.9 288.1,50.5 288.5,50.1 288.9,49.8 289.2,49.4 289.6,49.0 290.0,48.7 290.3,48.3 290.7,47.9 291.1,47.5 291.4,47.2 291.8,46.8 292.2,46.4 292.5,46.0 292.9,45.7 293.3,45.3 293.6,44.9 294.0,44.5 294.4,44.2 294.8,43.8 295.1,43.4 295.5,43.0 295.9,42.7 296.2,42.3 296.6,41.9 297.0,41.5 297.3,41.2 297.7,40.8 298.1,40.4 298.4,40.0 298.8,39.7 299.2,39.3 299.5,38.9 299.9,38.5 300.3,38.2 300.7,37.8 301.0,37.4 301.4,37.0 301.8,36.7 302.1,36.3 302.5,35.9 302.9,35.5 303.2,35.2 303.6,34.8 304.0,34.4 304.3,34.0 304.7,33.7 305.1,33.3 305.5,32.9 305.8,32.5 306.2,32.2 306.6,31.8 306.9,31.4 307.3,31.0 307.7,30.7 308.0,30.3 308.4,29.9 308.8,29.5\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">folded angle</text><circle cx=\"42.0\" cy=\"119.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"131.0\" cy=\"119.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"220.0\" cy=\"119.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"309.0\" cy=\"119.7\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"42.0\" cy=\"29.3\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"131.0\" cy=\"29.3\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"220.0\" cy=\"29.3\" r=\"3.6\" fill=\"var(--study-bg)\"/><circle cx=\"309.0\" cy=\"29.3\" r=\"3.6\" fill=\"var(--study-bg)\"/>"
  ],
  [
   "Arcsine of rational unit-circle expression",
   "Fold when |x| exceeds 1",
   "math_mc-061",
   "arcsin(2x/(1+x²)) equals 2arctan x only between −1 and 1, then folds back toward zero.",
   "At which x values does the branch formula change?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Principal range</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−4</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"142.1\" y1=\"25.0\" x2=\"142.1\" y2=\"124.0\" class=\"gridline\"/><text x=\"142.1\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"208.9\" y1=\"25.0\" x2=\"208.9\" y2=\"124.0\" class=\"gridline\"/><text x=\"208.9\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"118.4\" x2=\"309.0\" y2=\"118.4\" class=\"gridline\"/><text x=\"34.0\" y=\"122.4\" text-anchor=\"end\">−π/2</text><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\" class=\"gridline\"/><text x=\"34.0\" y=\"78.5\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"30.6\" x2=\"309.0\" y2=\"30.6\" class=\"gridline\"/><text x=\"34.0\" y=\"34.6\" text-anchor=\"end\">π/2</text><line x1=\"142.1\" y1=\"25.0\" x2=\"142.1\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"208.9\" y1=\"25.0\" x2=\"208.9\" y2=\"124.0\" class=\"accent-dash\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"74.5\" x2=\"309.0\" y2=\"74.5\"/><polyline points=\"42.0,88.2 43.1,88.3 44.2,88.4 45.3,88.5 46.5,88.6 47.6,88.8 48.7,88.9 49.8,89.0 50.9,89.1 52.0,89.3 53.1,89.4 54.2,89.5 55.3,89.6 56.5,89.8 57.6,89.9 58.7,90.1 59.8,90.2 60.9,90.3 62.0,90.5 63.1,90.6 64.2,90.8 65.4,90.9 66.5,91.1 67.6,91.3 68.7,91.4 69.8,91.6 70.9,91.8 72.0,91.9 73.2,92.1 74.3,92.3 75.4,92.5 76.5,92.7 77.6,92.9 78.7,93.1 79.8,93.3 80.9,93.5 82.1,93.7 83.2,93.9 84.3,94.1 85.4,94.3 86.5,94.6 87.6,94.8 88.7,95.0 89.8,95.3 91.0,95.5 92.1,95.8 93.2,96.0 94.3,96.3 95.4,96.6 96.5,96.9 97.6,97.1 98.7,97.4 99.8,97.7 101.0,98.0 102.1,98.4 103.2,98.7 104.3,99.0 105.4,99.3 106.5,99.7 107.6,100.1 108.8,100.4 109.9,100.8 111.0,101.2 112.1,101.6 113.2,102.0 114.3,102.4 115.4,102.9 116.5,103.3 117.6,103.8 118.8,104.2 119.9,104.7 121.0,105.2 122.1,105.7 123.2,106.3 124.3,106.8 125.4,107.4 126.5,108.0 127.7,108.6 128.8,109.2 129.9,109.8 131.0,110.5 132.1,111.2 133.2,111.9 134.3,112.6 135.4,113.3 136.6,114.1 137.7,114.9 138.8,115.7 139.9,116.6 141.0,117.5 142.1,118.4 143.2,117.5 144.4,116.5 145.5,115.5 146.6,114.4 147.7,113.3 148.8,112.2 149.9,111.1 151.0,109.9 152.1,108.6 153.2,107.4 154.4,106.1 155.5,104.7 156.6,103.3 157.7,101.9 158.8,100.4 159.9,98.9 161.0,97.4 162.2,95.8 163.3,94.1 164.4,92.5 165.5,90.8 166.6,89.1 167.7,87.3 168.8,85.5 169.9,83.7 171.1,81.9 172.2,80.1 173.3,78.2 174.4,76.4 175.5,74.5 176.6,72.6 177.7,70.8 178.8,68.9 180.0,67.1 181.1,65.3 182.2,63.5 183.3,61.7 184.4,59.9 185.5,58.2 186.6,56.5 187.7,54.9 188.9,53.2 190.0,51.6 191.1,50.1 192.2,48.6 193.3,47.1 194.4,45.7 195.5,44.3 196.6,42.9 197.8,41.6 198.9,40.4 200.0,39.1 201.1,37.9 202.2,36.8 203.3,35.7 204.4,34.6 205.5,33.5 206.7,32.5 207.8,31.5 208.9,30.6 210.0,31.5 211.1,32.4 212.2,33.3 213.3,34.1 214.4,34.9 215.6,35.7 216.7,36.4 217.8,37.1 218.9,37.8 220.0,38.5 221.1,39.2 222.2,39.8 223.3,40.4 224.5,41.0 225.6,41.6 226.7,42.2 227.8,42.7 228.9,43.3 230.0,43.8 231.1,44.3 232.2,44.8 233.3,45.2 234.5,45.7 235.6,46.1 236.7,46.6 237.8,47.0 238.9,47.4 240.0,47.8 241.1,48.2 242.2,48.6 243.4,48.9 244.5,49.3 245.6,49.7 246.7,50.0 247.8,50.3 248.9,50.6 250.0,51.0 251.2,51.3 252.3,51.6 253.4,51.9 254.5,52.1 255.6,52.4 256.7,52.7 257.8,53.0 258.9,53.2 260.0,53.5 261.2,53.7 262.3,54.0 263.4,54.2 264.5,54.4 265.6,54.7 266.7,54.9 267.8,55.1 268.9,55.3 270.1,55.5 271.2,55.7 272.3,55.9 273.4,56.1 274.5,56.3 275.6,56.5 276.7,56.7 277.9,56.9 279.0,57.1 280.1,57.2 281.2,57.4 282.3,57.6 283.4,57.7 284.5,57.9 285.6,58.1 286.8,58.2 287.9,58.4 289.0,58.5 290.1,58.7 291.2,58.8 292.3,58.9 293.4,59.1 294.5,59.2 295.6,59.4 296.8,59.5 297.9,59.6 299.0,59.7 300.1,59.9 301.2,60.0 302.3,60.1 303.4,60.2 304.6,60.4 305.7,60.5 306.8,60.6 307.9,60.7 309.0,60.8\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">principal fold</text><polyline points=\"135.4,123.5 135.8,123.2 136.1,123.0 136.5,122.8 136.8,122.5 137.1,122.3 137.5,122.1 137.8,121.8 138.1,121.6 138.5,121.3 138.8,121.1 139.1,120.8 139.5,120.6 139.8,120.3 140.1,120.0 140.5,119.8 140.8,119.5 141.1,119.2 141.5,119.0 141.8,118.7 142.1,118.4 142.5,118.1 142.8,117.8 143.1,117.6 143.5,117.3 143.8,117.0 144.1,116.7 144.5,116.4 144.8,116.1 145.1,115.8 145.5,115.5 145.8,115.2 146.1,114.8 146.5,114.5 146.8,114.2 147.1,113.9 147.5,113.6 147.8,113.2 148.1,112.9 148.5,112.6 148.8,112.2 149.1,111.9 149.5,111.5 149.8,111.2 150.1,110.8 150.5,110.5 150.8,110.1 151.1,109.8 151.5,109.4 151.8,109.0 152.1,108.6 152.5,108.3 152.8,107.9 153.1,107.5 153.5,107.1 153.8,106.7 154.1,106.3 154.5,105.9 154.8,105.5 155.1,105.1 155.5,104.7 155.8,104.3 156.1,103.9 156.5,103.5 156.8,103.0 157.1,102.6 157.5,102.2 157.8,101.7 158.1,101.3 158.5,100.9 158.8,100.4 159.1,100.0 159.5,99.5 159.8,99.1 160.1,98.6 160.5,98.1 160.8,97.7 161.1,97.2 161.5,96.7 161.8,96.3 162.2,95.8 162.5,95.3 162.8,94.8 163.2,94.3 163.5,93.8 163.8,93.3 164.2,92.8 164.5,92.3 164.8,91.8 165.2,91.3 165.5,90.8 165.8,90.3 166.2,89.8 166.5,89.2 166.8,88.7 167.2,88.2 167.5,87.7 167.8,87.1 168.2,86.6 168.5,86.1 168.8,85.5 169.2,85.0 169.5,84.5 169.8,83.9 170.2,83.4 170.5,82.8 170.8,82.3 171.2,81.7 171.5,81.2 171.8,80.6 172.2,80.1 172.5,79.5 172.8,79.0 173.2,78.4 173.5,77.9 173.8,77.3 174.2,76.7 174.5,76.2 174.8,75.6 175.2,75.1 175.5,74.5 175.8,73.9 176.2,73.4 176.5,72.8 176.8,72.3 177.2,71.7 177.5,71.1 177.8,70.6 178.2,70.0 178.5,69.5 178.8,68.9 179.2,68.4 179.5,67.8 179.8,67.3 180.2,66.7 180.5,66.2 180.8,65.6 181.2,65.1 181.5,64.5 181.8,64.0 182.2,63.5 182.5,62.9 182.8,62.4 183.2,61.9 183.5,61.3 183.8,60.8 184.2,60.3 184.5,59.8 184.8,59.2 185.2,58.7 185.5,58.2 185.8,57.7 186.2,57.2 186.5,56.7 186.8,56.2 187.2,55.7 187.5,55.2 187.8,54.7 188.2,54.2 188.5,53.7 188.9,53.2 189.2,52.7 189.5,52.3 189.9,51.8 190.2,51.3 190.5,50.9 190.9,50.4 191.2,49.9 191.5,49.5 191.9,49.0 192.2,48.6 192.5,48.1 192.9,47.7 193.2,47.3 193.5,46.8 193.9,46.4 194.2,46.0 194.5,45.5 194.9,45.1 195.2,44.7 195.5,44.3 195.9,43.9 196.2,43.5 196.5,43.1 196.9,42.7 197.2,42.3 197.5,41.9 197.9,41.5 198.2,41.1 198.5,40.7 198.9,40.4 199.2,40.0 199.5,39.6 199.9,39.2 200.2,38.9 200.5,38.5 200.9,38.2 201.2,37.8 201.5,37.5 201.9,37.1 202.2,36.8 202.5,36.4 202.9,36.1 203.2,35.8 203.5,35.4 203.9,35.1 204.2,34.8 204.5,34.5 204.9,34.2 205.2,33.8 205.5,33.5 205.9,33.2 206.2,32.9 206.5,32.6 206.9,32.3 207.2,32.0 207.5,31.7 207.9,31.4 208.2,31.2 208.5,30.9 208.9,30.6 209.2,30.3 209.5,30.0 209.9,29.8 210.2,29.5 210.5,29.2 210.9,29.0 211.2,28.7 211.5,28.4 211.9,28.2 212.2,27.9 212.5,27.7 212.9,27.4 213.2,27.2 213.5,26.9 213.9,26.7 214.2,26.5 214.5,26.2 214.9,26.0 215.2,25.8 215.6,25.5\" class=\"dash\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"dash\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">2atan x</text><circle cx=\"142.1\" cy=\"118.4\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"208.9\" cy=\"30.6\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Arccosine of rational unit-circle expression",
   "Arccosine makes the angle nonnegative",
   "math_mc-062",
   "arccos((1−x²)/(1+x²))=2arctan|x| is even and zero at x=0, approaching π for large |x|.",
   "Why is |x| needed instead of x?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">Both branches ≥0</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−4</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−2</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">2</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">4</text><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"34.0\" y=\"128.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"76.8\" x2=\"309.0\" y2=\"76.8\" class=\"gridline\"/><text x=\"34.0\" y=\"80.8\" text-anchor=\"end\">π/2</text><line x1=\"42.0\" y1=\"29.5\" x2=\"309.0\" y2=\"29.5\" class=\"gridline\"/><text x=\"34.0\" y=\"33.5\" text-anchor=\"end\">π</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"124.0\" x2=\"309.0\" y2=\"124.0\"/><polyline points=\"42.0,44.2 43.1,44.4 44.2,44.5 45.3,44.6 46.5,44.7 47.6,44.9 48.7,45.0 49.8,45.1 50.9,45.3 52.0,45.4 53.1,45.5 54.2,45.7 55.3,45.8 56.5,46.0 57.6,46.1 58.7,46.3 59.8,46.4 60.9,46.6 62.0,46.7 63.1,46.9 64.2,47.0 65.4,47.2 66.5,47.4 67.6,47.6 68.7,47.7 69.8,47.9 70.9,48.1 72.0,48.3 73.2,48.5 74.3,48.7 75.4,48.9 76.5,49.1 77.6,49.3 78.7,49.5 79.8,49.7 80.9,49.9 82.1,50.1 83.2,50.4 84.3,50.6 85.4,50.8 86.5,51.1 87.6,51.3 88.7,51.6 89.8,51.9 91.0,52.1 92.1,52.4 93.2,52.7 94.3,53.0 95.4,53.3 96.5,53.6 97.6,53.9 98.7,54.2 99.8,54.5 101.0,54.8 102.1,55.2 103.2,55.5 104.3,55.9 105.4,56.2 106.5,56.6 107.6,57.0 108.8,57.4 109.9,57.8 111.0,58.2 112.1,58.7 113.2,59.1 114.3,59.5 115.4,60.0 116.5,60.5 117.6,61.0 118.8,61.5 119.9,62.0 121.0,62.6 122.1,63.1 123.2,63.7 124.3,64.3 125.4,64.9 126.5,65.5 127.7,66.2 128.8,66.8 129.9,67.5 131.0,68.2 132.1,69.0 133.2,69.7 134.3,70.5 135.4,71.3 136.6,72.1 137.7,73.0 138.8,73.9 139.9,74.8 141.0,75.8 142.1,76.8 143.2,77.8 144.4,78.8 145.5,79.9 146.6,81.0 147.7,82.2 148.8,83.4 149.9,84.7 151.0,85.9 152.1,87.3 153.2,88.6 154.4,90.0 155.5,91.5 156.6,93.0 157.7,94.5 158.8,96.1 159.9,97.7 161.0,99.4 162.2,101.1 163.3,102.9 164.4,104.6 165.5,106.5 166.6,108.3 167.7,110.2 168.8,112.1 169.9,114.1 171.1,116.0 172.2,118.0 173.3,120.0 174.4,122.0 175.5,124.0 176.6,122.0 177.7,120.0 178.8,118.0 180.0,116.0 181.1,114.1 182.2,112.1 183.3,110.2 184.4,108.3 185.5,106.5 186.6,104.6 187.7,102.9 188.9,101.1 190.0,99.4 191.1,97.7 192.2,96.1 193.3,94.5 194.4,93.0 195.5,91.5 196.6,90.0 197.8,88.6 198.9,87.3 200.0,85.9 201.1,84.7 202.2,83.4 203.3,82.2 204.4,81.0 205.5,79.9 206.7,78.8 207.8,77.8 208.9,76.8 210.0,75.8 211.1,74.8 212.2,73.9 213.3,73.0 214.4,72.1 215.6,71.3 216.7,70.5 217.8,69.7 218.9,69.0 220.0,68.2 221.1,67.5 222.2,66.8 223.3,66.2 224.5,65.5 225.6,64.9 226.7,64.3 227.8,63.7 228.9,63.1 230.0,62.6 231.1,62.0 232.2,61.5 233.3,61.0 234.5,60.5 235.6,60.0 236.7,59.5 237.8,59.1 238.9,58.7 240.0,58.2 241.1,57.8 242.2,57.4 243.4,57.0 244.5,56.6 245.6,56.2 246.7,55.9 247.8,55.5 248.9,55.2 250.0,54.8 251.2,54.5 252.3,54.2 253.4,53.9 254.5,53.6 255.6,53.3 256.7,53.0 257.8,52.7 258.9,52.4 260.0,52.1 261.2,51.9 262.3,51.6 263.4,51.3 264.5,51.1 265.6,50.8 266.7,50.6 267.8,50.4 268.9,50.1 270.1,49.9 271.2,49.7 272.3,49.5 273.4,49.3 274.5,49.1 275.6,48.9 276.7,48.7 277.9,48.5 279.0,48.3 280.1,48.1 281.2,47.9 282.3,47.7 283.4,47.6 284.5,47.4 285.6,47.2 286.8,47.0 287.9,46.9 289.0,46.7 290.1,46.6 291.2,46.4 292.3,46.3 293.4,46.1 294.5,46.0 295.6,45.8 296.8,45.7 297.9,45.5 299.0,45.4 300.1,45.3 301.2,45.1 302.3,45.0 303.4,44.9 304.6,44.7 305.7,44.6 306.8,44.5 307.9,44.4 309.0,44.2\" class=\"accent\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\" class=\"accent\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">2atan|x|</text><circle cx=\"175.5\" cy=\"124.0\" r=\"3.6\" fill=\"currentColor\"/>"
  ],
  [
   "Inverse-angle equation reversible checks",
   "Principal arcsine never exceeds π/2",
   "math_mc-063",
   "arcsin x increases on [−1,1] with output confined to [−π/2,π/2]. A target 2π/3 lies above the curve.",
   "Can arcsin x ever equal 2π/3?",
   "<text x=\"18.0\" y=\"16.0\" text-anchor=\"middle\">y</text><text x=\"176.0\" y=\"16.0\" text-anchor=\"middle\">No intersection</text><text x=\"326.0\" y=\"142.0\" text-anchor=\"middle\">x</text><rect x=\"42\" y=\"25\" width=\"267\" height=\"99\" class=\"muted-fill\"/><line x1=\"42.0\" y1=\"25.0\" x2=\"42.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"42.0\" y=\"141.0\" text-anchor=\"middle\">−1</text><line x1=\"108.8\" y1=\"25.0\" x2=\"108.8\" y2=\"124.0\" class=\"gridline\"/><text x=\"108.8\" y=\"141.0\" text-anchor=\"middle\">−0.5</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\" class=\"gridline\"/><text x=\"175.5\" y=\"141.0\" text-anchor=\"middle\">0</text><line x1=\"242.2\" y1=\"25.0\" x2=\"242.2\" y2=\"124.0\" class=\"gridline\"/><text x=\"242.2\" y=\"141.0\" text-anchor=\"middle\">0.5</text><line x1=\"309.0\" y1=\"25.0\" x2=\"309.0\" y2=\"124.0\" class=\"gridline\"/><text x=\"309.0\" y=\"141.0\" text-anchor=\"middle\">1</text><line x1=\"42.0\" y1=\"120.3\" x2=\"309.0\" y2=\"120.3\" class=\"gridline\"/><text x=\"34.0\" y=\"124.3\" text-anchor=\"end\">−π/2</text><line x1=\"42.0\" y1=\"81.0\" x2=\"309.0\" y2=\"81.0\" class=\"gridline\"/><text x=\"34.0\" y=\"85.0\" text-anchor=\"end\">0</text><line x1=\"42.0\" y1=\"41.8\" x2=\"309.0\" y2=\"41.8\" class=\"gridline\"/><text x=\"34.0\" y=\"45.8\" text-anchor=\"end\">π/2</text><line x1=\"42.0\" y1=\"28.7\" x2=\"309.0\" y2=\"28.7\" class=\"gridline\"/><text x=\"34.0\" y=\"32.7\" text-anchor=\"end\">2π/3</text><line x1=\"175.5\" y1=\"25.0\" x2=\"175.5\" y2=\"124.0\"/><line x1=\"42.0\" y1=\"81.0\" x2=\"309.0\" y2=\"81.0\"/><polyline points=\"42.0,120.3 43.1,117.0 44.2,115.7 45.3,114.7 46.5,113.8 47.6,113.0 48.7,112.3 49.8,111.7 50.9,111.1 52.0,110.5 53.1,110.0 54.2,109.5 55.3,109.0 56.5,108.5 57.6,108.1 58.7,107.6 59.8,107.2 60.9,106.8 62.0,106.4 63.1,106.0 64.2,105.6 65.4,105.3 66.5,104.9 67.6,104.5 68.7,104.2 69.8,103.8 70.9,103.5 72.0,103.2 73.2,102.8 74.3,102.5 75.4,102.2 76.5,101.9 77.6,101.6 78.7,101.3 79.8,101.0 80.9,100.7 82.1,100.4 83.2,100.1 84.3,99.8 85.4,99.5 86.5,99.3 87.6,99.0 88.7,98.7 89.8,98.4 91.0,98.2 92.1,97.9 93.2,97.6 94.3,97.4 95.4,97.1 96.5,96.8 97.6,96.6 98.7,96.3 99.8,96.1 101.0,95.8 102.1,95.6 103.2,95.3 104.3,95.1 105.4,94.8 106.5,94.6 107.6,94.4 108.8,94.1 109.9,93.9 111.0,93.6 112.1,93.4 113.2,93.2 114.3,92.9 115.4,92.7 116.5,92.5 117.6,92.2 118.8,92.0 119.9,91.8 121.0,91.5 122.1,91.3 123.2,91.1 124.3,90.9 125.4,90.6 126.5,90.4 127.7,90.2 128.8,90.0 129.9,89.7 131.0,89.5 132.1,89.3 133.2,89.1 134.3,88.9 135.4,88.6 136.6,88.4 137.7,88.2 138.8,88.0 139.9,87.8 141.0,87.6 142.1,87.3 143.2,87.1 144.4,86.9 145.5,86.7 146.6,86.5 147.7,86.3 148.8,86.1 149.9,85.9 151.0,85.6 152.1,85.4 153.2,85.2 154.4,85.0 155.5,84.8 156.6,84.6 157.7,84.4 158.8,84.2 159.9,84.0 161.0,83.7 162.2,83.5 163.3,83.3 164.4,83.1 165.5,82.9 166.6,82.7 167.7,82.5 168.8,82.3 169.9,82.1 171.1,81.9 172.2,81.7 173.3,81.5 174.4,81.2 175.5,81.0 176.6,80.8 177.7,80.6 178.8,80.4 180.0,80.2 181.1,80.0 182.2,79.8 183.3,79.6 184.4,79.4 185.5,79.2 186.6,79.0 187.7,78.7 188.9,78.5 190.0,78.3 191.1,78.1 192.2,77.9 193.3,77.7 194.4,77.5 195.5,77.3 196.6,77.1 197.8,76.9 198.9,76.6 200.0,76.4 201.1,76.2 202.2,76.0 203.3,75.8 204.4,75.6 205.5,75.4 206.7,75.2 207.8,74.9 208.9,74.7 210.0,74.5 211.1,74.3 212.2,74.1 213.3,73.9 214.4,73.6 215.6,73.4 216.7,73.2 217.8,73.0 218.9,72.8 220.0,72.6 221.1,72.3 222.2,72.1 223.3,71.9 224.5,71.7 225.6,71.4 226.7,71.2 227.8,71.0 228.9,70.8 230.0,70.5 231.1,70.3 232.2,70.1 233.3,69.8 234.5,69.6 235.6,69.4 236.7,69.1 237.8,68.9 238.9,68.7 240.0,68.4 241.1,68.2 242.2,68.0 243.4,67.7 244.5,67.5 245.6,67.2 246.7,67.0 247.8,66.7 248.9,66.5 250.0,66.2 251.2,66.0 252.3,65.7 253.4,65.5 254.5,65.2 255.6,65.0 256.7,64.7 257.8,64.4 258.9,64.2 260.0,63.9 261.2,63.6 262.3,63.4 263.4,63.1 264.5,62.8 265.6,62.5 266.7,62.3 267.8,62.0 268.9,61.7 270.1,61.4 271.2,61.1 272.3,60.8 273.4,60.5 274.5,60.2 275.6,59.9 276.7,59.5 277.9,59.2 279.0,58.9 280.1,58.6 281.2,58.2 282.3,57.9 283.4,57.5 284.5,57.2 285.6,56.8 286.8,56.4 287.9,56.1 289.0,55.7 290.1,55.3 291.2,54.9 292.3,54.4 293.4,54.0 294.5,53.5 295.6,53.1 296.8,52.6 297.9,52.1 299.0,51.5 300.1,51.0 301.2,50.4 302.3,49.7 303.4,49.1 304.6,48.3 305.7,47.4 306.8,46.4 307.9,45.0 309.0,41.8\"/><line x1=\"45.0\" y1=\"155.0\" x2=\"60.0\" y2=\"155.0\"/><text x=\"66.0\" y=\"159.0\" text-anchor=\"start\">arcsin x</text><polyline points=\"42.0,28.7 43.1,28.7 44.2,28.7 45.3,28.7 46.5,28.7 47.6,28.7 48.7,28.7 49.8,28.7 50.9,28.7 52.0,28.7 53.1,28.7 54.2,28.7 55.3,28.7 56.5,28.7 57.6,28.7 58.7,28.7 59.8,28.7 60.9,28.7 62.0,28.7 63.1,28.7 64.2,28.7 65.4,28.7 66.5,28.7 67.6,28.7 68.7,28.7 69.8,28.7 70.9,28.7 72.0,28.7 73.2,28.7 74.3,28.7 75.4,28.7 76.5,28.7 77.6,28.7 78.7,28.7 79.8,28.7 80.9,28.7 82.1,28.7 83.2,28.7 84.3,28.7 85.4,28.7 86.5,28.7 87.6,28.7 88.7,28.7 89.8,28.7 91.0,28.7 92.1,28.7 93.2,28.7 94.3,28.7 95.4,28.7 96.5,28.7 97.6,28.7 98.7,28.7 99.8,28.7 101.0,28.7 102.1,28.7 103.2,28.7 104.3,28.7 105.4,28.7 106.5,28.7 107.6,28.7 108.8,28.7 109.9,28.7 111.0,28.7 112.1,28.7 113.2,28.7 114.3,28.7 115.4,28.7 116.5,28.7 117.6,28.7 118.8,28.7 119.9,28.7 121.0,28.7 122.1,28.7 123.2,28.7 124.3,28.7 125.4,28.7 126.5,28.7 127.7,28.7 128.8,28.7 129.9,28.7 131.0,28.7 132.1,28.7 133.2,28.7 134.3,28.7 135.4,28.7 136.6,28.7 137.7,28.7 138.8,28.7 139.9,28.7 141.0,28.7 142.1,28.7 143.2,28.7 144.4,28.7 145.5,28.7 146.6,28.7 147.7,28.7 148.8,28.7 149.9,28.7 151.0,28.7 152.1,28.7 153.2,28.7 154.4,28.7 155.5,28.7 156.6,28.7 157.7,28.7 158.8,28.7 159.9,28.7 161.0,28.7 162.2,28.7 163.3,28.7 164.4,28.7 165.5,28.7 166.6,28.7 167.7,28.7 168.8,28.7 169.9,28.7 171.1,28.7 172.2,28.7 173.3,28.7 174.4,28.7 175.5,28.7 176.6,28.7 177.7,28.7 178.8,28.7 180.0,28.7 181.1,28.7 182.2,28.7 183.3,28.7 184.4,28.7 185.5,28.7 186.6,28.7 187.7,28.7 188.9,28.7 190.0,28.7 191.1,28.7 192.2,28.7 193.3,28.7 194.4,28.7 195.5,28.7 196.6,28.7 197.8,28.7 198.9,28.7 200.0,28.7 201.1,28.7 202.2,28.7 203.3,28.7 204.4,28.7 205.5,28.7 206.7,28.7 207.8,28.7 208.9,28.7 210.0,28.7 211.1,28.7 212.2,28.7 213.3,28.7 214.4,28.7 215.6,28.7 216.7,28.7 217.8,28.7 218.9,28.7 220.0,28.7 221.1,28.7 222.2,28.7 223.3,28.7 224.5,28.7 225.6,28.7 226.7,28.7 227.8,28.7 228.9,28.7 230.0,28.7 231.1,28.7 232.2,28.7 233.3,28.7 234.5,28.7 235.6,28.7 236.7,28.7 237.8,28.7 238.9,28.7 240.0,28.7 241.1,28.7 242.2,28.7 243.4,28.7 244.5,28.7 245.6,28.7 246.7,28.7 247.8,28.7 248.9,28.7 250.0,28.7 251.2,28.7 252.3,28.7 253.4,28.7 254.5,28.7 255.6,28.7 256.7,28.7 257.8,28.7 258.9,28.7 260.0,28.7 261.2,28.7 262.3,28.7 263.4,28.7 264.5,28.7 265.6,28.7 266.7,28.7 267.8,28.7 268.9,28.7 270.1,28.7 271.2,28.7 272.3,28.7 273.4,28.7 274.5,28.7 275.6,28.7 276.7,28.7 277.9,28.7 279.0,28.7 280.1,28.7 281.2,28.7 282.3,28.7 283.4,28.7 284.5,28.7 285.6,28.7 286.8,28.7 287.9,28.7 289.0,28.7 290.1,28.7 291.2,28.7 292.3,28.7 293.4,28.7 294.5,28.7 295.6,28.7 296.8,28.7 297.9,28.7 299.0,28.7 300.1,28.7 301.2,28.7 302.3,28.7 303.4,28.7 304.6,28.7 305.7,28.7 306.8,28.7 307.9,28.7 309.0,28.7\" class=\"accent-dash\"/><line x1=\"181.0\" y1=\"155.0\" x2=\"196.0\" y2=\"155.0\" class=\"accent-dash\"/><text x=\"202.0\" y=\"159.0\" text-anchor=\"start\">target</text><circle cx=\"42.0\" cy=\"120.3\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"309.0\" cy=\"41.8\" r=\"3.6\" fill=\"currentColor\"/>"
  ]
 ],
 "Coordinates & straight lines": [
  [
   "Oriented area and side tests",
   "Orientation of an ordered triangle",
   "math_mg-oriented",
   "Arrows show positive CCW order in mathematical axes.",
   "What changes if B and C are exchanged?",
   "<line x1=\"10.00\" y1=\"83.00\" x2=\"175.00\" y2=\"83.00\" class=\"\"/><path d=\"M168.00 79.00L175.00 83.00L168.00 87.00\" class=\"\"/><line x1=\"84.00\" y1=\"157.00\" x2=\"84.00\" y2=\"8.00\" class=\"\"/><path d=\"M80.00 15.00L84.00 8.00L88.00 15.00\" class=\"\"/><text x=\"168\" y=\"76\" text-anchor=\"start\">x</text><text x=\"91\" y=\"16\" text-anchor=\"start\">y</text><path d=\"M42.00 128.00L142.00 128.00L98.00 38.00Z\" class=\"fill-soft\"/><line x1=\"42.00\" y1=\"128.00\" x2=\"142.00\" y2=\"128.00\" class=\"accent\"/><path d=\"M135.00 124.00L142.00 128.00L135.00 132.00\" class=\"accent\"/><line x1=\"142.00\" y1=\"128.00\" x2=\"98.00\" y2=\"38.00\" class=\"accent\"/><path d=\"M97.48 46.05L98.00 38.00L104.67 42.53\" class=\"accent\"/><line x1=\"98.00\" y1=\"38.00\" x2=\"42.00\" y2=\"128.00\" class=\"accent\"/><path d=\"M49.09 124.17L42.00 128.00L42.30 119.94\" class=\"accent\"/><text x=\"30\" y=\"144\" text-anchor=\"start\">A</text><text x=\"145\" y=\"144\" text-anchor=\"start\">B</text><text x=\"104\" y=\"34\" text-anchor=\"start\">C</text><text x=\"194\" y=\"28\" text-anchor=\"start\">A → B → C</text><text x=\"194\" y=\"49\" text-anchor=\"start\">counterclockwise</text><text x=\"194\" y=\"70\" text-anchor=\"start\">D &gt; 0</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Swap B and C:</text><text x=\"194\" y=\"112\" text-anchor=\"start\">D changes sign</text>"
  ],
  [
   "Signed distance and half-planes",
   "Line divides two half-planes",
   "math_mg-halfplane",
   "Opposite signed distances lie on different sides.",
   "When is the product L(P)L(Q) negative?",
   "<line x1=\"16.00\" y1=\"128.00\" x2=\"166.00\" y2=\"37.00\" class=\"\"/><circle cx=\"54.00\" cy=\"48.00\" r=\"3\" class=\"head\"/><text x=\"59\" y=\"41\" text-anchor=\"start\">P</text><circle cx=\"132.00\" cy=\"122.00\" r=\"3\" class=\"head\"/><text x=\"137\" y=\"115\" text-anchor=\"start\">Q</text><text x=\"16\" y=\"145\" text-anchor=\"start\">L = 0</text><text x=\"194\" y=\"28\" text-anchor=\"start\">L(P) &gt; 0</text><text x=\"194\" y=\"49\" text-anchor=\"start\">L(Q) &lt; 0</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Orientation fixed</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Opposite sides</text>"
  ],
  [
   "Equal-distance locus of two points",
   "Perpendicular bisector locus",
   "math_mg-bisector",
   "Points on the vertical bisector have equal distances.",
   "Which squared terms cancel on expansion?",
   "<circle cx=\"38.00\" cy=\"105.00\" r=\"3\" class=\"head\"/><text x=\"26\" y=\"121\" text-anchor=\"start\">A</text><circle cx=\"138.00\" cy=\"105.00\" r=\"3\" class=\"head\"/><text x=\"141\" y=\"121\" text-anchor=\"start\">B</text><line x1=\"38.00\" y1=\"105.00\" x2=\"138.00\" y2=\"105.00\" class=\"\"/><line x1=\"88.00\" y1=\"16.00\" x2=\"88.00\" y2=\"154.00\" class=\"accent\"/><circle cx=\"88.00\" cy=\"35.00\" r=\"3\" class=\"head\"/><text x=\"96\" y=\"30\" text-anchor=\"start\">X</text><line x1=\"38.00\" y1=\"105.00\" x2=\"88.00\" y2=\"35.00\" class=\"dash\"/><line x1=\"138.00\" y1=\"105.00\" x2=\"88.00\" y2=\"35.00\" class=\"dash\"/><path d=\"M88.00 95.00L98.00 95.00L98.00 105.00\" class=\"\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">|XA| = |XB|</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Same distance</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Perpendicular</text><text x=\"194\" y=\"91\" text-anchor=\"start\">bisector</text>"
  ],
  [
   "Fixed distance from a line",
   "Two parallel offset lines",
   "math_mg-offsets",
   "At positive fixed distance both offsets qualify.",
   "How many lines remain when d=0?",
   "<line x1=\"15.00\" y1=\"80.00\" x2=\"177.00\" y2=\"80.00\" class=\"\"/><line x1=\"15.00\" y1=\"33.00\" x2=\"177.00\" y2=\"33.00\" class=\"accent\"/><line x1=\"15.00\" y1=\"127.00\" x2=\"177.00\" y2=\"127.00\" class=\"accent\"/><line x1=\"85.00\" y1=\"80.00\" x2=\"85.00\" y2=\"33.00\" class=\"accent\"/><path d=\"M81.00 40.00L85.00 33.00L89.00 40.00\" class=\"accent\"/><line x1=\"85.00\" y1=\"80.00\" x2=\"85.00\" y2=\"127.00\" class=\"accent\"/><path d=\"M89.00 120.00L85.00 127.00L81.00 120.00\" class=\"accent\"/><text x=\"95\" y=\"60\" text-anchor=\"start\">d</text><text x=\"95\" y=\"106\" text-anchor=\"start\">d</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Upper offset</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Original line</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Lower offset</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Both satisfy</text><text x=\"194\" y=\"112\" text-anchor=\"start\">distance = d</text>"
  ],
  [
   "Distance to a finite segment",
   "Projection outside a segment",
   "math_mg-clamp",
   "The perpendicular foot is outside; distance to B is minimum.",
   "Why is perpendicular distance alone wrong?",
   "<line x1=\"20.00\" y1=\"120.00\" x2=\"165.00\" y2=\"120.00\" class=\"dash\"/><line x1=\"24.00\" y1=\"120.00\" x2=\"88.00\" y2=\"120.00\" class=\"accent\"/><circle cx=\"24.00\" cy=\"120.00\" r=\"3\" class=\"head\"/><text x=\"19\" y=\"135\" text-anchor=\"start\">A</text><circle cx=\"88.00\" cy=\"120.00\" r=\"3\" class=\"head\"/><text x=\"84\" y=\"135\" text-anchor=\"start\">B</text><circle cx=\"150.00\" cy=\"36.00\" r=\"3\" class=\"head\"/><text x=\"158\" y=\"29\" text-anchor=\"start\">P</text><circle cx=\"150.00\" cy=\"120.00\" r=\"3\" class=\"head\"/><text x=\"152\" y=\"135\" text-anchor=\"start\">F</text><line x1=\"150.00\" y1=\"36.00\" x2=\"150.00\" y2=\"120.00\" class=\"dash\"/><line x1=\"150.00\" y1=\"36.00\" x2=\"88.00\" y2=\"120.00\" class=\"accent\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">F beyond B</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Closest is B</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Clamp t to [0,1]</text>"
  ],
  [
   "Area intercepted by both axes",
   "Intercept triangle",
   "math_mg-intercepttri",
   "Use absolute product of the intercepts.",
   "If one intercept changes sign, does area become negative?",
   "<line x1=\"10.00\" y1=\"130.00\" x2=\"175.00\" y2=\"130.00\" class=\"\"/><path d=\"M168.00 126.00L175.00 130.00L168.00 134.00\" class=\"\"/><line x1=\"29.00\" y1=\"157.00\" x2=\"29.00\" y2=\"8.00\" class=\"\"/><path d=\"M25.00 15.00L29.00 8.00L33.00 15.00\" class=\"\"/><text x=\"168\" y=\"123\" text-anchor=\"start\">x</text><text x=\"36\" y=\"16\" text-anchor=\"start\">y</text><path d=\"M29.00 130.00L155.00 130.00L29.00 28.00Z\" class=\"fill-warn\"/><text x=\"148\" y=\"149\" text-anchor=\"start\">a</text><text x=\"15\" y=\"25\" text-anchor=\"start\">b</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Base = |a|</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Height = |b|</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Area = |ab|/2</text>"
  ],
  [
   "Median splits signed areas",
   "Centroid area split",
   "math_mg-centroid",
   "Segments from the centroid create three equal-area triangles.",
   "What fraction of total area is ABG?",
   "<path d=\"M18.00 132.00L164.00 132.00L80.00 22.00Z\" class=\"fill-soft\"/><line x1=\"18.00\" y1=\"132.00\" x2=\"87.33\" y2=\"95.33\" class=\"\"/><line x1=\"164.00\" y1=\"132.00\" x2=\"87.33\" y2=\"95.33\" class=\"\"/><line x1=\"80.00\" y1=\"22.00\" x2=\"91.00\" y2=\"132.00\" class=\"dash\"/><circle cx=\"87.33\" cy=\"95.33\" r=\"3\" class=\"head\"/><text x=\"96.33\" y=\"93.33\" text-anchor=\"start\">G</text><text x=\"12\" y=\"148\" text-anchor=\"start\">A</text><text x=\"167\" y=\"148\" text-anchor=\"start\">B</text><text x=\"82\" y=\"17\" text-anchor=\"start\">C</text><text x=\"194\" y=\"28\" text-anchor=\"start\">G = (A+B+C)/3</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Each area = Δ/3</text><text x=\"194\" y=\"70\" text-anchor=\"start\">CG:GM = 2:1</text>"
  ]
 ],
 "Circles": [
  [
   "Circle from centre and tangent line",
   "Radius meets tangent at 90°",
   "math_mg-ctanradius",
   "T lies at perpendicular foot of centre.",
   "How can radius be found without solving tangent equations?",
   "<circle cx=\"91.00\" cy=\"85.00\" r=\"46\" class=\"\"/><line x1=\"15.00\" y1=\"131.00\" x2=\"171.00\" y2=\"131.00\" class=\"accent\"/><line x1=\"91.00\" y1=\"85.00\" x2=\"91.00\" y2=\"131.00\" class=\"accent\"/><circle cx=\"91.00\" cy=\"85.00\" r=\"3\" class=\"head\"/><text x=\"99\" y=\"80\" text-anchor=\"start\">O</text><circle cx=\"91.00\" cy=\"131.00\" r=\"3\" class=\"head\"/><text x=\"99\" y=\"148\" text-anchor=\"start\">T</text><path d=\"M91.00 121.00L101.00 121.00L101.00 131.00\" class=\"\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">Radius = OT</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Tangent at T</text><text x=\"194\" y=\"70\" text-anchor=\"start\">OT ⟂ line</text>"
  ],
  [
   "Central angle and chord length",
   "Half-chord is a right triangle",
   "math_mg-centralchord",
   "Radius to chord midpoint bisects both chord and minor central angle.",
   "Express chord length in terms of central angle θ.",
   "<circle cx=\"89.00\" cy=\"83.00\" r=\"57\" class=\"\"/><path d=\"M89.00 83.00L138.36 54.50L138.36 111.50Z\" class=\"fill-soft\"/><line x1=\"89.00\" y1=\"83.00\" x2=\"138.36\" y2=\"83.00\" class=\"accent\"/><circle cx=\"89.00\" cy=\"83.00\" r=\"3\" class=\"head\"/><text x=\"75\" y=\"79\" text-anchor=\"start\">O</text><text x=\"144\" y=\"51\" text-anchor=\"start\">A</text><text x=\"144\" y=\"125\" text-anchor=\"start\">B</text><text x=\"102\" y=\"57\" text-anchor=\"start\">θ/2</text><path d=\"M130.36 83.00L130.36 91.00L138.36 91.00\" class=\"\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">OA = OB = r</text><text x=\"194\" y=\"49\" text-anchor=\"start\">OM ⟂ AB</text><text x=\"194\" y=\"70\" text-anchor=\"start\">AB = 2r sin(θ/2)</text>"
  ],
  [
   "Length of common chord via centre distance",
   "Two-circle common chord",
   "math_mg-commonchord",
   "The common chord is perpendicular to line joining centres.",
   "Why can the midpoint lie outside O₁O₂?",
   "<circle cx=\"64.00\" cy=\"82.00\" r=\"60\" class=\"\"/><circle cx=\"100.00\" cy=\"82.00\" r=\"48\" class=\"\"/><line x1=\"100.00\" y1=\"34.00\" x2=\"100.00\" y2=\"130.00\" class=\"accent\"/><line x1=\"64.00\" y1=\"82.00\" x2=\"100.00\" y2=\"82.00\" class=\"dash\"/><circle cx=\"64.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"40\" y=\"77\" text-anchor=\"start\">O₁</text><circle cx=\"100.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"107\" y=\"77\" text-anchor=\"start\">O₂</text><text x=\"194\" y=\"28\" text-anchor=\"start\">r₁ = 5, r₂ = 4</text><text x=\"194\" y=\"49\" text-anchor=\"start\">d = 3</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Offset x = 3</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Chord length = 8</text>"
  ],
  [
   "Extension · Contact chord from an external point",
   "Contact chord and its midpoint",
   "math_mg-contactchord",
   "For OP=2r, the contact midpoint lies r/2 from O.",
   "What is OM·OP?",
   "<circle cx=\"70.00\" cy=\"82.00\" r=\"49\" class=\"\"/><line x1=\"70.00\" y1=\"82.00\" x2=\"168.00\" y2=\"82.00\" class=\"dash\"/><line x1=\"168.00\" y1=\"82.00\" x2=\"94.50\" y2=\"39.57\" class=\"accent\"/><line x1=\"168.00\" y1=\"82.00\" x2=\"94.50\" y2=\"124.43\" class=\"accent\"/><line x1=\"94.50\" y1=\"39.57\" x2=\"94.50\" y2=\"124.43\" class=\"\"/><line x1=\"70.00\" y1=\"82.00\" x2=\"94.50\" y2=\"39.57\" class=\"dash\"/><circle cx=\"70.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"52\" y=\"77\" text-anchor=\"start\">O</text><circle cx=\"168.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"167\" y=\"98\" text-anchor=\"start\">P</text><circle cx=\"94.50\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"101.5\" y=\"97\" text-anchor=\"start\">M</text><text x=\"194\" y=\"28\" text-anchor=\"start\">PT₁ = PT₂</text><text x=\"194\" y=\"49\" text-anchor=\"start\">OM · OP = r²</text><text x=\"194\" y=\"70\" text-anchor=\"start\">M is midpoint</text><text x=\"194\" y=\"91\" text-anchor=\"start\">of contact chord</text>"
  ],
  [
   "Circle touching coordinate axes",
   "Tangency to both axes",
   "math_mg-axes-touch",
   "Equal centre distances from both axes.",
   "Why are |h| and |k| both equal to r?",
   "<line x1=\"10.00\" y1=\"134.00\" x2=\"175.00\" y2=\"134.00\" class=\"\"/><path d=\"M168.00 130.00L175.00 134.00L168.00 138.00\" class=\"\"/><line x1=\"28.00\" y1=\"157.00\" x2=\"28.00\" y2=\"8.00\" class=\"\"/><path d=\"M24.00 15.00L28.00 8.00L32.00 15.00\" class=\"\"/><text x=\"168\" y=\"127\" text-anchor=\"start\">x</text><text x=\"35\" y=\"16\" text-anchor=\"start\">y</text><circle cx=\"81.00\" cy=\"81.00\" r=\"53\" class=\"\"/><line x1=\"81.00\" y1=\"81.00\" x2=\"28.00\" y2=\"81.00\" class=\"accent\"/><line x1=\"81.00\" y1=\"81.00\" x2=\"81.00\" y2=\"134.00\" class=\"accent\"/><circle cx=\"81.00\" cy=\"81.00\" r=\"3\" class=\"head\"/><text x=\"88\" y=\"74\" text-anchor=\"start\">O</text><text x=\"45\" y=\"73\" text-anchor=\"start\">r</text><text x=\"88\" y=\"115\" text-anchor=\"start\">r</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Shown in QI</text><text x=\"194\" y=\"49\" text-anchor=\"start\">h = k = r</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Other quadrants</text><text x=\"194\" y=\"91\" text-anchor=\"start\">change signs</text>"
  ],
  [
   "Circles through a fixed point with fixed radius",
   "Two possible centres",
   "math_mg-twocentres",
   "Two radius-5 circles touch each given point; their centres sit on the perpendicular bisector.",
   "When does this pair of centres merge?",
   "<circle cx=\"88.00\" cy=\"50.00\" r=\"40\" class=\"\"/><circle cx=\"88.00\" cy=\"114.00\" r=\"40\" class=\"\"/><line x1=\"88.00\" y1=\"8.00\" x2=\"88.00\" y2=\"157.00\" class=\"dash\"/><line x1=\"64.00\" y1=\"82.00\" x2=\"112.00\" y2=\"82.00\" class=\"accent\"/><circle cx=\"64.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"49\" y=\"97\" text-anchor=\"start\">P</text><circle cx=\"112.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"118\" y=\"97\" text-anchor=\"start\">Q</text><circle cx=\"88.00\" cy=\"50.00\" r=\"3\" class=\"head\"/><text x=\"94\" y=\"44\" text-anchor=\"start\">C₁</text><circle cx=\"88.00\" cy=\"114.00\" r=\"3\" class=\"head\"/><text x=\"95\" y=\"128\" text-anchor=\"start\">C₂</text><text x=\"194\" y=\"28\" text-anchor=\"start\">PQ = 6</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Radius = 5</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Centre heights ±4</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Merger: PQ = 2r</text>"
  ],
  [
   "Point of tangency for two circles",
   "Internal tangency is beyond centres",
   "math_mg-inttouch",
   "T is on the extension of the centre line.",
   "Which signed ratio locates T?",
   "<circle cx=\"75.00\" cy=\"81.00\" r=\"60\" class=\"\"/><circle cx=\"99.00\" cy=\"81.00\" r=\"36\" class=\"\"/><line x1=\"75.00\" y1=\"81.00\" x2=\"135.00\" y2=\"81.00\" class=\"accent\"/><circle cx=\"75.00\" cy=\"81.00\" r=\"3\" class=\"head\"/><text x=\"50\" y=\"73\" text-anchor=\"start\">O₁</text><circle cx=\"99.00\" cy=\"81.00\" r=\"3\" class=\"head\"/><text x=\"93\" y=\"99\" text-anchor=\"start\">O₂</text><circle cx=\"135.00\" cy=\"81.00\" r=\"3\" class=\"head\"/><text x=\"142\" y=\"77\" text-anchor=\"start\">T</text><text x=\"194\" y=\"28\" text-anchor=\"start\">r₁ = 5</text><text x=\"194\" y=\"49\" text-anchor=\"start\">r₂ = 3</text><text x=\"194\" y=\"70\" text-anchor=\"start\">d = 2</text><text x=\"194\" y=\"91\" text-anchor=\"start\">T beyond O₂</text>"
  ],
  [
   "Extension · Radical centre of three circles",
   "Common equal-power point",
   "math_qa-radical-centre",
   "Equal-power point need not be on any circle. These nonparallel axes meet at P.",
   "Do three circles need a common intersection to have a radical centre?",
   "<text x=\"201\" y=\"35\" text-anchor=\"start\">Equal powers</text><circle cx=\"58\" cy=\"128\" r=\"30\" class=\"fill-soft\"/><circle cx=\"58\" cy=\"128\" r=\"3.3\" class=\"head-ink\"/><text x=\"52\" y=\"121\" text-anchor=\"end\">O₁</text><circle cx=\"118\" cy=\"128\" r=\"30\" class=\"fill-soft\"/><circle cx=\"118\" cy=\"128\" r=\"3.3\" class=\"head-ink\"/><text x=\"112\" y=\"121\" text-anchor=\"end\">O₂</text><circle cx=\"58\" cy=\"38\" r=\"30\" class=\"fill-soft\"/><circle cx=\"58\" cy=\"38\" r=\"3.3\" class=\"head-ink\"/><text x=\"52\" y=\"31\" text-anchor=\"end\">O₃</text><line x1=\"88\" y1=\"32\" x2=\"88\" y2=\"158\" class=\"accent-dash\"/><line x1=\"30\" y1=\"83\" x2=\"155\" y2=\"83\" class=\"accent-dash\"/><circle cx=\"88\" cy=\"83\" r=\"4\" class=\"head\"/><text x=\"98\" y=\"76\" text-anchor=\"start\">P</text><text x=\"201\" y=\"60\" text-anchor=\"start\">x=2</text><text x=\"201\" y=\"84\" text-anchor=\"start\">y=3</text><text x=\"201\" y=\"108\" text-anchor=\"start\">P=(2,3)</text><text x=\"201\" y=\"132\" text-anchor=\"start\">Power = 9</text>"
  ]
 ],
 "Parabola": [
  [
   "Shifted horizontal or vertical parabola",
   "Shifted focus and directrix",
   "math_mg-p-shift",
   "Translate origin to vertex and reuse the standard conic.",
   "Where is focus for (y−k)²=4a(x−h)?",
   "<path d=\"M134.60 148.00L131.02 146.35L127.52 144.70L124.12 143.05L120.81 141.40L117.58 139.75L114.45 138.10L111.41 136.45L108.46 134.80L105.61 133.15L102.84 131.50L100.16 129.85L97.57 128.20L95.08 126.55L92.67 124.90L90.36 123.25L88.14 121.60L86.00 119.95L83.96 118.30L82.01 116.65L80.15 115.00L78.38 113.35L76.70 111.70L75.11 110.05L73.62 108.40L72.21 106.75L70.89 105.10L69.67 103.45L68.53 101.80L67.49 100.15L66.54 98.50L65.68 96.85L64.90 95.20L64.22 93.55L63.63 91.90L63.13 90.25L62.73 88.60L62.41 86.95L62.18 85.30L62.05 83.65L62.00 82.00L62.05 80.35L62.18 78.70L62.41 77.05L62.73 75.40L63.13 73.75L63.63 72.10L64.22 70.45L64.90 68.80L65.68 67.15L66.54 65.50L67.49 63.85L68.53 62.20L69.67 60.55L70.89 58.90L72.21 57.25L73.62 55.60L75.11 53.95L76.70 52.30L78.38 50.65L80.15 49.00L82.01 47.35L83.96 45.70L86.00 44.05L88.14 42.40L90.36 40.75L92.67 39.10L95.08 37.45L97.57 35.80L100.16 34.15L102.84 32.50L105.61 30.85L108.46 29.20L111.41 27.55L114.45 25.90L117.58 24.25L120.81 22.60L124.12 20.95L127.52 19.30L131.02 17.65L134.60 16.00\" class=\"accent\"/><line x1=\"47.00\" y1=\"12.00\" x2=\"47.00\" y2=\"152.00\" class=\"dash\"/><line x1=\"20.00\" y1=\"82.00\" x2=\"175.00\" y2=\"82.00\" class=\"dash\"/><circle cx=\"62.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"58\" y=\"99\" text-anchor=\"start\">V</text><circle cx=\"77.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"83\" y=\"74\" text-anchor=\"start\">F</text><text x=\"194\" y=\"28\" text-anchor=\"start\">V = (h,k)</text><text x=\"194\" y=\"49\" text-anchor=\"start\">F = (h+a,k)</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Directrix:</text><text x=\"194\" y=\"91\" text-anchor=\"start\">x = h−a</text>"
  ],
  [
   "Vertex from focus and directrix",
   "Vertex bisects focus-foot distance",
   "math_mg-p-vertex",
   "H is perpendicular foot of F on directrix.",
   "How far is focus from vertex?",
   "<path d=\"M138.45 156.00L135.07 154.15L131.78 152.30L128.57 150.45L125.44 148.60L122.41 146.75L119.46 144.90L116.59 143.05L113.81 141.20L111.11 139.35L108.50 137.50L105.98 135.65L103.54 133.80L101.19 131.95L98.92 130.10L96.74 128.25L94.64 126.40L92.63 124.55L90.71 122.70L88.87 120.85L87.11 119.00L85.44 117.15L83.86 115.30L82.36 113.45L80.95 111.60L79.63 109.75L78.39 107.90L77.23 106.05L76.16 104.20L75.18 102.35L74.28 100.50L73.47 98.65L72.74 96.80L72.10 94.95L71.54 93.10L71.07 91.25L70.68 89.40L70.39 87.55L70.17 85.70L70.04 83.85L70.00 82.00L70.04 80.15L70.17 78.30L70.39 76.45L70.68 74.60L71.07 72.75L71.54 70.90L72.10 69.05L72.74 67.20L73.47 65.35L74.28 63.50L75.18 61.65L76.16 59.80L77.23 57.95L78.39 56.10L79.63 54.25L80.95 52.40L82.36 50.55L83.86 48.70L85.44 46.85L87.11 45.00L88.87 43.15L90.71 41.30L92.63 39.45L94.64 37.60L96.74 35.75L98.92 33.90L101.19 32.05L103.54 30.20L105.98 28.35L108.50 26.50L111.11 24.65L113.81 22.80L116.59 20.95L119.46 19.10L122.41 17.25L125.44 15.40L128.57 13.55L131.78 11.70L135.07 9.85L138.45 8.00\" class=\"accent\"/><line x1=\"50.00\" y1=\"7.00\" x2=\"50.00\" y2=\"158.00\" class=\"dash\"/><line x1=\"50.00\" y1=\"82.00\" x2=\"90.00\" y2=\"82.00\" class=\"accent\"/><circle cx=\"50.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"34\" y=\"98\" text-anchor=\"start\">H</text><circle cx=\"70.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"65\" y=\"74\" text-anchor=\"start\">V</text><circle cx=\"90.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"95\" y=\"98\" text-anchor=\"start\">F</text><text x=\"194\" y=\"28\" text-anchor=\"start\">H — V — F</text><text x=\"194\" y=\"49\" text-anchor=\"start\">HV = VF = a</text><text x=\"194\" y=\"70\" text-anchor=\"start\">FH = 2a</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Axis ⟂ directrix</text>"
  ],
  [
   "Focal chord endpoint distances",
   "Focal radii on one chord",
   "math_mg-p-focalr",
   "Endpoints use parameters t=2 and −1/2.",
   "Which reciprocal sum stays constant?",
   "<path d=\"M101.44 154.70L97.92 152.96L94.48 151.21L91.13 149.47L87.87 147.73L84.70 145.99L81.62 144.25L78.63 142.50L75.72 140.76L72.91 139.02L70.19 137.28L67.55 135.53L65.01 133.79L62.55 132.05L60.18 130.31L57.91 128.56L55.72 126.82L53.62 125.08L51.61 123.34L49.69 121.59L47.86 119.85L46.12 118.11L44.47 116.36L42.90 114.62L41.43 112.88L40.05 111.14L38.75 109.39L37.55 107.65L36.43 105.91L35.40 104.17L34.47 102.42L33.62 100.68L32.86 98.94L32.19 97.20L31.61 95.45L31.12 93.71L30.71 91.97L30.40 90.23L30.18 88.48L30.04 86.74L30.00 85.00L30.04 83.26L30.18 81.52L30.40 79.77L30.71 78.03L31.12 76.29L31.61 74.55L32.19 72.80L32.86 71.06L33.62 69.32L34.47 67.58L35.40 65.83L36.43 64.09L37.55 62.35L38.75 60.61L40.05 58.86L41.43 57.12L42.90 55.38L44.47 53.64L46.12 51.89L47.86 50.15L49.69 48.41L51.61 46.66L53.62 44.92L55.72 43.18L57.91 41.44L60.18 39.70L62.55 37.95L65.01 36.21L67.55 34.47L70.19 32.72L72.91 30.98L75.72 29.24L78.63 27.50L81.62 25.76L84.70 24.01L87.87 22.27L91.13 20.53L94.48 18.79L97.92 17.04L101.44 15.30\" class=\"accent\"/><circle cx=\"47.00\" cy=\"85.00\" r=\"3\" class=\"head\"/><text x=\"35\" y=\"77\" text-anchor=\"start\">F</text><line x1=\"98.00\" y1=\"17.00\" x2=\"34.25\" y2=\"102.00\" class=\"accent\"/><circle cx=\"98.00\" cy=\"17.00\" r=\"3\" class=\"head\"/><text x=\"106\" y=\"17\" text-anchor=\"start\">A</text><circle cx=\"34.25\" cy=\"102.00\" r=\"3\" class=\"head\"/><text x=\"22.25\" y=\"117\" text-anchor=\"start\">B</text><text x=\"194\" y=\"28\" text-anchor=\"start\">t₁t₂ = −1</text><text x=\"194\" y=\"49\" text-anchor=\"start\">FA = 5a</text><text x=\"194\" y=\"70\" text-anchor=\"start\">FB = 5a/4</text><text x=\"194\" y=\"91\" text-anchor=\"start\">1/FA + 1/FB = 1/a</text>"
  ],
  [
   "Shortest focal chord and its angle",
   "Latus rectum is shortest",
   "math_mg-p-short",
   "Chord perpendicular to axis has length 4a.",
   "How does length change as chord approaches axis?",
   "<path d=\"M113.64 154.80L109.91 152.95L106.27 151.11L102.72 149.26L99.27 147.42L95.92 145.57L92.65 143.73L89.49 141.88L86.41 140.04L83.43 138.19L80.55 136.35L77.76 134.50L75.07 132.66L72.47 130.81L69.96 128.97L67.55 127.12L65.23 125.28L63.01 123.44L60.88 121.59L58.85 119.75L56.91 117.90L55.07 116.05L53.32 114.21L51.66 112.36L50.10 110.52L48.64 108.67L47.27 106.83L45.99 104.98L44.81 103.14L43.72 101.30L42.73 99.45L41.83 97.60L41.03 95.76L40.32 93.92L39.70 92.07L39.18 90.22L38.76 88.38L38.43 86.53L38.19 84.69L38.05 82.84L38.00 81.00L38.05 79.16L38.19 77.31L38.43 75.47L38.76 73.62L39.18 71.78L39.70 69.93L40.32 68.08L41.03 66.24L41.83 64.40L42.73 62.55L43.72 60.70L44.81 58.86L45.99 57.02L47.27 55.17L48.64 53.33L50.10 51.48L51.66 49.64L53.32 47.79L55.07 45.95L56.91 44.10L58.85 42.26L60.88 40.41L63.01 38.57L65.23 36.72L67.55 34.88L69.96 33.03L72.47 31.19L75.07 29.34L77.76 27.49L80.55 25.65L83.43 23.81L86.41 21.96L89.49 20.12L92.65 18.27L95.92 16.42L99.27 14.58L102.72 12.73L106.27 10.89L109.91 9.04L113.64 7.20\" class=\"accent\"/><line x1=\"12.00\" y1=\"81.00\" x2=\"172.00\" y2=\"81.00\" class=\"dash\"/><line x1=\"56.00\" y1=\"45.00\" x2=\"56.00\" y2=\"117.00\" class=\"accent\"/><line x1=\"110.00\" y1=\"9.00\" x2=\"42.50\" y2=\"99.00\" class=\"dash\"/><circle cx=\"56.00\" cy=\"81.00\" r=\"3\" class=\"head\"/><text x=\"63\" y=\"74\" text-anchor=\"start\">F</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Vertical chord</text><text x=\"194\" y=\"49\" text-anchor=\"start\">length 4a</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Oblique chord</text><text x=\"194\" y=\"91\" text-anchor=\"start\">is longer</text>"
  ],
  [
   "Parameter signs and point heights",
   "Conjugate parameters ±t",
   "math_mg-p-param",
   "Two points with opposite parameters share abscissa.",
   "What is equation of the chord joining them?",
   "<path d=\"M110.97 153.40L107.27 151.62L103.66 149.83L100.15 148.05L96.73 146.26L93.40 144.47L90.17 142.69L87.03 140.91L83.98 139.12L81.03 137.34L78.17 135.55L75.41 133.76L72.74 131.98L70.16 130.19L67.67 128.41L65.29 126.62L62.99 124.84L60.79 123.06L58.68 121.27L56.66 119.48L54.74 117.70L52.92 115.91L51.18 114.13L49.54 112.34L48.00 110.56L46.54 108.78L45.18 106.99L43.92 105.21L42.75 103.42L41.67 101.63L40.69 99.85L39.80 98.06L39.00 96.28L38.30 94.50L37.69 92.71L37.17 90.93L36.75 89.14L36.42 87.36L36.19 85.57L36.05 83.78L36.00 82.00L36.05 80.21L36.19 78.43L36.42 76.65L36.75 74.86L37.17 73.08L37.69 71.29L38.30 69.50L39.00 67.72L39.80 65.94L40.69 64.15L41.67 62.36L42.75 60.58L43.92 58.79L45.18 57.01L46.54 55.22L48.00 53.44L49.54 51.66L51.18 49.87L52.92 48.09L54.74 46.30L56.66 44.52L58.68 42.73L60.79 40.95L62.99 39.16L65.29 37.38L67.67 35.59L70.16 33.80L72.74 32.02L75.41 30.23L78.17 28.45L81.03 26.66L83.98 24.88L87.03 23.09L90.17 21.31L93.40 19.53L96.73 17.74L100.15 15.95L103.66 14.17L107.27 12.39L110.97 10.60\" class=\"accent\"/><line x1=\"89.06\" y1=\"22.50\" x2=\"89.06\" y2=\"141.50\" class=\"accent\"/><circle cx=\"89.06\" cy=\"22.50\" r=\"3\" class=\"head\"/><text x=\"97.06\" y=\"26.5\" text-anchor=\"start\">P(t)</text><circle cx=\"89.06\" cy=\"141.50\" r=\"3\" class=\"head\"/><text x=\"97.06\" y=\"143.5\" text-anchor=\"start\">P(−t)</text><line x1=\"12.00\" y1=\"82.00\" x2=\"170.00\" y2=\"82.00\" class=\"dash\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">x = at² for both</text><text x=\"194\" y=\"49\" text-anchor=\"start\">y differs in sign</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Vertical chord</text>"
  ],
  [
   "Extension · Focal chord tangents meet on directrix",
   "Perpendicular contact tangents",
   "math_mg-p-perptan",
   "At chord endpoints t=±1, the meeting point is on directrix.",
   "What is product of tangent slopes?",
   "<path d=\"M154.00 162.00L150.05 160.00L146.20 158.00L142.45 156.00L138.80 154.00L135.25 152.00L131.80 150.00L128.45 148.00L125.20 146.00L122.05 144.00L119.00 142.00L116.05 140.00L113.20 138.00L110.45 136.00L107.80 134.00L105.25 132.00L102.80 130.00L100.45 128.00L98.20 126.00L96.05 124.00L94.00 122.00L92.05 120.00L90.20 118.00L88.45 116.00L86.80 114.00L85.25 112.00L83.80 110.00L82.45 108.00L81.20 106.00L80.05 104.00L79.00 102.00L78.05 100.00L77.20 98.00L76.45 96.00L75.80 94.00L75.25 92.00L74.80 90.00L74.45 88.00L74.20 86.00L74.05 84.00L74.00 82.00L74.05 80.00L74.20 78.00L74.45 76.00L74.80 74.00L75.25 72.00L75.80 70.00L76.45 68.00L77.20 66.00L78.05 64.00L79.00 62.00L80.05 60.00L81.20 58.00L82.45 56.00L83.80 54.00L85.25 52.00L86.80 50.00L88.45 48.00L90.20 46.00L92.05 44.00L94.00 42.00L96.05 40.00L98.20 38.00L100.45 36.00L102.80 34.00L105.25 32.00L107.80 30.00L110.45 28.00L113.20 26.00L116.05 24.00L119.00 22.00L122.05 20.00L125.20 18.00L128.45 16.00L131.80 14.00L135.25 12.00L138.80 10.00L142.45 8.00L146.20 6.00L150.05 4.00L154.00 2.00\" class=\"accent\"/><line x1=\"54.00\" y1=\"8.00\" x2=\"54.00\" y2=\"157.00\" class=\"dash\"/><line x1=\"54.00\" y1=\"82.00\" x2=\"114.00\" y2=\"22.00\" class=\"accent\"/><line x1=\"54.00\" y1=\"82.00\" x2=\"114.00\" y2=\"142.00\" class=\"accent\"/><line x1=\"94.00\" y1=\"42.00\" x2=\"94.00\" y2=\"122.00\" class=\"dash\"/><circle cx=\"54.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"36\" y=\"74\" text-anchor=\"start\">Q</text><circle cx=\"94.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"101\" y=\"97\" text-anchor=\"start\">F</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Q lies on directrix</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Slopes +1 and −1</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Tangents meet at</text><text x=\"194\" y=\"91\" text-anchor=\"start\">90°</text>"
  ],
  [
   "Horizontal slices and enclosed area",
   "Parabolic segment area",
   "math_mg-p-area",
   "Area is twice the integral of the upper branch.",
   "Why is area proportional to h to the power 3/2?",
   "<path d=\"M104.00 154.00L94.72 149.20L86.08 144.40L78.08 139.60L70.72 134.80L64.00 130.00L57.92 125.20L52.48 120.40L47.68 115.60L43.52 110.80L40.00 106.00L37.12 101.20L34.88 96.40L33.28 91.60L32.32 86.80L32.00 82.00L32.32 77.20L33.28 72.40L34.88 67.60L37.12 62.80L40.00 58.00L43.52 53.20L47.68 48.40L52.48 43.60L57.92 38.80L64.00 34.00L70.72 29.20L78.08 24.40L86.08 19.60L94.72 14.80L104.00 10.00Z\" class=\"fill-warn\"/><line x1=\"104.00\" y1=\"10.00\" x2=\"104.00\" y2=\"154.00\" class=\"accent\"/><line x1=\"12.00\" y1=\"82.00\" x2=\"170.00\" y2=\"82.00\" class=\"dash\"/><text x=\"110\" y=\"79\" text-anchor=\"start\">x = h</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Width at x:</text><text x=\"194\" y=\"49\" text-anchor=\"start\">4√(ax)</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Integrate 0 to h</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Area ∝ h³ᐟ²</text>"
  ]
 ],
 "Ellipse": [
  [
   "Shifted ellipse and vertical major axis",
   "Vertical major axis",
   "math_mg-e-vertical",
   "Focus pair lies on larger-denominator vertical axis.",
   "Which coordinate changes for the foci?",
   "<ellipse cx=\"89.00\" cy=\"82.00\" rx=\"40\" ry=\"65\" class=\"\"/><line x1=\"89.00\" y1=\"12.00\" x2=\"89.00\" y2=\"152.00\" class=\"dash\"/><line x1=\"20.00\" y1=\"82.00\" x2=\"164.00\" y2=\"82.00\" class=\"dash\"/><circle cx=\"89.00\" cy=\"30.77\" r=\"3\" class=\"head\"/><text x=\"97\" y=\"35.769999999999996\" text-anchor=\"start\">F₁</text><circle cx=\"89.00\" cy=\"133.23\" r=\"3\" class=\"head\"/><text x=\"97\" y=\"132.23\" text-anchor=\"start\">F₂</text><circle cx=\"89.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"96\" y=\"76\" text-anchor=\"start\">C</text><text x=\"194\" y=\"28\" text-anchor=\"start\">a = 65, b = 40</text><text x=\"194\" y=\"49\" text-anchor=\"start\">c² = a² − b²</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Major axis vertical</text>"
  ],
  [
   "Focal radius extrema on ellipse",
   "Focal distance at vertices",
   "math_mg-e-extrema",
   "Distance from right focus ranges between a−c and a+c.",
   "At which point is PF+ shortest?",
   "<ellipse cx=\"87.00\" cy=\"83.00\" rx=\"69\" ry=\"40\" class=\"\"/><line x1=\"18.00\" y1=\"83.00\" x2=\"156.00\" y2=\"83.00\" class=\"accent\"/><circle cx=\"143.22\" cy=\"83.00\" r=\"3\" class=\"head\"/><text x=\"126.22\" y=\"75\" text-anchor=\"start\">F+</text><text x=\"8\" y=\"106\" text-anchor=\"start\">A₋</text><text x=\"153\" y=\"106\" text-anchor=\"start\">A₊</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Left: a+c</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Right: a−c</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Both vertices</text><text x=\"194\" y=\"91\" text-anchor=\"start\">attain extrema</text>"
  ],
  [
   "Ellipse latus rectum endpoints",
   "Focal chord perpendicular to major axis",
   "math_mg-e-latus",
   "Substitute x=c to get y=±b²/a.",
   "Compute full latus rectum length.",
   "<ellipse cx=\"86.00\" cy=\"82.00\" rx=\"70\" ry=\"50\" class=\"\"/><line x1=\"134.99\" y1=\"46.29\" x2=\"134.99\" y2=\"117.71\" class=\"accent\"/><circle cx=\"134.99\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"141.99\" y=\"77\" text-anchor=\"start\">F</text><line x1=\"12.00\" y1=\"82.00\" x2=\"168.00\" y2=\"82.00\" class=\"dash\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">x = c</text><text x=\"194\" y=\"49\" text-anchor=\"start\">One end y = b²/a</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Other end −b²/a</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Length 2b²/a</text>"
  ],
  [
   "Ellipse as an affine image",
   "Stretching a unit circle",
   "math_mg-e-affine",
   "Circle scales into ellipse; area multiplies by factor ab.",
   "Are angles and lengths preserved?",
   "<circle cx=\"48.00\" cy=\"68.00\" r=\"32\" class=\"\"/><ellipse cx=\"126.00\" cy=\"68.00\" rx=\"45\" ry=\"24\" class=\"\"/><line x1=\"82.00\" y1=\"110.00\" x2=\"149.00\" y2=\"110.00\" class=\"accent\"/><path d=\"M142.00 106.00L149.00 110.00L142.00 114.00\" class=\"accent\"/><text x=\"114\" y=\"130\" text-anchor=\"middle\">stretch</text><text x=\"48\" y=\"116\" text-anchor=\"middle\">unit</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Scale x by a</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Scale y by b</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Area × ab</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Angles not fixed</text>"
  ],
  [
   "Radius in a prescribed polar direction",
   "Polar versus eccentric angle",
   "math_mg-e-polar",
   "P(t) is the axis-scaled point from circle angle t.",
   "Why do t and θ differ?",
   "<ellipse cx=\"85.00\" cy=\"85.00\" rx=\"69\" ry=\"41\" class=\"\"/><circle cx=\"85.00\" cy=\"85.00\" r=\"69\" class=\"dash\"/><line x1=\"85.00\" y1=\"85.00\" x2=\"154.00\" y2=\"85.00\" class=\"dash\"/><line x1=\"85.00\" y1=\"85.00\" x2=\"119.50\" y2=\"25.24\" class=\"dash\"/><line x1=\"119.50\" y1=\"25.24\" x2=\"119.50\" y2=\"49.49\" class=\"dash\"/><line x1=\"85.00\" y1=\"85.00\" x2=\"119.50\" y2=\"49.49\" class=\"accent\"/><circle cx=\"119.50\" cy=\"49.49\" r=\"3\" class=\"head\"/><text x=\"125.5\" y=\"49.49\" text-anchor=\"start\">P</text><text x=\"103\" y=\"71\" text-anchor=\"start\">θ</text><text x=\"87\" y=\"45\" text-anchor=\"start\">t</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Circle point:</text><text x=\"194\" y=\"49\" text-anchor=\"start\">angle t = 60°</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Ellipse point P</text><text x=\"194\" y=\"91\" text-anchor=\"start\">θ = arg(OP)</text><text x=\"194\" y=\"112\" text-anchor=\"start\">Not generally t</text>"
  ],
  [
   "Area inside ellipse between eccentric angles",
   "Sector with eccentric angle 60°",
   "math_mg-e-sector",
   "Stretch sector of a circle; sector area abδ/2.",
   "What happens for a full turn?",
   "<ellipse cx=\"86.00\" cy=\"86.00\" rx=\"72\" ry=\"54\" class=\"\"/><path d=\"M86.00 86.00L158.00 86.00L157.99 85.06L157.96 84.12L157.90 83.17L157.82 82.23L157.73 81.29L157.61 80.36L157.46 79.42L157.30 78.48L157.11 77.55L156.91 76.62L156.68 75.70L156.43 74.77L156.15 73.85L155.86 72.94L155.55 72.02L155.21 71.12L154.85 70.21L154.48 69.31L154.08 68.42L153.66 67.53L153.22 66.65L152.76 65.77L152.28 64.90L151.78 64.04L151.25 63.18L150.71 62.33L150.15 61.48L149.57 60.65L148.97 59.82L148.35 59.00L147.72 58.19L147.06 57.38L146.38 56.59L145.69 55.80L144.98 55.03L144.25 54.26L143.50 53.50L142.74 52.75L141.95 52.02L141.16 51.29L140.34 50.57L139.51 49.87L138.66 49.17L137.79 48.49L136.91 47.82L136.02 47.16L135.10 46.51L134.18 45.87L133.24 45.25L132.28 44.63L131.31 44.03L130.33 43.45L129.33 42.87L128.32 42.31L127.30 41.77L126.26 41.23L125.21 40.71L124.15 40.21L123.08 39.71L122.00 39.23Z\" class=\"fill-warn\"/><circle cx=\"86.00\" cy=\"86.00\" r=\"3\" class=\"head\"/><text x=\"72\" y=\"101\" text-anchor=\"start\">O</text><text x=\"194\" y=\"28\" text-anchor=\"start\">δ = π/3</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Area = abπ/6</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Full turn 2π</text><text x=\"194\" y=\"91\" text-anchor=\"start\">gives πab</text>"
  ],
  [
   "Extension · Midpoint locus for parallel chords",
   "Parallel chords have collinear midpoints",
   "math_mg-e-mid",
   "Horizontal chords share midpoint x=0.",
   "Where are midpoints for vertical chords?",
   "<ellipse cx=\"86.00\" cy=\"82.00\" rx=\"72\" ry=\"58\" class=\"\"/><line x1=\"86.00\" y1=\"17.00\" x2=\"86.00\" y2=\"149.00\" class=\"accent\"/><line x1=\"28.59\" y1=\"117.00\" x2=\"143.41\" y2=\"117.00\" class=\"\"/><circle cx=\"86.00\" cy=\"117.00\" r=\"3\" class=\"head\"/><line x1=\"14.00\" y1=\"82.00\" x2=\"158.00\" y2=\"82.00\" class=\"\"/><circle cx=\"86.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><line x1=\"28.59\" y1=\"47.00\" x2=\"143.41\" y2=\"47.00\" class=\"\"/><circle cx=\"86.00\" cy=\"47.00\" r=\"3\" class=\"head\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">Horizontal chords</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Midpoints on y-axis</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Vertical chords:</text><text x=\"194\" y=\"91\" text-anchor=\"start\">midpoints on x-axis</text>"
  ]
 ],
 "Hyperbola": [
  [
   "Shifted hyperbola and vertical transverse axis",
   "Vertical hyperbola branches",
   "math_mg-h-vertical",
   "Positive y² term makes transverse axis vertical.",
   "Which foci coordinate changes?",
   "<path d=\"M21.86 20.14L24.59 22.37L27.23 24.51L29.77 26.55L32.22 28.51L34.58 30.38L36.87 32.17L39.07 33.87L41.20 35.50L43.26 37.06L45.24 38.54L47.17 39.96L49.03 41.31L50.83 42.59L52.58 43.81L54.27 44.97L55.91 46.06L57.50 47.11L59.05 48.09L60.56 49.02L62.02 49.90L63.45 50.73L64.84 51.51L66.19 52.23L67.52 52.91L68.81 53.55L70.08 54.14L71.32 54.68L72.54 55.18L73.73 55.64L74.91 56.05L76.07 56.43L77.21 56.76L78.34 57.05L79.46 57.31L80.56 57.52L81.66 57.69L82.75 57.83L83.84 57.92L84.92 57.98L86.00 58.00L87.08 57.98L88.16 57.92L89.25 57.83L90.34 57.69L91.44 57.52L92.54 57.31L93.66 57.05L94.79 56.76L95.93 56.43L97.09 56.05L98.27 55.64L99.46 55.18L100.68 54.68L101.92 54.14L103.19 53.55L104.48 52.91L105.81 52.23L107.16 51.51L108.55 50.73L109.98 49.90L111.44 49.02L112.95 48.09L114.50 47.11L116.09 46.06L117.73 44.97L119.42 43.81L121.17 42.59L122.97 41.31L124.83 39.96L126.76 38.54L128.74 37.06L130.80 35.50L132.93 33.87L135.13 32.17L137.42 30.38L139.78 28.51L142.23 26.55L144.77 24.51L147.41 22.37L150.14 20.14\" class=\"accent\"/><path d=\"M21.86 143.86L24.59 141.63L27.23 139.49L29.77 137.45L32.22 135.49L34.58 133.62L36.87 131.83L39.07 130.13L41.20 128.50L43.26 126.94L45.24 125.46L47.17 124.04L49.03 122.69L50.83 121.41L52.58 120.19L54.27 119.03L55.91 117.94L57.50 116.89L59.05 115.91L60.56 114.98L62.02 114.10L63.45 113.27L64.84 112.49L66.19 111.77L67.52 111.09L68.81 110.45L70.08 109.86L71.32 109.32L72.54 108.82L73.73 108.36L74.91 107.95L76.07 107.57L77.21 107.24L78.34 106.95L79.46 106.69L80.56 106.48L81.66 106.31L82.75 106.17L83.84 106.08L84.92 106.02L86.00 106.00L87.08 106.02L88.16 106.08L89.25 106.17L90.34 106.31L91.44 106.48L92.54 106.69L93.66 106.95L94.79 107.24L95.93 107.57L97.09 107.95L98.27 108.36L99.46 108.82L100.68 109.32L101.92 109.86L103.19 110.45L104.48 111.09L105.81 111.77L107.16 112.49L108.55 113.27L109.98 114.10L111.44 114.98L112.95 115.91L114.50 116.89L116.09 117.94L117.73 119.03L119.42 120.19L121.17 121.41L122.97 122.69L124.83 124.04L126.76 125.46L128.74 126.94L130.80 128.50L132.93 130.13L135.13 131.83L137.42 133.62L139.78 135.49L142.23 137.45L144.77 139.49L147.41 141.63L150.14 143.86\" class=\"accent\"/><line x1=\"86.00\" y1=\"8.00\" x2=\"86.00\" y2=\"157.00\" class=\"dash\"/><circle cx=\"86.00\" cy=\"45.88\" r=\"3\" class=\"head\"/><text x=\"94\" y=\"42.875216263623116\" text-anchor=\"start\">F₁</text><circle cx=\"86.00\" cy=\"118.12\" r=\"3\" class=\"head\"/><text x=\"94\" y=\"133.12478373637688\" text-anchor=\"start\">F₂</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Vertical branches</text><text x=\"194\" y=\"49\" text-anchor=\"start\">a = 24</text><text x=\"194\" y=\"70\" text-anchor=\"start\">b = 27</text><text x=\"194\" y=\"91\" text-anchor=\"start\">c² = a²+b²</text>"
  ],
  [
   "Right and left branch focal radii",
   "Signed focal difference",
   "math_mg-h-radii",
   "Right branch points lie closer to right focus.",
   "What is PF−−PF+ on the right branch?",
   "<path d=\"M25.72 122.38L27.86 120.66L29.90 119.00L31.86 117.41L33.74 115.86L35.53 114.37L37.24 112.94L38.88 111.55L40.44 110.21L41.93 108.91L43.35 107.66L44.71 106.45L46.00 105.28L47.23 104.14L48.40 103.04L49.51 101.98L50.56 100.94L51.56 99.94L52.50 98.97L53.40 98.02L54.24 97.10L55.03 96.20L55.78 95.33L56.47 94.47L57.13 93.64L57.73 92.82L58.30 92.03L58.82 91.24L59.30 90.48L59.74 89.72L60.14 88.98L60.49 88.25L60.81 87.53L61.09 86.82L61.33 86.12L61.54 85.42L61.70 84.73L61.83 84.04L61.93 83.36L61.98 82.68L62.00 82.00L61.98 81.32L61.93 80.64L61.83 79.96L61.70 79.27L61.54 78.58L61.33 77.88L61.09 77.18L60.81 76.47L60.49 75.75L60.14 75.02L59.74 74.28L59.30 73.52L58.82 72.76L58.30 71.97L57.73 71.18L57.13 70.36L56.47 69.53L55.78 68.67L55.03 67.80L54.24 66.90L53.40 65.98L52.50 65.03L51.56 64.06L50.56 63.06L49.51 62.02L48.40 60.96L47.23 59.86L46.00 58.72L44.71 57.55L43.35 56.34L41.93 55.09L40.44 53.79L38.88 52.45L37.24 51.06L35.53 49.63L33.74 48.14L31.86 46.59L29.90 45.00L27.86 43.34L25.72 41.62\" class=\"accent\"/><path d=\"M144.28 122.38L142.14 120.66L140.10 119.00L138.14 117.41L136.26 115.86L134.47 114.37L132.76 112.94L131.12 111.55L129.56 110.21L128.07 108.91L126.65 107.66L125.29 106.45L124.00 105.28L122.77 104.14L121.60 103.04L120.49 101.98L119.44 100.94L118.44 99.94L117.50 98.97L116.60 98.02L115.76 97.10L114.97 96.20L114.22 95.33L113.53 94.47L112.87 93.64L112.27 92.82L111.70 92.03L111.18 91.24L110.70 90.48L110.26 89.72L109.86 88.98L109.51 88.25L109.19 87.53L108.91 86.82L108.67 86.12L108.46 85.42L108.30 84.73L108.17 84.04L108.07 83.36L108.02 82.68L108.00 82.00L108.02 81.32L108.07 80.64L108.17 79.96L108.30 79.27L108.46 78.58L108.67 77.88L108.91 77.18L109.19 76.47L109.51 75.75L109.86 75.02L110.26 74.28L110.70 73.52L111.18 72.76L111.70 71.97L112.27 71.18L112.87 70.36L113.53 69.53L114.22 68.67L114.97 67.80L115.76 66.90L116.60 65.98L117.50 65.03L118.44 64.06L119.44 63.06L120.49 62.02L121.60 60.96L122.77 59.86L124.00 58.72L125.29 57.55L126.65 56.34L128.07 55.09L129.56 53.79L131.12 52.45L132.76 51.06L134.47 49.63L136.26 48.14L138.14 46.59L140.10 45.00L142.14 43.34L144.28 41.62\" class=\"accent\"/><circle cx=\"56.40\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"37.39930070784982\" y=\"98\" text-anchor=\"start\">F−</text><circle cx=\"113.60\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"119.60069929215018\" y=\"98\" text-anchor=\"start\">F+</text><line x1=\"56.40\" y1=\"82.00\" x2=\"126.65\" y2=\"56.34\" class=\"dash\"/><line x1=\"113.60\" y1=\"82.00\" x2=\"126.65\" y2=\"56.34\" class=\"accent\"/><circle cx=\"126.65\" cy=\"56.34\" r=\"3\" class=\"head\"/><text x=\"133.64507804846062\" y=\"51.33915695799307\" text-anchor=\"start\">P</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Right branch:</text><text x=\"194\" y=\"49\" text-anchor=\"start\">PF− &gt; PF+</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Difference = 2a</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Reverse on left</text>"
  ],
  [
   "Hyperbola latus rectum endpoints",
   "Focal chord of hyperbola",
   "math_mg-h-latus",
   "Draw chord perpendicular to transverse axis at x=c.",
   "Why is each end y=±b²/a?",
   "<path d=\"M30.89 130.97L32.69 128.98L34.42 127.05L36.07 125.18L37.66 123.38L39.18 121.63L40.63 119.94L42.02 118.30L43.35 116.72L44.63 115.18L45.84 113.69L47.01 112.24L48.11 110.84L49.17 109.48L50.17 108.15L51.13 106.86L52.04 105.61L52.90 104.39L53.72 103.20L54.49 102.04L55.22 100.91L55.91 99.81L56.56 98.73L57.17 97.68L57.73 96.64L58.26 95.63L58.76 94.64L59.21 93.66L59.63 92.70L60.02 91.76L60.36 90.83L60.68 89.91L60.96 89.00L61.20 88.11L61.42 87.22L61.59 86.34L61.74 85.46L61.85 84.59L61.94 83.73L61.98 82.86L62.00 82.00L61.98 81.14L61.94 80.27L61.85 79.41L61.74 78.54L61.59 77.66L61.42 76.78L61.20 75.89L60.96 75.00L60.68 74.09L60.36 73.17L60.02 72.24L59.63 71.30L59.21 70.34L58.76 69.36L58.26 68.37L57.73 67.36L57.17 66.32L56.56 65.27L55.91 64.19L55.22 63.09L54.49 61.96L53.72 60.80L52.90 59.61L52.04 58.39L51.13 57.14L50.17 55.85L49.17 54.52L48.11 53.16L47.01 51.76L45.84 50.31L44.63 48.82L43.35 47.28L42.02 45.70L40.63 44.06L39.18 42.37L37.66 40.62L36.07 38.82L34.42 36.95L32.69 35.02L30.89 33.03\" class=\"accent\"/><path d=\"M139.11 130.97L137.31 128.98L135.58 127.05L133.93 125.18L132.34 123.38L130.82 121.63L129.37 119.94L127.98 118.30L126.65 116.72L125.37 115.18L124.16 113.69L122.99 112.24L121.89 110.84L120.83 109.48L119.83 108.15L118.87 106.86L117.96 105.61L117.10 104.39L116.28 103.20L115.51 102.04L114.78 100.91L114.09 99.81L113.44 98.73L112.83 97.68L112.27 96.64L111.74 95.63L111.24 94.64L110.79 93.66L110.37 92.70L109.98 91.76L109.64 90.83L109.32 89.91L109.04 89.00L108.80 88.11L108.58 87.22L108.41 86.34L108.26 85.46L108.15 84.59L108.06 83.73L108.02 82.86L108.00 82.00L108.02 81.14L108.06 80.27L108.15 79.41L108.26 78.54L108.41 77.66L108.58 76.78L108.80 75.89L109.04 75.00L109.32 74.09L109.64 73.17L109.98 72.24L110.37 71.30L110.79 70.34L111.24 69.36L111.74 68.37L112.27 67.36L112.83 66.32L113.44 65.27L114.09 64.19L114.78 63.09L115.51 61.96L116.28 60.80L117.10 59.61L117.96 58.39L118.87 57.14L119.83 55.85L120.83 54.52L121.89 53.16L122.99 51.76L124.16 50.31L125.37 48.82L126.65 47.28L127.98 45.70L129.37 44.06L130.82 42.37L132.34 40.62L133.93 38.82L135.58 36.95L137.31 35.02L139.11 33.03\" class=\"accent\"/><line x1=\"117.53\" y1=\"59.00\" x2=\"117.53\" y2=\"105.00\" class=\"accent\"/><circle cx=\"117.53\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"125.5269119345812\" y=\"77\" text-anchor=\"start\">F</text><text x=\"194\" y=\"28\" text-anchor=\"start\">x = c</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Here a = b</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Ends y = ±a</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Length 2a</text>"
  ],
  [
   "Asymptote angle from axis ratio",
   "Angle of asymptote pair",
   "math_mg-h-angle",
   "Slope magnitudes give angle relative to positive transverse axis.",
   "Which case produces right-angle asymptotes?",
   "<path d=\"M23.14 120.01L25.37 118.39L27.51 116.83L29.55 115.32L31.51 113.87L33.38 112.47L35.17 111.12L36.87 109.81L38.50 108.55L40.06 107.33L41.54 106.15L42.96 105.01L44.31 103.91L45.59 102.84L46.81 101.81L47.97 100.80L49.06 99.83L50.11 98.89L51.09 97.97L52.02 97.08L52.90 96.21L53.73 95.36L54.51 94.54L55.23 93.74L55.91 92.95L56.55 92.19L57.14 91.44L57.68 90.70L58.18 89.98L58.64 89.27L59.05 88.57L59.43 87.89L59.76 87.21L60.05 86.54L60.31 85.88L60.52 85.22L60.69 84.57L60.83 83.92L60.92 83.28L60.98 82.64L61.00 82.00L60.98 81.36L60.92 80.72L60.83 80.08L60.69 79.43L60.52 78.78L60.31 78.12L60.05 77.46L59.76 76.79L59.43 76.11L59.05 75.43L58.64 74.73L58.18 74.02L57.68 73.30L57.14 72.56L56.55 71.81L55.91 71.05L55.23 70.26L54.51 69.46L53.73 68.64L52.90 67.79L52.02 66.92L51.09 66.03L50.11 65.11L49.06 64.17L47.97 63.20L46.81 62.19L45.59 61.16L44.31 60.09L42.96 58.99L41.54 57.85L40.06 56.67L38.50 55.45L36.87 54.19L35.17 52.88L33.38 51.53L31.51 50.13L29.55 48.68L27.51 47.17L25.37 45.61L23.14 43.99\" class=\"accent\"/><path d=\"M146.86 120.01L144.63 118.39L142.49 116.83L140.45 115.32L138.49 113.87L136.62 112.47L134.83 111.12L133.13 109.81L131.50 108.55L129.94 107.33L128.46 106.15L127.04 105.01L125.69 103.91L124.41 102.84L123.19 101.81L122.03 100.80L120.94 99.83L119.89 98.89L118.91 97.97L117.98 97.08L117.10 96.21L116.27 95.36L115.49 94.54L114.77 93.74L114.09 92.95L113.45 92.19L112.86 91.44L112.32 90.70L111.82 89.98L111.36 89.27L110.95 88.57L110.57 87.89L110.24 87.21L109.95 86.54L109.69 85.88L109.48 85.22L109.31 84.57L109.17 83.92L109.08 83.28L109.02 82.64L109.00 82.00L109.02 81.36L109.08 80.72L109.17 80.08L109.31 79.43L109.48 78.78L109.69 78.12L109.95 77.46L110.24 76.79L110.57 76.11L110.95 75.43L111.36 74.73L111.82 74.02L112.32 73.30L112.86 72.56L113.45 71.81L114.09 71.05L114.77 70.26L115.49 69.46L116.27 68.64L117.10 67.79L117.98 66.92L118.91 66.03L119.89 65.11L120.94 64.17L122.03 63.20L123.19 62.19L124.41 61.16L125.69 60.09L127.04 58.99L128.46 57.85L129.94 56.67L131.50 55.45L133.13 54.19L134.83 52.88L136.62 51.53L138.49 50.13L140.45 48.68L142.49 47.17L144.63 45.61L146.86 43.99\" class=\"accent\"/><line x1=\"17.00\" y1=\"127.33\" x2=\"153.00\" y2=\"36.67\" class=\"dash\"/><line x1=\"17.00\" y1=\"36.67\" x2=\"153.00\" y2=\"127.33\" class=\"dash\"/><line x1=\"12.00\" y1=\"82.00\" x2=\"170.00\" y2=\"82.00\" class=\"\"/><text x=\"126\" y=\"74\" text-anchor=\"start\">α</text><text x=\"194\" y=\"28\" text-anchor=\"start\">tan α = b/a</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Smaller angle:</text><text x=\"194\" y=\"70\" text-anchor=\"start\">min(2α,180°−2α)</text><text x=\"194\" y=\"91\" text-anchor=\"start\">a=b → 90°</text>"
  ],
  [
   "Geometric limiting asymptote gap",
   "Curve approaches a line, never touches",
   "math_mg-h-gap",
   "Upper branch stays strictly below its upper asymptote.",
   "Does the gap vanish at finite x?",
   "<path d=\"M13.86 146.18L16.72 143.26L19.45 140.45L22.06 137.76L24.55 135.17L26.92 132.69L29.18 130.30L31.33 128.01L33.38 125.80L35.33 123.68L37.18 121.63L38.95 119.67L40.62 117.77L42.22 115.94L43.73 114.18L45.16 112.48L46.51 110.84L47.79 109.25L49.00 107.72L50.14 106.23L51.21 104.79L52.22 103.40L53.17 102.04L54.05 100.73L54.88 99.45L55.64 98.20L56.36 96.99L57.01 95.80L57.62 94.64L58.17 93.50L58.67 92.39L59.12 91.29L59.51 90.22L59.87 89.15L60.17 88.11L60.42 87.07L60.63 86.05L60.79 85.03L60.91 84.02L60.98 83.01L61.00 82.00L60.98 80.99L60.91 79.98L60.79 78.97L60.63 77.95L60.42 76.93L60.17 75.89L59.87 74.85L59.51 73.78L59.12 72.71L58.67 71.61L58.17 70.50L57.62 69.36L57.01 68.20L56.36 67.01L55.64 65.80L54.88 64.55L54.05 63.27L53.17 61.96L52.22 60.60L51.21 59.21L50.14 57.77L49.00 56.28L47.79 54.75L46.51 53.16L45.16 51.52L43.73 49.82L42.22 48.06L40.62 46.23L38.95 44.33L37.18 42.37L35.33 40.32L33.38 38.20L31.33 35.99L29.18 33.70L26.92 31.31L24.55 28.83L22.06 26.24L19.45 23.55L16.72 20.74L13.86 17.82\" class=\"accent\"/><path d=\"M156.14 146.18L153.28 143.26L150.55 140.45L147.94 137.76L145.45 135.17L143.08 132.69L140.82 130.30L138.67 128.01L136.62 125.80L134.67 123.68L132.82 121.63L131.05 119.67L129.38 117.77L127.78 115.94L126.27 114.18L124.84 112.48L123.49 110.84L122.21 109.25L121.00 107.72L119.86 106.23L118.79 104.79L117.78 103.40L116.83 102.04L115.95 100.73L115.12 99.45L114.36 98.20L113.64 96.99L112.99 95.80L112.38 94.64L111.83 93.50L111.33 92.39L110.88 91.29L110.49 90.22L110.13 89.15L109.83 88.11L109.58 87.07L109.37 86.05L109.21 85.03L109.09 84.02L109.02 83.01L109.00 82.00L109.02 80.99L109.09 79.98L109.21 78.97L109.37 77.95L109.58 76.93L109.83 75.89L110.13 74.85L110.49 73.78L110.88 72.71L111.33 71.61L111.83 70.50L112.38 69.36L112.99 68.20L113.64 67.01L114.36 65.80L115.12 64.55L115.95 63.27L116.83 61.96L117.78 60.60L118.79 59.21L119.86 57.77L121.00 56.28L122.21 54.75L123.49 53.16L124.84 51.52L126.27 49.82L127.78 48.06L129.38 46.23L131.05 44.33L132.82 42.37L134.67 40.32L136.62 38.20L138.67 35.99L140.82 33.70L143.08 31.31L145.45 28.83L147.94 26.24L150.55 23.55L153.28 20.74L156.14 17.82\" class=\"accent\"/><line x1=\"12.00\" y1=\"151.96\" x2=\"158.00\" y2=\"12.04\" class=\"dash\"/><line x1=\"12.00\" y1=\"12.04\" x2=\"158.00\" y2=\"151.96\" class=\"dash\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">Right upper branch</text><text x=\"194\" y=\"49\" text-anchor=\"start\">approaches line</text><text x=\"194\" y=\"70\" text-anchor=\"start\">from below</text><text x=\"194\" y=\"91\" text-anchor=\"start\">No finite contact</text>"
  ],
  [
   "Hyperbola from intersecting asymptotes",
   "Opposite signs of asymptote product",
   "math_mg-h-k",
   "A positive product chooses left-right wedges when forms are bx±ay.",
   "What happens to locus when K=0?",
   "<path d=\"M17.12 124.33L19.76 122.44L22.28 120.63L24.69 118.89L26.98 117.21L29.18 115.60L31.27 114.05L33.26 112.55L35.17 111.12L36.98 109.73L38.70 108.39L40.34 107.11L41.90 105.86L43.39 104.66L44.79 103.50L46.13 102.38L47.39 101.30L48.59 100.25L49.72 99.24L50.79 98.25L51.80 97.30L52.74 96.37L53.63 95.47L54.46 94.59L55.23 93.74L55.96 92.91L56.62 92.09L57.24 91.30L57.81 90.52L58.33 89.76L58.80 89.01L59.22 88.27L59.60 87.55L59.93 86.83L60.22 86.12L60.46 85.43L60.65 84.73L60.80 84.05L60.91 83.36L60.98 82.68L61.00 82.00L60.98 81.32L60.91 80.64L60.80 79.95L60.65 79.27L60.46 78.57L60.22 77.88L59.93 77.17L59.60 76.45L59.22 75.73L58.80 74.99L58.33 74.24L57.81 73.48L57.24 72.70L56.62 71.91L55.96 71.09L55.23 70.26L54.46 69.41L53.63 68.53L52.74 67.63L51.80 66.70L50.79 65.75L49.72 64.76L48.59 63.75L47.39 62.70L46.13 61.62L44.79 60.50L43.39 59.34L41.90 58.14L40.34 56.89L38.70 55.61L36.98 54.27L35.17 52.88L33.26 51.45L31.27 49.95L29.18 48.40L26.98 46.79L24.69 45.11L22.28 43.37L19.76 41.56L17.12 39.67\" class=\"accent\"/><path d=\"M152.88 124.33L150.24 122.44L147.72 120.63L145.31 118.89L143.02 117.21L140.82 115.60L138.73 114.05L136.74 112.55L134.83 111.12L133.02 109.73L131.30 108.39L129.66 107.11L128.10 105.86L126.61 104.66L125.21 103.50L123.87 102.38L122.61 101.30L121.41 100.25L120.28 99.24L119.21 98.25L118.20 97.30L117.26 96.37L116.37 95.47L115.54 94.59L114.77 93.74L114.04 92.91L113.38 92.09L112.76 91.30L112.19 90.52L111.67 89.76L111.20 89.01L110.78 88.27L110.40 87.55L110.07 86.83L109.78 86.12L109.54 85.43L109.35 84.73L109.20 84.05L109.09 83.36L109.02 82.68L109.00 82.00L109.02 81.32L109.09 80.64L109.20 79.95L109.35 79.27L109.54 78.57L109.78 77.88L110.07 77.17L110.40 76.45L110.78 75.73L111.20 74.99L111.67 74.24L112.19 73.48L112.76 72.70L113.38 71.91L114.04 71.09L114.77 70.26L115.54 69.41L116.37 68.53L117.26 67.63L118.20 66.70L119.21 65.75L120.28 64.76L121.41 63.75L122.61 62.70L123.87 61.62L125.21 60.50L126.61 59.34L128.10 58.14L129.66 56.89L131.30 55.61L133.02 54.27L134.83 52.88L136.74 51.45L138.73 49.95L140.82 48.40L143.02 46.79L145.31 45.11L147.72 43.37L150.24 41.56L152.88 39.67\" class=\"accent\"/><line x1=\"17.00\" y1=\"127.33\" x2=\"153.00\" y2=\"36.67\" class=\"dash\"/><line x1=\"17.00\" y1=\"36.67\" x2=\"153.00\" y2=\"127.33\" class=\"dash\"/><text x=\"132\" y=\"85\" text-anchor=\"start\">+</text><text x=\"25\" y=\"85\" text-anchor=\"start\">+</text><text x=\"83\" y=\"22\" text-anchor=\"start\">−</text><text x=\"83\" y=\"149\" text-anchor=\"start\">−</text><text x=\"194\" y=\"28\" text-anchor=\"start\">L₁ = bx−ay</text><text x=\"194\" y=\"49\" text-anchor=\"start\">L₂ = bx+ay</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Product &gt; 0:</text><text x=\"194\" y=\"91\" text-anchor=\"start\">transverse wedges</text>"
  ],
  [
   "Central chords: which directions are possible?",
   "Central line must be less steep than asymptote",
   "math_mg-h-central",
   "Shown shallow secant meets both branches; steep line meets neither.",
   "At which slopes is chord unbounded in the limit?",
   "<path d=\"M17.12 140.20L19.76 137.61L22.28 135.12L24.69 132.72L26.98 130.42L29.18 128.20L31.27 126.07L33.26 124.01L35.17 122.03L36.98 120.13L38.70 118.29L40.34 116.52L41.90 114.81L43.39 113.16L44.79 111.57L46.13 110.03L47.39 108.54L48.59 107.10L49.72 105.70L50.79 104.35L51.80 103.03L52.74 101.76L53.63 100.52L54.46 99.31L55.23 98.14L55.96 96.99L56.62 95.88L57.24 94.78L57.81 93.71L58.33 92.66L58.80 91.63L59.22 90.62L59.60 89.62L59.93 88.64L60.22 87.67L60.46 86.71L60.65 85.76L60.80 84.81L60.91 83.87L60.98 82.94L61.00 82.00L60.98 81.06L60.91 80.13L60.80 79.19L60.65 78.24L60.46 77.29L60.22 76.33L59.93 75.36L59.60 74.38L59.22 73.38L58.80 72.37L58.33 71.34L57.81 70.29L57.24 69.22L56.62 68.12L55.96 67.01L55.23 65.86L54.46 64.69L53.63 63.48L52.74 62.24L51.80 60.97L50.79 59.65L49.72 58.30L48.59 56.90L47.39 55.46L46.13 53.97L44.79 52.43L43.39 50.84L41.90 49.19L40.34 47.48L38.70 45.71L36.98 43.87L35.17 41.97L33.26 39.99L31.27 37.93L29.18 35.80L26.98 33.58L24.69 31.28L22.28 28.88L19.76 26.39L17.12 23.80\" class=\"accent\"/><path d=\"M152.88 140.20L150.24 137.61L147.72 135.12L145.31 132.72L143.02 130.42L140.82 128.20L138.73 126.07L136.74 124.01L134.83 122.03L133.02 120.13L131.30 118.29L129.66 116.52L128.10 114.81L126.61 113.16L125.21 111.57L123.87 110.03L122.61 108.54L121.41 107.10L120.28 105.70L119.21 104.35L118.20 103.03L117.26 101.76L116.37 100.52L115.54 99.31L114.77 98.14L114.04 96.99L113.38 95.88L112.76 94.78L112.19 93.71L111.67 92.66L111.20 91.63L110.78 90.62L110.40 89.62L110.07 88.64L109.78 87.67L109.54 86.71L109.35 85.76L109.20 84.81L109.09 83.87L109.02 82.94L109.00 82.00L109.02 81.06L109.09 80.13L109.20 79.19L109.35 78.24L109.54 77.29L109.78 76.33L110.07 75.36L110.40 74.38L110.78 73.38L111.20 72.37L111.67 71.34L112.19 70.29L112.76 69.22L113.38 68.12L114.04 67.01L114.77 65.86L115.54 64.69L116.37 63.48L117.26 62.24L118.20 60.97L119.21 59.65L120.28 58.30L121.41 56.90L122.61 55.46L123.87 53.97L125.21 52.43L126.61 50.84L128.10 49.19L129.66 47.48L131.30 45.71L133.02 43.87L134.83 41.97L136.74 39.99L138.73 37.93L140.82 35.80L143.02 33.58L145.31 31.28L147.72 28.88L150.24 26.39L152.88 23.80\" class=\"accent\"/><line x1=\"17.00\" y1=\"144.33\" x2=\"153.00\" y2=\"19.67\" class=\"dash\"/><line x1=\"17.00\" y1=\"19.67\" x2=\"153.00\" y2=\"144.33\" class=\"dash\"/><line x1=\"12.00\" y1=\"111.20\" x2=\"168.00\" y2=\"48.80\" class=\"accent\"/><line x1=\"48.00\" y1=\"156.00\" x2=\"122.00\" y2=\"8.00\" class=\"gridline\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">Shallow: 2 points</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Steep: no points</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Asymptote: none</text><text x=\"194\" y=\"91\" text-anchor=\"start\">at finite x</text>"
  ]
 ],
 "Three-dimensional geometry": [
  [
   "Distance to coordinate axes and planes",
   "Coordinate plane distance is one component",
   "math_mg-3d-plane",
   "In projection, PP′ is parallel to z-axis.",
   "What is distance of (x,y,z) to xy-plane?",
   "<line x1=\"76.00\" y1=\"110.00\" x2=\"145.00\" y2=\"137.00\" class=\"\"/><path d=\"M139.94 130.72L145.00 137.00L137.02 138.17\" class=\"\"/><text x=\"148\" y=\"132\" text-anchor=\"start\">x</text><line x1=\"76.00\" y1=\"110.00\" x2=\"142.00\" y2=\"52.80\" class=\"\"/><path d=\"M134.09 54.36L142.00 52.80L139.33 60.41\" class=\"\"/><text x=\"145.0\" y=\"47.8\" text-anchor=\"start\">y</text><line x1=\"76.00\" y1=\"110.00\" x2=\"76.00\" y2=\"22.60\" class=\"\"/><path d=\"M72.00 29.60L76.00 22.60L80.00 29.60\" class=\"\"/><text x=\"79\" y=\"17.60000000000001\" text-anchor=\"start\">z</text><path d=\"M76.00 110.00L122.00 128.00L152.00 102.00L106.00 84.00Z\" class=\"fill-soft\"/><line x1=\"152.00\" y1=\"102.00\" x2=\"152.00\" y2=\"46.80\" class=\"accent\"/><circle cx=\"152.00\" cy=\"46.80\" r=\"3\" class=\"head\"/><text x=\"159\" y=\"42.800000000000004\" text-anchor=\"start\">P</text><circle cx=\"152.00\" cy=\"102.00\" r=\"3\" class=\"head\"/><text x=\"155\" y=\"118\" text-anchor=\"start\">P′</text><text x=\"194\" y=\"28\" text-anchor=\"start\">PP′ parallel z</text><text x=\"194\" y=\"49\" text-anchor=\"start\">P′=(x,y,0)</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Distance = |z|</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Oblique view</text>"
  ],
  [
   "Reflection in coordinate planes and axes",
   "Mirror across xy-plane",
   "math_mg-3d-reflect",
   "The midpoint is in xy-plane; x and y stay fixed.",
   "Which component changes sign?",
   "<line x1=\"76.00\" y1=\"110.00\" x2=\"145.00\" y2=\"137.00\" class=\"\"/><path d=\"M139.94 130.72L145.00 137.00L137.02 138.17\" class=\"\"/><text x=\"148\" y=\"132\" text-anchor=\"start\">x</text><line x1=\"76.00\" y1=\"110.00\" x2=\"142.00\" y2=\"52.80\" class=\"\"/><path d=\"M134.09 54.36L142.00 52.80L139.33 60.41\" class=\"\"/><text x=\"145.0\" y=\"47.8\" text-anchor=\"start\">y</text><line x1=\"76.00\" y1=\"110.00\" x2=\"76.00\" y2=\"22.60\" class=\"\"/><path d=\"M72.00 29.60L76.00 22.60L80.00 29.60\" class=\"\"/><text x=\"79\" y=\"17.60000000000001\" text-anchor=\"start\">z</text><path d=\"M76.00 110.00L131.20 131.60L150.70 114.70L95.50 93.10Z\" class=\"fill-soft\"/><line x1=\"136.10\" y1=\"70.30\" x2=\"136.10\" y2=\"143.90\" class=\"accent\"/><circle cx=\"136.10\" cy=\"70.30\" r=\"3\" class=\"head\"/><text x=\"143.1\" y=\"65.29999999999998\" text-anchor=\"start\">P</text><circle cx=\"136.10\" cy=\"143.90\" r=\"3\" class=\"head\"/><text x=\"143.1\" y=\"155.9\" text-anchor=\"start\">Q</text><circle cx=\"136.10\" cy=\"107.10\" r=\"3\" class=\"head-ink\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">P=(x,y,z)</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Q=(x,y,−z)</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Midpoint on plane</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Oblique view</text>"
  ],
  [
   "Parameter at coordinate-plane intersection",
   "Line intersects z=0 plane",
   "math_mg-3d-lineplane",
   "A crossing occurs exactly when z(t)=0.",
   "If dz=0, what are the two possibilities?",
   "<path d=\"M76.00 110.00L135.80 133.40L170.30 103.50L110.50 80.10Z\" class=\"fill-soft\"/><line x1=\"36.00\" y1=\"37.00\" x2=\"160.00\" y2=\"151.00\" class=\"accent\"/><circle cx=\"114.00\" cy=\"108.71\" r=\"3\" class=\"head\"/><text x=\"101\" y=\"100.71\" text-anchor=\"start\">I</text><text x=\"40\" y=\"30\" text-anchor=\"start\">r(t)</text><text x=\"95\" y=\"131\" text-anchor=\"start\">xy</text><text x=\"194\" y=\"28\" text-anchor=\"start\">At I: z(t)=0</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Solve one equation</text><text x=\"194\" y=\"70\" text-anchor=\"start\">dz = 0: parallel</text><text x=\"194\" y=\"91\" text-anchor=\"start\">or contained</text>"
  ],
  [
   "Line segment length from its parameter interval",
   "Parameter versus actual length",
   "math_mg-3d-length",
   "Equal parameter increments give equal displacement magnitudes.",
   "When does Δt equal physical length?",
   "<line x1=\"18.00\" y1=\"120.00\" x2=\"170.00\" y2=\"42.00\" class=\"accent\"/><path d=\"M161.95 41.64L170.00 42.00L165.60 48.75\" class=\"accent\"/><line x1=\"48.40\" y1=\"104.40\" x2=\"139.60\" y2=\"57.60\" class=\"accent\"/><circle cx=\"48.40\" cy=\"104.40\" r=\"3\" class=\"head\"/><text x=\"36.4\" y=\"96.4\" text-anchor=\"start\">t₁</text><circle cx=\"94.00\" cy=\"81.00\" r=\"3\" class=\"head\"/><text x=\"91\" y=\"73\" text-anchor=\"start\">t₀</text><circle cx=\"139.60\" cy=\"57.60\" r=\"3\" class=\"head\"/><text x=\"144.6\" y=\"69.6\" text-anchor=\"start\">t₂</text><text x=\"194\" y=\"28\" text-anchor=\"start\">r(t)=A+tu</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Length = |Δt||u|</text><text x=\"194\" y=\"70\" text-anchor=\"start\">If |u|=1,</text><text x=\"194\" y=\"91\" text-anchor=\"start\">length = |Δt|</text>"
  ],
  [
   "Line classes: decision sequence",
   "Intersect versus skew",
   "math_mg-3d-classes",
   "Projected crossing alone cannot establish real intersection.",
   "What scalar test distinguishes nonparallel cases?",
   "<line x1=\"17.00\" y1=\"27.00\" x2=\"159.00\" y2=\"73.00\" class=\"\"/><line x1=\"37.00\" y1=\"78.00\" x2=\"139.00\" y2=\"18.00\" class=\"accent\"/><circle cx=\"86.70\" cy=\"49.60\" r=\"3\" class=\"head\"/><text x=\"17\" y=\"17\" text-anchor=\"start\">Intersect</text><line x1=\"17.00\" y1=\"111.00\" x2=\"159.00\" y2=\"157.00\" class=\"\"/><line x1=\"37.00\" y1=\"160.00\" x2=\"139.00\" y2=\"100.00\" class=\"accent\"/><text x=\"17\" y=\"97\" text-anchor=\"start\">Skew (projection)</text><text x=\"194\" y=\"28\" text-anchor=\"start\">First check u×v</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Nonparallel:</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Triple = 0: meet</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Triple ≠ 0: skew</text>"
  ],
  [
   "Reflect a point across a line in space",
   "Foot is the midpoint of reflected points",
   "math_mg-3d-mirror",
   "P and Q are opposite about the line foot F.",
   "What is reflected point in terms of F and P?",
   "<line x1=\"16.00\" y1=\"94.00\" x2=\"173.00\" y2=\"94.00\" class=\"\"/><line x1=\"92.00\" y1=\"22.00\" x2=\"92.00\" y2=\"155.00\" class=\"accent\"/><circle cx=\"92.00\" cy=\"33.00\" r=\"3\" class=\"head\"/><text x=\"100\" y=\"27\" text-anchor=\"start\">P</text><circle cx=\"92.00\" cy=\"94.00\" r=\"3\" class=\"head\"/><text x=\"100\" y=\"88\" text-anchor=\"start\">F</text><circle cx=\"92.00\" cy=\"155.00\" r=\"3\" class=\"head\"/><text x=\"100\" y=\"150\" text-anchor=\"start\">Q</text><path d=\"M92.00 84.00L102.00 84.00L102.00 94.00\" class=\"\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">PF = FQ</text><text x=\"194\" y=\"49\" text-anchor=\"start\">PQ ⟂ line</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Q = 2F − P</text>"
  ],
  [
   "Closest endpoints explicit two-by-two system",
   "Shortest segment between skew lines",
   "math_mg-3d-skew",
   "For x and y direction lines separated in z, the common perpendicular is z-directed.",
   "Which two dot products vanish for the segment?",
   "<line x1=\"16.00\" y1=\"131.00\" x2=\"145.00\" y2=\"155.00\" class=\"\"/><line x1=\"35.00\" y1=\"84.50\" x2=\"174.00\" y2=\"15.00\" class=\"\"/><line x1=\"89.00\" y1=\"144.58\" x2=\"89.00\" y2=\"57.50\" class=\"accent\"/><circle cx=\"89.00\" cy=\"144.58\" r=\"3\" class=\"head\"/><text x=\"96\" y=\"137.58\" text-anchor=\"start\">F</text><circle cx=\"89.00\" cy=\"57.50\" r=\"3\" class=\"head\"/><text x=\"77\" y=\"49.5\" text-anchor=\"start\">G</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Oblique view</text><text x=\"194\" y=\"49\" text-anchor=\"start\">FG ⟂ both</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Dot u = 0</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Dot v = 0</text>"
  ]
 ],
 "Vector algebra": [
  [
   "Dot-product sign and orientation",
   "Acute versus obtuse dot product",
   "math_mg-v-dots",
   "Acute angle positive; obtuse angle negative.",
   "What angle makes dot zero?",
   "<line x1=\"50.00\" y1=\"65.00\" x2=\"117.00\" y2=\"65.00\" class=\"\"/><path d=\"M110.00 61.00L117.00 65.00L110.00 69.00\" class=\"\"/><line x1=\"50.00\" y1=\"65.00\" x2=\"93.00\" y2=\"27.00\" class=\"accent\"/><path d=\"M85.11 28.64L93.00 27.00L90.40 34.63\" class=\"accent\"/><text x=\"18\" y=\"18\" text-anchor=\"start\">Acute</text><line x1=\"90.00\" y1=\"141.00\" x2=\"157.00\" y2=\"141.00\" class=\"\"/><path d=\"M150.00 137.00L157.00 141.00L150.00 145.00\" class=\"\"/><line x1=\"90.00\" y1=\"141.00\" x2=\"38.00\" y2=\"102.00\" class=\"accent\"/><path d=\"M41.20 109.40L38.00 102.00L46.00 103.00\" class=\"accent\"/><text x=\"18\" y=\"92\" text-anchor=\"start\">Obtuse</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Acute: a·b &gt; 0</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Obtuse: a·b &lt; 0</text><text x=\"194\" y=\"70\" text-anchor=\"start\">90°: a·b = 0</text>"
  ],
  [
   "Orthogonal decomposition of a vector",
   "Projection and perpendicular remainder",
   "math_mg-v-proj",
   "a is sum of a_parallel and a_perp.",
   "Which component dot b is zero?",
   "<line x1=\"24.00\" y1=\"128.00\" x2=\"149.00\" y2=\"128.00\" class=\"\"/><path d=\"M142.00 124.00L149.00 128.00L142.00 132.00\" class=\"\"/><line x1=\"24.00\" y1=\"128.00\" x2=\"115.00\" y2=\"33.00\" class=\"accent\"/><path d=\"M107.27 35.29L115.00 33.00L113.05 40.82\" class=\"accent\"/><line x1=\"24.00\" y1=\"128.00\" x2=\"115.00\" y2=\"128.00\" class=\"accent\"/><path d=\"M108.00 124.00L115.00 128.00L108.00 132.00\" class=\"accent\"/><line x1=\"115.00\" y1=\"128.00\" x2=\"115.00\" y2=\"33.00\" class=\"dash\"/><path d=\"M111.00 40.00L115.00 33.00L119.00 40.00\" class=\"dash\"/><path d=\"M105.00 128.00L105.00 118.00L115.00 118.00\" class=\"\"/><text x=\"154\" y=\"128\" text-anchor=\"start\">b</text><text x=\"118\" y=\"30\" text-anchor=\"start\">a</text><text x=\"66\" y=\"145\" text-anchor=\"start\">parallel</text><text x=\"122\" y=\"85\" text-anchor=\"start\">perp.</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Parallel part</text><text x=\"194\" y=\"49\" text-anchor=\"start\">along b</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Perpendicular part</text><text x=\"194\" y=\"91\" text-anchor=\"start\">dot b = 0</text>"
  ],
  [
   "Triangle inequality for vector lengths",
   "Resultant of nonparallel sides",
   "math_mg-v-triangle",
   "Diagonal/direct path is shorter than sum of side lengths.",
   "When does the upper inequality become equality?",
   "<line x1=\"24.00\" y1=\"130.00\" x2=\"95.00\" y2=\"130.00\" class=\"\"/><path d=\"M88.00 126.00L95.00 130.00L88.00 134.00\" class=\"\"/><line x1=\"95.00\" y1=\"130.00\" x2=\"149.00\" y2=\"32.00\" class=\"\"/><path d=\"M142.12 36.20L149.00 32.00L149.13 40.06\" class=\"\"/><line x1=\"24.00\" y1=\"130.00\" x2=\"149.00\" y2=\"32.00\" class=\"accent\"/><path d=\"M141.02 33.17L149.00 32.00L145.96 39.47\" class=\"accent\"/><text x=\"56\" y=\"145\" text-anchor=\"start\">a</text><text x=\"135\" y=\"89\" text-anchor=\"start\">b</text><text x=\"52\" y=\"79\" text-anchor=\"start\">a+b</text><text x=\"194\" y=\"28\" text-anchor=\"start\">|a+b| ≤ |a|+|b|</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Equality if same</text><text x=\"194\" y=\"70\" text-anchor=\"start\">direction (nonzero)</text>"
  ],
  [
   "Cross product component sign cycle",
   "Cyclic basis multiplication",
   "math_mg-v-cycle",
   "i→j→k→i yields positive basis vector.",
   "What is j×i?",
   "<circle cx=\"88.00\" cy=\"83.00\" r=\"56\" class=\"dash\"/><text x=\"88\" y=\"25\" text-anchor=\"middle\">i</text><text x=\"138\" y=\"122\" text-anchor=\"middle\">j</text><text x=\"38\" y=\"122\" text-anchor=\"middle\">k</text><line x1=\"103.00\" y1=\"38.00\" x2=\"134.00\" y2=\"101.00\" class=\"accent\"/><path d=\"M134.50 92.95L134.00 101.00L127.32 96.49\" class=\"accent\"/><line x1=\"116.00\" y1=\"116.00\" x2=\"56.00\" y2=\"116.00\" class=\"accent\"/><path d=\"M63.00 120.00L56.00 116.00L63.00 112.00\" class=\"accent\"/><line x1=\"42.00\" y1=\"102.00\" x2=\"74.00\" y2=\"38.00\" class=\"accent\"/><path d=\"M67.29 42.47L74.00 38.00L74.45 46.05\" class=\"accent\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">i × j = k</text><text x=\"194\" y=\"49\" text-anchor=\"start\">j × k = i</text><text x=\"194\" y=\"70\" text-anchor=\"start\">k × i = j</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Reverse: minus</text>"
  ],
  [
   "Area from diagonal vectors",
   "Diagonals of a parallelogram",
   "math_mg-v-diags",
   "Area equals half the diagonal cross magnitude.",
   "Why is the factor 1/2 necessary?",
   "<path d=\"M17.00 129.00L125.00 129.00L164.00 31.00L56.00 31.00Z\" class=\"fill-soft\"/><line x1=\"17.00\" y1=\"129.00\" x2=\"164.00\" y2=\"31.00\" class=\"accent\"/><line x1=\"125.00\" y1=\"129.00\" x2=\"56.00\" y2=\"31.00\" class=\"accent\"/><text x=\"121\" y=\"49\" text-anchor=\"start\">d₁</text><text x=\"46\" y=\"52\" text-anchor=\"start\">d₂</text><text x=\"194\" y=\"28\" text-anchor=\"start\">d₁ = a+b</text><text x=\"194\" y=\"49\" text-anchor=\"start\">d₂ = a−b</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Area = ½ |d₁×d₂|</text>"
  ],
  [
   "Volume as base times perpendicular height",
   "Triple product gives volume",
   "math_mg-v-height",
   "Height is normal distance above base, not edge length.",
   "What divides the triple product to give height?",
   "<path d=\"M25.00 138.00L115.00 138.00L157.00 100.00L67.00 100.00Z\" class=\"fill-soft\"/><path d=\"M42.00 58.00L132.00 58.00L174.00 20.00L84.00 20.00Z\" class=\"fill-soft\"/><line x1=\"25.00\" y1=\"138.00\" x2=\"42.00\" y2=\"58.00\" class=\"\"/><line x1=\"115.00\" y1=\"138.00\" x2=\"132.00\" y2=\"58.00\" class=\"\"/><line x1=\"157.00\" y1=\"100.00\" x2=\"174.00\" y2=\"20.00\" class=\"\"/><line x1=\"67.00\" y1=\"100.00\" x2=\"84.00\" y2=\"20.00\" class=\"\"/><line x1=\"84.00\" y1=\"100.00\" x2=\"84.00\" y2=\"20.00\" class=\"accent-dash\"/><text x=\"91\" y=\"79\" text-anchor=\"start\">h</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Base = |b×c|</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Height normal</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Volume = base·h</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Oblique view</text>"
  ],
  [
   "Unit bisector length and degenerate case",
   "Sum of two unit vectors bisects angle",
   "math_mg-v-bis",
   "Equal lengths are crucial before adding.",
   "What happens when the unit vectors are opposite?",
   "<line x1=\"16.00\" y1=\"132.00\" x2=\"108.00\" y2=\"132.00\" class=\"\"/><path d=\"M101.00 128.00L108.00 132.00L101.00 136.00\" class=\"\"/><line x1=\"16.00\" y1=\"132.00\" x2=\"62.00\" y2=\"52.33\" class=\"\"/><path d=\"M55.04 56.39L62.00 52.33L61.96 60.39\" class=\"\"/><line x1=\"16.00\" y1=\"132.00\" x2=\"154.00\" y2=\"52.33\" class=\"accent\"/><path d=\"M145.94 52.37L154.00 52.33L149.94 59.29\" class=\"accent\"/><line x1=\"108.00\" y1=\"132.00\" x2=\"154.00\" y2=\"52.33\" class=\"dash\"/><line x1=\"62.00\" y1=\"52.33\" x2=\"154.00\" y2=\"52.33\" class=\"dash\"/><text x=\"95\" y=\"149\" text-anchor=\"start\">â</text><text x=\"54\" y=\"43\" text-anchor=\"start\">b̂</text><text x=\"194\" y=\"28\" text-anchor=\"start\">â + b̂</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Internal bisector</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Equal lengths</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Opposite ⇒ sum 0</text>"
  ]
 ],
 "Statistics": [
  [
   "Mean as balancing point",
   "Mean balances signed deviations",
   "math_mg-s-balance",
   "Observations 1,2,6 balance at mean 3.",
   "Why does the signed-deviation sum vanish?",
   "<line x1=\"16.00\" y1=\"105.00\" x2=\"174.00\" y2=\"105.00\" class=\"\"/><circle cx=\"35.00\" cy=\"105.00\" r=\"3\" class=\"head\"/><circle cx=\"59.00\" cy=\"105.00\" r=\"3\" class=\"head\"/><circle cx=\"155.00\" cy=\"105.00\" r=\"3\" class=\"head\"/><path d=\"M83.00 105.00L73.00 130.00L93.00 130.00Z\" class=\"fill-warn\"/><text x=\"35\" y=\"92\" text-anchor=\"middle\">1</text><text x=\"59\" y=\"92\" text-anchor=\"middle\">2</text><text x=\"83\" y=\"92\" text-anchor=\"middle\">3</text><text x=\"155\" y=\"92\" text-anchor=\"middle\">6</text><line x1=\"35.00\" y1=\"64.00\" x2=\"83.00\" y2=\"64.00\" class=\"dash\"/><line x1=\"59.00\" y1=\"43.00\" x2=\"83.00\" y2=\"43.00\" class=\"dash\"/><line x1=\"83.00\" y1=\"64.00\" x2=\"155.00\" y2=\"64.00\" class=\"accent\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">Mean = 3</text><text x=\"194\" y=\"49\" text-anchor=\"start\">−2 −1 +3 = 0</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Balance signed</text><text x=\"194\" y=\"91\" text-anchor=\"start\">distances</text>"
  ],
  [
   "Mean of arithmetic progression observations",
   "Evenly spaced AP deviations",
   "math_mg-s-ap",
   "Symmetric deviations use common step d.",
   "How does variance scale when d doubles?",
   "<line x1=\"15.00\" y1=\"89.00\" x2=\"173.00\" y2=\"89.00\" class=\"\"/><circle cx=\"30.00\" cy=\"89.00\" r=\"3\" class=\"head\"/><text x=\"30\" y=\"113\" text-anchor=\"middle\">-2d</text><circle cx=\"60.00\" cy=\"89.00\" r=\"3\" class=\"head\"/><text x=\"60\" y=\"113\" text-anchor=\"middle\">-1d</text><circle cx=\"90.00\" cy=\"89.00\" r=\"3\" class=\"head\"/><text x=\"90\" y=\"113\" text-anchor=\"middle\">0</text><circle cx=\"120.00\" cy=\"89.00\" r=\"3\" class=\"head\"/><text x=\"120\" y=\"113\" text-anchor=\"middle\">1d</text><circle cx=\"150.00\" cy=\"89.00\" r=\"3\" class=\"head\"/><text x=\"150\" y=\"113\" text-anchor=\"middle\">2d</text><line x1=\"90.00\" y1=\"29.00\" x2=\"90.00\" y2=\"78.00\" class=\"accent-dash\"/><text x=\"90\" y=\"19\" text-anchor=\"middle\">mean</text><text x=\"194\" y=\"28\" text-anchor=\"start\">n = 5</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Deviations ±2d,</text><text x=\"194\" y=\"70\" text-anchor=\"start\">±d, 0</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Var = 2d²</text>"
  ],
  [
   "Minimum squared deviation at mean",
   "Squared deviation cost is convex",
   "math_mg-s-squarecost",
   "The quadratic cost has unique minimum at the mean.",
   "Where does derivative vanish?",
   "<line x1=\"15.00\" y1=\"137.00\" x2=\"174.00\" y2=\"137.00\" class=\"\"/><path d=\"M167.00 133.00L174.00 137.00L167.00 141.00\" class=\"\"/><line x1=\"20.00\" y1=\"146.00\" x2=\"20.00\" y2=\"11.00\" class=\"\"/><path d=\"M16.00 18.00L20.00 11.00L24.00 18.00\" class=\"\"/><path d=\"M25.00 25.00L26.62 29.69L28.25 34.26L29.88 38.72L31.50 43.05L33.12 47.27L34.75 51.36L36.38 55.34L38.00 59.20L39.62 62.94L41.25 66.56L42.88 70.07L44.50 73.45L46.12 76.72L47.75 79.86L49.38 82.89L51.00 85.80L52.62 88.59L54.25 91.26L55.88 93.82L57.50 96.25L59.12 98.57L60.75 100.76L62.38 102.84L64.00 104.80L65.62 106.64L67.25 108.36L68.88 109.97L70.50 111.45L72.12 112.82L73.75 114.06L75.38 115.19L77.00 116.20L78.62 117.09L80.25 117.86L81.88 118.52L83.50 119.05L85.12 119.47L86.75 119.76L88.38 119.94L90.00 120.00L91.62 119.94L93.25 119.76L94.88 119.47L96.50 119.05L98.12 118.52L99.75 117.86L101.38 117.09L103.00 116.20L104.62 115.19L106.25 114.06L107.88 112.82L109.50 111.45L111.12 109.97L112.75 108.36L114.38 106.64L116.00 104.80L117.62 102.84L119.25 100.76L120.88 98.57L122.50 96.25L124.12 93.82L125.75 91.26L127.38 88.59L129.00 85.80L130.62 82.89L132.25 79.86L133.88 76.72L135.50 73.45L137.12 70.07L138.75 66.56L140.38 62.94L142.00 59.20L143.62 55.34L145.25 51.36L146.88 47.27L148.50 43.05L150.12 38.72L151.75 34.26L153.38 29.69L155.00 25.00\" class=\"accent\"/><line x1=\"90.00\" y1=\"120.00\" x2=\"90.00\" y2=\"137.00\" class=\"dash\"/><circle cx=\"90.00\" cy=\"120.00\" r=\"3\" class=\"head\"/><text x=\"96\" y=\"112\" text-anchor=\"start\">min</text><text x=\"90\" y=\"151\" text-anchor=\"middle\">mean</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Cost = Σf(x−A)²</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Unique minimum</text><text x=\"194\" y=\"70\" text-anchor=\"start\">at A = mean</text>"
  ],
  [
   "Minimum absolute deviation at median",
   "Flat minimum for even observations",
   "math_mg-s-abscost",
   "Data 1,3,7,11: cost is flat from 3 to 7.",
   "Why need not minimizer equal 5?",
   "<line x1=\"16.00\" y1=\"145.00\" x2=\"174.00\" y2=\"145.00\" class=\"\"/><line x1=\"16.00\" y1=\"145.00\" x2=\"16.00\" y2=\"12.00\" class=\"\"/><path d=\"M20.00 57.00L32.50 73.00L57.50 89.00L107.50 89.00L157.50 57.00L170.00 41.00\" class=\"accent\"/><line x1=\"57.50\" y1=\"89.00\" x2=\"57.50\" y2=\"145.00\" class=\"dash\"/><line x1=\"107.50\" y1=\"89.00\" x2=\"107.50\" y2=\"145.00\" class=\"dash\"/><text x=\"57.5\" y=\"159\" text-anchor=\"middle\">3</text><text x=\"107.5\" y=\"159\" text-anchor=\"middle\">7</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Cost = Σ|xi−A|</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Flat interval</text><text x=\"194\" y=\"70\" text-anchor=\"start\">A in [3,7]</text><text x=\"194\" y=\"91\" text-anchor=\"start\">All minimize</text>"
  ],
  [
   "Two-group cross term for pooled variance",
   "Between-group spread adds variance",
   "math_mg-s-pooled",
   "Two constant-valued groups at different means have nonzero combined variance.",
   "Can both group variances be zero but combined variance nonzero?",
   "<line x1=\"12.00\" y1=\"125.00\" x2=\"174.00\" y2=\"125.00\" class=\"\"/><circle cx=\"43.00\" cy=\"112.00\" r=\"3\" class=\"head-ink\"/><circle cx=\"142.00\" cy=\"112.00\" r=\"3\" class=\"head\"/><circle cx=\"43.00\" cy=\"97.00\" r=\"3\" class=\"head-ink\"/><circle cx=\"142.00\" cy=\"97.00\" r=\"3\" class=\"head\"/><circle cx=\"43.00\" cy=\"82.00\" r=\"3\" class=\"head-ink\"/><circle cx=\"142.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><circle cx=\"43.00\" cy=\"67.00\" r=\"3\" class=\"head-ink\"/><circle cx=\"142.00\" cy=\"67.00\" r=\"3\" class=\"head\"/><circle cx=\"43.00\" cy=\"52.00\" r=\"3\" class=\"head-ink\"/><circle cx=\"142.00\" cy=\"52.00\" r=\"3\" class=\"head\"/><line x1=\"92.50\" y1=\"35.00\" x2=\"92.50\" y2=\"128.00\" class=\"accent-dash\"/><text x=\"43\" y=\"141\" text-anchor=\"middle\">2</text><text x=\"92.5\" y=\"141\" text-anchor=\"middle\">4</text><text x=\"142\" y=\"141\" text-anchor=\"middle\">6</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Group means 2,6</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Overall mean 4</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Within = 0</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Between = 4</text>"
  ],
  [
   "Class boundaries and cumulative frequency",
   "Read a cumulative-frequency curve",
   "math_mg-s-ogive",
   "Median corresponds to N/2 on continuous ogive (linear interpolation).",
   "Where do you project from cumulative frequency N/2?",
   "<line x1=\"21.00\" y1=\"143.00\" x2=\"174.00\" y2=\"143.00\" class=\"\"/><path d=\"M167.00 139.00L174.00 143.00L167.00 147.00\" class=\"\"/><line x1=\"21.00\" y1=\"143.00\" x2=\"21.00\" y2=\"12.00\" class=\"\"/><path d=\"M17.00 19.00L21.00 12.00L25.00 19.00\" class=\"\"/><path d=\"M21.00 143.00L60.00 115.00L101.00 65.00L137.00 32.00L171.00 18.00\" class=\"accent\"/><line x1=\"21.00\" y1=\"80.50\" x2=\"88.29\" y2=\"80.50\" class=\"dash\"/><line x1=\"88.29\" y1=\"80.50\" x2=\"88.29\" y2=\"143.00\" class=\"dash\"/><text x=\"25\" y=\"74\" text-anchor=\"start\">N/2</text><text x=\"88\" y=\"158\" text-anchor=\"middle\">median</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Cumulative count</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Horizontal at N/2</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Drop to data axis</text>"
  ],
  [
   "Histogram: unequal class widths",
   "Density, not frequency, is height",
   "math_mg-s-hist",
   "Width ratio 1:2, frequency ratio 12:20.",
   "Which rectangle is taller and which has larger area?",
   "<line x1=\"23.00\" y1=\"140.00\" x2=\"176.00\" y2=\"140.00\" class=\"\"/><line x1=\"23.00\" y1=\"140.00\" x2=\"23.00\" y2=\"15.00\" class=\"\"/><rect x=\"23\" y=\"32\" width=\"48\" height=\"108\" class=\"fill-warn\"/><rect x=\"71\" y=\"50\" width=\"96\" height=\"90\" class=\"fill-soft\"/><text x=\"47\" y=\"26\" text-anchor=\"middle\">1.2</text><text x=\"119\" y=\"44\" text-anchor=\"middle\">1</text><text x=\"23\" y=\"155\" text-anchor=\"middle\">0</text><text x=\"71\" y=\"155\" text-anchor=\"middle\">10</text><text x=\"167\" y=\"155\" text-anchor=\"middle\">30</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Density f/width</text><text x=\"194\" y=\"49\" text-anchor=\"start\">First: f=12</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Second: f=20</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Area = frequency</text>"
  ],
  [
   "Grouped median and modal-class information loss",
   "Identical grouped frequencies do not fix the median",
   "math_qa-grouped-median",
   "Both samples have class counts 4 and 4, but actual positions within classes differ.",
   "Can grouped frequencies determine all exact order statistics?",
   "<text x=\"170\" y=\"18\" text-anchor=\"middle\">Same four counts in each class</text><line x1=\"34\" y1=\"42\" x2=\"306\" y2=\"42\" class=\"\"/><line x1=\"34\" y1=\"96\" x2=\"306\" y2=\"96\" class=\"\"/><line x1=\"170\" y1=\"35\" x2=\"170\" y2=\"122\" class=\"dash\"/><text x=\"99\" y=\"34\" text-anchor=\"middle\">[0, 10)</text><text x=\"237\" y=\"34\" text-anchor=\"middle\">[10, 20)</text><text x=\"18\" y=\"66\" text-anchor=\"middle\">A</text><circle cx=\"47.6\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"61.2\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"74.8\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"88.4\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"183.6\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"197.2\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"210.79999999999998\" cy=\"62\" r=\"3\" class=\"head-ink\"/><circle cx=\"224.4\" cy=\"62\" r=\"3\" class=\"head-ink\"/><text x=\"18\" y=\"115\" text-anchor=\"middle\">B</text><circle cx=\"115.6\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"129.2\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"142.8\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"156.39999999999998\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"251.6\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"265.2\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"278.79999999999995\" cy=\"111\" r=\"3\" class=\"head-ink\"/><circle cx=\"292.4\" cy=\"111\" r=\"3\" class=\"head-ink\"/><text x=\"170\" y=\"147\" text-anchor=\"middle\">Raw medians: A = 7.5, B = 12.5</text>"
  ]
 ],
 "Probability & random variables": [
  [
   "Exactly one of two events",
   "Exactly one is the non-overlap portion",
   "math_mg-p-xor",
   "Shaded crescents only, intersection unshaded.",
   "Which term is subtracted twice?",
   "<circle cx=\"62.00\" cy=\"82.00\" r=\"44\" class=\"fill-warn\"/><circle cx=\"118.00\" cy=\"82.00\" r=\"44\" class=\"fill-warn\"/><path d=\"M90.00 48.06L90.00 48.06L91.47 49.32L92.88 50.65L94.23 52.04L95.52 53.49L96.74 55.00L97.89 56.55L98.98 58.16L99.99 59.81L100.93 61.50L101.80 63.24L102.59 65.01L103.30 66.81L103.92 68.65L104.47 70.51L104.94 72.39L105.32 74.29L105.62 76.20L105.83 78.13L105.96 80.06L106.00 82.00L105.96 83.94L105.83 85.87L105.62 87.80L105.32 89.71L104.94 91.61L104.47 93.49L103.92 95.35L103.30 97.19L102.59 98.99L101.80 100.76L100.93 102.50L99.99 104.19L98.98 105.84L97.89 107.45L96.74 109.00L95.52 110.51L94.23 111.96L92.88 113.35L91.47 114.68L90.00 115.94L90.00 115.94L88.53 114.68L87.12 113.35L85.77 111.96L84.48 110.51L83.26 109.00L82.11 107.45L81.02 105.84L80.01 104.19L79.07 102.50L78.20 100.76L77.41 98.99L76.70 97.19L76.08 95.35L75.53 93.49L75.06 91.61L74.68 89.71L74.38 87.80L74.17 85.87L74.04 83.94L74.00 82.00L74.04 80.06L74.17 78.13L74.38 76.20L74.68 74.29L75.06 72.39L75.53 70.51L76.08 68.65L76.70 66.81L77.41 65.01L78.20 63.24L79.07 61.50L80.01 59.81L81.02 58.16L82.11 56.55L83.26 55.00L84.48 53.49L85.77 52.04L87.12 50.65L88.53 49.32L90.00 48.06Z\" style=\"fill:var(--study-bg)\"/><text x=\"48\" y=\"81\" text-anchor=\"start\">A</text><text x=\"127\" y=\"81\" text-anchor=\"start\">B</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Crescents only</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Exclude overlap</text><text x=\"194\" y=\"70\" text-anchor=\"start\">P(A)+P(B)</text><text x=\"194\" y=\"91\" text-anchor=\"start\">−2P(A∩B)</text>"
  ],
  [
   "Conditional probability of complements",
   "Inside B becomes new sample space",
   "math_mg-p-cond",
   "Condition B restricts attention to right circle; A∩B and B∖A partition it.",
   "What sums to 1 when conditioned on B?",
   "<circle cx=\"63.00\" cy=\"83.00\" r=\"45\" class=\"\"/><circle cx=\"115.00\" cy=\"83.00\" r=\"45\" class=\"fill-warn\"/><text x=\"46\" y=\"81\" text-anchor=\"start\">A</text><text x=\"126\" y=\"81\" text-anchor=\"start\">B</text><text x=\"89\" y=\"101\" text-anchor=\"middle\">∩</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Condition on B</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Ignore outside B</text><text x=\"194\" y=\"70\" text-anchor=\"start\">A∩B versus B∖A</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Probabilities sum 1</text>"
  ],
  [
   "Feasibility bounds on intersection",
   "Overlap has a lower bound",
   "math_mg-p-bound",
   "If probabilities sum to more than 1, overlap is unavoidable.",
   "What lower bound applies to P(A∩B)?",
   "<rect x=\"16\" y=\"38\" width=\"154\" height=\"81\" class=\"\"/><rect x=\"16\" y=\"38\" width=\"123.2\" height=\"81\" class=\"fill-soft\"/><rect x=\"62.2\" y=\"38\" width=\"107.8\" height=\"81\" class=\"fill-warn\"/><line x1=\"62.20\" y1=\"38.00\" x2=\"62.20\" y2=\"119.00\" class=\"accent\"/><line x1=\"139.20\" y1=\"38.00\" x2=\"139.20\" y2=\"119.00\" class=\"accent\"/><text x=\"39\" y=\"79\" text-anchor=\"middle\">A</text><text x=\"102\" y=\"79\" text-anchor=\"middle\">Both</text><text x=\"155\" y=\"79\" text-anchor=\"middle\">B</text><text x=\"194\" y=\"28\" text-anchor=\"start\">A covers 0.8</text><text x=\"194\" y=\"49\" text-anchor=\"start\">B covers 0.7</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Overlap at least</text><text x=\"194\" y=\"91\" text-anchor=\"start\">0.8+0.7−1=0.5</text>"
  ],
  [
   "Partition into four elementary event regions",
   "Four-cell probability table",
   "math_mg-p-table",
   "Each cell is a disjoint event and all cells sum to 1.",
   "Which cell represents neither event?",
   "<rect x=\"47\" y=\"38\" width=\"120\" height=\"112\" class=\"\"/><line x1=\"107.00\" y1=\"38.00\" x2=\"107.00\" y2=\"150.00\" class=\"\"/><line x1=\"47.00\" y1=\"94.00\" x2=\"167.00\" y2=\"94.00\" class=\"\"/><text x=\"77\" y=\"30\" text-anchor=\"middle\">B</text><text x=\"137\" y=\"30\" text-anchor=\"middle\">Bᶜ</text><text x=\"35\" y=\"70\" text-anchor=\"end\">A</text><text x=\"35\" y=\"125\" text-anchor=\"end\">Aᶜ</text><text x=\"77\" y=\"71\" text-anchor=\"middle\">p₁₁</text><text x=\"137\" y=\"71\" text-anchor=\"middle\">p₁₀</text><text x=\"77\" y=\"126\" text-anchor=\"middle\">p₀₁</text><text x=\"137\" y=\"126\" text-anchor=\"middle\">p₀₀</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Rows: A / not A</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Cols: B / not B</text><text x=\"194\" y=\"70\" text-anchor=\"start\">p₀₀ = neither</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Sum cells = 1</text>"
  ],
  [
   "Bayes posterior odds shortcut",
   "Branch weights before conditioning",
   "math_mg-p-bayes",
   "Red weights are products of prior and likelihood, then normalised.",
   "What is Bag 1 posterior after observing red?",
   "<circle cx=\"18.00\" cy=\"82.00\" r=\"3\" class=\"head\"/><text x=\"18\" y=\"82\" text-anchor=\"start\"></text><line x1=\"18.00\" y1=\"82.00\" x2=\"78.00\" y2=\"40.00\" class=\"\"/><line x1=\"18.00\" y1=\"82.00\" x2=\"78.00\" y2=\"125.00\" class=\"\"/><circle cx=\"78.00\" cy=\"40.00\" r=\"3\" class=\"head\"/><text x=\"74\" y=\"33\" text-anchor=\"start\">B₁</text><circle cx=\"78.00\" cy=\"125.00\" r=\"3\" class=\"head\"/><text x=\"74\" y=\"142\" text-anchor=\"start\">B₂</text><line x1=\"78.00\" y1=\"40.00\" x2=\"167.00\" y2=\"40.00\" class=\"accent\"/><line x1=\"78.00\" y1=\"125.00\" x2=\"167.00\" y2=\"125.00\" class=\"accent\"/><text x=\"22\" y=\"42\" text-anchor=\"start\">1/3</text><text x=\"22\" y=\"134\" text-anchor=\"start\">2/3</text><text x=\"102\" y=\"32\" text-anchor=\"start\">3/4</text><text x=\"102\" y=\"117\" text-anchor=\"start\">1/4</text><text x=\"164\" y=\"55\" text-anchor=\"middle\">R</text><text x=\"164\" y=\"141\" text-anchor=\"middle\">R</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Red weights</text><text x=\"194\" y=\"49\" text-anchor=\"start\">1/4 and 1/6</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Normalize:</text><text x=\"194\" y=\"91\" text-anchor=\"start\">(1/4)/(5/12)</text><text x=\"194\" y=\"112\" text-anchor=\"start\">Posterior = 3/5</text>"
  ],
  [
   "Sampling without replacement dependence",
   "First draw changes future composition",
   "math_mg-p-urn",
   "Two successes and three failures initially; after success one success and three failures remain.",
   "What is second-draw success probability given first success?",
   "<rect x=\"13\" y=\"31\" width=\"72\" height=\"113\" class=\"\"/><rect x=\"103\" y=\"31\" width=\"72\" height=\"113\" class=\"\"/><circle cx=\"33.00\" cy=\"57.00\" r=\"8\" class=\"fill-warn\"/><circle cx=\"65.00\" cy=\"57.00\" r=\"8\" class=\"fill-warn\"/><circle cx=\"33.00\" cy=\"91.00\" r=\"8\" class=\"fill-soft\"/><circle cx=\"65.00\" cy=\"91.00\" r=\"8\" class=\"fill-soft\"/><circle cx=\"33.00\" cy=\"122.00\" r=\"8\" class=\"fill-soft\"/><circle cx=\"123.00\" cy=\"57.00\" r=\"8\" class=\"fill-warn\"/><circle cx=\"155.00\" cy=\"57.00\" r=\"8\" class=\"fill-soft\"/><circle cx=\"123.00\" cy=\"91.00\" r=\"8\" class=\"fill-soft\"/><circle cx=\"155.00\" cy=\"91.00\" r=\"8\" class=\"fill-soft\"/><line x1=\"85.00\" y1=\"84.00\" x2=\"103.00\" y2=\"84.00\" class=\"accent\"/><path d=\"M96.00 80.00L103.00 84.00L96.00 88.00\" class=\"accent\"/><text x=\"194\" y=\"28\" text-anchor=\"start\">Start: 2 S, 3 F</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Remove success</text><text x=\"194\" y=\"70\" text-anchor=\"start\">Now 1 S, 3 F</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Next success 1/4</text>"
  ],
  [
   "Expected value versus probability of an outcome",
   "A fair die has no face with its own mean",
   "math_mg-p-expect",
   "All six outcomes equiprobable; mean lies midway between 3 and 4.",
   "Can expected value be impossible as a single outcome?",
   "<line x1=\"14.00\" y1=\"125.00\" x2=\"173.00\" y2=\"125.00\" class=\"\"/><rect x=\"19\" y=\"48\" width=\"14\" height=\"77\" class=\"fill-soft\"/><text x=\"26\" y=\"141\" text-anchor=\"middle\">1</text><rect x=\"44\" y=\"48\" width=\"14\" height=\"77\" class=\"fill-soft\"/><text x=\"51\" y=\"141\" text-anchor=\"middle\">2</text><rect x=\"69\" y=\"48\" width=\"14\" height=\"77\" class=\"fill-soft\"/><text x=\"76\" y=\"141\" text-anchor=\"middle\">3</text><rect x=\"94\" y=\"48\" width=\"14\" height=\"77\" class=\"fill-soft\"/><text x=\"101\" y=\"141\" text-anchor=\"middle\">4</text><rect x=\"119\" y=\"48\" width=\"14\" height=\"77\" class=\"fill-soft\"/><text x=\"126\" y=\"141\" text-anchor=\"middle\">5</text><rect x=\"144\" y=\"48\" width=\"14\" height=\"77\" class=\"fill-soft\"/><text x=\"151\" y=\"141\" text-anchor=\"middle\">6</text><line x1=\"88.50\" y1=\"27.00\" x2=\"88.50\" y2=\"125.00\" class=\"accent-dash\"/><text x=\"88.5\" y=\"19\" text-anchor=\"middle\">mean 3.5</text><text x=\"194\" y=\"28\" text-anchor=\"start\">Fair die</text><text x=\"194\" y=\"49\" text-anchor=\"start\">Each P = 1/6</text><text x=\"194\" y=\"70\" text-anchor=\"start\">E[X] = 3.5</text><text x=\"194\" y=\"91\" text-anchor=\"start\">Not on a face</text>"
  ]
 ]
};
const mathematicsRebuild = {
 "Sets and relations": "Sets mein 0–1 membership imagine karo: union = OR, intersection = AND, complement = NOT. Counting mein Venn regions ko disjoint karo; relations mein ordered-pair grid draw karo aur diagonal, mirror pairs, chains check karo.",
 "Functions and composition": "Input se output tak arrows banao. Inverse ke liye output se input solve karo; composition ko right-to-left undo karo. Koi intermediate input restricted ho toh usko final answer se bhi exclude karo.",
 "Complex numbers": "z = x + iy ko Argand point samjho. Modulus = distance, argument = direction, multiplication = scale + rotation. Real/imaginary parts compare karne se pehle conjugate ya geometry try karo.",
 "Quadratic equations": "Vertex se rebuild karo: complete the square, roots ka midpoint aur product use karo. Root location mein graph draw karke boundary signs aur vertex position verify karo. Leading coefficient zero ka case first.",
 "Matrices and determinants": "Shapes pehle likho. Matrix products row · column se banao; determinant mein zeros create karo, row-swap sign track karo. Inverse formula bhool jao toh AX = I ke columns solve karo.",
 "Permutations and combinations": "Choose vs arrange decide karo. Slots fill karo, restrictions ko pehle handle karo, indistinguishable objects ke overcount ko divide karo. At least one mein complement aksar shorter hota hai.",
 "Binomial theorem": "Expansion mein har factor se ek term choose hota hai. r factors second term select karenge ⇒ coefficient nCr. Required power ko linear equation mein set karo aur integer index check karo.",
 "Sequences and series": "AP mein difference, GP mein ratio test karo. Sum ka formula bhool jao toh AP ko reverse add karo; GP ko ratio se multiply karke subtract karo. Partial sum se aₙ = Sₙ − Sₙ₋₁, first term separately.",
 "Real functions and graphs": "Parent graph draw karo. Horizontal transformation inside, vertical transformation outside; domain restrictions pehle. Range ke liye y = f(x) solve karke valid real x ka existence dekho.",
 "Limits and continuity": "Direct substitution first. 0/0 mein factor/rationalise; oscillation mein bound; variable powers mein log; trig near zero mein standard limits. Left/right limits equal hona continuity ka sirf ek part hai—actual value bhi match karo.",
 "Differentiation": "Outer operation identify karo: chain, product, quotient, log. Implicit equation mein y ko x ka function treat karo. Nondifferentiable point par formula nahi, difference quotient ke one-sided limits lo.",
 "Applications of derivatives": "Constraint se objective ko one variable mein reduce karo. Feasible interval likho, critical points aur endpoints check karo. Derivative sign change se extrema confirm karo; second derivative zero inconclusive hai.",
 "Standard antiderivatives": "Primitive bhool jao toh derivative table reverse read karo. Denominator ke derivative, square-root derivative, inverse-trig pattern identify karo. Candidate ko differentiate karke coefficient aur sign verify karo.",
 "Integration techniques": "Inner derivative present? Substitution. Product with one factor simplifying on differentiation? Parts. Rational integrand? Divide then partial fractions. Trig powers? Odd/even powers aur identities test karo.",
 "Definite integrals and area": "Interval draw karo. x ↔ a+b−x symmetry, even/odd, periodic shift test karo. Area mein intersection se split karo aur upper−lower (ya right−left) integrate karo; signed integral ko geometric area mat samjho.",
 "Differential equations": "DE ko classify karo: separable, homogeneous y/x, ya linear y′+Py=Q. Linear mein integrating factor isliye aata hai taaki left side product derivative ban jaaye. Divided factors ke zero solutions separately check karo.",
 "Coordinates & straight lines": "Direction vector aur normal vector se slope traps avoid karo. Distance = projection onto unit normal. Triangle centre ka meaning yaad rakho: centroid means average, circumcentre equidistant, orthocentre altitude intersection.",
 "Circles": "Centre shift karke distance formula use karo. Chord ke midpoint par radius perpendicular, tangent radius ke perpendicular. General equation complete square se centre/radius recover karo.",
 "Parabola": "Focus se distance = directrix se distance. Dono square karke standard form rebuild karo. Unsquared coordinate opening direction; parametric point mein squared coordinate aur linear coordinate pair rakho.",
 "Ellipse": "Constant sum of focal distances aur a²=b²+c². Unit circle ko unequal scale karke (a cos t,b sin t) pao. Isse range, axis aur area reconstruct karo; parameter angle actual polar angle nahi.",
 "Hyperbola": "Absolute focal distance difference constant. c²=a²+b². Asymptotes quadratic terms ko zero equal rakhne se milti hain. Branch aur vertical tangent separately check karo.",
 "Three-dimensional geometry": "Point + parameter × direction likho, alag lines ko alag parameters. Shortest distance = separation vector ka common normal par projection. Parallel case mein cross product denominator zero hai—point-to-line distance use karo.",
 "Vector algebra": "Components draw karo. Dot product projection, cross product oriented area. Dot zero for nonzero perpendicular vectors; cross zero for parallel vectors. Order reverse se cross ka sign flips.",
 "Statistics": "Mean ke liye weighted sum / count. Variance = mean of squares − square of mean. Grouped median ke liye cumulative frequency se class dhundo. Corrected observations mein total aur squared total repair karo.",
 "Probability & random variables": "Sample space ko given event tak restrict karo. Sequential draws ke liye probability tree; Bayes mein favorable evidence branch / total evidence. Random variable mein outcome probabilities ko value-wise merge karo.",
 "Trigonometric functions & identities": "Unit circle aur addition identities se start karo. Double angle same angles ka sum, half angle double formula reverse, sum-to-product average ± difference. Equation mein divide kiya factor zero separately check karo.",
 "Inverse trigonometric functions": "Principal domain/range chart pehle draw ya recall karo. Output angle ko allowed branch mein fold karo. Trig apply karne ke baad original equation check karo; inverse functions mein branch correction essential hai."
};
