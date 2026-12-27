const aiControl = document.getElementById("aiQuestionControl");
const aiBtn = document.getElementById("aiQuestionBtn");
const aiPanel = document.getElementById("aiQuestionPanel");
const aiTopicInput = document.getElementById("aiTopicInput");
const aiTopicSubmit = document.getElementById("aiTopicSubmit");

if (aiBtn && aiPanel && aiTopicInput && aiTopicSubmit) {
	const form = aiBtn.closest("form");
	const questionInput = form?.querySelector('textarea[name="question"]');
	const enterAnswer = document.getElementById("enterAnswer");
	const saveBtn = document.getElementById("buttonAnswer");

	const emitInput = (el) => el?.dispatchEvent(new Event("input", { bubbles: true }));

	const setPanelOpen = (open) => {
		aiPanel.classList.toggle("open", open);
		if (!open) return;
		const quizName = aiBtn.dataset.quizName || "";
		if (!aiTopicInput.value.trim()) {
			aiTopicInput.value = questionInput?.value.trim() || (quizName !== "draft" ? quizName : "");
		}
		aiTopicInput.focus();
		aiTopicInput.select();
	};

	const setLoading = (loading) => {
		aiBtn.disabled = loading;
		aiTopicSubmit.disabled = loading;
		aiTopicInput.disabled = loading;
		aiBtn.classList.toggle("loading", loading);
	};

	const runGeneration = async () => {
		const topic = aiTopicInput.value.trim();
		if (!topic || aiBtn.disabled) {
			aiTopicInput.focus();
			return;
		}
		const type = aiBtn.dataset.type || "one_answer";
		setLoading(true);

		try {
			const response = await fetch("/generate-question/", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ topic, type }),
			});
			const payload = await response.json();

			if (!response.ok || !payload.success) {
				window.alert(payload.error || "Не вдалося згенерувати питання.");
				return;
			}

			const { data } = payload;
			if (questionInput) {
				questionInput.value = data.question;
				emitInput(questionInput);
			}

			if (type === "enter_answer") {
				if (enterAnswer) {
					enterAnswer.value = data.answer;
					emitInput(enterAnswer);
				}
				if (saveBtn) saveBtn.disabled = !data.answer.trim();
			} else {
				(data.options || []).forEach((option, index) => {
					const field = form?.querySelector(`textarea[name="answer${index + 1}"]`);
					if (field) {
						field.value = option;
						emitInput(field);
					}
				});

				const correctSet = new Set(
					(Array.isArray(data.correct) ? data.correct : [data.correct]).map(String)
				);
				Array.from(form?.querySelectorAll(".correct-answer") || []).forEach((cb) => {
					cb.checked = correctSet.has(cb.value);
				});

				if (typeof updateButtonState === "function") updateButtonState();
			}

			setPanelOpen(false);
		} catch {
			window.alert("Помилка з'єднання.");
		} finally {
			setLoading(false);
		}
	};

	aiBtn.addEventListener("click", () => setPanelOpen(!aiPanel.classList.contains("open")));
	aiTopicSubmit.addEventListener("click", runGeneration);
	aiTopicInput.addEventListener("keydown", (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			runGeneration();
		} else if (e.key === "Escape") {
			setPanelOpen(false);
		}
	});
	document.addEventListener("click", (e) => {
		if (aiPanel.classList.contains("open") && !aiControl?.contains(e.target)) {
			setPanelOpen(false);
		}
	});
}
