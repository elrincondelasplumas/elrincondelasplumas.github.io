/*
	Gallery: category filters + lightbox (keyboard, swipe, focus handling).
	Without JS, thumbnails still link to the full-size photos.
*/

(function() {

	var grid = document.querySelector('.gallery-grid'),
		lightbox = document.getElementById('lightbox');

	if (!grid || !lightbox)
		return;

	var cells = Array.prototype.slice.call(grid.children),
		filters = document.querySelectorAll('.gallery-filters [data-filter]'),
		img = lightbox.querySelector('img'),
		caption = lightbox.querySelector('.lightbox-caption'),
		counter = lightbox.querySelector('.lightbox-counter'),
		closeBtn = lightbox.querySelector('.lightbox-close'),
		prevBtn = lightbox.querySelector('.lightbox-prev'),
		nextBtn = lightbox.querySelector('.lightbox-next'),
		visible = cells,
		current = 0,
		opener = null;

	// Filters.
		Array.prototype.forEach.call(filters, function(btn) {
			btn.addEventListener('click', function() {
				var f = btn.getAttribute('data-filter');

				Array.prototype.forEach.call(filters, function(b) {
					var on = (b === btn);
					b.classList.toggle('primary', on);
					b.setAttribute('aria-pressed', on ? 'true' : 'false');
				});

				visible = cells.filter(function(c) {
					var show = (f === 'all' || c.getAttribute('data-category') === f);
					c.classList.toggle('is-hidden', !show);
					return show;
				});
			});
		});

	// Lightbox.
		function show(i) {
			current = (i + visible.length) % visible.length;

			var cell = visible[current],
				link = cell.querySelector('a'),
				thumb = cell.querySelector('img');

			img.classList.add('is-loading');
			img.onload = function() { img.classList.remove('is-loading'); };
			img.src = link.getAttribute('href');
			img.alt = thumb.alt;
			caption.textContent = cell.querySelector('figcaption').textContent;
			counter.textContent = (current + 1) + ' / ' + visible.length;

			var single = visible.length < 2;
			prevBtn.hidden = single;
			nextBtn.hidden = single;

			// Preload neighbours.
				[current - 1, current + 1].forEach(function(n) {
					var c = visible[(n + visible.length) % visible.length];
					(new Image()).src = c.querySelector('a').getAttribute('href');
				});
		}

		function open(i, from) {
			opener = from;
			lightbox.hidden = false;
			document.body.classList.add('lightbox-open');
			show(i);
			closeBtn.focus();
		}

		function close() {
			lightbox.hidden = true;
			document.body.classList.remove('lightbox-open');
			img.src = '';
			if (opener)
				opener.focus();
		}

		cells.forEach(function(cell) {
			var link = cell.querySelector('a');
			link.addEventListener('click', function(e) {
				e.preventDefault();
				open(visible.indexOf(cell), link);
			});
		});

		closeBtn.addEventListener('click', close);
		prevBtn.addEventListener('click', function() { show(current - 1); });
		nextBtn.addEventListener('click', function() { show(current + 1); });

		// Click on backdrop closes.
			lightbox.addEventListener('click', function(e) {
				if (e.target === lightbox || e.target.classList.contains('lightbox-figure'))
					close();
			});

		// Keyboard.
			document.addEventListener('keydown', function(e) {
				if (lightbox.hidden)
					return;

				switch (e.key) {
					case 'Escape': close(); break;
					case 'ArrowLeft': show(current - 1); break;
					case 'ArrowRight': show(current + 1); break;
					case 'Tab':
						// Keep focus inside the dialog.
							var f = Array.prototype.filter.call(lightbox.querySelectorAll('button'), function(b) { return !b.hidden; }),
								first = f[0], last = f[f.length - 1];
							if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
							else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
						break;
				}
			});

		// Swipe.
			var startX = null, startY = null;

			lightbox.addEventListener('touchstart', function(e) {
				startX = e.touches[0].clientX;
				startY = e.touches[0].clientY;
			}, { passive: true });

			lightbox.addEventListener('touchend', function(e) {
				if (startX === null)
					return;

				var dx = e.changedTouches[0].clientX - startX,
					dy = e.changedTouches[0].clientY - startY;

				if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy))
					show(current + (dx < 0 ? 1 : -1));
				else if (dy > 80 && Math.abs(dy) > Math.abs(dx))
					close();

				startX = startY = null;
			});

})();
