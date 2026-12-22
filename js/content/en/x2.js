/* English translation – Supplement 2: aqueous equilibria (buffers, Ksp, Lewis & complexes); Kp – ICE tables;
 * third law & ΔG(T); batteries – accumulators – fuel cells; nuclear energy & biological effects of radiation */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== canbang (extension) ===================== */
  EN.lessons["canbang-5"] = {
    title: "Kp, the reaction quotient Q & ICE tables",
    lead: "Knowing K means knowing the destination. Knowing Q means knowing where you are along the way.",
    body: `
<h2>1. Kc and Kp</h2>
<p>For gas equilibria, the constant can be written in terms of partial pressures (bar). The relationship:</p>
<div class="eq">K<sub>p</sub> = K<sub>c</sub> · (RT)<sup>Δn</sup> &nbsp;&nbsp; R = 0.08314 L·bar/(mol·K), Δn = Σn(gaseous products) − Σn(gaseous reactants)</div>
<p><b>Heterogeneous equilibria</b>: pure solids and pure liquids do not appear in the K expression. For example CaCO₃(s) ⇌ CaO(s) + CO₂(g): K<sub>p</sub> = P(CO₂).</p>
<h2>2. Manipulating K</h2>
<table><tr><th>Operation on the equation</th><th>New K</th></tr>
<tr><td>Reverse it</td><td>1/K</td></tr><tr><td>Multiply all coefficients by n</td><td>K<sup>n</sup></td></tr>
<tr><td>Add two equations</td><td>K₁ · K₂</td></tr></table>
<h2>3. The reaction quotient Q</h2>
<p>Q has the same form as K but uses the concentrations (pressures) <b>at any moment</b>.</p>
<ul><li>Q &lt; K ⇒ the reaction proceeds in the <b>forward</b> direction.</li><li>Q &gt; K ⇒ it proceeds in the <b>reverse</b> direction.</li><li>Q = K ⇒ the system is at equilibrium.</li></ul>
<h2>4. ICE tables (Initial – Change – Equilibrium)</h2>
<div class="ex"><b>Example:</b> H₂(g) + I₂(g) ⇌ 2HI(g), K<sub>c</sub> = 54.3 at 430 °C. Initially [H₂] = [I₂] = 0.500 M.<br>
<table><tr><th></th><th>H₂</th><th>I₂</th><th>HI</th></tr><tr><td>Initial</td><td>0.500</td><td>0.500</td><td>0</td></tr><tr><td>Change</td><td>−x</td><td>−x</td><td>+2x</td></tr><tr><td>Equilibrium</td><td>0.500 − x</td><td>0.500 − x</td><td>2x</td></tr></table>
(2x)²/(0.500 − x)² = 54.3 ⇒ 2x/(0.500 − x) = 7.37 ⇒ x ≈ 0.393<br>⇒ [HI] ≈ 0.787 M; [H₂] = [I₂] ≈ 0.107 M.</div>
${w("equilibrium", { rxn: "hi" })}
<div class="callout tip"><b>The “small x” approximation</b>When K is very small (e.g. K &lt; 10⁻⁴ relative to the initial concentration), you can take c − x ≈ c and avoid solving a quadratic. Check afterwards: accept it if x/c &lt; 5%.</div>`,
    key: ["Kp = Kc(RT)^Δn; pure solids and liquids are left out of K.", "Reverse → 1/K; multiply coefficients by n → Kⁿ; add → K₁K₂.", "Q < K: forward; Q > K: reverse; Q = K: equilibrium.", "ICE table: initial – change – equilibrium."],
    quiz: [
      { q: "N₂ + 3H₂ ⇌ 2NH₃ has Kc = 0.105 at 472 °C (745 K). Calculate Kp (in bar).", e: "Δn = −2 ⇒ Kp = 0.105 × (0.08314 × 745)⁻² ≈ 2.74 × 10⁻⁵." },
      { q: "The reaction A ⇌ B has K = 4.0. The equilibrium constant for B ⇌ A is:", e: "Reversed ⇒ 1/K = 0.25." },
      { q: "For N₂O₄ ⇌ 2NO₂ (Kc = 4.6 × 10⁻³), at some moment Q = 1.0 × 10⁻². The reaction will:", o: ["Proceed forwards", "Proceed in reverse", "Already be at equilibrium", "Impossible to tell"], e: "Q > K ⇒ too much product ⇒ the equilibrium shifts in the reverse direction." },
      { q: "The Kp expression for CaCO₃(s) ⇌ CaO(s) + CO₂(g) is:", o: ["P(CO₂)·[CaO]/[CaCO₃]", "P(CO₂)", "1/P(CO₂)", "[CaO]·P(CO₂)"], e: "Pure solids have an activity of 1." },
      { q: "Multiplying all the coefficients of an equation by 2 makes the new K equal to 2K.", e: "The new K is K²." }
    ]
  };

  /* ===================== canbangdd ===================== */
  EN.lessons["canbangdd-1"] = {
    title: "Buffer solutions & polyprotic acids",
    lead: "Your blood always stays at pH 7.35 – 7.45, whether you've just drunk lemonade or run until you're out of breath. The secret: buffers.",
    body: `
<h2>1. What is a buffer?</h2>
<p>A mixture of a <b>weak acid and its conjugate base</b> (or a weak base and its conjugate acid) in substantial amounts. Add H⁺ ⇒ the conjugate base “soaks it up”; add OH⁻ ⇒ the weak acid neutralises it. The pH changes only slightly.</p>
<div class="eq left">CH₃COO⁻ + H⁺ → CH₃COOH<br>CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</div>
<div class="eq">pH = pK<sub>a</sub> + log([A⁻] / [HA]) &nbsp;&nbsp; (Henderson–Hasselbalch)</div>
${w("buffer", { sys: "ac" }, "Drag the “Add HCl ← → add NaOH” slider: the blue line (buffer) stays almost flat, the red line (water) jumps.")}
<h2>2. Buffer capacity</h2>
<ul>
<li>A buffer works best within <b>pH = pK<sub>a</sub> ± 1</b> ⇒ choose a pair whose pK<sub>a</sub> is close to the desired pH.</li>
<li>The higher the concentrations of both forms ⇒ the greater the buffer capacity. When one form is used up, the buffer “collapses”.</li>
</ul>
<div class="callout fun"><b>Buffers in blood</b>H₂CO₃/HCO₃⁻ has an effective pK<sub>a</sub> ≈ 6.1 at 37 °C. At pH 7.4: [HCO₃⁻]/[H₂CO₃] = 10^(7.4 − 6.1) ≈ 20. The lungs regulate CO₂ and the kidneys regulate HCO₃⁻ – an “open” buffer system far more effective than one in a test tube.</div>
<h2>3. Polyprotic acids</h2>
<p>These acids give up several H⁺ step by step, each step harder than the last (K<sub>a1</sub> ≫ K<sub>a2</sub> ≫ K<sub>a3</sub>):</p>
<table><tr><th>Acid</th><th>pK<sub>a1</sub></th><th>pK<sub>a2</sub></th><th>pK<sub>a3</sub></th></tr>
<tr><td>H₃PO₄</td><td>2.1</td><td>7.2</td><td>12.3</td></tr>
<tr><td>H₂CO₃ (CO₂ + H₂O)</td><td>6.35</td><td>10.33</td><td>—</td></tr>
<tr><td>H₂S</td><td>7.0</td><td>&gt; 14 (very small, still debated)</td><td>—</td></tr></table>
<ul>
<li>The pH of a polyprotic acid solution is determined mainly by the <b>first step</b>.</li>
<li>Amphiprotic ions (HCO₃⁻, H₂PO₄⁻, HPO₄²⁻): pH ≈ (pK<sub>a1</sub> + pK<sub>a2</sub>)/2 ⇒ NaHCO₃ solution has pH ≈ 8.3.</li>
<li>The H₂PO₄⁻/HPO₄²⁻ pair (pK<sub>a</sub> 7.2) is the main buffer inside cells.</li>
</ul>`,
    key: ["Buffer = weak acid + conjugate base in substantial amounts.", "pH = pKa + log([A⁻]/[HA]); best within pKa ± 1.", "Blood: H₂CO₃/HCO₃⁻, ratio ~1 : 20 at pH 7.4.", "Polyprotic acids: Ka1 ≫ Ka2; pH set by step 1; amphiprotic ions pH ≈ (pKa1 + pKa2)/2."],
    quiz: [
      { q: "The pH of a solution of 0.10 M CH₃COOH + 0.20 M CH₃COONa (pKa = 4.76) is:", e: "pH = 4.76 + log(0.20/0.10) = 4.76 + 0.30 = 5.06." },
      { q: "At pH 7.4 and pKa = 6.1, the ratio [HCO₃⁻]/[H₂CO₃] in blood is about:", e: "10^(7.4 − 6.1) = 10^1.3 ≈ 20." },
      { q: "To make a buffer of pH ≈ 9.3, which pair should you choose?", o: ["CH₃COOH/CH₃COO⁻ (pKa 4.76)", "H₂PO₄⁻/HPO₄²⁻ (pKa 7.2)", "NH₄⁺/NH₃ (pKa 9.25)", "HCl/Cl⁻"], e: "Choose the pair whose pKa is close to the target pH." },
      { q: "The approximate pH of NaHCO₃ solution (pKa1 = 6.35; pKa2 = 10.33) is:", e: "(6.35 + 10.33)/2 = 8.34." },
      { q: "A buffer can absorb any amount of added acid with no change in pH.", e: "Buffer capacity is limited: once the conjugate base is used up, the pH drops sharply." }
    ]
  };

  EN.lessons["canbangdd-2"] = {
    title: "Solubility product Ksp, precipitation & the common-ion effect",
    lead: "“Insoluble” is just a figure of speech. AgCl still dissolves – about 1.9 mg per litre of water. Ksp gives us the exact number.",
    body: `
<h2>1. The solubility product</h2>
<p>For a sparingly soluble salt M<sub>m</sub>X<sub>n</sub>(s) ⇌ mM<sup>n+</sup>(aq) + nX<sup>m−</sup>(aq):</p>
<div class="eq">K<sub>sp</sub> = [M]<sup>m</sup>·[X]<sup>n</sup> &nbsp;&nbsp; molar solubility s: K<sub>sp</sub> = (ms)<sup>m</sup>(ns)<sup>n</sup></div>
<table><tr><th>Salt</th><th>K<sub>sp</sub> (25 °C)</th><th>Relation</th><th>s (mol/L)</th></tr>
<tr><td>AgCl</td><td>1.8 × 10⁻¹⁰</td><td>s²</td><td>1.3 × 10⁻⁵</td></tr>
<tr><td>BaSO₄</td><td>1.1 × 10⁻¹⁰</td><td>s²</td><td>1.0 × 10⁻⁵</td></tr>
<tr><td>CaF₂</td><td>3.9 × 10⁻¹¹</td><td>4s³</td><td>2.1 × 10⁻⁴</td></tr>
<tr><td>Ag₂CrO₄</td><td>1.1 × 10⁻¹²</td><td>4s³</td><td>6.5 × 10⁻⁵</td></tr></table>
<div class="callout warn"><b>Careful when comparing</b>A smaller K<sub>sp</sub> doesn't necessarily mean lower solubility if the two salts have different formula types: Ag₂CrO₄ has a smaller K<sub>sp</sub> than AgCl yet is more soluble (6.5 × 10⁻⁵ versus 1.3 × 10⁻⁵ mol/L).</div>
<h2>2. When does a precipitate form?</h2>
<p>Calculate Q (same form as K<sub>sp</sub>) immediately after mixing: <b>Q &gt; K<sub>sp</sub> ⇒ precipitation</b>; Q &lt; K<sub>sp</sub> ⇒ no precipitate. Remember to recalculate the concentrations after mixing (the volume increases).</p>
${w("ksp", { salt: "AgCl" })}
<h2>3. The common-ion effect & pH</h2>
<ul>
<li>Adding a common ion (Cl⁻ to an AgCl solution) ⇒ the equilibrium shifts left ⇒ <b>solubility falls</b> sharply. Application: washing a precipitate with a solution containing a common ion reduces losses.</li>
<li>Salts whose anion is a base (OH⁻, CO₃²⁻, F⁻, S²⁻) are more soluble in acid: CaCO₃ dissolves in vinegar, Mg(OH)₂ in HCl. Acid rain erodes limestone statues; tooth enamel (hydroxyapatite) is dissolved by acids in the mouth – fluoride replaces OH⁻ to form the tougher fluorapatite.</li>
<li><b>Selective precipitation</b>: when a reagent is added slowly, the ion whose Q exceeds K<sub>sp</sub> first precipitates first – the basis of qualitative cation analysis.</li>
</ul>`,
    key: ["Ksp = [M]^m[X]^n; s follows from Ksp according to the formula type.", "Compare solubilities using s, not Ksp, when formula types differ.", "Q > Ksp ⇒ precipitation.", "A common ion lowers solubility; salts of basic anions dissolve better in acid."],
    quiz: [
      { q: "The molar solubility of AgCl (Ksp = 1.8 × 10⁻¹⁰) in pure water is:", e: "s = √(1.8 × 10⁻¹⁰) ≈ 1.34 × 10⁻⁵ M." },
      { q: "The solubility of CaF₂ is 2.1 × 10⁻⁴ mol/L. The Ksp of CaF₂ is:", e: "Ksp = 4s³ = 4 × (2.1 × 10⁻⁴)³ ≈ 3.7 × 10⁻¹¹." },
      { q: "Equal volumes of 2.0 × 10⁻⁴ M AgNO₃ and 2.0 × 10⁻⁴ M NaCl are mixed. Does AgCl precipitate?", o: ["Yes, because Q = 1.0 × 10⁻⁸ > Ksp", "No, because Q < Ksp", "Yes, because Q = 4.0 × 10⁻⁸ > Ksp", "Impossible to tell"], e: "After mixing each ion is 1.0 × 10⁻⁴ M ⇒ Q = 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰." },
      { q: "The molar solubility of PbI₂ (Ksp = 9.8 × 10⁻⁹) is:", e: "Ksp = 4s³ ⇒ s = (9.8 × 10⁻⁹/4)^(1/3) ≈ 1.35 × 10⁻³ M." },
      { q: "Adding NaCl to a saturated AgCl solution increases the solubility of AgCl.", e: "The common-ion effect lowers the solubility." }
    ]
  };

  EN.lessons["canbangdd-3"] = {
    title: "Lewis acids & bases and complex-formation equilibria",
    lead: "Brønsted talks about protons. Lewis talks about electron pairs – extending the idea of an acid to substances with no hydrogen at all.",
    body: `
<h2>1. The Lewis definition (1923)</h2>
<p>A <b>Lewis acid</b> accepts an electron pair; a <b>Lewis base</b> donates an electron pair. The product is an <b>adduct</b> with a dative (coordinate) bond.</p>
<div class="eq left">BF₃ + :NH₃ → F₃B←NH₃<br>Cu²⁺ + 4 :NH₃ → [Cu(NH₃)₄]²⁺<br>CO₂ + OH⁻ → HCO₃⁻</div>
<p>Every Brønsted base is a Lewis base (it needs an electron pair to accept H⁺); but Lewis acids include BF₃, AlCl₃, metal ions, CO₂ and SO₃ – no H required.</p>
<h2>2. Hydrated metal ions are acidic</h2>
<p>Small, highly charged ions pull strongly on the electrons of coordinated water ⇒ H⁺ is released:</p>
<div class="eq">[Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅(OH)]²⁺ + H⁺ &nbsp;&nbsp; pK<sub>a</sub> ≈ 2.2</div>
<p>That's why solutions of FeCl₃ and Al₂(SO₄)₃ are noticeably acidic – as strong as acetic acid or stronger.</p>
<h2>3. The formation constant K<sub>f</sub></h2>
<div class="eq">Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ &nbsp;&nbsp; K<sub>f</sub> = 1.7 × 10⁷</div>
<p>Combined with K<sub>sp</sub>: AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻ has K = K<sub>sp</sub>·K<sub>f</sub> = 1.8 × 10⁻¹⁰ × 1.7 × 10⁷ ≈ 3.1 × 10⁻³ – large enough for AgCl to dissolve in concentrated ammonia, while AgI (K<sub>sp</sub> ≈ 8.5 × 10⁻¹⁷) does not. This is how silver halide precipitates are told apart.</p>
<h2>4. Amphoteric hydroxides</h2>
<div class="eq left">Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O<br>Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻</div>
<p>Al(OH)₃, Zn(OH)₂ and Cr(OH)₃ dissolve in both strong acids and strong bases – used to separate Al³⁺ from Fe³⁺ (Fe(OH)₃ does not dissolve in excess alkali).</p>
<div class="callout tip"><b>Hard and soft acids and bases (HSAB, Pearson)</b>Hard acids (small, highly charged: H⁺, Li⁺, Mg²⁺, Al³⁺) prefer hard bases (F⁻, OH⁻, H₂O); soft acids (large, polarisable: Ag⁺, Hg²⁺, Pb²⁺) prefer soft bases (I⁻, S²⁻, CN⁻). That's why mercury and lead bind tightly to –SH groups in proteins – one reason they are toxic.</div>`,
    key: ["Lewis acids accept e pairs, Lewis bases donate them.", "Small, highly charged metal ions are acidic when hydrated.", "Kf measures complex stability; K(dissolving via a complex) = Ksp·Kf.", "Al(OH)₃ and Zn(OH)₂ are amphoteric.", "HSAB: hard – hard, soft – soft."],
    quiz: [
      { q: "In the reaction BF₃ + NH₃ → F₃B–NH₃, the Lewis acid is:", o: ["NH₃", "BF₃", "Both", "Neither"], e: "BF₃ is electron-deficient and accepts N's electron pair." },
      { q: "Calculate K for AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻ (Ksp = 1.8 × 10⁻¹⁰; Kf = 1.7 × 10⁷).", e: "K = Ksp × Kf ≈ 3.1 × 10⁻³." },
      { q: "Which hydroxide dissolves in excess NaOH solution?", o: ["Fe(OH)₃", "Mg(OH)₂", "Al(OH)₃", "Cu(OH)₂"], e: "Al(OH)₃ is amphoteric and forms [Al(OH)₄]⁻." },
      { q: "Every Brønsted base is a Lewis base.", e: "To accept H⁺ it must have a lone pair to form the bond." },
      { q: "A solution of FeCl₃ is:", o: ["Acidic", "Neutral", "Basic", "Always neutral regardless of concentration"], e: "[Fe(H₂O)₆]³⁺ is a weak acid, pKa ≈ 2.2." }
    ]
  };

  /* ===================== nhietdong (extension) ===================== */
  EN.lessons["nhietdong-2"] = {
    title: "The third law, standard entropy & ΔG versus temperature",
    lead: "At 0 K a perfect crystal has exactly one possible arrangement. From there we can measure the absolute entropy of every substance.",
    body: `
<h2>1. Three laws on one page</h2>
<ul>
<li><b>The second law</b>: every spontaneous process increases the entropy of the universe: ΔS<sub>universe</sub> = ΔS<sub>system</sub> + ΔS<sub>surroundings</sub> &gt; 0, with ΔS<sub>surroundings</sub> = −ΔH<sub>system</sub>/T.</li>
<li><b>The third law</b>: the entropy of a perfect crystal at 0 K is zero ⇒ entropy has <b>absolute</b> values (unlike H, which only has relative values).</li>
<li><b>Boltzmann</b>: S = k·ln W, where W is the number of microstates – entropy measures “the number of arrangements”.</li>
</ul>
<h2>2. Standard molar entropy S° (J/(mol·K), 298 K)</h2>
<table><tr><th>Substance</th><th>S°</th><th>Substance</th><th>S°</th></tr>
<tr><td>C (diamond)</td><td>2.4</td><td>C (graphite)</td><td>5.7</td></tr>
<tr><td>H₂O(l)</td><td>69.9</td><td>H₂O(g)</td><td>188.8</td></tr>
<tr><td>H₂(g)</td><td>130.7</td><td>O₂(g)</td><td>205.2</td></tr>
<tr><td>N₂(g)</td><td>191.6</td><td>NH₃(g)</td><td>192.5</td></tr>
<tr><td>CO₂(g)</td><td>213.8</td><td>CH₄(g)</td><td>186.3</td></tr></table>
<p>Trends: solid &lt; liquid &lt; gas; the larger and more flexible the molecule ⇒ the larger S°; rigid crystals such as diamond have very small S°.</p>
<div class="eq">Δ<sub>r</sub>S° = Σν·S°(products) − Σν·S°(reactants)</div>
<div class="ex"><b>Example:</b> N₂ + 3H₂ → 2NH₃: Δ<sub>r</sub>S° = 2(192.5) − [191.6 + 3(130.7)] = −198.7 J/K (4 mol of gas → 2 mol of gas ⇒ S decreases).<br>With Δ<sub>r</sub>H° = −92.2 kJ: Δ<sub>r</sub>G°(298 K) = −92.2 − 298 × (−0.1987) ≈ <b>−33.0 kJ</b> ⇒ spontaneous at 25 °C.</div>
<h2>3. ΔG depends on temperature</h2>
<div class="eq">ΔG° ≈ ΔH° − T·ΔS° &nbsp;&nbsp; crossover temperature T* = ΔH°/ΔS°</div>
<table><tr><th>ΔH</th><th>ΔS</th><th>Spontaneous when</th><th>Example</th></tr>
<tr><td>−</td><td>+</td><td>At all T</td><td>Combustion, explosions</td></tr>
<tr><td>+</td><td>−</td><td>Never</td><td>3O₂ → 2O₃</td></tr>
<tr><td>−</td><td>−</td><td>Low T (T &lt; T*)</td><td>Ammonia synthesis (T* ≈ 464 K)</td></tr>
<tr><td>+</td><td>+</td><td>High T (T &gt; T*)</td><td>Lime burning CaCO₃ → CaO + CO₂</td></tr></table>
${w("gibbs", {})}
<div class="callout fun"><b>Coupled reactions</b>The body synthesises proteins (ΔG &gt; 0) by “coupling” them to ATP hydrolysis (ΔG°' ≈ −30.5 kJ/mol): the combined ΔG of the two processes is negative ⇒ the pair goes ahead. Metallurgy does the same: coupling the reduction of a metal oxide with C + O₂ → CO.</div>`,
    key: ["Second law: ΔS_universe > 0 for spontaneous processes; ΔS_surr = −ΔH/T.", "Third law: S(perfect crystal, 0 K) = 0 ⇒ absolute S.", "ΔS° = ΣνS°(products) − ΣνS°(reactants); gas ≫ liquid > solid.", "T* = ΔH°/ΔS° is the crossover temperature.", "Couple to a reaction with a very negative ΔG (ATP)."],
    quiz: [
      { q: "CaCO₃(s) → CaO(s) + CO₂(g) has ΔH° = +178 kJ, ΔS° = +160 J/K. The minimum temperature (K) for the reaction to be spontaneous (at standard pressure) is:", e: "T = 178,000 / 160 ≈ 1112 K (≈ 840 °C)." },
      { q: "Calculate ΔS° (J/K) for 2H₂(g) + O₂(g) → 2H₂O(l) using the S° values in the table.", e: "2(69.9) − [2(130.7) + 205.2] = −326.8 J/K." },
      { q: "A reaction with ΔH < 0 and ΔS < 0 is spontaneous:", o: ["At all temperatures", "Only at low temperature", "Only at high temperature", "Never"], e: "ΔG = ΔH − TΔS is negative when T is small enough for |ΔH| to beat |TΔS|." },
      { q: "The entropy of a perfect crystal at 0 K is zero.", e: "That is the statement of the third law." },
      { q: "Which substance has the largest standard molar entropy?", o: ["C (diamond)", "H₂O(l)", "H₂O(g)", "C (graphite)"], e: "The gas phase has a huge number of microstates." }
    ]
  };

  /* ===================== dienhoa (extension) ===================== */
  EN.lessons["dienhoa-4"] = {
    title: "Batteries, accumulators & fuel cells",
    lead: "The phone in your pocket contains a redox reaction “packaged” so cleverly that it won the 2019 Nobel Prize.",
    body: `
<h2>1. Three kinds of electrochemical power source</h2>
<ul>
<li><b>Primary cells</b> (single use): the reaction cannot be reversed.</li>
<li><b>Secondary cells – accumulators</b> (rechargeable): charging = electrolysis, reversing the reaction.</li>
<li><b>Fuel cells</b>: reactants are supplied continuously from outside; no charging needed.</li>
</ul>
${w("galvanic", { a: "Zn", b: "Cu" })}
<h2>2. Common batteries</h2>
<table><tr><th>Type</th><th>Main reaction (discharge)</th><th>Voltage per cell</th></tr>
<tr><td>Alkaline cell</td><td>Zn + 2MnO₂ → ZnO + Mn₂O₃</td><td>1.5 V</td></tr>
<tr><td>Lead–acid accumulator</td><td>Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O</td><td>≈ 2.0 V (6 cells ⇒ 12 V)</td></tr>
<tr><td>Ni–MH</td><td>MH + NiO(OH) → M + Ni(OH)₂</td><td>1.2 V</td></tr>
<tr><td>Lithium-ion</td><td>LiC₆ + CoO₂ → C₆ + LiCoO₂</td><td>≈ 3.6–3.7 V</td></tr>
<tr><td>H₂–O₂ fuel cell</td><td>2H₂ + O₂ → 2H₂O</td><td>1.23 V theoretical (0.6–0.9 V in practice)</td></tr></table>
${w("balancer", { eq: "Pb + PbO2 + H2SO4 -> PbSO4 + H2O" })}
<h2>3. The lithium-ion battery</h2>
<p>Li⁺ ions “rock” between the two electrodes: on discharge, Li⁺ leaves the graphite layers (anode), crosses the organic electrolyte and enters the layered structure of the metal oxide (cathode); electrons flow through the external circuit. Li is the lightest metal and has a very negative reduction potential (−3.04 V) ⇒ <b>high energy density</b>. Nobel Prize in Chemistry 2019: John Goodenough, Stanley Whittingham, Akira Yoshino.</p>
<div class="callout warn"><b>Safety</b>A Li-ion battery that is punctured, overheated or overcharged can undergo “thermal runaway”: the organic electrolyte catches fire. LiFePO₄ (3.2 V) is safer than LiCoO₂; solid-state batteries are under development.</div>
<h2>4. Capacity & energy</h2>
<div class="eq">Charge: 1 A·h = 3600 C &nbsp;&nbsp; Energy (Wh) = Voltage (V) × Capacity (Ah)</div>
<div class="ex"><b>Example:</b> A 3.7 V – 4000 mAh phone battery stores 3.7 × 4.0 = 14.8 Wh ≈ 53 kJ.</div>
<p><b>Fuel cells</b> emit only water; their efficiency can exceed 50% because they aren't limited by a heat-engine cycle like internal-combustion engines. Challenges: producing and storing H₂, and the cost of platinum catalysts.</p>`,
    key: ["Primary cells – accumulators (rechargeable) – fuel cells (continuous supply).", "Lead–acid: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O, 2 V per cell.", "Li-ion ≈ 3.7 V, high energy density (Nobel 2019).", "Wh = V × Ah; 1 Ah = 3600 C.", "H₂–O₂ fuel cell: 1.23 V theoretical, product is water."],
    quiz: [
      { q: "A car battery has 6 cells of 2.05 V each. The total voltage (V) is:", e: "6 × 2.05 = 12.3 V (in series)." },
      { q: "The energy (Wh) of a 3.7 V – 3000 mAh battery is:", e: "3.7 × 3.0 = 11.1 Wh." },
      { q: "As a lead–acid accumulator discharges, the H₂SO₄ concentration:", o: ["Increases", "Decreases", "Stays the same", "Rises then falls"], e: "H₂SO₄ is consumed to form PbSO₄ and water – measuring the solution's density reveals the state of charge." },
      { q: "A fuel cell must be recharged like an accumulator.", e: "A fuel cell is supplied with fuel continuously and is not recharged." },
      { q: "Why is lithium ideal for high-energy-density batteries?", o: ["It is the cheapest", "It is the lightest metal and has a very negative reduction potential", "It doesn't react with water", "It has a nice colour"], e: "M = 6.94 g/mol, E° = −3.04 V ⇒ a lot of energy per kilogram." }
    ]
  };

  /* ===================== hatnhan (extension) ===================== */
  EN.lessons["hatnhan-2"] = {
    title: "Binding energy, fission, fusion & biological effects",
    lead: "The Sun doesn't “burn”. It turns 4 million tonnes of mass into energy every second – exactly as E = mc² predicts.",
    body: `
<h2>1. Mass defect & binding energy</h2>
<p>The mass of a nucleus is always <b>less</b> than the total mass of its separate nucleons. The missing mass Δm becomes binding energy:</p>
<div class="eq">E<sub>b</sub> = Δm·c² &nbsp;&nbsp; 1 u ⇔ 931.5 MeV</div>
<div class="ex"><b>Example:</b> ⁴He: 2 × 1.007825 (¹H atom) + 2 × 1.008665 (n) − 4.002603 = 0.030377 u ⇒ E<sub>b</sub> ≈ 28.3 MeV ⇒ 7.07 MeV per nucleon.</div>
<p>The curve of binding energy per nucleon peaks around <b>⁵⁶Fe and ⁶²Ni</b> (~8.8 MeV). Light nuclei <b>fusing</b> or heavy nuclei <b>splitting</b> both move towards the peak ⇒ energy is released.</p>
<h2>2. Fission</h2>
<div class="eq">²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3 ¹n + ~200 MeV</div>
<p>Each fission releases 2–3 neutrons ⇒ a <b>chain reaction</b>. Reactors are controlled with neutron-absorbing rods (B, Cd) and moderators (water, graphite); an atomic bomb is an uncontrolled chain reaction that needs a <b>critical mass</b>. Complete fission of 1 kg of ²³⁵U gives about 8 × 10¹³ J – equal to burning some 3 million kg of coal.</p>
<h2>3. Fusion</h2>
<div class="eq">²H + ³H → ⁴He + ¹n + 17.6 MeV</div>
<p>Hundreds of millions of degrees are needed to overcome Coulomb repulsion. The Sun fuses hydrogen into helium (the proton–proton chain); elements up to iron are “cooked” in stellar cores, and heavier ones form in supernovae and neutron-star collisions – we are literally “stardust”. The ITER project (France) is building an experimental tokamak reactor.</p>
<h2>4. Radiation & the human body</h2>
<table><tr><th>Unit</th><th>What it measures</th></tr>
<tr><td>Becquerel (Bq)</td><td>Activity: 1 decay per second</td></tr>
<tr><td>Gray (Gy)</td><td>Absorbed dose: 1 J/kg</td></tr>
<tr><td>Sievert (Sv)</td><td>Effective dose: Gy × weighting for the radiation type and organ</td></tr></table>
<ul>
<li>The world-average natural background dose is ≈ <b>2.4 mSv per year</b> (half of it from radon gas). One chest CT scan ≈ 5–7 mSv.</li>
<li>Ionising radiation breaks bonds and creates free radicals (•OH) that damage DNA. Rapidly dividing cells are the most sensitive – which is why radiotherapy can destroy tumours.</li>
<li>Alpha particles are stopped by a sheet of paper but are <b>extremely dangerous if inhaled or swallowed</b>; γ rays need lead or thick concrete.</li>
<li>Nuclear medicine: ⁹⁹ᵐTc (t½ = 6 hours) for scintigraphy; ¹⁸F (t½ ≈ 110 minutes) in PET scans; ¹³¹I for thyroid treatment.</li>
</ul>
${w("halflife", {})}`,
    key: ["E_b = Δm·c²; 1 u ⇔ 931.5 MeV.", "Binding energy per nucleon peaks at Fe–Ni.", "U-235 fission ~200 MeV, chain reaction via neutrons.", "D–T fusion 17.6 MeV; the energy of the stars.", "Bq (activity), Gy (J/kg), Sv (effective dose); background ~2.4 mSv per year."],
    quiz: [
      { q: "The mass defect of a nucleus is 0.030377 u. Its binding energy (MeV) is:", e: "0.030377 × 931.5 ≈ 28.3 MeV (the ⁴He nucleus)." },
      { q: "²³⁵U + n → ¹⁴⁰Xe + ⁹⁴Sr + x n. The value of x is:", e: "Conservation of mass number: 236 = 140 + 94 + x ⇒ x = 2. Conservation of charge: 92 = 54 + 38 ✓." },
      { q: "Which nucleus has the largest binding energy per nucleon (the most stable)?", o: ["²H", "⁴He", "⁵⁶Fe / ⁶²Ni", "²³⁵U"], e: "The peak of the binding-energy curve, ~8.8 MeV per nucleon." },
      { q: "The unit of effective dose, which accounts for how harmful each type of radiation is, is the:", o: ["Becquerel", "Gray", "Sievert", "Curie"], e: "Sv = Gy × radiation and tissue weighting factors." },
      { q: "Alpha particles are harmless because a sheet of paper stops them.", e: "Outside the body they pose little danger, but inhaling or swallowing an α emitter (radon, polonium) causes severe tissue damage." }
    ]
  };
})();
