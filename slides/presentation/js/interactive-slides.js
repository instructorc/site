// Behavior for the four demo slides in interactive.html
(function() {
	// Keep Space and Enter on a button from also advancing the slide
	document.querySelectorAll('.s button').forEach(function(button) {
		button.addEventListener('keydown', function(event) {
			if (event.key === ' ' || event.key === 'Enter') event.stopPropagation();
		});
	});

	// Don't leave focus in a demo control on a hidden slide, where it would block arrow keys
	Reveal.addEventListener('slidechanged', function() {
		if (document.activeElement && document.activeElement.closest('.s')) document.activeElement.blur();
	});

	// Audience input: tally votes on this screen
	var pollRows = document.querySelectorAll('#poll .bar-row');
	var votes = Array.prototype.map.call(pollRows, function() { return 0; });

	function drawPoll() {
		var total = votes.reduce(function(sum, count) { return sum + count; }, 0);
		pollRows.forEach(function(row, i) {
			row.querySelector('.fill').style.width = (total ? votes[i] / total * 100 : 0) + '%';
			row.querySelector('.value').textContent = votes[i] + (votes[i] === 1 ? ' vote' : ' votes');
		});
	}

	pollRows.forEach(function(row, i) {
		row.querySelector('button').addEventListener('click', function() {
			votes[i]++;
			drawPoll();
		});
	});
	document.querySelector('#poll-reset').addEventListener('click', function() {
		votes.fill(0);
		drawPoll();
	});
	drawPoll();

	// Explorable data: scale the agenda timings and filter by activity type
	var chartRows = document.querySelectorAll('#chart .bar-row');
	var filters = document.querySelectorAll('[data-filter]');
	var slider = document.querySelector('#session-length');
	var plannedTotal = Array.prototype.reduce.call(chartRows, function(sum, row) {
		return sum + Number(row.dataset.minutes);
	}, 0);

	function drawChart() {
		var filter = document.querySelector('[data-filter][aria-pressed="true"]').dataset.filter;
		var shown = 0;
		chartRows.forEach(function(row) {
			var minutes = Math.round(row.dataset.minutes / plannedTotal * slider.value);
			var matches = filter === 'all' || row.dataset.type === filter;
			if (matches) shown += minutes;
			row.classList.toggle('dim', !matches);
			// 60 minutes fills the track
			row.querySelector('.fill').style.width = Math.min(minutes / 60 * 100, 100) + '%';
			row.querySelector('.value').textContent = minutes + ' min';
		});
		document.querySelector('#session-length-value').textContent = slider.value + ' min';
		document.querySelector('#chart-total').textContent = 'Highlighted time: about ' + shown + ' minutes';
	}

	filters.forEach(function(button) {
		button.addEventListener('click', function() {
			filters.forEach(function(item) { item.setAttribute('aria-pressed', String(item === button)); });
			drawChart();
		});
	});
	slider.addEventListener('input', drawChart);
	// Mouse and touch users get arrow-key navigation back after dragging
	slider.addEventListener('pointerup', function() { slider.blur(); });
	drawChart();

	// Live demo: render whatever is typed in the editor
	var code = document.querySelector('#demo-code');
	var preview = document.querySelector('#demo-preview');
	function render() { preview.srcdoc = code.value; }
	code.addEventListener('input', render);
	render();

	// Branching story: jump to the section the room picks
	document.querySelectorAll('[data-branch]').forEach(function(button) {
		button.addEventListener('click', function() {
			var position = Reveal.getIndices(document.getElementById(button.dataset.branch));
			Reveal.slide(position.h, position.v);
		});
	});
})();
