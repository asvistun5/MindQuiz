const imgInput = document.getElementById("imageQuestion");

if (imgInput) {
	const showPreview = (src) => {
		if (!src) return;

		document.querySelector(".label-for-image").style.display = "none";
		const inputQuestion = document.querySelector(".input-question");

		let wrapper = document.getElementById("questionWrapper");
		if (!wrapper) {
			wrapper = document.createElement("div");
			wrapper.id = "questionWrapper";
			wrapper.style.cssText = `display: flex; flex-direction: row; align-items: stretch; gap: 10px; width: 100%;`;
			inputQuestion.parentNode.insertBefore(wrapper, inputQuestion);
			wrapper.appendChild(inputQuestion);
		}

		const existing = document.getElementById("questionImagePreview");
		if (existing) existing.remove();

		const preview = document.createElement("div");
		preview.id = "questionImagePreview";
		preview.style.cssText = `position: relative; flex-shrink: 0; border-radius: 6px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2); order: -1; max-height: 25vh; max-width: 400px;`;

		const img = document.createElement("img");
		img.src = src;
		img.style.cssText = `width: 100%; height: 100%; object-fit: cover; display: block;`;

		const removeBtn = document.createElement("button");
		removeBtn.type = "button";
		removeBtn.innerHTML = "✕";
		removeBtn.style.cssText = `position: absolute; top: 6px; right: 6px; width: 22px; height: 22px; background: rgba(0,0,0,0.65); color: white; border: none; border-radius: 4px; cursor: pointer;`;

		removeBtn.addEventListener("click", () => {
			preview.remove();
			imgInput.value = ""; 
			const typeImage = document.getElementById("imageAction")
			if (typeImage) {
				typeImage.value = "delete";
				updateButtonState()
			}

			document.querySelector(".label-for-image").style.display = "flex";

			const w = document.getElementById("questionWrapper");
			if (w) {
				const ta = w.querySelector(".input-question");
				w.parentNode.insertBefore(ta, w);
				w.remove();
			}
		});

		preview.appendChild(img);
		preview.appendChild(removeBtn);
		wrapper.insertBefore(preview, wrapper.firstChild);
	};

	const initialSrc = imgInput.getAttribute("data-initial-src");
	if (initialSrc && initialSrc !== "None" && initialSrc !== "") {
		showPreview(initialSrc);
		if (checkboxes.length > 0) {
			Array.from(checkboxes).forEach((cb) => {
				cb.addEventListener("change", updateButtonState);
			});
		}
	}

	imgInput.addEventListener("change", (event) => {
		if (event.target.files.length > 0) {
			const typeImage = document.getElementById("imageAction")
			if (typeImage) {
				typeImage.value = "upload";
			}
		}
		const file = event.target.files[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = (e) => showPreview(e.target.result);
		reader.readAsDataURL(file);
		updateButtonState()
	});
}
