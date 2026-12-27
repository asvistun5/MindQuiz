const form = document.querySelector("#searchForm");
const input = document.getElementById("searchInput");
const countSelect = document.getElementById("questionCount");
const submitBtn = document.getElementById("searchSubmit");
const container = document.querySelector(".quizes");
const heading = document.querySelector(".active-quizes h2");
const pagination = document.querySelector(".pagination-controls");

const letters = ["a", "b", "c", "d"];

const escapeHtml = (value) =>
	String(value ?? "").replace(/[&<>"']/g, (ch) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#39;",
	})[ch]);

const setPaginationVisible = (visible) => {
	if (pagination) pagination.style.display = visible ? "flex" : "none";
};

const createQuizCard = (quiz) => {
	const el = document.createElement("a");
	el.className = "quiz";
	el.href = `/host/${quiz.id}`;
	el.innerHTML = `
		<img src="/library/${escapeHtml(quiz.image)}" alt="">
		<h3>${escapeHtml(quiz.name)}</h3>
		<p class="quiz-description">${escapeHtml(quiz.description)}</p>
		<hr>
		<p>${escapeHtml(quiz.count_questions)} запитань</p>
		<p>Автор: ${escapeHtml(quiz.author?.surname || "")} ${escapeHtml(quiz.author?.name || "")}</p>
	`;
	return el;
};

const createQuestionCard = (q, index) => {
	const card = document.createElement("div");
	card.className = "question-card";
	const options = (q.options || [])
		.map((opt, i) => {
			const cls = i + 1 === q.correct ? "question-option correct" : "question-option";
			return `<div class="${cls}">${letters[i]}) ${escapeHtml(opt)}</div>`;
		})
		.join("");
	card.innerHTML = `
		<h3>№${index}. ${escapeHtml(q.question)}</h3>
		<div class="question-options">${options}</div>
	`;
	return card;
};

const setStatus = (text, isError = false) => {
	let el = document.querySelector(".ai-status");
	if (!el) {
		el = document.createElement("div");
		el.className = "ai-status";
		heading.insertAdjacentElement("afterend", el);
	}
	el.classList.toggle("error", isError);
	el.textContent = text;
};

const clearExtras = () => {
	document.querySelector(".ai-status")?.remove();
	document.querySelector(".ai-actions")?.remove();
};

const appendActions = (el) => {
	const actions = document.createElement("div");
	actions.className = "ai-actions";
	actions.appendChild(el);
	container.insertAdjacentElement("afterend", actions);
};

const generateQuiz = async (topic, questions) => {
	clearExtras();
	container.innerHTML = "";
	setPaginationVisible(false);
	heading.hidden = true;
	setStatus(`Очікування питань (0 / ${questions})...`);
	submitBtn.disabled = true;

	let generatedCount = 0;

	try {
		const response = await fetch("/generate_quiz/", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ topic, questions }),
		});

		if (!response.ok || !response.body) {
			const errData = await response.json().catch(() => ({}));
			setStatus(errData.error || "Помилка генерації тесту.", true);
			return;
		}

		const reader = response.body.getReader();
		const decoder = new TextDecoder();
		let buffer = "";

		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			buffer += decoder.decode(value, { stream: true });
			const parts = buffer.split("\n\n");
			buffer = parts.pop() || "";

			for (const part of parts) {
				const line = part.trim();
				if (!line.startsWith("data:")) continue;
				const event = JSON.parse(line.slice(5).trim());

				if (event.type === "question") {
					generatedCount = event.index;
					container.appendChild(createQuestionCard(event.question, event.index));
					setStatus(`Згенеровано: ${generatedCount} / ${questions}`);
				} else if (event.type === "done") {
					setStatus(`Готово! Згенеровано ${event.count} запитань.`);
					const editLink = document.createElement("a");
					editLink.className = "btn-edit-quiz";
					editLink.href = `/edit-quiz/${event.quiz_id}/`;
					editLink.textContent = "Редагувати";
					appendActions(editLink);
				} else if (event.type === "error") {
					setStatus(event.error || "Помилка генерації.", true);
				}
			}
		}
	} catch {
		setStatus("Помилка з'єднання.", true);
	} finally {
		submitBtn.disabled = false;
	}
};

form.addEventListener("submit", async (e) => {
	e.preventDefault();
	const topic = input.value.trim();
	const questions = Number(countSelect.value) || 10;
	if (!topic) return;

	clearExtras();
	setPaginationVisible(false);
	heading.hidden = false;
	heading.textContent = "Пошук вікторин...";
	container.innerHTML = "";
	submitBtn.disabled = true;

	try {
		const searchResponse = await fetch("/search-quizes/", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ search: topic }),
		});
		const searchData = await searchResponse.json();

		if (searchData.length > 0) {
			heading.textContent = `Результати пошуку: ${topic}`;
			searchData.forEach((quiz) => container.appendChild(createQuizCard(quiz)));
			const genBtn = document.createElement("button");
			genBtn.type = "button";
			genBtn.className = "btn-generate-ai";
			genBtn.textContent = `Згенерувати з ШІ (${questions} питань)`;
			genBtn.addEventListener("click", () => generateQuiz(topic, questions));
			appendActions(genBtn);
			submitBtn.disabled = false;
			return;
		}
	} catch {
		setStatus("Помилка пошуку.", true);
		submitBtn.disabled = false;
		return;
	}

	await generateQuiz(topic, questions);
});
