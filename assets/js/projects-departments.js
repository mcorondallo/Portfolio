// ============================================
// DEPARTMENT FILTER FOR PROJECTS
// Edit only the two blocks below to change what the filter shows:
//   DEPARTMENTS = the chips (label + colour), in display order
//   MATRIX      = which departments each project is relevant to
// A project key must match its data-project="..." attribute in index.html.
// Chips are built from the departments actually used in MATRIX, so adding a
// project or a department here is all that is needed.
//
// Colour rule: a department colour only ever marks that department (its chip
// and its tag on a project). Titles never take a department colour; a project
// that matches the selection is highlighted in the site's gold, the rest are
// greyed out. With several departments selected, each matching project lists
// the selected departments it serves, one tag per department.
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
		'homelab':        [],
		'life-sim':       [],
		'esp32':          [],
		'smart-home':     [],
		'sunrise':        [],
		'retro-console':  []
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
			var el = cat.querySelector('.category-count');
			if (el) el.textContent = cat.querySelectorAll('.project-expander-item').length;
		});

		if (!filter || !chipsBox) return;

		var used = {};
		Object.keys(MATRIX).forEach(function (k) { MATRIX[k].forEach(function (d) { used[d] = true; }); });
		var depts = DEPARTMENTS.filter(function (d) { return used[d.id]; });
		var byId = {};
		depts.forEach(function (d) { byId[d.id] = d; });
		var order = depts.map(function (d) { return d.id; });

		function deptsOf(item) {
			return (MATRIX[item.getAttribute('data-project')] || []).filter(function (d) { return byId[d]; });
		}

		// One tag line per project, next to (desktop) or under (phone) the title.
		// At rest it is a quiet text label; with a selection it shows coloured tags.
		items.forEach(function (item) {
			var list = deptsOf(item);
			var header = item.querySelector('.project-expander-header');
			if (!header || !list.length) return;
			var tags = document.createElement('span');
			tags.className = 'dept-tags';
			var rest = document.createElement('span');
			rest.className = 'dept-tags-rest';
			rest.textContent = list.length === order.length ? 'All teams' : list.map(function (d) { return byId[d].label; }).join(' · ');
			var live = document.createElement('span');
			live.className = 'dept-tags-live';
			tags.appendChild(rest);
			tags.appendChild(live);
			header.insertBefore(tags, header.querySelector('.expander-icon'));
		});

		var selected = [];
		var autoOpened = [];

		function render() {
			var active = selected.length > 0;
			// Keep tags in a stable order (the chip order), not in click order.
			var sel = order.filter(function (d) { return selected.indexOf(d) !== -1; });
			var matches = 0;

			items.forEach(function (item) {
				var hit = sel.filter(function (d) { return deptsOf(item).indexOf(d) !== -1; });
				var isMatch = active && hit.length > 0;
				item.classList.toggle('dept-match', isMatch);
				item.classList.toggle('dept-dim', active && !isMatch);
				if (isMatch) matches++;

				var live = item.querySelector('.dept-tags-live');
				if (!live) return;
				live.textContent = '';
				hit.forEach(function (d) {
					var tag = document.createElement('span');
					tag.className = 'dept-tag';
					tag.style.setProperty('--dept-color', byId[d].color);
					tag.textContent = byId[d].label;
					live.appendChild(tag);
				});
			});

			categories.forEach(function (cat) {
				var has = !!cat.querySelector('.project-expander-item.dept-match');
				cat.classList.toggle('dept-dim', active && !has);
				if (active && has && !cat.classList.contains('expanded')) {
					cat.classList.add('expanded');
					autoOpened.push(cat);
				}
				var h = cat.querySelector('.projects-category-header');
				if (h) h.setAttribute('aria-expanded', String(cat.classList.contains('expanded')));
			});

			// Reset closes only the categories the filter opened itself.
			if (!active) {
				autoOpened.forEach(function (cat) {
					cat.classList.remove('expanded');
					var h = cat.querySelector('.projects-category-header');
					if (h) h.setAttribute('aria-expanded', 'false');
				});
				autoOpened = [];
			}

			Array.prototype.forEach.call(chipsBox.querySelectorAll('.dept-chip'), function (chip) {
				var on = selected.indexOf(chip.getAttribute('data-dept')) !== -1;
				chip.classList.toggle('on', on);
				chip.setAttribute('aria-pressed', String(on));
			});
			reset.hidden = !active;
			filter.classList.toggle('is-active', active);

			if (!active) {
				status.textContent = '';
			} else {
				var names = sel.map(function (d) { return byId[d].label; });
				var who = names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' or ' + names[names.length - 1];
				status.textContent = matches + ' of ' + items.length + ' projects are relevant to ' + who + '.';
			}
		}

		depts.forEach(function (d) {
			var chip = document.createElement('button');
			chip.type = 'button';
			chip.className = 'dept-chip';
			chip.setAttribute('data-dept', d.id);
			chip.setAttribute('aria-pressed', 'false');
			chip.style.setProperty('--dept-color', d.color);
			chip.innerHTML = '<i class="dept-chip-dot" aria-hidden="true"></i><span></span>';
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
		reset.textContent = 'Clear';
		reset.addEventListener('click', function () { selected = []; render(); });
		chipsBox.appendChild(reset);

		filter.hidden = false;
		render();
	});
})();
