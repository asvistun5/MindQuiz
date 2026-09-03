const btns = document.querySelectorAll('#add');
const forms = document.querySelectorAll('.create-form');
const blurr = document.getElementById('blur');
const fioInput = document.getElementById('students_bulk');
const loginInput = document.querySelector('input[name="student_login"]');
const className = document.querySelector('.name-page').textContent.trim();
const closebtn = document.querySelectorAll('.close');
const login = document.querySelector('.student-login');

function transliterate(text) {
    const map = {
        а: 'a',
        б: 'b',
        в: 'v',
        г: 'g',
        д: 'd',
        е: 'e',
        ё: 'e',
        ж: 'zh',
        з: 'z',
        и: 'i',
        й: 'y',
        к: 'k',
        л: 'l',
        м: 'm',
        н: 'n',
        о: 'o',
        п: 'p',
        р: 'r',
        с: 's',
        т: 't',
        у: 'u',
        ф: 'f',
        х: 'kh',
        ц: 'ts',
        ч: 'ch',
        ш: 'sh',
        щ: 'shch',
        ы: 'y',
        э: 'e',
        ю: 'yu',
        я: 'ya',
        ь: '',
        ъ: ''
    };

    return text
        .toLowerCase()
        .split('')
        .map(char => map[char] || char)
        .join('');
}

function generateLogin(fullName) {
    const parts = fullName.trim().split(/\s+/);

    if (parts.length < 2) return null;

    const lastName = transliterate(parts[0]);
    const firstName = transliterate(parts[1]);

    return firstName[0] + lastName;
}

fioInput.addEventListener('input', () => {
    const fullName = fioInput.value;
    const login = generateLogin(fullName);

    if (login) {
        loginInput.value =
            login +
            '_' +
            transliterate(className)
                .replace(/-/g, '')
                .toLowerCase();
    } else {
        loginInput.value = '';
    }
});

btns.forEach(btn => {
    btn.addEventListener('click', () => {
        console.log(btn.dataset);

        const form = document.querySelector(
            `.create-form[data-content="${btn.dataset.label}"]`
        );

        form.classList.remove('hideform');
        blurr.classList.remove('hideform');
    });
});

closebtn.forEach(btn => {
    btn.addEventListener('click', () => {
        const form = document.querySelector(
            `.create-form:not(.hideform)`
        );

        form.classList.add('hideform');
        blurr.classList.add('hideform');
    });
});

blurr.addEventListener('click', () => {
    const form = document.querySelector(
        `.create-form:not(.hideform)`
    );

    if (form) {
        form.classList.add('hideform');
    }

    blurr.classList.add('hideform');
});