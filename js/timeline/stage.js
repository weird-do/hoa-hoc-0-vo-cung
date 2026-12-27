(function () {
  var Chem = window.Chem, TL = Chem.Timeline;
  var EDGE = .04;

  TL.still = function () { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };

  TL.mount = function (box, name, focus) {
    var k = TL.build(name), el = document.createElement("div"), html = "";
    el.className = "tl-scene";
    k.layers.forEach(function (l) {
      html += '<svg class="tl-ly ' + l[2] + '" style="--d:' + l[0] + '" viewBox="0 0 2200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + l[1] + "</svg>";
    });
    el.innerHTML = '<svg class="tl-defs" width="0" height="0" aria-hidden="true"><defs>' + k.defs + "</defs></svg>" + html;
    box.appendChild(el);
    var lives = k.lives.map(function (l) { return [el.querySelector("#" + l[0]), l[1]]; }), svgs = el.querySelectorAll(".tl-ly");
    return {
      el: el,
      tick: function (t) { for (var i = 0; i < lives.length; i++) lives[i][1](lives[i][0], t); },
      look: function (px) { el.style.setProperty("--px", px.toFixed(2)); },
      fit: function (w, h, anchor) {
        var vw = Math.min(TL.W + 200, TL.H * w / h), x = focus - vw * anchor;
        x = Math.max(-100, Math.min(TL.W + 100 - vw, x));
        var ex = vw * EDGE;
        for (var i = 0; i < svgs.length; i++) svgs[i].setAttribute("viewBox", TL.r1(x - ex) + " 0 " + TL.r1(vw + ex * 2) + " " + TL.H);
      }
    };
  };
})();
