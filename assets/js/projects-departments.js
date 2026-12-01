// ============================================
// DEPARTMENT FILTER FOR PROJECTS
// Edit only the two blocks below to change what the filter shows:
//   DEPARTMENTS = the chips (label + colour)
//   MATRIX      = which departments each project is relevant to
// A project key must match its data-project="..." attribute in index.html.
// Chips are built from the departments actually used in MATRIX, so adding a
// project or a department here is all that is needed.
// ============================================
(function () {
	var DEPARTMENTS = [
		{ id: 'finance',    label: 'Finance',     color: '#5bbf6a' },
		{ id: 'sales',      label: 'Sales',       color: '#f0914a' },
		{ id: 'hr',         label: 'HR',          color: '#e47aa8' },
		{ id: 'marketing',  label: 'Marketing',   color: '#b88de8' },
		{ id: 'operations', label: 'Operations',  color: '#5b8def' },
		{ id: 'it',         label: 'IT Security', color: '#e66a5e' },
		{ id: 'management', label: 'Management',  color: '#4fc3d9' }
	];

	var ALL = DEPARTMENTS.map(function (d) { return d.id; });

	var MATRIX = {
		'nomos-ai':       ['finance', 'operations', 'management'],
		'databricks':     ALL,
		'jira-docs':      ALL,
		'support-desk':   ALL,
		'n8n':            ALL,
		'data-academy':   ALL,
		'process-mining': ['finance', 'management'],
		'governance':     ALL,
		'power-apps':     ['hr'],
		'eni-course':     ALL,
		'tableau-cv':     [],
		'esp32':          [],
		'smart-home':     [],
		'sunrise':        []
	};

	document.addEventListener('DOMContentLoaded', function () {
		var items = Array.prototype.slice.call(document.querySelectorAll('.project-expander-item[data-project]'));
		var categories = Array.prototype.slice.call(document.querySelectorAll('.projects-category'));
		var filter = document.getElementById('deptFilter');
		var chipsBox = document.getElementById('deptChips');
		var status = document.getElementById('deptStatus');
		if (!items.length) return;

		// Category counts come from the page itself.
		categories.forEach(function (cat) {
			var n = cat.querySelectorAll('.project-expander-item').length;
			var el = cat.querySelector('.category-count');
			if (el) el.textContent = n;
		});

		if (!filter || !chipsBox) return;

		var used = {};
		Object.keys(MATRIX).forEach(function (k) { MATRIX[k].forEach(function (d) { used[d] = true; }); });
		var depts = DEPARTMENTS.filter(function (d) { return used[d.id]; });
		var byId = {};
		depts.forEach(function (d) { byId[d.id] = d; });

		// Small coloured dots on every project title (always visible, subtle).
		items.forEach(function (item) {
			var list = (MATRIX[item.getAttribute('data-project')] || []).filter(function (d) { return byId[d]; });
			var header = item.querySelector('.project-expander-header');
			var icon = header && header.querySelector('.expander-icon');
			if (!header || !list.length) return;
			var dots = document.createElement('span');
			dots.className = 'dept-dots';
			dots.setAttribute('aria-label', 'Relevant to: ' + list.map(function (d) { return byId[d].label; }).join(', '));
			list.forEach(function (d) {
				var dot = document.createElement('i');
				dot.className = 'dept-dot';
				dot.setAttribute('data-dept', d);
				dot.title = byId[d].label;
				dot.style.setProperty('--dept-color', byId[d].color);
				dots.appendChild(dot);
			});
			header.insertBefore(dots, icon);
		});

		var selected = [];

		function render() {
			var active = selected.length > 0;
			var matches = 0;

			items.forEach(function (item) {
				var list = MATRIX[item.getAttribute('data-project')] || [];
				var hit = selected.filter(function (d) { return list.indexOf(d) !== -1; });
				item.classList.toggle('dept-match', active && hit.length > 0);
				item.classList.toggle('dept-dim', active && hit.length === 0);
				if (active && hit.length) {
					matches++;
					item.style.setProperty('--dept-color', byId[hit[0]].color);
				} else {
					item.style.removeProperty('--dept-color');
				}
				Array.prototype.forEach.call(item.querySelectorAll('.dept-dot'), function (dot) {
					dot.classList.toggle('on', selected.indexOf(dot.getAttribute('data-dept')) !== -1);
				});
			});

			categories.forEach(function (cat) {
				var has = cat.querySelector('.project-expander-item.dept-match');
				cat.classList.toggle('dept-dim', active && !has);
				if (active && has && !cat.classList.contains('expanded')) {
					cat.classList.add('expanded');
					var h = cat.querySelector('.projects-category-header');
					if (h) h.setAttribute('aria-expanded', 'true');
				}
			});

			Array.prototype.forEach.call(chipsBox.querySelectorAll('.dept-chip'), function (chip) {
				var on = selected.indexOf(chip.getAttribute('data-dept')) !== -1;
				chip.classList.toggle('on', on);
				chip.setAttribute('aria-pressed', String(on));
			});

			if (!active) {
				status.textContent = '';
			} else {
				var names = selected.map(function (d) { return byId[d].label; }).join(' + ');
				status.textContent = matches + ' of ' + items.length + ' projects relevant to ' + names + '. Others are greyed out.';
			}
		}

		depts.forEach(function (d) {
			var chip = document.createElement('button');
			chip.type = 'button';
			chip.className = 'dept-chip';
			chip.setAttribute('data-dept', d.id);
			chip.setAttribute('aria-pressed', 'false');
			chip.style.setProperty('--dept-color', d.color);
			chip.innerHTML = '<i class="dept-chip-dot"></i><span></span>';
			chip.lastChild.textContent = d.label;
			chip.addEventListener('click', function () {
				var i = selected.indexOf(d.id);
				if (i === -1) selected.push(d.id); else selected.splice(i, 1);
				render();
			});
			chipsBox.appendChild(chip);
		});

		var reset = document.createElement('button');
		reset.type = 'button';
		reset.className = 'dept-reset';
		reset.textContent = 'Show all';
		reset.addEventListener('click', function () { selected = []; render(); });
		chipsBox.appendChild(reset);

		filter.hidden = false;
		render();
	});
})();
