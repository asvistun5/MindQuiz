const buttons = document.querySelectorAll('#add');
const blur = document.getElementById('blur');
const nameInput = document.getElementById('students_bulk');
const loginInput = document.getElementById('student_login');
const classNameElement = document.querySelector('.name-page');
const className = classNameElement?.textContent.trim() ?? '';
const closeButtons = document.querySelectorAll('.close');

function transliterate(value) {
    const map = {
        "\u0430": 'a', "\u0431": 'b', "\u0432": 'v', "\u0433": 'g', "\u0434": 'd', "\u0435": 'e', "\u0451": 'e', "\u0436": 'zh', "\u0437": 'z',
        "\u0438": 'i', "\u0439": 'y', "\u043a": 'k', "\u043b": 'l', "\u043c": 'm', "\u043d": 'n', "\u043e": 'o', "\u043f": 'p', "\u0440": 'r',
        "\u0441": 's', "\u0442": 't', "\u0443": 'u', "\u0444": 'f', "\u0445": 'kh', "\u0446": 'ts', "\u0447": 'ch', "\u0448": 'sh',
        "\u0449": 'shch', "\u044b": 'y', "\u044d": 'e', "\u044e": 'yu', "\u044f": 'ya', "\u044c": '', "\u044a": '',
        "\u0456": 'i', "\u0457": 'yi', "\u0454": 'ye', "\u0491": 'g'
    };

    return [...value.toLowerCase()]
        .map(char => map[char] ?? char)
        .join('')
        .replace(/[^a-z0-9]+/g, '');
}

function generateLogins() {
    if (!nameInput || !loginInput) return;

    const suffix = transliterate(className.replace('-', ''));
    const logins = nameInput.value
        .split(/\r?\n/)
        .map(line => {
            const parts = line.trim().split(/\s+/).filter(Boolean);
            if (parts.length < 2) return '';
            const surname = transliterate(parts[0]);
            const firstName = transliterate(parts[1]);
            return `${firstName[0] ?? ''}${surname}_${suffix}`;
        });

    loginInput.value = logins.join('\n').replace(/\n+$/, '');
}

nameInput?.addEventListener('input', generateLogins);

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const form = document.querySelector(`.create-form[data-content="${button.dataset.label}"]`);
        form?.classList.remove('hideform');
        blur?.classList.remove('hideform');
    });
});

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.closest('.create-form')?.classList.add('hideform');
        blur?.classList.add('hideform');
    });
});

blur?.addEventListener('click', () => {
    document.querySelector('.create-form:not(.hideform)')?.classList.add('hideform');
    blur.classList.add('hideform');
});