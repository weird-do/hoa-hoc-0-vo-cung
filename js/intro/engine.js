(function () {
  var I = window.Chem.intro, TAU = Math.PI * 2;
  var AT = I.times = { bang: 2, atoms: 6.1, stars: 10, giant: 13.4, nova: 15.6, dust: 17.7, swirl: 20.7, sun: 23, earth: 25, close: 27, end: 29.6 };
  var ORBIT = 3.5, SIZE = .42, IGNITE = 4.05;

  function ss(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function mix(a, b, p) { return a + (b - a) * p; }
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function keys(list, t) {
    if (t <= list[0][0]) return list[0][1];
    for (var i = 1; i < list.length; i++) if (t < list[i][0]) return mix(list[i - 1][1], list[i][1], ss(list[i - 1][0], list[i][0], t));
    return list[list.length - 1][1];
  }
  function smooth(p) {
    var n = p.length, d = [], m = [], i;
    for (i = 0; i < n - 1; i++) d[i] = (p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]);
    m[0] = d[0]; m[n - 1] = d[n - 2]; for (i = 1; i < n - 1; i++) m[i] = 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return function (x) {
      if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1];
      var j = 0; while (x >= p[j + 1][0]) j++;
      var h = p[j + 1][0] - p[j][0], u = (x - p[j][0]) / h, v = 1 - u;
      return p[j][1] * (1 + 2 * u) * v * v + m[j] * h * u * v * v + p[j + 1][1] * u * u * (3 - 2 * u) - m[j + 1] * h * u * u * v;
    };
  }
  var solar = smooth([[13, .28], [AT.nova, .6], [16.5, 1.2], [AT.dust, 1.8], [AT.swirl, 2.9], [AT.sun, IGNITE], [AT.earth, 4.75], [27.5, 6.1], [AT.end, 7.3]]);
  function blast(T) { var s = T - AT.bang; return s < 0 ? s : .36 * (1 - Math.exp(-2.8 * s)) + .125 * s; }

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function unit(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

  var LAMPS = [[0, 0, -7.6, 1, 10.7], [-2.5, 1.0, -8.6, .55, 11.4], [2.7, -.55, -7.9, .6, 11.9], [-1.35, -1.15, -6.9, .42, 12.2], [1.55, 1.55, -9.4, .5, 12.45], [3.9, 1.5, -10, .5, 11.1]];
  var CRASH = [[18.1, -.42, .30, 7.4, .56, 1], [18.5, .52, .06, 5.8, .5, 0], [19, -.10, .16, 4.4, .62, 1], [19.35, .62, .44, 8.5, .55, 0], [19.7, -.64, .02, 6.2, .5, 1], [20.1, .26, -.10, 6, .44, 0], [20.4, -.30, .46, 9, .55, 0], [20.85, .60, .14, 7.4, .46, 1], [21.35, -.56, .32, 8.4, .48, 0], [21.9, .36, .42, 8.8, .42, 0], [22.4, -.24, -.06, 7.6, .36, 1]];
  var IMPACT = [[25.45, [-.62, .42, .66]], [25.85, [.5, .55, .67]], [26.2, [.1, -.5, .86]], [26.55, [-.42, -.12, .9]], [26.95, [.58, .02, .81]], [27.3, [-.1, .52, .85]], [27.7, [.34, -.3, .89]], [28.1, [-.5, .3, .81]]];
  var SEEDS = [["C", -.86, .20], ["O", -.52, .72], ["Fe", .02, .50], ["Si", .56, .74], ["N", .88, .18]];

  I.Engine = function (canvas) {
    var gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
    if (!gl) return null;
    var hdr = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"); gl.getExtension("OES_texture_float_linear");
    var phone = Math.min(screen.width, screen.height) < 600, count = phone ? 20000 : 44000, trails = phone ? 5000 : 12000, motes = phone ? 1600 : 3200, W = 0, H = 0, asp = 1, tn = 1, tex = {}, P = {}, tags = [];

    function shader(k, src) { var s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    Object.keys(I.glsl).forEach(function (n) {
      var p = P[n] = gl.createProgram(); p.v = shader(gl.VERTEX_SHADER, I.glsl[n][0]); p.f = shader(gl.FRAGMENT_SHADER, I.glsl[n][1]); gl.attachShader(p, p.v); gl.attachShader(p, p.f);
      ["q", "a", "b", "e"].forEach(function (a, i) { gl.bindAttribLocation(p, i, a); }); gl.linkProgram(p);
    });
    var parallel = gl.getExtension("KHR_parallel_shader_compile"), names = Object.keys(P);
    this.ready = function () { return !parallel || names.every(function (k) { return gl.getProgramParameter(P[k], parallel.COMPLETION_STATUS_KHR); }); };
    this.check = function () {
      return names.every(function (k) {
        var p = P[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn("intro " + k, gl.getProgramInfoLog(p), gl.getShaderInfoLog(p.v), gl.getShaderInfoLog(p.f)); return false; }
        p.u = {}; for (var i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { var a = gl.getActiveUniform(p, i), nm = a.name.replace("[0]", ""); p.u[nm] = [gl.getUniformLocation(p, a.name), a.type]; }
        return true;
      });
    };
    function set(p, o) {
      gl.useProgram(p); var n = 0;
      Object.keys(p.u).forEach(function (k) {
        var l = p.u[k][0], v = o[k], y = p.u[k][1];
        if (y === gl.SAMPLER_3D) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_3D, noise); gl.uniform1i(l, n++); return; }
        if (v === undefined) return;
        if (y === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, v.t); gl.uniform1i(l, n++); }
        else if (y === gl.FLOAT) gl.uniform1f(l, v); else if (y === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (y === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else if (y === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else gl.uniformMatrix4fv(l, false, v);
      });
    }

    var r = rng(20261230), i, j, grid = new Float32Array(32768), noise = gl.createTexture();
    for (i = 0; i < grid.length; i++) grid[i] = r();
    gl.bindTexture(gl.TEXTURE_3D, noise); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R16F, 32, 32, 32, 0, gl.RED, gl.FLOAT, grid);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT], [gl.TEXTURE_WRAP_R, gl.REPEAT]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_3D, x[0], x[1]); });

    function mesh(arrays, usage) {
      var m = { vao: gl.createVertexArray(), buf: {} }; gl.bindVertexArray(m.vao);
      arrays.forEach(function (d) { var b = gl.createBuffer(), l = "qabe".indexOf(d[0]); m.buf[d[0]] = b; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d[2], usage || gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, d[1], gl.FLOAT, false, 0, 0); if (d[3]) gl.vertexAttribDivisor(l, 1); });
      gl.bindVertexArray(null); return m;
    }
    var A = new Float32Array(count * 4), B = new Float32Array(count * 4);
    for (i = 0; i < count * 4; i++) { A[i] = r(); B[i] = r(); }
    var LA = new Float32Array(trails * 8), LB = new Float32Array(trails * 8), LE = new Float32Array(trails * 2);
    for (i = 0; i < trails; i++) for (j = 0; j < 2; j++) { LA.set(A.subarray(i * 4, i * 4 + 4), (i * 2 + j) * 4); LB.set(B.subarray(i * 4, i * 4 + 4), (i * 2 + j) * 4); LE[i * 2 + j] = j; }

    var flying = CRASH.map(function (c) {
      var a = r() * 1.2 - .6 + (r() < .5 ? 0 : Math.PI), v = 1.05 + r() * .5, bits = [];
      for (var n = 0; n < 30; n++) { var q = r() * TAU, z = r() * 2 - 1, w = Math.sqrt(1 - z * z), big = n < 6 && !c[5], sp = c[4] * (big ? .9 + r() * 1.1 : 1.6 + r() * 3.4); bits.push([[w * Math.cos(q) * sp, z * sp * .8, w * Math.sin(q) * sp], big ? .2 + r() * .24 : .03 + r() * r() * .13, r(), r() * TAU, (r() - .5) * (big ? 1.6 : 4), big ? .8 : 1.8]); }
      return { t: c[0], at: c, p: [0, 0, 0], d: [0, 0, 0], a: a, s: c[4], stick: c[5], v: v, e: [r(), r(), r()], w: [(r() - .5) * 1.4, (r() - .5) * 1.4], bits: bits };
    });
    var tiny = []; for (i = 0; i < 60; i++) tiny.push([17.2 + r() * 6.2, r() * TAU, 1.6 + r() * 3.6, (r() - .5) * 1.6, .35 + r() * .5]);
    var SA = [], SB = [], SE = [], atoms = [];
    function burst(t, p, n, speed) {
      for (var i = 0; i < n; i++) {
        var q = r() * TAU, z = r() * 2 - 1, w = Math.sqrt(1 - z * z), sp = speed * (.25 + r() * r() * 1.3), d = [w * Math.cos(q), z, w * Math.sin(q)];
        for (var e = 0; e < 2; e++) { SA.push(p[0], p[1], p[2], t); SB.push(d[0] * sp, d[1] * sp, d[2] * sp); SE.push(e); }
      }
    }
    function aim() {
      SA.length = SB.length = SE.length = 0;
      flying.forEach(function (c) {
        var v = view(solar(c.t)), x = c.at[1] * asp * tn * c.at[3], y = c.at[2] * tn * c.at[3], m = Math.cos(c.a), n = Math.sin(c.a);
        for (var i = 0; i < 3; i++) { c.p[i] = v.ro[i] + v.ax[i] * x + v.ay[i] * y + v.az[i] * c.at[3]; c.d[i] = v.ax[i] * m + v.ay[i] * n + v.az[i] * .25; }
        burst(c.t, c.p, phone ? 110 : 190, 3 * c.s + .6);
      });
      gl.bindVertexArray(M.spark.vao); [["a", SA], ["b", SB], ["e", SE]].forEach(function (d) { gl.bindBuffer(gl.ARRAY_BUFFER, M.spark.buf[d[0]]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d[1]), gl.DYNAMIC_DRAW); }); gl.bindVertexArray(null);
      var q = rng(77), tall = asp < 1, hero = [[0, tall ? -.22 : -.44, tall ? .50 : .16, 5.2, tall ? 1.5 : 1.42, 7.35], [1, tall ? .24 : .42, tall ? -.02 : .10, 5.8, tall ? 1.7 : 1.62, 7.95]];
      atoms = hero.map(function (a) { return { he: a[0], p: [a[1] * asp * tn * a[3], a[2] * tn * a[3], -a[3]], s: a[4], c: a[5], w: q(), hero: 1 }; });
      for (var i = 0; i < 52; i++) { var z = 6.5 + q() * q() * 15, x, y, n = 0; do { x = q() * 2.5 - 1.25; y = q() * 2.3 - 1.15; } while (n++ < 14 && z < 13 && (hero.some(function (h) { return Math.hypot((x - h[1]) * asp, y - h[2]) < .56 || Math.hypot((x - h[1]) * asp * .7, y - h[2] + h[4] / (h[3] * tn) * .84) < .20; }) || atoms.some(function (b) { return !b.hero && b.p[2] > -13 && Math.hypot(x * asp + b.p[0] / b.p[2] / tn, y + b.p[1] / b.p[2] / tn) < .34; }))); atoms.push({ he: q() < .16 ? 1 : 0, p: [x * asp * tn * z, y * tn * z, -z], s: .8 + q() * .45, c: 6.8 + q() * 2.1, w: q(), hero: 0 }); }
    }

    var SQUARE = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), N0 = new Float32Array(1);
    function deck(n) { return mesh([["q", 2, SQUARE], ["a", 4, new Float32Array(n * 4), 1], ["b", 4, new Float32Array(n * 4), 1]], gl.DYNAMIC_DRAW); }
    var M = { quad: mesh([["q", 2, new Float32Array([-1, -1, 3, -1, -1, 3])]]), box: mesh([["q", 2, SQUARE]]), dust: mesh([["a", 4, A], ["b", 4, B]]), line: mesh([["a", 4, LA], ["b", 4, LB], ["e", 1, LE]]), spark: mesh([["a", 4, N0], ["b", 3, N0], ["e", 1, N0]]), glow: deck(384), rock: deck(420) };

    function target(k, w, h) {
      var o = tex[k] || (tex[k] = { t: gl.createTexture(), f: gl.createFramebuffer() }); o.w = w = Math.max(2, w | 0); o.h = h = Math.max(2, h | 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.t);
      if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, o.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.t, 0);
      if (hdr && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { hdr = null; target(k, w, h); }
    }
    this.size = function (w, h, quality) {
      var d = Math.min(window.devicePixelRatio || 1, phone ? 2 : 1.5), k = Math.min(d, Math.sqrt((phone ? 1.1e6 : 2.2e6) / (w * h))) * quality;
      canvas.width = W = Math.max(2, Math.round(w * k)); canvas.height = H = Math.max(2, Math.round(h * k)); asp = W / H; tn = .47 * Math.max(1, .92 / asp);
      target("main", W, H); target("gas", W / 2.5, H / 2.5);
      for (var i = 1; i < 4; i++) { target("b" + i, W / (2 << i), H / (2 << i)); target("c" + i, W / (2 << i), H / (2 << i)); }
      aim();
    };
    function into(o) { gl.bindFramebuffer(gl.FRAMEBUFFER, o ? o.f : null); gl.viewport(0, 0, o ? o.w : W, o ? o.h : H); }
    function full(p, o) { set(p, o); gl.bindVertexArray(M.quad.vao); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function cards(m, p, u, a, b) { if (!a.length) return; set(p, u); gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.buf.a); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(a)); gl.bindBuffer(gl.ARRAY_BUFFER, m.buf.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(b)); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, a.length / 4); }

    function lens(ro, az, wide, roll) {
      var ax = unit(cross(az, [0, 1, 0])), ay = cross(ax, az), c, s, n = .05, f = 80, zz = -(f + n) / (f - n), wz = -2 * f * n / (f - n), fx = 1 / (tn * asp), fy = 1 / tn;
      if (wide) { az = unit([az[0] - ax[0] * wide, az[1] - ax[1] * wide, az[2] - ax[2] * wide]); ax = unit(cross(az, [0, 1, 0])); ay = cross(ax, az); }
      if (roll) { c = Math.cos(roll); s = Math.sin(roll); var x = ax, y = ay; ax = [0, 1, 2].map(function (i) { return x[i] * c + y[i] * s; }); ay = [0, 1, 2].map(function (i) { return y[i] * c - x[i] * s; }); }
      var d = [dot(ax, ro), dot(ay, ro), dot(az, ro)];
      return { ro: ro, ax: ax, ay: ay, az: az, vp: new Float32Array([ax[0] * fx, ay[0] * fy, -az[0] * zz, az[0], ax[1] * fx, ay[1] * fy, -az[1] * zz, az[1], ax[2] * fx, ay[2] * fy, -az[2] * zz, az[2], -d[0] * fx, -d[1] * fy, d[2] * zz + wz, -d[2]]),
        proj: function (p) { var q = sub(p, ro), w = dot(q, az); return [dot(q, ax) / (w * tn), dot(q, ay) / (w * tn), w]; } };
    }
    function view(t) {
      var th = 1.02 + .13 * (t - 5), E = [Math.cos(th) * ORBIT, 0, Math.sin(th) * ORBIT], dive = ss(4.55, 5.9, t);
      var dist = keys([[0, 8.8], [.6, 7.6], [1.7, 12.2], [3.2, 10.2], [4.6, 9.2], [5.95, 1.75], [7.3, .62]], t), el = keys([[0, .3], [1.3, .34], [2.7, .74], [3.7, .98], [4.9, .46], [6, .13]], t), az = mix(th - 1.35 + .1 * (t - 4), th + .52, ss(3.8, 5.9, t));
      if (asp < 1) dist *= mix(1, .82, ss(1.7, 3, t) * (1 - dive));
      var look = [E[0] * dive, E[1] * dive, E[2] * dive], ro = [look[0] + dist * Math.cos(el) * Math.cos(az), look[1] + dist * Math.sin(el), look[2] + dist * Math.cos(el) * Math.sin(az)];
      var v = lens(ro, unit(sub(look, ro)), asp > 1.3 ? .14 * dive * tn * asp : 0); v.E = E; v.dive = dive; v.dist = dist; return v;
    }
    function sight(T) {
      if (T < AT.atoms + .5) { var a = .5 + T * .035, d = keys([[0, 8.8], [AT.bang, 7.4], [3.2, 9.6], [7, 13]], T), e = .22 + .02 * T, ro = [d * Math.cos(e) * Math.cos(a), d * Math.sin(e), d * Math.cos(e) * Math.sin(a)]; return lens(ro, unit([-ro[0], -ro[1], -ro[2]]), 0, .10 * ss(2, 7, T)); }
      if (T < AT.stars) return lens([.10 * Math.sin(T * .5), .06 * Math.sin(T * .7), mix(.8, -1, ss(6, 9.6, T)) + 7 * Math.pow(ss(9.2, 10.6, T), 2)], [0, 0, -1], 0, .02 * Math.sin(T * .4));
      return T < AT.giant ? deep(T) : view(solar(T));
    }
    function deep(T) { var u = 1 - ss(9.6, 13, T); return lens([.9 * u, .9 * u, mix(1.6, -1.6, (T - 9.4) / 4) - 3.4 * Math.pow(ss(12.5, 14, T), 1.6)], unit([-.10 * u, -.09 * u, -1]), 0, -.05 * u); }

    this.draw = function (T) {
      var t = solar(T), v = sight(T), far = T > 9.4 && T < AT.nova ? deep(T) : v, old = T >= AT.giant, bang = T - AT.bang, s = blast(T), nova = T - AT.nova, i, E = v.E || [0, 0, 0], dive = v.dive || 0, ns = t - .6;
      var k = { fire: bang > 0 ? 1 - ss(5.3, 6.7, T) : 0, haze: ss(4.6, 6.2, T) * (1 - ss(9.5, 10.5, T)), cloud: ss(9.5, 10.6, T) * mix(1, .20, ss(13.15, 14, T)) * (1 - ss(15, 15.6, T)), shell: nova > 0 ? 1 - ss(17.2, 18.9, T) : 0, disk: T > 16 ? 1 : 0 };
      var c = v.proj([0, 0, 0]), c0 = c[2] > .1 ? [c[0], c[1]] : [0, 0], flash = 0;
      if (bang >= 0) flash += 1.9 * Math.exp(-bang * 3.4) * ss(0, .07, bang) + .55 * Math.exp(-bang * 1.2) * ss(0, .1, bang);
      if (nova >= 0) flash += 2.2 * Math.exp(-nova * 3) * ss(0, .06, nova) + .4 * Math.exp(-nova * 1.3) * ss(0, .1, nova);
      flash += .26 * Math.exp(-Math.pow((T - AT.sun - .25) * 2.1, 2));
      var lit = ss(IGNITE - .2, IGNITE + .25, t), rs = .13 * ss(2.3, 3.9, t) + .11 * lit + .13 * Math.exp(-Math.pow((t - IGNITE - .15) * 4.5, 2)), first = old || T < AT.stars ? 0 : ss(11.4, 13, T) * .6;
      var cam = { T: T, t: t, dt: .05, k: 1, asp: asp, tn: tn, ro: v.ro, ax: v.ax, ay: v.ay, az: v.az, vp: v.vp, c0: c0, px: H / tn, E: E, flash: flash, kin: lit, gp: [1 / tex.gas.w, 1 / tex.gas.h], sunup: ss(IGNITE - .2, IGNITE + .7, t), gas: tex.gas, hue: [0, 0, 0],
        sun: old && c[2] > .2 && t > 2.3 ? [c[0], c[1], rs / (c[2] * tn)] : [0, 0, 0], sky: old ? ss(1.6, 3, t) + .8 * (1 - ss(15.2, 15.7, T)) : first, seed: bang < 0 ? .12 + .88 * ss(.1, 1.9, T) * (1 - .75 * ss(1.72, 1.98, T)) : 0,
        s: bang >= 0 && T < 7 ? s : nova > 0 && nova < 3 ? ns : 0, ring: nova > 0 ? [3.2, 2.2, 1.5] : [2.9, 2.6, 1.3], ray: nova > 0 ? 6 * Math.exp(-nova * 1.6) : 6 * Math.exp(-bang * 1.15) };
      function tuned(o) { var x = Object.create(cam); Object.keys(o).forEach(function (n) { x[n] = o[n]; }); return x; }

      gl.colorMask(true, true, true, true); into(tex.gas); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      if (k.fire > 0) full(P.fire, tuned({ s: s, k: k.fire }));
      if (k.haze > 0) full(P.haze, tuned({ clear: ss(6.5, 9, T), k: k.haze }));
      if (k.cloud > 0) { var lamp = new Float32Array(24); LAMPS.forEach(function (l, n) { lamp.set([l[0] * Math.min(1, asp * .9), l[1], l[2], l[3] * ss(l[4], l[4] + .9, T) * (1 + .5 * Math.exp(-Math.pow((T - l[4] - .5) * 2.4, 2)))], n * 4); }); full(P.cloud, tuned({ ro: far.ro, ax: far.ax, ay: far.ay, az: far.az, lamp: lamp, squeeze: ss(9.8, 11.4, T), k: k.cloud })); }
      if (k.shell > 0) full(P.shell, tuned({ s: nova, k: k.shell * ss(0, .12, nova) }));
      if (k.disk > 0) full(P.disk, cam);
      gl.disable(gl.BLEND); into(tex.main); full(P.back, cam); gl.enable(gl.BLEND);

      function lines(u) { set(P.line, u); gl.bindVertexArray(M.line.vao); gl.drawArrays(gl.LINES, 0, trails * 2); set(P.dust, u); gl.bindVertexArray(M.dust.vao); gl.drawArrays(gl.POINTS, 0, count); }
      function specks(u) { set(P.mote, u); gl.bindVertexArray(M.dust.vao); gl.drawArrays(gl.POINTS, 0, motes); }
      tags = [];
      if (bang > 0 && k.fire > 0) lines(tuned({ t: .6 + s, dt: .055, k: k.fire }));
      if (T > 5.4 && T < AT.stars) nuclei(T, v, tuned, specks);
      if (T >= AT.stars && T < 14) firstStars(T, far, tuned, specks, k.cloud * (1 - ss(13.2, 13.9, T)));
      if (T > 13.1 && nova < .02) giant(T, tuned, old ? c : far.proj([0, 0, -7.6]), old);
      if (nova > 0) { solarAct(T, t, v, cam, tuned, lines, c, dive, ns); if (nova < 3) SEEDS.forEach(function (e) { var u = nova - .35; if (u < 0) return; var q = 1 - Math.exp(-1.15 * u); tags.push({ n: e[0], x: e[1] * q * (asp < 1 ? .98 : .82), y: e[2] * q + .06, k: ss(0, .35, u) * (1 - ss(1.35, 2.1, u)), z: .8 + .35 * ss(0, 1.6, u) }); }); }

      gl.disable(gl.BLEND);
      var from = tex.main;
      for (i = 1; i < 4; i++) {
        var a = tex["b" + i], b = tex["c" + i]; into(a); full(P.half, { s: from, d: [1 / a.w, 1 / a.h], cut: i === 1 ? .42 : 0 });
        into(b); full(P.blur, { s: a, d: [1 / a.w, 0] }); into(a); full(P.blur, { s: b, d: [0, 1 / a.h] }); from = a;
      }
      var sh = bang < 0 ? .0026 * ss(.8, 1.95, T) : .024 * Math.exp(-bang * 2.6); if (nova > -.9) sh += nova < 0 ? .003 * ss(-.9, 0, nova) : .024 * Math.exp(-nova * 2.6);
      flying.forEach(function (c) { var u = T - c.t; if (u > 0) sh += .0035 * c.s * Math.exp(-u * 6); });
      into(null); full(P.fin, { s: tex.main, b1: tex.b1, b2: tex.b2, b3: tex.b3, T: T, asp: asp, flash: flash, dim: 1, jolt: [sh * Math.sin(T * 53), sh * Math.cos(T * 61)] });
    };

    function nuclei(T, v, tuned, specks) {
      var on = ss(5.5, 6.5, T) * (1 - ss(9.5, 10, T)), glow = [], tone = [], at = [], kind = [], hot = 1 - ss(6.6, 8.4, T);
      gl.blendFunc(gl.ONE, gl.ONE); specks(tuned({ k: on * .8, heat: hot, hue: [mix(.45, 1, hot), mix(.62, .66, hot), mix(1, .34, hot)] }));
      atoms.map(function (a) { var j = hot * .10, w = a.w * 40; return { a: a, p: [a.p[0] + j * Math.sin(T * 7 + w) + .10 * Math.sin(T * .6 + w), a.p[1] + j * Math.cos(T * 8 + w * 2) + .08 * Math.cos(T * .5 + w), a.p[2] + .5 * (T - 8)] }; }).sort(function (x, y) { return x.p[2] - y.p[2]; }).forEach(function (o) {
        var a = o.a, u = T - a.c, far = -o.p[2]; at.push(o.p[0], o.p[1], o.p[2], a.s); kind.push(a.he, u, a.w * TAU, on * (1 - .55 * ss(9, 20, far)));
        if (u < 0 && u > -1.9) for (var e = 0; e <= a.he; e++) for (var n = 0; n < 5; n++) { var q = -(u - n * .035), g = a.w * 9 + e * Math.PI + q * 5.2 / (.4 + q), d = .10 * a.s + q * (1.1 + .5 * a.w) + .16 * q * q; glow.push(o.p[0] + Math.cos(g) * d, o.p[1] + Math.sin(g) * d * .8, o.p[2] + Math.sin(g * 1.3) * d * .4, (.13 - n * .016) * (a.hero ? 1.25 : 1)); tone.push(.55, .80, 1, on * ss(-1.9, -1.3, u) * (n ? .28 - n * .04 : 1.1)); }
        if (a.hero) { var c = v.proj(o.p); tags.push({ n: a.he ? "He" : "H", x: c[0] / asp, y: c[1] - a.s / (c[2] * tn) * .84, k: on * ss(.35, .95, u), z: 1 }); }
      });
      cards(M.glow, P.glow, tuned({}), glow.slice(-1536), tone.slice(-1536));
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); cards(M.rock, P.atom, tuned({}), at, kind);
    }

    function firstStars(T, v, tuned, specks, k) {
      gl.blendFunc(gl.ONE, gl.ONE); specks(tuned({ ro: v.ro, vp: v.vp, k: k * .32, heat: 0, hue: [.42, .56, 1] }));
      var at = [], tone = []; LAMPS.forEach(function (l, n) { var u = T - l[4], b = ss(0, .7, u) * (1 + 1.3 * Math.exp(-Math.pow((u - .45) * 3, 2))); if (b <= 0) return; at.push(l[0] * Math.min(1, asp * .9), l[1], l[2], (1.5 + 1.6 * l[3]) * (.7 + .3 * b) * (n ? 1 : 1 + 1.1 * ss(12.7, 13.6, T))); tone.push(n ? .50 : mix(.52, 1, ss(12.6, 13.4, T)), n ? .70 : mix(.72, .50, ss(12.6, 13.4, T)), n ? 1 : mix(1, .24, ss(12.6, 13.4, T)), b * l[3] * (.93 + .07 * Math.sin(T * 6 + n)) * k * 1.2); });
      cards(M.rock, P.star, tuned({ vp: v.vp }), at, tone);
    }

    function giant(T, tuned, c, near) {
      var u = T - AT.nova, on = ss(13.1, 13.65, T), fall = ss(-.42, -.02, u), size = mix(.8, 1.95, ss(13.1, 14.8, T)) * (1 + .018 * Math.sin(T * 5.2) + .10 * ss(-1.1, -.42, u)) * mix(1, .16, fall * fall), rad = size / ((near ? c[2] : 7.9) * tn);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(P.giant, tuned({ box: [c[0] / asp, c[1], rad / asp, rad], hot: mix(ss(-1.2, -.4, u) * .35, 2.4, fall), k: on })); gl.bindVertexArray(M.box.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function solarAct(T, t, v, cam, tuned, lines, c, dive, ns) {
      var E = v.E, ax = v.ax, ay = v.ay, az = v.az, glow = [], tone = [], rock = [], spot = [], form = [], over = [], oform = [], earth = v.proj(E), size = SIZE * Math.pow(ss(4.75, 6.05, t), .62) + .002;
      gl.blendFunc(gl.ONE, gl.ONE); lines(tuned({ dt: ns < 1.6 ? .055 : .05, hue: [.42, .80, 1], k: mix(.42, 1, ss(.9, 2, ns)) }));
      function light(p) { var a = v.proj(p), l = cam.kin > .3 ? [c[0] - a[0], c[1] - a[1]] : [.6, .8]; return Math.atan2(l[1], l[0]); }
      function stone(p, size, seed, spin, heat) { if (size > .001) rock.push([v.proj(p)[2], p[0], p[1], p[2], size, seed, spin, light(p), heat]); }
      flying.forEach(function (c) {
        var u = T - c.t, come = ss(-1.7, -1, u), gone = 1 - ss(22.9, 24.4, T);
        if (u < 0 && u > -1.7) [1, -1].forEach(function (g, n) { var o = -u * c.v + c.s * (n ? .62 : .72); stone([0, 1, 2].map(function (m) { return c.p[m] - g * c.d[m] * o; }), c.s * (n ? .82 : 1) * come, c.e[n], c.w[n] * u + n, 0); });
        if (u < 0 || u > 5) return;
        glow.push(c.p[0], c.p[1], c.p[2], c.s * (3 + 5 * ss(0, .7, u))); tone.push(1, .70, .36, Math.exp(-u * 3.4) * 1.3);
        var a = .06 * u * u, m = Math.cos(a), n = Math.sin(a), fade = (1 - ss(1.5, 3.6, u)) * gone;
        function turn(x, y, z) { return [x * m - z * n, y, x * n + z * m]; }
        if (c.stick) { stone(turn(c.p[0], c.p[1], c.p[2]), c.s * 1.28 * (1 - ss(2.6, 4.6, u)) * gone, c.e[2], .5 * u * c.w[0], .95 * Math.exp(-u * .9)); if (u < 1.6) { glow.push(c.p[0], c.p[1], c.p[2], c.s * 2.6); tone.push(1, .42, .16, .42 * Math.exp(-u * 1.5)); } }
        c.bits.forEach(function (b) { var e = (1 - Math.exp(-b[5] * u)) / 1.1; stone(turn(c.p[0] + b[0][0] * e, c.p[1] + b[0][1] * e, c.p[2] + b[0][2] * e), c.s * b[1] * 1.5 * fade, b[2], b[3] + b[4] * u, Math.exp(-u * b[5] * .9)); });
      });
      tiny.forEach(function (c) { var u = T - c[0]; if (u < 0 || u > .9) return; var a = c[1] + .16 * t * t; glow.push(Math.cos(a) * c[2], c[3], Math.sin(a) * c[2], c[4]); tone.push(1, .72, .46, Math.exp(-u * 6) * 1.3); });
      rock.sort(function (a, b) { return b[0] - a[0]; }); rock.slice(-420).forEach(function (x) { spot.push(x[1], x[2], x[3], x[4]); form.push(x[5], x[6], x[7], x[8]); });
      function world(w) { return [0, 1, 2].map(function (m) { return ax[m] * w[0] + ay[m] * w[1] - az[m] * w[2]; }); }
      IMPACT.forEach(function (h, n) {
        var u = T - h[0], w = world(h[1]); if (u < 0 && u > -1.2) { var o = world([h[1][0] * 2.4 + (n % 2 ? .8 : -.9), h[1][1] * 2 + .7, h[1][2] * 1.5]), p = [0, 1, 2].map(function (m) { return E[m] + w[m] * size - o[m] * u * .62; }); over.push(p[0], p[1], p[2], (.05 + .022 * (n % 3)) * ss(-1.2, -.8, u)); oform.push(n * .17, T * 1.6 + n, light(p), .5); glow.push(p[0], p[1], p[2], .3); tone.push(1, .5, .18, .35); }
        if (u >= 0 && u < 1.3) { glow.push(E[0] + w[0] * size, E[1] + w[1] * size, E[2] + w[2] * size, 1.1 * size * (1.4 + 1.2 * u)); tone.push(1, .78, .45, Math.exp(-u * 3.6) * 1.1); }
      });
      cards(M.glow, P.glow, cam, glow.slice(-1536), tone.slice(-1536));
      set(P.spark, cam); gl.bindVertexArray(M.spark.vao); gl.drawArrays(gl.LINES, 0, SE.length);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); cards(M.rock, P.rock, cam, spot, form);
      if (t > 4.75 && earth[2] > .1) {
        var L = unit([(c[0] - earth[0]) || -1, .32, .55 + .3 * (1 - dive)]), rad = size / Math.sqrt(Math.max(earth[2] * earth[2] - size * size, .01)) / tn, hit = new Float32Array(32);
        IMPACT.forEach(function (h, n) { hit.set(unit(h[1]), n * 4); hit[n * 4 + 3] = h[0]; });
        set(P.ball, tuned({ melt: 1 - .97 * ss(4.95, 6.35, t), grow: ss(4.75, 5.3, t), L: L, hit: hit, box: [earth[0] / asp, earth[1], rad / asp, rad] })); gl.bindVertexArray(M.box.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        cards(M.rock, P.rock, cam, over, oform);
      }
    }

    this.tags = function () { return tags; };
    this.time = function (T) { var a = performance.now(); this.draw(T); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return performance.now() - a; };
    this.lost = function () { return gl.isContextLost(); };
    this.free = function () { var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); };
  };
})();
