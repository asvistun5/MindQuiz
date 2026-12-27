const createSearchForm = document.getElementById('createQuizSearchForm');
const createSearchInput = document.getElementById('createQuizSearchInput');
const createSearchResults = document.getElementById('createQuizSearchResults');
let createSearchTimer;

function showSearchMessage(message) {
    createSearchResults.replaceChildren();
    const text = document.createElement('p');
    text.style.color = 'white';
    text.textContent = message;
    createSearchResults.appendChild(text);
}

async function searchSourceQuizzes() {
    const response = await fetch('/search-library/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ search: createSearchInput.value })
    });

    if (!response.ok) {
        showSearchMessage('Search failed');
        return;
    }

    const quizzes = await response.json();
    createSearchResults.replaceChildren();

    if (!quizzes.length) {
        showSearchMessage('Тести не знайдено');
        return;
    }

    quizzes.forEach(quiz => {
        const item = document.createElement('article');
        item.className = 'quiz-search-item';

        const details = document.createElement('div');
        const title = document.createElement('h3');
        title.textContent = quiz.name;
        const description = document.createElement('p');
        description.textContent = quiz.description || '';
        const count = document.createElement('p');
        count.textContent = `${quiz.count_questions} questions`;
        details.append(title, description, count);

        const importButton = document.createElement('button');
        importButton.type = 'button';
        importButton.textContent = 'Додати тест';
        importButton.addEventListener('click', () => importQuiz(quiz.id, importButton));

        item.append(details, importButton);
        createSearchResults.appendChild(item);
    });
}

async function importQuiz(quizId, button) {
    button.disabled = true;
    button.textContent = 'Importing...';

    try {
        const response = await fetch(`/import-quiz/${quizId}/`, { method: 'POST' });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Import failed');
        window.location.reload();
    } catch {
        button.disabled = false;
        button.textContent = 'Import failed';
    }
}

createSearchForm?.addEventListener('submit', event => {
    event.preventDefault();
    searchSourceQuizzes();
});

createSearchInput?.addEventListener('input', () => {
    clearTimeout(createSearchTimer);
    createSearchTimer = setTimeout(searchSourceQuizzes, 250);
});
