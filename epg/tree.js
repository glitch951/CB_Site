//Draws the Questing Tree, same as Idea.cs, IdeaBoxes.cs and SpecStaples.cs.
(function (root) {
  'use strict';

  //Some values are inside of {__type, value}
  function field(save, key) {
    var v = save[key];
    return v && typeof v === 'object' && !Array.isArray(v) && 'value' in v ? v.value : v;
  }

  //Same as GameManager.CheckVariable. If it's not there then it's 0.
  function reader(save) {
    var map = new Map();
    (field(save, 'StoryVariables') || []).forEach(function (sv) {
      if (!sv || typeof sv.ID !== 'string') return;
      var id = sv.ID.toLowerCase();
      if (!map.has(id)) map.set(id, Number(sv.Index) || 0);
    });
    return function (name) { return map.get(name.replace(/ /g, '_').toLowerCase()) || 0; };
  }

  //One per quest. Keep the locked ones, since they show up as dots.
  function questStates(save, data) {
    var get = reader(save);
    var equipped = field(save, 'EquippedFeats') || [];
    return data.quests.map(function (q) {
      var unlocked = data.alwaysUnlocked.indexOf(q.id) >= 0 || get(q.unlock) > 0;
      var s = {
        id: q.id, title: q.title, locked: !unlocked, finished: false, ready: false,
        feats: [], color: null, lineColor: null, splats: [], cooldown: false
      };
      if (!unlocked) return s;
      s.finished = q.finish.some(function (v) { return get(v) >= 1; });
      s.color = data.colors.grey;
      if (!q.feats.length) {
        s.lineColor = s.finished ? data.colors.default : data.colors.lineGrey;
        if (s.finished) s.color = data.colors.default;
        return s;
      }
      s.lineColor = q.lineColor;
      q.feats.forEach(function (f) {
        if (get(f.var) !== 1 || !f.name) return;
        s.feats.push(f.name);
        s.color = f.color; //The last feat wins, same as in the game.
        if (equipped.indexOf(f.name) >= 0 && s.splats.indexOf(f.ability) < 0) s.splats.push(f.ability);
        if (get('LOCKED_' + f.var) === 1) s.cooldown = true;
      });
      //Finished but no feat picked yet. The game blinks here, so just use the normal color.
      s.ready = s.finished && !s.feats.length && q.feats.some(function (f) { return get(f.var) === 0; });
      if (s.ready) s.color = data.colors.default;
      return s;
    });
  }

  //The class and politics bars
  function stapleStates(save, data) {
    var get = reader(save);
    return data.staples.map(function (b) { return { var: b.var, value: get(b.var) }; });
  }

  //The icons are white, so color them here.
  function tint(img, color, size) {
    var c = document.createElement('canvas');
    c.width = c.height = Math.max(1, Math.ceil(size));
    var g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, c.width, c.height);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }

  //Same bend as UILineRenderer, but it doesn't move.
  function bend(a, b, wave) {
    if (wave === undefined) return [a, b];
    var dx = b[0] - a[0], dy = b[1] - a[1], long = Math.hypot(dx, dy) || 1, most = Math.min(long * 0.08, 9), out = [];
    for (var i = 0; i <= 24; i++) {
      var t = i / 24, s = Math.sin(wave + t) * Math.sin(t * Math.PI) * most;
      out.push([a[0] + dx * t - dy / long * s, a[1] + dy * t + dx / long * s]);
    }
    return out;
  }

  //The line belongs to the quest it starts from
  function treeLines(states, data, opts) {
    var byId = {}, shown = {}, out = [], half = function (q) { return data.slot.blocker.w * q.scale / 2; };
    data.quests.forEach(function (q) { byId[q.id] = q; });
    states.forEach(function (s) { shown[s.id] = !s.off && !(s.locked && opts.locked === false); });
    states.forEach(function (s) {
      var q = byId[s.id], from = [q.x, q.y];
      if (!shown[s.id] || s.locked) return;
      function add(key, to, end) {
        var points = bend(from, to, (opts.bends || {})[key]);
        out.push({ key: key, color: s.lineColor, width: q.lineWidth, points: points, parts: opts.cut ? opts.cut(points, half(q), end ? half(end) : 0, q.lineWidth) : [points] });
      }
      q.lineTargets.forEach(function (t) { if (shown[t]) add(s.id + '>' + t, [byId[t].x, byId[t].y], byId[t]); });
      if (q.lineEnd) add(s.id + '>', q.lineEnd);
    });
    return out;
  }

  //x, y is the middle of the tree. scale is pixels per unit.
  function drawTree(ctx, states, data, opts) {
    var k = opts.scale || 1, icons = opts.icons || {}, slot = data.slot;
    var byId = {};
    data.quests.forEach(function (q) { byId[q.id] = q; });
    var X = function (x) { return opts.x + x * k; };
    var Y = function (y) { return opts.y - y * k; };

    function circle(x, y, d) {
      ctx.beginPath();
      ctx.arc(X(x), Y(y), d * k / 2, 0, Math.PI * 2);
    }
    function picture(file, color, x, y, w) {
      if (!icons[file]) return;
      ctx.drawImage(tint(icons[file], color, w * k), X(x) - w * k / 2, Y(y) - w * k / 2, w * k, w * k);
    }

    ctx.save();
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'round';
    if (opts.background !== false) {
      ctx.fillStyle = data.background.color;
      circle(0, 0, data.background.diameter);
      ctx.fill();
    }
    if (opts.staples) drawStaples(ctx, opts.staples, data, X, Y, k, opts.font);

    //Draw all the lines first, so they don't end up on top of a quest.
    treeLines(states, data, opts).forEach(function (l) {
      ctx.strokeStyle = l.color;
      ctx.lineWidth = l.width * k;
      ctx.beginPath();
      l.parts.forEach(function (part) { part.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); }); });
      ctx.stroke();
    });
    if (opts.over) opts.over();
    states.forEach(function (s) {
      var q = byId[s.id];
      if (s.off || s.locked && opts.locked === false) return;
      if (opts.background !== false) {
        ctx.fillStyle = slot.blocker.color;
        circle(q.x, q.y, slot.blocker.w * q.scale);
        ctx.fill();
      } else {
        //Make a hole if the background is see-through
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        circle(q.x, q.y, slot.blocker.w * q.scale);
        ctx.fill();
        ctx.restore();
      }
      if (s.locked) {
        ctx.fillStyle = slot.locked.color;
        circle(q.x, q.y, slot.locked.w * q.scale);
        ctx.fill();
        return;
      }
      if (opts.splats !== false) s.splats.forEach(function (a) {
        var p = slot.splats[a];
        ctx.save();
        circle(q.x, q.y, slot.splatMask.w * q.scale);
        ctx.clip();
        picture(p.file, p.color, q.x + p.dx * q.scale, q.y + p.dy * q.scale, p.w * q.scale);
        ctx.restore();
      });
      ctx.save();
      if (q.mask.shape === 'circle') circle(q.x, q.y, q.mask.w);
      else {
        ctx.beginPath();
        ctx.rect(X(q.x - q.mask.w / 2), Y(q.y + q.mask.h / 2), q.mask.w * k, q.mask.h * k);
      }
      ctx.clip();
      picture(q.icon.file, s.color, q.x + q.icon.dx, q.y + q.icon.dy, q.icon.w);
      ctx.restore();
      if (s.cooldown) {
        var c = slot.cooldown;
        picture(c.file, c.color, q.x + c.dx * q.scale, q.y + c.dy * q.scale, c.w * q.scale);
      }
    });
    ctx.restore();
  }

  //The bars are on an arc. If its 0 then its just a faint line.
  function drawStaples(ctx, staples, data, X, Y, k, font) {
    var byVar = {};
    data.staples.forEach(function (b) { byVar[b.var] = b; });
    function bar(x, y, angle, w, from, to, color) {
      ctx.save();
      ctx.translate(X(x), Y(y));
      ctx.rotate(-angle * Math.PI / 180);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-w * k / 2, -to * k, w * k, (to - from) * k, w * k / 2);
      ctx.fill();
      ctx.restore();
    }
    function label(l, text) {
      ctx.save();
      ctx.translate(X(l.x), Y(l.y));
      ctx.rotate(-l.angle * Math.PI / 180);
      ctx.fillStyle = l.color;
      ctx.font = l.size * k + 'px ' + (font || 'serif');
      ctx.textBaseline = 'alphabetic';
      //1 left, 2 center, 4 right
      ctx.textAlign = { 1: 'left', 2: 'center', 4: 'right' }[l.align[0]] || 'left';
      var edge = { 1: 0, 2: 0.5, 4: 1 }[l.align[0]] || 0;
      ctx.fillText(text, (edge - l.pivot[0]) * l.w * k, (l.pivot[1] * l.h - l.size * 0.25) * k);
      ctx.restore();
    }
    staples.forEach(function (s) {
      var b = byVar[s.var], f = b.fill;
      var on = s.value > 0;
      var len = f.min + (f.max - f.min) * Math.max(0, Math.min(s.value, f.maxValue)) / f.maxValue;
      bar(b.x, b.y, b.angle, b.w, 0, b.h, on ? b.trackColor : b.emptyTrackColor);
      bar(f.x, f.y, b.angle, b.w, f.growsUp ? 0 : -len, f.growsUp ? len : 0, on ? b.color : b.emptyFillColor);
      if (on) {
        label(b.name, b.name.text);
        label(b.number, String(s.value));
      }
    });
  }

  //Load everything before drawing
  function loadIcons(data, folder) {
    var files = {};
    data.quests.forEach(function (q) { files[q.icon.file] = 1; });
    Object.keys(data.slot.splats).forEach(function (a) { files[data.slot.splats[a].file] = 1; });
    files[data.slot.cooldown.file] = 1;
    var out = {};
    return Promise.all(Object.keys(files).map(function (f) {
      return new Promise(function (ok, bad) {
        var img = new Image();
        //Needed to be able to save the picture
        img.crossOrigin = 'anonymous';
        img.onload = function () { out[f] = img; ok(); };
        img.onerror = function () { bad(new Error('Missing picture: ' + f)); };
        img.src = folder + encodeURIComponent(f);
      });
    })).then(function () { return out; });
  }

  var api = { questStates: questStates, stapleStates: stapleStates, drawTree: drawTree, treeLines: treeLines, loadIcons: loadIcons };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof window !== 'undefined' ? window : globalThis);
