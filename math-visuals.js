// Static SVG recall cards, indexed by chapter and linked to existing notes.
for (const [chapter, cards] of Object.entries({
 "Sets and relations": [
  [
   "Partition by two membership tests",
   "Two pairs and a singleton",
   "mv0_0",
   "For class sizes 2, 2, 1 divide by two internal swaps and one swap of equal-sized blocks. 5!/(2!² · 2!) = 15.",
   "Why is there a third 2! in the denominator?",
   "<rect x=\"23.0\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"70.66666666666666\" y=\"37\" text-anchor=\"middle\">AB</text><rect x=\"122.33333333333333\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"37\" text-anchor=\"middle\">CD</text><rect x=\"221.66666666666666\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"37\" text-anchor=\"middle\">E</text><path class=\"\" d=\"M72 50L170 99M170 50L72 99M269 50V99\"/><rect x=\"23.0\" y=\"103\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"70.66666666666666\" y=\"122\" text-anchor=\"middle\">CD</text><rect x=\"122.33333333333333\" y=\"103\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"122\" text-anchor=\"middle\">AB</text><rect x=\"221.66666666666666\" y=\"103\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"122\" text-anchor=\"middle\">E</text><text x=\"170\" y=\"152\" text-anchor=\"middle\">Same partition</text>"
  ],
  [
   "Reflexive and symmetric simultaneously",
   "Diagonal fixed, mirror pairs tied",
   "mv0_1",
   "Reflexivity alone fixes the diagonal: six free entries give 64 relations. Symmetry ties each mirrored pair to one choice (a, b, c), so both properties together give 2³ = 8.",
   "How many relations on three elements are both reflexive and symmetric?",
   "<rect x=\"104.5\" y=\"14\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"125.0\" y=\"33\" text-anchor=\"middle\">1</text><rect x=\"149.5\" y=\"14\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"33\" text-anchor=\"middle\">a</text><rect x=\"194.5\" y=\"14\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"215.0\" y=\"33\" text-anchor=\"middle\">b</text><rect x=\"104.5\" y=\"52\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"125.0\" y=\"71\" text-anchor=\"middle\">a</text><rect x=\"149.5\" y=\"52\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"71\" text-anchor=\"middle\">1</text><rect x=\"194.5\" y=\"52\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"215.0\" y=\"71\" text-anchor=\"middle\">c</text><rect x=\"104.5\" y=\"90\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"125.0\" y=\"109\" text-anchor=\"middle\">b</text><rect x=\"149.5\" y=\"90\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"109\" text-anchor=\"middle\">c</text><rect x=\"194.5\" y=\"90\" width=\"41.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"215.0\" y=\"109\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"150\" text-anchor=\"middle\">3 independent mirror pairs</text>"
  ],
  [
   "Inverse relation and property preservation",
   "Reverse the ordered pair",
   "mv0_2",
   "Swap the coordinates of every pair. On a relation matrix this is a transpose, even for a many-to-one relation.",
   "What changes in the inverse relation?",
   "<rect x=\"23.0\" y=\"25\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"44\" text-anchor=\"middle\">(1, 4)</text><rect x=\"122.33333333333333\" y=\"25\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"44\" text-anchor=\"middle\">(2, 4)</text><rect x=\"221.66666666666666\" y=\"25\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"44\" text-anchor=\"middle\">(3, 5)</text><text x=\"170\" y=\"84\" text-anchor=\"middle\">swap x and y</text><rect x=\"23.0\" y=\"105\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"70.66666666666666\" y=\"124\" text-anchor=\"middle\">(4, 1)</text><rect x=\"122.33333333333333\" y=\"105\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"124\" text-anchor=\"middle\">(4, 2)</text><rect x=\"221.66666666666666\" y=\"105\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"124\" text-anchor=\"middle\">(5, 3)</text>"
  ],
  [
   "Divisibility and congruence relations",
   "Divisibility diamond",
   "mv0_3",
   "On the divisors of 6, moving up means divides. Neither 2 nor 3 divides the other. Transitivity supplies the omitted link 1 to 6.",
   "Why can 2 and 3 be incomparable?",
   "<path class=\"accent\" d=\"M170 130L90 80L170 30L250 80Z\"/><text x=\"170\" y=\"20\" text-anchor=\"middle\">6</text><text x=\"75\" y=\"84\" text-anchor=\"middle\">2</text><text x=\"265\" y=\"84\" text-anchor=\"middle\">3</text><text x=\"170\" y=\"150\" text-anchor=\"middle\">1</text>"
  ]
 ],
 "Functions and composition": [
  [
   "Composition domain as preimage",
   "Order changes the output",
   "mv1_0",
   "Read the inner function first. Squaring after adding gives 9. Adding after squaring gives 5.",
   "For f(x)=x+1 and g(x)=x², which composition gives 9 at 2?",
   "<rect x=\"23.0\" y=\"15\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"34\" text-anchor=\"middle\">input 2</text><rect x=\"172.0\" y=\"15\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"34\" text-anchor=\"middle\">input 2</text><rect x=\"23.0\" y=\"65\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"84\" text-anchor=\"middle\">f → 3</text><rect x=\"172.0\" y=\"65\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"84\" text-anchor=\"middle\">g → 4</text><rect x=\"23.0\" y=\"115\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"95.5\" y=\"134\" text-anchor=\"middle\">g → 9</text><rect x=\"172.0\" y=\"115\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"134\" text-anchor=\"middle\">f → 5</text>"
  ],
  [
   "Preimage preserves every Boolean operation",
   "Trace a set backwards",
   "mv1_1",
   "The preimage includes both signs. It is [−2,−1] ∪ [1,2], even though x² has no inverse function on all reals.",
   "Which inputs map into [1,4] under squaring?",
   "<path class=\"\" d=\"M22 112H318\"/><path class=\"accent\" d=\"M50 112H110M230 112H290\"/><circle cx=\"50\" cy=\"112\" r=\"4\" class=\"head\"/><text x=\"50\" y=\"134\" text-anchor=\"middle\">-2</text><circle cx=\"110\" cy=\"112\" r=\"4\" class=\"head\"/><text x=\"110\" y=\"134\" text-anchor=\"middle\">-1</text><circle cx=\"230\" cy=\"112\" r=\"4\" class=\"head\"/><text x=\"230\" y=\"134\" text-anchor=\"middle\">1</text><circle cx=\"290\" cy=\"112\" r=\"4\" class=\"head\"/><text x=\"290\" y=\"134\" text-anchor=\"middle\">2</text><path class=\"dash\" d=\"M50 112L220 37L290 112M110 112L120 37L230 112\"/><path class=\"accent\" d=\"M120 37L220 37\"/><text x=\"170\" y=\"23\" text-anchor=\"middle\">[1, 4]</text>"
  ],
  [
   "Pigeonhole check for non-injectivity",
   "Forced collision",
   "mv1_2",
   "Some output has at least ⌈7/3⌉ = 3 preimages. Even the most balanced distribution cannot avoid it.",
   "What is guaranteed for seven inputs and three outputs?",
   "<rect x=\"40\" y=\"27\" width=\"70\" height=\"99\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"75\" cy=\"108\" r=\"8\" class=\"head\"/><circle cx=\"75\" cy=\"79\" r=\"8\" class=\"head\"/><circle cx=\"75\" cy=\"50\" r=\"8\" class=\"head\"/><text x=\"75\" y=\"147\" text-anchor=\"middle\">A</text><rect x=\"135\" y=\"27\" width=\"70\" height=\"99\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"170\" cy=\"108\" r=\"8\" class=\"head\"/><circle cx=\"170\" cy=\"79\" r=\"8\" class=\"head\"/><text x=\"170\" y=\"147\" text-anchor=\"middle\">B</text><rect x=\"230\" y=\"27\" width=\"70\" height=\"99\" rx=\"3\" class=\"fill-soft\"/><circle cx=\"265\" cy=\"108\" r=\"8\" class=\"head\"/><circle cx=\"265\" cy=\"79\" r=\"8\" class=\"head\"/><text x=\"265\" y=\"147\" text-anchor=\"middle\">C</text>"
  ],
  [
   "Inverse of a linear fractional map",
   "Undo the outside first",
   "mv1_3",
   "For y=2x+5 first subtract 5, then divide by 2. Reverse the order as well as each operation.",
   "How do you reverse a double and a shift?",
   "<rect x=\"23.0\" y=\"20\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"39\" text-anchor=\"middle\">x</text><rect x=\"97.5\" y=\"20\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"132.75\" y=\"39\" text-anchor=\"middle\">× 2</text><rect x=\"172.0\" y=\"20\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"207.25\" y=\"39\" text-anchor=\"middle\">+ 5</text><rect x=\"246.5\" y=\"20\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"39\" text-anchor=\"middle\">y</text><text x=\"170\" y=\"83\" text-anchor=\"middle\">read both rows left to right</text><rect x=\"23.0\" y=\"108\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"127\" text-anchor=\"middle\">y</text><rect x=\"97.5\" y=\"108\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"132.75\" y=\"127\" text-anchor=\"middle\">− 5</text><rect x=\"172.0\" y=\"108\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"207.25\" y=\"127\" text-anchor=\"middle\">÷ 2</text><rect x=\"246.5\" y=\"108\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"127\" text-anchor=\"middle\">x</text>"
  ]
 ],
 "Complex numbers": [
  [
   "Dot product and oriented planar area via complex numbers",
   "Multiply by i",
   "mv2_0",
   "Multiplying by i rotates anticlockwise through 90° without changing length. (x,y) becomes (−y,x).",
   "Where does 2+i land after a quarter turn?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><path class=\"\" d=\"M170 85L230 55\"/><path class=\"accent\" d=\"M170 85L140 25\"/><circle cx=\"230\" cy=\"55\" r=\"4\" class=\"head\"/><circle cx=\"140\" cy=\"25\" r=\"4\" class=\"head\"/><text x=\"259\" y=\"50\" text-anchor=\"middle\">2 + i</text><text x=\"104\" y=\"24\" text-anchor=\"middle\">−1 + 2i</text><path class=\"\" d=\"M197 71A30 30 0 0 0 157 58\"/>"
  ],
  [
   "Conjugate roots of real polynomial",
   "Real coefficients mirror roots",
   "mv2_1",
   "Pair it with 2−3i. Their product factor is (x−2)²+9, a real quadratic.",
   "If 2+3i is a root, which factor is forced?",
   "<path class=\"\" d=\"M16 85H324M80 10V151\"/><path class=\"dash\" d=\"M180 28V142\"/><circle cx=\"180\" cy=\"28\" r=\"4\" class=\"head\"/><circle cx=\"180\" cy=\"142\" r=\"4\" class=\"head\"/><text x=\"223\" y=\"32\" text-anchor=\"middle\">2 + 3i</text><text x=\"223\" y=\"146\" text-anchor=\"middle\">2 − 3i</text><text x=\"192\" y=\"77\" text-anchor=\"middle\">2</text>"
  ],
  [
   "Root of unity filters for powers",
   "Three roots sum to zero",
   "mv2_2",
   "The vectors 1, ω and ω² form a closed equilateral triangle head to tail. Hence 1+ω+ω²=0.",
   "How does symmetry eliminate the sum?",
   "<path class=\"accent\" d=\"M95 140H245L170 10Z\"/><text x=\"170\" y=\"156\" text-anchor=\"middle\">1</text><text x=\"225\" y=\"68\" text-anchor=\"middle\">ω</text><text x=\"114\" y=\"68\" text-anchor=\"middle\">ω²</text><circle cx=\"95\" cy=\"140\" r=\"4\" class=\"head\"/>"
  ],
  [
   "Argument difference as a ray",
   "Angles across the branch cut",
   "mv2_3",
   "Subtract 170° − (−170°), then wrap 340° to −20° in (−180°,180°].",
   "Is the principal argument of the quotient 340°?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><path class=\"accent\" d=\"M170 85L52 64\"/><path class=\"accent\" d=\"M170 85L52 106\"/><path class=\"\" d=\"M118 76A53 53 0 0 0 118 94\"/><text x=\"64\" y=\"51\" text-anchor=\"middle\">170°</text><text x=\"62\" y=\"128\" text-anchor=\"middle\">−170°</text><text x=\"247\" y=\"61\" text-anchor=\"middle\">gap 20°</text>"
  ]
 ],
 "Quadratic equations": [
  [
   "Opposite-side root test at a point",
   "Product fixes opposite signs",
   "mv3_0",
   "For a real quadratic, c/a negative forces two real roots of opposite signs. A conjugate pair would have nonnegative product.",
   "Can a negative root product give nonreal roots?",
   "<path class=\"\" d=\"M16 65H324M170 10V151\"/><path class=\"accent\" d=\"M52.20,15.09 55.88,21.98 59.56,28.64 63.24,35.09 66.93,41.32 70.61,47.33 74.29,53.12 77.97,58.70 81.65,64.05 85.33,69.19 89.01,74.11 92.69,78.80 96.38,83.29 100.06,87.55 103.74,91.59 107.42,95.42 111.10,99.02 114.78,102.41 118.46,105.58 122.14,108.53 125.83,111.26 129.51,113.78 133.19,116.07 136.87,118.15 140.55,120.01 144.23,121.64 147.91,123.07 151.59,124.27 155.28,125.25 158.96,126.02 162.64,126.56 166.32,126.89 170.00,127.00 173.68,126.89 177.36,126.56 181.04,126.02 184.72,125.25 188.41,124.27 192.09,123.07 195.77,121.64 199.45,120.01 203.13,118.15 206.81,116.07 210.49,113.78 214.18,111.26 217.86,108.53 221.54,105.58 225.22,102.41 228.90,99.02 232.58,95.42 236.26,91.59 239.94,87.55 243.62,83.29 247.31,78.80 250.99,74.11 254.67,69.19 258.35,64.05 262.03,58.70 265.71,53.12 269.39,47.33 273.07,41.32 276.76,35.09 280.44,28.64 284.12,21.98 287.80,15.09\"/><circle cx=\"82\" cy=\"65\" r=\"4\" class=\"head\"/><text x=\"82\" y=\"87\" text-anchor=\"middle\">−√2</text><circle cx=\"258\" cy=\"65\" r=\"4\" class=\"head\"/><text x=\"258\" y=\"87\" text-anchor=\"middle\">√2</text>"
  ],
  [
   "Reciprocal root equation",
   "Reciprocal roots",
   "mv3_1",
   "Product 1 forces the other root to be 1/2. Reciprocal roots need not be equal.",
   "Where does a root at 2 send its partner if c=a?",
   "<path class=\"\" d=\"M25 86H315\"/><circle cx=\"50\" cy=\"86\" r=\"4\" class=\"head\"/><text x=\"50\" y=\"108\" text-anchor=\"middle\">0</text><circle cx=\"100\" cy=\"86\" r=\"4\" class=\"head\"/><text x=\"100\" y=\"108\" text-anchor=\"middle\">½</text><circle cx=\"150\" cy=\"86\" r=\"4\" class=\"head\"/><text x=\"150\" y=\"108\" text-anchor=\"middle\">1</text><circle cx=\"250\" cy=\"86\" r=\"4\" class=\"head\"/><text x=\"250\" y=\"108\" text-anchor=\"middle\">2</text><path class=\"accent\" d=\"M100 80Q175 -30 250 80\"/><text x=\"175\" y=\"20\" text-anchor=\"middle\">product 1</text>"
  ],
  [
   "Squares of roots without computing radicals",
   "Square the roots without solving",
   "mv3_2",
   "Use α²+β²=S²−2P and α²β²=P². The new monic polynomial follows immediately.",
   "Which symmetric quantities survive squaring?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">roots α, β   ·   sum S, product P</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">roots α², β²   ·   sum S² − 2P</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">t² − (S² − 2P)t + P²</text>"
  ],
  [
   "Parameter count by horizontal line",
   "A disappearing leading term",
   "mv3_3",
   "For kx²+x+1=0, isolate k=0 first. Otherwise the discriminant is 1−4k.",
   "What must be checked before using the discriminant?",
   "<rect x=\"23.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"36\" text-anchor=\"middle\">k = 0</text><rect x=\"172.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"36\" text-anchor=\"middle\">k ≠ 0</text><path class=\"\" d=\"M95 50V90m-5 -6l5 6 5 -6M245 50V90m-5 -6l5 6 5 -6\"/><rect x=\"23.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"117\" text-anchor=\"middle\">x = −1</text><rect x=\"172.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"117\" text-anchor=\"middle\">D = 1 − 4k</text>"
  ]
 ],
 "Matrices and determinants": [
  [
   "Determinant multilinearity in one row",
   "Area collapse",
   "mv4_0",
   "The map (x,y) → (x+y,0) sends the whole unit square to a segment. Both basis vectors land at the same point.",
   "Why does a singular matrix lose information?",
   "<rect x=\"28\" y=\"44\" width=\"75\" height=\"75\" rx=\"3\" class=\"fill-soft\"/><path class=\"\" d=\"M125 82H188l-8 -6m8 6l-8 6\"/><path class=\"accent\" d=\"M208 82L316 82\"/><circle cx=\"208\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"208\" y=\"104\" text-anchor=\"middle\">0</text><circle cx=\"262\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"262\" y=\"104\" text-anchor=\"middle\">1</text><circle cx=\"316\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"316\" y=\"104\" text-anchor=\"middle\">2</text><text x=\"65\" y=\"25\" text-anchor=\"middle\">area 1</text><text x=\"262\" y=\"52\" text-anchor=\"middle\">area 0</text>"
  ],
  [
   "Row replacement preserves the determinant",
   "Shear keeps area",
   "mv4_1",
   "A shear slides the top edge parallel to the base. Base and perpendicular height stay fixed, as does signed area.",
   "Why does adding a multiple of a row preserve determinant?",
   "<rect x=\"30\" y=\"46\" width=\"90\" height=\"72\" rx=\"3\" class=\"fill-soft\"/><path class=\"accent\" d=\"M182 118H272L312 46H222Z\"/><path class=\"dash\" d=\"M222 46V118\"/><text x=\"76\" y=\"138\" text-anchor=\"middle\">base b</text><text x=\"226\" y=\"138\" text-anchor=\"middle\">base b</text><text x=\"235\" y=\"82\" text-anchor=\"middle\">h</text>"
  ],
  [
   "Inverse after scalar and product operations",
   "Inverse of a product",
   "mv4_2",
   "The last operation A is undone first. (AB)⁻¹ = B⁻¹A⁻¹ for invertible square matrices.",
   "Which inverse acts first on ABx?",
   "<rect x=\"23.0\" y=\"22\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"41\" text-anchor=\"middle\">x</text><rect x=\"122.33333333333333\" y=\"22\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\">Bx</text><rect x=\"221.66666666666666\" y=\"22\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"41\" text-anchor=\"middle\">ABx</text><text x=\"170\" y=\"81\" text-anchor=\"middle\">undo from the rightmost box</text><rect x=\"23.0\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"123\" text-anchor=\"middle\">x</text><rect x=\"122.33333333333333\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"123\" text-anchor=\"middle\">B⁻¹(Bx)</text><rect x=\"221.66666666666666\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"123\" text-anchor=\"middle\">A⁻¹(ABx)</text>"
  ],
  [
   "Linear equations with determinant zero",
   "Singular systems split",
   "mv4_3",
   "Parallel distinct lines are inconsistent. Coincident lines give infinitely many solutions. Compare the constants too.",
   "Does determinant zero imply no solution?",
   "<path class=\"accent\" d=\"M30 111L132 45M30 134L132 68M205 122L307 56\"/><path class=\"dash\" d=\"M205 122L307 56\"/><text x=\"81\" y=\"26\" text-anchor=\"middle\">parallel</text><text x=\"256\" y=\"26\" text-anchor=\"middle\">coincident</text><text x=\"81\" y=\"153\" text-anchor=\"middle\">none</text><text x=\"256\" y=\"153\" text-anchor=\"middle\">infinitely many</text>"
  ]
 ],
 "Permutations and combinations": [
  [
   "Circular arrangements with adjacent pair",
   "Fix a chair to remove rotations",
   "mv5_0",
   "When only relative positions matter, anchor one person and arrange the rest. Reflections are distinct unless specified.",
   "Why is the circular count (n−1)!?",
   "<circle cx=\"170\" cy=\"82\" r=\"48\" class=\"\"/><circle cx=\"170.0\" cy=\"34.0\" r=\"6\" class=\"head\"/><circle cx=\"215.65071278216737\" cy=\"67.16718427000252\" r=\"6\" class=\"head-ink\"/><circle cx=\"198.21369211003872\" cy=\"120.83281572999746\" r=\"6\" class=\"head-ink\"/><circle cx=\"141.78630788996128\" cy=\"120.83281572999749\" r=\"6\" class=\"head-ink\"/><circle cx=\"124.34928721783263\" cy=\"67.16718427000254\" r=\"6\" class=\"head-ink\"/><text x=\"170\" y=\"20\" text-anchor=\"middle\">fixed</text><text x=\"170\" y=\"87\" text-anchor=\"middle\">4! = 24</text>"
  ],
  [
   "Repeated letter arrangement with fixed letter slots",
   "Repeated letters erase labels",
   "mv5_1",
   "Exchange of the two A labels creates no new word. Divide 3! by 2! once.",
   "How many strings can AAB produce?",
   "<rect x=\"23.0\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"37\" text-anchor=\"middle\">A₁A₂B</text><rect x=\"122.33333333333333\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"37\" text-anchor=\"middle\">A₁BA₂</text><rect x=\"221.66666666666666\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"37\" text-anchor=\"middle\">BA₁A₂</text><rect x=\"23.0\" y=\"55\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"74\" text-anchor=\"middle\">A₂A₁B</text><rect x=\"122.33333333333333\" y=\"55\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"74\" text-anchor=\"middle\">A₂BA₁</text><rect x=\"221.66666666666666\" y=\"55\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"74\" text-anchor=\"middle\">BA₂A₁</text><rect x=\"23.0\" y=\"113\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"70.66666666666666\" y=\"132\" text-anchor=\"middle\">AAB</text><rect x=\"122.33333333333333\" y=\"113\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"132\" text-anchor=\"middle\">ABA</text><rect x=\"221.66666666666666\" y=\"113\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"132\" text-anchor=\"middle\">BAA</text>"
  ],
  [
   "Count complement when positive condition is awkward",
   "At least one by subtraction",
   "mv5_2",
   "Only 0000 is forbidden. Take 2⁴−1=15.",
   "How many binary strings of length four contain a 1?",
   "<rect x=\"23.0\" y=\"8\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"58.25\" y=\"27\" text-anchor=\"middle\">0000</text><rect x=\"97.5\" y=\"8\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"132.75\" y=\"27\" text-anchor=\"middle\">0001</text><rect x=\"172.0\" y=\"8\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"27\" text-anchor=\"middle\">0010</text><rect x=\"246.5\" y=\"8\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"27\" text-anchor=\"middle\">0011</text><rect x=\"23.0\" y=\"45\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"64\" text-anchor=\"middle\">0100</text><rect x=\"97.5\" y=\"45\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"132.75\" y=\"64\" text-anchor=\"middle\">0101</text><rect x=\"172.0\" y=\"45\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"64\" text-anchor=\"middle\">0110</text><rect x=\"246.5\" y=\"45\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"64\" text-anchor=\"middle\">0111</text><rect x=\"23.0\" y=\"82\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"101\" text-anchor=\"middle\">1000</text><rect x=\"97.5\" y=\"82\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"132.75\" y=\"101\" text-anchor=\"middle\">1001</text><rect x=\"172.0\" y=\"82\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"101\" text-anchor=\"middle\">1010</text><rect x=\"246.5\" y=\"82\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"101\" text-anchor=\"middle\">1011</text><rect x=\"23.0\" y=\"119\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"138\" text-anchor=\"middle\">1100</text><rect x=\"97.5\" y=\"119\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"132.75\" y=\"138\" text-anchor=\"middle\">1101</text><rect x=\"172.0\" y=\"119\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"138\" text-anchor=\"middle\">1110</text><rect x=\"246.5\" y=\"119\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"138\" text-anchor=\"middle\">1111</text>"
  ],
  [
   "Selections from two types with quota",
   "One from each group",
   "mv5_3",
   "Every red choice has three blue partners. Count the six edges, not the five vertices.",
   "How many pairs use one red and one blue object?",
   "<path class=\"dash\" d=\"M87 48L249 25\"/><path class=\"dash\" d=\"M87 48L249 82\"/><path class=\"dash\" d=\"M87 48L249 139\"/><circle cx=\"87\" cy=\"48\" r=\"7\" class=\"head\"/><path class=\"dash\" d=\"M87 116L249 25\"/><path class=\"dash\" d=\"M87 116L249 82\"/><path class=\"dash\" d=\"M87 116L249 139\"/><circle cx=\"87\" cy=\"116\" r=\"7\" class=\"head\"/><circle cx=\"249\" cy=\"25\" r=\"7\" class=\"head-ink\"/><circle cx=\"249\" cy=\"82\" r=\"7\" class=\"head-ink\"/><circle cx=\"249\" cy=\"139\" r=\"7\" class=\"head-ink\"/><text x=\"47\" y=\"85\" text-anchor=\"middle\">2</text><text x=\"288\" y=\"85\" text-anchor=\"middle\">3</text>"
  ]
 ],
 "Binomial theorem": [
  [
   "Constant term condition in Laurent expansion",
   "Constant term balance",
   "mv6_0",
   "Select two x³ factors and six reciprocal factors. Exponents cancel and the coefficient is 28.",
   "Which term of (x³+1/x)⁸ has no x?",
   "<rect x=\"23.0\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"39.625\" y=\"41\" text-anchor=\"middle\">+3</text><rect x=\"60.25\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"76.875\" y=\"41\" text-anchor=\"middle\">+3</text><rect x=\"97.5\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"114.125\" y=\"41\" text-anchor=\"middle\">−1</text><rect x=\"134.75\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"151.375\" y=\"41\" text-anchor=\"middle\">−1</text><rect x=\"172.0\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"188.625\" y=\"41\" text-anchor=\"middle\">−1</text><rect x=\"209.25\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"225.875\" y=\"41\" text-anchor=\"middle\">−1</text><rect x=\"246.5\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"263.125\" y=\"41\" text-anchor=\"middle\">−1</text><rect x=\"283.75\" y=\"22\" width=\"33.25\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"300.375\" y=\"41\" text-anchor=\"middle\">−1</text><text x=\"170\" y=\"84\" text-anchor=\"middle\">6 − 6 = 0</text><rect x=\"23.0\" y=\"109\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"128\" text-anchor=\"middle\">choose 2 slots</text><rect x=\"172.0\" y=\"109\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"128\" text-anchor=\"middle\">⁸C₂ = 28</text>"
  ],
  [
   "Weighted coefficient sum from derivatives",
   "Counting marked selections",
   "mv6_1",
   "Select the team and then a captain, or pick a captain and complete the team. Both count marked teams.",
   "Why is r · ⁿCᵣ equal to n · ⁿ⁻¹Cᵣ₋₁?",
   "<rect x=\"23.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"36\" text-anchor=\"middle\">choose r of n</text><rect x=\"172.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"36\" text-anchor=\"middle\">choose 1 of n</text><path class=\"\" d=\"M95 50V90m-5 -6l5 6 5 -6M245 50V90m-5 -6l5 6 5 -6\"/><rect x=\"23.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"117\" text-anchor=\"middle\">name 1 of r</text><rect x=\"172.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"117\" text-anchor=\"middle\">fill r−1 slots</text>"
  ],
  [
   "Symmetric binomial coefficient pairing",
   "Complementary teams",
   "mv6_2",
   "Every choice of two among seven uniquely determines the other five. Coefficients at r and n−r match.",
   "Why are the first and last coefficients paired?",
   "<rect x=\"23.0\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"42.285714285714285\" y=\"41\" text-anchor=\"middle\">A</text><rect x=\"65.57142857142857\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"84.85714285714286\" y=\"41\" text-anchor=\"middle\">B</text><rect x=\"108.14285714285714\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"127.42857142857142\" y=\"41\" text-anchor=\"middle\">C</text><rect x=\"150.71428571428572\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\">D</text><rect x=\"193.28571428571428\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"212.57142857142856\" y=\"41\" text-anchor=\"middle\">E</text><rect x=\"235.85714285714283\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"255.14285714285714\" y=\"41\" text-anchor=\"middle\">F</text><rect x=\"278.42857142857144\" y=\"22\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"297.7142857142857\" y=\"41\" text-anchor=\"middle\">G</text><rect x=\"23.0\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"42.285714285714285\" y=\"117\" text-anchor=\"middle\">A</text><rect x=\"65.57142857142857\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"84.85714285714286\" y=\"117\" text-anchor=\"middle\">B</text><rect x=\"108.14285714285714\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"127.42857142857142\" y=\"117\" text-anchor=\"middle\">C</text><rect x=\"150.71428571428572\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"117\" text-anchor=\"middle\">D</text><rect x=\"193.28571428571428\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"212.57142857142856\" y=\"117\" text-anchor=\"middle\">E</text><rect x=\"235.85714285714283\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"255.14285714285714\" y=\"117\" text-anchor=\"middle\">F</text><rect x=\"278.42857142857144\" y=\"98\" width=\"38.57142857142857\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"297.7142857142857\" y=\"117\" text-anchor=\"middle\">G</text><text x=\"170\" y=\"81\" text-anchor=\"middle\">⁷C₂ = ⁷C₅</text>"
  ],
  [
   "Binomial remainder using first surviving terms",
   "Remainder by truncation",
   "mv6_3",
   "Expand (1+10)⁷. Terms from the square onwards contain 100. The remainder is 71.",
   "What survives in 11⁷ modulo 100?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">(1 + 10)⁷</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">1 + 70 + 100 × integer</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">71 mod 100</text>"
  ]
 ],
 "Sequences and series": [
  [
   "Insert arithmetic and geometric means",
   "Insert arithmetic means",
   "mv7_0",
   "Three interior terms create four intervals. The step is (18−2)/4=4.",
   "How many equal jumps insert three means?",
   "<path class=\"\" d=\"M42 84H298\"/><circle cx=\"42\" cy=\"84\" r=\"4\" class=\"head\"/><text x=\"42\" y=\"106\" text-anchor=\"middle\">2</text><circle cx=\"106\" cy=\"84\" r=\"4\" class=\"head\"/><text x=\"106\" y=\"106\" text-anchor=\"middle\">6</text><circle cx=\"170\" cy=\"84\" r=\"4\" class=\"head\"/><text x=\"170\" y=\"106\" text-anchor=\"middle\">10</text><circle cx=\"234\" cy=\"84\" r=\"4\" class=\"head\"/><text x=\"234\" y=\"106\" text-anchor=\"middle\">14</text><circle cx=\"298\" cy=\"84\" r=\"4\" class=\"head\"/><text x=\"298\" y=\"106\" text-anchor=\"middle\">18</text><text x=\"74\" y=\"60\" text-anchor=\"middle\">+4</text><text x=\"138\" y=\"60\" text-anchor=\"middle\">+4</text><text x=\"202\" y=\"60\" text-anchor=\"middle\">+4</text><text x=\"266\" y=\"60\" text-anchor=\"middle\">+4</text>"
  ],
  [
   "Geometric progression from multiplicative symmetry",
   "Negative ratio zigzag",
   "mv7_1",
   "For r=−1/2 the terms alternate and shrink. Absolute value below 1 controls the infinite sum.",
   "Does a negative common ratio prevent convergence?",
   "<path class=\"\" d=\"M22 90H315\"/><path class=\"accent\" d=\"M40 90L40 26.0\"/><circle cx=\"40\" cy=\"26.0\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M91 90L91 122.0\"/><circle cx=\"91\" cy=\"122.0\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M142 90L142 74.0\"/><circle cx=\"142\" cy=\"74.0\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M193 90L193 98.0\"/><circle cx=\"193\" cy=\"98.0\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M244 90L244 86.0\"/><circle cx=\"244\" cy=\"86.0\" r=\"4\" class=\"head\"/><path class=\"accent\" d=\"M295 90L295 92.0\"/><circle cx=\"295\" cy=\"92.0\" r=\"4\" class=\"head\"/><text x=\"170\" y=\"147\" text-anchor=\"middle\">1, −½, ¼, −⅛, …</text>"
  ],
  [
   "General AP weighted by GP",
   "Shift an arithmetic–geometric sum",
   "mv7_2",
   "Subtract the shifted row. Interior coefficients become 1 and the final unpaired term is −4r⁴.",
   "What happens when rS is aligned under S?",
   "<rect x=\"23.0\" y=\"15\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"50.8\" y=\"34\" text-anchor=\"middle\">1</text><rect x=\"82.6\" y=\"15\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"110.4\" y=\"34\" text-anchor=\"middle\">2r</text><rect x=\"142.2\" y=\"15\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"34\" text-anchor=\"middle\">3r²</text><rect x=\"201.8\" y=\"15\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"229.6\" y=\"34\" text-anchor=\"middle\">4r³</text><rect x=\"261.4\" y=\"15\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"289.2\" y=\"34\" text-anchor=\"middle\"></text><rect x=\"23.0\" y=\"63\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"50.8\" y=\"82\" text-anchor=\"middle\"></text><rect x=\"82.6\" y=\"63\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"110.4\" y=\"82\" text-anchor=\"middle\">r</text><rect x=\"142.2\" y=\"63\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"82\" text-anchor=\"middle\">2r²</text><rect x=\"201.8\" y=\"63\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"229.6\" y=\"82\" text-anchor=\"middle\">3r³</text><rect x=\"261.4\" y=\"63\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"289.2\" y=\"82\" text-anchor=\"middle\">4r⁴</text><rect x=\"23.0\" y=\"116\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"50.8\" y=\"135\" text-anchor=\"middle\">1</text><rect x=\"82.6\" y=\"116\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"110.4\" y=\"135\" text-anchor=\"middle\">r</text><rect x=\"142.2\" y=\"116\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"135\" text-anchor=\"middle\">r²</text><rect x=\"201.8\" y=\"116\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"229.6\" y=\"135\" text-anchor=\"middle\">r³</text><rect x=\"261.4\" y=\"116\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"289.2\" y=\"135\" text-anchor=\"middle\">−4r⁴</text>"
  ],
  [
   "Geometric blocks in repeating decimals",
   "Three GP terms around the middle",
   "mv7_3",
   "The square of the middle is the product of its neighbours. Both signs work here, with ratios 2 and −2.",
   "Can the middle term be negative?",
   "<rect x=\"23.0\" y=\"28\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"47\" text-anchor=\"middle\">2</text><rect x=\"122.33333333333333\" y=\"28\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"47\" text-anchor=\"middle\">4</text><rect x=\"221.66666666666666\" y=\"28\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"47\" text-anchor=\"middle\">8</text><rect x=\"23.0\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"123\" text-anchor=\"middle\">2</text><rect x=\"122.33333333333333\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"123\" text-anchor=\"middle\">−4</text><rect x=\"221.66666666666666\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"123\" text-anchor=\"middle\">8</text><text x=\"170\" y=\"89\" text-anchor=\"middle\">b² = 16</text>"
  ]
 ],
 "Real functions and graphs": [
  [
   "Even and odd transformation checks",
   "Odd symmetry is a half-turn",
   "mv8_0",
   "Rotate the graph through 180° about the origin. The partner is (−2,−3).",
   "Which point is forced by f(2)=3 for odd f?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><path class=\"accent\" d=\"M67.10,147.51 70.32,141.83 73.53,136.51 76.75,131.53 79.96,126.88 83.18,122.55 86.39,118.53 89.61,114.81 92.82,111.37 96.04,108.21 99.26,105.31 102.47,102.67 105.69,100.26 108.90,98.08 112.12,96.13 115.33,94.37 118.55,92.81 121.77,91.44 124.98,90.23 128.20,89.19 131.41,88.30 134.63,87.54 137.84,86.91 141.06,86.39 144.28,85.98 147.49,85.65 150.71,85.41 153.92,85.24 157.14,85.12 160.35,85.05 163.57,85.02 166.78,85.00 170.00,85.00 173.22,85.00 176.43,84.98 179.65,84.95 182.86,84.88 186.08,84.76 189.29,84.59 192.51,84.35 195.72,84.02 198.94,83.61 202.16,83.09 205.37,82.46 208.59,81.70 211.80,80.81 215.02,79.77 218.23,78.56 221.45,77.19 224.67,75.63 227.88,73.87 231.10,71.92 234.31,69.74 237.53,67.33 240.74,64.69 243.96,61.79 247.18,58.63 250.39,55.19 253.61,51.47 256.82,47.45 260.04,43.12 263.25,38.47 266.47,33.49 269.68,28.17 272.90,22.49\"/><circle cx=\"268\" cy=\"31\" r=\"4\" class=\"head\"/><circle cx=\"72\" cy=\"139\" r=\"4\" class=\"head\"/><text x=\"296\" y=\"23\" text-anchor=\"middle\">(2,3)</text><text x=\"44\" y=\"127\" text-anchor=\"middle\">(−2,−3)</text>"
  ],
  [
   "Log inequality with base below one",
   "Base below one reverses order",
   "mv8_1",
   "A decreasing logarithm reverses the comparison. Keep the domain x positive. Both endpoints are excluded.",
   "Which side satisfies log₀.₅ x > 1?",
   "<path class=\"\" d=\"M25 81H54M176 81H315\"/><path class=\"accent\" d=\"M66 81L164 81\"/><circle cx=\"60\" cy=\"81\" r=\"6\" class=\"\"/><circle cx=\"170\" cy=\"81\" r=\"6\" class=\"\"/><text x=\"60\" y=\"109\" text-anchor=\"middle\">0</text><text x=\"170\" y=\"109\" text-anchor=\"middle\">½</text><text x=\"115\" y=\"54\" text-anchor=\"middle\">0 &lt; x &lt; ½</text>"
  ],
  [
   "Sum of two floors",
   "Floor plus negative floor",
   "mv8_2",
   "Only integers give zero. Nonintegers add to −1 because −x rounds down too.",
   "Where is ⌊x⌋+⌊−x⌋ equal to zero?",
   "<circle cx=\"42\" cy=\"45\" r=\"4\" class=\"head\"/><text x=\"42\" y=\"27\" text-anchor=\"middle\">-2</text><circle cx=\"106\" cy=\"45\" r=\"4\" class=\"head\"/><text x=\"106\" y=\"27\" text-anchor=\"middle\">-1</text><circle cx=\"170\" cy=\"45\" r=\"4\" class=\"head\"/><text x=\"170\" y=\"27\" text-anchor=\"middle\">0</text><circle cx=\"234\" cy=\"45\" r=\"4\" class=\"head\"/><text x=\"234\" y=\"27\" text-anchor=\"middle\">1</text><circle cx=\"298\" cy=\"45\" r=\"4\" class=\"head\"/><text x=\"298\" y=\"27\" text-anchor=\"middle\">2</text><path class=\"accent\" d=\"M48 104L100 104\"/><circle cx=\"42\" cy=\"104\" r=\"5\" class=\"\"/><circle cx=\"106\" cy=\"104\" r=\"5\" class=\"\"/><path class=\"accent\" d=\"M112 104L164 104\"/><circle cx=\"106\" cy=\"104\" r=\"5\" class=\"\"/><circle cx=\"170\" cy=\"104\" r=\"5\" class=\"\"/><path class=\"accent\" d=\"M176 104L228 104\"/><circle cx=\"170\" cy=\"104\" r=\"5\" class=\"\"/><circle cx=\"234\" cy=\"104\" r=\"5\" class=\"\"/><path class=\"accent\" d=\"M240 104L292 104\"/><circle cx=\"234\" cy=\"104\" r=\"5\" class=\"\"/><circle cx=\"298\" cy=\"104\" r=\"5\" class=\"\"/><text x=\"17\" y=\"49\" text-anchor=\"middle\">0</text><text x=\"17\" y=\"108\" text-anchor=\"middle\">−1</text>"
  ],
  [
   "Solving modulus inequalities via distance",
   "A whole interval of minima",
   "mv8_3",
   "Any point between the two anchors splits distance 3 into two pieces. Outside the segment the cost rises.",
   "Where does |x−1|+|x−4| reach its minimum?",
   "<path class=\"\" d=\"M22 138H318M55 15V149\"/><path class=\"accent\" d=\"M20 49.11L100 106H235L315 49.11\"/><path class=\"dash\" d=\"M100 106V138M235 106V138\"/><text x=\"100\" y=\"155\" text-anchor=\"middle\">1</text><text x=\"235\" y=\"155\" text-anchor=\"middle\">4</text><text x=\"168\" y=\"94\" text-anchor=\"middle\">minimum 3</text>"
  ]
 ],
 "Limits and continuity": [
  [
   "Conjugate with two scales",
   "Conjugate reveals a hidden factor",
   "mv9_0",
   "Multiply by the conjugate for x near zero. Cancel x only away from zero, then substitute.",
   "How do you remove the subtraction of nearly equal roots?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">(√(1+x) − 1) / x</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">1 / (√(1+x) + 1)</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">x → 0 gives ½</text>"
  ],
  [
   "Power difference via factorization",
   "Power difference at a point",
   "mv9_1",
   "After cancelling x−a, each summand tends to the same value. Count the terms before substituting.",
   "Why does the exponent move to the front?",
   "<rect x=\"23.0\" y=\"16\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"35\" text-anchor=\"middle\">(x⁴ − a⁴)/(x − a)</text><rect x=\"23.0\" y=\"67\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"58.25\" y=\"86\" text-anchor=\"middle\">x³</text><rect x=\"97.5\" y=\"67\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"132.75\" y=\"86\" text-anchor=\"middle\">ax²</text><rect x=\"172.0\" y=\"67\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"207.25\" y=\"86\" text-anchor=\"middle\">a²x</text><rect x=\"246.5\" y=\"67\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"281.75\" y=\"86\" text-anchor=\"middle\">a³</text><rect x=\"23.0\" y=\"118\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"137\" text-anchor=\"middle\">x → a</text><rect x=\"172.0\" y=\"118\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"137\" text-anchor=\"middle\">4a³</text>"
  ],
  [
   "Polynomial multiplicity at a point",
   "Leading powers decide the tails",
   "mv9_2",
   "Divide both polynomials by x². Reciprocal powers vanish, leaving the leading coefficient ratio.",
   "Why can you ignore lower degrees at infinity?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">(3x² + 2x)/(5x² − 1)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">(3 + 2/x)/(5 − 1/x²)</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">x → ∞ gives 3/5</text>"
  ],
  [
   "Continuous patch at a removable hole",
   "Intermediate value guarantee",
   "mv9_3",
   "Continuity on the closed interval guarantees at least one crossing. A sign change does not guarantee uniqueness.",
   "How many zeros does a sign change guarantee?",
   "<path class=\"\" d=\"M16 85H324M35 10V151\"/><path class=\"accent\" d=\"M42.40,145.75 46.39,136.94 50.38,128.80 54.36,121.29 58.35,114.40 62.34,108.10 66.32,102.37 70.31,97.19 74.30,92.55 78.29,88.41 82.28,84.76 86.26,81.58 90.25,78.85 94.24,76.53 98.23,74.62 102.21,73.10 106.20,71.93 110.19,71.10 114.17,70.59 118.16,70.38 122.15,70.45 126.14,70.76 130.12,71.32 134.11,72.08 138.10,73.04 142.09,74.16 146.07,75.43 150.06,76.83 154.05,78.34 158.04,79.93 162.03,81.58 166.01,83.28 170.00,85.00 173.99,86.72 177.97,88.42 181.96,90.07 185.95,91.66 189.94,93.17 193.93,94.57 197.91,95.84 201.90,96.96 205.89,97.92 209.88,98.68 213.86,99.24 217.85,99.55 221.84,99.62 225.83,99.41 229.81,98.90 233.80,98.07 237.79,96.90 241.78,95.38 245.76,93.47 249.75,91.15 253.74,88.42 257.73,85.24 261.71,81.59 265.70,77.45 269.69,72.81 273.67,67.63 277.66,61.90 281.65,55.60 285.64,48.71 289.62,41.20 293.61,33.06 297.60,24.25\"/><circle cx=\"82\" cy=\"85\" r=\"4\" class=\"head\"/><circle cx=\"170\" cy=\"85\" r=\"4\" class=\"head\"/><circle cx=\"258\" cy=\"85\" r=\"4\" class=\"head\"/><text x=\"170\" y=\"23\" text-anchor=\"middle\">three zeros possible</text>"
  ]
 ],
 "Differentiation": [
  [
   "Parametric slope zero versus vertical",
   "Parameter speed cancels",
   "mv10_0",
   "For x=t² and y=t³ divide the two rates when t ≠ 0. The ratio at t=0 needs a separate limit.",
   "How do you get the slope before eliminating t?",
   "<rect x=\"23.0\" y=\"20\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"39\" text-anchor=\"middle\">x = t²</text><rect x=\"172.0\" y=\"20\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"39\" text-anchor=\"middle\">y = t³</text><rect x=\"23.0\" y=\"65\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"95.5\" y=\"84\" text-anchor=\"middle\">2t</text><rect x=\"172.0\" y=\"65\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"84\" text-anchor=\"middle\">3t²</text><rect x=\"23.0\" y=\"114\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"133\" text-anchor=\"middle\">dy/dx = 3t/2   ·   t ≠ 0</text>"
  ],
  [
   "Logarithmic derivative product ledger",
   "Variable base and power",
   "mv10_1",
   "For x positive the logarithm converts a variable exponent to a product. Multiply back by y after differentiating.",
   "Why take a logarithm of xˣ?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">y = xˣ   →   ln y = x ln x</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">y′/y = 1 + ln x</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">y′ = xˣ(1 + ln x)</text>"
  ],
  [
   "Derivative via symmetric difference",
   "Secants close in",
   "mv10_2",
   "On y=x² from x=1 to 1+h the slope is 2+h. As h approaches zero the slope tends to 2.",
   "How does a secant become a tangent?",
   "<path class=\"\" d=\"M16 138H324M50 10V151\"/><path class=\"accent\" d=\"M22.50,136.62 26.97,137.04 31.44,137.37 35.91,137.64 40.38,137.83 44.84,137.95 49.31,138.00 53.78,137.97 58.25,137.88 62.72,137.71 67.19,137.46 71.66,137.15 76.12,136.76 80.59,136.30 85.06,135.76 89.53,135.16 94.00,134.48 98.47,133.73 102.94,132.90 107.41,132.01 111.88,131.04 116.34,130.00 120.81,128.88 125.28,127.70 129.75,126.44 134.22,125.10 138.69,123.70 143.16,122.22 147.62,120.67 152.09,119.05 156.56,117.35 161.03,115.59 165.50,113.75 169.97,111.83 174.44,109.85 178.91,107.79 183.38,105.66 187.84,103.45 192.31,101.18 196.78,98.83 201.25,96.41 205.72,93.91 210.19,91.35 214.66,88.71 219.12,85.99 223.59,83.21 228.06,80.35 232.53,77.42 237.00,74.42 241.47,71.34 245.94,68.20 250.41,64.98 254.88,61.68 259.34,58.32 263.81,54.88 268.28,51.37 272.75,47.79 277.22,44.13 281.69,40.40 286.16,36.60 290.62,32.73 295.09,28.78 299.56,24.76 304.03,20.67 308.50,16.50\"/><path class=\"dash\" d=\"M160 116L270 50\"/><path class=\"\" d=\"M80 148L300 60\"/><circle cx=\"160\" cy=\"116\" r=\"4\" class=\"head\"/><circle cx=\"270\" cy=\"50\" r=\"4\" class=\"head\"/><text x=\"238\" y=\"26\" text-anchor=\"middle\">secant slope 3</text><text x=\"115\" y=\"75\" text-anchor=\"middle\">tangent slope 2</text>"
  ],
  [
   "Derivative of exponential of trig expression",
   "Repeated derivatives cycle",
   "mv10_3",
   "After every four differentiations the function returns. Remainder 1 gives cos x.",
   "Where does the 101st derivative of sin x land?",
   "<rect x=\"23.0\" y=\"27\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"46\" text-anchor=\"middle\">sin x</text><rect x=\"97.5\" y=\"27\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"132.75\" y=\"46\" text-anchor=\"middle\">cos x</text><rect x=\"172.0\" y=\"27\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"46\" text-anchor=\"middle\">−sin x</text><rect x=\"246.5\" y=\"27\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"46\" text-anchor=\"middle\">−cos x</text><path class=\"\" d=\"M280 62V100H59V62l-5 7m5 -7l5 7\"/><text x=\"170\" y=\"134\" text-anchor=\"middle\">101 = 4 × 25 + 1</text>"
  ]
 ],
 "Applications of derivatives": [
  [
   "Stationary point need not be turning point",
   "Read extrema from signs",
   "mv11_0",
   "For f′=3(x²−1), the sign flips from positive to negative at −1 and reverses at 1.",
   "Which stationary point is the maximum?",
   "<rect x=\"23.0\" y=\"19\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"38\" text-anchor=\"middle\">+</text><rect x=\"122.33333333333333\" y=\"19\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"38\" text-anchor=\"middle\">−</text><rect x=\"221.66666666666666\" y=\"19\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"38\" text-anchor=\"middle\">+</text><path class=\"accent\" d=\"M27 124L120 66L220 129L312 71\"/><text x=\"120\" y=\"60\" text-anchor=\"middle\">max</text><text x=\"220\" y=\"148\" text-anchor=\"middle\">min</text><text x=\"52\" y=\"72\" text-anchor=\"middle\">f′ above</text>"
  ],
  [
   "Related-rate circle and sphere",
   "Sliding ends have linked rates",
   "mv11_1",
   "A fixed length gives x²+y²=L². If the foot moves outward the top descends, so y′=−xx′/y for y positive.",
   "Which rate must carry a minus sign?",
   "<path class=\"\" d=\"M71 15V133H307\"/><path class=\"accent\" d=\"M71 29L253 133\"/><path class=\"\" d=\"M49 37V98l-6 -7m6 7l6 -7M235 107H300l-7 -6m7 6l-7 6\"/><text x=\"96\" y=\"88\" text-anchor=\"middle\">y</text><text x=\"157\" y=\"151\" text-anchor=\"middle\">x</text><text x=\"182\" y=\"70\" text-anchor=\"middle\">L</text>"
  ],
  [
   "Related-rate ladder and shadow",
   "Spherical growth",
   "mv11_2",
   "A thin layer of thickness dr adds approximately 4πr² dr. Multiply by dr/dt for the volume rate.",
   "Why is dV/dr equal to surface area?",
   "<circle cx=\"107\" cy=\"82\" r=\"60\" class=\"fill-warn\"/><circle cx=\"107\" cy=\"82\" r=\"51\" class=\"\"/><path class=\"\" d=\"M107 82L158 82\"/><text x=\"129\" y=\"73\" text-anchor=\"middle\">r</text><path class=\"dash\" d=\"M162 60L209 34\"/><text x=\"252\" y=\"38\" text-anchor=\"middle\">thin shell</text><text x=\"247\" y=\"96\" text-anchor=\"middle\">4πr² dr</text>"
  ],
  [
   "Endpoint and open-interval extrema",
   "Endpoints can win",
   "mv11_3",
   "Evaluate endpoints and stationary points. Zero is the minimum. The left endpoint gives the largest value.",
   "Where is the maximum of x² on [−2,1]?",
   "<path class=\"\" d=\"M16 137H324M210 10V151\"/><path class=\"accent\" d=\"M66.00,29.00 69.38,34.00 72.75,38.89 76.12,43.65 79.50,48.30 82.88,52.83 86.25,57.24 89.62,61.53 93.00,65.70 96.38,69.76 99.75,73.69 103.12,77.51 106.50,81.21 109.88,84.79 113.25,88.25 116.62,91.59 120.00,94.81 123.38,97.92 126.75,100.90 130.12,103.77 133.50,106.52 136.88,109.15 140.25,111.66 143.62,114.05 147.00,116.33 150.38,118.48 153.75,120.52 157.12,122.44 160.50,124.24 163.88,125.92 167.25,127.48 170.62,128.93 174.00,130.25 177.38,131.46 180.75,132.54 184.12,133.51 187.50,134.36 190.88,135.09 194.25,135.71 197.62,136.20 201.00,136.58 204.38,136.84 207.75,136.97 211.12,136.99 214.50,136.89 217.88,136.68 221.25,136.34 224.62,135.89 228.00,135.31 231.38,134.62 234.75,133.81 238.12,132.88 241.50,131.83 244.88,130.67 248.25,129.38 251.62,127.98 255.00,126.45 258.38,124.81 261.75,123.05 265.12,121.17 268.50,119.18 271.88,117.06 275.25,114.83 278.62,112.47 282.00,110.00\"/><circle cx=\"66\" cy=\"29\" r=\"4\" class=\"head\"/><circle cx=\"210\" cy=\"137\" r=\"4\" class=\"head\"/><circle cx=\"282\" cy=\"110\" r=\"4\" class=\"head\"/><text x=\"98\" y=\"22\" text-anchor=\"middle\">(−2,4)</text><text x=\"299\" y=\"96\" text-anchor=\"middle\">(1,1)</text>"
  ]
 ],
 "Standard antiderivatives": [
  [
   "Numerator matching a radial denominator",
   "Split the numerator",
   "mv12_0",
   "Separate the derivative of the denominator from the constant. One part integrates to a log and the other to an arctangent.",
   "How does x+3 fit over x²+4?",
   "<rect x=\"23.0\" y=\"14\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"33\" text-anchor=\"middle\">(x+3)/(x²+4)</text><rect x=\"23.0\" y=\"64\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"83\" text-anchor=\"middle\">x/(x²+4)</text><rect x=\"172.0\" y=\"64\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"83\" text-anchor=\"middle\">3/(x²+4)</text><rect x=\"23.0\" y=\"116\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"135\" text-anchor=\"middle\">½ ln(x²+4)</text><rect x=\"172.0\" y=\"116\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"135\" text-anchor=\"middle\">³⁄₂ tan⁻¹(x/2)</text>"
  ],
  [
   "Scaled sine and cosine",
   "Scale the inverse sine",
   "mv12_1",
   "Put x=au with a positive. The factor a from dx cancels the a from the square root.",
   "Why is there no extra 1/a outside the primitive?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">∫ dx / √(a² − x²)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">∫ a du / (a√(1 − u²))</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">sin⁻¹(x/a) + C</text>"
  ],
  [
   "Scaled inverse-sine pattern",
   "Scale the inverse tangent",
   "mv12_2",
   "For a positive, the denominator contributes a² but dx only contributes a. One inverse power remains.",
   "Which factor survives when x=au?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">∫ dx / (a² + x²)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">∫ a du / (a²(1 + u²))</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">(1/a) tan⁻¹(x/a) + C</text>"
  ],
  [
   "Circular radical with factor x in denominator",
   "Sector plus triangle",
   "mv12_3",
   "For 0<x<a, the integral from zero to x of √(a²−t²) is a sector plus a right triangle. The sector angle from vertical is asin(x/a).",
   "How does geometry produce the primitive of a semicircle?",
   "<path class=\"\" d=\"M90 20V140H210\"/><path class=\"accent\" d=\"M90 20A120 120 0 0 1 210 140\"/><path class=\"fill-warn\" d=\"M90 140L162 44V140Z\"/><text x=\"138\" y=\"119\" text-anchor=\"middle\">△</text><text x=\"126\" y=\"156\" text-anchor=\"middle\">x</text><text x=\"110\" y=\"66\" text-anchor=\"middle\">θ</text><text x=\"259\" y=\"89\" text-anchor=\"middle\">radius a</text>"
  ]
 ],
 "Integration techniques": [
  [
   "Cover-up for simple roots",
   "Cover up one pole",
   "mv13_0",
   "Multiply by x−2 before substituting 2. The other term vanishes. The coefficient is 1/3.",
   "Which value isolates the coefficient of 1/(x−2)?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">1 / [(x−2)(x+1)]</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">1 = A(x+1) + B(x−2)</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">x = 2   →   1 = 3A</text>"
  ],
  [
   "Tangent odd or secant even strategy",
   "Save one sec² factor",
   "mv13_1",
   "With a positive even secant power, reserve sec²x dx. Replace the remaining pairs by 1+tan²x.",
   "When is tan x the convenient variable?",
   "<rect x=\"23.0\" y=\"16\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"35\" text-anchor=\"middle\">tan³x</text><rect x=\"122.33333333333333\" y=\"16\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"35\" text-anchor=\"middle\">sec²x</text><rect x=\"221.66666666666666\" y=\"16\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"35\" text-anchor=\"middle\">sec²x dx</text><rect x=\"23.0\" y=\"65\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"84\" text-anchor=\"middle\">u³</text><rect x=\"122.33333333333333\" y=\"65\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">1+u²</text><rect x=\"221.66666666666666\" y=\"65\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"84\" text-anchor=\"middle\">du</text><rect x=\"23.0\" y=\"113\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"132\" text-anchor=\"middle\">∫ (u³ + u⁵) du</text>"
  ],
  [
   "Cyclic integration by parts",
   "Integration by parts returns",
   "mv13_2",
   "For I=∫eˣ sin x dx, integrate by parts twice. Move the repeated integral across before dividing by two.",
   "What should you do when I returns with a minus sign?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">I = eˣ sin x − ∫ eˣ cos x dx</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">I = eˣ(sin x − cos x) − I</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">I = ½eˣ(sin x − cos x) + C</text>"
  ],
  [
   "Irreducible quadratic numerator",
   "Complete the square first",
   "mv13_3",
   "Translate the quadratic into a sum of squares. The resulting integral is an inverse tangent.",
   "What does a negative discriminant suggest?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">∫ dx / (x² + 6x + 13)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">∫ dx / ((x+3)² + 2²)</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">½ tan⁻¹((x+3)/2) + C</text>"
  ]
 ],
 "Definite integrals and area": [
  [
   "Integral with reciprocal logarithm symmetry",
   "Both integral limits move",
   "mv14_0",
   "For ∫ from x to x² of f(t) dt, the upper edge adds 2x f(x²) and the lower edge subtracts f(x). Assume f continuous.",
   "Which boundary contributes a minus sign?",
   "<rect x=\"74\" y=\"48\" width=\"165\" height=\"55\" rx=\"3\" class=\"fill-soft\"/><rect x=\"74\" y=\"48\" width=\"20\" height=\"55\" rx=\"3\" class=\"fill-warn\"/><rect x=\"239\" y=\"48\" width=\"42\" height=\"55\" rx=\"3\" class=\"fill-warn\"/><path class=\"\" d=\"M24 103H315\"/><text x=\"85\" y=\"34\" text-anchor=\"middle\">lost</text><text x=\"260\" y=\"34\" text-anchor=\"middle\">gained</text><text x=\"74\" y=\"121\" text-anchor=\"middle\">x</text><text x=\"239\" y=\"121\" text-anchor=\"middle\">x²</text><text x=\"170\" y=\"148\" text-anchor=\"middle\">illustration for x &gt; 1</text>"
  ],
  [
   "General Riemann sum grid",
   "Find the hidden dx",
   "mv14_1",
   "For right endpoints on [0,1], the width is 1/n and the sample is r/n. The sum for x² tends to 1/3.",
   "What does 1/n measure in a Riemann sum?",
   "<path class=\"\" d=\"M41 14V135H299\"/><rect x=\"41\" y=\"132\" width=\"42\" height=\"3\" rx=\"3\" class=\"fill-soft\"/><rect x=\"83\" y=\"123\" width=\"42\" height=\"12\" rx=\"3\" class=\"fill-soft\"/><rect x=\"125\" y=\"108\" width=\"42\" height=\"27\" rx=\"3\" class=\"fill-soft\"/><rect x=\"167\" y=\"87\" width=\"42\" height=\"48\" rx=\"3\" class=\"fill-soft\"/><rect x=\"209\" y=\"60\" width=\"42\" height=\"75\" rx=\"3\" class=\"fill-soft\"/><rect x=\"251\" y=\"27\" width=\"42\" height=\"108\" rx=\"3\" class=\"fill-soft\"/><path class=\"accent\" d=\"M41.00,135.00 44.94,134.97 48.88,134.89 52.81,134.76 56.75,134.58 60.69,134.34 64.62,134.05 68.56,133.71 72.50,133.31 76.44,132.86 80.38,132.36 84.31,131.81 88.25,131.20 92.19,130.54 96.12,129.83 100.06,129.07 104.00,128.25 107.94,127.38 111.88,126.46 115.81,125.48 119.75,124.45 123.69,123.37 127.62,122.24 131.56,121.05 135.50,119.81 139.44,118.52 143.38,117.18 147.31,115.78 151.25,114.33 155.19,112.83 159.12,111.27 163.06,109.66 167.00,108.00 170.94,106.29 174.88,104.52 178.81,102.70 182.75,100.83 186.69,98.90 190.62,96.93 194.56,94.90 198.50,92.81 202.44,90.68 206.38,88.49 210.31,86.25 214.25,83.95 218.19,81.61 222.12,79.21 226.06,76.75 230.00,74.25 233.94,71.69 237.88,69.08 241.81,66.42 245.75,63.70 249.69,60.93 253.62,58.11 257.56,55.24 261.50,52.31 265.44,49.33 269.38,46.30 273.31,43.22 277.25,40.08 281.19,36.89 285.12,33.64 289.06,30.35 293.00,27.00\"/><text x=\"80\" y=\"30\" text-anchor=\"middle\">n = 6</text><text x=\"41\" y=\"151\" text-anchor=\"middle\">0</text><text x=\"293\" y=\"151\" text-anchor=\"middle\">1</text>"
  ],
  [
   "Double-variable endpoint differentiation",
   "The whole strip can change",
   "mv14_2",
   "For F(x)=∫ from 0 to x of (t+x) dt, the moving edge contributes 2x. The entire strip also rises, contributing another x. Hence F′=3x.",
   "What if the integrand also contains x?",
   "<path class=\"\" d=\"M35 18V136H310\"/><path class=\"fill-soft\" d=\"M35 136V84L253 32V136Z\"/><path class=\"fill-warn\" d=\"M35 84L253 32V19L35 71Z\"/><rect x=\"253\" y=\"32\" width=\"20\" height=\"104\" rx=\"3\" class=\"fill-warn\"/><text x=\"121\" y=\"37\" text-anchor=\"middle\">height change</text><text x=\"298\" y=\"69\" text-anchor=\"middle\">edge</text><text x=\"253\" y=\"151\" text-anchor=\"middle\">x</text><text x=\"308\" y=\"151\" text-anchor=\"middle\">t</text>"
  ],
  [
   "Changing bounds during substitution",
   "Reversal changes orientation",
   "mv14_3",
   "The interval 0 to 1 becomes 1 to 0. The minus sign in dx cancels the reversed orientation.",
   "What happens to the bounds under u=1−x?",
   "<path class=\"\" d=\"M45 46H295l-8 -6m8 6l-8 6\"/><path class=\"accent\" d=\"M295 114H45l8 -6m-8 6l8 6\"/><text x=\"45\" y=\"32\" text-anchor=\"middle\">0</text><text x=\"295\" y=\"32\" text-anchor=\"middle\">1</text><text x=\"45\" y=\"139\" text-anchor=\"middle\">0</text><text x=\"295\" y=\"139\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"84\" text-anchor=\"middle\">u = 1 − x</text>"
  ]
 ],
 "Differential equations": [
  [
   "Polynomial degree eligibility",
   "Derivative order vs degree",
   "mv15_0",
   "For a polynomial in derivatives, read the exponent of the highest order derivative. A larger power on y′ does not decide it.",
   "Which exponent sets the degree?",
   "<rect x=\"23.0\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"70.66666666666666\" y=\"37\" text-anchor=\"middle\">(y″)³</text><rect x=\"122.33333333333333\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"37\" text-anchor=\"middle\">+ (y′)⁵</text><rect x=\"221.66666666666666\" y=\"18\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"37\" text-anchor=\"middle\">= x</text><rect x=\"23.0\" y=\"70\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"89\" text-anchor=\"middle\">order 2</text><rect x=\"172.0\" y=\"70\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"89\" text-anchor=\"middle\">degree 3</text><text x=\"170\" y=\"134\" text-anchor=\"middle\">highest derivative first</text>"
  ],
  [
   "One constant family of translated curves",
   "Eliminate the radius",
   "mv15_1",
   "Differentiate x²+y²=C. The constant disappears and x+yy′=0. At y=0 the circle has a vertical tangent.",
   "Which differential equation describes origin-centred circles?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><circle cx=\"170\" cy=\"85\" r=\"20\" class=\"\"/><circle cx=\"170\" cy=\"85\" r=\"41\" class=\"\"/><circle cx=\"170\" cy=\"85\" r=\"62\" class=\"\"/><path class=\"accent\" d=\"M170 85L207.2 35.4\"/><path class=\"\" d=\"M174 10.5L240 60\"/><text x=\"269\" y=\"48\" text-anchor=\"middle\">tangent</text>"
  ],
  [
   "Homogeneous equilibrium lines",
   "Homogeneous substitution",
   "mv15_2",
   "On an interval excluding x=0, write y=vx. The extra v term must be subtracted before separation.",
   "What term is lost if you forget the product rule?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">dy/dx = F(y/x)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">v + x dv/dx = F(v)</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">x dv/dx = F(v) − v</text>"
  ],
  [
   "Detect linearity in dependent variable",
   "Choose the dependent variable",
   "mv15_3",
   "Where the inverse derivative exists, invert first. Treat x as a function of y. The integrating factor is e^(−y²/2).",
   "Can a nonlinear equation in y become linear in x?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">dy/dx = 1/(xy + 1)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">dx/dy = yx + 1</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">dx/dy − yx = 1</text>"
  ]
 ],
 "Trigonometric functions & identities": [
  [
   "Quadrant sign table from coordinates",
   "Quadrant sign map",
   "mv16_0",
   "For sine, cosine and tangent, the positive sets in counterclockwise order are all three, sine, tangent and cosine. Axes need separate checks.",
   "Which functions stay positive in quadrant II?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><circle cx=\"170\" cy=\"85\" r=\"67\" class=\"\"/><text x=\"202\" y=\"61\" text-anchor=\"middle\">all</text><text x=\"141\" y=\"61\" text-anchor=\"middle\">sin</text><text x=\"141\" y=\"113\" text-anchor=\"middle\">tan</text><text x=\"202\" y=\"113\" text-anchor=\"middle\">cos</text>"
  ],
  [
   "Cosine arithmetic progression sum",
   "Cosines cancel in pairs",
   "mv16_1",
   "Supplementary angles have equal sine and opposite cosine. Add their horizontal projections to get zero.",
   "What happens to cos θ and cos(π−θ)?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><circle cx=\"170\" cy=\"85\" r=\"65\" class=\"\"/><path class=\"dash\" d=\"M118 85V46H222V85\"/><path class=\"accent\" d=\"M170 85L118 46\"/><path class=\"accent\" d=\"M170 85L222 46\"/><text x=\"95\" y=\"36\" text-anchor=\"middle\">π−θ</text><text x=\"242\" y=\"37\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Quadratic trig equations as algebra",
   "Discard the impossible root",
   "mv16_2",
   "Factor in u=sin x. Reject 2 before converting 1/2 into two angles.",
   "How many angles solve 2sin²x−5sin x+2=0 in [0,2π)?",
   "<rect x=\"23.0\" y=\"12\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"31\" text-anchor=\"middle\">u = 2</text><rect x=\"172.0\" y=\"12\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"31\" text-anchor=\"middle\">u = ½</text><rect x=\"23.0\" y=\"63\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"82\" text-anchor=\"middle\">outside [−1,1]</text><rect x=\"172.0\" y=\"63\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"82\" text-anchor=\"middle\">admissible</text><rect x=\"23.0\" y=\"114\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"133\" text-anchor=\"middle\">reject</text><rect x=\"172.0\" y=\"114\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"133\" text-anchor=\"middle\">π/6, 5π/6</text>"
  ],
  [
   "Equally spaced roots-of-unity trig sums",
   "Three rotating directions",
   "mv16_3",
   "Three equally spaced unit vectors have zero resultant. Their horizontal and vertical sums vanish separately.",
   "Why does a 120° shift kill a triple cosine sum?",
   "<circle cx=\"170\" cy=\"82\" r=\"68\" class=\"\"/><path class=\"accent\" d=\"M170 82L238.0 82.0\"/><path class=\"accent\" d=\"M170 82L136.0 140.88972745734185\"/><path class=\"accent\" d=\"M170 82L135.99999999999997 23.110272542658194\"/><text x=\"258\" y=\"85\" text-anchor=\"middle\">0°</text><text x=\"104\" y=\"24\" text-anchor=\"middle\">120°</text><text x=\"104\" y=\"145\" text-anchor=\"middle\">240°</text>"
  ]
 ],
 "Inverse trigonometric functions": [
  [
   "Tangent of principal inverse cosine",
   "Build a triangle from tan⁻¹",
   "mv17_0",
   "Take adjacent side 1 and opposite side x. The hypotenuse is √(1+x²), so the answer is x/√(1+x²).",
   "How do you find sin(tan⁻¹ x) for x positive?",
   "<path class=\"\" d=\"M54 133H265V27Z M251 133V119H265\"/><text x=\"160\" y=\"151\" text-anchor=\"middle\">1</text><text x=\"280\" y=\"80\" text-anchor=\"middle\">x</text><text x=\"137\" y=\"69\" text-anchor=\"middle\">√(1+x²)</text><text x=\"107\" y=\"123\" text-anchor=\"middle\">θ</text>"
  ],
  [
   "Arctangent subtraction quadrant correction",
   "Arctangent quadrant correction",
   "mv17_1",
   "The tangent is −1 but both angles are positive and their sum is below π. The sum lies in quadrant II, giving 3π/4.",
   "Why is tan⁻¹2 + tan⁻¹3 not −π/4?",
   "<path class=\"\" d=\"M16 85H324M170 10V151\"/><path class=\"accent\" d=\"M170 85L111 26\"/><path class=\"dash\" d=\"M170 85L229 144\"/><path class=\"accent\" d=\"M211 85A41 41 0 0 0 141 56\"/><text x=\"91\" y=\"25\" text-anchor=\"middle\">3π/4</text><text x=\"262\" y=\"144\" text-anchor=\"middle\">−π/4</text>"
  ],
  [
   "Negative arguments of remaining inverses",
   "Negative argument rules",
   "mv17_2",
   "Arcsin and arctan are odd. For arccos, reflection is around π/2 rather than 0.",
   "Which inverse function needs a π correction?",
   "<rect x=\"23.0\" y=\"14\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"33\" text-anchor=\"middle\">asin(−x)</text><rect x=\"172.0\" y=\"14\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"33\" text-anchor=\"middle\">−asin x</text><rect x=\"23.0\" y=\"65\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"84\" text-anchor=\"middle\">atan(−x)</text><rect x=\"172.0\" y=\"65\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"84\" text-anchor=\"middle\">−atan x</text><rect x=\"23.0\" y=\"116\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"135\" text-anchor=\"middle\">acos(−x)</text><rect x=\"172.0\" y=\"116\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"135\" text-anchor=\"middle\">π − acos x</text>"
  ],
  [
   "Inverse-angle equation reversible checks",
   "Complementary angles",
   "mv17_3",
   "For −1 ≤ x ≤ 1 the sum is π/2. At negative x, acos x exceeds π/2 and asin x is negative.",
   "What is asin x + acos x?",
   "<path class=\"\" d=\"M33 88H307\"/><path class=\"accent\" d=\"M33 58L239 58\"/><path class=\"dash\" d=\"M239 73L170 73\"/><circle cx=\"33\" cy=\"88\" r=\"4\" class=\"head\"/><text x=\"33\" y=\"110\" text-anchor=\"middle\">0</text><circle cx=\"170\" cy=\"88\" r=\"4\" class=\"head\"/><text x=\"170\" y=\"110\" text-anchor=\"middle\">π/2</text><circle cx=\"239\" cy=\"88\" r=\"4\" class=\"head\"/><text x=\"239\" y=\"110\" text-anchor=\"middle\">3π/4</text><circle cx=\"307\" cy=\"88\" r=\"4\" class=\"head\"/><text x=\"307\" y=\"110\" text-anchor=\"middle\">π</text><text x=\"155\" y=\"34\" text-anchor=\"middle\">acos(−1/√2) = 3π/4</text><text x=\"170\" y=\"144\" text-anchor=\"middle\">add −π/4 to reach π/2</text>"
  ]
 ],
 "Coordinates & straight lines": [
  [
   "Directed ratio from line evaluations",
   "External division",
   "mv18_0",
   "For A=0 and B=4, the external point is 6. The internal point is 3. External division uses a difference in the denominator.",
   "Where is P if AP:PB = 3:1 externally?",
   "<path class=\"\" d=\"M24 81H318\"/><circle cx=\"44\" cy=\"81\" r=\"4\" class=\"head\"/><text x=\"44\" y=\"103\" text-anchor=\"middle\">A = 0</text><circle cx=\"164\" cy=\"81\" r=\"4\" class=\"head\"/><text x=\"164\" y=\"103\" text-anchor=\"middle\">3</text><circle cx=\"204\" cy=\"81\" r=\"4\" class=\"head\"/><text x=\"204\" y=\"103\" text-anchor=\"middle\">B = 4</text><circle cx=\"284\" cy=\"81\" r=\"4\" class=\"head\"/><text x=\"284\" y=\"103\" text-anchor=\"middle\">P = 6</text><path class=\"dash\" d=\"M44 69V43H284V69\"/><text x=\"162\" y=\"33\" text-anchor=\"middle\">AP = 6</text>"
  ],
  [
   "Triangle side-length weighted test",
   "Three lines and an inradius",
   "mv18_1",
   "For perpendicular legs 3 and 4 and hypotenuse 5, area divided by semiperimeter gives r=1. The centre lies one unit from both axes.",
   "How does a right triangle give its inradius quickly?",
   "<path class=\"\" d=\"M88 133H248L88 13Z\"/><circle cx=\"128\" cy=\"93\" r=\"40\" class=\"accent\"/><circle cx=\"128\" cy=\"93\" r=\"4\" class=\"head\"/><text x=\"72\" y=\"76\" text-anchor=\"middle\">3</text><text x=\"168\" y=\"151\" text-anchor=\"middle\">4</text><text x=\"189\" y=\"69\" text-anchor=\"middle\">5</text>"
  ],
  [
   "Slope-free triangle height",
   "Vertical lines without slope",
   "mv18_2",
   "Rotate the normal (a,b) by a quarter turn to (−b,a). For x=2 the normal is horizontal and the direction vertical.",
   "Which vector points along ax+by+c=0?",
   "<path class=\"\" d=\"M16 85H324M85 10V151\"/><path class=\"accent\" d=\"M191 14L191 151\"/><path class=\"\" d=\"M191 85H282l-7 -5m7 5l-7 5M191 85V28l-6 8m6 -8l6 8\"/><text x=\"249\" y=\"72\" text-anchor=\"middle\">normal</text><text x=\"217\" y=\"22\" text-anchor=\"middle\">x = 2</text>"
  ],
  [
   "Two given parallel lines: equidistant line",
   "A pencil through one point",
   "mv18_3",
   "Every line goes through the intersection of the two nonparallel generators. Include L₂ separately to cover the entire pencil.",
   "What is shared by L₁ + λL₂ = 0?",
   "<path class=\"dash\" d=\"M35 25L305 145\"/><path class=\"dash\" d=\"M35 54L305 116\"/><path class=\"dash\" d=\"M35 83L305 87\"/><path class=\"dash\" d=\"M35 112L305 58\"/><path class=\"dash\" d=\"M35 141L305 29\"/><path class=\"accent\" d=\"M170 16L170 154\"/><circle cx=\"170\" cy=\"85\" r=\"6\" class=\"head\"/><text x=\"199\" y=\"49\" text-anchor=\"middle\">P</text>"
  ]
 ],
 "Circles": [
  [
   "Circle from centre and tangent line",
   "Diameter endpoints determine a circle",
   "mv19_0",
   "At a point P other than A,B the angle APB is right. Thus (P−A)·(P−B)=0. The equation also includes A and B.",
   "Why does a dot product give the diameter circle?",
   "<circle cx=\"170\" cy=\"86\" r=\"66\" class=\"\"/><path class=\"\" d=\"M104 86H236\"/><path class=\"accent\" d=\"M104 86L170 20L236 86\"/><path class=\"\" d=\"M162 28L170 36L178 28\"/><text x=\"88\" y=\"90\" text-anchor=\"middle\">A</text><text x=\"251\" y=\"90\" text-anchor=\"middle\">B</text><text x=\"189\" y=\"17\" text-anchor=\"middle\">P</text>"
  ],
  [
   "Central angle and chord length",
   "Central and inscribed angles",
   "mv19_1",
   "With the inscribed vertex on the major arc, the central angle over the minor arc is twice the inscribed angle.",
   "Which angle is double for the same intercepted arc?",
   "<circle cx=\"170\" cy=\"82\" r=\"66\" class=\"\"/><path class=\"\" d=\"M117.2 121.6L170 16L222.8 121.6\"/><path class=\"accent\" d=\"M117.2 121.6L170 82L222.8 121.6\"/><text x=\"170\" y=\"57\" text-anchor=\"middle\">θ</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">2θ</text>"
  ],
  [
   "Number of common tangents",
   "Common tangent count",
   "mv19_2",
   "For two separate circles there are four common tangents. At external contact the two transverse tangents merge into one.",
   "What changes at external contact?",
   "<circle cx=\"49\" cy=\"79\" r=\"29\" class=\"\"/><circle cx=\"219\" cy=\"79\" r=\"29\" class=\"\"/><circle cx=\"127\" cy=\"79\" r=\"29\" class=\"\"/><circle cx=\"277\" cy=\"79\" r=\"29\" class=\"\"/><path class=\"\" d=\"M16 50H159M16 108H159M185 50H315M185 108H315\"/><path class=\"accent\" d=\"M39 24.52L137 133.48M39 133.48L137 24.52M248 24V134\"/><text x=\"88\" y=\"151\" text-anchor=\"middle\">4</text><text x=\"248\" y=\"151\" text-anchor=\"middle\">3</text>"
  ],
  [
   "Concentric circles as exceptional radical loci",
   "Concentric ring shortcut",
   "mv19_3",
   "A chord of the outer circle tangent to the inner has half-length √(R²−r²). The annulus area equals π times this half-length squared.",
   "How can one chord determine annular area?",
   "<circle cx=\"170\" cy=\"84\" r=\"65\" class=\"fill-soft\"/><circle cx=\"170\" cy=\"84\" r=\"33\" class=\"\"/><path class=\"accent\" d=\"M114 51L226 51\"/><path class=\"\" d=\"M170 51V84L226 51\"/><text x=\"170\" y=\"39\" text-anchor=\"middle\">length 2ℓ</text><text x=\"158\" y=\"72\" text-anchor=\"middle\">r</text><text x=\"212\" y=\"81\" text-anchor=\"middle\">R</text>"
  ]
 ],
 "Parabola": [
  [
   "Parabola as a quadratic graph",
   "One height, two roots",
   "mv20_0",
   "For y=x² and h>0, the roots are ±√h and the width is 2√h. At h=0 the two points coincide.",
   "How far apart are the intersections with y=h?",
   "<path class=\"\" d=\"M16 134H324M170 10V151\"/><path class=\"accent\" d=\"M51.00,20.32 54.72,27.31 58.44,34.09 62.16,40.64 65.88,46.96 69.59,53.07 73.31,58.95 77.03,64.62 80.75,70.06 84.47,75.27 88.19,80.27 91.91,85.04 95.62,89.59 99.34,93.92 103.06,98.03 106.78,101.92 110.50,105.58 114.22,109.02 117.94,112.24 121.66,115.24 125.38,118.01 129.09,120.57 132.81,122.90 136.53,125.01 140.25,126.89 143.97,128.56 147.69,130.00 151.41,131.22 155.12,132.22 158.84,133.00 162.56,133.56 166.28,133.89 170.00,134.00 173.72,133.89 177.44,133.56 181.16,133.00 184.88,132.22 188.59,131.22 192.31,130.00 196.03,128.56 199.75,126.89 203.47,125.01 207.19,122.90 210.91,120.57 214.62,118.01 218.34,115.24 222.06,112.24 225.78,109.02 229.50,105.58 233.22,101.92 236.94,98.03 240.66,93.92 244.38,89.59 248.09,85.04 251.81,80.27 255.53,75.27 259.25,70.06 262.97,64.62 266.69,58.95 270.41,53.07 274.12,46.96 277.84,40.64 281.56,34.09 285.28,27.31 289.00,20.32\"/><path class=\"\" d=\"M42 76L298 76\"/><circle cx=\"85\" cy=\"76\" r=\"4\" class=\"head\"/><circle cx=\"255\" cy=\"76\" r=\"4\" class=\"head\"/><text x=\"60\" y=\"64\" text-anchor=\"middle\">−√h</text><text x=\"280\" y=\"64\" text-anchor=\"middle\">√h</text>"
  ],
  [
   "Distance ratio and opening independent of coordinate choice",
   "Focus distance grows linearly",
   "mv20_1",
   "For a positive a, the distance is x+a. At x=3a the distance is 4a, independent of the sign of y.",
   "What is the focal distance on y²=4ax?",
   "<path class=\"\" d=\"M87 15V151M40 83H295\"/><path class=\"accent\" d=\"M188 15Q52 83 188 151\"/><circle cx=\"137\" cy=\"83\" r=\"4\" class=\"head\"/><path class=\"\" d=\"M137 83L171 24\"/><path class=\"dash\" d=\"M87 24H171\"/><text x=\"129\" y=\"16\" text-anchor=\"middle\">4a</text><text x=\"137\" y=\"101\" text-anchor=\"middle\">F</text><text x=\"217\" y=\"27\" text-anchor=\"middle\">P</text>"
  ],
  [
   "Focal chord endpoint distances",
   "Focal chord parameter partner",
   "mv20_2",
   "For y²=4ax, a focal chord has t₁t₂=−1. A point on the upper arm pairs with one on the lower arm, here −1/2.",
   "Which parameter pairs with t=2?",
   "<rect x=\"23.0\" y=\"10\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"29\" text-anchor=\"middle\">P(t) = (at², 2at)</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"65\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">line through F   →   t₁t₂ = −1</text><text x=\"170\" y=\"112\" text-anchor=\"middle\">↓</text><rect x=\"23.0\" y=\"120\" width=\"294.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"139\" text-anchor=\"middle\">2 ↔ −½</text>"
  ],
  [
   "Parameter signs and point heights",
   "Same abscissa, horizontal sum",
   "mv20_3",
   "The points at ±t have equal x and opposite y. Their position vectors sum to (2at²,0).",
   "What does adding the two position vectors cancel?",
   "<path class=\"\" d=\"M30 84H303\"/><path class=\"accent\" d=\"M225 19Q-35 84 225 149\"/><path class=\"\" d=\"M95 84L155 39.84M95 84L155 128.16\"/><path class=\"dash\" d=\"M155 39.84V128.16\"/><path class=\"accent\" d=\"M95 84L215 84\"/><text x=\"212\" y=\"74\" text-anchor=\"middle\">sum</text>"
  ]
 ],
 "Ellipse": [
  [
   "Focal distance sum and eccentricity limits",
   "Triangle with constant perimeter",
   "mv21_0",
   "The two sloping sides sum to 2a. The base is 2c. Perimeter stays 2(a+c) as P moves.",
   "What is the perimeter of PF₁F₂?",
   "<ellipse cx=\"170\" cy=\"82\" rx=\"105\" ry=\"63\"/><path class=\"accent\" d=\"M86 82L170 19L254 82Z\"/><text x=\"86\" y=\"101\" text-anchor=\"middle\">F₁</text><text x=\"254\" y=\"101\" text-anchor=\"middle\">F₂</text><text x=\"170\" y=\"100\" text-anchor=\"middle\">2c</text><text x=\"184\" y=\"16\" text-anchor=\"middle\">P</text>"
  ],
  [
   "Longest and shortest central chord",
   "Longest and shortest central chords",
   "mv21_1",
   "Every central chord lies between 2b and 2a. Here the horizontal major axis is longest.",
   "Which central chord is shortest?",
   "<ellipse cx=\"170\" cy=\"82\" rx=\"105\" ry=\"63\"/><path class=\"accent\" d=\"M65 82L275 82\"/><path class=\"\" d=\"M170 19V145\"/><text x=\"112\" y=\"70\" text-anchor=\"middle\">2a</text><text x=\"184\" y=\"118\" text-anchor=\"middle\">2b</text>"
  ],
  [
   "Area inside ellipse between eccentric angles",
   "Ellipse inside its rectangle",
   "mv21_2",
   "Divide πab by 4ab. The fraction π/4 stays constant under unequal axis scaling.",
   "What fraction of the bounding rectangle is filled?",
   "<rect x=\"65\" y=\"19\" width=\"210\" height=\"126\" rx=\"3\" class=\"fill-soft\"/><ellipse cx=\"170\" cy=\"82\" rx=\"105\" ry=\"63\" class=\"fill-warn\"/><text x=\"170\" y=\"86\" text-anchor=\"middle\">πab</text><text x=\"289\" y=\"86\" text-anchor=\"middle\">2b</text><text x=\"170\" y=\"159\" text-anchor=\"middle\">2a</text>"
  ],
  [
   "Radius in a prescribed polar direction",
   "Radius along a diagonal",
   "mv21_3",
   "Set x=y=r/√2. Then r² = 2a²b²/(a²+b²). Use the major and minor radii as bounds.",
   "Is the polar radius at 45° the average of a and b?",
   "<ellipse cx=\"170\" cy=\"82\" rx=\"105\" ry=\"63\"/><path class=\"\" d=\"M65 82H275M170 19V145\"/><path class=\"accent\" d=\"M170 82L224.02 27.98\"/><text x=\"208\" y=\"72\" text-anchor=\"middle\">45°</text><text x=\"184\" y=\"54\" text-anchor=\"middle\">r</text>"
  ]
 ],
 "Hyperbola": [
  [
   "Shifted hyperbola and vertical transverse axis",
   "Where the transverse axis stops",
   "mv22_0",
   "For x²/a²−y²/b²=1, x²≥a². No real point lies inside the shaded vertical strip.",
   "Can a point lie between the vertex lines?",
   "<rect x=\"122\" y=\"13\" width=\"96\" height=\"138\" rx=\"3\" class=\"fill-soft\"/><path class=\"accent\" d=\"M77.39,17.65 79.43,19.60 81.46,21.55 83.47,23.50 85.45,25.45 87.42,27.40 89.36,29.35 91.27,31.30 93.16,33.25 95.02,35.20 96.85,37.15 98.64,39.10 100.40,41.05 102.12,43.00 103.79,44.95 105.42,46.90 107.00,48.85 108.53,50.80 110.00,52.75 111.41,54.70 112.75,56.65 114.02,58.60 115.22,60.55 116.33,62.50 117.36,64.45 118.30,66.40 119.14,68.35 119.89,70.30 120.52,72.25 121.05,74.20 121.46,76.15 121.76,78.10 121.94,80.05 122.00,82.00 121.94,83.95 121.76,85.90 121.46,87.85 121.05,89.80 120.52,91.75 119.89,93.70 119.14,95.65 118.30,97.60 117.36,99.55 116.33,101.50 115.22,103.45 114.02,105.40 112.75,107.35 111.41,109.30 110.00,111.25 108.53,113.20 107.00,115.15 105.42,117.10 103.79,119.05 102.12,121.00 100.40,122.95 98.64,124.90 96.85,126.85 95.02,128.80 93.16,130.75 91.27,132.70 89.36,134.65 87.42,136.60 85.45,138.55 83.47,140.50 81.46,142.45 79.43,144.40 77.39,146.35\"/><path class=\"accent\" d=\"M262.61,17.65 260.57,19.60 258.54,21.55 256.53,23.50 254.55,25.45 252.58,27.40 250.64,29.35 248.73,31.30 246.84,33.25 244.98,35.20 243.15,37.15 241.36,39.10 239.60,41.05 237.88,43.00 236.21,44.95 234.58,46.90 233.00,48.85 231.47,50.80 230.00,52.75 228.59,54.70 227.25,56.65 225.98,58.60 224.78,60.55 223.67,62.50 222.64,64.45 221.70,66.40 220.86,68.35 220.11,70.30 219.48,72.25 218.95,74.20 218.54,76.15 218.24,78.10 218.06,80.05 218.00,82.00 218.06,83.95 218.24,85.90 218.54,87.85 218.95,89.80 219.48,91.75 220.11,93.70 220.86,95.65 221.70,97.60 222.64,99.55 223.67,101.50 224.78,103.45 225.98,105.40 227.25,107.35 228.59,109.30 230.00,111.25 231.47,113.20 233.00,115.15 234.58,117.10 236.21,119.05 237.88,121.00 239.60,122.95 241.36,124.90 243.15,126.85 244.98,128.80 246.84,130.75 248.73,132.70 250.64,134.65 252.58,136.60 254.55,138.55 256.53,140.50 258.54,142.45 260.57,144.40 262.61,146.35\"/><path class=\"\" d=\"M28 82H312\"/><text x=\"170\" y=\"61\" text-anchor=\"middle\">no points</text><text x=\"142\" y=\"105\" text-anchor=\"middle\">−a</text><text x=\"199\" y=\"105\" text-anchor=\"middle\">a</text>"
  ],
  [
   "Eccentricity determines aspect ratio",
   "Eccentricity from one triangle",
   "mv22_1",
   "For a hyperbola c²=a²+b². Use c as the hypotenuse, so e=c/a is greater than one.",
   "Which side gives the focus distance?",
   "<path class=\"\" d=\"M71 133H263V37Z M249 133V119H263\"/><text x=\"166\" y=\"149\" text-anchor=\"middle\">a</text><text x=\"281\" y=\"86\" text-anchor=\"middle\">b</text><text x=\"153\" y=\"72\" text-anchor=\"middle\">c</text><text x=\"99\" y=\"34\" text-anchor=\"middle\">e &gt; 1</text>"
  ],
  [
   "Geometric limiting asymptote gap",
   "Two branches from one equation",
   "mv22_2",
   "Interchanging the nearer focus reverses the signed difference. Keeping only one sign discards a branch.",
   "Why must a focal difference use absolute value?",
   "<path class=\"accent\" d=\"M77.39,17.65 79.43,19.60 81.46,21.55 83.47,23.50 85.45,25.45 87.42,27.40 89.36,29.35 91.27,31.30 93.16,33.25 95.02,35.20 96.85,37.15 98.64,39.10 100.40,41.05 102.12,43.00 103.79,44.95 105.42,46.90 107.00,48.85 108.53,50.80 110.00,52.75 111.41,54.70 112.75,56.65 114.02,58.60 115.22,60.55 116.33,62.50 117.36,64.45 118.30,66.40 119.14,68.35 119.89,70.30 120.52,72.25 121.05,74.20 121.46,76.15 121.76,78.10 121.94,80.05 122.00,82.00 121.94,83.95 121.76,85.90 121.46,87.85 121.05,89.80 120.52,91.75 119.89,93.70 119.14,95.65 118.30,97.60 117.36,99.55 116.33,101.50 115.22,103.45 114.02,105.40 112.75,107.35 111.41,109.30 110.00,111.25 108.53,113.20 107.00,115.15 105.42,117.10 103.79,119.05 102.12,121.00 100.40,122.95 98.64,124.90 96.85,126.85 95.02,128.80 93.16,130.75 91.27,132.70 89.36,134.65 87.42,136.60 85.45,138.55 83.47,140.50 81.46,142.45 79.43,144.40 77.39,146.35\"/><path class=\"accent\" d=\"M262.61,17.65 260.57,19.60 258.54,21.55 256.53,23.50 254.55,25.45 252.58,27.40 250.64,29.35 248.73,31.30 246.84,33.25 244.98,35.20 243.15,37.15 241.36,39.10 239.60,41.05 237.88,43.00 236.21,44.95 234.58,46.90 233.00,48.85 231.47,50.80 230.00,52.75 228.59,54.70 227.25,56.65 225.98,58.60 224.78,60.55 223.67,62.50 222.64,64.45 221.70,66.40 220.86,68.35 220.11,70.30 219.48,72.25 218.95,74.20 218.54,76.15 218.24,78.10 218.06,80.05 218.00,82.00 218.06,83.95 218.24,85.90 218.54,87.85 218.95,89.80 219.48,91.75 220.11,93.70 220.86,95.65 221.70,97.60 222.64,99.55 223.67,101.50 224.78,103.45 225.98,105.40 227.25,107.35 228.59,109.30 230.00,111.25 231.47,113.20 233.00,115.15 234.58,117.10 236.21,119.05 237.88,121.00 239.60,122.95 241.36,124.90 243.15,126.85 244.98,128.80 246.84,130.75 248.73,132.70 250.64,134.65 252.58,136.60 254.55,138.55 256.53,140.50 258.54,142.45 260.57,144.40 262.61,146.35\"/><circle cx=\"108.15\" cy=\"82\" r=\"4\" class=\"head\"/><circle cx=\"231.85\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"42\" y=\"34\" text-anchor=\"middle\">−2a</text><text x=\"299\" y=\"34\" text-anchor=\"middle\">+2a</text><text x=\"170\" y=\"151\" text-anchor=\"middle\">left distance − right distance</text>"
  ],
  [
   "Hyperbola from intersecting asymptotes",
   "Foci lie outside the vertices",
   "mv22_3",
   "For a horizontal hyperbola c>a. On each side the vertex comes before the focus when moving away from the centre.",
   "What is the order along the transverse axis?",
   "<path class=\"\" d=\"M16 82H324\"/><circle cx=\"40\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"40\" y=\"104\" text-anchor=\"middle\">−c</text><circle cx=\"105\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"105\" y=\"104\" text-anchor=\"middle\">−a</text><circle cx=\"170\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\">0</text><circle cx=\"235\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"235\" y=\"104\" text-anchor=\"middle\">a</text><circle cx=\"300\" cy=\"82\" r=\"4\" class=\"head\"/><text x=\"300\" y=\"104\" text-anchor=\"middle\">c</text><text x=\"170\" y=\"43\" text-anchor=\"middle\">focus · vertex · centre · vertex · focus</text>"
  ]
 ],
 "Three-dimensional geometry": [
  [
   "Directed direction cosine sign selection",
   "Direction ratios need normalising",
   "mv23_0",
   "Divide each coordinate by √49=7. Opposite orientation reverses all three signs together.",
   "How do you turn (2,−3,6) into direction cosines?",
   "<rect x=\"23.0\" y=\"17\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"36\" text-anchor=\"middle\">2</text><rect x=\"122.33333333333333\" y=\"17\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"36\" text-anchor=\"middle\">-3</text><rect x=\"221.66666666666666\" y=\"17\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"36\" text-anchor=\"middle\">6</text><text x=\"170\" y=\"82\" text-anchor=\"middle\">divide by 7</text><rect x=\"23.0\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"70.66666666666666\" y=\"123\" text-anchor=\"middle\">2/7</text><rect x=\"122.33333333333333\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"123\" text-anchor=\"middle\">−3/7</text><rect x=\"221.66666666666666\" y=\"104\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"123\" text-anchor=\"middle\">6/7</text>"
  ],
  [
   "Line segment length from its parameter interval",
   "Read a segment from t",
   "mv23_1",
   "For A+t(B−A), zero is A and one is B. Values beyond the interval reach line extensions.",
   "Which values of t stay inside AB?",
   "<path class=\"\" d=\"M24 78H316\"/><path class=\"accent\" d=\"M98 78L242 78\"/><circle cx=\"26\" cy=\"78\" r=\"4\" class=\"head\"/><text x=\"26\" y=\"100\" text-anchor=\"middle\">−½</text><circle cx=\"98\" cy=\"78\" r=\"4\" class=\"head\"/><text x=\"98\" y=\"100\" text-anchor=\"middle\">0</text><circle cx=\"242\" cy=\"78\" r=\"4\" class=\"head\"/><text x=\"242\" y=\"100\" text-anchor=\"middle\">1</text><circle cx=\"314\" cy=\"78\" r=\"4\" class=\"head\"/><text x=\"314\" y=\"100\" text-anchor=\"middle\">³⁄₂</text><text x=\"98\" y=\"59\" text-anchor=\"middle\">A</text><text x=\"242\" y=\"59\" text-anchor=\"middle\">B</text>"
  ],
  [
   "Closest endpoints explicit two-by-two system",
   "Clamp the nearest parameter",
   "mv23_2",
   "Minimise on the segment, not the infinite line. A projection parameter above 1 makes B the nearest endpoint.",
   "What if the perpendicular foot lies beyond B?",
   "<path class=\"\" d=\"M31 118H295\"/><path class=\"accent\" d=\"M52 118L201 118\"/><path class=\"dash\" d=\"M275 36V118\"/><path class=\"\" d=\"M201 118L275 36\"/><circle cx=\"275\" cy=\"36\" r=\"4\" class=\"head\"/><text x=\"275\" y=\"23\" text-anchor=\"middle\">P</text><text x=\"52\" y=\"141\" text-anchor=\"middle\">A</text><text x=\"201\" y=\"141\" text-anchor=\"middle\">B</text><text x=\"275\" y=\"141\" text-anchor=\"middle\">foot</text>"
  ],
  [
   "Condition that a point lies on a line",
   "One point, three parameter tests",
   "mv23_3",
   "Each nonzero direction component must give the same t. The third coordinate fails. For a zero direction component compare coordinates directly.",
   "Does (3,5,6) lie on (1,1,1)+t(1,2,3)?",
   "<rect x=\"23.0\" y=\"15\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"34\" text-anchor=\"middle\">x</text><rect x=\"122.33333333333333\" y=\"15\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"34\" text-anchor=\"middle\">y</text><rect x=\"221.66666666666666\" y=\"15\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"34\" text-anchor=\"middle\">z</text><rect x=\"23.0\" y=\"66\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"85\" text-anchor=\"middle\">(3−1)/1</text><rect x=\"122.33333333333333\" y=\"66\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"85\" text-anchor=\"middle\">(5−1)/2</text><rect x=\"221.66666666666666\" y=\"66\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"85\" text-anchor=\"middle\">(6−1)/3</text><rect x=\"23.0\" y=\"117\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"136\" text-anchor=\"middle\">2</text><rect x=\"122.33333333333333\" y=\"117\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"136\" text-anchor=\"middle\">2</text><rect x=\"221.66666666666666\" y=\"117\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"136\" text-anchor=\"middle\">5/3</text>"
  ]
 ],
 "Vector algebra": [
  [
   "Cauchy–Schwarz equality and bounds",
   "When Cauchy becomes equality",
   "mv24_0",
   "Parallel and antiparallel vectors both give equality in |a·b|≤|a||b|. Zero vectors also satisfy equality.",
   "When is the absolute dot product maximal for fixed lengths?",
   "<rect x=\"23.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"36\" text-anchor=\"middle\">same direction</text><rect x=\"172.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"36\" text-anchor=\"middle\">opposite direction</text><path class=\"\" d=\"M95 50V90m-5 -6l5 6 5 -6M245 50V90m-5 -6l5 6 5 -6\"/><rect x=\"23.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"117\" text-anchor=\"middle\">cos θ = 1</text><rect x=\"172.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"117\" text-anchor=\"middle\">cos θ = −1</text>"
  ],
  [
   "Area from diagonal vectors",
   "Cross product gives twice the triangle",
   "mv24_1",
   "The parallelogram splits into two equal triangles. Area of triangle ABC is half the magnitude of AB × AC.",
   "Which half must you keep?",
   "<path class=\"\" d=\"M42 129L105 32H296L233 129Z\"/><path class=\"fill-warn\" d=\"M42 129L105 32L233 129Z\"/><text x=\"111\" y=\"97\" text-anchor=\"middle\">½</text><text x=\"226\" y=\"70\" text-anchor=\"middle\">½</text>"
  ],
  [
   "Coplanarity of four position vectors",
   "Coplanar but not parallel",
   "mv24_2",
   "Yes. For c=a+b all three lie in one plane. The base can have area while the height vanishes.",
   "Can a triple product vanish with no parallel pair?",
   "<path class=\"\" d=\"M51 129L120 37H292L223 129Z\"/><path class=\"accent\" d=\"M51 129L292 37\"/><text x=\"77\" y=\"72\" text-anchor=\"middle\">b</text><text x=\"138\" y=\"145\" text-anchor=\"middle\">a</text><text x=\"177\" y=\"70\" text-anchor=\"middle\">a+b</text>"
  ],
  [
   "Section and centroid as affine combinations",
   "Weights cross over",
   "mv24_3",
   "If AP:PB=3:1 then P is closer to B. Its position is (A+3B)/4.",
   "Which endpoint gets the larger coefficient?",
   "<path class=\"\" d=\"M42 80L298 80\"/><circle cx=\"42\" cy=\"80\" r=\"4\" class=\"head\"/><text x=\"42\" y=\"102\" text-anchor=\"middle\">A</text><circle cx=\"234\" cy=\"80\" r=\"4\" class=\"head\"/><text x=\"234\" y=\"102\" text-anchor=\"middle\">P</text><circle cx=\"298\" cy=\"80\" r=\"4\" class=\"head\"/><text x=\"298\" y=\"102\" text-anchor=\"middle\">B</text><text x=\"138\" y=\"59\" text-anchor=\"middle\">3 parts</text><text x=\"266\" y=\"59\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"143\" text-anchor=\"middle\">¼ A + ¾ B</text>"
  ]
 ],
 "Statistics": [
  [
   "Adding or deleting one observation",
   "Change the measurement scale",
   "mv25_0",
   "Translation shifts the mean only. Scaling multiplies standard deviation by 3 and variance by 9.",
   "Which statistics change when y=3x+5?",
   "<rect x=\"23.0\" y=\"15\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"34\" text-anchor=\"middle\">mean</text><rect x=\"122.33333333333333\" y=\"15\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"34\" text-anchor=\"middle\">SD</text><rect x=\"221.66666666666666\" y=\"15\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"34\" text-anchor=\"middle\">variance</text><rect x=\"23.0\" y=\"67\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"86\" text-anchor=\"middle\">μ</text><rect x=\"122.33333333333333\" y=\"67\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"86\" text-anchor=\"middle\">σ</text><rect x=\"221.66666666666666\" y=\"67\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"86\" text-anchor=\"middle\">σ²</text><rect x=\"23.0\" y=\"119\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"138\" text-anchor=\"middle\">3μ+5</text><rect x=\"122.33333333333333\" y=\"119\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"138\" text-anchor=\"middle\">3σ</text><rect x=\"221.66666666666666\" y=\"119\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"269.3333333333333\" y=\"138\" text-anchor=\"middle\">9σ²</text>"
  ],
  [
   "Replace one observation without changing count",
   "Correct a recorded observation",
   "mv25_1",
   "Replacing 8 by 3 subtracts 5 from the sum and 55 from the sum of squares. Update both before recomputing variance.",
   "What must change besides the total?",
   "<rect x=\"23.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"36\" text-anchor=\"middle\">8 → 3</text><rect x=\"172.0\" y=\"17\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"36\" text-anchor=\"middle\">64 → 9</text><path class=\"\" d=\"M95 50V90m-5 -6l5 6 5 -6M245 50V90m-5 -6l5 6 5 -6\"/><rect x=\"23.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"117\" text-anchor=\"middle\">Σx − 5</text><rect x=\"172.0\" y=\"98\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"117\" text-anchor=\"middle\">Σx² − 55</text>"
  ],
  [
   "Pairwise squared distance identity",
   "Variance from pairwise gaps",
   "mv25_2",
   "For 1, 2, 4 the squared gaps sum to 14. Divide by n²=9 for population variance.",
   "How can you avoid a fractional mean?",
   "<path class=\"\" d=\"M62 119L140 32L272 119Z\"/><text x=\"62\" y=\"139\" text-anchor=\"middle\">1</text><text x=\"140\" y=\"20\" text-anchor=\"middle\">2</text><text x=\"272\" y=\"139\" text-anchor=\"middle\">4</text><text x=\"81\" y=\"69\" text-anchor=\"middle\">1²</text><text x=\"224\" y=\"69\" text-anchor=\"middle\">2²</text><text x=\"167\" y=\"110\" text-anchor=\"middle\">3²</text>"
  ],
  [
   "Bounds on variance and mean deviation",
   "Maximum spread on a bounded interval",
   "mv25_3",
   "Half the mass at each endpoint reaches (b−a)²/4. An odd number of equally weighted observations cannot attain equality for a<b.",
   "Where must the observations sit for maximum variance?",
   "<path class=\"\" d=\"M40 126H300\"/><circle cx=\"65\" cy=\"112\" r=\"8\" class=\"head\"/><circle cx=\"275\" cy=\"112\" r=\"8\" class=\"head\"/><circle cx=\"65\" cy=\"89\" r=\"8\" class=\"head\"/><circle cx=\"275\" cy=\"89\" r=\"8\" class=\"head\"/><circle cx=\"65\" cy=\"66\" r=\"8\" class=\"head\"/><circle cx=\"275\" cy=\"66\" r=\"8\" class=\"head\"/><circle cx=\"65\" cy=\"43\" r=\"8\" class=\"head\"/><circle cx=\"275\" cy=\"43\" r=\"8\" class=\"head\"/><text x=\"65\" y=\"145\" text-anchor=\"middle\">a</text><text x=\"275\" y=\"145\" text-anchor=\"middle\">b</text><text x=\"170\" y=\"74\" text-anchor=\"middle\">empty middle</text>"
  ]
 ],
 "Probability & random variables": [
  [
   "Bayes posterior odds shortcut",
   "Bayes with actual counts",
   "mv26_0",
   "Of 800 items from A at 1% defects and 200 from B at 6%, 8 and 12 are defective. Given a defect, P(B)=12/20.",
   "Which source is more likely given a defect?",
   "<rect x=\"23.0\" y=\"12\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"31\" text-anchor=\"middle\">A · 800</text><rect x=\"172.0\" y=\"12\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"244.5\" y=\"31\" text-anchor=\"middle\">B · 200</text><rect x=\"23.0\" y=\"61\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"80\" text-anchor=\"middle\">8 defects</text><rect x=\"172.0\" y=\"61\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"80\" text-anchor=\"middle\">12 defects</text><rect x=\"23.0\" y=\"112\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"95.5\" y=\"131\" text-anchor=\"middle\">40%</text><rect x=\"172.0\" y=\"112\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"131\" text-anchor=\"middle\">60%</text>"
  ],
  [
   "Indicator expectation for counts",
   "Expected fixed points",
   "mv26_1",
   "For four elements each position has match probability 1/4. Linearity gives expectation 1 without independence.",
   "How many elements stay in place in a random permutation?",
   "<rect x=\"23.0\" y=\"18\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"37\" text-anchor=\"middle\">A</text><rect x=\"97.5\" y=\"18\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"132.75\" y=\"37\" text-anchor=\"middle\">B</text><rect x=\"172.0\" y=\"18\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"37\" text-anchor=\"middle\">C</text><rect x=\"246.5\" y=\"18\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"37\" text-anchor=\"middle\">D</text><rect x=\"23.0\" y=\"64\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"58.25\" y=\"83\" text-anchor=\"middle\">C</text><rect x=\"97.5\" y=\"64\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"132.75\" y=\"83\" text-anchor=\"middle\">B</text><rect x=\"172.0\" y=\"64\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"207.25\" y=\"83\" text-anchor=\"middle\">D</text><rect x=\"246.5\" y=\"64\" width=\"70.5\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"281.75\" y=\"83\" text-anchor=\"middle\">A</text><text x=\"170\" y=\"126\" text-anchor=\"middle\">¼ + ¼ + ¼ + ¼ = 1</text>"
  ],
  [
   "At least two successes from three events",
   "At least two successes",
   "mv26_2",
   "For four independent fair trials remove zero and one success. The remaining probability is 11/16.",
   "Which binomial tail is shorter to count?",
   "<rect x=\"23.0\" y=\"18\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"50.8\" y=\"37\" text-anchor=\"middle\">0</text><rect x=\"82.6\" y=\"18\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"110.4\" y=\"37\" text-anchor=\"middle\">1</text><rect x=\"142.2\" y=\"18\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"37\" text-anchor=\"middle\">2</text><rect x=\"201.8\" y=\"18\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"229.6\" y=\"37\" text-anchor=\"middle\">3</text><rect x=\"261.4\" y=\"18\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"289.2\" y=\"37\" text-anchor=\"middle\">4</text><rect x=\"23.0\" y=\"62\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"50.8\" y=\"81\" text-anchor=\"middle\">1</text><rect x=\"82.6\" y=\"62\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"110.4\" y=\"81\" text-anchor=\"middle\">4</text><rect x=\"142.2\" y=\"62\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"170.0\" y=\"81\" text-anchor=\"middle\">6</text><rect x=\"201.8\" y=\"62\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"229.6\" y=\"81\" text-anchor=\"middle\">4</text><rect x=\"261.4\" y=\"62\" width=\"55.6\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"289.2\" y=\"81\" text-anchor=\"middle\">1</text><text x=\"170\" y=\"130\" text-anchor=\"middle\">6 + 4 + 1 = 11 outcomes</text>"
  ],
  [
   "Conditional probability of complements",
   "A random equivalence relation",
   "mv26_3",
   "Each partition is equally likely. Count the single block and the partition 12 / 3. The answer is 2/5.",
   "Among uniform equivalence relations on three elements, how often are 1 and 2 related?",
   "<rect x=\"23.0\" y=\"16\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"95.5\" y=\"35\" text-anchor=\"middle\">123</text><rect x=\"172.0\" y=\"16\" width=\"145.0\" height=\"29\" rx=\"3\" class=\"fill-warn\"/><text x=\"244.5\" y=\"35\" text-anchor=\"middle\">12 / 3</text><rect x=\"23.0\" y=\"65\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"70.66666666666666\" y=\"84\" text-anchor=\"middle\">13 / 2</text><rect x=\"122.33333333333333\" y=\"65\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"170.0\" y=\"84\" text-anchor=\"middle\">23 / 1</text><rect x=\"221.66666666666666\" y=\"65\" width=\"95.33333333333333\" height=\"29\" rx=\"3\" class=\"fill-soft\"/><text x=\"269.3333333333333\" y=\"84\" text-anchor=\"middle\">1 / 2 / 3</text><text x=\"170\" y=\"132\" text-anchor=\"middle\">2 favourable partitions out of 5</text>"
  ]
 ]
})) {
  mathematicsDiagrams[chapter].unshift(...cards);
}
