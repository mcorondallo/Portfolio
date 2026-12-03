/* Awards: "Read more…" toggle on each award card */
(function () {
	document.querySelectorAll('.award-card').forEach(function (card) {
		var more = card.querySelector('.award-more');
		var btn = card.querySelector('.award-toggle');
		if (!more || !btn) return;
		btn.addEventListener('click', function () {
			var open = more.hasAttribute('hidden');
			if (open) more.removeAttribute('hidden'); else more.setAttribute('hidden', '');
			btn.setAttribute('aria-expanded', open ? 'true' : 'false');
			btn.textContent = open ? 'Show less' : 'Read more…';
		});
	});
})();
