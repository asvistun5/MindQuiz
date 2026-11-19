document
.querySelector("#searchForm")
.addEventListener("submit", async function (e) {
    e.preventDefault();

    const input = document.getElementById("searchInput");
    const query = input.value.trim();
    const container = document.querySelector(".quizes");

    if (!query) return;

    container.innerHTML = '<h4 style="color:white;">Завантаження...</h4>';

    try {
        const searchResponse = await fetch("/search-quizes/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ search: query }),
        });

        const searchData = await searchResponse.json();

        if (searchData.length > 0) {
            container.innerHTML = "";

            searchData.forEach((quiz) => {
                const el = document.createElement("a");
                el.className = "quiz";
                el.href = `/host/${quiz.id}`;

                el.innerHTML = `
                    <img src="/library/${quiz.image}">
                    <h3>${quiz.name}</h3>
                    <p class="quiz-description">${quiz.description}</p>
                    <hr>
                    <p>${quiz.count_questions} запитань</p>
                    <p>Автор: ${quiz.author?.surname || ""} ${quiz.author?.name || ""}</p>
                `;

                container.appendChild(el);
            });

            return;
        }

        container.innerHTML = '<h4 style="color:white;">Генерація тесту...</h4>';

        const genResponse = await fetch("/generate_quiz/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                topic: query,
                questions: 12
            }),
        });

        const genData = await genResponse.json();

        if (!genData.success) {
            container.innerHTML = `<h4 style="color:red;">${genData.error}</h4>`;
            return;
        }

        const block = document.createElement("div");
        block.className = "quiz";

        block.innerHTML = `
            <h3>${query}</h3>
            <pre style="white-space: pre-wrap; color: white;">${genData.data.slice(0, 200)}...</pre>
        `;

        editBtn = document.createElement("a");
        editBtn.className = "btn";
        editBtn.href = `/host/${genData.quiz_id}`;
        editBtn.textContent = "Редагувати";

        container.innerHTML = "";
        container.appendChild(block);
        container.appendChild(editBtn);

    } catch (err) {
        container.innerHTML =
            '<h4 style="color:red;">Помилка з’єднання</h4>';
    }
});