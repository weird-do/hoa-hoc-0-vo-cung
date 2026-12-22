/* English translation – Part IV: University level & beyond */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== CHAPTER 23 – luongtu ===================== */
  EN.lessons["luongtu-1"] = {
    title: "Waves, particles & the four quantum numbers",
    lead: "An electron is not a marble running along an orbit. It is a “probability cloud” – and that changes everything.",
    body: `
<h2>1. Wave–particle duality</h2>
<ul>
<li><b>Planck (1900), Einstein (1905)</b>: light consists of photons with energy E = hν = hc/λ (h = 6.626 × 10⁻³⁴ J·s).</li>
<li><b>de Broglie (1924)</b>: every moving particle has wave properties, λ = h/(mv). An electron's λ is about the size of an atom ⇒ its wave nature is essential.</li>
<li><b>Heisenberg (1927)</b>: Δx·Δp ≥ h/(4π) – position and momentum cannot both be known exactly ⇒ the idea of an “orbit” loses its meaning.</li>
</ul>
<h2>2. The Schrödinger equation & orbitals</h2>
<p>Ĥψ = Eψ. Its solutions ψ (wavefunctions) describe the electron's states; <b>|ψ|²</b> is the probability density of finding the electron. Each solution is labelled by quantum numbers:</p>
<table><tr><th>Quantum number</th><th>Values</th><th>Meaning</th></tr>
<tr><td>Principal n</td><td>1, 2, 3, …</td><td>Shell, energy, size</td></tr>
<tr><td>Azimuthal (angular momentum) l</td><td>0 … n − 1 (s, p, d, f)</td><td>Orbital shape, subshell</td></tr>
<tr><td>Magnetic m<sub>l</sub></td><td>−l … +l</td><td>Orientation in space (2l + 1 orbitals)</td></tr>
<tr><td>Spin m<sub>s</sub></td><td>+½, −½</td><td>The electron's spin direction</td></tr></table>
<p>Nodes: n − 1 in total, of which l are angular nodes and n − l − 1 radial nodes. Explore the orbitals of the hydrogen atom (each dot is one “measurement” of the electron's position):</p>
${w("orbital", { orb: "2p_z" })}
<h2>3. The hydrogen spectrum</h2>
<div class="eq">E<sub>n</sub> = −13.6 eV / n² &nbsp;&nbsp;&nbsp; ΔE = 13.6 (1/n<sub>f</sub>² − 1/n<sub>i</sub>²) eV &nbsp;&nbsp;&nbsp; λ(nm) ≈ 1240 / ΔE(eV)</div>
<p>The transition from n = 3 to n = 2: ΔE = 13.6(1/4 − 1/9) = 1.89 eV ⇒ λ ≈ 656 nm – the red H<sub>α</sub> line of the Balmer series. Line spectra are “fingerprints” that identify elements in the stars.</p>
<div class="callout key"><b>Consequences</b>Shell n contains n² orbitals and at most 2n² electrons. Pauli principle: no two electrons share the same set of 4 quantum numbers.</div>`,
    key: ["E = hν; λ = h/(mv); Δx·Δp ≥ h/4π.", "|ψ|² = probability density; orbital = region where the e is found.", "n, l (0…n−1), m_l (−l…+l), m_s (±½); shell n has n² orbitals, 2n² e.", "Hydrogen: E_n = −13.6/n² eV."],
    quiz: [
      { q: "For n = 3, how many values can the quantum number l take?", e: "l = 0, 1, 2 (3s, 3p, 3d)." },
      { q: "The number of orbitals in the subshell with l = 3 (the f subshell) is:", e: "2l + 1 = 7." },
      { q: "The energy (eV) needed to ionise a hydrogen atom in its ground state is:", e: "From n = 1 (−13.6 eV) to n = ∞ (0 eV)." },
      { q: "How many radial nodes does a 3p orbital have?", e: "n − l − 1 = 3 − 1 − 1 = 1." },
      { q: "According to quantum mechanics, electrons move in definite circular orbits around the nucleus.", e: "That is the Bohr model (1913). Quantum mechanics only gives the probability of finding the electron (an orbital)." }
    ]
  };

  EN.lessons["luongtu-2"] = {
    title: "Molecular orbital (MO) theory",
    lead: "Lewis theory can't explain why liquid oxygen is attracted to a magnet. MO theory can.",
    body: `
<h2>1. The idea</h2>
<p>Atomic orbitals (AOs) combine linearly into <b>molecular orbitals (MOs)</b> that spread over the whole molecule: in-phase combination gives a <b>bonding MO</b> (lower energy), out-of-phase combination gives an <b>antibonding MO</b> (marked *, higher energy). Number of MOs = number of AOs combined.</p>
<div class="eq">Bond order = (electrons in bonding MOs − electrons in antibonding MOs) / 2</div>
<h2>2. Applications</h2>
<table><tr><th>Molecule</th><th>Bond order</th><th>Magnetism</th><th>Notes</th></tr>
<tr><td>H₂</td><td>1</td><td>Diamagnetic</td><td>σ1s²</td></tr>
<tr><td>He₂</td><td>0</td><td>—</td><td>Not stable</td></tr>
<tr><td>N₂</td><td>3</td><td>Diamagnetic</td><td>Very strong, very inert</td></tr>
<tr><td>O₂</td><td>2</td><td><b>Paramagnetic</b></td><td>2 unpaired electrons in π*</td></tr>
<tr><td>O₂⁻ (superoxide)</td><td>1.5</td><td>Paramagnetic</td><td></td></tr>
<tr><td>O₂²⁻ (peroxide)</td><td>1</td><td>Diamagnetic</td><td>As in H₂O₂</td></tr></table>
${w("mol3d", { ids: ["h2", "n2", "o2", "benzene"] })}
<div class="callout fun"><b>Benzene in MO terms</b>6 p orbitals form 6 π MOs; the 6 electrons fill the 3 bonding MOs ⇒ delocalised over the whole ring – the origin of aromaticity (Hückel's rule: 4n + 2 π electrons).</div>
<p>The higher the bond order ⇒ the shorter and stronger the bond: N≡N (110 pm, 945 kJ/mol) &gt; O=O (121 pm, 498 kJ/mol).</p>`,
    key: ["AOs combine into bonding and antibonding MOs; number of MOs = number of AOs.", "Bond order = (bonding e − antibonding e)/2.", "O₂ is paramagnetic (2 unpaired e in π*) – Lewis theory can't explain this.", "Higher bond order ⇒ shorter, stronger bond."],
    quiz: [
      { q: "The bond order of the O₂⁺ ion is:", e: "O₂ has bond order 2; removing 1 e from a π* MO ⇒ (8 − 3)/2 = 2.5." },
      { q: "Which molecule is paramagnetic?", o: ["N₂", "O₂", "H₂", "F₂"], e: "O₂ has 2 unpaired electrons in its two π* MOs." },
      { q: "He₂ has bond order 0, so it is not stable.", e: "True – the 2 e in σ1s and the 2 e in σ*1s cancel out." },
      { q: "Compared with O₂, the O–O bond in the O₂²⁻ ion is:", o: ["Shorter and stronger", "Longer and weaker", "The same", "Absent"], e: "Bond order falls from 2 to 1 ⇒ the bond is longer and weaker." }
    ]
  };

  /* ===================== CHAPTER 24 – nhietdong ===================== */
  EN.lessons["nhietdong-1"] = {
    title: "Entropy & Gibbs free energy",
    lead: "Why does ice melt on its own at room temperature even though melting is endothermic? The answer: entropy.",
    body: `
<h2>1. Entropy S</h2>
<p><b>Entropy</b> measures how “spread out” energy and matter are – the number of microscopic arrangements W corresponding to the same macroscopic state: <b>S = k<sub>B</sub> ln W</b> (Boltzmann). S(gas) ≫ S(liquid) &gt; S(solid).</p>
<p>Δ<sub>r</sub>S &gt; 0 when a reaction produces more gas (CaCO₃ → CaO + CO₂), and on dissolving, melting and vaporisation.</p>
<div class="callout key"><b>The second law of thermodynamics</b>Every spontaneous process <b>increases the entropy of the universe</b> (system + surroundings): ΔS<sub>universe</sub> &gt; 0.</div>
<h2>2. Gibbs free energy</h2>
<div class="eq">ΔG = ΔH − TΔS &nbsp;&nbsp; (constant T and P)</div>
<p>ΔG &lt; 0: the process is <b>spontaneous</b>; ΔG = 0: equilibrium; ΔG &gt; 0: not spontaneous (the reverse process is spontaneous).</p>
<table><tr><th>ΔH</th><th>ΔS</th><th>Spontaneous when</th><th>Example</th></tr>
<tr><td>−</td><td>+</td><td>At all temperatures</td><td>Burning fuels</td></tr>
<tr><td>+</td><td>−</td><td>Never</td><td>3O₂ → 2O₃</td></tr>
<tr><td>−</td><td>−</td><td>At low temperature</td><td>Water freezing</td></tr>
<tr><td>+</td><td>+</td><td>At high temperature (T &gt; ΔH/ΔS)</td><td>Decomposing CaCO₃, ice melting</td></tr></table>
${w("gibbs", {})}
<h2>3. ΔG° and the equilibrium constant</h2>
<div class="eq">ΔG° = −RT ln K &nbsp;&nbsp;&nbsp; ΔG = ΔG° + RT ln Q</div>
<p>ΔG° = 0 ⇔ K = 1; every −5.7 kJ/mol of ΔG° (at 298 K) makes K 10 times larger.</p>
<div class="callout warn"><b>Thermodynamics ≠ kinetics</b>ΔG &lt; 0 only says a reaction <i>can</i> happen, not how <i>fast</i>. Diamond → graphite has ΔG° &lt; 0, yet diamonds are “forever” because the rate is incredibly slow.</div>`,
    key: ["Entropy measures dispersal; S = k ln W; gas ≫ liquid > solid.", "Second law: ΔS_universe > 0 for spontaneous processes.", "ΔG = ΔH − TΔS; ΔG < 0 is spontaneous.", "ΔG° = −RT ln K; thermodynamics says nothing about rate."],
    quiz: [
      { q: "CaCO₃ → CaO + CO₂ has ΔH° = +178 kJ and ΔS° = +161 J/K. The minimum temperature (K) for the reaction to be spontaneous (assuming ΔH, ΔS constant) is about:", e: "T > ΔH/ΔS = 178,000/161 ≈ 1106 K (≈ 833 °C)." },
      { q: "At 298 K, a reaction with ΔG° = −5.7 kJ/mol has an equilibrium constant K of about:", e: "K = e^(5700/(8.314 × 298)) = e^2.30 ≈ 10." },
      { q: "A reaction with ΔH < 0 and ΔS > 0 is:", o: ["Spontaneous at all temperatures", "Never spontaneous", "Spontaneous only at high temperature", "Spontaneous only at low temperature"], e: "ΔG = ΔH − TΔS is always negative." },
      { q: "A reaction with ΔG° < 0 is always fast.", e: "ΔG only tells the spontaneous direction; the rate depends on the activation energy." }
    ]
  };

  /* ===================== CHAPTER 25 – donghoc ===================== */
  EN.lessons["donghoc-1"] = {
    title: "Reaction order & the Arrhenius equation",
    lead: "The rule “10 °C hotter doubles the rate” isn't magic – it falls straight out of an exponential function.",
    body: `
<h2>1. The rate law</h2>
<div class="eq">v = k[A]<sup>m</sup>[B]<sup>n</sup> &nbsp;&nbsp; overall order = m + n</div>
<p>m and n are <b>determined experimentally</b> (initial-rates method) and need not equal the stoichiometric coefficients. Only for <b>elementary reactions</b> (single steps) does the order equal the molecularity.</p>
<h2>2. Integrated rate laws</h2>
<table><tr><th>Order</th><th>Equation</th><th>Straight-line plot</th><th>t<sub>½</sub></th></tr>
<tr><td>0</td><td>[A] = [A]₀ − kt</td><td>[A] vs t</td><td>[A]₀/(2k)</td></tr>
<tr><td>1</td><td>ln[A] = ln[A]₀ − kt</td><td>ln[A] vs t</td><td><b>ln2/k</b> (independent of [A]₀)</td></tr>
<tr><td>2</td><td>1/[A] = 1/[A]₀ + kt</td><td>1/[A] vs t</td><td>1/(k[A]₀)</td></tr></table>
<p>Radioactive decay is the classic example of first-order kinetics – see the Nuclear chemistry chapter.</p>
<h2>3. The Arrhenius equation</h2>
<div class="eq">k = A · e<sup>−E<sub>a</sub>/RT</sup> &nbsp;&nbsp;&nbsp; ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂)</div>
<p>The factor e<sup>−Ea/RT</sup> is exactly the fraction of molecules with energy ≥ E<sub>a</sub> in the Maxwell–Boltzmann distribution. Drag the slider to see how sensitive this area is to temperature:</p>
${w("maxwell", { T: 300, Ea: 50 })}
<h2>4. Reaction mechanisms</h2>
<p>An overall reaction usually consists of several <b>elementary steps</b>. The slowest step is the <b>rate-determining step</b>. <b>Intermediates</b> are formed and then used up; <b>catalysts</b> take part and are regenerated.</p>
${w("energy", { dH: -40, Ea: 90 })}`,
    key: ["v = k[A]^m[B]^n; orders are found experimentally.", "First order: ln[A] = ln[A]₀ − kt; t½ = ln2/k.", "Arrhenius: k = A·e^(−Ea/RT).", "The slowest step determines the rate."],
    quiz: [
      { q: "A first-order reaction has k = 0.0231 min⁻¹. Its half-life (min) is:", unit: "min", e: "t½ = 0.693/0.0231 = 30 min." },
      { q: "A reaction has Ea = 50 kJ/mol. Raising the temperature from 300 K to 310 K increases the rate constant by about how many times?", unit: "times", e: "ln(k₂/k₁) = 50,000/8.314 × (1/300 − 1/310) ≈ 0.647 ⇒ k₂/k₁ ≈ 1.91 – just as the van 't Hoff rule suggests (γ ≈ 2)." },
      { q: "For a first-order reaction, what percentage of the reactant remains after 3 half-lives?", e: "(1/2)³ = 1/8 = 12.5%." },
      { q: "Experiment: doubling [A] quadruples the rate; doubling [B] leaves it unchanged. The overall order is:", e: "Second order in A, zero order in B ⇒ overall order 2." },
      { q: "The reaction order always equals the sum of the reactants' stoichiometric coefficients.", e: "Only for elementary reactions; in general it must be found experimentally." }
    ]
  };

  /* ===================== CHAPTER 26 – nernst ===================== */
  EN.lessons["nernst-1"] = {
    title: "The Nernst equation & ΔG = −nFE",
    lead: "A battery doesn't “die” because it runs out of metal – it dies because the ion concentrations shift until the emf reaches zero.",
    body: `
<h2>1. The link with thermodynamics</h2>
<div class="eq">ΔG = −nFE &nbsp;&nbsp;&nbsp; ΔG° = −nFE° = −RT ln K</div>
<p>E &gt; 0 ⇔ ΔG &lt; 0 ⇔ the cell reaction is spontaneous. Zn–Cu cell: ΔG° = −2 × 96,485 × 1.10 ≈ −212 kJ/mol.</p>
<h2>2. The Nernst equation</h2>
<div class="eq">E = E° − (RT/nF) ln Q &nbsp;&nbsp;=&nbsp;&nbsp; E° − (0.0592/n) log Q &nbsp;(25 °C)</div>
<div class="ex"><b>Example:</b> Cell Zn | Zn²⁺ (0.010 M) ‖ Cu²⁺ (1.0 M) | Cu. Calculate E<sub>cell</sub>.
<details><summary>Show solution</summary><div>Zn + Cu²⁺ → Zn²⁺ + Cu; Q = [Zn²⁺]/[Cu²⁺] = 0.010.<br>E = 1.10 − (0.0592/2) × log(0.010) = 1.10 + 0.0592 ≈ <b>1.16 V</b>.</div></details></div>
${w("galvanic", { a: "Zn", b: "Cu" })}
<h2>3. Equilibrium constants from E°</h2>
<div class="eq">log K = nE° / 0.0592</div>
<p>Zn–Cu cell: log K = 2 × 1.10/0.0592 ≈ 37 ⇒ K ≈ 10³⁷ – the reaction goes essentially to completion.</p>
<div class="callout fun"><b>The pH meter</b>A glass electrode develops a potential that depends on [H⁺] according to the Nernst equation: about 59 mV per pH unit at 25 °C – that is how a pH meter works.</div>`,
    key: ["ΔG = −nFE; ΔG° = −nFE° = −RT ln K.", "Nernst: E = E° − (0.0592/n) log Q (25 °C).", "log K = nE°/0.0592.", "A cell is exhausted when E = 0 (Q = K)."],
    quiz: [
      { q: "Calculate E (V) for the cell Zn | Zn²⁺ (0.010 M) ‖ Cu²⁺ (1.0 M) | Cu (E° = 1.10 V, 25 °C):", e: "E = 1.10 − (0.0592/2) log 0.010 = 1.1592 ≈ 1.16 V." },
      { q: "ΔG° (kJ/mol) for the Zn–Cu cell (n = 2, E° = 1.10 V) is about:", e: "ΔG° = −2 × 96,485 × 1.10 = −212,267 J ≈ −212 kJ." },
      { q: "When a cell reaches equilibrium:", o: ["E = E°", "E = 0", "Q = 0", "ΔG° = 0"], e: "At equilibrium ΔG = 0 ⇒ E = 0 and Q = K." },
      { q: "Increasing [Cu²⁺] in a Zn–Cu cell increases its emf.", e: "True – Q = [Zn²⁺]/[Cu²⁺] falls ⇒ E rises." }
    ]
  };

  /* ===================== CHAPTER 27 – phoitri ===================== */
  EN.lessons["phoitri-1"] = {
    title: "Crystal field theory & the colours of complexes",
    lead: "Red ruby and green emerald owe their colours to the same ion: Cr³⁺. The difference lies in the “field” around it.",
    body: `
<h2>1. Splitting of the d levels</h2>
<p>In an octahedral complex, the ligands approach along the x, y and z axes. The two <b>e<sub>g</sub></b> orbitals (d<sub>z²</sub>, d<sub>x²−y²</sub>) point straight at the ligands ⇒ they are pushed up in energy; the three <b>t<sub>2g</sub></b> orbitals (d<sub>xy</sub>, d<sub>xz</sub>, d<sub>yz</sub>) lie between the axes ⇒ lower. The gap is called <b>Δ<sub>o</sub></b>.</p>
${w("orbital", { orb: "3d_z²" })}
<h2>2. The spectrochemical series</h2>
<div class="eq">I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; OH⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO</div>
<p>Strong-field ligands (CN⁻, CO) ⇒ large Δ<sub>o</sub> ⇒ electrons pair up in t<sub>2g</sub> first (<b>low spin</b>). Weak-field ligands ⇒ electrons occupy e<sub>g</sub> before pairing (<b>high spin</b>).</p>
<table><tr><th>Complex (d⁶)</th><th>Field</th><th>Configuration</th><th>Unpaired e</th><th>Magnetism</th></tr>
<tr><td>[Fe(H₂O)₆]²⁺</td><td>Weak</td><td>t<sub>2g</sub>⁴e<sub>g</sub>²</td><td>4</td><td>Paramagnetic</td></tr>
<tr><td>[Fe(CN)₆]⁴⁻</td><td>Strong</td><td>t<sub>2g</sub>⁶</td><td>0</td><td>Diamagnetic</td></tr></table>
<h2>3. Colour</h2>
<p>An electron absorbs a photon whose energy equals Δ<sub>o</sub> and jumps from t<sub>2g</sub> to e<sub>g</sub>. We see the <b>complementary colour</b> of the light absorbed: [Ti(H₂O)₆]³⁺ (d¹) absorbs green–yellow light (~500 nm), so it looks violet. d⁰ ions (Sc³⁺) and d¹⁰ ions (Zn²⁺) have no d–d transitions ⇒ usually colourless.</p>
<h2>4. Geometric isomerism</h2>
<p>The square-planar complex [PtCl₂(NH₃)₂] has two isomers: <b>cis</b> (cisplatin – an anticancer drug that binds to DNA) and <b>trans</b> (without the same activity).</p>`,
    key: ["Octahedral: d splits into t₂g (lower) and e_g (higher), separated by Δo.", "Spectrochemical series: I⁻ < … < H₂O < NH₃ < … < CN⁻ < CO.", "Strong field ⇒ low spin; weak field ⇒ high spin.", "Colour = complement of the light absorbed; d⁰ and d¹⁰ are usually colourless."],
    quiz: [
      { q: "How many unpaired electrons does the high-spin complex [CoF₆]³⁻ (Co³⁺ is d⁶) have?", e: "Weak field: t₂g⁴e_g² ⇒ 4 unpaired e." },
      { q: "Which ligand causes the largest splitting?", o: ["Cl⁻", "H₂O", "NH₃", "CN⁻"], e: "CN⁻ is near the end of the spectrochemical series." },
      { q: "Solutions of [Zn(H₂O)₆]²⁺ are colourless because:", o: ["Zn is not a metal", "Zn²⁺ is d¹⁰, so there are no d–d transitions", "Δo is zero", "The ligand is water"], e: "The d subshell is full, so no t₂g → e_g transition is possible." },
      { q: "A complex that absorbs red light looks red.", e: "We see the complementary colour of the light absorbed (absorbs red ⇒ looks blue-green)." }
    ]
  };

  /* ===================== CHAPTER 28 – cochehc ===================== */
  EN.lessons["cochehc-1"] = {
    title: "SN1, SN2 & electrophilic addition",
    lead: "The Markovnikov and Zaitsev rules you memorised at school all have very “physical” explanations at the level of mechanism.",
    body: `
<h2>1. Reagents</h2>
<ul><li><b>Nucleophiles</b> (Nu, “nucleus-loving”): electron-rich – OH⁻, CN⁻, NH₃, H₂O.</li>
<li><b>Electrophiles</b> (E⁺, “electron-loving”): electron-poor – H⁺, Br⁺, NO₂⁺, carbocations.</li></ul>
<h2>2. Carbocations</h2>
<p>Positively charged carbon ions, sp²-hybridised and planar. Stability: <b>tertiary &gt; secondary &gt; primary &gt; CH₃⁺</b> (alkyl groups donate electrons; hyperconjugation). This is the root of Markovnikov's rule: H⁺ adds so as to give the more stable carbocation.</p>
<h2>3. Nucleophilic substitution</h2>
<table><tr><th></th><th>S<sub>N</sub>2</th><th>S<sub>N</sub>1</th></tr>
<tr><td>Number of steps</td><td>1 (concerted)</td><td>2 (via a carbocation)</td></tr>
<tr><td>Rate law</td><td>v = k[RX][Nu]</td><td>v = k[RX]</td></tr>
<tr><td>Favoured for</td><td>CH₃X, primary</td><td>Tertiary</td></tr>
<tr><td>Stereochemistry</td><td>Inversion of configuration (Walden)</td><td>Racemisation</td></tr>
<tr><td>Solvent</td><td>Polar aprotic</td><td>Polar protic</td></tr></table>
<p>Competing with substitution is <b>elimination</b>: E2 (one step, strong base) and E1 (via a carbocation), usually giving the Zaitsev product.</p>
<h2>4. Electrophilic addition to alkenes</h2>
<div class="eq left">CH₂=CH–CH₃ + H⁺ → CH₃–C⁺H–CH₃ (secondary carbocation, more stable than primary)<br>CH₃–C⁺H–CH₃ + Br⁻ → CH₃–CHBr–CH₃</div>
${w("energy", { dH: -30, Ea: 70 })}
<div class="callout tip"><b>Curly arrows</b>In mechanisms, a curly arrow shows the movement of <b>one pair of electrons</b>: the tail starts where the electrons come from (a lone pair or a bond), the head points to where they go.</div>`,
    key: ["Nucleophiles are electron-rich; electrophiles are electron-poor.", "Carbocations: tertiary > secondary > primary > CH₃⁺ ⇒ explains Markovnikov.", "SN2: 1 step, v = k[RX][Nu], inversion; SN1: via a carbocation, v = k[RX], racemisation.", "E1/E2 compete with substitution and give Zaitsev products."],
    quiz: [
      { q: "Which reagent is a nucleophile?", o: ["H⁺", "NO₂⁺", "OH⁻", "BF₃"], e: "OH⁻ is electron-rich, with lone pairs." },
      { q: "Which halide reacts fastest by SN1?", o: ["CH₃Br", "CH₃CH₂Br", "(CH₃)₂CHBr", "(CH₃)₃CBr"], e: "It forms the most stable, tertiary carbocation." },
      { q: "The rate of an SN2 reaction depends only on the concentration of the halide.", e: "SN2 is second order: v = k[RX][Nu]. The description fits SN1." },
      { q: "A carbocation is:", o: ["Tetrahedral, sp³", "Planar, sp²", "Linear, sp", "Trigonal pyramidal"], e: "The positively charged carbon has 3 bonds, is sp²-hybridised and planar." }
    ]
  };

  EN.lessons["cochehc-2"] = {
    title: "Optical isomerism & chirality",
    lead: "Your two hands are mirror images, yet they cannot be superimposed. Many molecules are the same.",
    body: `
<h2>1. Chirality</h2>
<p>A <b>chiral</b> molecule cannot be superimposed on its mirror image. The most common cause: a <b>stereocentre</b> (asymmetric carbon) – a C atom bonded to <b>4 different groups</b>.</p>
${w("mol3d", { ids: ["alanine", "glycine", "glucose"] }, "Alanine has a stereocentre (H, CH₃, NH₂, COOH); glycine does not (2 H atoms)")}
<h2>2. Enantiomers</h2>
<ul>
<li>Two isomers that are mirror images of each other. Their physical properties are identical except that they <b>rotate plane-polarised light</b> (equally, in opposite directions).</li>
<li>Named by the Cahn–Ingold–Prelog rules: <b>R</b> / <b>S</b>. A 1 : 1 mixture is <b>racemic</b> and does not rotate polarised light.</li>
<li>A molecule with n stereocentres has at most 2ⁿ stereoisomers.</li>
</ul>
<div class="callout warn"><b>The lesson of thalidomide</b>In the 1950s–1960s thalidomide was sold as a sedative for pregnant women. One enantiomer is a sedative, the other causes birth defects – and the two interconvert in the body. More than 10,000 children were affected. Since then, testing each enantiomer separately has been mandatory.</div>
<div class="callout fun"><b>Life is chiral</b>Almost all amino acids in proteins are the L form, and the sugar in DNA is the D form. Enzymes tell enantiomers apart the way a right-hand glove only fits a right hand.</div>`,
    key: ["Chiral: not superimposable on its mirror image; usually due to a stereocentre (4 different groups).", "Enantiomers: identical physical properties, rotate polarised light in opposite directions.", "R/S labels; racemic mixture 1 : 1.", "n stereocentres ⇒ at most 2ⁿ stereoisomers."],
    quiz: [
      { q: "Which compound has a stereocentre?", o: ["Propan-2-ol", "Butan-2-ol", "Ethanol", "Glycine"], e: "C2 of butan-2-ol is bonded to H, OH, CH₃ and C₂H₅ – four different groups." },
      { q: "Open-chain glucose has 4 stereocentres. The maximum number of stereoisomers is:", e: "2⁴ = 16 (glucose is one of them)." },
      { q: "Two enantiomers have different melting points.", e: "Enantiomers have identical physical properties (except in their interaction with polarised light and chiral environments)." }
    ]
  };

  /* ===================== CHAPTER 29 – phohoc ===================== */
  EN.lessons["phohoc-1"] = {
    title: "IR, MS, NMR & UV-Vis",
    lead: "Modern chemists rarely “taste” an unknown substance. They shine light on it, smash it, put it in a magnet – and read its structure from the spectra.",
    body: `
<h2>1. Infrared (IR) spectroscopy – identifying functional groups</h2>
<p>Vibrating bonds absorb IR radiation at characteristic wavenumbers (cm⁻¹):</p>
<table><tr><th>Bond</th><th>Wavenumber (cm⁻¹)</th><th>Appearance</th></tr>
<tr><td>O–H alcohol</td><td>3200 – 3550</td><td>Broad, strong</td></tr>
<tr><td>O–H carboxylic acid</td><td>2500 – 3300</td><td>Very broad</td></tr>
<tr><td>N–H</td><td>3300 – 3500</td><td>Medium</td></tr>
<tr><td>C–H</td><td>2850 – 3100</td><td></td></tr>
<tr><td>C=O</td><td>1650 – 1750</td><td>Strong, sharp – the easiest to spot</td></tr></table>
<h2>2. Mass spectrometry (MS) – weighing molecules</h2>
<p>Molecules are ionised and broken into fragments; the instrument records their m/z ratios. The <b>molecular-ion peak M⁺</b> gives the molar mass. Isotopes leave fingerprints: a compound with 1 Cl gives an M : M+2 pair ≈ 3 : 1; with 1 Br ≈ 1 : 1.</p>
<h2>3. ¹H nuclear magnetic resonance (NMR) – a map of the hydrogens</h2>
<ul>
<li><b>Number of signals</b> = number of non-equivalent H environments.</li>
<li><b>Chemical shift δ</b> (ppm): H near electronegative atoms / electron-withdrawing groups have larger δ (CH₃–C ~0.9; CH₃–O ~3.3; benzene ring H ~7; CHO ~9–10; COOH ~11–12).</li>
<li>The <b>integral</b> is proportional to the number of H. <b>Splitting</b> follows the n + 1 rule (n = number of neighbouring H).</li>
</ul>
${w("mol3d", { ids: ["ethanol", "acetone", "ethylacetate", "caffeine"] }, "Ethanol: 3 ¹H signals (CH₃ triplet, CH₂ quartet, OH) – in the ratio 3 : 2 : 1")}
<h2>4. UV-Vis & the Beer–Lambert law</h2>
<div class="eq">A = ε · b · c</div>
<p>(A: absorbance; ε: molar absorption coefficient, L·mol⁻¹·cm⁻¹; b: cuvette path length, cm; c: concentration, M.) Used to measure the concentration of coloured substances or those with conjugated double bonds.</p>
<div class="callout fun"><b>MRI in hospitals</b>Magnetic resonance imaging (MRI) is simply NMR of the ¹H nuclei in the body's water and fat.</div>`,
    key: ["IR: functional groups (C=O ~1700 cm⁻¹, broad O–H ~3300 cm⁻¹).", "MS: the M⁺ peak gives the molar mass; Cl (3 : 1), Br (1 : 1).", "¹H NMR: number of signals, δ, integration, n + 1 splitting.", "Beer–Lambert: A = εbc."],
    quiz: [
      { q: "A strong, sharp IR peak at about 1715 cm⁻¹ indicates a:", o: ["O–H", "C=O", "C–H", "N–H"], e: "C=O stretching absorbs strongly at 1650–1750 cm⁻¹." },
      { q: "How many signals are there in the ¹H NMR spectrum of acetone (CH₃COCH₃)?", e: "The two CH₃ groups are equivalent ⇒ 1 signal." },
      { q: "A solution has A = 0.50, ε = 5000 L·mol⁻¹·cm⁻¹ and b = 1 cm. Its concentration (M) is:", e: "c = A/(εb) = 0.5/5000 = 1.0 × 10⁻⁴ M." },
      { q: "A mass spectrum shows M and M+2 peaks of about equal height. The compound may contain:", o: ["1 Cl atom", "1 Br atom", "1 N atom", "1 O atom"], e: "⁷⁹Br and ⁸¹Br have nearly equal abundances (~1 : 1)." }
    ]
  };

  /* ===================== CHAPTER 30 – hatnhan ===================== */
  EN.lessons["hatnhan-1"] = {
    title: "Radioactivity & half-life",
    lead: "Nuclei are not unchanging. Some break apart on their own – so regularly that they can serve as clocks for thousands of years.",
    body: `
<h2>1. Types of radiation</h2>
<table><tr><th>Type</th><th>Nature</th><th>Change in nucleus</th><th>Penetrating power</th></tr>
<tr><td>α</td><td>⁴He nucleus (+2)</td><td>A − 4, Z − 2</td><td>Weak – stopped by paper</td></tr>
<tr><td>β⁻</td><td>Electron (n → p + e⁻ + ν̄)</td><td>A unchanged, Z + 1</td><td>Medium – a few mm of aluminium</td></tr>
<tr><td>β⁺</td><td>Positron (p → n + e⁺ + ν)</td><td>A unchanged, Z − 1</td><td>Medium</td></tr>
<tr><td>γ</td><td>High-energy photon</td><td>A and Z unchanged</td><td>Strong – needs lead or thick concrete</td></tr></table>
<div class="eq left">²³⁸U → ²³⁴Th + ⁴He &nbsp;&nbsp; ¹⁴C → ¹⁴N + e⁻ &nbsp;&nbsp; (mass number A and charge Z are conserved)</div>
${w("periodic", { mode: "radio", compact: true })}
<h2>2. Half-life</h2>
<p>Radioactive decay follows first-order kinetics: N = N₀·(½)<sup>t/t½</sup>. In each half-life, half of the remaining nuclei decay – <b>regardless</b> of temperature, pressure or chemical state.</p>
${w("halflife", {})}
<h2>3. Applications</h2>
<ul>
<li><b>Carbon-14 dating</b> (t½ = 5730 years): living things keep the same ¹⁴C/¹²C ratio as the atmosphere; after death, ¹⁴C steadily decreases. Useful back to about 50,000 years.</li>
<li><b>Medicine</b>: I-131 (t½ ≈ 8 days) for thyroid treatment; Tc-99m (t½ ≈ 6 hours) for scintigraphy; F-18 (t½ ≈ 110 minutes) for PET scans.</li>
<li><b>Energy</b>: fission ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n (~200 MeV) in nuclear power stations; fusion ²H + ³H → ⁴He + n (17.6 MeV) – the Sun's energy source. The energy comes from the mass defect: E = Δm·c².</li>
</ul>`,
    key: ["α: A − 4, Z − 2; β⁻: Z + 1; γ: A and Z unchanged. Penetration α < β < γ.", "N = N₀(½)^(t/t½); independent of chemical conditions.", "C-14 (5730 years) dates biological samples.", "Fission and fusion release energy E = Δmc²."],
    quiz: [
      { q: "An ancient piece of wood has 25% of the ¹⁴C of fresh wood. Its age (years) is:", unit: "years", e: "25% = (½)² ⇒ 2 half-lives = 2 × 5730 = 11,460 years." },
      { q: "After 24 days, what percentage of I-131 (t½ = 8 days) remains?", e: "24/8 = 3 half-lives ⇒ (½)³ = 12.5%." },
      { q: "²²⁶Ra undergoes α decay. The daughter nucleus has a mass number of:", e: "A − 4 = 222 (it is ²²²Rn)." },
      { q: "Which radiation is the most penetrating?", o: ["α", "β⁻", "β⁺", "γ"], e: "γ rays are uncharged, high-energy photons." },
      { q: "Heating a radioactive sample shortens its half-life.", e: "Half-life is a property of the nucleus and doesn't depend on temperature or chemical bonding." }
    ]
  };

  /* ===================== CHAPTER 31 – vocung ===================== */
  EN.lessons["vocung-1"] = {
    title: "The frontiers of modern chemistry",
    lead: "You've travelled from “what is a substance?” to quantum mechanics. This isn't the end – it's where research begins.",
    body: `
<h2>1. Green chemistry</h2>
<p>Designing chemical processes that minimise waste, toxic substances and energy use (Anastas & Warner's 12 principles). An important measure is <b>atom economy</b>:</p>
<div class="eq">AE = M(desired product) / Σ M(reactants) × 100%</div>
<p>Addition reactions (CH₂=CH₂ + H₂O → C₂H₅OH) have AE = 100%; substitutions and eliminations always produce by-products, so AE &lt; 100%.</p>
<h2>2. New materials</h2>
<ul>
<li><b>Fullerene C₆₀</b> (Nobel 1996), <b>graphene</b> – a single layer of carbon atoms (Nobel Prize in Physics 2010), carbon nanotubes.</li>
<li><b>Quantum dots</b> (Nobel 2023): semiconductor nanocrystals whose colour depends on their size – used in QLED screens.</li>
<li><b>Metal–organic frameworks (MOFs)</b> (Nobel 2025): porous “molecular sponges” that can capture CO₂ or harvest water from desert air.</li>
</ul>
<h2>3. Biochemistry & the chemistry of life</h2>
<ul>
<li><b>Click chemistry</b> and bioorthogonal chemistry (Nobel 2022): joining molecules quickly and cleanly, even inside living cells.</li>
<li><b>CRISPR-Cas9</b> (Nobel 2020): molecular “gene scissors”.</li>
<li><b>Computational protein design and structure prediction</b> with AI (Nobel 2024).</li>
</ul>
${w("mol3d", { ids: ["caffeine", "aspirin", "glucose", "naphthalene"] })}
<h2>4. Computational chemistry</h2>
<p>Approximately solving the Schrödinger equation for molecules (Hartree–Fock, DFT – Nobel 1998) and simulating molecular dynamics (Nobel 2013). The 3D molecules in this app were generated with exactly such methods (ETKDG + the MMFF94 force field).</p>
<div class="callout key"><b>Where next?</b>Analytical · Physical · Inorganic · Organic · Biochemistry · Polymers & materials · Environmental · Medicinal · Computational chemistry. Each direction is its own “infinity”.</div>`,
    key: ["Green chemistry: less waste; AE = M(desired product)/ΣM(reactants) × 100%.", "New materials: fullerenes, graphene, quantum dots, MOFs.", "Modern biochemistry: click chemistry, CRISPR, protein design.", "Computational chemistry: DFT, molecular dynamics."],
    quiz: [
      { q: "The atom economy of CH₂=CH₂ + H₂O → C₂H₅OH is:", e: "An addition reaction: every reactant atom ends up in the product." },
      { q: "Calculate the AE (%) of CaCO₃ → CaO + CO₂ if the desired product is CaO (M: 100; 56):", e: "AE = 56/100 × 100% = 56%." },
      { q: "The colour of a quantum dot depends mainly on:", o: ["Particle size", "Room temperature", "The solvent's molar mass", "Atmospheric pressure"], e: "The smaller the particle, the larger the energy gap ⇒ it emits shorter-wavelength light." },
      { q: "Graphene is a single layer of carbon atoms arranged in a hexagonal lattice.", e: "True – first isolated in 2004 using sticky tape." }
    ]
  };
})();
