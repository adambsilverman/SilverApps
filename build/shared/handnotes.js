/* SilverApps hand-drawn notation (Adam, Dec 31 2026): every VexFlow score draws its noteheads and flags in the
   hand-drawn style of "Writing music by hand" (tilted ovals one space tall; flags as curved pen strokes on the right of
   the stem). Clefs, accidentals, rests, time signatures and dynamics use Petaluma, VexFlow's handwritten-style music
   font (Adam, Jan 2 2027), with Bravura as the fallback for any glyph Petaluma lacks.
   Inserted after VexFlow in every page by build/externalize.py.   Off switch: window.SA_ENGRAVED = true before VexFlow draws. */
(function () {
  var VF = window.Vex && Vex.Flow;
  if (!VF || !VF.NoteHead || VF.NoteHead.prototype.__hand) return;
  try {
    var pf = VF.Font && VF.Font.load("Petaluma");
    if (!window.SA_ENGRAVED && pf && pf.hasData && pf.hasData() && VF.setMusicFont) {
      // Petaluma's time-signature digits are up to twice as tall as Bravura's and stick out of the staff (Adam wants
      // them inside it): scale each one to the height of the Bravura glyph of the same name.
      var bf = VF.Font.load("Bravura"), pg = pf.getGlyphs(), bg = bf.hasData() ? bf.getGlyphs() : {};
      Object.keys(pg).forEach(function (k) {
        var p = pg[k], b = bg[k];
        if (!/^timeSig/.test(k) || !b || p.__fit) return;
        var f = Math.min(1, (b.y_max - b.y_min) / (p.y_max - p.y_min));
        if (f < 0.999) {
          p.o = p.o.replace(/-?\d+(\.\d+)?/g, function (v) { return String(Math.round(parseFloat(v) * f)); });
          ["x_min", "x_max", "y_min", "y_max", "ha"].forEach(function (a) { if (typeof p[a] === "number") p[a] = Math.round(p[a] * f); });
        }
        p.__fit = 1;
      });
      VF.setMusicFont("Petaluma", "Bravura", "Gonville", "Custom");
      // match the pen weight of Petaluma's clefs and accidentals: thicker stems, and a pen stroke around the
      // (shrunken) time-signature digits so they aren't lighter than the clef beside them
      VF.STEM_WIDTH = 2.2;
      if (VF.TimeSignature && !VF.TimeSignature.prototype.__pen) {
        var drawTS = VF.TimeSignature.prototype.draw;
        VF.TimeSignature.prototype.draw = function () {
          var st = this.checkStave(), ctx = st.checkContext(), fill = ctx.fill, sp = st.getSpacingBetweenLines ? st.getSpacingBetweenLines() : 10;
          ctx.fill = function () { var r = fill.apply(this, arguments); this.save(); this.setLineWidth(0.13 * sp); this.setStrokeStyle(this.attributes && this.attributes.fill || "#000"); this.stroke(); this.restore(); return r; };
          try { return drawTS.apply(this, arguments); } finally { ctx.fill = fill; }
        };
        VF.TimeSignature.prototype.__pen = true;
      }
    }
  } catch (e) {}
  var K = 0.5523;
  // a rotated ellipse as four cubic curves; dir -1 draws it the other way round (cuts a hole with nonzero fill)
  function ell(ctx, cx, cy, rx, ry, deg, dir, start) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    function P(x, y) { return [cx + x * c - y * s, cy + x * s + y * c]; }
    var q = dir > 0 ? [[rx, 0], [0, ry], [-rx, 0], [0, -ry]] : [[rx, 0], [0, -ry], [-rx, 0], [0, ry]];
    var p0 = P(q[0][0], q[0][1]);
    if (start) ctx.moveTo(p0[0], p0[1]); else ctx.moveTo(p0[0], p0[1]);
    for (var i = 0; i < 4; i++) {
      var A = q[i], B = q[(i + 1) % 4];
      var c1 = P(A[0] + K * B[0], A[1] + K * B[1]), c2 = P(B[0] + K * A[0], B[1] + K * A[1]), e = P(B[0], B[1]);
      ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e[0], e[1]);
    }
    ctx.closePath();
  }
  // horizontal radius that gives a tilted ellipse the wanted half-width
  function rxFor(halfW, ry, deg) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return Math.sqrt(Math.max(halfW * halfW - ry * ry * s * s, ry * ry)) / c;
  }
  var HEADS = { noteheadBlack: 1, noteheadHalf: 1, noteheadWhole: 1 };
  var drawHead = VF.NoteHead.prototype.draw;
  VF.NoteHead.prototype.draw = function () {
    if (window.SA_ENGRAVED || this.custom_glyph || this.noteType !== "n" || !HEADS[this.glyph_code]) return drawHead.apply(this, arguments);
    var ctx = this.checkContext(); this.setRendered();
    var sp = 10; try { sp = this.checkStave().getSpacingBetweenLines(); } catch (e) {}
    var scale = this.render_options.glyph_font_scale / VF.NOTATION_FONT_SCALE;
    sp *= scale;
    var w = this.glyphProps.getWidth(this.render_options.glyph_font_scale);
    var x = this.getAbsoluteX(), y = this.y, cx = x + w / 2;
    var code = this.glyph_code;
    ctx.beginPath();
    if (code === "noteheadWhole") {
      var ry = 0.5 * sp, rx = w / 2, deg = -14;
      ell(ctx, cx, y, rxFor(rx, ry, deg), ry, deg, 1, true);
      ell(ctx, cx, y, rxFor(rx, ry, deg) - 0.36 * sp, ry - 0.25 * sp, deg + 4, -1);
    } else {
      var ry2 = 0.47 * sp, deg2 = -22, rx2 = rxFor(w / 2, ry2, deg2);
      ell(ctx, cx, y, rx2, ry2, deg2, 1, true);
      if (code === "noteheadHalf") ell(ctx, cx, y, rx2 - 0.27 * sp, ry2 - 0.23 * sp, deg2, -1);
    }
    ctx.fill();
  };
  VF.NoteHead.prototype.__hand = true;

  // flags: a pen stroke from the stem tip, curving out to the right and back toward the notehead
  if (VF.StaveNote && VF.StaveNote.prototype.drawFlag) {
    var drawFlag = VF.StaveNote.prototype.drawFlag;
    var NF = { "8": 1, "16": 2, "32": 3, "64": 4 };
    VF.StaveNote.prototype.drawFlag = function () {
      var n = NF[this.duration];
      if (window.SA_ENGRAVED || !n || !this.shouldDrawFlag() || this.getStaveNoteScale && this.getStaveNoteScale() !== 1) return drawFlag.apply(this, arguments);
      var ctx = this.checkContext();
      var sp = 10; try { sp = this.checkStave().getSpacingBetweenLines(); } catch (e) {}
      var ext = this.getStemExtents(), x = this.getStemX(), d = this.getStemDirection() === VF.Stem.DOWN ? -1 : 1;
      var tip = ext.topY, gap = 0.8 * sp;
      ctx.save();
      if (this.getStyle && this.getStyle()) this.applyStyle(ctx);
      for (var i = 0; i < n; i++) {
        var y0 = tip + d * i * gap, Y = function (v) { return y0 + d * v * sp; };
        var x0 = x + (d > 0 ? 0.08 * sp : -0.08 * sp);   // the stem's own edge
        ctx.beginPath();
        ctx.moveTo(x0, Y(0));
        ctx.bezierCurveTo(x0 + 0.3 * sp, Y(0.9), x0 + 1.45 * sp, Y(1.15), x0 + 1.2 * sp, Y(2.65));
        ctx.bezierCurveTo(x0 + 1.22 * sp, Y(1.6), x0 + 0.25 * sp, Y(1.05), x0, Y(0.5));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };
  }
})();
