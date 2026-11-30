(function () {
	var cards = document.querySelectorAll('.gallery-card, .list > .item, .older li.sw');
	var tags = document.querySelectorAll('.tags em');
	if (!tags.length) return;

	var labels = {
		nl: ['Filter:', 'wissen', 'Geen resultaten.'],
		en: ['Filter:', 'clear', 'No results.'],
		es: ['Filtro:', 'borrar', 'Sin resultados.'],
		af: ['Filter:', 'vee uit', 'Geen resultate.']
	};
	var l = labels[document.documentElement.lang] || labels.en;

	var bar = document.createElement('div');
	bar.className = 'tag-filter';
	bar.hidden = true;
	bar.setAttribute('role', 'status');
	bar.innerHTML = '<span>' + l[0] + ' <strong></strong></span><button type="button">' + l[1] + ' ✕</button>';
	var first = document.querySelector('.gallery-section') || document.querySelector('.block');
	first.parentNode.insertBefore(bar, first);
	var empty = document.createElement('p');
	empty.className = 'tag-empty';
	empty.hidden = true;
	empty.textContent = l[2];
	bar.after(empty);

	function cardTags(el) {
		return Array.prototype.map.call(el.querySelectorAll('.tags em'), function (e) { return e.textContent; });
	}

	function apply(tag, push) {
		var shown = 0;
		cards.forEach(function (c) {
			var ok = !tag || cardTags(c).indexOf(tag) !== -1;
			c.hidden = !ok;
			if (ok) shown++;
		});
		tags.forEach(function (e) { e.classList.toggle('active', !!tag && e.textContent === tag); });
		document.querySelectorAll('.block').forEach(function (b) {
			var items = b.querySelectorAll('.gallery-card, .list > .item, .older li.sw');
			if (!items.length) return;
			b.hidden = !!tag && !Array.prototype.some.call(items, function (i) { return !i.hidden; });
		});
		bar.hidden = !tag;
		bar.querySelector('strong').textContent = tag || '';
		empty.hidden = !tag || shown > 0;
		if (push) {
			history.replaceState(null, '', tag ? '#tag=' + encodeURIComponent(tag) : location.pathname + location.search);
		}
	}

	tags.forEach(function (e) {
		e.setAttribute('role', 'button');
		e.setAttribute('tabindex', '0');
		function toggle(ev) {
			ev.preventDefault();
			ev.stopPropagation();
			var t = e.textContent;
			apply(bar.querySelector('strong').textContent === t && !bar.hidden ? '' : t, true);
			if (!bar.hidden) bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		}
		e.addEventListener('click', toggle);
		e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') toggle(ev); });
	});
	bar.querySelector('button').addEventListener('click', function () { apply('', true); });

	var m = location.hash.match(/^#tag=(.+)$/);
	if (m) apply(decodeURIComponent(m[1]), false);
})();
