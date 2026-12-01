// ============================================
// PROJECT CATEGORY GROUPS (collapsible)
// Independent of projects-expander.js, which still handles each
// individual project row's own expand/collapse inside a category.
// ============================================
document.addEventListener('DOMContentLoaded', function() {
	const categories = document.querySelectorAll('.projects-category');

	categories.forEach(function(category) {
		const header = category.querySelector('.projects-category-header');
		if (!header) return;

		header.addEventListener('click', function() {
			const isExpanded = category.classList.contains('expanded');
			category.classList.toggle('expanded', !isExpanded);
			header.setAttribute('aria-expanded', String(!isExpanded));
		});
	});
});

// ============================================
// COLLAPSE / EXPAND ALL (hamburger button)
// "Collapse all" closes every category and every open project in one click;
// "Expand all" opens every category (individual projects stay closed).
// The label follows the page state, so it stays right when a visitor opens
// or closes a category by hand, or when the department filter opens one.
// ============================================
document.addEventListener('DOMContentLoaded', function() {
	const btn = document.getElementById('projectsToggleAll');
	const categories = Array.prototype.slice.call(document.querySelectorAll('.projects-category'));
	if (!btn || !categories.length) return;
	const label = btn.querySelector('.projects-toggle-label');

	function anyOpen() {
		return categories.some(function(c) { return c.classList.contains('expanded'); }) ||
			!!document.querySelector('.project-expander-item.expanded');
	}

	function sync() {
		const open = anyOpen();
		btn.setAttribute('aria-expanded', String(open));
		btn.classList.toggle('is-collapsed', !open);
		label.textContent = open ? 'Collapse all' : 'Expand all';
	}

	function setCategory(cat, open) {
		cat.classList.toggle('expanded', open);
		const h = cat.querySelector('.projects-category-header');
		if (h) h.setAttribute('aria-expanded', String(open));
	}

	btn.addEventListener('click', function() {
		const open = anyOpen();
		categories.forEach(function(c) { setCategory(c, !open); });
		if (open) {
			document.querySelectorAll('.project-expander-item.expanded').forEach(function(i) {
				i.classList.remove('expanded');
			});
		}
		sync();
	});

	const observer = new MutationObserver(sync);
	categories.forEach(function(c) { observer.observe(c, { attributes: true, attributeFilter: ['class'] }); });
	document.querySelectorAll('.project-expander-item').forEach(function(i) {
		observer.observe(i, { attributes: true, attributeFilter: ['class'] });
	});
	sync();
});
