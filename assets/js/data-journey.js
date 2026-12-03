// ============================================
// DATA JOURNEY: clickable explainer, from raw data to decisions
// Content lives in STEPS below. "projects" must match data-project="..."
// ids in index.html; each one becomes a button that opens that project.
// ============================================
(function () {
	// One plain-language line per tool, shown when a visitor hovers or focuses a chip
	var NOTES = {
		'Excel': "Microsoft's spreadsheet program.",
		'SQL Server': "Microsoft's database software, where company data is stored.",
		'SharePoint': "Microsoft's platform for sharing files and company intranet sites.",
		'Jira': 'A tool teams use to log, track and resolve requests (tickets).',
		'Databricks': 'A cloud platform for storing and analysing very large amounts of data.',
		'Microsoft Fabric': "Microsoft's all-in-one data platform: storage, data preparation and reporting.",
		'Alteryx': 'A tool that cleans and combines data with visual, drag-and-drop steps.',
		'n8n': 'A tool that connects apps and automates routine tasks.',
		'Power Automate': "Microsoft's tool for automating routine tasks across apps.",
		'Unity Catalog': "Databricks' central register of data: who owns it and who can access it.",
		'Power Query': "Power BI's built-in tool for cleaning and reshaping data before it is used in a report.",
		'DAX': "The formula language of Power BI, used to define calculations such as totals or year-on-year change.",
		'SQL': 'The standard language for asking questions of a database.',
		'Microsoft Entra ID': "Microsoft's login and identity system: it decides who you are and what you can open.",
		'Row-level security': 'A rule that shows each person only the rows of data they are allowed to see, for example their own region.',
		'Saviynt': 'A platform that manages who gets access to which tools, and reviews it regularly.',
		'Power BI': "Microsoft's tool for building interactive reports and dashboards.",
		'Tableau': 'A data visualisation tool for building interactive reports and dashboards.',
		'AI agents': 'Programs that act on their own, within set rules, to complete a task.',
		'Data Academy': 'My company-wide training programme on data and reporting tools.',
		'Confluence': 'A team wiki where guides and documentation are kept.'
	};

	var STEPS = [
		{
			id: 'sources', icon: 'fa-folder-open', label: 'Sources',
			title: 'Where your data lives',
			what: 'Your numbers are spread across Excel files, finance and property systems, databases, apps and tickets. They are often scattered, duplicated or inconsistent.',
			help: 'I map where your numbers really come from, which ones you can trust, and who owns them.',
			tools: ['Excel', 'SQL Server', 'SharePoint', 'Jira'],
			projects: ['governance', 'databricks']
		},
		{
			id: 'collect', icon: 'fa-file-import', label: 'Collect',
			title: 'Bring the data in, automatically',
			what: 'Instead of copying and pasting every week, data is collected on a schedule and arrives by itself, every day.',
			help: 'I set up automatic data feeds (pipelines: routines that collect, clean and load data) so your reports refresh on their own.',
			tools: ['Databricks', 'Microsoft Fabric', 'Alteryx', 'n8n', 'Power Automate'],
			projects: ['databricks', 'n8n']
		},
		{
			id: 'combine', icon: 'fa-layer-group', label: 'Combine',
			title: 'One place, one version of the truth',
			what: 'All sources are joined in a central store (a data warehouse), so Finance, Sales and Operations look at the same numbers.',
			help: 'I work with the data warehouse team to connect new sources, and make shared data available to each department in its own space.',
			tools: ['SQL Server', 'Databricks', 'Unity Catalog', 'Microsoft Fabric'],
			projects: ['databricks', 'nomos-ai']
		},
		{
			id: 'shape', icon: 'fa-sliders-h', label: 'Clean & shape',
			title: 'Clean data and agreed calculations',
			what: 'Errors and duplicates are fixed, and the calculations everyone relies on are defined once, for example what counts as "overdue" or "occupied".',
			help: 'I build the data model and the calculations behind your reports, and adjust them when the business changes.',
			tools: ['Power Query', 'DAX', 'SQL'],
			projects: ['process-mining', 'nomos-ai']
		},
		{
			id: 'secure', icon: 'fa-shield-alt', label: 'Secure',
			title: 'The right people see the right data',
			what: 'Each person only sees what their job requires, every dataset has an owner, and access is easy to review.',
			help: 'I design who sees what (role-based access and row-level security) and keep it simple to manage as teams change.',
			tools: ['Microsoft Entra ID', 'Row-level security', 'Saviynt'],
			projects: ['governance']
		},
		{
			id: 'decide', icon: 'fa-chart-bar', label: 'See & decide',
			title: 'Reports that answer real questions',
			what: 'Dashboards show what is happening now, and AI can predict what is coming next, so decisions are made earlier and with confidence.',
			help: 'I build reports in Power BI and Tableau, and AI tools. You can really understand your data in depth and have a conversation with it using AI.',
			tools: ['Power BI', 'Tableau', 'Microsoft Fabric', 'AI agents'],
			projects: ['nomos-ai', 'process-mining', 'tableau-cv']
		},
		{
			id: 'adopt', icon: 'fa-graduation-cap', label: 'Learn & adopt',
			title: 'People actually use it',
			what: 'A report only helps if people use it. Training, clear guides and quick support turn data into an everyday habit.',
			help: 'I train teams, write the guides and answer questions, through the Data Academy, workshops and an AI support desk.',
			tools: ['Data Academy', 'Confluence', 'Jira'],
			projects: ['data-academy', 'eni-course', 'jira-docs', 'support-desk']
		}
	];

	function el(tag, cls, text) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text != null) e.textContent = text;
		return e;
	}

	function projectTitle(id) {
		var item = document.querySelector('.project-expander-item[data-project="' + id + '"]');
		var h = item && item.querySelector('.project-expander-header h3');
		return h ? h.textContent.trim().split(/\s+[–-]\s+/)[0] : null;
	}

	function openProject(id) {
		var item = document.querySelector('.project-expander-item[data-project="' + id + '"]');
		if (!item) return;
		var cat = item.closest('.projects-category');
		if (cat && !cat.classList.contains('expanded')) {
			cat.classList.add('expanded');
			var ch = cat.querySelector('.projects-category-header');
			if (ch) ch.setAttribute('aria-expanded', 'true');
		}
		if (!item.classList.contains('expanded')) {
			var header = item.querySelector('.project-expander-header');
			if (header) header.click();
		}
		// Opening one project collapses another (often above it), which moves the
		// target. Scroll only once those 0.4s animations have finished.
		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		setTimeout(function () {
			var top = item.getBoundingClientRect().top + window.pageYOffset - 90;
			window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
			item.classList.add('dj-flash');
			setTimeout(function () { item.classList.remove('dj-flash'); }, 1600);
		}, reduce ? 0 : 480);
	}

	document.addEventListener('DOMContentLoaded', function () {
		var root = document.getElementById('dataJourney');
		if (!root) return;
		var list = root.querySelector('.dj-steps');
		var panel = root.querySelector('.dj-panel');
		var buttons = [];
		var current = 0;
		function panelBox() { return panel.getBoundingClientRect(); }

		STEPS.forEach(function (step, i) {
			var li = el('li', 'dj-step');
			var b = el('button', 'dj-step-btn');
			b.type = 'button';
			b.id = 'dj-tab-' + step.id;
			b.setAttribute('role', 'tab');
			b.setAttribute('aria-controls', 'dj-panel');
			b.innerHTML = '<span class="dj-dot"><i class="fas ' + step.icon + '" aria-hidden="true"></i></span><span class="dj-num"></span><span class="dj-label"></span>';
			b.querySelector('.dj-num').textContent = String(i + 1).padStart(2, '0');
			b.querySelector('.dj-label').textContent = step.label;
			b.addEventListener('click', function () { show(i, true); });
			b.addEventListener('keydown', function (e) {
				if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); show(Math.min(i + 1, STEPS.length - 1), true, true); }
				if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); show(Math.max(i - 1, 0), true, true); }
			});
			li.appendChild(b);
			list.appendChild(li);
			buttons.push(b);
		});

		function show(i, user, focus) {
			current = i;
			var step = STEPS[i];
			root.style.setProperty('--dj-progress', (i / (STEPS.length - 1)));
			buttons.forEach(function (b, j) {
				b.setAttribute('aria-selected', String(j === i));
				b.tabIndex = j === i ? 0 : -1;
				b.parentNode.classList.toggle('is-active', j === i);
				b.parentNode.classList.toggle('is-done', j < i);
			});
			if (focus) buttons[i].focus();

			panel.setAttribute('aria-labelledby', 'dj-tab-' + step.id);
			panel.textContent = '';
			var inner = el('div', 'dj-panel-inner');
			var top = el('div', 'dj-panel-top');
			var head = el('p', 'dj-panel-step', 'Step ' + (i + 1) + ' of ' + STEPS.length + ' · ' + step.label);
			var nav = el('div', 'dj-arrows');
			var prev = el('button', 'dj-arrow');
			prev.type = 'button';
			prev.setAttribute('aria-label', 'Previous step');
			prev.innerHTML = '<i class="fas fa-chevron-left" aria-hidden="true"></i>';
			prev.disabled = i === 0;
			prev.addEventListener('click', function () { show(i - 1, true); });
			var last = i === STEPS.length - 1;
			var next = el('button', 'dj-arrow dj-arrow-next');
			next.type = 'button';
			next.setAttribute('aria-label', last ? 'Back to the first step' : 'Next step');
			next.innerHTML = '<i class="fas ' + (last ? 'fa-redo-alt' : 'fa-chevron-right') + '" aria-hidden="true"></i>';
			next.addEventListener('click', function () { show(last ? 0 : i + 1, true); });
			nav.appendChild(prev);
			nav.appendChild(next);
			top.appendChild(head);
			top.appendChild(nav);
			var h = el('h4', 'dj-panel-title', step.title);
			var cols = el('div', 'dj-cols');
			var c1 = el('div', 'dj-col');
			c1.appendChild(el('p', 'dj-col-label', 'What it means'));
			c1.appendChild(el('p', 'dj-col-text', step.what));
			var c2 = el('div', 'dj-col dj-col-help');
			c2.appendChild(el('p', 'dj-col-label', 'How I can help you'));
			c2.appendChild(el('p', 'dj-col-text', step.help));
			cols.appendChild(c1);
			cols.appendChild(c2);

			var foot = el('div', 'dj-foot');
			var tools = el('div', 'dj-tools');
			step.tools.forEach(function (t) {
				var chip = el('span', 'dj-tool', t);
				var note = NOTES[t];
				if (note) {
					chip.tabIndex = 0;
					chip.setAttribute('data-note', note);
					chip.setAttribute('aria-label', t + ': ' + note);
					var place = function () {
						// keep the note inside the panel: flip it to the right edge when the chip is near it
						var box = panelBox();
						var r = chip.getBoundingClientRect();
						chip.classList.toggle('note-right', r.left + 260 > box.right);
					};
					chip.addEventListener('mouseenter', place);
					chip.addEventListener('focus', place);
				}
				tools.appendChild(chip);
			});
			foot.appendChild(tools);

			var related = step.projects.filter(projectTitle);
			if (related.length) {
				var rel = el('div', 'dj-related');
				rel.appendChild(el('span', 'dj-related-label', 'See it in my projects'));
				related.forEach(function (id) {
					var b = el('button', 'dj-project', projectTitle(id));
					b.type = 'button';
					b.addEventListener('click', function () { openProject(id); });
					rel.appendChild(b);
				});
				foot.appendChild(rel);
			}

			inner.appendChild(top);
			inner.appendChild(h);
			var scene = window.DJ_SCENES && window.DJ_SCENES[step.id];
			if (scene) {
				var fig = el('figure', 'dj-scene');
				fig.innerHTML = scene.svg;
				fig.appendChild(el('figcaption', 'dj-scene-caption', scene.caption));
				inner.appendChild(fig);
			}
			inner.appendChild(cols);
			inner.appendChild(foot);
			panel.appendChild(inner);
			if (user) {
				panel.classList.remove('dj-enter');
				void panel.offsetWidth;
				panel.classList.add('dj-enter');
			}
		}

		root.hidden = false;
		show(0, false);
	});
})();
