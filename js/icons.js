/* FORS icons — the logo, model icons, and three kinds of avatar (robot, animal, emblem) for each of the 225 agents. */
var F = (window.F = window.F || {});
(function () {
  var INK = '#1b1b20', CREAM = '#fffaf2', PINK = '#ff7f98';
  var svg = function (body, vb) { return '<svg viewBox="' + (vb || '0 0 40 40') + '" aria-hidden="true" focusable="false">' + body + '</svg>'; };
  var fa = function (f) { return f.indexOf('var(') === 0 ? ' style="fill:' + f + '"' : ' fill="' + f + '"'; };
  var c = function (x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + fa(fill) + (extra || '') + '/>'; };
  var p = function (d, fill, extra) { return '<path d="' + d + '"' + fa(fill || 'none') + (extra || '') + '/>'; };
  var st = function (w, col) { return ' stroke="' + (col || INK) + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"'; };
  var GOLD = '#ffd76a';
  var STAR = function (x, y, r, fill) { var pts = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; pts.push((x + Math.cos(a) * rr).toFixed(2) + ' ' + (y + Math.sin(a) * rr).toFixed(2)); } return '<path d="M' + pts.join('L') + 'Z"' + fa(fill) + '/>'; };

  /* logo: a commander in the middle with its team around it */
  var RING = ['#2f6bff', '#ff4a1c', '#ffb000', '#12a37f', '#d23cff', '#ff2f6d'];
  F.LOGO = function () {
    var dots = RING.map(function (col, i) { var a = (i / RING.length) * Math.PI * 2 - Math.PI / 2; return c((12 + Math.cos(a) * 8.2).toFixed(2), (12 + Math.sin(a) * 8.2).toFixed(2), 2.35, col); }).join('');
    return '<svg class="logo-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="ring">' + dots + '</g><circle class="core" cx="12" cy="12" r="3.9"/></svg>';
  };

  /* model icons */
  var MI = {
    flash: p('M13.2 2.5 5 13.6h6.1L10.3 21.5l8.4-11.4h-6.2z', 'currentColor'),
    core: c(8.3, 8.3, 2.9, 'currentColor') + c(15.7, 8.3, 2.9, 'currentColor') + c(8.3, 15.7, 2.9, 'currentColor') + c(15.7, 15.7, 2.9, 'currentColor'),
    titan: p('M12 2.6 20 7v9.4l-8 4.6-8-4.6V7z', 'none', st(2, 'currentColor')) + p('M8.6 12.2l2.4 2.4 4.5-4.8', 'none', st(2.2, 'currentColor')),
    tsr: [3, 9, 15, 21].map(function (y) { return [3, 9, 15, 21].map(function (x) { return '<rect x="' + (x - 2.1) + '" y="' + (y - 2.1) + '" width="4.2" height="4.2" rx="1.3" fill="currentColor"' + ((x + y) % 12 === 0 ? '' : ' opacity=".55"') + '/>'; }).join(''); }).join(''),
    galaxy: STAR(12, 12, 4.6, 'currentColor') + [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3 + .3; return c((12 + Math.cos(a) * 9).toFixed(2), (12 + Math.sin(a) * 9).toFixed(2), 1.3, 'currentColor', i % 2 ? ' opacity=".55"' : ''); }).join('') + '<ellipse cx="12" cy="12" rx="10.2" ry="4.2" fill="none" transform="rotate(-24 12 12)"' + st(1.2, 'currentColor') + ' opacity=".6"/>',
    jst: c(12, 12, 3.2, 'currentColor') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return c((12 + Math.cos(a) * 8.4).toFixed(2), (12 + Math.sin(a) * 8.4).toFixed(2), 1.9, 'currentColor', i % 2 ? ' opacity=".6"' : ''); }).join('') + c(12, 12, 6, 'none', st(1.2, 'currentColor') + ' opacity=".5"'),
    omega: p('M3.5 18.5h17M4.6 15.5 3.5 7l4.9 3.6L12 4.5l3.6 6.1L20.5 7l-1.1 8.5z', 'none', st(2, 'currentColor')),
  };
  F.MI = function (id) { return svg(MI[id] || MI.core, '0 0 24 24'); };

  /* helpers */
  var TEAM_ORDER = ['r', 'p', 'w', 'c', 'd', 's', 'e', 'g', 'b', 'q', 'm', 'v', 'a', 'x', 'k', 'z', 'y', 'u', 'o', 'n', 'l', 'j', 'h', 'i', 't', 'f'];
  var who = function (id) { var a = F.agent(id); return { a: a, ti: TEAM_ORDER.indexOf(a.team), n: parseInt(a.id.slice(1), 10) - 1 }; };

  /* ---------- robot ---------- */
  function robot(ti, n) {
    var head = n % 5, eyes = (n + ti) % 6, mouth = (n * 2 + ti) % 4, ant = (n + 2 * ti) % 4, out = '';
    var W = '#ffffff';
    if (ant === 0) out += p('M20 11V6.5', 'none', st(2, W)) + c(20, 5.6, 2.3, W);
    if (ant === 1) out += p('M15.5 11.5 13.2 7M24.5 11.5 26.8 7', 'none', st(2, W)) + c(12.8, 6.3, 2, W) + c(27.2, 6.3, 2, W);
    if (ant === 3) out += p('M20 11V7.5', 'none', st(2, W)) + '<rect x="17.4" y="3.6" width="5.2" height="4.2" rx="1.4" fill="' + W + '"/>';
    if (head === 0) out += '<rect x="9" y="11" width="22" height="21" rx="6.5" fill="' + W + '"/>';
    if (head === 1) out += c(20, 21.5, 11.2, W);
    if (head === 2) out += '<rect x="6.8" y="12.5" width="26.4" height="18.5" rx="9.2" fill="' + W + '"/>';
    if (head === 3) out += '<rect x="6.6" y="18" width="3.6" height="7" rx="1.4" fill="' + W + '"/><rect x="29.8" y="18" width="3.6" height="7" rx="1.4" fill="' + W + '"/><rect x="9.6" y="10.5" width="20.8" height="22" rx="4.2" fill="' + W + '"/>';
    if (head === 4) out += p('M20 10.2 30 15.6v11.3L20 32.4l-10-5.5V15.6z', W, st(2.6, W));
    var ey = 20.2;
    if (eyes === 0) out += c(15.6, ey, 2.4, INK) + c(24.4, ey, 2.4, INK) + c(16.3, ey - .8, .8, W) + c(25.1, ey - .8, .8, W);
    if (eyes === 1) out += '<rect x="12.2" y="' + (ey - 2.8) + '" width="15.6" height="5.6" rx="2.8" fill="' + INK + '"/>' + c(16.2, ey, 1.25, 'var(--c, #2f6bff)') + c(23.8, ey, 1.25, 'var(--c, #2f6bff)');
    if (eyes === 2) out += c(20, ey, 4.4, INK) + c(21.4, ey - 1.4, 1.4, W);
    if (eyes === 3) out += p('M13 21.2q2.6-3.2 5.2 0M21.8 21.2q2.6-3.2 5.2 0', 'none', st(2.2));
    if (eyes === 4) out += '<rect x="14.2" y="' + (ey - 3.2) + '" width="2.8" height="6.4" rx="1.4" fill="' + INK + '"/><rect x="23" y="' + (ey - 3.2) + '" width="2.8" height="6.4" rx="1.4" fill="' + INK + '"/>';
    if (eyes === 5) out += '<rect x="13.2" y="' + (ey - 2.4) + '" width="4.8" height="4.8" rx="1.2" fill="' + INK + '"/><rect x="22" y="' + (ey - 2.4) + '" width="4.8" height="4.8" rx="1.2" fill="' + INK + '"/>';
    var my = 26.6;
    if (mouth === 0) out += p('M16.4 ' + my + 'H23.6', 'none', st(2));
    if (mouth === 1) out += p('M15.6 ' + (my - 1) + 'q4.4 3.8 8.8 0', 'none', st(2));
    if (mouth === 2) out += '<rect x="15.2" y="' + (my - 2) + '" width="9.6" height="4" rx="1.6" fill="none"' + st(1.5) + '/>' + p('M18.4 ' + (my - 2) + 'v4M21.6 ' + (my - 2) + 'v4', 'none', st(1.3));
    if (mouth === 3) out += c(20, my, 1.7, INK);
    if (n % 3 === 0) out += c(12.6, 24.6, 1.7, PINK, ' opacity=".55"') + c(27.4, 24.6, 1.7, PINK, ' opacity=".55"');
    return out;
  }

  /* ---------- animals: one animal per team, ten looks each ---------- */
  var EYES = { std: [[15.5, 21.6], [24.5, 21.6]], frog: [[13.4, 13.8], [26.6, 13.8]] };
  var EYEPOS = { r: [[15.4, 21.4], [24.6, 21.4]], p: EYES.std, w: EYES.std, c: [[16, 21.4], [24, 21.4]], d: [[15.8, 22.6], [24.2, 22.6]], s: [[15.4, 21], [24.6, 21]], e: [[15.4, 21.2], [24.6, 21.2]], g: EYES.frog, b: [[15.8, 20.2], [24.2, 20.2]], q: [[15.5, 21.6], [24.5, 21.6]],
    m: [[16.6, 23.2], [23.4, 23.2]], v: [[16.4, 20.8], [23.6, 20.8]], a: [[16.4, 23.4], [23.6, 23.4]], x: [[15.8, 20.6], [24.2, 20.6]], k: [[15.8, 21.6], [24.2, 21.6]] };
  // look: 0 dot eyes, 1 happy eyes, 2 big sparkly eyes
  function eyesAt(pos, look, col, r) {
    col = col || INK; r = r || 1.95;
    var hi = col === INK ? '#fff' : INK;
    return pos.map(function (e) {
      if (look === 1) return p('M' + (e[0] - 2.1) + ' ' + (e[1] + .5) + 'q2.1-2.6 4.2 0', 'none', st(1.8, col));
      if (look === 2) return c(e[0], e[1], r * 1.32, col) + c(e[0] + .8, e[1] - .9, r * .42, hi) + c(e[0] - .7, e[1] + .7, r * .2, hi);
      return c(e[0], e[1], r, col) + c(e[0] + .65, e[1] - .65, r * .33, hi);
    }).join('');
  }
  var ANIMAL = {
    r: function (h) { // owl
      return p('M10.5 16 11 8.6l5.6 4.6zM29.5 16 29 8.6l-5.6 4.6z', '#e9d3b6') + '<ellipse cx="20" cy="22" rx="11.4" ry="10.6" fill="#e9d3b6"/>' +
        c(15.4, 21.4, 4.4, CREAM) + c(24.6, 21.4, 4.4, CREAM) + eyesAt([[15.4, 21.4], [24.6, 21.4]], h, INK, 2.1) + p('M18.3 25h3.4L20 28.2z', '#ffb000');
    },
    p: function (h) { // fox
      return p('M9.6 8.2 17.6 13 11.2 18.6zM30.4 8.2 22.4 13l6.4 5.6z', '#ff8a3d') + p('M11.4 11.2l3.4 2.4-2.6 2.3zM28.6 11.2l-3.4 2.4 2.6 2.3z', INK) +
        p('M8.8 19.4Q9 11.6 20 11.6t11.2 7.8Q31 27 20 33.2 9 27 8.8 19.4z', '#ff8a3d') + p('M9.4 21q5.6 1.2 10.6 12.2Q25 22.2 30.6 21 30 27.8 20 33.2 10 27.8 9.4 21z', CREAM) +
        eyesAt(EYES.std, h) + '<ellipse cx="20" cy="27.4" rx="1.8" ry="1.3" fill="' + INK + '"/>';
    },
    w: function (h) { // cat
      return p('M10.2 18.6 11.2 8.4l7.2 4.4zM29.8 18.6l-1-10.2-7.2 4.4z', '#f4eee6') + p('M12.2 15.4l.5-4.2 3 1.9z M27.8 15.4l-.5-4.2-3 1.9z', PINK) + c(20, 22.4, 11, '#f4eee6') +
        eyesAt(EYES.std, h) + p('M18.6 25.4h2.8L20 27.2z', PINK) + p('M8.4 24.6l5.4.8M8.8 28l5.2-1.2M31.6 24.6l-5.4.8M31.2 28 26 26.8', 'none', st(1, INK));
    },
    c: function (h) { // penguin
      return c(20, 21.6, 12, '#23232b') + c(16, 22.6, 5.6, CREAM) + c(24, 22.6, 5.6, CREAM) + '<ellipse cx="20" cy="27" rx="7.6" ry="5.2" fill="' + CREAM + '"/>' +
        eyesAt([[16, 21.4], [24, 21.4]], h) + p('M17.6 25.2h4.8L20 28.4z', '#ffb000');
    },
    d: function (h) { // rabbit
      return '<rect x="11.8" y="2.6" width="6" height="16" rx="3" fill="' + CREAM + '" transform="rotate(-8 14.8 10.6)"/><rect x="22.2" y="2.6" width="6" height="16" rx="3" fill="' + CREAM + '" transform="rotate(8 25.2 10.6)"/>' +
        '<rect x="13.6" y="5" width="2.4" height="10.6" rx="1.2" fill="' + PINK + '" opacity=".75" transform="rotate(-8 14.8 10.6)"/><rect x="24" y="5" width="2.4" height="10.6" rx="1.2" fill="' + PINK + '" opacity=".75" transform="rotate(8 25.2 10.6)"/>' +
        c(20, 23.6, 10.4, CREAM) + eyesAt([[15.8, 22.6], [24.2, 22.6]], h) + p('M18.8 26h2.4L20 27.4z', PINK) + p('M17.6 28.6q1.2 1.2 2.4 0 1.2 1.2 2.4 0', 'none', st(1.1));
    },
    s: function (h) { // bear
      return c(11.2, 13, 4.6, '#c08a5a') + c(28.8, 13, 4.6, '#c08a5a') + c(11.2, 13, 2.2, '#e8c49c') + c(28.8, 13, 2.2, '#e8c49c') + c(20, 22.4, 11.2, '#c08a5a') +
        '<ellipse cx="20" cy="26.6" rx="5.2" ry="3.9" fill="#f1dcc2"/>' + eyesAt([[15.4, 21], [24.6, 21]], h) + '<ellipse cx="20" cy="25.4" rx="1.9" ry="1.4" fill="' + INK + '"/>' + p('M20 26.8v1.6', 'none', st(1.1));
    },
    e: function (h) { // panda
      return c(11.4, 12.8, 4.4, '#23232b') + c(28.6, 12.8, 4.4, '#23232b') + c(20, 22.2, 11.2, CREAM) +
        '<ellipse cx="15.2" cy="21.6" rx="3.2" ry="4.1" fill="#23232b" transform="rotate(28 15.2 21.6)"/><ellipse cx="24.8" cy="21.6" rx="3.2" ry="4.1" fill="#23232b" transform="rotate(-28 24.8 21.6)"/>' +
        eyesAt([[15.4, 21.2], [24.6, 21.2]], h, '#ffffff', 1.25) + '<ellipse cx="20" cy="26.4" rx="1.8" ry="1.3" fill="' + INK + '"/>';
    },
    g: function (h) { // frog
      return c(13.4, 13.8, 5.4, '#8fd36a') + c(26.6, 13.8, 5.4, '#8fd36a') + '<ellipse cx="20" cy="23.4" rx="12.4" ry="9.4" fill="#8fd36a"/>' +
        c(13.4, 13.8, 3.3, CREAM) + c(26.6, 13.8, 3.3, CREAM) + eyesAt(EYES.frog, h, INK, 1.7) + p('M12.8 25.2Q20 31.4 27.2 25.2', 'none', st(1.8));
    },
    b: function (h) { // dog
      return '<ellipse cx="10.6" cy="20" rx="3.8" ry="7.6" fill="#7a5233" transform="rotate(18 10.6 20)"/><ellipse cx="29.4" cy="20" rx="3.8" ry="7.6" fill="#7a5233" transform="rotate(-18 29.4 20)"/>' +
        c(20, 21.6, 10.4, '#f3e3cc') + '<ellipse cx="20" cy="26.4" rx="5.4" ry="4.2" fill="' + CREAM + '"/>' + eyesAt([[15.8, 20.2], [24.2, 20.2]], h) +
        '<ellipse cx="20" cy="24.6" rx="2.3" ry="1.7" fill="' + INK + '"/>' + p('M18.6 28.2q1.4 2.4 2.8 0z', PINK);
    },
    q: function (h) { // raccoon
      return p('M9.6 17.2 11.4 8.6l6.4 5zM30.4 17.2l-1.8-8.6-6.4 5z', '#9b9ba6') + p('M12 14.4l.8-3.6 2.6 2z M28 14.4l-.8-3.6-2.6 2z', INK) + c(20, 22.4, 11, '#9b9ba6') +
        '<ellipse cx="20" cy="21.6" rx="10" ry="3.9" fill="#2a2a31"/>' + '<ellipse cx="20" cy="27.2" rx="5.2" ry="3.7" fill="' + CREAM + '"/>' +
        eyesAt([[15.5, 21.6], [24.5, 21.6]], h, '#ffffff', 1.4) + '<ellipse cx="20" cy="25.6" rx="1.7" ry="1.25" fill="' + INK + '"/>';
    },
    m: function (h) { // sheep
      var W = '#fbf8f2';
      return '<ellipse cx="10.2" cy="23.6" rx="3.4" ry="1.9" fill="#f2d9c4" transform="rotate(-20 10.2 23.6)"/><ellipse cx="29.8" cy="23.6" rx="3.4" ry="1.9" fill="#f2d9c4" transform="rotate(20 29.8 23.6)"/>' +
        c(13, 14.4, 4.4, W) + c(20, 11.6, 4.8, W) + c(27, 14.4, 4.4, W) + c(11.6, 19.6, 3.6, W) + c(28.4, 19.6, 3.6, W) +
        '<ellipse cx="20" cy="24" rx="8" ry="8.6" fill="#f2d9c4"/>' + c(16.4, 16.6, 3.4, W) + c(23.6, 16.6, 3.4, W) + c(20, 15.6, 3.6, W) +
        eyesAt(EYEPOS.m, h) + p('M18.8 26.8h2.4L20 28.2z', PINK) + p('M18.2 29.4q1.8 1.2 3.6 0', 'none', st(1.1));
    },
    v: function (h) { // monkey
      return c(9.6, 21.4, 4.2, '#9a6a42') + c(30.4, 21.4, 4.2, '#9a6a42') + c(9.6, 21.4, 2.3, '#f2d2b0') + c(30.4, 21.4, 2.3, '#f2d2b0') + c(20, 21.4, 10.8, '#9a6a42') +
        c(16.6, 20.6, 4.6, '#f2d2b0') + c(23.4, 20.6, 4.6, '#f2d2b0') + '<ellipse cx="20" cy="26.4" rx="7.2" ry="5" fill="#f2d2b0"/>' +
        eyesAt(EYEPOS.v, h) + c(19, 25, .7, INK) + c(21, 25, .7, INK) + p('M16.8 27.8q3.2 2.6 6.4 0', 'none', st(1.4));
    },
    a: function (h) { // hedgehog
      return p('M7 25 8.6 15.6l3.4 3 1.6-9.4 3.8 5.4L20 7l2.6 7.6 3.8-5.4 1.6 9.4 3.4-3L33 25z', '#8a6d55') +
        '<ellipse cx="20" cy="24.4" rx="9.8" ry="8.4" fill="#f3dcc0"/>' + eyesAt(EYEPOS.a, h) + c(20, 26.6, 1.7, INK) + p('M17.6 29.4q2.4 1.4 4.8 0', 'none', st(1.1));
    },
    x: function (h) { // beaver
      return c(11.8, 13.4, 3.2, '#a46b3f') + c(28.2, 13.4, 3.2, '#a46b3f') + c(20, 21.6, 10.8, '#a46b3f') +
        '<ellipse cx="20" cy="26" rx="5.8" ry="4" fill="#e8c49c"/>' + eyesAt(EYEPOS.x, h) + '<ellipse cx="20" cy="24.2" rx="2.1" ry="1.5" fill="' + INK + '"/>' +
        '<rect x="18.2" y="27.4" width="3.6" height="3.8" rx=".9" fill="#ffffff"/>' + p('M20 27.6v3.4', 'none', st(.8, '#c9b8a6'));
    },
    k: function (h) { // koala
      return c(10.2, 15.2, 5.8, '#9aa3ad') + c(29.8, 15.2, 5.8, '#9aa3ad') + c(10.2, 15.2, 3.3, '#e9e6ef') + c(29.8, 15.2, 3.3, '#e9e6ef') + c(20, 22.2, 10.6, '#9aa3ad') +
        eyesAt(EYEPOS.k, h) + '<ellipse cx="20" cy="25.2" rx="2.7" ry="3.4" fill="#2a2a31"/>';
    },
  };
  var TOP = { r: 9.2, p: 11, w: 11.2, c: 9.6, d: 12.8, s: 11, e: 11, g: 13.6, b: 11.2, q: 11.2, m: 8, v: 10.8, a: 8.2, x: 11, k: 11.8 };
  function accessory(team, k) {
    var eyes = EYEPOS[team] || EYES.std;
    var t = TOP[team];
    if (k === 1) return eyes.map(function (e) { return c(e[0], e[1], 3.4, 'none', st(1.4)); }).join('') + p('M' + (eyes[0][0] + 3.4) + ' ' + eyes[0][1] + 'H' + (eyes[1][0] - 3.4), 'none', st(1.4));
    if (k === 2) return p('M13 ' + (t + 1.4) + 'Q20 ' + (t - 7.4) + ' 27 ' + (t + 1.4) + 'z', INK) + p('M24.6 ' + (t + .6) + 'h5.4', 'none', st(2)) + c(20, t - 2.6, 1, 'var(--c, #ff4a1c)');
    if (k === 3) return p('M27.4 ' + (t + 1) + 'l-4.4-2.6v5.2zM27.4 ' + (t + 1) + 'l4.4-2.6v5.2z', '#ff5c8a') + c(27.4, t + 1, 1.3, '#ff3d72');
    if (k === 4) return p('M8.6 22.4a11.4 11.4 0 0 1 22.8 0', 'none', st(2.2)) + '<rect x="6.4" y="19.4" width="4" height="7.4" rx="1.8" fill="' + INK + '"/><rect x="29.6" y="19.4" width="4" height="7.4" rx="1.8" fill="' + INK + '"/>';
    return '';
  }
  function eliteAnimal(team, base, n) {
    var acc = [0, 1, 4][n % 3], look = Math.floor(n / 3) % 3, t = TOP[base];
    var crown = p('M13.4 ' + (t + 2) + 'L14.4 ' + (t - 3.6) + 'l3.2 2.8L20 ' + (t - 5.2) + 'l2.4 4.4 3.2-2.8 1 5.6z', GOLD) + c(20, t - 5.2, 1, '#fff3c4') + c(14.4, t - 3.6, .8, '#fff3c4') + c(25.6, t - 3.6, .8, '#fff3c4');
    var blush = n % 2 === 1 && base !== 'c' && base !== 'e' ? c(12.6, 26, 1.7, PINK, ' opacity=".6"') + c(27.4, 26, 1.7, PINK, ' opacity=".6"') : '';
    var spark = n >= 9 ? STAR(33, 8, 3, GOLD) + STAR(7.4, 33, 2.2, GOLD) : '';
    return spark + ANIMAL[base](look) + blush + accessory(base, acc) + crown;
  }
  function animal(team, n) {
    var acc = n % 5, happy = n < 5 ? 0 : n < 10 ? 1 : 2;
    var blush = n % 2 === 1 && team !== 'c' && team !== 'e' ? c(12.6, 26, 1.7, PINK, ' opacity=".6"') + c(27.4, 26, 1.7, PINK, ' opacity=".6"') : '';
    return ANIMAL[team](happy) + blush + accessory(team, acc);
  }

  /* ---------- emblems: a team symbol on a pattern of its own ---------- */
  var GLYPH = {
    r: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/>',
    p: '<path d="M5.5 21V3.5"/><path d="M5.5 4h12l-2.4 4.2L17.5 12.4h-12"/>',
    w: '<path d="M12 20h8.5"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    c: '<path d="M8.5 6.5 3 12l5.5 5.5M15.5 6.5 21 12l-5.5 5.5"/>',
    d: '<path d="M12 2.8 20.6 12 12 21.2 3.4 12z"/><path d="M3.4 12h17.2M12 2.8 8.4 12 12 21.2 15.6 12z"/>',
    s: '<ellipse cx="12" cy="12" rx="9.4" ry="3.8"/><ellipse cx="12" cy="12" rx="9.4" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.4" ry="3.8" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    e: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    g: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7.5 10.2v4.6M5.2 12.5h4.6"/><circle cx="16" cy="11.4" r=".9" fill="currentColor"/><circle cx="18.2" cy="13.8" r=".9" fill="currentColor"/>',
    b: '<path d="M3.5 20.5h17M7 20.5v-6M12 20.5V9M17 20.5V4.5"/>',
    q: '<path d="M12 2.8 20 6v6c0 4.6-3.4 8.2-8 9.2-4.6-1-8-4.6-8-9.2V6z"/><path d="M8.4 12.2l2.6 2.6 4.6-5"/>',
    m: '<path d="M9 18.5V5.6l10.5-2.1v12.6"/><circle cx="6.6" cy="18.5" r="2.5"/><circle cx="17" cy="16.1" r="2.5"/>',
    v: '<rect x="2.8" y="5" width="18.4" height="14" rx="3.6"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
    a: '<rect x="6.2" y="6.2" width="11.6" height="11.6" rx="2.6"/><path d="M9.6 2.6v3.6M14.4 2.6v3.6M9.6 17.8v3.6M14.4 17.8v3.6M2.6 9.6h3.6M2.6 14.4h3.6M17.8 9.6h3.6M17.8 14.4h3.6"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
    x: '<path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.2"/>',
    k: '<path d="M3.5 11.6 12 4l8.5 7.6"/><path d="M5.8 10v9.6h12.4V10"/><path d="M10 19.6v-5h4v5"/>',
  };
  function pattern(n) {
    var W = '#ffffff', o = ' opacity=".26"', out = '', i, j;
    if (n === 0) { for (i = -40; i < 40; i += 7) out += p('M' + i + ' 0l40 40', 'none', st(2.6, W)); return '<g' + o + '>' + out + '</g>'; }
    if (n === 1) { for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) out += c(3.4 + i * 6.6, 3.4 + j * 6.6, 1.3, W); return '<g' + o + '>' + out + '</g>'; }
    if (n === 2) { for (i = 1; i < 6; i++) out += c(20, 20, i * 4.6, 'none', st(1.5, W)); return '<g' + o + '>' + out + '</g>'; }
    if (n === 3) { for (i = 4; i < 44; i += 7.5) out += p('M-2 ' + i + 'q5-4 10 0t10 0 10 0 10 0 10 0', 'none', st(1.6, W)); return '<g' + o + '>' + out + '</g>'; }
    if (n === 4) { for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) if ((i + j) % 2) out += '<rect x="' + i * 8 + '" y="' + j * 8 + '" width="8" height="8" fill="' + W + '"/>'; return '<g opacity=".18">' + out + '</g>'; }
    if (n === 5) { for (i = 0; i < 16; i++) { var a = i * Math.PI / 8; out += p('M20 20L' + (20 + Math.cos(a) * 32).toFixed(1) + ' ' + (20 + Math.sin(a) * 32).toFixed(1), 'none', st(1.8, W)); } return '<g' + o + '>' + out + '</g>'; }
    if (n === 6) { for (i = 4; i < 46; i += 8) out += p('M-2 ' + i + 'l7-5 7 5 7-5 7 5 7-5 7 5', 'none', st(1.7, W)); return '<g' + o + '>' + out + '</g>'; }
    if (n === 7) { for (i = 5; i < 40; i += 7.5) out += p('M' + i + ' 0V40M0 ' + i + 'H40', 'none', st(1.1, W)); return '<g' + o + '>' + out + '</g>'; }
    if (n === 8) return c(33, 7, 15, W, ' opacity=".2"') + c(5, 36, 11, W, ' opacity=".16"');
    for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) out += p('M' + (i * 8 + 4) + ' ' + (j * 8 + 1.6) + 'l3.4 5.6h-6.8z', W);
    return '<g opacity=".22">' + out + '</g>';
  }
  function eliteEmblem(base, n) {
    var badge = n === 10 ? c(20, 20, 11.4, GOLD) + c(20, 20, 11.4, 'none', st(1.6, '#fff3c4')) : STAR(20, 20.6, 14.6, GOLD);
    return pattern(n % 10) + badge + '<g transform="translate(14.6 15.2) scale(.45)" fill="none" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--c, #2b2d6e);color:var(--c, #2b2d6e)">' + GLYPH[base] + '</g>';
  }
  function emblem(team, n) {
    var badge = n >= 10 ? p('M20 8.4 30 14.2v11.6L20 31.6 10 25.8V14.2z', '#ffffff', st(2.4, '#ffffff')) : n % 2 ? '<rect x="9.2" y="9.2" width="21.6" height="21.6" rx="7" fill="#ffffff"/>' : c(20, 20, 11.2, '#ffffff');
    return pattern(n % 10) + badge + '<g transform="translate(12.8 12.8) scale(.6)" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--c, #2f6bff);color:var(--c, #2f6bff)">' + GLYPH[team] + '</g>';
  }

  /* ---------- secret agents: neon on black, each with dark glasses ---------- */
  var NEON = '#7cf7ff', NEON2 = '#c77dff';
  var ring = function (n) { return '<rect x="1.6" y="1.6" width="36.8" height="36.8" rx="10.4" fill="none"' + st(1.5, n % 2 ? NEON2 : NEON) + ' opacity=".9"/>'; };
  var shades = function (pos) { return pos.map(function (e) { return '<rect x="' + (e[0] - 3.4) + '" y="' + (e[1] - 2.3) + '" width="6.8" height="4.6" rx="2" fill="#0b0b12"/>'; }).join('') + p('M' + (pos[0][0] + 3.4) + ' ' + (pos[0][1] - .8) + 'H' + (pos[1][0] - 3.4), 'none', st(1.3, '#0b0b12')) + pos.map(function (e) { return p('M' + (e[0] - 2.2) + ' ' + (e[1] - 1) + 'h1.8', 'none', st(.9, NEON)); }).join(''); };
  var KEY = '<circle cx="12" cy="9.6" r="3.4"/><path d="M10.6 12.4 9.4 20h5.2l-1.2-7.6"/>';
  var SECRET_BASE = ['r', 'p', 'w', 'c', 'd', 's', 'e', 'g', 'b', 'q', 'm', 'v'];
  function secretAvatar(style, n) {
    if (style === 'animal') { var b = SECRET_BASE[n % 12]; return ANIMAL[b](0) + shades(EYEPOS[b] || EYES.std) + ring(n); }
    if (style === 'emblem') {
      var badge = n >= 10 ? p('M20 8.4 30 14.2v11.6L20 31.6 10 25.8V14.2z', '#14141f', st(1.8, NEON)) : n % 2 ? '<rect x="9.2" y="9.2" width="21.6" height="21.6" rx="7" fill="#14141f"' + st(1.8, NEON2) + '/>' : c(20, 20, 11.2, '#14141f', st(1.8, NEON));
      return '<g style="filter:hue-rotate(160deg)">' + pattern(n % 10) + '</g>' + badge + '<g transform="translate(12.8 12.8) scale(.6)" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="stroke:' + (n % 2 ? NEON2 : NEON) + '">' + KEY + '</g>';
    }
    return robot(n % 15, n) + '<rect x="12" y="17.4" width="16" height="5.6" rx="2.8" fill="#0b0b12"/>' + p('M14 20.2h12', 'none', st(1.6, n % 2 ? NEON2 : NEON)) + ring(n);
  }
  F.LOCKED = function () { return svg(c(20, 20, 12, '#1d1d2a') + p('M16 16.2a4.2 4.2 0 1 1 6 3.8c-1.2.6-2 1.4-2 2.6v1', 'none', st(2.4, '#8a8aa0')) + c(20, 27.4, 1.5, '#8a8aa0')); };

  F.ICON_STYLES = [['robot', 'ロボット'], ['animal', '動物'], ['emblem', '記号']];
  F.ANIMALS = { r: 'フクロウ', p: 'キツネ', w: 'ネコ', c: 'ペンギン', d: 'ウサギ', s: 'クマ', e: 'パンダ', g: 'カエル', b: 'イヌ', q: 'アライグマ', m: 'ヒツジ', v: 'サル', a: 'ハリネズミ', x: 'ビーバー', k: 'コアラ' };
  F.avatar = function (id, style) {
    var w = who(id), base = w.a.elite ? F.team(w.a.team).base : null, body;
    if (w.a.secret) body = secretAvatar(style, w.n);
    else if (base) body = style === 'animal' ? eliteAnimal(w.a.team, base, w.n) : style === 'emblem' ? eliteEmblem(base, w.n) : robot(w.ti, w.n) + STAR(32.6, 7.6, 4.2, GOLD);
    else body = style === 'animal' ? animal(w.a.team, w.n) : style === 'emblem' ? emblem(w.a.team, w.n) : robot(w.ti, w.n);
    return svg(body);
  };
})();
