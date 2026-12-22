/* English translation – Part I (b): Bonding – Reactions & equations – The mole – Acids, bases, salts, oxides */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== CHAPTER 5 – lienket ===================== */
  EN.lessons["lienket-1"] = {
    title: "The octet rule & ionic bonding",
    lead: "Sodium is a soft metal that bursts into flame in water; chlorine is a toxic yellow-green gas. When they meet, they make… table salt.",
    body: `
<h2>1. The octet rule</h2>
<div class="callout key"><b>The octet rule</b>When forming bonds, atoms tend to <b>lose, gain or share electrons</b> so that their outer shell holds <b>8 electrons</b>, like the nearest noble gas (H and Li aim for 2 electrons, like He).</div>
<h2>2. Ionic bonding</h2>
<p>An <b>ionic bond</b> is the <b>electrostatic attraction</b> between oppositely charged ions. It usually forms between <b>typical metals</b> (groups 1, 2) and <b>typical non-metals</b> (groups 16, 17).</p>
<div class="eq">Na → Na⁺ + 1e &nbsp;&nbsp;|&nbsp;&nbsp; Cl + 1e → Cl⁻ &nbsp;&nbsp;⇒&nbsp;&nbsp; Na⁺ + Cl⁻ → NaCl</div>
<p>Choose a metal–non-metal pair and press the button to watch electrons transfer from the metal to the non-metal. Notice how the formula follows from the ion charges:</p>
${w("ionic", { M: "Mg", X: "Cl" })}
<h2>3. Ionic crystals</h2>
<p>Ionic compounds do not exist as separate molecules but as a <b>crystal lattice</b>: in an NaCl crystal, each Na⁺ ion is surrounded by 6 Cl⁻ ions and vice versa. The formula NaCl only tells us the 1 : 1 <b>ratio</b> of ions.</p>
<table><tr><th>Property of ionic compounds</th><th>Explanation</th></tr>
<tr><td>Solid, high melting point (NaCl: 801 °C)</td><td>The electrostatic attractions in the lattice are very strong</td></tr>
<tr><td>Brittle, shatter easily</td><td>A layer of ions slips → like charges face each other → they repel</td></tr>
<tr><td>Conduct electricity when molten or dissolved in water</td><td>The ions are free to move</td></tr>
<tr><td>Often dissolve well in water</td><td>Polar water molecules “pull” the ions out of the lattice</td></tr></table>
<div class="ex"><b>Example:</b> Write the formula of the ionic compound formed by Al (group 13) and O (group 16).
<details><summary>Show solution</summary><div>Al → Al³⁺ + 3e; O + 2e → O²⁻. Total charge must be zero: 2 × (+3) + 3 × (−2) = 0 ⇒ <b>Al₂O₃</b>. Shortcut: “cross over” the charges: Al³⁺ O²⁻ → Al₂O₃.</div></details></div>`,
    key: ["Octet rule: atoms reach 8 outer electrons, like a noble gas.", "Ionic bond = electrostatic attraction between cations and anions (typical metal + typical non-metal).", "Ionic compounds: crystal lattice, high melting point, brittle, conduct when molten/dissolved.", "Ionic formula: total charge equals zero."],
    quiz: [
      { q: "The bonding in KCl is:", o: ["Non-polar covalent", "Polar covalent", "Ionic", "Metallic"], e: "K is a typical alkali metal and Cl a typical non-metal ⇒ K gives an electron to Cl, forming K⁺ and Cl⁻ ⇒ ionic bonding." },
      { q: "The formula of the compound formed by Ca²⁺ and N³⁻ is:", o: ["CaN", "Ca₂N₃", "Ca₃N₂", "CaN₂"], e: "3 × (+2) + 2 × (−3) = 0 ⇒ Ca₃N₂ (calcium nitride)." },
      { q: "Solid NaCl crystals conduct electricity well.", e: "False. In the solid, the ions are held fixed in the lattice. NaCl conducts only when molten or dissolved in water." },
      { q: "When forming an ion, an oxygen atom (Z = 8) will:", o: ["Lose 2 e to form O²⁺", "Gain 2 e to form O²⁻", "Lose 6 e to form O⁶⁺", "Gain 6 e"], e: "O has 6 outer electrons and gains 2 more to complete its octet (like Ne)." },
      { q: "The Na⁺ ion has the same electron configuration as which noble gas?", o: ["He", "Ne", "Ar", "Kr"], e: "Na⁺ has 10 e: 1s²2s²2p⁶ – the same as neon." }
    ]
  };

  EN.lessons["lienket-2"] = {
    title: "Covalent bonding & Lewis structures",
    lead: "Two non-metal atoms both “want” electrons. The solution: share them!",
    body: `
<h2>1. Covalent bonds</h2>
<p>A <b>covalent bond</b> is formed by <b>one or more shared pairs of electrons</b> between two atoms. It is typical between <b>non-metals</b>.</p>
<ul>
<li><b>Single bond</b> (1 shared pair): H–H, H–Cl.</li>
<li><b>Double bond</b> (2 pairs): O=O, O=C=O.</li>
<li><b>Triple bond</b> (3 pairs): N≡N, H–C≡N.</li>
</ul>
${w("mol3d", { ids: ["h2", "hcl", "o2", "n2", "co2", "hcn", "c2h4", "c2h2"] }, "Single, double and triple bonds – the number of sticks shows the number of shared electron pairs")}
<h2>2. σ (sigma) and π (pi) bonds</h2>
<p>A single bond is always a <b>σ</b> bond (head-on overlap, strong). A double bond = 1σ + 1π; a triple bond = 1σ + 2π. π bonds (sideways overlap) are weaker than σ bonds and are where addition reactions usually take place (e.g. in alkenes).</p>
<h2>3. Lewis structures</h2>
<p>A Lewis structure shows the valence electrons: bonding pairs are drawn as lines, lone pairs as pairs of dots.</p>
<div class="callout tip"><b>Steps for drawing a Lewis structure</b>
<ol style="margin:0">
<li>Count the total valence electrons (for ions: add the negative charge, subtract the positive charge).</li>
<li>Choose the central atom (usually the less electronegative one, never H); join it to the surrounding atoms with single bonds.</li>
<li>Distribute the remaining electrons so the surrounding atoms reach an octet.</li>
<li>If the central atom lacks an octet, turn lone pairs into double/triple bonds.</li>
</ol></div>
<div class="ex"><b>Example:</b> Draw the Lewis structure of CO₂.
<details><summary>Show solution</summary><div>Total valence e = 4 + 2 × 6 = 16. C in the centre: O–C–O uses 4 e; 12 e remain for the 2 O atoms (6 e each). C has only 4 e → turn one lone pair on each O into a bond: <b>O=C=O</b>, each O keeping 2 lone pairs. Every atom now has an octet.</div></details></div>
<h2>4. Dative (coordinate) bonds</h2>
<p>When <b>both electrons of the shared pair come from one atom</b>, the bond is a dative (coordinate) bond. Example: NH₃ + H⁺ → NH₄⁺; N uses its own lone pair to bond to H⁺. In NH₄⁺ all 4 N–H bonds are completely identical.</p>
${w("mol3d", { ids: ["nh3", "nh4", "h2o", "h3o"] })}`,
    key: ["Covalent bond = shared electron pair (usually between non-metals).", "Single = 1σ; double = 1σ + 1π; triple = 1σ + 2π.", "Lewis structure: count valence e → skeleton → octets → multiple bonds if needed.", "Dative bond: the shared pair is provided by one atom (NH₄⁺, H₃O⁺)."],
    quiz: [
      { q: "The N₂ molecule contains a:", o: ["Single bond", "Double bond", "Triple bond", "Ionic bond"], e: "Each N has 5 valence electrons and needs 3 more ⇒ they share 3 pairs: N≡N." },
      { q: "A C=C double bond consists of:", o: ["2 σ bonds", "2 π bonds", "1 σ and 1 π", "1 σ and 2 π"], e: "Every multiple bond contains exactly 1 σ bond; the rest are π bonds." },
      { q: "The total number of valence electrons used to draw the Lewis structure of NH₄⁺ is:", e: "N: 5, 4 H: 4 ⇒ 9; +1 charge ⇒ subtract 1 e ⇒ 8 electrons (4 N–H bonding pairs)." },
      { q: "How many lone pairs does the O atom in H₂O have?", e: "O has 6 valence electrons: 2 are used in the two O–H bonds, leaving 4 e = 2 lone pairs." },
      { q: "A σ bond is stronger than a π bond.", e: "True – head-on (σ) overlap is more effective than sideways (π) overlap." },
      { q: "In NH₄⁺, the dative bond is noticeably different in length from the other three N–H bonds.", e: "False. Once formed, the 4 N–H bonds are identical; NH₄⁺ is a regular tetrahedron." }
    ]
  };

  EN.lessons["lienket-3"] = {
    title: "Electronegativity & polarity",
    lead: "In an H–Cl bond, the electron pair is not shared equally – chlorine is “greedier”. This explains why water can dissolve salt.",
    body: `
<h2>1. The electronegativity difference decides the bond type</h2>
<p>When two atoms have different electronegativities, the shared pair is pulled towards the more electronegative atom, creating partial charges δ+ and δ−.</p>
${w("bondtype", { A: "H", B: "Cl" })}
<table><tr><th>Δχ</th><th>Bond type</th><th>Examples</th></tr>
<tr><td>0 ≤ Δχ &lt; 0.4</td><td>Non-polar covalent</td><td>H₂, Cl₂, C–H (Δχ = 0.35)</td></tr>
<tr><td>0.4 ≤ Δχ &lt; 1.7</td><td>Polar covalent</td><td>H–Cl (0.96), O–H (1.24)</td></tr>
<tr><td>Δχ ≥ 1.7</td><td>Ionic</td><td>NaCl (2.23), KF (3.16)</td></tr></table>
<div class="callout warn"><b>The boundaries are not absolute</b>Chemical bonding is a continuum from purely covalent to ionic. The cut-offs 0.4 and 1.7 are just convenient conventions.</div>
<h2>2. Polar and non-polar molecules</h2>
<p>A molecule with polar bonds is <b>not necessarily</b> a polar molecule – it also depends on its <b>geometry</b>:</p>
<ul>
<li><b>CO₂</b> is linear: the two polar C=O bonds point in opposite directions and cancel ⇒ <b>non-polar</b>.</li>
<li><b>H₂O</b> is bent: the two O–H bonds do not cancel ⇒ <b>polar</b> (O carries δ−, the two H atoms δ+).</li>
<li><b>CH₄, CCl₄</b> are regular tetrahedra ⇒ non-polar; <b>CHCl₃</b> ⇒ polar.</li>
</ul>
${w("mol3d", { ids: ["co2", "h2o", "ccl4", "chcl3", "nh3"] })}
<div class="callout tip"><b>“Like dissolves like”</b>Polar solvents (water) dissolve polar and ionic substances well (salt, sugar); non-polar solvents (petrol, hexane) dissolve non-polar substances (oils and grease). That's why water alone can't wash off grease – you need soap.</div>`,
    key: ["Δχ < 0.4: non-polar covalent; 0.4–1.7: polar covalent; ≥ 1.7: ionic.", "The shared pair shifts towards the more electronegative atom (δ−).", "Whether a molecule is polar depends on both bond polarity and geometry (CO₂ non-polar, H₂O polar)."],
    quiz: [
      { q: "Given χ(H) = 2.20 and χ(O) = 3.44, the O–H bond is:", o: ["Non-polar covalent", "Polar covalent", "Ionic", "Metallic"], e: "Δχ = 1.24 ∈ [0.4; 1.7) ⇒ polar covalent." },
      { q: "Which molecule is <b>non-polar</b> despite having polar bonds?", o: ["H₂O", "NH₃", "CO₂", "HCl"], e: "CO₂ is linear, so the two C=O bond dipoles cancel out." },
      { q: "Given χ(Mg) = 1.31 and χ(Cl) = 3.16, the electronegativity difference is:", e: "Δχ = 3.16 − 1.31 = 1.85 ≥ 1.7 ⇒ MgCl₂ is an ionic compound." },
      { q: "In HCl, the H atom carries a partial negative charge (δ−).", e: "False. Cl is more electronegative, so Cl carries δ− and H carries δ+." },
      { q: "Cooking oil does not dissolve in water because:", o: ["Oil is heavier than water", "Oil is non-polar and water is polar", "Oil is an ionic compound", "Water is not a solvent"], e: "Non-polar substances dissolve poorly in polar solvents." }
    ]
  };

  EN.lessons["lienket-4"] = {
    title: "Molecular shape: VSEPR & hybridisation",
    lead: "Why is a water molecule bent while CO₂ is straight? Answer: electron pairs push each other as far apart as possible.",
    body: `
<h2>1. The idea behind VSEPR</h2>
<p><b>VSEPR</b> (Valence Shell Electron Pair Repulsion): the <b>electron domains</b> around a central atom (bonding pairs or lone pairs; a double/triple bond counts as one domain) arrange themselves <b>as far apart as possible</b> to minimise repulsion.</p>
<div class="callout key"><b>AXₘEₙ notation</b>A: central atom; X: atoms bonded to A (m of them); E: lone pairs (n of them). The total m + n decides the <b>electron-domain geometry</b>; the molecular shape describes only the positions of the atoms.</div>
${w("vsepr", { type: "AX2E2" })}
<h2>2. Summary table (common cases)</h2>
<table><tr><th>Type</th><th>Shape</th><th>Angle</th><th>Examples</th></tr>
<tr><td>AX₂</td><td>Linear</td><td>180°</td><td>BeCl₂, CO₂</td></tr>
<tr><td>AX₃</td><td>Trigonal planar</td><td>120°</td><td>BF₃, SO₃</td></tr>
<tr><td>AX₂E</td><td>Bent</td><td>&lt; 120°</td><td>SO₂</td></tr>
<tr><td>AX₄</td><td>Tetrahedral</td><td>109.5°</td><td>CH₄, NH₄⁺</td></tr>
<tr><td>AX₃E</td><td>Trigonal pyramidal</td><td>≈ 107°</td><td>NH₃</td></tr>
<tr><td>AX₂E₂</td><td>Bent</td><td>≈ 104.5°</td><td>H₂O</td></tr></table>
<p>Lone pairs take up more space than bonding pairs, squeezing the bond angles: CH₄ (109.5°) &gt; NH₃ (107°) &gt; H₂O (104.5°).</p>
<h2>3. Orbital hybridisation</h2>
<p>To explain molecular shapes, Pauling proposed that the atomic orbitals of the central atom <b>mix</b> to form hybrid orbitals of equal energy and shape.</p>
<table><tr><th>Hybridisation</th><th>Mixing</th><th>Hybrid orbitals</th><th>Geometry</th><th>Examples</th></tr>
<tr><td><b>sp</b></td><td>1s + 1p</td><td>2</td><td>Linear, 180°</td><td>BeH₂, C₂H₂</td></tr>
<tr><td><b>sp²</b></td><td>1s + 2p</td><td>3</td><td>Trigonal planar, 120°</td><td>BF₃, C₂H₄</td></tr>
<tr><td><b>sp³</b></td><td>1s + 3p</td><td>4</td><td>Tetrahedral, 109.5°</td><td>CH₄, NH₃, H₂O</td></tr></table>
${w("mol3d", { ids: ["ch4", "c2h4", "c2h2", "benzene"] }, "sp³ carbon (CH₄), sp² carbon (C₂H₄, benzene) and sp carbon (C₂H₂)")}
<div class="callout tip"><b>Quick tip</b>Number of electron domains around the central atom (m + n) = 2, 3, 4 ⇒ sp, sp², sp³ hybridisation.</div>`,
    key: ["VSEPR: electron domains repel as far apart as possible; a multiple bond counts as 1 domain.", "AX₂ linear, AX₃ trigonal planar, AX₄ tetrahedral; AX₃E trigonal pyramidal, AX₂E₂ bent.", "Lone pairs reduce bond angles.", "2, 3, 4 electron domains ↔ sp, sp², sp³ hybridisation."],
    quiz: [
      { q: "The shape of the NH₃ molecule is:", o: ["Trigonal planar", "Tetrahedral", "Trigonal pyramidal", "Bent"], e: "N has 3 bonding pairs + 1 lone pair (AX₃E) ⇒ trigonal pyramidal." },
      { q: "The C atoms in C₂H₄ are hybridised:", o: ["sp", "sp²", "sp³", "Not hybridised"], e: "Each C has 3 electron domains (2 C–H and 1 C=C) ⇒ sp²; the molecule is planar with angles ≈ 120°." },
      { q: "What is the bond angle in BF₃ (in degrees)?", e: "BF₃ is AX₃ – trigonal planar, 120°." },
      { q: "Which order of bond angles (largest first) is correct?", o: ["H₂O > NH₃ > CH₄", "CH₄ > NH₃ > H₂O", "NH₃ > CH₄ > H₂O", "CH₄ = NH₃ = H₂O"], e: "The more lone pairs, the more the angle is squeezed: 109.5° > 107° > 104.5°." },
      { q: "In the VSEPR model, a double bond counts as 2 electron domains.", e: "False. Each bond (single, double or triple) counts as just one electron domain." }
    ]
  };

  EN.lessons["lienket-5"] = {
    title: "Hydrogen bonding & van der Waals forces",
    lead: "Without hydrogen bonding, water would boil at about −80 °C and life as we know it could not exist.",
    body: `
<h2>1. Hydrogen bonds</h2>
<p>A <b>hydrogen bond</b> is the attraction between an H atom (bonded to a highly electronegative atom such as <b>F, O or N</b>) and another F, O or N atom that has a lone pair.</p>
<div class="eq">O–H<sup>δ+</sup> · · · :O<sup>δ−</sup> &nbsp;&nbsp;(the ··· is the hydrogen bond)</div>
<p>Hydrogen bonds are much weaker than covalent bonds (~5–40 kJ/mol versus ~400 kJ/mol) but stronger than ordinary van der Waals forces.</p>
<h2>2. Remarkable consequences</h2>
<ul>
<li><b>Unusually high boiling points</b>: H₂O boils at 100 °C while H₂S (a heavier molecule) boils at −60 °C.</li>
<li><b>Ice floats on water</b>: in ice, hydrogen bonds build an open hexagonal network, so it is less dense than liquid water (0.92 versus 1.00 g/cm³). That is why ponds freeze from the top down and fish survive underneath.</li>
<li><b>Good solubility in water</b>: ethanol, sugar and ammonia form hydrogen bonds with water.</li>
<li><b>Life</b>: hydrogen bonds hold the two strands of the DNA double helix together and shape proteins in 3D.</li>
</ul>
${w("mol3d", { ids: ["h2o", "ethanol", "nh3", "glucose"] }, "Molecules with O–H or N–H groups can form hydrogen bonds")}
<h2>3. Van der Waals forces</h2>
<p>These are weak attractions between molecules caused by <b>dipoles</b> (permanent or temporary) attracting each other. They <b>grow stronger as molecular mass and size increase</b> (larger electron clouds are more easily polarised).</p>
<table><tr><th>Substance</th><th>F₂</th><th>Cl₂</th><th>Br₂</th><th>I₂</th></tr>
<tr><td>M (g/mol)</td><td>38</td><td>71</td><td>160</td><td>254</td></tr>
<tr><td>State (25 °C)</td><td>Gas</td><td>Gas</td><td>Liquid</td><td>Solid</td></tr>
<tr><td>Boiling point</td><td>−188 °C</td><td>−34 °C</td><td>59 °C</td><td>184 °C</td></tr></table>
<div class="callout key"><b>Comparing strengths</b>Ionic and covalent bonds (within molecules) ≫ hydrogen bonds &gt; van der Waals forces (between molecules). The boiling point of a molecular substance depends on the <b>forces between molecules</b>, not on the bonds inside them.</div>`,
    key: ["Hydrogen bond: H bonded to F/O/N attracts a lone pair on another F/O/N.", "Explains: high boiling point of H₂O, floating ice, the DNA double helix.", "Van der Waals forces increase with molecular mass/size (F₂ gas → I₂ solid).", "Boiling points of molecular substances are set by intermolecular forces."],
    quiz: [
      { q: "Which substance forms hydrogen bonds between its molecules?", o: ["CH₄", "H₂S", "NH₃", "CO₂"], e: "NH₃ has H bonded to N (highly electronegative), and N still has a lone pair." },
      { q: "Ice floats on water because:", o: ["Ice has a smaller molar mass", "Hydrogen bonds create an open crystal lattice with lower density", "Ice contains air", "Liquid water has no hydrogen bonds"], e: "The hexagonal network in ice has many gaps ⇒ density(ice) ≈ 0.92 g/cm³ < density(water) ≈ 1.00 g/cm³." },
      { q: "From F₂ to I₂, the boiling point rises mainly because van der Waals forces increase.", e: "True – the larger the molecule and the more electrons it has, the stronger the van der Waals forces." },
      { q: "When water boils, covalent O–H bonds are broken.", e: "False. Boiling only breaks the hydrogen bonds between molecules; the H₂O molecules stay intact (steam is still H₂O)." }
    ]
  };

  /* ===================== CHAPTER 6 – phanung ===================== */
  EN.lessons["phanung-1"] = {
    title: "The law of conservation of mass",
    lead: "“Nothing is lost, nothing is created, everything is transformed.” – Antoine Lavoisier, 1789",
    body: `
<h2>1. Statement</h2>
<div class="callout key"><b>Law of conservation of mass</b>In a chemical reaction, <b>the total mass of the products equals the total mass of the reactants</b>.</div>
<div class="eq">A + B → C + D &nbsp;⇒&nbsp; m<sub>A</sub> + m<sub>B</sub> = m<sub>C</sub> + m<sub>D</sub></div>
<h2>2. Explanation at the particle level</h2>
<p>In a reaction only <b>the bonds between atoms change</b>; the number of atoms of each element stays the same, and each atom's mass is unchanged ⇒ the total mass is unchanged.</p>
${w("mol3d", { ids: ["h2", "o2", "h2o"] }, "2H₂ + O₂ → 2H₂O: 4 H atoms and 2 O atoms before and after the reaction")}
<h2>3. Common “paradoxes”</h2>
<ul>
<li>A burning candle gets smaller – is mass “lost”? No: CO₂ and water vapour escape into the air. Burned in a sealed container, the total mass stays the same.</li>
<li>Heating copper in air makes it heavier – because copper combines with oxygen: 2Cu + O₂ → 2CuO.</li>
</ul>
<div class="ex"><b>Example:</b> Heating 10 g of limestone, CaCO₃, gives 5.6 g of quicklime, CaO, and CO₂ gas. Find the mass of CO₂.
<details><summary>Show solution</summary><div>CaCO₃ → CaO + CO₂. By conservation of mass: m(CO₂) = 10 − 5.6 = <b>4.4 g</b>.</div></details></div>`,
    key: ["Total mass of reactants = total mass of products.", "Reason: the number of atoms of each element is unchanged; only bonds change.", "Use: knowing the masses of n − 1 substances, you can find the last one."],
    quiz: [
      { q: "Burning 3.2 g of sulfur requires 3.2 g of oxygen. How many grams of SO₂ form?", e: "m(SO₂) = 3.2 + 3.2 = 6.4 g." },
      { q: "5.6 g of iron reacts exactly with 7.3 g of HCl to give 12.7 g of FeCl₂ and H₂ gas. The mass of H₂ is:", e: "m(H₂) = 5.6 + 7.3 − 12.7 = 0.2 g." },
      { q: "When a piece of copper is heated in air, the mass of the solid increases. This violates the law of conservation of mass.", e: "No violation: copper has combined with oxygen from the air to form CuO; mass of Cu + O₂ = mass of CuO." },
      { q: "The law of conservation of mass holds because in a chemical reaction:", o: ["The number of molecules is unchanged", "The number of atoms of each element is unchanged", "The volume is unchanged", "The number of moles is unchanged"], e: "The numbers of molecules and moles can change (2H₂ + O₂ → 2H₂O: 3 molecules → 2), but the number of atoms cannot." }
    ]
  };

  EN.lessons["phanung-2"] = {
    title: "Writing chemical equations",
    lead: "A chemical equation is a “sentence” in the language of chemistry: concise, precise – and it must balance.",
    body: `
<h2>1. Steps for writing an equation</h2>
<ol>
<li><b>Write the word/skeleton equation</b> using formulas: H₂ + O₂ ---› H₂O</li>
<li><b>Balance the atoms</b> of each element on both sides by placing <b>coefficients</b> in front of formulas: 2H₂ + O₂ ---› 2H₂O</li>
<li><b>Write the final equation</b>: 2H₂ + O₂ → 2H₂O</li>
</ol>
<div class="callout warn"><b>Never change subscripts!</b>Changing H₂O to H₂O₂ makes a different substance (hydrogen peroxide). Only <b>coefficients</b> may be changed.</div>
<h2>2. Balancing tips</h2>
<ul>
<li><b>Balance the elements that appear least often first</b>, leaving H and O until last.</li>
<li><b>Keep polyatomic groups together</b> (SO₄, NO₃, PO₄, OH) if they are unchanged on both sides – treat them as one “block”.</li>
<li><b>Odd–even</b>: if one side has an odd number of atoms and the other an even number, double the odd side: Al + O₂ → Al₂O₃ ⇒ 4Al + 3O₂ → 2Al₂O₃.</li>
<li>For combustion of an organic compound CₓHᵧ: balance C, then H, and O last.</li>
</ul>
<p>Try balancing on paper, then check with the tool below (it solves the atom-conservation equations – ionic equations too):</p>
${w("balancer", { eq: "Al + O2 -> Al2O3" })}
<h2>3. What an equation tells us</h2>
<p>An equation gives the <b>ratio of atoms and molecules</b> (and moles) between the substances:</p>
<div class="eq">2H₂ + O₂ → 2H₂O &nbsp;⇒&nbsp; 2 molecules H₂ : 1 molecule O₂ : 2 molecules H₂O</div>
<div class="ex"><b>Example:</b> Balance: Fe₂O₃ + CO → Fe + CO₂
<details><summary>Show solution</summary><div>Fe: put 2 in front of Fe. O: the left side has 3 (Fe₂O₃) + x (CO), the right side 2y (CO₂); C: x = y ⇒ 3 + x = 2x ⇒ x = 3. <b>Fe₂O₃ + 3CO → 2Fe + 3CO₂</b> (the reaction in a blast furnace).</div></details></div>`,
    key: ["3 steps: skeleton → balance coefficients → final equation.", "Change only coefficients, never subscripts.", "Tips: least frequent element first, keep polyatomic groups intact, odd–even trick.", "Coefficients give the ratio of molecules (moles)."],
    quiz: [
      { q: "The coefficient of O₂ in the balanced equation CH₄ + O₂ → CO₂ + H₂O is:", e: "CH₄ + 2O₂ → CO₂ + 2H₂O. O on the right: 2 + 2 = 4 ⇒ 2O₂." },
      { q: "Which equation is correctly balanced?", o: ["Na + Cl₂ → NaCl", "2Na + Cl₂ → 2NaCl", "Na + Cl → NaCl", "2Na + Cl₂ → NaCl₂"], e: "Cl₂ has 2 Cl atoms ⇒ 2NaCl ⇒ 2Na. NaCl₂ is a wrong formula." },
      { q: "The sum of the (lowest whole-number) coefficients in Al + HCl → AlCl₃ + H₂ is:", hint: "2Al + 6HCl → …", e: "2Al + 6HCl → 2AlCl₃ + 3H₂ ⇒ 2 + 6 + 2 + 3 = 13." },
      { q: "To balance an equation, we may change H₂O to H₂O₂.", e: "Subscripts must never be changed – H₂O₂ is a completely different substance." },
      { q: "The coefficient of CO₂ in the combustion C₃H₈ + O₂ → CO₂ + H₂O is:", e: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (balance C first: 3CO₂)." }
    ]
  };

  EN.lessons["phanung-3"] = {
    title: "Basic types of chemical reaction",
    lead: "There are millions of chemical reactions, but most of them follow a few basic “patterns”.",
    body: `
<h2>1. Combination (synthesis)</h2>
<p>Two or more substances form <b>one new substance</b>: A + B → AB</p>
<div class="eq">CaO + H₂O → Ca(OH)₂ &nbsp;&nbsp; 4P + 5O₂ → 2P₂O₅</div>
<h2>2. Decomposition</h2>
<p>One substance breaks down into <b>two or more substances</b>: AB → A + B (usually requiring heat, light or electricity)</p>
<div class="eq">CaCO₃ —t°→ CaO + CO₂ &nbsp;&nbsp; 2KMnO₄ —t°→ K₂MnO₄ + MnO₂ + O₂</div>
<h2>3. Single displacement</h2>
<p>Atoms of an <b>element</b> replace atoms of another element in a compound: A + BC → AC + B</p>
<div class="eq">Zn + 2HCl → ZnCl₂ + H₂↑ &nbsp;&nbsp; Fe + CuSO₄ → FeSO₄ + Cu↓</div>
<h2>4. Double displacement (exchange)</h2>
<p>Two compounds <b>swap partners</b>: AB + CD → AD + CB. It happens only if a product is a <b>precipitate, a gas or water</b>.</p>
<div class="eq">NaOH + HCl → NaCl + H₂O &nbsp;&nbsp; BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl</div>
<h2>5. Combustion</h2>
<p>A reaction of a substance with oxygen that releases a lot of heat and light:</p>
<div class="eq">C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O</div>
${w("balancer", { eq: "Fe + CuSO4 -> FeSO4 + Cu", examples: ["CaCO3 -> CaO + CO2", "P + O2 -> P2O5", "Zn + HCl -> ZnCl2 + H2", "BaCl2 + Na2SO4 -> BaSO4 + NaCl", "C2H6O + O2 -> CO2 + H2O", "KClO3 -> KCl + O2"] })}
<div class="callout tip"><b>Symbols</b>↑ – gas given off; ↓ – precipitate; t° – heating needed; cat. – catalyst needed. Later you will meet a more important classification: <b>redox</b> reactions (oxidation numbers change) and <b>non-redox</b> reactions.</div>`,
    key: ["Combination: several substances → 1. Decomposition: 1 substance → several.", "Single displacement: an element replaces another element in a compound.", "Double displacement: two compounds swap partners; needs ↓, ↑ or H₂O to form.", "Combustion: reaction with O₂, releasing heat and light."],
    quiz: [
      { q: "The reaction 2KClO₃ → 2KCl + 3O₂ is a:", o: ["Combination", "Decomposition", "Single displacement", "Double displacement"], e: "One substance (KClO₃) gives two ⇒ decomposition." },
      { q: "The reaction Mg + 2HCl → MgCl₂ + H₂ is a:", o: ["Combination", "Decomposition", "Single displacement", "Double displacement"], e: "The element Mg replaces H in HCl ⇒ single displacement." },
      { q: "The exchange reaction NaCl + KNO₃ → NaNO₃ + KCl takes place in solution.", e: "False. All the products are soluble – no precipitate, gas or water ⇒ no reaction." },
      { q: "An iron nail is left in CuSO₄ solution. What is observed?", o: ["Gas is given off", "A red layer coats the nail and the blue solution fades", "The solution turns red", "Nothing happens"], e: "Fe + CuSO₄ → FeSO₄ + Cu: red copper coats the nail and blue Cu²⁺ is gradually used up." }
    ]
  };

  /* ===================== CHAPTER 7 – mol ===================== */
  EN.lessons["mol-1"] = {
    title: "The mole and Avogadro's number",
    lead: "A teaspoon of water holds about 1,000,000,000,000,000,000,000,000 molecules. Counting them one by one is impossible – so chemists count in a gigantic “dozen”: the mole.",
    body: `
<h2>1. What is a mole?</h2>
<div class="callout key"><b>Definition</b>A <b>mole</b> is the amount of substance containing <b>N<sub>A</sub> = 6.022 × 10²³</b> particles (atoms, molecules, ions…) of that substance. N<sub>A</sub> is called the <b>Avogadro constant</b>.</div>
<p>Just as “1 dozen = 12 items”, “1 mole = 6.022 × 10²³ particles”. For example, 1 mol of Fe atoms contains 6.022 × 10²³ Fe atoms; 1 mol of H₂O molecules contains 6.022 × 10²³ H₂O molecules.</p>
<div class="eq">N = n × N<sub>A</sub> &nbsp;&nbsp;⇔&nbsp;&nbsp; n = N / N<sub>A</sub></div>
<p>(n: amount in moles; N: number of particles)</p>
<div class="callout fun"><b>How big is 6.022 × 10²³?</b>If you had 6.022 × 10²³ grains of rice and spread them evenly over all the land on Earth, the layer would be about 75 m deep! And 6.022 × 10²³ seconds is about 19 million billion years – over a million times the age of the universe.</div>
<h2>2. Be careful: “a mole of what?”</h2>
<p>1 mol of O₂ molecules contains 6.022 × 10²³ molecules but <b>2 × 6.022 × 10²³ O atoms</b>. 1 mol of H₂SO₄ contains 2 mol of H atoms, 1 mol of S and 4 mol of O.</p>
<div class="ex"><b>Example:</b> How many molecules are in 0.25 mol of CO₂? How many O atoms?
<details><summary>Show solution</summary><div>N(CO₂) = 0.25 × 6.022 × 10²³ = <b>1.5055 × 10²³ molecules</b>. Each molecule has 2 O ⇒ 3.011 × 10²³ O atoms.</div></details></div>`,
    key: ["1 mol = 6.022 × 10²³ particles (Avogadro constant).", "n = N / N_A.", "Always state whether you mean moles of atoms or moles of molecules."],
    quiz: [
      { q: "How many moles are 3.011 × 10²³ molecules of H₂O?", e: "n = 3.011 × 10²³ / 6.022 × 10²³ = 0.5 mol." },
      { q: "How many moles of N atoms are in 1 mol of N₂ molecules?", e: "Each N₂ molecule contains 2 N atoms." },
      { q: "1 mol of Fe atoms and 1 mol of Cu atoms contain the same number of atoms.", e: "True – a mole of anything contains N_A particles." },
      { q: "How many moles of O atoms are in 0.1 mol of H₂SO₄?", e: "Each H₂SO₄ molecule has 4 O ⇒ 0.1 × 4 = 0.4 mol." }
    ]
  };

  EN.lessons["mol-2"] = {
    title: "Molar mass & relative gas density",
    lead: "Molar mass is the “weight” of one mole – the magic number that lets us count particles with a balance.",
    body: `
<h2>1. Molar mass (M)</h2>
<p>The <b>molar mass</b> of a substance is the mass of N<sub>A</sub> of its particles, in <b>grams per mole</b>. Numerically, M equals the relative atomic or molecular mass (amu).</p>
<div class="eq">M(H₂O) = 2 × 1 + 16 = 18 g/mol &nbsp;&nbsp; M(H₂SO₄) = 2 + 32 + 4 × 16 = 98 g/mol</div>
<div class="eq">n = m / M &nbsp;&nbsp;⇔&nbsp;&nbsp; m = n × M</div>
<p>Try calculating the molar mass and the mass percentage of each element for any substance:</p>
${w("molar", { f: "H2SO4" })}
<div class="callout tip"><b>Common atomic masses (rounded)</b>H 1 · C 12 · N 14 · O 16 · Na 23 · Mg 24 · Al 27 · S 32 · Cl 35.5 · K 39 · Ca 40 · Fe 56 · Cu 64 · Zn 65 · Ag 108 · Ba 137.</div>
<h2>2. Relative density of gases</h2>
<p>The relative density tells how many times heavier or lighter gas A is than gas B:</p>
<div class="eq">d<sub>A/B</sub> = M<sub>A</sub> / M<sub>B</sub> &nbsp;&nbsp;&nbsp; d<sub>A/air</sub> = M<sub>A</sub> / 29</div>
<p>(Air has an average molar mass of ≈ 29 g/mol.) For example, CO₂ (44) is 44/29 ≈ 1.52 times heavier than air, so CO₂ collects at the bottom of deep wells and caves – very dangerous. H₂ (2) and He (4) are much lighter than air, so balloons filled with them float.</p>
<div class="ex"><b>Example:</b> How many moles are in 11.2 g of iron?
<details><summary>Show solution</summary><div>n(Fe) = 11.2 / 56 = <b>0.2 mol</b>.</div></details></div>`,
    key: ["M (g/mol) is numerically equal to the relative atomic/molecular mass.", "n = m / M.", "d_A/B = M_A / M_B; for air M ≈ 29."],
    quiz: [
      { q: "The molar mass of CaCO₃ (Ca = 40, C = 12, O = 16) is:", e: "40 + 12 + 3 × 16 = 100 g/mol." },
      { q: "The amount of substance in 4.9 g of H₂SO₄ is:", e: "n = 4.9 / 98 = 0.05 mol." },
      { q: "The mass of 0.3 mol of NaOH (Na = 23) is:", e: "M(NaOH) = 40 g/mol ⇒ m = 0.3 × 40 = 12 g." },
      { q: "Which gas is <b>heavier</b> than air?", o: ["H₂", "NH₃", "CH₄", "SO₂"], e: "M(SO₂) = 64 > 29. H₂ (2), NH₃ (17) and CH₄ (16) are all lighter than air." },
      { q: "Gas X has a density relative to H₂ of 22. The molar mass of X is:", e: "M_X = 22 × 2 = 44 g/mol (it could be CO₂, N₂O or C₃H₈)." }
    ]
  };

  EN.lessons["mol-3"] = {
    title: "Molar volume of gases",
    lead: "1 mol of H₂ weighs next to nothing and 1 mol of CO₂ is 22 times heavier – yet they take up the same volume!",
    body: `
<h2>1. Avogadro's law</h2>
<p>At the same temperature and pressure, <b>equal</b> volumes of all gases contain <b>the same number of molecules</b>. Reason: in a gas the distances between molecules are huge compared with the molecules themselves, so the volume does not depend on the kind of molecule.</p>
<h2>2. Molar volume at standard conditions</h2>
<div class="callout key"><b>Standard ambient conditions: 25 °C and 1 bar</b>IUPAC calls this <b>SATP</b> (standard ambient temperature and pressure). 1 mol of any gas occupies <b>24.79 L</b>.</div>
<div class="eq">V = n × 24.79 (L) &nbsp;&nbsp;⇔&nbsp;&nbsp; n = V / 24.79</div>
<div class="callout warn"><b>SATP, STP and the number 22.4 L</b>According to IUPAC: <b>SATP</b> (25 °C, 1 bar) – 24.79 L/mol; <b>STP</b> (0 °C, 1 bar) – 22.71 L/mol. The familiar <b>22.4 L</b> corresponds to 0 °C and 1 atm – the old STP definition, still found in many American textbooks. Always check which conditions a problem uses!</div>
<p>Molar volume depends on temperature and pressure through the ideal gas equation PV = nRT. The simulation below starts at n = 1 mol, V = 24.79 L, T = 300 K (close to 25 °C) – pressure ≈ 100 kPa ≈ 1 bar. Try raising the temperature or compressing the gas:</p>
${w("gas", {})}
<div class="ex"><b>Example:</b> Find the volume at SATP of 8.8 g of CO₂.
<details><summary>Show solution</summary><div>n = 8.8 / 44 = 0.2 mol ⇒ V = 0.2 × 24.79 = <b>4.958 L</b>.</div></details></div>`,
    key: ["Same T and P: equal volumes ↔ equal numbers of molecules (Avogadro).", "At SATP (25 °C, 1 bar): 1 mol of gas = 24.79 L.", "V = n × 24.79 (SATP); IUPAC STP (0 °C, 1 bar): 22.71 L; the value 22.4 L corresponds to 0 °C, 1 atm."],
    quiz: [
      { q: "The volume of 0.5 mol of O₂ at SATP is:", e: "V = 0.5 × 24.79 = 12.395 L." },
      { q: "How many moles is 4.958 L of N₂ at SATP?", e: "n = 4.958 / 24.79 = 0.2 mol." },
      { q: "Under the same conditions, 1 mol of H₂ and 1 mol of CO₂ occupy the same volume.", e: "True – by Avogadro's law, a gas's volume depends only on the amount in moles (at the same T and P)." },
      { q: "The volume at SATP of 3.2 g of SO₂ (S = 32, O = 16) is:", e: "n = 3.2/64 = 0.05 mol ⇒ V = 0.05 × 24.79 = 1.2395 L." }
    ]
  };

  EN.lessons["mol-4"] = {
    title: "Reacting quantities, limiting reagents & yield",
    lead: "This is the single most important calculation skill in school chemistry: from the amount of one substance, work out the amount of another.",
    body: `
<h2>1. Four steps for equation-based calculations</h2>
<ol>
<li>Write and <b>balance</b> the equation.</li>
<li>Convert the given data to <b>moles</b>.</li>
<li>Use the <b>ratio of coefficients</b> to find the moles of the substance you need.</li>
<li>Convert moles to the quantity asked for (m, V, N…).</li>
</ol>
<div class="ex"><b>Example 1:</b> 6.5 g of zinc reacts completely with HCl. Find the volume of H₂ (SATP).
<details><summary>Show solution</summary><div>Zn + 2HCl → ZnCl₂ + H₂. n(Zn) = 6.5 / 65 = 0.1 mol. From the equation n(H₂) = n(Zn) = 0.1 mol ⇒ V = 0.1 × 24.79 = <b>2.479 L</b>.</div></details></div>
<h2>2. Excess and limiting reagents</h2>
<p>When the amounts of <b>both</b> reactants are given, you must decide which one runs out. Work out <b>n / coefficient</b> for each: the one with the <b>smaller</b> value is used up (the limiting reagent), and the products are calculated from it.</p>
<div class="ex"><b>Example 2:</b> 0.4 mol of H₂ is burned in 0.1 mol of O₂. Find the mass of water.
<details><summary>Show solution</summary><div>2H₂ + O₂ → 2H₂O. Ratios: H₂: 0.4/2 = 0.2; O₂: 0.1/1 = 0.1 ⇒ O₂ is limiting, H₂ is in excess. n(H₂O) = 2 × 0.1 = 0.2 mol ⇒ m = 0.2 × 18 = <b>3.6 g</b>. Excess H₂: 0.4 − 0.2 = 0.2 mol.</div></details></div>
<h2>3. Percentage yield</h2>
<p>In practice, reactions rarely reach 100% because of reversible reactions, side reactions, losses…</p>
<div class="eq">Yield = (actual amount obtained / theoretical amount) × 100%</div>
<div class="ex"><b>Example 3:</b> Heating 10 tonnes of limestone (pure CaCO₃) gives 4.48 tonnes of quicklime. Find the yield.
<details><summary>Show solution</summary><div>CaCO₃ → CaO + CO₂. Theory: 100 t CaCO₃ → 56 t CaO ⇒ 10 t → 5.6 t. Yield = 4.48 / 5.6 × 100% = <b>80%</b>. (With mass ratios you can work in tonnes directly instead of moles.)</div></details></div>
<p>Check equations and molar masses with the tools:</p>
${w("balancer", { eq: "Zn + HCl -> ZnCl2 + H2" })}`,
    key: ["Balance → convert to moles → coefficient ratio → convert to the required quantity.", "The limiting reagent has the smaller n/coefficient; calculate products from it.", "Yield = actual / theoretical × 100%."],
    quiz: [
      { q: "2.4 g of magnesium (Mg = 24) burns completely in oxygen. The mass of MgO formed is:", hint: "2Mg + O₂ → 2MgO", e: "n(Mg) = 0.1 mol ⇒ n(MgO) = 0.1 mol ⇒ m = 0.1 × 40 = 4 g." },
      { q: "0.2 mol of Fe reacts with 0.3 mol of HCl (Fe + 2HCl → FeCl₂ + H₂). Which is in excess?", o: ["Fe", "HCl", "Neither", "Both"], e: "Ratios: Fe 0.2/1 = 0.2; HCl 0.3/2 = 0.15 ⇒ HCl is used up and Fe is in excess (by 0.2 − 0.15 = 0.05 mol)." },
      { q: "In the previous question, how many moles of H₂ are produced?", e: "Calculate from HCl (the limiting reagent): n(H₂) = 0.3 / 2 = 0.15 mol." },
      { q: "The theoretical yield is 20 g of product, but 15 g is actually obtained. The percentage yield is:", e: "Yield = 15/20 × 100% = 75%." },
      { q: "When calculating the amount of product, we always use the reactant with the larger number of moles.", e: "False. You must use the limiting reagent (smaller n/coefficient), not simply the larger or smaller number of moles." }
    ]
  };

  EN.lessons["mol-5"] = {
    title: "Solutions: solubility & concentration",
    lead: "0.9% saline and 1 M NaOH solution – two ways of saying “how concentrated”.",
    body: `
<h2>1. Solutions, solutes, solvents</h2>
<p>A <b>solution</b> is a homogeneous mixture of a solvent and a solute. An <b>unsaturated</b> solution can dissolve more solute; a <b>saturated</b> solution cannot dissolve any more (at that temperature).</p>
<h2>2. Solubility (S)</h2>
<p>The <b>solubility</b> of a substance in water is the maximum mass in grams that dissolves in <b>100 g of water</b> to form a saturated solution at a given temperature. For example NaCl: S ≈ 36 g at 20 °C. The solubility of solids usually increases with temperature; the solubility of gases <b>decreases</b> as temperature rises (a warm fizzy drink goes flat quickly).</p>
<h2>3. Percentage concentration by mass (w%)</h2>
<div class="eq">w% = m<sub>solute</sub> / m<sub>solution</sub> × 100% &nbsp;&nbsp; where m<sub>solution</sub> = m<sub>solute</sub> + m<sub>solvent</sub></div>
<h2>4. Molar concentration (c)</h2>
<div class="eq">c = n / V &nbsp;(mol/L, symbol M) &nbsp;&nbsp; V in litres</div>
<div class="callout tip"><b>Converting w% ↔ c</b>c = (10 × ρ × w%) / M, where ρ is the density of the solution (g/mL).</div>
<h2>5. Diluting solutions</h2>
<p>When water is added, the amount of solute stays the same:</p>
<div class="eq">c₁V₁ = c₂V₂</div>
<div class="ex"><b>Example:</b> 8 g of NaOH is dissolved in water to make 500 mL of solution. Find c. What volume of this solution is needed to make 200 mL of 0.1 M solution?
<details><summary>Show solution</summary><div>n = 8 / 40 = 0.2 mol; c = 0.2 / 0.5 = <b>0.4 M</b>.<br>c₁V₁ = c₂V₂ ⇒ 0.4 × V₁ = 0.1 × 200 ⇒ V₁ = <b>50 mL</b> (then add water up to 200 mL).</div></details></div>
${w("molar", { f: "NaOH" })}`,
    key: ["Solubility S: maximum grams of solute in 100 g of water (at a given T).", "w% = m_solute / m_solution × 100%; m_solution = m_solute + m_solvent.", "c = n / V(L).", "Dilution: c₁V₁ = c₂V₂."],
    quiz: [
      { q: "20 g of NaCl is dissolved in 80 g of water. The percentage concentration of the solution is:", e: "m_solution = 20 + 80 = 100 g ⇒ w% = 20/100 × 100% = 20%. (Common mistake: dividing by 80!)" },
      { q: "The molar concentration of a solution containing 0.1 mol of HCl in 200 mL is:", e: "c = 0.1 / 0.2 = 0.5 M." },
      { q: "The mass of NaCl needed to make 500 g of 0.9% saline is:", e: "m = 500 × 0.9% = 4.5 g." },
      { q: "100 mL of 2 M H₂SO₄ is diluted to 500 mL. The new concentration is:", e: "c₂ = c₁V₁/V₂ = 2 × 100 / 500 = 0.4 M." },
      { q: "The solubility of gases in water increases as temperature rises.", e: "False – the solubility of gases decreases as temperature rises (and increases with pressure)." }
    ]
  };

  /* ===================== CHAPTER 8 – acidbase ===================== */
  EN.lessons["acidbase-1"] = {
    title: "Oxides",
    lead: "Rust, sand, quicklime, carbon dioxide – they are all oxides.",
    body: `
<h2>1. Definition</h2>
<p>An <b>oxide</b> is a compound of <b>two elements</b>, one of which is <b>oxygen</b>. General formula MₓOᵧ.</p>
<p>Naming: <i>name of the element (with its oxidation state if it has several) + oxide</i>: Na₂O sodium oxide; FeO iron(II) oxide; Fe₂O₃ iron(III) oxide. For non-metals, use number prefixes: CO carbon monoxide, CO₂ carbon dioxide, SO₃ sulfur trioxide, P₂O₅ diphosphorus pentoxide.</p>
<h2>2. Classification by behaviour</h2>
<table><tr><th>Type</th><th>Behaviour</th><th>Examples</th></tr>
<tr><td><b>Basic oxides</b> (usually metal oxides)</td><td>React with acids → salt + water</td><td>Na₂O, CaO, CuO, Fe₂O₃</td></tr>
<tr><td><b>Acidic oxides</b> (usually non-metal oxides)</td><td>React with bases → salt + water</td><td>CO₂, SO₂, SO₃, P₂O₅</td></tr>
<tr><td><b>Amphoteric oxides</b></td><td>React with both acids and bases</td><td>Al₂O₃, ZnO</td></tr>
<tr><td><b>Neutral oxides</b></td><td>React with neither acids nor bases</td><td>CO, NO, N₂O</td></tr></table>
<div class="eq left">CuO + 2HCl → CuCl₂ + H₂O<br>CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O<br>CaO + H₂O → Ca(OH)₂ &nbsp;(a soluble basic oxide gives a base)<br>SO₃ + H₂O → H₂SO₄ &nbsp;(an acidic oxide gives an acid)</div>
<div class="callout fun"><b>Acid rain</b>SO₂ and NO₂ from factory and vehicle exhaust react with water vapour and oxygen in the air to form H₂SO₄ and HNO₃ – making rain with pH &lt; 5.6 that corrodes limestone buildings and damages crops.</div>`,
    key: ["Oxide: 2 elements, one of them O.", "Basic oxide + acid → salt + water; acidic oxide + base → salt + water.", "Al₂O₃ and ZnO are amphoteric; CO and NO are neutral."],
    quiz: [
      { q: "Which is an acidic oxide?", o: ["CaO", "Fe₂O₃", "P₂O₅", "Na₂O"], e: "P₂O₅ is a non-metal oxide; it reacts with bases, and with water to give H₃PO₄." },
      { q: "Which oxide reacts with both HCl solution and NaOH solution?", o: ["CuO", "Al₂O₃", "CO", "SO₂"], e: "Al₂O₃ is an amphoteric oxide." },
      { q: "The correct name of Fe₂O₃ is:", o: ["Iron oxide", "Iron(II) oxide", "Iron(III) oxide", "Diiron trioxide(II)"], e: "Fe in Fe₂O₃ has oxidation state +3 ⇒ iron(III) oxide." },
      { q: "CO is an acidic oxide because it is a non-metal oxide.", e: "CO is a neutral oxide – it reacts with neither acids nor bases under ordinary conditions." }
    ]
  };

  EN.lessons["acidbase-2"] = {
    title: "Acids",
    lead: "The sour taste of lemons, vinegar and yoghurt – all down to acids.",
    body: `
<h2>1. Definition</h2>
<p>An <b>acid</b> is a compound whose molecules contain hydrogen bonded to an acid radical; in water it <b>produces H⁺ ions</b>.</p>
<div class="eq">HCl → H⁺ + Cl⁻ &nbsp;&nbsp; H₂SO₄ → 2H⁺ + SO₄²⁻</div>
<table><tr><th>Acid</th><th>Name</th><th>Anion</th><th>Anion name</th></tr>
<tr><td>HCl</td><td>hydrochloric acid</td><td>Cl⁻</td><td>chloride</td></tr>
<tr><td>H₂SO₄</td><td>sulfuric acid</td><td>SO₄²⁻</td><td>sulfate</td></tr>
<tr><td>HNO₃</td><td>nitric acid</td><td>NO₃⁻</td><td>nitrate</td></tr>
<tr><td>H₃PO₄</td><td>phosphoric acid</td><td>PO₄³⁻</td><td>phosphate</td></tr>
<tr><td>H₂CO₃</td><td>carbonic acid</td><td>CO₃²⁻</td><td>carbonate</td></tr>
<tr><td>CH₃COOH</td><td>acetic acid</td><td>CH₃COO⁻</td><td>acetate</td></tr></table>
<h2>2. Chemical properties</h2>
<ol>
<li>Turn <b>blue litmus red</b>.</li>
<li>React with <b>metals</b> (those above H in the reactivity series) → salt + H₂↑: Fe + 2HCl → FeCl₂ + H₂</li>
<li>React with <b>bases</b> → salt + water (neutralisation): NaOH + HCl → NaCl + H₂O</li>
<li>React with <b>basic oxides</b> → salt + water: CuO + H₂SO₄ → CuSO₄ + H₂O</li>
<li>React with <b>salts</b> → new salt + new acid: CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O</li>
</ol>
<h2>3. Strong and weak acids</h2>
<p><b>Strong acids</b> ionise completely in water (HCl, HNO₃, H₂SO₄); <b>weak acids</b> ionise only partly (CH₃COOH, H₂CO₃, H₂S). At the same concentration, a strong acid has a lower pH – compare them:</p>
${w("ph", { mode: "calc" })}
<div class="callout warn"><b>Safety</b>Concentrated H₂SO₄ is a powerful dehydrating agent (it chars sugar and paper) and causes severe burns. Always add acid to water, never the reverse.</div>`,
    key: ["Acids produce H⁺ in water.", "Properties: litmus → red; + metal → salt + H₂; + base; + basic oxide; + salt.", "Strong acids ionise completely, weak acids only partly."],
    quiz: [
      { q: "Which metal does <b>not</b> react with HCl solution?", o: ["Zn", "Fe", "Mg", "Cu"], e: "Cu is below H in the reactivity series, so it cannot displace H from HCl." },
      { q: "The anion of H₂SO₄ is called:", o: ["Sulfide", "Sulfite", "Sulfate", "Sulfur"], e: "SO₄²⁻: sulfate. (SO₃²⁻ is sulfite, S²⁻ is sulfide.)" },
      { q: "HCl solution dripped onto limestone fizzes. The gas is:", o: ["H₂", "O₂", "CO₂", "Cl₂"], e: "CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O." },
      { q: "Acetic acid (in vinegar) is a strong acid.", e: "Acetic acid is a weak acid, only partly ionised (~1% at 0.1 M)." },
      { q: "2.8 g of Fe reacts completely with excess HCl. The volume of H₂ (SATP) is:", e: "n(Fe) = 2.8/56 = 0.05 mol = n(H₂) ⇒ V = 0.05 × 24.79 = 1.2395 L." }
    ]
  };

  EN.lessons["acidbase-3"] = {
    title: "Bases",
    lead: "Soap feels slippery and limewater burns skin – typical features of bases.",
    body: `
<h2>1. Definition</h2>
<p>A <b>base</b> is a compound in which a metal is bonded to hydroxide groups (–OH); in water it <b>produces OH⁻ ions</b>.</p>
<div class="eq">NaOH → Na⁺ + OH⁻ &nbsp;&nbsp; Ba(OH)₂ → Ba²⁺ + 2OH⁻</div>
<ul>
<li><b>Soluble bases (alkalis)</b>: NaOH, KOH, Ca(OH)₂ (slightly soluble), Ba(OH)₂.</li>
<li><b>Insoluble bases</b>: Cu(OH)₂ (blue), Fe(OH)₃ (red-brown), Mg(OH)₂ (white)…</li>
</ul>
<h2>2. Chemical properties</h2>
<ol>
<li>Alkali solutions turn <b>red litmus blue</b> and <b>phenolphthalein pink</b>.</li>
<li>React with <b>acids</b> → salt + water (neutralisation): Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O</li>
<li>Alkali solutions react with <b>acidic oxides</b>: 2NaOH + CO₂ → Na₂CO₃ + H₂O</li>
<li>Alkali solutions react with <b>salt solutions</b> to form precipitates: 2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄</li>
<li>Insoluble bases <b>decompose on heating</b>: Cu(OH)₂ —t°→ CuO + H₂O</li>
</ol>
<h2>3. Neutralisation – watch it live</h2>
<p>Add NaOH gradually to HCl: the pH rises slowly, then “jumps” around the equivalence point; phenolphthalein turns pink when pH &gt; 8.2.</p>
${w("titration", { acid: "strong" })}`,
    key: ["Bases contain OH groups; alkalis dissolve in water to give OH⁻.", "Alkalis: litmus → blue, phenolphthalein → pink.", "Base + acid → salt + water; alkali + acidic oxide; alkali + salt → precipitate; insoluble bases decompose on heating."],
    quiz: [
      { q: "Phenolphthalein added to NaOH solution turns:", o: ["Colourless", "Pink", "Blue", "Red"], e: "Phenolphthalein turns pink in basic solution (pH > 8.2)." },
      { q: "Which base is <b>insoluble</b> in water?", o: ["KOH", "NaOH", "Ba(OH)₂", "Fe(OH)₃"], e: "Fe(OH)₃ is a red-brown precipitate." },
      { q: "How many moles of NaOH are needed to exactly neutralise 0.1 mol of H₂SO₄?", hint: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O", e: "From the 2 : 1 ratio ⇒ n(NaOH) = 0.2 mol." },
      { q: "Heating Cu(OH)₂ gives CuO and water.", e: "True: Cu(OH)₂ (blue) → CuO (black) + H₂O." }
    ]
  };

  EN.lessons["acidbase-4"] = {
    title: "The pH scale & indicators",
    lead: "Your stomach has a pH ≈ 1.5 – acidic enough to dissolve a nail. Your blood, meanwhile, always stays at pH 7.35–7.45.",
    body: `
<h2>1. The pH scale</h2>
<p><b>pH</b> measures how acidic or basic a solution is, usually on a scale from 0 to 14 (at 25 °C):</p>
<ul><li>pH &lt; 7: <b>acidic</b> (the lower the pH, the more acidic).</li>
<li>pH = 7: <b>neutral</b> (pure water).</li>
<li>pH &gt; 7: <b>basic (alkaline)</b> (the higher the pH, the more basic).</li></ul>
<div class="eq">pH = −log[H⁺] &nbsp;&nbsp;⇔&nbsp;&nbsp; [H⁺] = 10<sup>−pH</sup></div>
<p>Drag the slider or tap a familiar substance to see its pH, ion concentrations and indicator colours:</p>
${w("ph", { pH: 2.9 })}
<h2>2. Indicators</h2>
<table><tr><th>Indicator</th><th>Acid</th><th>Neutral</th><th>Base</th></tr>
<tr><td>Litmus</td><td>Red</td><td>Purple</td><td>Blue</td></tr>
<tr><td>Phenolphthalein</td><td>Colourless</td><td>Colourless</td><td>Pink (pH &gt; 8.2)</td></tr>
<tr><td>Methyl orange</td><td>Red (pH &lt; 3.1)</td><td colspan="2">Yellow (pH &gt; 4.4)</td></tr></table>
<div class="callout fun"><b>Natural indicators</b>Red-cabbage juice turns red in acid and green–yellow in strong base thanks to anthocyanin pigments. You can make your own pH indicator kit at home!</div>
<h2>3. pH in everyday life</h2>
<ul><li>Acidic soils (low pH) are treated with lime.</li><li>Normal rain has pH ≈ 5.6 (from dissolved CO₂); acid rain has pH &lt; 5.6.</li><li>Shampoos and cosmetics are adjusted to a skin-friendly pH (≈ 5.5).</li></ul>`,
    key: ["pH < 7 acidic; = 7 neutral; > 7 basic.", "pH = −log[H⁺]; a drop of 1 pH unit ⇔ [H⁺] increases 10 times.", "Litmus: red (acid) – purple – blue (base); phenolphthalein pink when pH > 8.2."],
    quiz: [
      { q: "A solution with [H⁺] = 10⁻³ M has a pH of:", e: "pH = −log(10⁻³) = 3 ⇒ acidic." },
      { q: "Which solution has the highest pH?", o: ["Lemon juice", "Pure water", "Vinegar", "Soapy water"], e: "Soapy water is basic (pH ≈ 9–10)." },
      { q: "How many times greater is [H⁺] in a pH 2 solution than in a pH 4 solution?", unit: "times", e: "10⁻² / 10⁻⁴ = 100 times." },
      { q: "Litmus placed in pure water turns blue.", e: "Pure water is neutral (pH = 7); litmus stays purple." }
    ]
  };

  EN.lessons["acidbase-5"] = {
    title: "Salts & reactions in solution",
    lead: "Salt isn't just NaCl: chalk, gypsum, alum and baking soda are all salts.",
    body: `
<h2>1. Definition and naming</h2>
<p>A <b>salt</b> is the compound formed when the H⁺ ions of an acid are replaced by metal ions (or ammonium ions, NH₄⁺). Salt name = <i>name of the metal (with its oxidation state if it has several) + name of the anion</i>:</p>
<p>NaCl sodium chloride · CaCO₃ calcium carbonate · CuSO₄ copper(II) sulfate · FeCl₃ iron(III) chloride · NH₄NO₃ ammonium nitrate · NaHCO₃ sodium hydrogencarbonate (baking soda).</p>
<h2>2. Solubility rules (worth memorising)</h2>
<ul>
<li>All salts of Na⁺, K⁺ and NH₄⁺, and all nitrates (NO₃⁻), are <b>soluble</b>.</li>
<li>Chlorides are soluble, except <b>AgCl↓</b> (white) and PbCl₂ (slightly soluble).</li>
<li>Sulfates are soluble, except <b>BaSO₄↓</b> (white) and PbSO₄↓; CaSO₄ is slightly soluble.</li>
<li>Carbonates and phosphates are mostly <b>insoluble</b> (except those of Na⁺, K⁺, NH₄⁺).</li>
</ul>
<h2>3. Chemical properties</h2>
<ol>
<li><b>Salt + metal</b> → new salt + new metal (a more reactive metal displaces a less reactive one): Fe + CuSO₄ → FeSO₄ + Cu</li>
<li><b>Salt + acid</b> → new salt + new acid: Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O</li>
<li><b>Salt + base</b> (solution) → new salt + new base: FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl</li>
<li><b>Salt + salt</b> (solutions) → two new salts: AgNO₃ + NaCl → AgCl↓ + NaNO₃</li>
<li>Some salts <b>decompose on heating</b>: CaCO₃ → CaO + CO₂; 2KNO₃ → 2KNO₂ + O₂</li>
</ol>
<div class="callout key"><b>Condition for exchange reactions in solution</b>At least one product must be a <b>precipitate</b>, a <b>gas</b> or <b>water</b> (a weak electrolyte).</div>
${w("balancer", { eq: "FeCl3 + NaOH -> Fe(OH)3 + NaCl", examples: ["AgNO3 + NaCl -> AgCl + NaNO3", "BaCl2 + H2SO4 -> BaSO4 + HCl", "Na2CO3 + HCl -> NaCl + CO2 + H2O", "CuSO4 + NaOH -> Cu(OH)2 + Na2SO4", "Ag^+ + Cl^- -> AgCl"] })}
<div class="ex"><b>Example:</b> How can you tell apart two colourless solutions, NaCl and Na₂SO₄?
<details><summary>Show solution</summary><div>Add BaCl₂ solution: the tube that forms a white precipitate contains Na₂SO₄ (BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl); the tube with no change contains NaCl.</div></details></div>`,
    key: ["Salt = metal ion (or NH₄⁺) + acid anion.", "Salts of Na⁺, K⁺, NH₄⁺ and NO₃⁻ are all soluble; AgCl, BaSO₄ and CaCO₃ are insoluble.", "Salt + metal / acid / base / salt; exchange reactions need ↓, ↑ or H₂O."],
    quiz: [
      { q: "Which salt is <b>insoluble</b> in water?", o: ["KNO₃", "NaCl", "BaSO₄", "(NH₄)₂SO₄"], e: "BaSO₄ is a white precipitate, insoluble even in acid – used to test for sulfate ions." },
      { q: "Which pair reacts in solution?", o: ["NaCl + KNO₃", "AgNO₃ + HCl", "Na₂SO₄ + KCl", "CuSO₄ + NaNO₃"], e: "AgNO₃ + HCl → AgCl↓ + HNO₃ (a precipitate forms)." },
      { q: "The name of NaHCO₃ is:", o: ["Sodium carbonate", "Sodium hydrogencarbonate", "Sodium hydroxide", "Sodium carbide"], e: "NaHCO₃ – sodium hydrogencarbonate (baking soda, bicarbonate of soda)." },
      { q: "Copper can displace iron from FeSO₄ solution.", e: "False. Cu is less reactive than Fe, so it cannot displace Fe. Conversely, Fe does displace Cu from CuSO₄." },
      { q: "A solution containing 0.1 mol of AgNO₃ reacts with excess NaCl. The mass of AgCl precipitate (Ag = 108, Cl = 35.5) is:", e: "n(AgCl) = n(AgNO₃) = 0.1 mol; M(AgCl) = 143.5 ⇒ m = 14.35 g." }
    ]
  };

  EN.lessons["acidbase-6"] = {
    title: "Chemical fertilisers",
    lead: "Half of the world's population is fed thanks to chemical fertilisers.",
    body: `
<h2>1. What do plants need?</h2>
<p>Besides C, H and O (from air and water), plants need the <b>macronutrients</b> N, P and K; the secondary nutrients Ca, Mg and S; and micronutrients (Fe, Mn, Zn, Cu, B, Mo…).</p>
<h2>2. Types of fertiliser</h2>
<table><tr><th>Type</th><th>Role</th><th>Examples</th><th>Graded by</th></tr>
<tr><td><b>Nitrogen fertilisers</b> (N)</td><td>Promote stem and leaf growth, green leaves</td><td>Urea (NH₂)₂CO (~46% N), NH₄NO₃, (NH₄)₂SO₄</td><td>% N</td></tr>
<tr><td><b>Phosphate fertilisers</b> (P)</td><td>Root growth, flowering, fruiting</td><td>Superphosphate Ca(H₂PO₄)₂, fused calcium magnesium phosphate</td><td>% P₂O₅</td></tr>
<tr><td><b>Potash fertilisers</b> (K)</td><td>Better grain and fruit quality; resistance to pests, disease and cold</td><td>KCl, K₂SO₄</td><td>% K₂O</td></tr>
<tr><td><b>Compound NPK fertilisers</b></td><td>Supply N, P and K together</td><td>NPK 16-16-8</td><td>%N - %P₂O₅ - %K₂O</td></tr></table>
${w("molar", { f: "(NH2)2CO" })}
<div class="ex"><b>Example:</b> Calculate the mass percentage of N in urea, (NH₂)₂CO.
<details><summary>Show solution</summary><div>M = 2 × (14 + 2) + 12 + 16 = 60 g/mol; %N = 28/60 × 100% ≈ <b>46.7%</b> – the highest nitrogen content of the common nitrogen fertilisers.</div></details></div>
<div class="callout warn"><b>Use fertilisers responsibly</b>Over-applying nitrogen fertiliser makes nitrate build up in vegetables and pollutes water (eutrophication – algal blooms that kill fish). Do not apply urea together with lime (nitrogen is lost as NH₃).</div>`,
    key: ["The three macronutrients: N (nitrogen), P (phosphorus), K (potassium).", "Nitrogen fertilisers are graded by %N, phosphates by %P₂O₅, potash by %K₂O.", "Urea (NH₂)₂CO contains ~46% N.", "Apply the right type, dose and timing to avoid pollution."],
    quiz: [
      { q: "Which is a nitrogen fertiliser?", o: ["KCl", "Ca(H₂PO₄)₂", "(NH₂)₂CO", "K₂SO₄"], e: "Urea, (NH₂)₂CO, supplies nitrogen." },
      { q: "The mass percentage of N in NH₄NO₃ (N = 14, H = 1, O = 16) is:", e: "M = 80 g/mol; it contains 2 N ⇒ 28/80 × 100% = 35%." },
      { q: "The nutrient value of a phosphate fertiliser is expressed as:", o: ["% P", "% P₂O₅", "% H₃PO₄", "% Ca"], e: "By convention, phosphate fertilisers are graded by their equivalent P₂O₅ content." },
      { q: "The more nitrogen fertiliser you apply, the better the plants grow, with no effect on the environment.", e: "Excess nitrogen leads to nitrate build-up in produce and pollutes water." }
    ]
  };
})();
