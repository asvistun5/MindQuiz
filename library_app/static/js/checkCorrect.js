const checkboxes = document.getElementsByClassName("correct-answer");
const button = document.getElementsByClassName("button-save")[0];

function updateButtonState() {
	const isChecked = Array.from(checkboxes).some((cb) => cb.checked);
	button.disabled = !isChecked;
}

if (checkboxes.length > 0) {
	Array.from(checkboxes).forEach((cb) => {
		cb.addEventListener("change", updateButtonState);
	});
}

const enterInput = document.getElementById("enterAnswer");
if (enterInput) {
	enterInput.addEventListener("input", () => {
		button.disabled = enterInput.value.trim() === "";
	});
}
