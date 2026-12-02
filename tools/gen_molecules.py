"""Sinh toạ độ 3D cho thư viện phân tử (js/data/molecules.js) bằng RDKit.
Chạy: pip install rdkit && python3 tools/gen_molecules.py
"""
import json, os
from rdkit import Chem
from rdkit.Chem import AllChem

# (id, SMILES, tên hiển thị, công thức, nhóm, ghi chú)
MOLS = [
    ("h2", "[H][H]", "Hydrogen (hiđro)", "H₂", "Vô cơ đơn giản", "Liên kết cộng hoá trị đơn giữa hai nguyên tử H; độ dài ≈ 74 pm."),
    ("o2", "O=O", "Oxygen (oxi)", "O₂", "Vô cơ đơn giản", "Liên kết đôi O=O (σ + π)."),
    ("n2", "N#N", "Nitrogen (nitơ)", "N₂", "Vô cơ đơn giản", "Liên kết ba N≡N rất bền (945 kJ/mol) nên N₂ khá trơ ở nhiệt độ thường."),
    ("hcl", "Cl", "Hydrogen chloride", "HCl", "Vô cơ đơn giản", "Liên kết cộng hoá trị phân cực: Cl hút cặp electron mạnh hơn H."),
    ("h2o", "O", "Nước", "H₂O", "Vô cơ đơn giản", "Dạng góc (bent), góc H–O–H ≈ 104,5° do 2 cặp electron tự do trên O đẩy mạnh."),
    ("co2", "O=C=O", "Carbon dioxide", "CO₂", "Vô cơ đơn giản", "Thẳng hàng (180°). Liên kết C=O phân cực nhưng phân tử không phân cực vì đối xứng."),
    ("nh3", "N", "Ammonia (amoniac)", "NH₃", "Vô cơ đơn giản", "Chóp tam giác, góc ≈ 107° do 1 cặp electron tự do trên N."),
    ("ch4", "C", "Methane (metan)", "CH₄", "Hydrocarbon", "Tứ diện đều, góc 109,5°. C lai hoá sp³."),
    ("h2o2", "OO", "Hydrogen peroxide", "H₂O₂", "Vô cơ đơn giản", "Có liên kết O–O; cấu trúc không phẳng (dạng 'cuốn sách mở')."),
    ("hcn", "C#N", "Hydrogen cyanide", "HCN", "Vô cơ đơn giản", "Thẳng hàng; có liên kết ba C≡N."),
    ("so2", "O=S=O", "Sulfur dioxide", "SO₂", "Vô cơ đơn giản", "Dạng góc (≈119°) do 1 cặp electron tự do trên S."),
    ("h2so4", "OS(=O)(=O)O", "Sulfuric acid", "H₂SO₄", "Acid", "S ở trung tâm tứ diện; acid mạnh 2 nấc."),
    ("hno3", "O[N+](=O)[O-]", "Nitric acid", "HNO₃", "Acid", "N trung tâm phẳng tam giác; acid mạnh, tính oxi hoá mạnh."),
    ("nh4", "[NH4+]", "Ion ammonium", "NH₄⁺", "Ion", "Tứ diện đều – giống CH₄ nhưng mang điện tích +1 (có 1 liên kết cho – nhận)."),
    ("h3o", "[OH3+]", "Ion hydronium", "H₃O⁺", "Ion", "Chóp tam giác; dạng tồn tại của H⁺ trong nước."),
    ("ccl4", "ClC(Cl)(Cl)Cl", "Carbon tetrachloride", "CCl₄", "Dẫn xuất halogen", "Tứ diện đều, không phân cực."),
    ("chcl3", "ClC(Cl)Cl", "Chloroform", "CHCl₃", "Dẫn xuất halogen", "Tứ diện lệch, phân tử phân cực."),
    ("c2h6", "CC", "Ethane (etan)", "C₂H₆", "Hydrocarbon", "Alkane: hai C sp³, quay tự do quanh liên kết đơn C–C."),
    ("c2h4", "C=C", "Ethene (etilen)", "C₂H₄", "Hydrocarbon", "Alkene: phân tử phẳng, góc ≈ 120°, C lai hoá sp². Liên kết π không cho quay tự do."),
    ("c2h2", "C#C", "Ethyne (axetilen)", "C₂H₂", "Hydrocarbon", "Alkyne: thẳng hàng 180°, C lai hoá sp."),
    ("c3h8", "CCC", "Propane", "C₃H₈", "Hydrocarbon", "Mạch carbon dạng zig-zag."),
    ("c4h10", "CCCC", "Butane", "C₄H₁₀", "Hydrocarbon", "Có đồng phân mạch nhánh là isobutane (2-methylpropane)."),
    ("isobutane", "CC(C)C", "2-Methylpropane (isobutane)", "C₄H₁₀", "Hydrocarbon", "Đồng phân mạch nhánh của butane – cùng công thức phân tử, khác cấu tạo."),
    ("cyclohexane", "C1CCCCC1", "Cyclohexane", "C₆H₁₂", "Hydrocarbon", "Cấu dạng ghế (chair) – không có sức căng vòng."),
    ("benzene", "c1ccccc1", "Benzene", "C₆H₆", "Hydrocarbon", "Vòng phẳng 6 cạnh, hệ 6 electron π liên hợp (thơm)."),
    ("toluene", "Cc1ccccc1", "Toluene", "C₇H₈", "Hydrocarbon", "Methylbenzene – dung môi phổ biến."),
    ("naphthalene", "c1ccc2ccccc2c1", "Naphthalene", "C₁₀H₈", "Hydrocarbon", "Hai vòng benzene ngưng tụ (băng phiến)."),
    ("ch3cl", "CCl", "Chloromethane", "CH₃Cl", "Dẫn xuất halogen", "Dẫn xuất halogen đơn giản nhất."),
    ("vinylcl", "C=CCl", "Vinyl chloride", "C₂H₃Cl", "Dẫn xuất halogen", "Monomer để trùng hợp PVC."),
    ("methanol", "CO", "Methanol", "CH₃OH", "Alcohol", "Alcohol đơn giản nhất; rất độc."),
    ("ethanol", "CCO", "Ethanol", "C₂H₅OH", "Alcohol", "Nhóm –OH tạo liên kết hydrogen nên ethanol tan vô hạn trong nước."),
    ("glycol", "OCCO", "Ethylene glycol", "C₂H₆O₂", "Alcohol", "Alcohol 2 chức – dùng làm chất chống đông."),
    ("glycerol", "OCC(O)CO", "Glycerol", "C₃H₈O₃", "Alcohol", "Alcohol 3 chức; hoà tan Cu(OH)₂ tạo dung dịch xanh lam."),
    ("phenol", "Oc1ccccc1", "Phenol", "C₆H₅OH", "Phenol", "–OH gắn trực tiếp vào vòng benzene; có tính acid yếu."),
    ("hcho", "C=O", "Formaldehyde (methanal)", "HCHO", "Carbonyl", "Aldehyde đơn giản nhất; dung dịch 37–40% gọi là formalin."),
    ("ch3cho", "CC=O", "Acetaldehyde (ethanal)", "CH₃CHO", "Carbonyl", "Nhóm –CHO phẳng tam giác."),
    ("acetone", "CC(C)=O", "Acetone (propanone)", "CH₃COCH₃", "Carbonyl", "Ketone đơn giản nhất; dung môi tẩy sơn móng tay."),
    ("hcooh", "OC=O", "Formic acid (methanoic acid)", "HCOOH", "Carboxylic acid", "Có trong nọc kiến; vừa có nhóm –COOH vừa có tính chất aldehyde."),
    ("ch3cooh", "CC(=O)O", "Acetic acid (ethanoic acid)", "CH₃COOH", "Carboxylic acid", "Thành phần chính của giấm ăn (2–5%)."),
    ("ethylacetate", "CCOC(C)=O", "Ethyl acetate", "CH₃COOC₂H₅", "Ester", "Ester có mùi thơm trái cây; tạo từ acetic acid + ethanol."),
    ("methylamine", "CN", "Methylamine", "CH₃NH₂", "Amine", "Amine bậc một, có tính base (mùi tanh cá)."),
    ("aniline", "Nc1ccccc1", "Aniline", "C₆H₅NH₂", "Amine", "Amine thơm; base rất yếu, không làm quỳ tím đổi màu."),
    ("urea", "NC(N)=O", "Urea", "(NH₂)₂CO", "Hợp chất khác", "Phân đạm hàm lượng N cao (~46%); hợp chất hữu cơ đầu tiên được tổng hợp (Wöhler, 1828)."),
    ("glycine", "NCC(=O)O", "Glycine", "H₂NCH₂COOH", "Amino acid", "Amino acid đơn giản nhất, không có carbon bất đối."),
    ("alanine", "C[C@@H](N)C(=O)O", "Alanine", "C₃H₇NO₂", "Amino acid", "Có 1 carbon bất đối (chiral) – dạng L có trong protein."),
    ("glucose", "OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O", "β-D-Glucose", "C₆H₁₂O₆", "Carbohydrate", "Dạng vòng 6 cạnh (pyranose) cấu dạng ghế; mọi nhóm –OH ở vị trí equatorial nên rất bền."),
    ("aspirin", "CC(=O)Oc1ccccc1C(=O)O", "Aspirin", "C₉H₈O₄", "Hợp chất khác", "Acetylsalicylic acid – vừa có nhóm ester vừa có nhóm –COOH."),
    ("caffeine", "Cn1cnc2c1c(=O)n(C)c(=O)n2C", "Caffeine", "C₈H₁₀N₄O₂", "Hợp chất khác", "Alkaloid trong cà phê, trà; khung purine."),
]

def build(mid, smi):
    m = Chem.MolFromSmiles(smi)
    m = Chem.AddHs(m)
    params = AllChem.ETKDGv3(); params.randomSeed = 42
    if AllChem.EmbedMolecule(m, params) != 0:
        AllChem.EmbedMolecule(m, randomSeed=7)
    if m.GetNumAtoms() > 1:
        try:
            AllChem.MMFFOptimizeMolecule(m, maxIters=2000)
        except Exception:
            AllChem.UFFOptimizeMolecule(m)
    Chem.Kekulize(m, clearAromaticFlags=True)
    conf = m.GetConformer()
    pts = [conf.GetAtomPosition(i) for i in range(m.GetNumAtoms())]
    cx = sum(p.x for p in pts)/len(pts); cy = sum(p.y for p in pts)/len(pts); cz = sum(p.z for p in pts)/len(pts)
    atoms = [[a.GetSymbol(), round(pts[i].x-cx,3), round(pts[i].y-cy,3), round(pts[i].z-cz,3)] for i,a in enumerate(m.GetAtoms())]
    bonds = []
    for b in m.GetBonds():
        o = {Chem.BondType.SINGLE:1, Chem.BondType.DOUBLE:2, Chem.BondType.TRIPLE:3}.get(b.GetBondType(), 1)
        bonds.append([b.GetBeginAtomIdx(), b.GetEndAtomIdx(), o])
    return atoms, bonds

import math

def bent(center, outer, angle_deg, length):
    """Phân tử dạng góc X–A–X với góc & độ dài liên kết thực nghiệm."""
    h = math.radians(angle_deg) / 2
    x, y = length * math.sin(h), length * math.cos(h)
    cy = y / 3  # đặt trọng tâm gần gốc toạ độ
    return [[center, 0.0, round(cy, 3), 0.0], [outer, round(-x, 3), round(cy - y, 3), 0.0], [outer, round(x, 3), round(cy - y, 3), 0.0]]

def pyramid(center, outer, angle_deg, length):
    """Chóp tam giác AX3 với góc X–A–X cho trước."""
    t = math.radians(angle_deg)
    # bán kính đường tròn đáy r, chiều cao h thoả: |Xi - Xj| = 2 r sin60 = 2 L sin(t/2)
    r = 2 * length * math.sin(t / 2) / math.sqrt(3)
    hgt = math.sqrt(max(length * length - r * r, 0))
    atoms = [[center, 0.0, round(hgt * 0.75, 3), 0.0]]
    for k in range(3):
        a = 2 * math.pi * k / 3
        atoms.append([outer, round(r * math.cos(a), 3), round(-hgt * 0.25, 3), round(r * math.sin(a), 3)])
    return atoms

# Hình học thực nghiệm cho vài phân tử nhỏ (chính xác hơn trường lực)
OVERRIDE = {
    "h2o": (bent("O", "H", 104.5, 0.958), [[0, 1, 1], [0, 2, 1]]),
    "so2": (bent("S", "O", 119.5, 1.431), [[0, 1, 2], [0, 2, 2]]),
    "nh3": (pyramid("N", "H", 106.7, 1.012), [[0, 1, 1], [0, 2, 1], [0, 3, 1]]),
}

out = []
for mid, smi, name, formula, cat, note in MOLS:
    atoms, bonds = OVERRIDE[mid] if mid in OVERRIDE else build(mid, smi)
    out.append({"id": mid, "name": name, "formula": formula, "cat": cat, "note": note, "atoms": atoms, "bonds": bonds})

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
path = os.path.join(root, "js", "data", "molecules.js")
with open(path, "w", encoding="utf-8") as f:
    f.write("/* Sinh tự động bởi tools/gen_molecules.py (RDKit ETKDG + MMFF94). Không sửa tay. */\n")
    f.write("window.Chem = window.Chem || {};\nwindow.Chem.MOLECULES = ")
    f.write(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    f.write(";\n")
print("wrote", path, len(out), "molecules", os.path.getsize(path), "bytes")
