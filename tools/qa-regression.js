/* Regression tests for QA-01/02/03; no dependencies. Run: node tools/qa-regression.js */
const { readFileSync } = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const load = (p,w) => new Function("window",readFileSync(path.join(__dirname,"..",p),"utf8"))(w);

function runQA(load, assert) {
  const lang = { value: "vi" };
  const w = { Chem: { L: (vi,en) => lang.value==="en"?en:vi, isEN:()=>lang.value==="en", lang:()=>lang.value, CPK:{} } };
  load("js/data/elements.js",w);
  load("js/core/ui.js",w);
  const C = w.Chem;
  let passed=0;
  function check(v,msg){assert(v,msg);passed++;}
  function rejects(fn){try{fn();return false}catch{return true}}
  // Minimal DOM stand-in: run the same W.molar handlers, not a real browser.
  function h(sel,a={},kids=[]){
    const node={sel,children:[...kids],style:{},value:"",disabled:false,textContent:"",innerHTML:"",attrs:{},handlers:{},
      appendChild(x){this.children.push(x);return x},
      addEventListener(e,fn){this.handlers[e]=fn},
      setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},
      fire(e){this.handlers[e]?.({target:this})}};
    Object.assign(node,a); if(a.on)Object.assign(node.handlers,a.on);return node;
  }
  C.ui.h=h; load("js/widgets/reactions.js",w);
  for(const s of ["H0","NaCl0","Ca(OH)0","CuSO4·0H2O","H999999999999999999999","H2O·","()","Xx"])check(rejects(()=>C.ui.parseFormula(s)),"reject "+s);
  for(const [s,m] of [["H2O",18.015],["CuSO4·5H2O",249.677],["NaCl",58.44],["Ca(OH)2",74.092]])check(Math.abs(C.ui.molarMass(C.ui.parseFormula(s).counts)-m)<.02,"mass "+s);
  for(const s of ["H2 + O2 -> H2O +","+ H2 + O2 -> H2O","H2 ++ O2 -> H2O","H2 -> H2O","0H2 + O2 -> H2O"])check(rejects(()=>C.balance(s)),"reject equation "+s);
  for(const [s,exp] of [["H2 + O2 -> H2O","2,1,2"],["Na^+ + Cl^- -> NaCl","1,1,1"],["2H2 + O2 -> 2H2O","2,1,2"],["Fe + O2 -> Fe3O4","3,2,1"],["CuSO4.5H2O -> CuSO4 + H2O","1,1,5"]]){const r=C.balance(s);check(r.left.concat(r.right).map(x=>x.c).join(",")===exp,"balance "+s);}
  function render(){let root=h("div"); C.W.molar(root,{f:"H2O"});let all=[]; (function walk(n){if(n&&typeof n==="object"){all.push(n);n.children?.forEach(walk)}})(root); return {formula:all.find(n=>n.sel==="input.inp.mono"), fields:all.filter(n=>n.sel==="input.inp"), error:all.find(n=>n.role==="status")};}
  let t=render();const [m,n,N,V]=t.fields;
  check(m.value==="18,015"&&n.value==="1","initial conversion");
  for(const target of [m,n,N,V]){target.value="-1";target.fire("input");check(t.fields.every(x=>x===target||x.value==="")&&target.attrs["aria-invalid"]==="true"&&t.error.textContent.length>0,"reject negative "+t.fields.indexOf(target));}
  n.value="2";n.fire("input");check(m.value==="36,03"&&V.value==="49,58"&&t.error.textContent==="","recover valid");
  n.value="0";n.fire("input");check(m.value==="0"&&V.value==="0","zero amount allowed");
  n.value="1abc";n.fire("input");check(m.value===""&&n.attrs["aria-invalid"]==="true","reject malformed amount");
  t.formula.value="H0";t.formula.fire("input");check(t.fields.every(x=>x.disabled&&x.value===""),"invalid formula clears and disables conversions");
  t.formula.value="NaCl";t.formula.fire("input");check(t.fields.every(x=>!x.disabled)&&m.value==="58,44","valid formula re-enables conversions");
  lang.value="en";t=render();t.fields[1].value="-1";t.fields[1].fire("input");check(/non-negative/.test(t.error.textContent),"English validation feedback");
  return passed;
}

console.log("QA assertions passed:",runQA(load,(v,m)=>assert.ok(v,m)));
