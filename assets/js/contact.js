// ============================================
// CONTACT: copy the email address in one click
// navigator.clipboard needs a secure page (https); the fallback covers
// plain-http previews and older browsers.
// ============================================
document.addEventListener('DOMContentLoaded', function () {
	var btn = document.querySelector('.contact-copy');
	if (!btn) return;
	var label = btn.querySelector('span');
	var timer = null;

	function fallbackCopy(text) {
		var ta = document.createElement('textarea');
		ta.value = text;
		ta.setAttribute('readonly', '');
		ta.style.position = 'fixed';
		ta.style.opacity = '0';
		document.body.appendChild(ta);
		ta.select();
		var ok = false;
		try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
		document.body.removeChild(ta);
		return ok;
	}

	function done(ok) {
		btn.classList.toggle('is-copied', ok);
		label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
		clearTimeout(timer);
		timer = setTimeout(function () {
			btn.classList.remove('is-copied');
			label.textContent = 'Copy';
		}, 2000);
	}

	btn.addEventListener('click', function () {
		var text = btn.getAttribute('data-copy');
		if (navigator.clipboard && window.isSecureContext) {
			navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
		} else {
			done(fallbackCopy(text));
		}
	});
});
