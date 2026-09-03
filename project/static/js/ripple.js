document.addEventListener("mousedown", function (event) {
	const tg = event.target;
	const button = tg.closest(".create-btn-ripple") || tg.closest('.ripple') || tg.closest(".search form button[type='submit']") || tg.closest(".quiz-card .edit-btn") || tg.closest(".quiz-card .delete-btn");

	if (button) {
		const ripple = document.createElement("span");
		const rect = button.getBoundingClientRect();
		const size = Math.max(rect.width, rect.height);

		ripple.style.width = ripple.style.height = `${size}px`;
		ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
		ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

		ripple.classList.add("ripple-effect");
		button.appendChild(ripple);

		ripple.addEventListener("animationend", function () {
			ripple.remove();
		});
	}
});
