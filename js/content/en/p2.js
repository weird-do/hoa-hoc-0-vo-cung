/* English translation – Part II: Redox, energy, rates, equilibrium, gases, non-metals, electrochemistry, metals */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== CHAPTER 9 – oxihoa ===================== */
  EN.lessons["oxihoa-1"] = {
    title: "Oxidation numbers",
    lead: "Oxidation numbers are an “electron accounting book”: they show how many electrons an atom has (notionally) given or taken.",
    body: `
<h2>1. Definition</h2>
<p>The <b>oxidation number</b> (oxidation state) of an atom in a molecule is <b>the charge the atom would have</b> if all its bonds were ionic (each shared pair belonging entirely to the more electronegative atom). It is written above the element, sign first: <sup>+1</sup>Na, <sup>−2</sup>O.</p>
<h2>2. Rules for assigning oxidation numbers</h2>
<ol>
<li>Atoms in an <b>element</b> have oxidation number 0: Na, Fe, H₂, O₂, Cl₂.</li>
<li>In compounds: <b>H is usually +1</b> (except in metal hydrides such as NaH: −1); <b>O is usually −2</b> (except H₂O₂: −1; OF₂: +2).</li>
<li>Alkali metals are always +1; alkaline-earth metals always +2; Al always +3; F always −1.</li>
<li>The <b>sum of the oxidation numbers</b> of the atoms in a molecule is 0; in an ion it equals the ion's charge.</li>
</ol>
<div class="ex"><b>Example:</b> Find the oxidation number of Mn in KMnO₄, S in H₂SO₄ and Cr in Cr₂O₇²⁻.
<details><summary>Show solution</summary><div>KMnO₄: (+1) + x + 4(−2) = 0 ⇒ x = <b>+7</b>.<br>H₂SO₄: 2(+1) + x + 4(−2) = 0 ⇒ x = <b>+6</b>.<br>Cr₂O₇²⁻: 2x + 7(−2) = −2 ⇒ x = <b>+6</b>.</div></details></div>
<h2>3. One element – many oxidation numbers</h2>
<table><tr><th>Element</th><th>Common oxidation numbers</th></tr>
<tr><td>N</td><td>−3 (NH₃), 0 (N₂), +1 (N₂O), +2 (NO), +4 (NO₂), +5 (HNO₃)</td></tr>
<tr><td>S</td><td>−2 (H₂S), 0 (S), +4 (SO₂), +6 (H₂SO₄)</td></tr>
<tr><td>Cl</td><td>−1 (HCl), 0 (Cl₂), +1 (HClO), +5 (KClO₃), +7 (HClO₄)</td></tr>
<tr><td>Fe</td><td>0, +2 (FeO), +3 (Fe₂O₃), +8/3 (average in Fe₃O₄)</td></tr></table>
<div class="callout tip"><b>Oxidation number ≠ valence</b>Valence is the number of bonds – always positive and whole. An oxidation number has a sign and can be 0 or a fractional average (Fe₃O₄: +8/3).</div>
${w("mol3d", { ids: ["h2o2", "h2so4", "hno3", "so2"] }, "In H₂O₂ each O is bonded to only one H and one other O ⇒ oxidation number −1")}`,
    key: ["Elements: oxidation number = 0.", "H usually +1, O usually −2; alkali metals +1, alkaline-earth metals +2, Al +3, F −1.", "Sum of oxidation numbers = 0 (molecule) or = charge (ion)."],
    quiz: [
      { q: "The oxidation number of N in HNO₃ is:", e: "(+1) + x + 3(−2) = 0 ⇒ x = +5." },
      { q: "The oxidation number of S in SO₄²⁻ is:", e: "x + 4(−2) = −2 ⇒ x = +6." },
      { q: "In H₂O₂, the oxidation number of oxygen is:", o: ["−2", "−1", "0", "+1"], e: "Peroxide: 2(+1) + 2x = 0 ⇒ x = −1." },
      { q: "The oxidation number of N in the NH₄⁺ ion is:", e: "x + 4(+1) = +1 ⇒ x = −3." },
      { q: "The oxidation number of Cl in the Cl₂ molecule is −1.", e: "Cl₂ is an element ⇒ oxidation number 0." }
    ]
  };

  EN.lessons["oxihoa-2"] = {
    title: "Oxidising agents, reducing agents & electron balancing",
    lead: "Whenever someone gives away electrons, someone else must take them. Oxidation and reduction always go together.",
    body: `
<h2>1. Key terms</h2>
<div class="callout key"><b>Memory aid: “OIL RIG” – Oxidation Is Loss, Reduction Is Gain (of electrons)</b>
The <b>reducing agent</b> = the species that <b>loses electrons</b> (its oxidation number <b>increases</b>) – it is oxidised.<br>
The <b>oxidising agent</b> = the species that <b>gains electrons</b> (its oxidation number <b>decreases</b>) – it is reduced.</div>
<ul>
<li><b>Oxidation</b>: loss of electrons. Fe → Fe²⁺ + 2e</li>
<li><b>Reduction</b>: gain of electrons. Cu²⁺ + 2e → Cu</li>
<li><b>Redox reaction</b>: electrons are transferred, i.e. <b>the oxidation number changes</b> for at least one element.</li>
</ul>
<div class="eq"><sup>0</sup>Fe + <sup>+2</sup>CuSO₄ → <sup>+2</sup>FeSO₄ + <sup>0</sup>Cu &nbsp;&nbsp; Fe: reducing agent; Cu²⁺: oxidising agent</div>
<h2>2. Balancing by the electron-transfer method</h2>
<p>Principle: <b>total electrons lost by the reducing agent = total electrons gained by the oxidising agent</b>.</p>
<ol>
<li>Assign oxidation numbers; identify the oxidising and reducing agents.</li>
<li>Write the oxidation and reduction half-processes.</li>
<li>Find multipliers so that electrons lost = electrons gained (lowest common multiple).</li>
<li>Put the coefficients into the equation and balance the remaining elements (usually H and O last).</li>
</ol>
<div class="ex"><b>Example:</b> Balance: Cu + HNO₃ (dilute) → Cu(NO₃)₂ + NO + H₂O
<details><summary>Show solution</summary><div>
Cu⁰ → Cu⁺² + 2e &nbsp;| × 3<br>
N⁺⁵ + 3e → N⁺² &nbsp;| × 2<br>
⇒ 3Cu + 2HNO₃ (reduced) … ; another 6 NO₃⁻ are needed to form the salt ⇒ 8HNO₃ in total.<br>
<b>3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O</b>. Note: HNO₃ is both the oxidising agent (2 molecules) and the medium (6 molecules).</div></details></div>
<p>Check your answer with the balancer (an algebraic algorithm – independent of the electron method):</p>
${w("balancer", { eq: "KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O", examples: ["Cu + HNO3 -> Cu(NO3)2 + NO + H2O", "Cu + HNO3 -> Cu(NO3)2 + NO2 + H2O", "Fe3O4 + HNO3 -> Fe(NO3)3 + NO + H2O", "Al + HNO3 -> Al(NO3)3 + N2O + H2O", "MnO2 + HCl -> MnCl2 + Cl2 + H2O", "K2Cr2O7 + HCl -> KCl + CrCl3 + Cl2 + H2O", "MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O"] })}
<h2>3. Redox all around us</h2>
<ul>
<li><b>Respiration & photosynthesis</b>: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (and the reverse, driven by light).</li>
<li><b>Metallurgy</b>: Fe₂O₃ + 3CO → 2Fe + 3CO₂.</li>
<li><b>Batteries</b>: the energy of a redox reaction is converted into electrical energy.</li>
<li><b>Corrosion</b>: iron is oxidised to rust.</li>
</ul>`,
    key: ["The reducing agent loses e (oxidation number increases); the oxidising agent gains e (oxidation number decreases).", "Redox reaction: oxidation numbers change.", "Electron balancing: Σe lost = Σe gained.", "A substance can be both oxidising agent and medium (HNO₃, HCl)."],
    quiz: [
      { q: "In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, the reducing agent is:", o: ["Zn", "CuSO₄", "ZnSO₄", "Cu"], e: "Zn⁰ → Zn⁺² + 2e: Zn loses electrons ⇒ reducing agent." },
      { q: "Which reaction is <b>not</b> a redox reaction?", o: ["2Na + Cl₂ → 2NaCl", "CaCO₃ → CaO + CO₂", "Fe + 2HCl → FeCl₂ + H₂", "2H₂ + O₂ → 2H₂O"], e: "In CaCO₃ → CaO + CO₂, the oxidation numbers of Ca (+2), C (+4) and O (−2) do not change." },
      { q: "In 4HCl + MnO₂ → MnCl₂ + Cl₂ + 2H₂O, how many HCl molecules act as the reducing agent?", e: "Only 2 Cl⁻ are oxidised to Cl₂; the other 2 Cl⁻ end up in MnCl₂ (acting as the medium)." },
      { q: "The coefficient of HNO₃ in the balanced equation Al + HNO₃ → Al(NO₃)₃ + NO + H₂O is:", hint: "Al → Al³⁺ + 3e; N⁺⁵ + 3e → N⁺²", e: "Al + 4HNO₃ → Al(NO₃)₃ + NO + 2H₂O." },
      { q: "An oxidising agent is a substance whose oxidation number increases during the reaction.", e: "False. The oxidising agent gains electrons, so its oxidation number decreases." }
    ]
  };

  /* ===================== CHAPTER 10 – nangluong ===================== */
  EN.lessons["nangluong-1"] = {
    title: "Exothermic and endothermic reactions & enthalpy",
    lead: "Burning gas boils water; a cold pack cools down when you squeeze it – chemistry always comes with energy.",
    body: `
<h2>1. Exothermic and endothermic</h2>
<ul>
<li><b>Exothermic reactions</b> release energy (heat) to the surroundings. Examples: burning fuels, neutralisation, quicklime reacting with water.</li>
<li><b>Endothermic reactions</b> take in energy from the surroundings. Examples: decomposing limestone by heating, photosynthesis, dissolving NH₄NO₃ in water (instant cold packs).</li>
</ul>
<h2>2. Enthalpy change</h2>
<p>The <b>enthalpy change</b> (heat of reaction) Δ<sub>r</sub>H is the heat released or absorbed by a reaction at constant pressure. Under <b>standard conditions</b> (1 bar, solutes at 1 M, usually 25 °C = 298 K) it is written Δ<sub>r</sub>H°<sub>298</sub>.</p>
<div class="callout key"><b>The sign of ΔH</b>Δ<sub>r</sub>H &lt; 0: <b>exothermic</b> (the system loses energy).<br>Δ<sub>r</sub>H &gt; 0: <b>endothermic</b> (the system gains energy).</div>
<div class="eq left">CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) &nbsp;&nbsp; Δ<sub>r</sub>H°<sub>298</sub> = −890.3 kJ<br>CaCO₃(s) → CaO(s) + CO₂(g) &nbsp;&nbsp; Δ<sub>r</sub>H°<sub>298</sub> = +178.3 kJ</div>
<p>A thermochemical equation must state the <b>physical state</b> of each substance (s, l, g, aq), because the heat of reaction depends on it.</p>
<h2>3. Energy profile diagrams</h2>
<p>Drag the sliders to change ΔH and the activation energy; switch on the catalyst to see that a catalyst lowers E<sub>a</sub> but <b>does not change ΔH</b>:</p>
${w("energy", { dH: -90, Ea: 75 })}
<div class="callout tip"><b>Scaling rules</b>Multiplying the equation's coefficients by k multiplies ΔH by k. Reversing the reaction changes the sign of ΔH.</div>`,
    key: ["Exothermic: ΔH < 0; endothermic: ΔH > 0.", "Standard conditions: 1 bar, 1 M, usually 298 K.", "State symbols are required in thermochemical equations.", "Coefficients × k ⇒ ΔH × k; reverse the reaction ⇒ change the sign of ΔH."],
    quiz: [
      { q: "Which reaction is endothermic?", o: ["Burning charcoal", "Thermal decomposition of CaCO₃", "CaO + H₂O", "Neutralising HCl with NaOH"], e: "CaCO₃ only decomposes while it is continuously heated ⇒ endothermic (ΔH = +178.3 kJ)." },
      { q: "Given 2H₂(g) + O₂(g) → 2H₂O(l), ΔH = −571.6 kJ. ΔH for H₂(g) + ½O₂(g) → H₂O(l) is (kJ):", e: "Halving the coefficients halves ΔH: −571.6/2 = −285.8 kJ." },
      { q: "A reaction with ΔH > 0 is exothermic.", e: "ΔH > 0 ⇒ endothermic." },
      { q: "Which quantity does a catalyst change?", o: ["The reaction's ΔH", "The activation energy", "The position of equilibrium", "The mass of product"], e: "A catalyst opens a reaction pathway with a lower E_a; ΔH and the equilibrium position are unchanged." }
    ]
  };

  EN.lessons["nangluong-2"] = {
    title: "Calculating ΔH: bond energies & enthalpies of formation",
    lead: "Breaking bonds costs energy; forming bonds releases energy. The difference between the two is ΔH.",
    body: `
<h2>1. Standard enthalpy of formation Δ<sub>f</sub>H°</h2>
<p>This is the enthalpy change when <b>1 mol</b> of a substance is formed from its elements in their <b>most stable forms</b> under standard conditions. Δ<sub>f</sub>H° of a stable element (O₂, H₂, C graphite, N₂…) is <b>0</b>.</p>
<div class="eq">Δ<sub>r</sub>H°<sub>298</sub> = Σ Δ<sub>f</sub>H°(products) − Σ Δ<sub>f</sub>H°(reactants)</div>
<table><tr><th>Substance</th><th>CO₂(g)</th><th>H₂O(l)</th><th>H₂O(g)</th><th>CH₄(g)</th><th>CaCO₃(s)</th><th>CaO(s)</th></tr>
<tr><td>Δ<sub>f</sub>H° (kJ/mol)</td><td>−393.5</td><td>−285.8</td><td>−241.8</td><td>−74.8</td><td>−1206.9</td><td>−635.1</td></tr></table>
<div class="ex"><b>Example 1:</b> Calculate Δ<sub>r</sub>H° for the combustion of methane to liquid water.
<details><summary>Show solution</summary><div>CH₄ + 2O₂ → CO₂ + 2H₂O(l)<br>Δ<sub>r</sub>H° = [−393.5 + 2(−285.8)] − [−74.8 + 2 × 0] = <b>−890.3 kJ</b>.</div></details></div>
<h2>2. Bond energy E<sub>b</sub></h2>
<p>Bond energy is the energy needed to <b>break</b> 1 mol of bonds in the gas phase. For a reaction in which all species are gases:</p>
<div class="eq">Δ<sub>r</sub>H°<sub>298</sub> = Σ E<sub>b</sub>(reactants) − Σ E<sub>b</sub>(products)</div>
<div class="callout warn"><b>Note the opposite order!</b>With Δ<sub>f</sub>H: <i>products − reactants</i>. With E<sub>b</sub>: <i>reactants − products</i> (breaking the reactants' bonds costs energy; forming the products' bonds releases it).</div>
<div class="ex"><b>Example 2:</b> Given E<sub>b</sub>(H–H) = 436, E<sub>b</sub>(Cl–Cl) = 243 and E<sub>b</sub>(H–Cl) = 432 kJ/mol, calculate ΔH for H₂ + Cl₂ → 2HCl.
<details><summary>Show solution</summary><div>ΔH = (436 + 243) − 2 × 432 = <b>−185 kJ</b> ⇒ exothermic (a mixture of H₂ and Cl₂ can explode in light).</div></details></div>
${w("mol3d", { ids: ["h2", "hcl", "ch4", "co2", "h2o"] })}
<div class="callout fun"><b>Why do fuels release so much heat?</b>The C=O bonds in CO₂ (≈ 799 kJ/mol) and O–H bonds in H₂O (≈ 463 kJ/mol) are very strong. When a fuel burns, forming these strong bonds releases more energy than is needed to break the C–H and O=O bonds.</div>`,
    key: ["Δ_fH° of a stable element = 0.", "Δ_rH° = ΣΔ_fH°(products) − ΣΔ_fH°(reactants).", "Δ_rH° = ΣE_b(reactants) − ΣE_b(products) (gases).", "Stronger bonds in the products ⇒ exothermic reaction."],
    quiz: [
      { q: "Using the table in the lesson, calculate Δ_rH° (kJ) for CaCO₃(s) → CaO(s) + CO₂(g):", e: "ΔH = (−635.1 − 393.5) − (−1206.9) = +178.3 kJ." },
      { q: "Given E_b(N≡N) = 945, E_b(H–H) = 436 and E_b(N–H) = 391 kJ/mol, ΔH (kJ) for N₂ + 3H₂ → 2NH₃ is:", hint: "NH₃ has 3 N–H bonds", e: "ΔH = (945 + 3 × 436) − 6 × 391 = 2253 − 2346 = −93 kJ (experimental value ≈ −92 kJ)." },
      { q: "The standard enthalpy of formation of O₂(g) is 0.", e: "True – O₂(g) is the most stable form of elemental oxygen." },
      { q: "Burning 1 mol of CH₄ releases 890.3 kJ. How many kJ does burning 3.2 g of CH₄ (M = 16) release?", e: "n = 0.2 mol ⇒ Q = 0.2 × 890.3 = 178.06 kJ." }
    ]
  };

  /* ===================== CHAPTER 11 – tocdo ===================== */
  EN.lessons["tocdo-1"] = {
    title: "Reaction rate & the rate law",
    lead: "Explosives react in milliseconds; rusting takes years. How do we measure “fast” and “slow” precisely?",
    body: `
<h2>1. Reaction rate</h2>
<p>The <b>reaction rate</b> describes how the concentration of a reactant or product changes over time. For a general reaction aA + bB → cC + dD, the average rate is:</p>
<div class="eq">v̄ = −(1/a)·ΔC<sub>A</sub>/Δt = −(1/b)·ΔC<sub>B</sub>/Δt = (1/c)·ΔC<sub>C</sub>/Δt = (1/d)·ΔC<sub>D</sub>/Δt</div>
<p>The “−” sign is there because reactant concentrations decrease; dividing by the coefficients makes the rate <b>unique</b> for the whole reaction. Units: M/s (mol L⁻¹ s⁻¹).</p>
<div class="ex"><b>Example:</b> For 2N₂O₅ → 4NO₂ + O₂, after 100 s [N₂O₅] falls from 0.0200 M to 0.0169 M. Find the average rate.
<details><summary>Show solution</summary><div>v̄ = −½ × (0.0169 − 0.0200)/100 = <b>1.55 × 10⁻⁵ M/s</b>.</div></details></div>
<h2>2. The rate law (law of mass action)</h2>
<p>At constant temperature, for an elementary reaction aA + bB → products:</p>
<div class="eq">v = k · C<sub>A</sub><sup>a</sup> · C<sub>B</sub><sup>b</sup></div>
<p>k is the <b>rate constant</b> – it depends only on the nature of the reaction and the temperature (not on concentration). When C<sub>A</sub> = C<sub>B</sub> = 1 M, v = k, so k is also called the specific rate.</p>
<div class="callout warn"><b>Applies directly only to elementary reactions</b>For complex (multi-step) reactions, the exponents must be found by experiment – you will study this in the Kinetics chapter (Part IV).</div>
${w("collision", {})}`,
    key: ["Rate = change in concentration / time, divided by the stoichiometric coefficient.", "v = k·C_A^a·C_B^b (elementary reactions).", "k depends only on the nature of the reaction and the temperature."],
    quiz: [
      { q: "For the elementary reaction 2NO + O₂ → 2NO₂, if [NO] is doubled (O₂ unchanged), by what factor does the rate increase?", unit: "times", e: "v = k[NO]²[O₂] ⇒ (2)² = 4 times." },
      { q: "For A → B, [A] falls from 0.5 M to 0.3 M in 40 s. The average rate (M/s) is:", e: "v̄ = (0.5 − 0.3)/40 = 0.005 M/s." },
      { q: "The rate constant k changes when reactant concentrations change.", e: "k does not depend on concentration; it depends only on the nature of the reaction and the temperature (and catalyst)." },
      { q: "For H₂ + I₂ → 2HI, the rate of formation of HI compared with the rate of consumption of H₂ is:", o: ["The same", "Twice as fast", "Half as fast", "Four times as fast"], e: "Each mole of H₂ that reacts forms 2 mol of HI ⇒ HI forms twice as fast." }
    ]
  };

  EN.lessons["tocdo-2"] = {
    title: "Factors affecting reaction rate",
    lead: "Why does food keep longer in the fridge? Why can flour dust explode when a sack of flour cannot?",
    body: `
<h2>1. Collision theory</h2>
<p>A reaction happens only when particles <b>collide</b> with <b>enough energy</b> (≥ the activation energy E<sub>a</sub>) and the <b>right orientation</b>. Such collisions are called <b>effective (successful) collisions</b>.</p>
<h2>2. Five factors</h2>
<table><tr><th>Factor</th><th>Effect</th><th>Explanation</th></tr>
<tr><td><b>Concentration</b></td><td>Higher concentration ⇒ faster</td><td>More particles ⇒ more collisions</td></tr>
<tr><td><b>Pressure</b> (gases)</td><td>Higher pressure ⇒ faster</td><td>Equivalent to raising gas concentration</td></tr>
<tr><td><b>Temperature</b></td><td>Higher temperature ⇒ (much) faster</td><td>More particles have energy ≥ E<sub>a</sub></td></tr>
<tr><td><b>Surface area</b></td><td>Smaller pieces of solid ⇒ faster</td><td>Larger contact area</td></tr>
<tr><td><b>Catalyst</b></td><td>Faster, without being used up</td><td>Lowers the activation energy</td></tr></table>
<h2>3. Temperature – the van 't Hoff rule</h2>
<p>For many reactions, raising the temperature by 10 °C increases the rate γ times (γ = 2 – 4, the temperature coefficient):</p>
<div class="eq">v<sub>2</sub> / v<sub>1</sub> = γ<sup>(T<sub>2</sub> − T<sub>1</sub>)/10</sup></div>
<p>The Maxwell–Boltzmann distribution explains why: a small rise in temperature greatly increases <b>the area under the curve beyond E<sub>a</sub></b>.</p>
${w("maxwell", { T: 300, Ea: 50 })}
<h2>4. Collision simulation</h2>
<p>Change the concentration and temperature, switch on the catalyst, and watch the number of effective collisions:</p>
${w("collision", {})}
<div class="callout fun"><b>Catalysts in everyday life</b>A car's catalytic converter (Pt, Pd, Rh) turns CO and NO into CO₂ and N₂. Enzymes in the body are biological catalysts: catalase decomposes H₂O₂ millions of times faster.</div>`,
    key: ["Effective collision: enough energy (≥ E_a) and the right orientation.", "Higher concentration, pressure, temperature, surface area, or a catalyst ⇒ faster rate.", "Van 't Hoff: v₂/v₁ = γ^(ΔT/10), γ = 2–4.", "A catalyst lowers E_a and is not used up."],
    quiz: [
      { q: "A reaction has γ = 2. Raising the temperature from 20 °C to 50 °C increases the rate how many times?", unit: "times", e: "2^((50−20)/10) = 2³ = 8 times." },
      { q: "The same mass of limestone is added to HCl. Which form reacts fastest?", o: ["One large lump", "A few small lumps", "Powder", "All the same"], e: "The powder has the largest surface area." },
      { q: "Keeping food in a fridge makes use of which factor?", o: ["Concentration", "Temperature", "Catalyst", "Pressure"], e: "Low temperature slows the reactions that spoil food (and bacterial growth)." },
      { q: "A catalyst is gradually used up during a reaction.", e: "A catalyst is unchanged in amount and chemical nature at the end of the reaction." },
      { q: "A reaction becomes 27 times faster when the temperature rises by 30 °C. The temperature coefficient γ is:", e: "γ³ = 27 ⇒ γ = 3." }
    ]
  };

  /* ===================== CHAPTER 12 – canbang ===================== */
  EN.lessons["canbang-1"] = {
    title: "Reversible reactions & the equilibrium constant",
    lead: "At equilibrium a reaction doesn't stop – it runs in both directions at equal rates.",
    body: `
<h2>1. One-way and reversible reactions</h2>
<p>An <b>irreversible reaction</b> goes only from left to right (written →). A <b>reversible reaction</b> goes in both directions under the same conditions (written ⇌):</p>
<div class="eq">N₂O₄(g, colourless) ⇌ 2NO₂(g, red-brown)</div>
<h2>2. The state of equilibrium</h2>
<p>At first the forward rate is high and the reverse rate is zero. Over time v<sub>f</sub> falls and v<sub>r</sub> rises until <b>v<sub>f</sub> = v<sub>r</sub></b>: concentrations stop changing. This is a <b>dynamic equilibrium</b> – the reaction still proceeds in both directions.</p>
<h2>3. The equilibrium constant K<sub>c</sub></h2>
<p>For a reaction aA + bB ⇌ cC + dD (at a given temperature):</p>
<div class="eq">K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)</div>
<ul>
<li>[X] is the molar concentration <b>at equilibrium</b>.</li>
<li><b>Solids and water (the solvent) do not appear</b> in the K<sub>c</sub> expression. Example: CaCO₃(s) ⇌ CaO(s) + CO₂(g): K<sub>c</sub> = [CO₂].</li>
<li>K<sub>c</sub> depends only on <b>temperature</b>. A large K<sub>c</sub> ⇒ the equilibrium lies towards the products.</li>
</ul>
<p>Watch the system reach equilibrium; follow the reaction quotient Q as it approaches K:</p>
${w("equilibrium", { rxn: "n2o4" })}
<div class="ex"><b>Example:</b> At 445 °C, the equilibrium H₂ + I₂ ⇌ 2HI has [H₂] = [I₂] = 0.10 M and [HI] = 0.70 M. Calculate K<sub>c</sub>.
<details><summary>Show solution</summary><div>K<sub>c</sub> = 0.70² / (0.10 × 0.10) = <b>49</b>.</div></details></div>`,
    key: ["Reversible reactions use ⇌; equilibrium is dynamic (v_f = v_r).", "K_c = [products]^coefficients / [reactants]^coefficients at equilibrium; omit solids and the solvent.", "K_c depends only on temperature."],
    quiz: [
      { q: "The K_c expression for C(s) + CO₂(g) ⇌ 2CO(g) is:", o: ["[CO]²/([C][CO₂])", "[CO]²/[CO₂]", "[CO]/[CO₂]", "[CO₂]/[CO]²"], e: "Solid C does not appear in the K_c expression." },
      { q: "For N₂ + 3H₂ ⇌ 2NH₃, at equilibrium [N₂] = 0.5, [H₂] = 1 and [NH₃] = 0.5 M. K_c is:", e: "K_c = 0.5² / (0.5 × 1³) = 0.25/0.5 = 0.5." },
      { q: "At equilibrium, the reaction stops completely.", e: "Equilibrium is dynamic: the forward and reverse reactions continue at equal rates." },
      { q: "The equilibrium constant K_c changes when you change:", o: ["Concentration", "Pressure", "Temperature", "Catalyst"], e: "K_c depends only on temperature." }
    ]
  };

  EN.lessons["canbang-2"] = {
    title: "Le Chatelier's principle",
    lead: "A system at equilibrium is a natural contrarian: whatever you do to it, it pushes back.",
    body: `
<h2>1. Statement</h2>
<div class="callout key"><b>Le Chatelier's principle</b>When a reversible reaction at equilibrium is subjected to an external change (in concentration, pressure or temperature), the equilibrium <b>shifts in the direction that counteracts the change</b>.</div>
<table><tr><th>Change</th><th>Equilibrium shifts towards</th></tr>
<tr><td>Increasing the concentration of a substance</td><td>Using up that substance</td></tr>
<tr><td>Increasing pressure (gas systems)</td><td>Fewer moles of gas</td></tr>
<tr><td>Increasing temperature</td><td>The <b>endothermic</b> direction (ΔH &gt; 0)</td></tr>
<tr><td>Decreasing temperature</td><td>The <b>exothermic</b> direction (ΔH &lt; 0)</td></tr>
<tr><td>Adding a catalyst</td><td><b>No shift</b> (equilibrium is just reached faster)</td></tr></table>
<h2>2. Virtual experiment: ammonia synthesis</h2>
<div class="eq">N₂(g) + 3H₂(g) ⇌ 2NH₃(g) &nbsp;&nbsp; Δ<sub>r</sub>H° = −92 kJ</div>
<p>Try raising the temperature, adding a substance or compressing the system… then watch the concentrations and the graph:</p>
${w("equilibrium", { rxn: "haber" })}
<h2>3. The Haber–Bosch process</h2>
<p>The reaction is exothermic and reduces the number of moles of gas (4 → 2), so in theory <b>low temperature and high pressure</b> are best. But at low temperature the rate is far too slow ⇒ in practice <b>~450 °C</b> (a compromise), <b>~200 bar</b>, an <b>iron</b> catalyst, and liquid NH₃ is removed continuously to pull the equilibrium to the right.</p>
<div class="callout fun"><b>Bread from air</b>The Haber–Bosch process (Nobel Prizes 1918 and 1931) produces over 150 million tonnes of NH₃ a year for fertiliser – about half the nitrogen in your body has passed through a Haber–Bosch plant!</div>`,
    key: ["The equilibrium shifts to oppose the change.", "Raise P ⇒ towards fewer moles of gas; raise T ⇒ towards the endothermic direction.", "A catalyst does not shift the equilibrium.", "Haber: ~450 °C, ~200 bar, Fe catalyst, continuous removal of NH₃."],
    quiz: [
      { q: "For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH < 0. Which change shifts the equilibrium to the right?", o: ["Raising the temperature", "Lowering the pressure", "Raising the pressure", "Adding V₂O₅ catalyst"], e: "Raising the pressure ⇒ towards fewer moles of gas (3 → 2) ⇒ forward direction." },
      { q: "For N₂O₄(g) ⇌ 2NO₂(g), ΔH > 0: when the flask is placed in ice water, the brown colour:", o: ["Darkens", "Fades", "Stays the same", "Turns green"], e: "Lowering the temperature ⇒ the exothermic (reverse) direction ⇒ less brown NO₂." },
      { q: "The equilibrium H₂(g) + I₂(g) ⇌ 2HI(g) does not shift when the pressure changes.", e: "True – both sides have the same number of moles of gas (2 = 2)." },
      { q: "Adding a catalyst to an equilibrium system increases the yield.", e: "A catalyst only helps reach equilibrium faster; it doesn't change the equilibrium position (the yield)." },
      { q: "In the equilibrium Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (blood red), adding a few drops of KSCN solution makes the red colour:", o: ["Deeper", "Paler", "Unchanged", "Disappear"], e: "Raising [SCN⁻] ⇒ the equilibrium shifts to use up SCN⁻ (forward) ⇒ the red deepens." }
    ]
  };

  EN.lessons["canbang-3"] = {
    title: "Electrolytes & Brønsted–Lowry theory",
    lead: "Why does salt water conduct electricity while sugar water doesn't?",
    body: `
<h2>1. Electrolytic dissociation</h2>
<p><b>Dissociation (ionisation)</b> is the breaking up of substances into ions in water (or when molten). Electrolytes: acids, bases, salts.</p>
<ul>
<li><b>Strong electrolytes</b>: dissociate completely (written →): strong acids HCl, HNO₃, H₂SO₄; strong bases NaOH, KOH, Ba(OH)₂; most salts.</li>
<li><b>Weak electrolytes</b>: dissociate partly (written ⇌): weak acids CH₃COOH, HF, H₂S, H₂CO₃; weak bases NH₃; water.</li>
<li><b>Non-electrolytes</b>: sucrose, ethanol, glycerol…</li>
</ul>
<div class="eq">NaCl → Na⁺ + Cl⁻ &nbsp;&nbsp; CH₃COOH ⇌ CH₃COO⁻ + H⁺</div>
<h2>2. Brønsted–Lowry theory (1923)</h2>
<div class="callout key"><b>Definition</b>An <b>acid</b> is a <b>proton (H⁺) donor</b>. A <b>base</b> is a <b>proton (H⁺) acceptor</b>.</div>
<div class="eq left">NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ &nbsp;&nbsp;(H₂O is the acid, NH₃ the base)<br>CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ &nbsp;&nbsp;(H₂O is the base)</div>
<p>Water can act as either an acid or a base ⇒ it is <b>amphoteric (amphiprotic)</b>. The pair CH₃COOH/CH₃COO⁻ is called a <b>conjugate acid–base pair</b>.</p>
${w("mol3d", { ids: ["h2o", "h3o", "nh3", "nh4", "ch3cooh"] })}
<h2>3. The ionic product of water</h2>
<div class="eq">H₂O ⇌ H⁺ + OH⁻ &nbsp;&nbsp; K<sub>w</sub> = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ (25 °C)</div>
<p>Hence pH + pOH = 14. In pure water [H⁺] = [OH⁻] = 10⁻⁷ M ⇒ pH = 7.</p>
<h2>4. What K<sub>a</sub> means</h2>
<p>For a weak acid HA ⇌ H⁺ + A⁻: K<sub>a</sub> = [H⁺][A⁻]/[HA]. The larger K<sub>a</sub>, the stronger the acid. CH₃COOH: K<sub>a</sub> = 1.75 × 10⁻⁵. Approximation (for slight dissociation): [H⁺] ≈ √(K<sub>a</sub>·C).</p>
${w("ph", { mode: "calc" })}`,
    key: ["Strong electrolytes dissociate completely (→); weak electrolytes partly (⇌).", "Brønsted–Lowry: acids donate H⁺, bases accept H⁺; H₂O is amphoteric.", "K_w = [H⁺][OH⁻] = 10⁻¹⁴ (25 °C) ⇒ pH + pOH = 14.", "Weak acid: [H⁺] ≈ √(K_a·C)."],
    quiz: [
      { q: "Which is a weak electrolyte?", o: ["NaCl", "HCl", "CH₃COOH", "NaOH"], e: "Acetic acid dissociates only partly in water." },
      { q: "According to Brønsted–Lowry, in HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻ the HCO₃⁻ ion acts as:", o: ["An acid", "A base", "A neutral salt", "Neither acid nor base"], e: "HCO₃⁻ accepts H⁺ (becoming H₂CO₃) ⇒ a base." },
      { q: "A solution with [OH⁻] = 10⁻³ M (25 °C) has a pH of:", e: "pOH = 3 ⇒ pH = 14 − 3 = 11." },
      { q: "The pH of 0.01 M HCl is:", e: "HCl dissociates completely ⇒ [H⁺] = 0.01 = 10⁻² ⇒ pH = 2." },
      { q: "A sucrose (cane sugar) solution conducts electricity well.", e: "Sucrose does not dissociate into ions ⇒ it is a non-electrolyte." }
    ]
  };

  EN.lessons["canbang-4"] = {
    title: "Acid–base titration & salt hydrolysis",
    lead: "Titration is how chemists “count” the acid in a sample – accurate to a single drop.",
    body: `
<h2>1. The principle of titration</h2>
<p>A standard solution (of known concentration, in a burette) is added slowly to the solution being analysed until the reaction is exactly complete – the <b>equivalence point</b>. An indicator's colour change signals the <b>end point</b> of the titration.</p>
<div class="eq">At the equivalence point (monoprotic acid + NaOH): c<sub>a</sub>·V<sub>a</sub> = c<sub>b</sub>·V<sub>b</sub></div>
${w("titration", { acid: "strong" })}
<h2>2. Titration curves</h2>
<ul>
<li><b>Strong acid – strong base</b>: a very large pH jump (about 4 → 10) around the equivalence point; pH at equivalence = 7. Phenolphthalein or methyl red can be used.</li>
<li><b>Weak acid – strong base</b>: a narrower jump; pH at equivalence &gt; 7 (because CH₃COO⁻ hydrolyses) ⇒ use <b>phenolphthalein</b>. At the half-equivalence point, pH = pK<sub>a</sub>.</li>
</ul>
<h2>3. Salt hydrolysis</h2>
<table><tr><th>Salt formed from</th><th>Solution</th><th>Examples</th></tr>
<tr><td>Strong acid + strong base</td><td>Neutral (pH = 7)</td><td>NaCl, KNO₃, Na₂SO₄</td></tr>
<tr><td>Weak acid + strong base</td><td>Basic (pH &gt; 7)</td><td>CH₃COONa, Na₂CO₃</td></tr>
<tr><td>Strong acid + weak base</td><td>Acidic (pH &lt; 7)</td><td>NH₄Cl, AlCl₃, FeCl₃</td></tr></table>
<div class="eq left">CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻ &nbsp;(why washing soda cleans)<br>NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺</div>
<div class="callout fun"><b>Buffer solutions – the blood's shield</b>A mixture of a weak acid and its conjugate base (such as H₂CO₃/HCO₃⁻ in blood) keeps the pH almost constant when a little acid or base is added. That is how blood pH stays within 7.35 – 7.45.</div>`,
    key: ["Equivalence point: c_a·V_a = c_b·V_b (monoprotic acid and base).", "Strong acid – strong base: pH at equivalence = 7; weak acid – strong base: > 7, use phenolphthalein.", "Salt of weak acid + strong base ⇒ basic; strong acid + weak base ⇒ acidic."],
    quiz: [
      { q: "20 mL of HCl is titrated with 0.1 M NaOH; 15 mL is needed. The HCl concentration (M) is:", e: "c_a = 0.1 × 15/20 = 0.075 M." },
      { q: "Which salt solution has pH > 7?", o: ["NaCl", "NH₄Cl", "Na₂CO₃", "KNO₃"], e: "CO₃²⁻ is a weak base and hydrolyses to give OH⁻." },
      { q: "When titrating CH₃COOH with NaOH, the most suitable indicator is:", o: ["Methyl orange", "Phenolphthalein", "Litmus", "No indicator needed"], e: "The pH at equivalence ≈ 8.7, within phenolphthalein's colour-change range (8.2–10)." },
      { q: "NH₄Cl solution is acidic.", e: "True – NH₄⁺ donates a proton to water, forming H₃O⁺." }
    ]
  };

  /* ===================== CHAPTER 13 – chatkhi ===================== */
  EN.lessons["chatkhi-1"] = {
    title: "The gas laws & PV = nRT",
    lead: "Billions upon billions of gas molecules rushing about at random – yet together they obey one remarkably simple equation.",
    body: `
<h2>1. The kinetic molecular model</h2>
<p>A gas consists of molecules in <b>constant, random motion</b>; the molecules are tiny compared with the distances between them; <b>pressure</b> comes from molecules hitting the container walls; the higher the <b>temperature</b>, the faster the molecules move.</p>
<h2>2. The laws</h2>
<table><tr><th>Law</th><th>Held constant</th><th>Expression</th></tr>
<tr><td>Boyle (isothermal)</td><td>n, T</td><td>P₁V₁ = P₂V₂</td></tr>
<tr><td>Charles (isobaric)</td><td>n, P</td><td>V₁/T₁ = V₂/T₂</td></tr>
<tr><td>Gay-Lussac (isochoric)</td><td>n, V</td><td>P₁/T₁ = P₂/T₂</td></tr>
<tr><td>Avogadro</td><td>P, T</td><td>V₁/n₁ = V₂/n₂</td></tr></table>
<div class="callout warn"><b>Temperature must be in kelvin!</b>T (K) = t (°C) + 273.15. At 0 K (−273.15 °C) – absolute zero – Charles's law says the volume of an ideal gas would be zero.</div>
<h2>3. The ideal gas equation</h2>
<div class="eq">PV = nRT &nbsp;&nbsp; R = 8.314 J/(mol·K) = 8.314 kPa·L/(mol·K)</div>
<p>With P (kPa), V (L), T (K). At SATP (25 °C, 1 bar = 100 kPa): V = 1 × 8.314 × 298.15 / 100 = 24.79 L – exactly the molar volume you learned!</p>
${w("gas", {})}
<div class="ex"><b>Example:</b> A 10 L vessel contains 0.5 mol of gas at 27 °C. Find the pressure.
<details><summary>Show solution</summary><div>T = 300 K; P = nRT/V = 0.5 × 8.314 × 300 / 10 = <b>124.7 kPa</b>.</div></details></div>`,
    key: ["Boyle PV = const; Charles V/T = const; Gay-Lussac P/T = const.", "Always use T in kelvin.", "PV = nRT, R = 8.314 kPa·L/(mol·K)."],
    quiz: [
      { q: "6 L of gas is compressed isothermally from 100 kPa to 300 kPa. The new volume is:", e: "V₂ = P₁V₁/P₂ = 100 × 6/300 = 2 L." },
      { q: "2 L of gas is heated at constant pressure from 300 K to 450 K. The new volume is:", e: "V₂ = V₁ × T₂/T₁ = 2 × 450/300 = 3 L." },
      { q: "2 mol of gas at 300 K in a 24.94 L vessel has a pressure (kPa) of about:", e: "P = 2 × 8.314 × 300 / 24.94 ≈ 200 kPa." },
      { q: "Raising the temperature from 10 °C to 20 °C (constant volume) doubles the gas pressure.", e: "You must use kelvin: 293/283 ≈ 1.035 – only about a 3.5% increase." }
    ]
  };

  EN.lessons["chatkhi-2"] = {
    title: "Gas mixtures & partial pressures",
    lead: "Air is a mixture: each gas “contributes” its share of the pressure as if it were alone in the container.",
    body: `
<h2>1. Dalton's law</h2>
<p>The total pressure of a mixture of (non-reacting) gases equals <b>the sum of the partial pressures</b> of the component gases:</p>
<div class="eq">P = p<sub>1</sub> + p<sub>2</sub> + … &nbsp;&nbsp; p<sub>i</sub> = x<sub>i</sub> · P &nbsp;&nbsp; (x<sub>i</sub> = n<sub>i</sub>/n<sub>total</sub> – mole fraction)</div>
<p>Dry air: ~78% N₂, ~21% O₂, ~0.9% Ar, ~0.04% CO₂ (by moles). At sea level p(O₂) ≈ 21 kPa; on the summit of Everest (P ≈ 34 kPa) it is only ≈ 7 kPa – which is why climbers need oxygen cylinders.</p>
<h2>2. Average molar mass</h2>
<div class="eq">M̄ = Σ x<sub>i</sub>·M<sub>i</sub> = m<sub>mixture</sub> / n<sub>mixture</sub></div>
<div class="ex"><b>Example:</b> Calculate M̄ for air (taken as 80% N₂ and 20% O₂ by volume).
<details><summary>Show solution</summary><div>M̄ = 0.8 × 28 + 0.2 × 32 = <b>28.8 ≈ 29 g/mol</b>.</div></details></div>
<div class="callout tip"><b>Volume = moles</b>For gases (at the same T and P), volume percentage equals mole percentage.</div>`,
    key: ["P = Σp_i; p_i = x_i·P.", "%V = %n for gas mixtures.", "M̄ = Σx_i·M_i = m_mixture/n_mixture."],
    quiz: [
      { q: "A mixture of 0.2 mol O₂ and 0.8 mol N₂ has a pressure of 100 kPa. The partial pressure of O₂ is:", e: "x(O₂) = 0.2 ⇒ p = 0.2 × 100 = 20 kPa." },
      { q: "Mixture X contains H₂ and CO₂ in a 1 : 1 mole ratio. The average molar mass of X is:", e: "M̄ = (2 + 44)/2 = 23 g/mol." },
      { q: "The volume percentage of a gas in a mixture equals its mole percentage.", e: "True – by Avogadro's law." }
    ]
  };

  /* ===================== CHAPTER 14 – phikim ===================== */
  EN.lessons["phikim-1"] = {
    title: "The halogens (group 17)",
    lead: "“Halogen” means “salt-former”. These are the most reactive non-metals.",
    body: `
${w("periodic", { only: [9, 17, 35, 53, 85, 117], highlight: [9, 17, 35, 53], compact: true, noControls: true, title: "Group 17 (VIIA) – the halogens" })}
<h2>1. General features</h2>
<p>Outer shell <b>ns²np⁵</b> (7 electrons) ⇒ they readily gain 1 e to form X⁻ ions; they are <b>strong oxidising agents</b>. In nature they occur only in compounds.</p>
<table><tr><th></th><th>F₂</th><th>Cl₂</th><th>Br₂</th><th>I₂</th></tr>
<tr><td>State, colour (25 °C)</td><td>Gas, pale yellow-green</td><td>Gas, yellow-green</td><td>Liquid, red-brown</td><td>Solid, violet-black</td></tr>
<tr><td>Electronegativity</td><td>3.98</td><td>3.16</td><td>2.96</td><td>2.66</td></tr>
<tr><td>Oxidising power</td><td colspan="4" style="text-align:center">decreases F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂ →</td></tr></table>
<h2>2. Chemical properties of chlorine</h2>
<div class="eq left">2Na + Cl₂ → 2NaCl &nbsp;&nbsp; 2Fe + 3Cl₂ → 2FeCl₃ (Fe goes to +3)<br>H₂ + Cl₂ —light→ 2HCl<br>Cl₂ + H₂O ⇌ HCl + HClO &nbsp;(HClO bleaches and disinfects)<br>Cl₂ + 2NaOH → NaCl + NaClO + H₂O &nbsp;(bleach, sodium hypochlorite solution)<br>Cl₂ + 2NaBr → 2NaCl + Br₂ &nbsp;(a more reactive halogen displaces a less reactive one)</div>
<p><b>Preparation</b>: in the laboratory MnO₂ + 4HCl (conc.) → MnCl₂ + Cl₂ + 2H₂O; industrially by electrolysis of brine in a membrane cell: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂.</p>
<h2>3. Hydrogen halides & halide ions</h2>
<ul>
<li>Acid strength: <b>HF &lt; HCl &lt; HBr &lt; HI</b> (HF is a weak acid). The reducing power of X⁻ increases from F⁻ to I⁻.</li>
<li>HF attacks glass: SiO₂ + 4HF → SiF₄ + 2H₂O (used for etching glass).</li>
<li><b>Testing for halide ions with AgNO₃</b>: AgCl↓ white, AgBr↓ cream, AgI↓ yellow; AgF is soluble.</li>
</ul>
${w("mol3d", { ids: ["hcl", "ccl4", "ch3cl", "vinylcl"] }, "Chlorine compounds: HCl, CCl₄, CH₃Cl, vinyl chloride (the raw material for PVC)")}
<div class="callout warn"><b>Chlorine is highly toxic</b>It was used as a chemical weapon in 1915. Never mix bleach with acidic cleaners – Cl₂ gas is released.</div>`,
    key: ["Halogens: ns²np⁵, strong oxidising agents; oxidising power F₂ > Cl₂ > Br₂ > I₂.", "Cl₂ + H₂O ⇌ HCl + HClO (bleaching); Cl₂ + NaOH → bleach.", "Acid strength HF < HCl < HBr < HI; HF attacks glass.", "AgNO₃: AgCl white, AgBr cream, AgI yellow."],
    quiz: [
      { q: "Which halogen is a liquid at room temperature?", o: ["F₂", "Cl₂", "Br₂", "I₂"], e: "Bromine is a volatile red-brown liquid." },
      { q: "Which acid is used to etch glass?", o: ["HCl", "HF", "HBr", "HI"], e: "SiO₂ + 4HF → SiF₄ + 2H₂O." },
      { q: "When Fe reacts with excess Cl₂, the product is:", o: ["FeCl₂", "FeCl₃", "Fe₂Cl₃", "A mixture of FeCl₂ and FeCl₃"], e: "Cl₂ is a strong oxidising agent and oxidises Fe to +3: 2Fe + 3Cl₂ → 2FeCl₃." },
      { q: "Adding AgNO₃ to NaF solution gives a white precipitate.", e: "AgF is soluble in water, so no precipitate forms." },
      { q: "Which reaction shows that Cl₂ is a stronger oxidising agent than Br₂?", o: ["Cl₂ + 2NaBr → 2NaCl + Br₂", "Br₂ + 2NaCl → 2NaBr + Cl₂", "Cl₂ + H₂O ⇌ HCl + HClO", "H₂ + Br₂ → 2HBr"], e: "Cl₂ displaces Br₂ from a bromide salt." }
    ]
  };

  EN.lessons["phikim-2"] = {
    title: "Nitrogen, ammonia & nitric acid",
    lead: "78% of the air is nitrogen – so unreactive that most living things can't use it directly, even though it is an essential part of proteins.",
    body: `
<h2>1. Nitrogen, N₂</h2>
<p>The N≡N triple bond is very strong (≈ 945 kJ/mol) ⇒ N₂ is <b>fairly inert</b> at room temperature. At high temperatures N₂ shows both oxidising and reducing behaviour:</p>
<div class="eq left">N₂ + 3H₂ ⇌ 2NH₃ (heat, pressure, catalyst) &nbsp;&nbsp; N₂ + O₂ ⇌ 2NO (electric spark, ~3000 °C)</div>
<h2>2. Ammonia, NH₃</h2>
<ul>
<li>A colourless gas with a pungent smell, <b>extremely soluble in water</b> (the famous “fountain” experiment). The molecule is trigonal pyramidal and polar, with a lone pair on N.</li>
<li><b>Weak base</b>: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ (turns damp litmus blue); NH₃ + HCl → NH₄Cl (white smoke).</li>
<li><b>Reducing agent</b>: 4NH₃ + 5O₂ —Pt, 850 °C→ 4NO + 6H₂O (first stage of HNO₃ manufacture).</li>
</ul>
${w("mol3d", { ids: ["n2", "nh3", "nh4", "hno3", "urea"] })}
<h2>3. Nitric acid, HNO₃</h2>
<ul>
<li>A <b>strong acid</b> and a <b>very strong oxidising agent</b> (N⁺⁵). It oxidises almost all metals (except Au, Pt), including Cu and Ag – but <b>does not release H₂</b>. The reduction product (NO₂, NO, N₂O, N₂, NH₄NO₃) depends on the concentration and the metal.</li>
<li>Cu + 4HNO₃ (conc.) → Cu(NO₃)₂ + 2NO₂↑ (red-brown) + 2H₂O</li>
<li><b>Fe, Al and Cr are passivated</b> by cold concentrated HNO₃ (and cold concentrated H₂SO₄) ⇒ cold concentrated acid can be stored in aluminium or iron containers.</li>
<li>Unstable in light: 4HNO₃ → 4NO₂ + O₂ + 2H₂O ⇒ store in dark bottles.</li>
</ul>
<h2>4. Ammonium salts & eutrophication</h2>
<ul>
<li><b>Ammonium salts</b> (NH₄Cl, (NH₄)₂SO₄, NH₄NO₃) are all soluble and are nitrogen fertilisers. With alkalis they release NH₃ (pungent, turns damp litmus blue) – the test for NH₄⁺: NH₄⁺ + OH⁻ → NH₃↑ + H₂O.</li>
<li>They decompose on heating: NH₄Cl ⇌ NH₃ + HCl; NH₄NO₃ —t°→ N₂O + 2H₂O.</li>
<li><b>Eutrophication</b>: nitrates and phosphates from fertilisers and sewage flow into lakes and cause algal blooms; dead algae decompose and use up the dissolved oxygen ⇒ fish die and the water smells.</li>
</ul>
<div class="callout fun"><b>The nitrogen cycle</b>Lightning fixes about 5–8% of natural nitrogen (N₂ → NO → NO₂ → HNO₃ in rain → nitrates for plants); most of the rest is fixed by bacteria in the root nodules of legumes.</div>`,
    key: ["N₂ is inert because of its strong triple bond.", "NH₃: very soluble, weak base, reducing agent; NH₃ + HCl → white smoke of NH₄Cl.", "HNO₃: strong acid, strong oxidising agent, releases no H₂ with metals.", "Fe, Al and Cr are passivated by cold concentrated HNO₃."],
    quiz: [
      { q: "Two glass rods dipped in concentrated HCl and concentrated NH₃ are brought close together. You see:", o: ["A brown gas", "White smoke", "A yellow precipitate", "Nothing"], e: "NH₃ + HCl → NH₄Cl (tiny solid crystals – white smoke)." },
      { q: "Which metal is passivated by cold concentrated HNO₃?", o: ["Cu", "Ag", "Al", "Zn"], e: "Al, Fe and Cr are passivated (a protective oxide layer forms)." },
      { q: "0.1 mol of Cu reacts completely with dilute HNO₃ (NO is the only reduction product). The amount of NO is:", hint: "Electron conservation: 2n(Cu) = 3n(NO)", e: "n(NO) = 2 × 0.1 / 3 ≈ 0.0667 mol." },
      { q: "Mg reacts with dilute HNO₃ to release H₂ gas.", e: "HNO₃ oxidises via N⁺⁵, so the reduction product is a nitrogen compound, not H₂." }
    ]
  };

  EN.lessons["phikim-3"] = {
    title: "Sulfur, sulfur dioxide & sulfuric acid",
    lead: "Sulfuric acid is produced in larger quantities than any other chemical – a country's H₂SO₄ output was once used as a measure of its industrial development.",
    body: `
<h2>1. Sulfur, S</h2>
<p>A yellow solid, insoluble in water. Oxidation numbers: −2, 0, +4, +6 ⇒ S acts as an oxidising agent (Fe + S → FeS; Hg + S → HgS – used to clean up spilled mercury) and as a reducing agent (S + O₂ → SO₂).</p>
<h2>2. Sulfur dioxide, SO₂</h2>
<ul>
<li>A colourless, choking, toxic gas. It is an <b>acidic oxide</b>: SO₂ + H₂O ⇌ H₂SO₃.</li>
<li>S⁺⁴ is in an intermediate state ⇒ it is a <b>reducing agent</b> (it decolourises bromine water: SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr) and an <b>oxidising agent</b> (SO₂ + 2H₂S → 3S + 2H₂O).</li>
<li>It causes acid rain; it is used to bleach paper and wood pulp and to prevent mould.</li>
</ul>
${w("mol3d", { ids: ["so2", "h2so4"] }, "Bent SO₂ (≈ 119°) and H₂SO₄ with S at the centre of a tetrahedron")}
<h2>3. Sulfuric acid, H₂SO₄</h2>
<p><b>Dilute</b>: a strong acid with all the typical properties of acids (Fe + dilute H₂SO₄ → FeSO₄ + H₂).</p>
<p><b>Concentrated</b>:</p>
<ul>
<li><b>Strong oxidising agent</b> (S⁺⁶): Cu + 2H₂SO₄ (conc.) → CuSO₄ + SO₂↑ + 2H₂O. With Fe (heated): 2Fe + 6H₂SO₄ (conc.) → Fe₂(SO₄)₃ + 3SO₂ + 6H₂O.</li>
<li><b>Dehydrating agent</b>: C₁₂H₂₂O₁₁ —conc. H₂SO₄→ 12C + 11H₂O (sugar chars and a column of porous carbon rises).</li>
</ul>
<div class="callout warn"><b>Safe dilution</b>Pour the <b>acid slowly into the water</b> while stirring – never the other way round: the water boils instantly and spatters acid.</div>
<h2>4. Making H₂SO₄ (the contact process)</h2>
<div class="eq left">① S + O₂ → SO₂ (or roast pyrite ore, FeS₂)<br>② 2SO₂ + O₂ ⇌ 2SO₃ &nbsp;(V₂O₅, 450 – 500 °C; ΔH &lt; 0)<br>③ Absorb SO₃ in 98% H₂SO₄ → oleum H₂SO₄·nSO₃, then dilute</div>
${w("balancer", { eq: "Cu + H2SO4 -> CuSO4 + SO2 + H2O", examples: ["Fe + H2SO4 -> Fe2(SO4)3 + SO2 + H2O", "FeS2 + O2 -> Fe2O3 + SO2", "SO2 + Br2 + H2O -> H2SO4 + HBr", "SO2 + H2S -> S + H2O"] })}`,
    key: ["S: −2, 0, +4, +6; both oxidising and reducing.", "SO₂: acidic oxide, reducing (decolourises Br₂ water) and oxidising.", "Concentrated H₂SO₄: strong oxidiser (gives SO₂), dehydrating; to dilute, add acid to water.", "Manufacture: S/FeS₂ → SO₂ → SO₃ (V₂O₅) → oleum → H₂SO₄."],
    quiz: [
      { q: "Which gas decolourises bromine water?", o: ["CO₂", "SO₂", "N₂", "O₂"], e: "SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr (SO₂ acts as a reducing agent)." },
      { q: "Sucrose added to concentrated H₂SO₄ turns black. This shows its:", o: ["Acidity", "Dehydrating power", "Reducing power", "Basicity"], e: "Concentrated H₂SO₄ removes H and O (as H₂O) from the sugar, leaving carbon." },
      { q: "Cu reacts with hot concentrated H₂SO₄. How many moles of SO₂ form when 0.2 mol of Cu reacts completely?", e: "Cu → Cu²⁺ + 2e; S⁺⁶ + 2e → S⁺⁴ ⇒ n(SO₂) = n(Cu) = 0.2 mol." },
      { q: "To dilute concentrated H₂SO₄, pour water slowly into the acid.", e: "False and dangerous! Always pour the acid slowly into the water." }
    ]
  };

  /* ===================== CHAPTER 15 – dienhoa ===================== */
  EN.lessons["dienhoa-1"] = {
    title: "Standard electrode potentials & galvanic cells",
    lead: "A lemon and two different pieces of metal – and you have a battery. The secret lies in the different “electron push” of different metals.",
    body: `
<h2>1. Redox couples and standard electrode potentials</h2>
<p>Each metal M and its ion form a <b>redox couple</b> Mⁿ⁺/M: Mⁿ⁺ + ne ⇌ M. The <b>standard electrode potential E°</b> of the couple is measured against the standard hydrogen electrode (E°(2H⁺/H₂) = 0.00 V) at 25 °C with 1 M ions.</p>
<div class="callout key"><b>What E° means</b>The <b>lower</b> (more negative) E°, the <b>stronger the metal as a reducing agent</b>.<br>The <b>higher</b> (more positive) E°, the <b>stronger the metal ion as an oxidising agent</b>.<br>Rule: stronger oxidising agent + stronger reducing agent → weaker oxidising agent + weaker reducing agent.</div>
<table><tr><th>Couple</th><th>K⁺/K</th><th>Mg²⁺/Mg</th><th>Al³⁺/Al</th><th>Zn²⁺/Zn</th><th>Fe²⁺/Fe</th><th>2H⁺/H₂</th><th>Cu²⁺/Cu</th><th>Ag⁺/Ag</th></tr>
<tr><td>E° (V)</td><td>−2.93</td><td>−2.37</td><td>−1.66</td><td>−0.76</td><td>−0.44</td><td>0.00</td><td>+0.34</td><td>+0.80</td></tr></table>
<h2>2. Galvanic cells</h2>
<p>Two metal electrodes dipped in solutions of their salts, connected by a <b>salt bridge</b> and a wire:</p>
<ul>
<li><b>Anode (negative electrode)</b>: the metal with the lower E° – <b>oxidation</b> occurs. Zn → Zn²⁺ + 2e</li>
<li><b>Cathode (positive electrode)</b>: <b>reduction</b> occurs. Cu²⁺ + 2e → Cu</li>
<li>Electrons flow from anode to cathode through the wire; the salt bridge keeps the solutions electrically neutral.</li>
</ul>
<div class="eq">E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> &nbsp;&nbsp; (Zn–Cu: 0.34 − (−0.76) = 1.10 V)</div>
<p>Choose two metals to build a cell and see its emf and the direction of electron flow:</p>
${w("galvanic", { a: "Zn", b: "Cu" })}
<div class="callout fun"><b>Lithium-ion batteries</b>Lithium has a very negative E° (−3.04 V) and is very light ⇒ Li-ion cells give a high voltage (~3.7 V) for little mass – there's one in the phone in your hand. The 2019 Nobel Prize in Chemistry went to the people who developed it.</div>`,
    key: ["More negative E° ⇒ stronger reducing metal; more positive E° ⇒ stronger oxidising ion.", "Galvanic cell: anode (−) oxidation, cathode (+) reduction.", "E°cell = E°cathode − E°anode.", "The salt bridge maintains electrical neutrality."],
    quiz: [
      { q: "The standard emf of an Mg–Ag cell is (V):", e: "E° = 0.80 − (−2.37) = 3.17 V." },
      { q: "In a Zn–Cu cell, which electrode gradually wears away?", o: ["Cu", "Zn", "Both", "Neither"], e: "Zn is the anode; it is oxidised to Zn²⁺, which dissolves." },
      { q: "Which metal can reduce Cu²⁺ ions but not Zn²⁺ ions?", o: ["Mg", "Fe", "Ag", "Al"], e: "E°(Zn²⁺/Zn) = −0.76 < E°(Fe²⁺/Fe) = −0.44 < E°(Cu²⁺/Cu) = +0.34 ⇒ Fe reduces Cu²⁺ but not Zn²⁺." },
      { q: "In a galvanic cell, electrons travel from the cathode to the anode through the wire.", e: "Electrons flow from the anode (negative, where oxidation occurs) to the cathode (positive)." }
    ]
  };

  EN.lessons["dienhoa-2"] = {
    title: "Electrolysis & Faraday's laws",
    lead: "A cell turns chemical energy into electricity; electrolysis does the opposite – it uses electricity to force a reaction that would not happen by itself.",
    body: `
<h2>1. What is electrolysis?</h2>
<p><b>Electrolysis</b> is the redox process that occurs at the electrode surfaces when a direct current passes through a molten or dissolved electrolyte.</p>
<div class="callout key"><b>Electrodes in electrolysis (opposite signs to a cell!)</b><b>Cathode (negative)</b>: <b>reduction</b> occurs – cations move here.<br><b>Anode (positive)</b>: <b>oxidation</b> occurs – anions move here.<br>Rule that works for both cells and electrolysis: <b>anode = oxidation</b>, <b>cathode = reduction</b> (“An Ox, Red Cat”).</div>
<h2>2. Electrolysis of molten compounds</h2>
<div class="eq left">2NaCl —electrolysis (molten)→ 2Na + Cl₂ &nbsp;&nbsp; 2Al₂O₃ —electrolysis (molten, cryolite)→ 4Al + 3O₂</div>
<p>Used to produce reactive metals (K, Na, Ca, Mg, Al) – metals that cannot be obtained any other way.</p>
<h2>3. Electrolysis of solutions (inert electrodes)</h2>
<ul>
<li><b>At the cathode</b>: ions of metals below Al (Zn²⁺, Fe²⁺, Cu²⁺, Ag⁺…) are reduced; with K⁺, Na⁺, Ca²⁺ or Al³⁺, <b>water is reduced</b> instead: 2H₂O + 2e → H₂ + 2OH⁻.</li>
<li><b>At the anode</b>: Cl⁻, Br⁻ and I⁻ are oxidised; with SO₄²⁻ or NO₃⁻, <b>water is oxidised</b> instead: 2H₂O → O₂ + 4H⁺ + 4e.</li>
</ul>
<div class="eq left">CuSO₄: 2CuSO₄ + 2H₂O → 2Cu + O₂ + 2H₂SO₄<br>NaCl (membrane cell): 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂</div>
<h2>4. Faraday's laws</h2>
<div class="eq">n<sub>e</sub> = I·t / F &nbsp;&nbsp;&nbsp; m = A·I·t / (n·F) &nbsp;&nbsp; F = 96,485 C/mol</div>
<p>(I: current, A; t: time, s; A: molar mass; n: number of electrons transferred.)</p>
<div class="ex"><b>Example:</b> CuSO₄ solution is electrolysed with I = 5 A for 1930 s. Find the mass of Cu deposited on the cathode.
<details><summary>Show solution</summary><div>n<sub>e</sub> = 5 × 1930 / 96,485 ≈ 0.1 mol ⇒ n(Cu) = 0.05 mol ⇒ m = 0.05 × 64 = <b>3.2 g</b>.</div></details></div>
<div class="callout tip"><b>Applications</b>Electroplating (gold, silver, chrome), refining copper (impure Cu anode, pure Cu cathode), producing NaOH, Cl₂, H₂ and aluminium.</div>`,
    key: ["Electrolysis: cathode (−) reduction, anode (+) oxidation.", "Electrolysis of melts produces K, Na, Ca, Mg, Al.", "Solutions: ions of metals below Al are reduced; SO₄²⁻ and NO₃⁻ are not discharged (water is oxidised).", "n_e = It/F; F = 96,485 C/mol."],
    quiz: [
      { q: "CuSO₄ solution is electrolysed with I = 2 A for 965 s. The mass of Cu (g) obtained is:", e: "n_e = 2 × 965/96,485 = 0.02 mol ⇒ n(Cu) = 0.01 ⇒ m = 0.64 g." },
      { q: "Which metal can only be produced by electrolysis of a melt?", o: ["Cu", "Fe", "Al", "Ag"], e: "Al is a reactive metal; industry electrolyses molten Al₂O₃ (with cryolite)." },
      { q: "When NaCl solution is electrolysed (inert electrodes, membrane), the cathode product is:", o: ["Na", "Cl₂", "H₂", "O₂"], e: "Na⁺ is not reduced in solution; water is reduced: 2H₂O + 2e → H₂ + 2OH⁻." },
      { q: "In electrolysis, the anode is the negative electrode.", e: "In electrolysis the anode is connected to the positive terminal of the supply (where oxidation occurs)." }
    ]
  };

  EN.lessons["dienhoa-3"] = {
    title: "Corrosion of metals & corrosion protection",
    lead: "Every year, roughly a quarter to a fifth of all steel produced is used just to replace what has corroded.",
    body: `
<h2>1. Chemical corrosion and electrochemical corrosion</h2>
<p><b>Corrosion</b> is the destruction of a metal by substances in its environment: M → Mⁿ⁺ + ne.</p>
<table><tr><th></th><th>Chemical corrosion</th><th>Electrochemical corrosion</th></tr>
<tr><td>Nature</td><td>Electrons pass directly to the oxidising agent</td><td>A galvanic cell forms and a current of electrons flows</td></tr>
<tr><td>Examples</td><td>Furnace parts, exhaust pipes exposed to hot gases</td><td>Iron rusting in moist air, ships' hulls</td></tr></table>
<div class="callout key"><b>Conditions for electrochemical corrosion (all 3 needed)</b>① Two different electrodes (two metals, or a metal and a non-metal such as Fe–C).<br>② In contact directly or through a conductor.<br>③ Both immersed in an electrolyte (even a film of moisture).</div>
<p>The <b>more reactive</b> metal acts as the anode and <b>is corroded</b>. Cast iron and steel (Fe–C) in moist air: Fe is the anode → Fe²⁺ → rust Fe₂O₃·nH₂O.</p>
${w("galvanic", { a: "Zn", b: "Fe" })}
<h2>2. Preventing corrosion</h2>
<ul>
<li><b>Surface protection</b>: paint, oil or grease, plating (Cr, Ni, Sn, Zn).</li>
<li><b>Electrochemical method (sacrificial anode)</b>: blocks of Zn are fixed to a steel hull – the more reactive Zn corrodes instead of the Fe.</li>
<li>Using corrosion-resistant alloys (stainless steel: Fe–Cr–Ni).</li>
</ul>
<div class="callout tip"><b>Galvanised iron and tinplate</b>Galvanised iron = iron coated with zinc: when scratched, the more reactive Zn corrodes first and the iron stays protected. Tinplate = iron coated with tin: when scratched, <b>the iron corrodes faster</b>, because Fe is more reactive than Sn.</div>`,
    key: ["Chemical corrosion: electrons transfer directly; electrochemical: a cell forms.", "Conditions for electrochemical corrosion: 2 different electrodes + contact + electrolyte.", "The more reactive metal is the anode and corrodes.", "Protection: surface coatings, sacrificial anodes (Zn), alloys."],
    quiz: [
      { q: "To protect a steel ship's hull, blocks of which metal are attached to it?", o: ["Cu", "Zn", "Sn", "Pb"], e: "Zn is more reactive than Fe and acts as a sacrificial anode." },
      { q: "A tinplate (tin-coated iron) object is scratched down to the iron. Which metal corrodes first?", o: ["Sn", "Fe", "Both at once", "Neither"], e: "Fe is more reactive than Sn ⇒ Fe is the anode and corrodes." },
      { q: "A Zn rod in HCl gives off gas faster after a few drops of CuSO₄ are added. The reason is:", o: ["CuSO₄ is a catalyst", "Electrochemical corrosion occurs (a Zn–Cu cell)", "The HCl concentration rises", "The temperature rises"], e: "Zn reduces Cu²⁺ to Cu, which deposits on the Zn ⇒ a Zn–Cu cell forms in the electrolyte ⇒ rapid electrochemical corrosion." },
      { q: "A bar of pure iron kept in dry air hardly undergoes electrochemical corrosion.", e: "True – there is no electrolyte and no second electrode." }
    ]
  };

  /* ===================== CHAPTER 16 – kimloai ===================== */
  EN.lessons["kimloai-1"] = {
    title: "General properties of metals",
    lead: "Why are metals shiny, conductive and malleable? It all comes from the “sea of electrons”.",
    body: `
<h2>1. Metallic bonding</h2>
<p>In a metal crystal, <b>positive ions</b> sit at the lattice points while <b>free (delocalised) valence electrons</b> move throughout the lattice like a “sea of electrons”. The electrostatic attraction between the positive ions and the electron sea is the <b>metallic bond</b>.</p>
<h2>2. General physical properties (due to free electrons)</h2>
<ul>
<li><b>Electrical conductivity</b> (Ag &gt; Cu &gt; Au &gt; Al &gt; Fe), <b>thermal conductivity</b>.</li>
<li><b>Metallic lustre</b>: free electrons reflect light.</li>
<li><b>Malleability and ductility</b>: layers of ions slide over each other while the electron sea holds them together (gold can be beaten into leaf 0.1 µm thick).</li>
</ul>
<table><tr><th>Record</th><th>Metal</th></tr>
<tr><td>Lightest</td><td>Li (0.53 g/cm³)</td></tr><tr><td>Densest</td><td>Os (22.6 g/cm³)</td></tr>
<tr><td>Lowest melting point</td><td>Hg (−39 °C)</td></tr><tr><td>Highest melting point</td><td>W (3422 °C)</td></tr>
<tr><td>Hardest</td><td>Cr</td></tr><tr><td>Best electrical conductor</td><td>Ag</td></tr></table>
<h2>3. General chemical property: reducing power</h2>
<div class="eq">M → Mⁿ⁺ + ne</div>
<ol>
<li>React with non-metals: 2Fe + 3Cl₂ → 2FeCl₃; 4Al + 3O₂ → 2Al₂O₃.</li>
<li>React with acids (HCl, dilute H₂SO₄): metals above H release H₂.</li>
<li>React with water: alkali metals, Ca, Sr and Ba react at room temperature: 2Na + 2H₂O → 2NaOH + H₂.</li>
<li>React with salt solutions: a more reactive metal (one that doesn't react with water) displaces a less reactive one: Fe + CuSO₄ → FeSO₄ + Cu.</li>
</ol>
<div class="callout key"><b>The reactivity series</b>K Na Ba Ca Mg Al Zn Fe Ni Sn Pb (H) Cu Hg Ag Pt Au<br><i>Make up your own mnemonic, e.g. “Kings Nag Bold Cats, Making All Zebras Feel Nice, Sneaky Pigs Hide Cute Happy Silver Platinum Gold”</i></div>
${w("periodic", { mode: "cat", compact: true })}`,
    key: ["Metallic bond: positive ions + a sea of free electrons.", "General physical properties (conductivity, lustre, malleability) come from the free electrons.", "General chemical property: reducing power, M → Mⁿ⁺ + ne.", "Reactivity series: K Na Ba Ca Mg Al Zn Fe Ni Sn Pb H Cu Hg Ag Pt Au."],
    quiz: [
      { q: "The best electrical conductor among metals is:", o: ["Cu", "Au", "Ag", "Al"], e: "Ag conducts best, followed by Cu, Au and Al." },
      { q: "The metal that is liquid at room temperature is:", o: ["Na", "Hg", "Ga", "Cs"], e: "Mercury melts at −39 °C. (Ga melts at 29.8 °C and Cs at 28.4 °C.)" },
      { q: "An Fe rod is placed in CuSO₄ solution. When 0.1 mol of Fe has reacted, the rod's mass increases by (g):", e: "For each mole of Fe (56 g) that dissolves, 1 mol of Cu (64 g) is deposited ⇒ +8 g/mol ⇒ 0.1 × 8 = 0.8 g." },
      { q: "Metals conduct electricity because positive ions move freely through the crystal lattice.", e: "It is due to free electrons; the positive ions only vibrate about their lattice points." },
      { q: "Sodium metal added to CuSO₄ solution displaces Cu from the salt.", e: "Na reacts with the water first: 2Na + 2H₂O → 2NaOH + H₂; then NaOH + CuSO₄ → blue Cu(OH)₂↓. No Cu is obtained." }
    ]
  };

  EN.lessons["kimloai-2"] = {
    title: "Extracting metals & alloys",
    lead: "Most metals sit in ores as oxides, sulfides or salts. Metallurgy is the art of reducing them back to the metal.",
    body: `
<h2>1. The principle</h2>
<div class="eq">Mⁿ⁺ + ne → M &nbsp;(reduction of the metal ion)</div>
<h2>2. Three methods</h2>
<table><tr><th>Method</th><th>How it works</th><th>Used for</th></tr>
<tr><td><b>Pyrometallurgy</b></td><td>A reducing agent (C, CO, H₂, Al) reduces the oxide at high temperature: Fe₂O₃ + 3CO → 2Fe + 3CO₂</td><td>Moderately and weakly reactive metals (below Al)</td></tr>
<tr><td><b>Hydrometallurgy</b></td><td>A more reactive metal reduces the ions in solution: Fe + CuSO₄ → FeSO₄ + Cu</td><td>Unreactive metals (Cu, Ag, Au)</td></tr>
<tr><td><b>Electrolysis</b></td><td>Of melts (K → Al) or solutions (below Al)</td><td>All metals; essential for K, Na, Ca, Mg, Al</td></tr></table>
<div class="callout fun"><b>The thermite reaction</b>2Al + Fe₂O₃ → Al₂O₃ + 2Fe is so exothermic (&gt; 2000 °C) that the iron comes out molten – used to weld railway tracks.</div>
<h2>3. Alloys</h2>
<p>An <b>alloy</b> is a metallic material consisting of a base metal plus other metals or non-metals. Alloys are usually harder, stronger, lower-melting and poorer conductors than the pure metal.</p>
<table><tr><th>Alloy</th><th>Composition</th><th>Uses</th></tr>
<tr><td>Cast iron</td><td>Fe + 2–5% C</td><td>Machine bases, pipes</td></tr>
<tr><td>Steel</td><td>Fe + &lt; 2% C</td><td>Construction, machinery</td></tr>
<tr><td>Stainless steel</td><td>Fe – Cr – Ni</td><td>Kitchen and medical equipment</td></tr>
<tr><td>Duralumin</td><td>Al – Cu – Mg – Mn</td><td>Aircraft, cars</td></tr>
<tr><td>Brass</td><td>Cu – Zn</td><td>Musical instruments, machine parts</td></tr>
<tr><td>Bronze</td><td>Cu – Sn</td><td>Bronze drums, statues</td></tr></table>`,
    key: ["Extracting metals = reducing metal ions.", "Pyrometallurgy (C, CO, H₂, Al) – metals below Al; hydrometallurgy – unreactive metals; electrolysis – all metals.", "Cast iron 2–5% C, steel < 2% C; alloys are harder and stronger than pure metals."],
    quiz: [
      { q: "Which method can be used to produce Na?", o: ["Reducing Na₂O with CO", "Hydrometallurgy", "Electrolysis of molten NaCl", "Electrolysis of NaCl solution"], e: "Na is a reactive metal that can only be produced by electrolysis of a melt." },
      { q: "Which oxide can CO reduce at high temperature?", o: ["Al₂O₃", "MgO", "CuO", "CaO"], e: "CO can only reduce oxides of metals below Al." },
      { q: "16 g of Fe₂O₃ is completely reduced by CO. The mass of Fe (g) obtained is:", e: "n(Fe₂O₃) = 0.1 mol ⇒ n(Fe) = 0.2 mol ⇒ 11.2 g." },
      { q: "Steel is an alloy of iron with 2% to 5% carbon.", e: "That is cast iron. Steel contains less than 2% C." }
    ]
  };

  EN.lessons["kimloai-3"] = {
    title: "Group 1 and 2 metals & aluminium",
    lead: "Sodium can be cut with a knife and must be kept under oil. Aluminium is the opposite – durable enough to make aircraft skins.",
    body: `
${w("periodic", { only: [3, 11, 19, 37, 55, 87, 4, 12, 20, 38, 56, 88, 13], highlight: [11, 12, 13, 20], compact: true, noControls: true, title: "Groups 1, 2 and aluminium" })}
<h2>1. The alkali metals (group 1)</h2>
<ul>
<li>Configuration <b>ns¹</b> ⇒ <b>very strong</b> reducing agents, increasingly so from Li to Cs. Soft, light, low-melting.</li>
<li>React vigorously with water: 2Na + 2H₂O → 2NaOH + H₂↑ (K, Rb and Cs explode). <b>Stored under paraffin oil</b>.</li>
<li><b>Flame colours</b>: Li crimson, Na yellow, K lilac – used in fireworks.</li>
</ul>
${w("atom", { Z: 11 })}
<h2>2. The alkaline-earth metals (group 2) & hard water</h2>
<ul>
<li>Configuration <b>ns²</b>, strong reducing agents (less so than group 1). Ca, Sr and Ba react with water at room temperature; Mg reacts slowly with hot water; Be does not react.</li>
<li>Flame colours: Ca orange-red (brick red), Sr crimson, Ba apple green.</li>
<li><b>Hard water</b> contains a lot of Ca²⁺ and Mg²⁺. It causes limescale in kettles and stops soap lathering.
<br>– <b>Temporary hardness</b> (Ca(HCO₃)₂, Mg(HCO₃)₂): removed by boiling: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O.
<br>– <b>Permanent hardness</b> (CaCl₂, MgSO₄…): removed with Na₂CO₃, Na₃PO₄ or ion-exchange resins.</li>
</ul>
<h2>3. Aluminium, Al</h2>
<ul>
<li>Light (2.7 g/cm³), a good conductor, and durable in air thanks to a <b>thin, tough protective layer of Al₂O₃</b>.</li>
<li>Al₂O₃ and Al(OH)₃ are <b>amphoteric</b>: Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O; Al(OH)₃ + NaOH → Na[Al(OH)₄].</li>
<li>Al dissolves in alkali solutions: 2Al + 2NaOH + 6H₂O → 2Na[Al(OH)₄] + 3H₂↑.</li>
<li>Production: electrolysis of molten Al₂O₃ (from bauxite ore) with cryolite, Na₃AlF₆, to lower the melting point.</li>
</ul>`,
    key: ["Group 1: ns¹, very strong reducing agents, react vigorously with water, stored under oil.", "Flame colours: Li crimson, Na yellow, K lilac, Ca orange-red, Ba apple green.", "Temporary hardness (HCO₃⁻) – boil; permanent – Na₂CO₃, Na₃PO₄, ion exchange.", "Al is protected by an Al₂O₃ layer; Al₂O₃ and Al(OH)₃ are amphoteric."],
    quiz: [
      { q: "Alkali metals are stored:", o: ["Under water", "Under paraffin oil", "In open air", "In ethanol"], e: "Paraffin oil doesn't react and keeps O₂ and moisture away from the metal." },
      { q: "A salt of which metal gives a yellow flame?", o: ["Li", "Na", "K", "Ca"], e: "Sodium gives a characteristic yellow flame (the D line at 589 nm – also the colour of sodium street lamps)." },
      { q: "Temporary hard water can be softened by:", o: ["Boiling", "Adding NaCl", "Filtering through paper", "Adding HCl"], e: "On boiling, Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O." },
      { q: "2.7 g of Al reacts completely with excess NaOH solution. The volume of H₂ (SATP, L) is:", hint: "2Al → 3H₂", e: "n(Al) = 0.1 mol ⇒ n(H₂) = 0.15 mol ⇒ V = 0.15 × 24.79 = 3.7185 L." },
      { q: "Al(OH)₃ dissolves in both HCl solution and NaOH solution.", e: "True – Al(OH)₃ is an amphoteric hydroxide." }
    ]
  };

  EN.lessons["kimloai-4"] = {
    title: "Transition metals & complexes",
    lead: "The blue of copper sulfate, the red of ruby, the green of emerald – all thanks to transition-metal ions.",
    body: `
<h2>1. The first-row transition metals (Sc → Cu)</h2>
<p>d-block elements whose electrons fill the <b>3d</b> subshell. Features: many oxidation states, often <b>coloured</b> compounds, many act as <b>catalysts</b> (Fe in the Haber process, V₂O₅ in H₂SO₄ manufacture), and they form <b>complexes</b>.</p>
${w("econfig", { Z: 26 })}
<h2>2. Iron, Fe – [Ar]3d⁶4s²</h2>
<ul>
<li>Fe → Fe²⁺ (3d⁶) or Fe³⁺ (3d⁵ – half-filled, more stable).</li>
<li>Fe with HCl or dilute H₂SO₄ → Fe²⁺; with Cl₂, HNO₃ or hot concentrated H₂SO₄ → Fe³⁺.</li>
<li>Greenish-white Fe(OH)₂ → turns into red-brown Fe(OH)₃ in air: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.</li>
<li>Test for Fe³⁺: a blood-red colour with SCN⁻.</li>
</ul>
<h2>3. Copper Cu – [Ar]3d¹⁰4s¹ and chromium Cr – [Ar]3d⁵4s¹</h2>
<p>The two “exceptions” to the filling order (filled or half-filled d subshells are more stable). Cr is the hardest metal, used for plating and stainless steel; Cr(VI) compounds such as K₂Cr₂O₇ (orange) are strong oxidising agents and highly toxic.</p>
<h2>4. Complexes</h2>
<p>A <b>complex</b> consists of a <b>central atom/ion</b> (usually a transition metal) bonded to <b>ligands</b> (molecules or ions with a lone pair: H₂O, NH₃, Cl⁻, CN⁻…) by <b>dative (coordinate) bonds</b>. The number of σ bonds from the ligands to the centre is the <b>coordination number</b>.</p>
<table><tr><th>Complex</th><th>Coordination number</th><th>Geometry</th><th>Colour</th></tr>
<tr><td>[Cu(H₂O)₆]²⁺</td><td>6</td><td>Octahedral</td><td>Pale blue</td></tr>
<tr><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>6</td><td>Octahedral (distorted)</td><td>Deep blue</td></tr>
<tr><td>[Ag(NH₃)₂]⁺</td><td>2</td><td>Linear</td><td>Colourless</td></tr>
<tr><td>[Ni(CO)₄]</td><td>4</td><td>Tetrahedral</td><td>Colourless (liquid)</td></tr></table>
<div class="eq left">Cu(OH)₂↓ (blue) + 4NH₃ + 2H₂O → [Cu(NH₃)₄(H₂O)₂](OH)₂ (deep-blue solution)</div>
<div class="callout fun"><b>Complexes in the body</b>Haemoglobin is a complex of Fe²⁺ with a porphyrin ring; chlorophyll is a complex of Mg²⁺; vitamin B₁₂ is a complex of Co. CO is poisonous because it binds to the Fe in haemoglobin about 200 times more strongly than O₂.</div>`,
    key: ["Transition metals: electrons fill the d subshell; many oxidation states, coloured compounds, catalysts.", "Fe: Fe²⁺ (3d⁶), Fe³⁺ (3d⁵, more stable); greenish-white Fe(OH)₂ → red-brown Fe(OH)₃.", "Cu: 3d¹⁰4s¹; Cr: 3d⁵4s¹.", "Complexes: centre + ligands (dative bonds); coordination numbers usually 2, 4, 6."],
    quiz: [
      { q: "The electron configuration of the Fe³⁺ ion (Z = 26) is:", o: ["[Ar]3d⁶", "[Ar]3d⁵", "[Ar]3d³4s²", "[Ar]3d⁴4s¹"], e: "Fe [Ar]3d⁶4s² loses 2 e from 4s, then 1 e from 3d ⇒ [Ar]3d⁵." },
      { q: "The coordination number of Cu in [Cu(NH₃)₄(H₂O)₂]²⁺ is:", e: "4 NH₃ ligands + 2 H₂O ligands = 6 dative bonds." },
      { q: "Adding NaOH solution to FeCl₃ solution gives a precipitate that is:", o: ["Greenish white", "Blue", "Red-brown", "Yellow"], e: "FeCl₃ + 3NaOH → Fe(OH)₃↓ (red-brown) + 3NaCl." },
      { q: "In a complex, the bond between a ligand and the central ion is a dative bond whose electron pair is supplied by the ligand.", e: "True – the ligand is a Lewis base and the central ion a Lewis acid." },
      { q: "When forming ions, an Fe atom loses its 3d electrons before its 4s electrons.", e: "The 4s electrons are lost first (even though 4s fills before 3d)." }
    ]
  };
})();
