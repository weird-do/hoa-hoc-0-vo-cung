/* English translation – Part III: Organic chemistry */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== CHAPTER 17 – daicuonghc ===================== */
  EN.lessons["daicuonghc-1"] = {
    title: "Organic compounds, functional groups & separation",
    lead: "More than 99% of the hundreds of millions of known compounds contain carbon. Why is one element so “favoured”?",
    body: `
<h2>1. Organic compounds</h2>
<p><b>Organic compounds</b> are compounds of carbon (except CO, CO₂, carbonates, cyanides, carbides…). Carbon has 4 valence electrons, forms 4 strong covalent bonds, and bonds to itself in <b>long chains, branched chains and rings</b> – so the number of possible compounds is endless.</p>
<ul>
<li>They always contain C, usually H, and often O, N, halogens, S or P.</li>
<li>Bonding is mainly <b>covalent</b> ⇒ melting and boiling points are usually low; they are poorly soluble in water but soluble in organic solvents; they burn easily.</li>
<li>Reactions are usually <b>slow</b>, incomplete and go several ways ⇒ mixtures of products.</li>
</ul>
<h2>2. Functional groups</h2>
<p>A <b>functional group</b> is the group of atoms responsible for a molecule's characteristic reactions.</p>
<table><tr><th>Class of compound</th><th>Functional group</th><th>Example</th></tr>
<tr><td>Alcohol</td><td>–OH (on a saturated C)</td><td>C₂H₅OH ethanol</td></tr>
<tr><td>Phenol</td><td>–OH on a benzene ring</td><td>C₆H₅OH</td></tr>
<tr><td>Aldehyde</td><td>–CHO</td><td>CH₃CHO acetaldehyde</td></tr>
<tr><td>Ketone</td><td>&gt;C=O</td><td>CH₃COCH₃ acetone</td></tr>
<tr><td>Carboxylic acid</td><td>–COOH</td><td>CH₃COOH</td></tr>
<tr><td>Ester</td><td>–COO–</td><td>CH₃COOC₂H₅</td></tr>
<tr><td>Amine</td><td>–NH₂, –NH–, &gt;N–</td><td>CH₃NH₂</td></tr></table>
${w("mol3d", { ids: ["ethanol", "phenol", "ch3cho", "acetone", "ch3cooh", "ethylacetate", "methylamine"] }, "Important functional groups – look for the O (red) and N (blue) atoms")}
<h2>3. Separation and purification</h2>
<table><tr><th>Method</th><th>Principle</th><th>Example</th></tr>
<tr><td><b>Distillation</b></td><td>Different boiling points</td><td>Distilling spirits, refining crude oil</td></tr>
<tr><td><b>Solvent extraction</b></td><td>Different solubilities in two immiscible solvents</td><td>Separating essential oils from water</td></tr>
<tr><td><b>Recrystallisation</b></td><td>Solubility changes with temperature</td><td>Making white sugar from cane juice</td></tr>
<tr><td><b>Column chromatography</b></td><td>Different adsorption on a stationary phase</td><td>Separating leaf pigments</td></tr></table>`,
    key: ["Organic compounds: compounds of C (except CO, CO₂, carbonates, cyanides, carbides…).", "Covalent bonding; reactions are slow and go several ways.", "Functional groups determine characteristic properties.", "Separation: distillation (boiling point), extraction (solubility), recrystallisation, chromatography."],
    quiz: [
      { q: "Which is an organic compound?", o: ["CO₂", "CaCO₃", "CH₃COOH", "NaCN"], e: "CO₂, carbonates and cyanides are classed as inorganic." },
      { q: "The –CHO group is characteristic of:", o: ["Alcohols", "Aldehydes", "Ketones", "Carboxylic acids"], e: "–CHO is the formyl group of aldehydes." },
      { q: "Making spirits from fermented rice (an ethanol–water mixture) uses:", o: ["Extraction", "Recrystallisation", "Distillation", "Chromatography"], e: "Ethanol (b.p. 78 °C) and water (100 °C) have different boiling points." },
      { q: "Organic reactions are usually fast, complete and go only one way.", e: "The opposite: they are usually slow, incomplete and go several ways." }
    ]
  };

  EN.lessons["daicuonghc-2"] = {
    title: "Molecular formulas, structures & isomers",
    lead: "C₂H₆O can be ethanol (a drink) or dimethyl ether (an aerosol propellant). Same formula, completely different properties!",
    body: `
<h2>1. Determining a molecular formula</h2>
<ol>
<li>Elemental analysis ⇒ mass percentages ⇒ <b>empirical formula</b> (simplest whole-number ratio of atoms): x : y : z = %C/12 : %H/1 : %O/16.</li>
<li>Find the <b>molar mass</b> M (today by <b>mass spectrometry, MS</b>: the molecular-ion peak [M⁺] has the largest m/z).</li>
<li>Molecular formula = (empirical formula)<sub>n</sub> with n = M / M<sub>empirical</sub>.</li>
</ol>
<div class="ex"><b>Example:</b> Compound X contains 40.00% C, 6.67% H and 53.33% O; MS gives M = 60. Find the molecular formula.
<details><summary>Show solution</summary><div>x : y : z = 40/12 : 6.67/1 : 53.33/16 = 3.33 : 6.67 : 3.33 = 1 : 2 : 1 ⇒ empirical formula CH₂O (M = 30) ⇒ n = 2 ⇒ <b>C₂H₄O₂</b> (could be CH₃COOH or HCOOCH₃).</div></details></div>
${w("molar", { f: "C2H4O2" })}
<h2>2. Structural formulas & structural theory</h2>
<ul>
<li>In a molecule, atoms are joined <b>according to their valences and in a definite order</b>; change the order ⇒ a different substance.</li>
<li>Carbon is tetravalent; carbon atoms bond to each other forming open chains (unbranched or branched) and rings.</li>
<li>Properties depend on both <b>composition</b> and <b>structure</b> (the order of bonding).</li>
</ul>
<h2>3. Homologues and isomers</h2>
<p><b>Homologous series</b>: compounds with similar structures and properties that differ by one or more CH₂ units (CH₄, C₂H₆, C₃H₈…).</p>
<p><b>Isomers</b>: compounds with the <b>same molecular formula</b> but <b>different structures</b>:</p>
<ul><li>Chain isomers: butane / isobutane (2-methylpropane).</li>
<li>Position isomers: propan-1-ol / propan-2-ol.</li>
<li>Functional-group isomers: ethanol / dimethyl ether; CH₃COOH / HCOOCH₃.</li></ul>
${w("mol3d", { ids: ["c4h10", "isobutane", "ch3cooh", "hcooh"] }, "Butane and isobutane: both C₄H₁₀, with different carbon chains")}`,
    key: ["Empirical formula from %mass/atomic mass ratios; M from mass spectrometry; molecular formula = (empirical)ₙ.", "Structure = order of bonding; a different order ⇒ a different substance.", "Homologues differ by CH₂ units.", "Isomers: same molecular formula, different structure (chain, position, functional group)."],
    quiz: [
      { q: "How many structural isomers does C₅H₁₂ have?", e: "Pentane, 2-methylbutane and 2,2-dimethylpropane." },
      { q: "Which pair are homologues?", o: ["C₂H₅OH and CH₃OCH₃", "CH₄ and C₃H₈", "C₂H₄ and C₂H₆", "CH₃COOH and HCOOCH₃"], e: "CH₄ and C₃H₈ are both alkanes, differing by 2 CH₂ units." },
      { q: "Hydrocarbon X has 85.71% C and MS gives M = 42. How many C atoms are in X?", hint: "C : H = 85.71/12 : 14.29/1", e: "C : H = 7.14 : 14.29 = 1 : 2 ⇒ empirical formula CH₂ (14) ⇒ n = 3 ⇒ C₃H₆." },
      { q: "Ethanol and dimethyl ether are isomers.", e: "True – both are C₂H₆O with different functional groups (functional-group isomers)." },
      { q: "How many structural isomers does C₂H₆O have?", e: "CH₃CH₂OH and CH₃OCH₃." }
    ]
  };

  /* ===================== CHAPTER 18 – hydrocarbon ===================== */
  EN.lessons["hydrocarbon-1"] = {
    title: "Alkanes – saturated hydrocarbons",
    lead: "Bottled gas, petrol, kerosene and candle wax – all mainly alkanes.",
    body: `
<h2>1. The homologous series and structure</h2>
<p><b>Alkanes</b> are <b>saturated, acyclic</b> hydrocarbons with only single bonds: general formula <b>CₙH₂ₙ₊₂</b> (n ≥ 1). Each C is sp³-hybridised with bond angles ≈ 109.5° ⇒ the carbon chain is a zigzag.</p>
${w("mol3d", { ids: ["ch4", "c2h6", "c3h8", "c4h10", "isobutane", "cyclohexane"] })}
<h2>2. IUPAC nomenclature</h2>
<table><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>Stem</td><td>meth</td><td>eth</td><td>prop</td><td>but</td><td>pent</td><td>hex</td><td>hept</td><td>oct</td><td>non</td><td>dec</td></tr></table>
<p>Rules: choose the <b>longest chain</b> as the parent, number from the end nearer a branch; name = <i>branch positions – branch names + parent stem + “ane”</i>.</p>
<div class="eq">CH₃–CH(CH₃)–CH₂–CH₃ : 2-methylbutane &nbsp;&nbsp; (CH₃)₃C–CH₃ : 2,2-dimethylpropane</div>
<h2>3. Properties</h2>
<ul>
<li><b>Physical</b>: C1–C4 gases, C5–C17 liquids, ≥ C18 solids; insoluble in water and less dense than water.</li>
<li><b>Free-radical halogenation</b> (light): CH₄ + Cl₂ —hν→ CH₃Cl + HCl. H atoms on <b>more substituted carbons</b> are replaced more easily.</li>
<li><b>Cracking</b>: C₄H₁₀ —heat, cat.→ CH₄ + C₃H₆ or C₂H₆ + C₂H₄.</li>
<li><b>Combustion</b>: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O, releasing a lot of heat; n(H₂O) &gt; n(CO₂).</li>
</ul>
${w("balancer", { eq: "C4H10 + O2 -> CO2 + H2O", examples: ["CH4 + Cl2 -> CH3Cl + HCl", "C3H8 + O2 -> CO2 + H2O", "C8H18 + O2 -> CO2 + H2O", "C4H10 -> CH4 + C3H6"] })}
<div class="callout fun"><b>Octane rating</b>Isooctane (2,2,4-trimethylpentane), which resists knocking well, is assigned 100; heptane is assigned 0. RON 95 petrol resists knocking like a mixture of 95% isooctane and 5% heptane.</div>`,
    key: ["Alkanes CₙH₂ₙ₊₂: saturated, acyclic, sp³ carbon.", "IUPAC name: position – branch + parent chain + ane.", "Characteristic reactions: halogenation (light), cracking, combustion (n_H₂O > n_CO₂)."],
    quiz: [
      { q: "The IUPAC name of CH₃–CH(CH₃)–CH₃ is:", o: ["Butane", "2-methylpropane", "1-methylpropane", "Isopentane"], e: "Parent chain of 3 C (propane) with a methyl branch on C2 ⇒ 2-methylpropane (isobutane)." },
      { q: "Complete combustion of 0.1 mol of C₃H₈ produces how many moles of H₂O?", e: "C₃H₈ → 4H₂O ⇒ 0.4 mol." },
      { q: "The characteristic reaction of alkanes is:", o: ["Addition", "Substitution", "Polymerisation", "The silver-mirror test"], e: "Alkanes have only strong σ bonds ⇒ substitution (with halogens in light)." },
      { q: "Burning an alkane always gives more moles of H₂O than of CO₂.", e: "n(H₂O) − n(CO₂) = n(alkane) > 0." }
    ]
  };

  EN.lessons["hydrocarbon-2"] = {
    title: "Alkenes & alkynes – unsaturated hydrocarbons",
    lead: "One “fragile” π bond turns ethylene into the number-one raw material of the petrochemical industry.",
    body: `
<h2>1. Structure</h2>
<ul>
<li><b>Alkenes</b> contain one C=C double bond, formula <b>CₙH₂ₙ</b> (n ≥ 2). The two double-bonded C atoms are sp² and planar. <b>Cis–trans (geometric) isomerism</b> is possible (but-2-ene).</li>
<li><b>Alkynes</b> contain one C≡C triple bond, formula <b>CₙH₂ₙ₋₂</b> (n ≥ 2). The triple-bonded C atoms are sp and linear.</li>
</ul>
${w("mol3d", { ids: ["c2h4", "c2h2", "vinylcl"] })}
<p>Naming: replace “ane” with “ene”/“yne” and give the position of the multiple bond: CH₂=CH–CH₂–CH₃ but-1-ene; CH≡C–CH₃ propyne.</p>
<h2>2. Addition reactions (characteristic)</h2>
<div class="eq left">CH₂=CH₂ + H₂ —Ni, heat→ CH₃–CH₃<br>CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br &nbsp;(<b>decolourises bromine water</b> – the test)<br>CH₂=CH₂ + H₂O —H⁺, heat→ CH₃CH₂OH</div>
<div class="callout key"><b>Markovnikov's rule</b>When HX (or H₂O) adds to an unsymmetrical alkene, the H atom goes preferentially to the C with more H atoms, and X to the C with fewer: CH₂=CH–CH₃ + HBr → CH₃–CHBr–CH₃ (major product).</div>
<h2>3. Polymerisation and oxidation</h2>
<div class="eq left">nCH₂=CH₂ —heat, pressure, cat.→ (–CH₂–CH₂–)ₙ &nbsp;(polyethylene – PE)<br>3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂–CH₂OH + 2MnO₂ + 2KOH &nbsp;(the purple colour disappears)</div>
<h2>4. A reaction special to terminal alkynes</h2>
<p>An H atom on a terminal C≡C can be replaced by Ag: HC≡CH + 2[Ag(NH₃)₂]OH → AgC≡CAg↓ (yellow) + 4NH₃ + 2H₂O. Internal alkynes (but-2-yne) do not give this reaction.</p>
<div class="callout fun"><b>Ethylene – the ripening hormone</b>Ripe fruit gives off ethylene; put green bananas next to a ripe apple and they ripen faster. Acetylene burns in oxygen with a ~3000 °C flame, used for welding and cutting metal.</div>`,
    key: ["Alkenes CₙH₂ₙ (1 C=C, sp²); alkynes CₙH₂ₙ₋₂ (1 C≡C, sp).", "Addition of H₂, Br₂ (decolourises bromine water), HX, H₂O.", "Markovnikov: H adds to the C with more H atoms.", "Polymerisation gives polymers; terminal alkynes give a yellow precipitate with AgNO₃/NH₃."],
    quiz: [
      { q: "The major product of adding HBr to propene is:", o: ["1-bromopropane", "2-bromopropane", "1,2-dibromopropane", "Propane"], e: "By Markovnikov's rule, Br adds to C2 (the carbon with fewer H atoms)." },
      { q: "The reagent that distinguishes ethane from ethylene is:", o: ["Bromine water", "Litmus", "NaOH solution", "Limewater"], e: "Ethylene decolourises bromine water; ethane does not." },
      { q: "Which compound gives a yellow precipitate with AgNO₃ in NH₃?", o: ["Ethylene", "But-2-yne", "Propyne", "Benzene"], e: "Propyne, CH≡C–CH₃, is a terminal alkyne." },
      { q: "0.1 mol of ethylene decolourises at most how many moles of Br₂?", e: "One π bond adds one Br₂." },
      { q: "0.1 mol of acetylene adds at most how many moles of H₂ (Ni, heat)?", e: "A triple bond has 2 π bonds ⇒ it adds 2 H₂ to give ethane." }
    ]
  };

  EN.lessons["hydrocarbon-3"] = {
    title: "Arenes – benzene & its homologues",
    lead: "Kekule said he dreamed of a snake biting its own tail – and came up with the ring structure of benzene.",
    body: `
<h2>1. The structure of benzene</h2>
<p>Benzene C₆H₆: a <b>planar, regular hexagonal</b> ring of 6 C atoms, each sp²-hybridised with 120° angles. The 6 π electrons are <b>delocalised evenly</b> over the ring (not 3 fixed double bonds) ⇒ all C–C bonds are the same length (139 pm) and the ring is very stable – this is <b>aromaticity</b>.</p>
${w("mol3d", { ids: ["benzene", "toluene", "naphthalene", "phenol", "aniline"] })}
<h2>2. Chemical properties: substitution easy, addition hard, resistant to oxidation</h2>
<div class="eq left">C₆H₆ + Br₂ —FeBr₃, heat→ C₆H₅Br + HBr &nbsp;(benzene does not decolourise bromine water)<br>C₆H₆ + HNO₃ —conc. H₂SO₄→ C₆H₅NO₂ (nitrobenzene) + H₂O<br>C₆H₆ + 3H₂ —Ni, heat→ C₆H₁₂ (cyclohexane)<br>C₆H₆ + 3Cl₂ —hν→ C₆H₆Cl₆</div>
<h2>3. Toluene and directing effects</h2>
<ul>
<li>Electron-donating groups (–CH₃, –OH, –NH₂) make substitution <b>easier</b> than for benzene and direct to the <b>ortho and para</b> positions.</li>
<li>Electron-withdrawing groups (–NO₂, –COOH) make substitution <b>harder</b> and direct to the <b>meta</b> position.</li>
<li>Toluene is oxidised by hot KMnO₄ (CH₃ → COOH); benzene is not.</li>
</ul>
<div class="callout warn"><b>Benzene is toxic</b>Benzene causes leukaemia; today toluene is used as a solvent instead. Naphthalene (mothballs) was once used against cockroaches and moths.</div>`,
    key: ["Benzene: planar ring with 6 delocalised π electrons – aromaticity.", "Substitution is easy (Br₂/FeBr₃, HNO₃/H₂SO₄), addition hard; resistant to KMnO₄.", "Electron donors: easier, ortho/para; electron withdrawers: harder, meta.", "Toluene decolourises hot KMnO₄."],
    quiz: [
      { q: "To make bromobenzene from benzene you need:", o: ["Bromine water", "Dry Br₂ with an FeBr₃ catalyst", "HBr", "Br₂ and light"], e: "Substitution on the benzene ring needs dry Br₂ and an FeBr₃ (or iron powder) catalyst." },
      { q: "Toluene reacts with concentrated HNO₃ (conc. H₂SO₄) mainly at the:", o: ["meta position", "ortho and para positions", "ortho position only", "CH₃ group"], e: "–CH₃ is electron-donating and ortho/para-directing." },
      { q: "Benzene decolourises bromine water under ordinary conditions.", e: "The aromatic ring is stable and does not add Br₂ under ordinary conditions (Br₂ is merely extracted into the benzene layer)." },
      { q: "The mass of nitrobenzene (M = 123) obtained from 7.8 g of benzene at 100% yield is:", e: "n = 7.8/78 = 0.1 mol ⇒ m = 12.3 g." }
    ]
  };

  /* ===================== CHAPTER 19 – alcohol ===================== */
  EN.lessons["alcohol-1"] = {
    title: "Halogenoalkanes (organohalides)",
    lead: "Freons once cooled every refrigerator in the world – until it was discovered that they were punching a hole in the ozone layer.",
    body: `
<h2>1. Definition</h2>
<p>Replacing H atoms in a hydrocarbon with halogen atoms gives a <b>halogen derivative</b> (organohalide): CH₃Cl, CH₂=CHCl, C₆H₅Br… The C–X bond is polar (C carries δ+) ⇒ it is easily attacked.</p>
${w("mol3d", { ids: ["ch3cl", "chcl3", "ccl4", "vinylcl"] })}
<h2>2. Chemical properties</h2>
<div class="eq left"><b>Nucleophilic substitution of X by OH</b> (heating with dilute NaOH):<br>CH₃CH₂Br + NaOH —heat→ CH₃CH₂OH + NaBr<br><b>Elimination of HX</b> (heating with KOH in ethanol):<br>CH₃–CHBr–CH₂–CH₃ —KOH, C₂H₅OH, heat→ CH₃–CH=CH–CH₃ (major) + HBr</div>
<div class="callout key"><b>Zaitsev's rule</b>In elimination, the H atom is removed preferentially from the adjacent <b>more substituted carbon</b> ⇒ the <b>more substituted</b> (more stable) alkene forms.</div>
<h2>3. Uses and hazards</h2>
<ul><li>PVC (from vinyl chloride), Teflon (from CF₂=CF₂), the anaesthetic halothane, solvents.</li>
<li><b>CFCs (freons)</b> break down in the stratosphere to give Cl· radicals that destroy ozone ⇒ banned under the Montreal Protocol (1987).</li></ul>`,
    key: ["Halogen derivatives: H replaced by X; the C–X bond is polar.", "Substitution of X by OH (NaOH, heat) ⇒ alcohol.", "Elimination of HX (KOH/ethanol) ⇒ alkene by Zaitsev's rule.", "CFCs destroy the ozone layer."],
    quiz: [
      { q: "Heating CH₃CH₂Cl with dilute NaOH solution gives:", o: ["CH₂=CH₂", "CH₃CH₂OH", "CH₃CHO", "CH₃COOH"], e: "Substitution of Cl by OH." },
      { q: "Elimination of HBr from 2-bromobutane gives mainly:", o: ["But-1-ene", "But-2-ene", "Butane", "Butan-2-ol"], e: "Zaitsev: H is removed from the more substituted carbon (C3) ⇒ but-2-ene." },
      { q: "CFCs are restricted because they deplete the ozone layer.", e: "True – under the 1987 Montreal Protocol." }
    ]
  };

  EN.lessons["alcohol-2"] = {
    title: "Alcohols",
    lead: "Ethanol: solvent, fuel, disinfectant – and humanity's most widely used addictive substance.",
    body: `
<h2>1. Definition and classification</h2>
<p><b>Alcohols</b>: compounds with an <b>–OH group on a saturated carbon</b>. Saturated, monohydric, acyclic alcohols: <b>CₙH₂ₙ₊₁OH</b>.</p>
<ul>
<li><b>Alcohol class</b> = the class of the C carrying the OH: CH₃CH₂OH (primary), CH₃CH(OH)CH₃ (secondary), (CH₃)₃COH (tertiary).</li>
<li>Naming: <i>hydrocarbon name (drop the “e”) + position + “ol”</i>: propan-2-ol; ethane-1,2-diol (ethylene glycol); propane-1,2,3-triol (glycerol).</li>
</ul>
${w("mol3d", { ids: ["methanol", "ethanol", "glycol", "glycerol"] })}
<h2>2. Physical properties</h2>
<p><b>Hydrogen bonding</b> ⇒ much higher boiling points than hydrocarbons and ethers of similar molar mass (ethanol 78 °C, dimethyl ether −24 °C); small alcohols are miscible with water in all proportions.</p>
<h2>3. Chemical properties</h2>
<div class="eq left">① With alkali metals: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑<br>② Dehydration: C₂H₅OH —conc. H₂SO₄, 170 °C→ CH₂=CH₂ + H₂O &nbsp;(Zaitsev's rule)<br>&nbsp;&nbsp;&nbsp;&nbsp;2C₂H₅OH —conc. H₂SO₄, 140 °C→ C₂H₅OC₂H₅ + H₂O<br>③ Oxidation by hot CuO: primary → aldehyde; secondary → ketone; tertiary not oxidised<br>&nbsp;&nbsp;&nbsp;&nbsp;CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O<br>④ Combustion: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O</div>
<div class="callout key"><b>Test for polyols (adjacent OH groups)</b>Glycerol and ethylene glycol dissolve Cu(OH)₂ at room temperature, giving a <b>deep-blue solution</b>. Ethanol does not.</div>
<div class="callout warn"><b>Methanol is extremely toxic</b>Just 10 mL of methanol can cause blindness and 30 mL can kill. Illicit spirits adulterated with methanol cause many poisonings.</div>`,
    key: ["Alcohols: –OH on a saturated C; CₙH₂ₙ₊₁OH (saturated, monohydric).", "Hydrogen bonding ⇒ high boiling points, good water solubility.", "Reactions: + Na → H₂; dehydration (170 °C → alkene; 140 °C → ether); oxidation (primary → aldehyde, secondary → ketone).", "Polyols with adjacent OH groups dissolve Cu(OH)₂ → deep blue."],
    quiz: [
      { q: "Which is a secondary alcohol?", o: ["CH₃CH₂OH", "CH₃CH(OH)CH₃", "(CH₃)₃COH", "CH₃OH"], e: "The C carrying the OH is bonded to 2 other C atoms." },
      { q: "Oxidising propan-2-ol with hot CuO gives:", o: ["Propanal", "Acetone", "Propanoic acid", "Propene"], e: "A secondary alcohol is oxidised to a ketone: CH₃COCH₃." },
      { q: "4.6 g of ethanol reacts with excess Na. The volume of H₂ (SATP, L) is:", e: "n(C₂H₅OH) = 0.1 mol ⇒ n(H₂) = 0.05 mol ⇒ V = 1.2395 L." },
      { q: "The reagent that distinguishes ethanol from glycerol is:", o: ["Na", "Cu(OH)₂", "Litmus", "Bromine water"], e: "Glycerol dissolves Cu(OH)₂ to give a deep-blue solution; ethanol does not." },
      { q: "Ethanol boils higher than dimethyl ether mainly because of hydrogen bonding between its molecules.", e: "True – the ether has no H on O, so it cannot hydrogen-bond to itself." }
    ]
  };

  EN.lessons["alcohol-3"] = {
    title: "Phenols",
    lead: "Phenol (carbolic acid) was the first antiseptic in surgery – Joseph Lister used it from 1867.",
    body: `
<h2>1. Structure</h2>
<p><b>Phenols</b>: an –OH group attached <b>directly</b> to a benzene ring. The simplest is C₆H₅OH. Note: C₆H₅CH₂OH (benzyl alcohol) is an aromatic alcohol, not a phenol.</p>
${w("mol3d", { ids: ["phenol", "benzene", "aspirin"] })}
<h2>2. Mutual influence of the ring and the OH group</h2>
<ul>
<li>The benzene ring withdraws electrons, making the O–H bond more polar ⇒ phenol is a <b>weak acid</b> (stronger than alcohols, weaker than carbonic acid; it does not change the colour of litmus):
<div class="eq left">C₆H₅OH + NaOH → C₆H₅ONa + H₂O<br>C₆H₅ONa + CO₂ + H₂O → C₆H₅OH + NaHCO₃</div></li>
<li>The OH group donates electrons into the ring ⇒ ring substitution is <b>easier than for benzene</b>, at the ortho and para positions:
<div class="eq left">C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (2,4,6-tribromophenol, white) + 3HBr</div></li>
</ul>
<div class="callout key"><b>Comparison</b>Phenol reacts with Na and NaOH; ethanol reacts only with Na. Phenol decolourises bromine water and gives a white precipitate at room temperature – no catalyst is needed, unlike benzene.</div>
<div class="callout warn"><b>Safety</b>Phenol is toxic and burns the skin. Uses: phenol–formaldehyde resins, fungicides, antiseptics, aspirin.</div>`,
    key: ["Phenols: OH attached directly to a benzene ring.", "Weak acid: reacts with NaOH; weaker than H₂CO₃; doesn't change litmus.", "Easy ring substitution: + 3Br₂ → white precipitate of 2,4,6-tribromophenol."],
    quiz: [
      { q: "Which compound is a phenol?", o: ["C₆H₅CH₂OH", "C₆H₅OH", "C₆H₁₁OH", "CH₃OH"], e: "Only C₆H₅OH has an OH attached directly to the benzene ring." },
      { q: "Phenol reacts with which substance that ethanol does not?", o: ["Na", "NaOH", "O₂", "HCl"], e: "Phenol is acidic, so it reacts with NaOH." },
      { q: "Excess phenol reacts with 0.3 mol of Br₂. The mass of 2,4,6-tribromophenol (M = 331) precipitated is:", e: "3 Br₂ give 1 molecule of precipitate ⇒ n = 0.1 mol ⇒ 33.1 g." },
      { q: "Phenol solution turns blue litmus red.", e: "Phenol is a very weak acid (pKa ≈ 10), not strong enough to change litmus." }
    ]
  };

  /* ===================== CHAPTER 20 – carbonyl ===================== */
  EN.lessons["carbonyl-1"] = {
    title: "Aldehydes & ketones",
    lead: "The smells of cinnamon, vanilla and almonds are all aldehydes. Acetone is what you use to remove nail polish.",
    body: `
<h2>1. Structure</h2>
<p>The <b>carbonyl</b> group &gt;C=O. <b>Aldehydes</b>: –CHO attached to a hydrocarbon group or H (HCHO, CH₃CHO). <b>Ketones</b>: &gt;C=O between two hydrocarbon groups (CH₃COCH₃).</p>
${w("mol3d", { ids: ["hcho", "ch3cho", "acetone"] })}
<p>Naming: aldehydes – <i>hydrocarbon name + “al”</i>: methanal (HCHO), ethanal (CH₃CHO). Ketones – <i>“one”</i>: propan-2-one (acetone).</p>
<h2>2. Chemical properties</h2>
<div class="eq left">① Reduction with H₂ (Ni, heat): aldehyde → primary alcohol; ketone → secondary alcohol<br>&nbsp;&nbsp;&nbsp;&nbsp;CH₃CHO + H₂ → CH₃CH₂OH<br>② Aldehydes are oxidised (ketones are not):<br>&nbsp;&nbsp;&nbsp;&nbsp;<b>Silver mirror (Tollens' reagent)</b>: RCHO + 2[Ag(NH₃)₂]OH → RCOONH₄ + 2Ag↓ + 3NH₃ + H₂O<br>&nbsp;&nbsp;&nbsp;&nbsp;<b>With Cu(OH)₂/NaOH, heat (Fehling's test)</b>: RCHO + 2Cu(OH)₂ + NaOH → RCOONa + Cu₂O↓ (brick red) + 3H₂O<br>③ Iodoform reaction: compounds with a CH₃CO– group + I₂/NaOH → CHI₃↓ (yellow)</div>
<div class="callout tip"><b>A special case: HCHO</b>Methanal has 2 H atoms on its C=O, so 1 mol of HCHO gives <b>4 mol of Ag</b> in the silver-mirror test.</div>
<div class="callout warn"><b>Formalin</b>A 37–40% HCHO solution used to preserve biological specimens and make resins. Formaldehyde is toxic and carcinogenic – never use it to preserve food.</div>`,
    key: ["Aldehydes –CHO; ketones >C=O between two groups.", "Reduction with H₂: aldehyde → primary alcohol; ketone → secondary.", "Aldehydes give a silver mirror and reduce Cu(OH)₂ → brick-red Cu₂O; ketones do not.", "HCHO → 4Ag; CH₃CO– gives the iodoform reaction (yellow CHI₃)."],
    quiz: [
      { q: "Which compound gives a silver mirror?", o: ["Acetone", "Ethanol", "Acetaldehyde", "Acetic acid"], e: "CH₃CHO has a –CHO group that Tollens' reagent oxidises." },
      { q: "0.1 mol of CH₃CHO reacts completely in the silver-mirror test. The mass of Ag (g) obtained is:", e: "1 CHO → 2Ag ⇒ 0.2 mol × 108 = 21.6 g." },
      { q: "0.05 mol of HCHO reacts completely in the silver-mirror test. How many moles of Ag form?", e: "HCHO → 4Ag ⇒ 0.2 mol." },
      { q: "Reducing acetone with H₂ (Ni, heat) gives:", o: ["Propan-1-ol", "Propan-2-ol", "Propanal", "Propene"], e: "A ketone is reduced to a secondary alcohol." },
      { q: "Ketones are oxidised by Tollens' reagent.", e: "Ketones have no H on the C=O, so they give no silver mirror." }
    ]
  };

  EN.lessons["carbonyl-2"] = {
    title: "Carboxylic acids & esterification",
    lead: "The sourness of vinegar, ant stings and rancid butter – all from carboxylic acids.",
    body: `
<h2>1. Structure and nomenclature</h2>
<p>The <b>carboxyl group –COOH</b>. Saturated, monocarboxylic, acyclic acids: <b>CₙH₂ₙ₊₁COOH</b> (n ≥ 0). Naming: <i>hydrocarbon name + “oic acid”</i>.</p>
<table><tr><th>Formula</th><th>IUPAC name</th><th>Common name</th><th>Source</th></tr>
<tr><td>HCOOH</td><td>methanoic acid</td><td>formic acid</td><td>Ant venom</td></tr>
<tr><td>CH₃COOH</td><td>ethanoic acid</td><td>acetic acid</td><td>Vinegar (2–5%)</td></tr>
<tr><td>C₂H₅COOH</td><td>propanoic acid</td><td>propionic acid</td><td>Preservative</td></tr>
<tr><td>C₃H₇COOH</td><td>butanoic acid</td><td>butyric acid</td><td>Rancid butter</td></tr></table>
${w("mol3d", { ids: ["hcooh", "ch3cooh", "aspirin"] })}
<h2>2. Properties</h2>
<ul>
<li><b>High boiling points</b> (higher than alcohols of the same M) because they form strong hydrogen bonds and exist as dimers.</li>
<li><b>Weak acids</b> (stronger than H₂CO₃ and phenol): turn litmus red; react with metals above H, bases, basic oxides and carbonates:
<div class="eq left">2CH₃COOH + Na₂CO₃ → 2CH₃COONa + CO₂↑ + H₂O</div></li>
<li><b>Esterification</b> (reversible, conc. H₂SO₄ catalyst, heating):
<div class="eq">CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</div></li>
</ul>
<div class="callout tip"><b>Improving the ester yield</b>By Le Chatelier: use an excess of one reactant (usually the alcohol), let concentrated H₂SO₄ absorb the water, and distil the ester out of the mixture.</div>
<div class="ex"><b>Example:</b> Esterification of 1 mol of CH₃COOH with 1 mol of C₂H₅OH has K<sub>c</sub> = 4. Calculate the yield at equilibrium.
<details><summary>Show solution</summary><div>x² / (1 − x)² = 4 ⇒ x / (1 − x) = 2 ⇒ x = 2/3 ⇒ yield ≈ <b>66.7%</b>.</div></details></div>`,
    key: ["Carboxylic acids –COOH; saturated monocarboxylic CₙH₂ₙ₊₁COOH.", "High boiling points from hydrogen bonding (dimers).", "Weak acids but stronger than H₂CO₃: they release CO₂ from carbonates.", "Esterification is reversible, catalysed by conc. H₂SO₄."],
    quiz: [
      { q: "Which has the highest boiling point (similar molar masses)?", o: ["C₃H₈", "CH₃CHO", "C₂H₅OH", "HCOOH"], e: "Carboxylic acids have the strongest hydrogen bonding (dimers)." },
      { q: "6 g of CH₃COOH reacts with excess NaHCO₃. The volume of CO₂ (SATP, L) is:", e: "n(CH₃COOH) = 0.1 mol = n(CO₂) ⇒ V = 2.479 L." },
      { q: "Heating 6 g of CH₃COOH with excess C₂H₅OH (conc. H₂SO₄) gives 5.28 g of ethyl acetate (M = 88). The yield is:", e: "Theoretical 0.1 mol × 88 = 8.8 g ⇒ yield = 5.28/8.8 × 100% = 60%." },
      { q: "Esterification is a one-way reaction.", e: "Esterification is reversible (⇌)." }
    ]
  };

  /* ===================== CHAPTER 21 – ester ===================== */
  EN.lessons["ester-1"] = {
    title: "Esters, fats & soaps",
    lead: "The smell of ripe bananas is isoamyl acetate; pineapple is ethyl butanoate. And the fats in butter and lard are esters too.",
    body: `
<h2>1. Esters</h2>
<p>Replacing the –OH of a carboxylic acid with –OR' gives an <b>ester</b> RCOOR'. Saturated, monofunctional, acyclic esters: <b>CₙH₂ₙO₂</b> (n ≥ 2).</p>
<p>Name = <i>name of the R' group + name of the acid anion (ending “ate”)</i>: HCOOCH₃ methyl formate; CH₃COOC₂H₅ ethyl acetate; CH₃COOCH=CH₂ vinyl acetate.</p>
${w("mol3d", { ids: ["ethylacetate", "glycerol", "aspirin"] })}
<h2>2. Hydrolysis</h2>
<div class="eq left">In acid (reversible): CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH<br>In base – <b>saponification</b> (one-way): CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH</div>
<h2>3. Fats (lipids)</h2>
<p><b>Fats</b> are <b>triesters of glycerol with fatty acids</b> (long, unbranched monocarboxylic acids with an even number of C atoms):</p>
<ul><li>Saturated: palmitic acid C₁₅H₃₁COOH, stearic acid C₁₇H₃₅COOH ⇒ solid fats (animal fat).</li>
<li>Unsaturated: oleic acid C₁₇H₃₃COOH, linoleic acid C₁₇H₃₁COOH ⇒ liquid fats (vegetable oils).</li></ul>
<div class="eq left">(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa (soap) + C₃H₅(OH)₃ (glycerol)<br>(C₁₇H₃₃COO)₃C₃H₅ + 3H₂ —Ni→ (C₁₇H₃₅COO)₃C₃H₅ &nbsp;(hydrogenating oil → margarine)</div>
<h2>4. Soaps and detergents</h2>
<p>The molecule has a <b>hydrophilic head</b> (–COO⁻Na⁺) and a <b>hydrophobic tail</b> (a long hydrocarbon chain). The tails “dive” into grease while the heads face the water ⇒ micelles form and carry the grease into the water.</p>
<div class="callout tip"><b>Why does soap clean poorly in hard water?</b>Ca²⁺ and Mg²⁺ form insoluble salts such as (C₁₇H₃₅COO)₂Ca with soap (scum). Synthetic detergents (sodium alkylbenzenesulfonates) don't precipitate, so they still work in hard water.</div>`,
    key: ["Esters RCOOR'; saturated monoesters CₙH₂ₙO₂; name = R' group + acid anion “ate”.", "Hydrolysis in acid: reversible; in base (saponification): one-way.", "Fats = triesters of glycerol and fatty acids; oils (unsaturated) + H₂ → solid fat.", "Soap: hydrophilic head + hydrophobic tail; less effective in hard water."],
    quiz: [
      { q: "The name of CH₃COOCH₃ is:", o: ["Ethyl formate", "Methyl acetate", "Methyl formate", "Ethyl acetate"], e: "R' = methyl, acid anion = acetate." },
      { q: "How many moles of NaOH are needed to saponify 8.9 g of tristearin (M = 890) completely?", e: "n(fat) = 0.01 mol, each molecule has 3 ester groups ⇒ 0.03 mol NaOH." },
      { q: "In the previous question, the mass of glycerol (M = 92) obtained is:", e: "n(glycerol) = n(fat) = 0.01 mol ⇒ 0.92 g." },
      { q: "Vegetable oils are liquid because they contain mainly unsaturated fatty-acid chains.", e: "True – cis double bonds kink the chains so the molecules can't pack tightly." },
      { q: "Ester hydrolysis in basic solution is reversible.", e: "Saponification is one-way (the carboxylate salt does not react back with the alcohol)." }
    ]
  };

  EN.lessons["ester-2"] = {
    title: "Carbohydrates",
    lead: "Every year, plants on Earth make about 100 billion tonnes of carbohydrate from CO₂, water and sunlight.",
    body: `
<h2>1. Classification</h2>
<table><tr><th>Type</th><th>Examples</th><th>Formula</th></tr>
<tr><td><b>Monosaccharides</b> (cannot be hydrolysed)</td><td>Glucose, fructose</td><td>C₆H₁₂O₆</td></tr>
<tr><td><b>Disaccharides</b></td><td>Sucrose (cane sugar), maltose</td><td>C₁₂H₂₂O₁₁</td></tr>
<tr><td><b>Polysaccharides</b></td><td>Starch, cellulose</td><td>(C₆H₁₀O₅)ₙ</td></tr></table>
<h2>2. Glucose and fructose</h2>
<p>Glucose has 5 OH groups and 1 CHO group (in its open-chain form) – in solution it exists mainly as a <b>six-membered ring</b>. Fructose is an isomer with a ketone group (C=O at C2). Human blood contains about 0.1% glucose.</p>
${w("mol3d", { ids: ["glucose"] }, "β-glucose ring (chair) – all the large OH groups are equatorial, so it is very stable")}
<div class="eq left">① Polyol behaviour: dissolves Cu(OH)₂ at room temperature → deep-blue solution<br>② Aldehyde behaviour: silver mirror; reduces Cu(OH)₂/OH⁻ on heating → brick-red Cu₂O (fructose does too, because it converts to glucose in base)<br>③ Alcoholic fermentation: C₆H₁₂O₆ —enzymes, 30–35 °C→ 2C₂H₅OH + 2CO₂</div>
<div class="callout tip"><b>Telling glucose from fructose</b>Use <b>bromine water</b>: glucose decolourises it (the CHO is oxidised); fructose does not.</div>
<h2>3. Sucrose</h2>
<p>Made of one glucose unit and one fructose unit. It <b>gives no silver mirror</b> but dissolves Cu(OH)₂ (many adjacent OH groups). Hydrolysis: C₁₂H₂₂O₁₁ + H₂O —H⁺→ glucose + fructose.</p>
<h2>4. Starch and cellulose</h2>
<ul>
<li><b>Starch</b>: amylose (unbranched) and amylopectin (branched), built from α-glucose units. With <b>iodine</b> it gives a <b>blue-black</b> colour. Complete hydrolysis → glucose.</li>
<li><b>Cellulose</b>: straight chains of β-glucose units forming strong fibres (cotton is ~98% cellulose). Insoluble in water; dissolves in Schweizer's reagent; raw material for paper, viscose rayon and cellulose acetate.</li>
</ul>
<div class="callout fun"><b>Why can cows eat grass but people can't?</b>The human gut has no enzyme to cut the β-glycosidic bonds of cellulose; the microbes in a cow's rumen do.</div>`,
    key: ["Mono- (glucose, fructose C₆H₁₂O₆), di- (sucrose, maltose C₁₂H₂₂O₁₁), polysaccharides (starch, cellulose).", "Glucose: polyol (deep blue with Cu(OH)₂) + aldehyde (silver mirror, Cu₂O); fermentation → ethanol.", "Bromine water distinguishes glucose (decolourised) from fructose.", "Starch + I₂ → blue-black; cellulose is fibrous, made of β-glucose."],
    quiz: [
      { q: "Which does <b>not</b> give a silver mirror?", o: ["Glucose", "Fructose", "Sucrose", "Maltose"], e: "Sucrose has no free CHO group (both units are “locked” in the glycosidic bond)." },
      { q: "Fermenting 180 g of glucose (100% yield) gives how many grams of ethanol?", e: "1 mol glucose → 2 mol C₂H₅OH ⇒ 2 × 46 = 92 g." },
      { q: "A drop of iodine solution on a cut sweet potato turns:", o: ["Red", "Yellow", "Blue-black", "No change"], e: "Starch gives a blue-black colour with iodine." },
      { q: "The reagent that distinguishes glucose from fructose is:", o: ["Cu(OH)₂", "AgNO₃/NH₃", "Bromine water", "Litmus"], e: "Only glucose decolourises bromine water. (Both give a silver mirror and dissolve Cu(OH)₂.)" },
      { q: "Complete hydrolysis of 16.2 g of starch gives how many grams of glucose?", hint: "(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆", e: "Each 162 g unit → 180 g glucose ⇒ 16.2 × 180/162 = 18 g." }
    ]
  };

  /* ===================== CHAPTER 22 – amine ===================== */
  EN.lessons["amine-1"] = {
    title: "Amines",
    lead: "The fishy smell of fish is amines – which is why a squeeze of lemon takes the smell away.",
    body: `
<h2>1. Definition and classification</h2>
<p>Replacing H atoms in NH₃ with hydrocarbon groups gives an <b>amine</b>. <b>Amine class</b> = the number of hydrocarbon groups on N:</p>
<div class="eq">CH₃NH₂ (primary) &nbsp;&nbsp; (CH₃)₂NH (secondary) &nbsp;&nbsp; (CH₃)₃N (tertiary) &nbsp;&nbsp; C₆H₅NH₂ aniline (primary)</div>
${w("mol3d", { ids: ["nh3", "methylamine", "aniline", "caffeine"] }, "The N atom still has a lone pair – the source of basicity")}
<h2>2. Basicity</h2>
<p>The lone pair on N accepts a proton (H⁺) ⇒ amines are bases:</p>
<div class="eq left">CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻ &nbsp;(litmus turns blue)<br>C₆H₅NH₂ + HCl → C₆H₅NH₃Cl</div>
<div class="callout key"><b>Comparing base strength</b>(CH₃)₂NH &gt; CH₃NH₂ &gt; NH₃ &gt; C₆H₅NH₂<br>Alkyl groups donate electrons, increasing electron density on N ⇒ stronger base; the benzene ring withdraws electrons ⇒ aniline is a very weak base and <b>does not change the colour of litmus</b>.</div>
<h2>3. Aniline and bromine water</h2>
<div class="eq">C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (white) + 3HBr</div>
<p>Just like phenol: the –NH₂ group donates electrons into the ring, so substitution happens at positions 2, 4 and 6. Aniline is a raw material for dyes, drugs and polymers.</p>`,
    key: ["Amine class = number of hydrocarbon groups on N.", "Basicity comes from the lone pair on N.", "(CH₃)₂NH > CH₃NH₂ > NH₃ > C₆H₅NH₂; aniline doesn't change litmus.", "Aniline + 3Br₂ → white precipitate."],
    quiz: [
      { q: "Which is a secondary amine?", o: ["CH₃NH₂", "(CH₃)₂NH", "(CH₃)₃N", "C₆H₅NH₂"], e: "N is bonded to 2 methyl groups." },
      { q: "The strongest base is:", o: ["NH₃", "C₆H₅NH₂", "CH₃NH₂", "(CH₃)₂NH"], e: "Two electron-donating methyl groups ⇒ (CH₃)₂NH is the strongest base in the list." },
      { q: "Aniline solution turns red litmus blue.", e: "Aniline is a very weak base and does not change litmus." },
      { q: "9.3 g of aniline (M = 93) reacts with excess HCl. The mass of salt (g) formed is:", e: "n = 0.1 mol ⇒ m(C₆H₅NH₃Cl) = 0.1 × 129.5 = 12.95 g." }
    ]
  };

  EN.lessons["amine-2"] = {
    title: "Amino acids, peptides & proteins",
    lead: "With just 20 kinds of amino acid, life builds tens of thousands of different proteins in your body.",
    body: `
<h2>1. Amino acids</h2>
<p>Organic compounds with mixed functionality, containing both an <b>amino group –NH₂</b> and a <b>carboxyl group –COOH</b>. α-Amino acids (NH₂ on the C next to COOH) are the building blocks of proteins.</p>
${w("mol3d", { ids: ["glycine", "alanine"] }, "Glycine H₂N–CH₂–COOH and alanine CH₃–CH(NH₂)–COOH")}
<ul>
<li>They exist as <b>zwitterions</b> H₃N⁺–CH₂–COO⁻ ⇒ crystalline solids with high melting points, very soluble in water.</li>
<li><b>Amphoteric</b>: they react with both acids (HCl) and bases (NaOH).</li>
<li>Condensation polymerisation gives peptides/polyamides.</li>
</ul>
<h2>2. Peptides</h2>
<p>A <b>peptide bond</b> –CO–NH– forms between the COOH of one amino acid and the NH₂ of another (with loss of water). A dipeptide has 1 peptide bond, a tripeptide 2…</p>
<div class="eq">H₂N–CH₂–CO–NH–CH(CH₃)–COOH &nbsp;(Gly–Ala)</div>
<h2>3. Proteins</h2>
<ul>
<li>High-molecular-mass polypeptides (tens to thousands of amino-acid units). Their 3D structure is held together by hydrogen bonds, disulfide bridges…</li>
<li><b>Biuret test</b>: peptides (tripeptides and longer) and proteins + Cu(OH)₂/OH⁻ → <b>violet</b>.</li>
<li><b>Coagulation (denaturation)</b> on heating or with acids, bases or heavy-metal salts (boiling an egg, making cheese).</li>
<li>Hydrolysis (acid, base or enzymes) → α-amino acids.</li>
</ul>
<div class="callout fun"><b>Enzymes</b>Most enzymes are proteins – extraordinarily selective and efficient catalysts. Heating destroys their activity – which is why a fever above 41 °C is so dangerous.</div>`,
    key: ["Amino acids contain –NH₂ and –COOH; exist as zwitterions; amphoteric.", "Peptide bond –CO–NH–; a dipeptide has 1 bond.", "Proteins: biuret test (violet), coagulate on heating/acid/base.", "Enzymes: selective protein catalysts."],
    quiz: [
      { q: "The maximum number of dipeptides that can be formed from glycine and alanine (repeats allowed) is:", e: "Gly–Gly, Ala–Ala, Gly–Ala, Ala–Gly." },
      { q: "7.5 g of glycine (M = 75) reacts exactly with NaOH. How many moles of NaOH are needed?", e: "Glycine has 1 COOH group ⇒ n(NaOH) = n(Gly) = 0.1 mol." },
      { q: "Which gives a positive biuret test?", o: ["Glycine", "Gly–Ala", "Gly–Ala–Gly", "Glucose"], e: "At least 2 peptide bonds (a tripeptide) are needed." },
      { q: "Egg white coagulates when heated.", e: "True – the protein is denatured and its 3D structure is destroyed." },
      { q: "Amino acids are volatile liquids at room temperature.", e: "Because they exist as zwitterions, amino acids are crystalline solids with high melting points." }
    ]
  };

  EN.lessons["amine-3"] = {
    title: "Polymers & polymer materials",
    lead: "The 20th century is sometimes called the “age of plastics” – polymers are everywhere, from water bottles to bulletproof vests.",
    body: `
<h2>1. Definition</h2>
<p>A <b>polymer</b> is a compound of very high molar mass made of many small <b>repeat units</b> joined together. The number of repeat units n is the <b>degree of polymerisation</b>. The starting material is the <b>monomer</b>.</p>
<h2>2. Preparation</h2>
<ul>
<li><b>Addition polymerisation</b>: many monomers with multiple bonds (or strained rings) join into a polymer without losing any small molecule:
<div class="eq left">nCH₂=CH₂ → (–CH₂–CH₂–)ₙ PE &nbsp;&nbsp; nCH₂=CHCl → (–CH₂–CHCl–)ₙ PVC</div></li>
<li><b>Condensation polymerisation</b>: monomers with at least 2 reactive functional groups form a polymer and <b>release a small molecule</b> (H₂O):
<div class="eq left">nH₂N[CH₂]₆NH₂ + nHOOC[CH₂]₄COOH → nylon-6,6 + 2nH₂O</div></li>
</ul>
${w("mol3d", { ids: ["c2h4", "vinylcl", "glycol"] }, "Monomers: ethylene (→ PE), vinyl chloride (→ PVC), ethylene glycol (→ PET with terephthalic acid)")}
<h2>3. Polymer materials</h2>
<table><tr><th>Type</th><th>Examples</th></tr>
<tr><td><b>Plastics</b></td><td>PE (plastic bags), PVC (water pipes), PS (foam boxes), PMMA (acrylic glass), Teflon (non-stick pans), phenol–formaldehyde resins</td></tr>
<tr><td><b>Fibres</b></td><td>Natural: cotton, silk, wool. Semi-synthetic: viscose rayon, cellulose acetate. Synthetic: nylon-6,6, nylon-6 (capron), acrylic (polyacrylonitrile), polyester (PET)</td></tr>
<tr><td><b>Rubbers</b></td><td>Natural rubber (polyisoprene), polybutadiene, SBR, nitrile rubber; vulcanised with sulfur for strength and elasticity</td></tr>
<tr><td><b>Adhesives & composites</b></td><td>Epoxy glues; composite materials (polymer + glass/carbon fibre) for aircraft and tennis rackets</td></tr></table>
<div class="callout warn"><b>The plastic waste problem</b>PE and PET take hundreds of years to break down and fragment into microplastics that enter the food chain. Solutions: use less, recycle, and biodegradable polymers (PLA).</div>`,
    key: ["Polymers: many repeat units; n = degree of polymerisation.", "Addition polymerisation: monomers with multiple bonds, no small molecule lost (PE, PVC).", "Condensation polymerisation: monomers with ≥ 2 functional groups, losing H₂O (nylon-6,6, PET).", "Materials: plastics, fibres, rubbers, adhesives, composites."],
    quiz: [
      { q: "Which polymer is made by condensation polymerisation?", o: ["PE", "PVC", "Nylon-6,6", "Polystyrene"], e: "Nylon-6,6 is made from hexamethylenediamine and adipic acid, with loss of water." },
      { q: "A sample of PE has an average molar mass of 28,000. The degree of polymerisation is:", e: "n = 28,000 / 28 = 1000." },
      { q: "Silk is a:", o: ["Synthetic fibre", "Semi-synthetic fibre", "Natural fibre", "Plastic"], e: "Silk is a natural protein." },
      { q: "Vulcanisation makes rubber stronger and more elastic.", e: "True – disulfide –S–S– bridges cross-link the polyisoprene chains into a network." }
    ]
  };
})();
