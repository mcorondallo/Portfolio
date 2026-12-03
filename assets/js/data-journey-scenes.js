// ============================================
// DATA JOURNEY SCENES: one small looping animation per step,
// shown at the top of the "How I can help you" panel.
// Pure SVG + CSS (styles in theme.css, section "Data journey scenes").
// Base styles are the finished picture, so with reduced motion the
// scene simply shows its end state.
// ============================================
(function () {
	var W = 360, H = 110;

	function g(x, y, cls, inner, style) {
		return '<g class="sc-g ' + (cls || '') + '" transform="translate(' + x + ',' + y + ')"' + (style ? ' style="' + style + '"' : '') + '>' + inner + '</g>';
	}
	var SHEET = '<rect width="24" height="18" rx="2"/><path d="M0 6h24M0 12h24M8 0v18"/>';
	var DB = '<ellipse cx="11" cy="3" rx="11" ry="3"/><path d="M0 3v14c0 1.7 4.9 3 11 3s11-1.3 11-3V3"/><path d="M0 10c0 1.7 4.9 3 11 3s11-1.3 11-3"/>';
	var DOC = '<path d="M0 0h12l6 6v16H0z"/><path d="M12 0v6h6M4 11h10M4 15h10"/>';
	var PERSON = '<circle cx="7" cy="5" r="4"/><path d="M0 18c0-4 3-7 7-7s7 3 7 7"/>';

	// a glyph drawn twice: dim base + gold copy that lights up in a wave
	function lit(x, y, shape, delay, dur) {
		return g(x, y, 'sc-dim', shape) +
			g(x, y, 'sc-gold sc-wave', shape, '--d:' + delay + 's;--dur:' + (dur || 6) + 's');
	}
	function line(x1, y1, x2, y2, cls, delay, dur) {
		var len = Math.ceil(Math.hypot(x2 - x1, y2 - y1)) + 2;
		return '<path class="' + cls + '" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="--len:' + len + ';--d:' + (delay || 0) + 's;--dur:' + (dur || 6) + 's"/>';
	}
	// a dot travelling from (x1,y1) to (x2,y2)
	function packet(x1, y1, x2, y2, cls, delay, dur, r, color) {
		return '<circle class="sc-move ' + cls + '" cx="' + x1 + '" cy="' + y1 + '" r="' + (r || 2.6) + '" style="--dx:' + (x2 - x1) + 'px;--dy:' + (y2 - y1) + 'px;--d:' + delay + 's;--dur:' + (dur || 2.4) + 's' + (color ? ';fill:' + color : '') + '"/>';
	}
	function ring(cx, cy, r, delay) {
		return '<circle class="sc-ring" cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="--d:' + (delay || 0) + 's"/>';
	}
	function svg(body) {
		return '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true" focusable="false">' + body + '</svg>';
	}

	var FIN = '#5bbf6a', SALES = '#f0914a', OPS = '#5b8def', RED = '#e66a5e';

	var S = {};

	// 1. Sources: scattered files and systems get mapped to one clear picture
	S.sources = (function () {
		var hub = [180, 55];
		var items = [
			[22, 14, SHEET, 34, 23], [28, 70, DB, 39, 80], [96, 40, DOC, 105, 51],
			[300, 14, DB, 311, 24], [296, 74, SHEET, 308, 83], [252, 44, DOC, 261, 55]
		];
		var b = g(27, 19, 'sc-dim sc-dup', SHEET); // a duplicate that disappears
		items.forEach(function (it, i) {
			var d = i * 0.45;
			b += line(it[3], it[4], hub[0], hub[1], 'sc-link sc-draw', d);
			b += lit(it[0], it[1], it[2], d + 0.4);
		});
		b += ring(hub[0], hub[1], 12, 0) + '<circle class="sc-hub" cx="180" cy="55" r="12"/><circle class="sc-fill-gold" cx="180" cy="55" r="3.5"/>';
		return { svg: svg(b), caption: 'Scattered sources → one clear map of what to trust' };
	})();

	// 2. Collect: data flows in on a schedule, no copy and paste
	S.collect = (function () {
		var b = '';
		var src = [[16, 10, SHEET, 40, 19], [19, 45, DB, 41, 55], [21, 80, DOC, 39, 91]];
		src.forEach(function (s, i) {
			b += g(s[0], s[1], 'sc-dim', s[2]);
			b += line(s[3] + 2, s[4], 150, 55, 'sc-link', 0);
			b += packet(s[3] + 2, s[4], 150, 55, 'sc-fill-dim', i * 0.8, 2.4);
		});
		b += '<rect class="sc-gold-stroke" x="150" y="38" width="60" height="34" rx="4"/>';
		b += '<circle class="sc-gear" cx="180" cy="55" r="9"/>';
		// clock: the schedule
		b += '<circle class="sc-dim-stroke" cx="180" cy="16" r="9"/><path class="sc-hand" d="M180 16V10"/>';
		b += line(210, 55, 296, 55, 'sc-link', 0);
		for (var i = 0; i < 3; i++) b += packet(212, 55, 294, 55, 'sc-fill-gold', 0.3 + i * 0.8, 2.4);
		// the report that refreshes itself
		b += '<rect class="sc-gold-stroke" x="298" y="38" width="44" height="34" rx="3"/>';
		[[306, 12], [316, 20], [326, 16], [336, 24]].forEach(function (bar, i) {
			if (bar[0] > 334) return;
			b += '<rect class="sc-bar sc-fill-gold" x="' + bar[0] + '" y="' + (66 - bar[1]) + '" width="6" height="' + bar[1] + '" style="--d:' + (i * 0.2) + 's;--dur:2.4s"/>';
		});
		return { svg: svg(b), caption: 'Collected automatically, on a schedule: no more copy and paste' };
	})();

	// 3. Combine: many sources, one shared store, every team served
	S.combine = (function () {
		var b = '';
		var src = [[14, 12, SHEET, FIN, 40, 21], [16, 46, DB, SALES, 40, 56], [18, 80, DOC, OPS, 38, 91]];
		src.forEach(function (s, i) {
			b += g(s[0], s[1], '', s[2], 'stroke:' + s[3]);
			b += line(s[4] + 2, s[5], 163, 58, 'sc-link', 0);
			b += packet(s[4] + 2, s[5], 163, 58, '', i * 0.7, 2.1, 2.6, s[3]);
		});
		// the shared store (data warehouse)
		b += '<g class="sc-store"><ellipse cx="190" cy="34" rx="25" ry="6"/><path d="M165 34v44c0 3.3 11.2 6 25 6s25-2.7 25-6V34"/><path d="M165 50c0 3.3 11.2 6 25 6s25-2.7 25-6M165 64c0 3.3 11.2 6 25 6s25-2.7 25-6"/></g>';
		var out = [[300, 12, 'FINANCE'], [300, 46, 'SALES'], [300, 80, 'OPS']];
		out.forEach(function (o, i) {
			b += line(217, 58, o[0] - 2, o[1] + 11, 'sc-link', 0);
			b += packet(217, 58, o[0] - 2, o[1] + 11, 'sc-fill-gold', 0.5 + i * 0.7, 2.1);
			b += '<rect class="sc-gold-stroke" x="' + o[0] + '" y="' + o[1] + '" width="52" height="22" rx="3"/>';
			b += '<text class="sc-text" x="' + (o[0] + 26) + '" y="' + (o[1] + 14) + '" text-anchor="middle">' + o[2] + '</text>';
		});
		return { svg: svg(b), caption: 'Many sources → one shared store → the same numbers for every team' };
	})();

	// 4. Clean & shape: errors and duplicates removed, calculations defined once
	S.shape = (function () {
		var b = '<path class="sc-filter" d="M184 8V102"/>';
		var good = [[24, 22], [60, 40], [38, 78], [92, 18], [110, 64], [70, 94], [130, 36], [18, 52], [100, 88]];
		good.forEach(function (p, i) {
			var tx = 228 + (i % 3) * 18, ty = 37 + Math.floor(i / 3) * 18;
			b += '<circle class="sc-settle" cx="' + p[0] + '" cy="' + p[1] + '" r="4" style="--dx:' + (tx - p[0]) + 'px;--dy:' + (ty - p[1]) + 'px;--d:' + (i * 0.22) + 's"/>';
		});
		[[50, 60], [124, 14], [142, 86]].forEach(function (p, i) {
			b += '<circle class="sc-reject" cx="' + p[0] + '" cy="' + p[1] + '" r="4" style="fill:' + RED + ';--dx:' + (180 - p[0]) + 'px;--dy:0px;--d:' + (0.3 + i * 0.5) + 's"/>';
		});
		b += '<text class="sc-sigma sc-wave" x="316" y="64" text-anchor="middle" style="--d:2.2s;--dur:4.5s">Σ</text>';
		return { svg: svg(b), caption: 'Errors and duplicates removed, calculations defined once' };
	})();

	// 5. Secure: each person sees only their own rows
	S.secure = (function () {
		var b = '<g class="sc-gold-stroke"><path d="M18 34l14-4 14 4v12c0 10-8 16-14 19-6-3-14-9-14-19z"/><rect x="26" y="45" width="12" height="9" rx="1.5"/><path d="M28.5 45v-3a3.5 3.5 0 0 1 7 0v3"/></g>';
		var rows = [18, 40, 62, 84];
		rows.forEach(function (y) {
			b += '<rect class="sc-row" x="100" y="' + y + '" width="132" height="16" rx="2"/>';
			b += '<path class="sc-cells" d="M108 ' + (y + 8) + 'h30M146 ' + (y + 8) + 'h40M194 ' + (y + 8) + 'h30"/>';
		});
		var people = [[302, 12, 1], [302, 46, 3], [302, 80, 0]]; // person → the row they may see
		people.forEach(function (p, i) {
			var ry = rows[p[2]], d = i * 2;
			b += g(p[0], p[1], 'sc-dim', PERSON);
			b += '<g class="sc-turn" style="--d:' + d + 's">' +
				'<rect class="sc-band" x="100" y="' + ry + '" width="132" height="16" rx="2"/>' +
				'<path class="sc-gold-stroke" d="M298 ' + (p[1] + 10) + 'L234 ' + (ry + 8) + '"/>' +
				g(p[0], p[1], 'sc-gold', PERSON) + '</g>';
		});
		return { svg: svg(b), caption: 'Each person sees only the rows their job requires' };
	})();

	// 6. See & decide: what happened, then what is coming next
	S.decide = (function () {
		var b = '<path class="sc-link" d="M20 94H344"/>';
		var bars = [30, 42, 38, 55, 64];
		bars.forEach(function (h, i) {
			b += '<rect class="sc-bar sc-fill-gold" x="' + (30 + i * 30) + '" y="' + (94 - h) + '" width="18" height="' + h + '" style="--d:' + (i * 0.15) + 's"/>';
		});
		b += '<path class="sc-now" d="M184 10V94"/><text class="sc-text" x="184" y="8" text-anchor="middle">NOW</text>';
		b += '<path class="sc-forecast sc-wave" d="M159 30L214 24 258 40 300 60" style="--d:1.2s"/>';
		[[214, 24], [258, 40]].forEach(function (p, i) {
			b += '<circle class="sc-fill-gold sc-wave" cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" style="--d:' + (1.4 + i * 0.3) + 's"/>';
		});
		b += ring(300, 60, 6, 2.1) + '<circle class="sc-flag sc-wave" cx="300" cy="60" r="5" style="--d:2s"/>';
		b += '<text class="sc-text sc-wave" x="300" y="80" text-anchor="middle" style="--d:2.2s">RISK FLAGGED</text>';
		return { svg: svg(b), caption: 'From what happened to what comes next, flagged before it hurts' };
	})();

	// 7. Learn & adopt: one trainer → champions → the whole company
	S.adopt = (function () {
		var b = '';
		b += lit(30, 46, PERSON, 0);
		var champs = [19, 55, 91];
		champs.forEach(function (cy, i) {
			b += line(46, 55, 128, cy, 'sc-link sc-draw', 0.3 + i * 0.1);
			b += lit(130, cy - 9, PERSON, 0.8 + i * 0.1);
			[-12, 0, 12].forEach(function (o, j) {
				var y = cy + o;
				b += line(147, cy, 236, y, 'sc-link sc-draw', 1.2 + i * 0.1);
				b += '<circle class="sc-node-dim" cx="240" cy="' + y + '" r="4"/>';
				b += '<circle class="sc-fill-gold sc-wave" cx="240" cy="' + y + '" r="4" style="--d:' + (1.7 + i * 0.1) + 's"/>';
				// each person passes it on: a chain to the right
				[[288, 3.5, 2.1], [334, 2.6, 2.5]].forEach(function (n, k) {
					var x0 = k ? 291.5 : 244;
					b += line(x0, y, n[0] - n[1], y, 'sc-link sc-draw', n[2] + j * 0.08);
					b += '<circle class="sc-node-dim" cx="' + n[0] + '" cy="' + y + '" r="' + n[1] + '"/>';
					b += '<circle class="sc-fill-gold sc-wave" cx="' + n[0] + '" cy="' + y + '" r="' + n[1] + '" style="--d:' + (n[2] + 0.4 + j * 0.08) + 's"/>';
				});
			});
		});
		b += '<text class="sc-text" x="37" y="84" text-anchor="middle">TRAINING</text>';
		return { svg: svg(b), caption: 'Training → department champions → the whole company' };
	})();

	window.DJ_SCENES = S;
})();
