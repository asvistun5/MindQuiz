const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const quizContainer = document.querySelector('.quizes');
let searchTimer;

function addTextElement(parent, tag, text, className) {
    const element = document.createElement(tag);
    element.style.color = 'white';
    element.textContent = text;
    if (className) element.className = className;
    parent.appendChild(element);
    return element;
}

function renderQuizResults(quizzes) {
    quizContainer.replaceChildren();

    if (!quizzes.length) {
        addTextElement(quizContainer, 'p', 'Тести не знайдено');
        return;
    }

    quizzes.forEach(quiz => {
        const card = document.createElement('a');
        card.className = 'quiz';
        card.href = `/host/${quiz.id}`;

        const image = document.createElement('img');
        image.src = quiz.image || '/library//images/quizes/default.svg';
        image.alt = '';
        card.appendChild(image);

        const info = document.createElement('div');
        info.className = 'quiz-info';
        const title = quiz.name.length > 23 ? `${quiz.name.slice(0, 21)}...` : quiz.name;
        addTextElement(info, 'h3', title);

        const details = document.createElement('div');
        addTextElement(details, 'p', quiz.description || '', 'desc');
        details.appendChild(document.createElement('hr'));
        addTextElement(details, 'p', `${quiz.count_questions} Запитань`);
        details.appendChild(document.createElement('hr'));

        const usage = document.createElement('p');
        usage.append('Було використано для ');
        usage.appendChild(document.createElement('br'));
        usage.append(`проходження: ${quiz.used_count ?? 0}`);
        details.appendChild(usage);

        info.appendChild(details);
        card.appendChild(info);
        quizContainer.appendChild(card);
    });
}

async function searchQuizzes() {
    const response = await fetch('/search-library/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ search: searchInput.value })
    });

    if (!response.ok) return;
    renderQuizResults(await response.json());
}

searchForm?.addEventListener('submit', event => {
    event.preventDefault();
    searchQuizzes();
});

searchInput?.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(searchQuizzes, 250);
});
