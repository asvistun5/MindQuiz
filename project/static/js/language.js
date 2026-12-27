const translations = {
    'Ввести код': 'Enter code',
    'Введіть код': 'Enter code',
    'Вхід': 'Log in',
    'Відео-зустріч': 'Video meeting',
    'Зустріч класу ': 'Class meeting ',
    'Говорить': 'Speaking',
    'Учасник': 'Participant',
    'Вхiд': 'Log in',
    'Вчитель': 'Teacher',
    'Учень': 'Student',
    'Увійти': 'Log in',
    'Увiйти': 'Log in',
    'Зареєструватись': 'Sign up',
    'Зареєструватися': 'Sign up',
    'Реєстрація': 'Registration',
    'Авторизація': 'Sign in',
    'Головна': 'Home',
    'Створено мною': 'Created by me',
    'Звіти вікторин': 'Quiz reports',
    'Звіт №': 'Report #',
    'Автор:': 'Author:',
    'Опис:': 'Description:',
    'Автор: {{ quiz.user.surname }} {{ quiz.user.name }}': 'By {{ quiz.user.surname }} {{ quiz.user.name }}',
    'Назва: {{ quiz.name }}': 'Title: {{ quiz.name }}',
    'Вчитель: {{ name_teacher }}': 'Teacher: {{ name_teacher }}',
    'Ім’я вчителя: {{ teacher.surname }} {{ teacher.name }}': 'Teacher: {{ teacher.surname }} {{ teacher.name }}',
    'Кількість запитань: {{ quiz.count_questions }}': 'Questions: {{ quiz.count_questions }}',
    'Кількість запитань: {{ quiz.questions|length }}': 'Questions: {{ quiz.questions|length }}',
    'Запитання №{{ loop.index }}:': 'Question #{{ loop.index }}:',
    'Запитання {{ loop.index }}: {{ question.name }}': 'Question {{ loop.index }}: {{ question.name }}',
    'Сторінка {{ pagination.page }} з {{ pagination.pages }}': 'Page {{ pagination.page }} of {{ pagination.pages }}',
    'Привіт, {{ current_user.name }}!': 'Hello, {{ current_user.name }}!',
    'Привіт, {{ current_user.surname }} {{ current_user.name }}!': 'Hello, {{ current_user.surname }} {{ current_user.name }}!',
    'Мої класи': 'My classes',
    'Мій клас': 'My class',
    'Мій профіль': 'My profile',
    'Бібліотека': 'Library',
    'Звіти': 'Reports',
    'Статистика': 'Statistics',
    'Створити': 'Create',
    'Створити та зберегти': 'Create and save',
    'Додати': 'Add',
    'Додати курс': 'Add course',
    'Додати новий клас': 'Add a new class',
    'Додати нового учня': 'Add a student',
    'Додати учня': 'Add student',
    'Додати учнів': 'Add students',
    'Додайте новий клас!': 'Add a new class!',
    'Додайте новий курс!': 'Add a new course!',
    'Додайте нового учня': 'Add a new student',
    'Додайте назву:': 'Enter a title:',
    'Додайте опис:': 'Enter a description:',
    'Зберегти': 'Save',
    'Оновити дані': 'Update details',
    'Опублікувати': 'Publish',
    'Опублікувати вікторину': 'Publish quiz',
    'Видалити': 'Delete',
    'Очистити': 'Clear',
    'Очистити вікторину': 'Clear quiz',
    'Скасувати': 'Cancel',
    'Закрити': 'Close',
    'ОК': 'OK',
    'Вийти': 'Log out',
    'Вийти з акаунту': 'Log out',
    'Додому': 'Home',
    'На головну': 'Home',
    'Назад': 'Back',
    'Вперед »': 'Next »',
    'Почати гру': 'Start playing',
    'Почати вікторину': 'Start quiz',
    'Почати з ...': 'Start in ...',
    'Почати зустріч': 'Start a call',
    'Завершити дзвінок': 'End call',
    'Приєднатися до дзвінка': 'Join call',
    'Приєднайтеся за кодом': 'Join with a code',
    'Приєднайтеся за посиланням': 'Join with a link',
    'Приєднуйтеся до спільної вікторини за кодом.': 'Join a shared quiz with a code.',
    'Вибачте, але ви не з цього класу.': 'Sorry, you are not in this class.',
    'У вас поки що немає класів...': 'You have no classes yet...',
    'У вас поки що немає курсів...': 'You have no courses yet...',
    'Тут поки що нічого немає...': 'Nothing here yet...',
    'Тут буде історія проходження вікторин учнями класу': 'Quiz history for this class will appear here.',
    'Тут буде історія проходження вікторин учнями курсу.': 'Quiz history for this course will appear here.',
    'Історія': 'History',
    'Історія проходжень тестувань:': 'Test attempt history:',
    'Ваші класи:': 'Your classes:',
    'Ваші курси:': 'Your courses:',
    'Клас': 'Class',
    'Клас:': 'Class:',
    'Клас {{ current_user.classroom.number }}-{{ current_user.classroom.char }}': 'Class {{ current_user.classroom.number }}-{{ current_user.classroom.char }}',
    'Число класу:': 'Class number:',
    'Літера класу:': 'Class letter:',
    'Назва курсу:': 'Course name:',
    'Назва тесту': 'Test title',
    'Код': 'Code',
    'Дата': 'Date',
    'Результат': 'Result',
    'Результати': 'Results',
    'Результати вікторини': 'Quiz results',
    'Загальні результати учня': 'Student overview',
    'Твої загальні результати:': 'Your overall results:',
    'Твої попередні результати тестів:': 'Your previous test results:',
    'Твій прогрес': 'Your progress',
    'Прогрес': 'Progress',
    'Успішність': 'Accuracy',
    'Успішність по запитанням': 'Accuracy by question',
    'Успішність відповідей по питаннях': 'Answer accuracy by question',
    'Успішність класу за період': 'Class accuracy over time',
    'Успішність курсу за період': 'Course accuracy over time',
    'Статистика оцінок': 'Score statistics',
    'Оцінка': 'Score',
    'Оцінка:': 'Score:',
    'Оцінки': 'Scores',
    'Сума балів': 'Total points',
    'Загальний час': 'Total time',
    'Середн. час на запитання': 'Average time per question',
    'Пройшло': 'Elapsed',
    'Учасники': 'Participants',
    'учасник': 'participant',
    'учасники': 'participants',
    'Учасники: (0)': 'Participants: (0)',
    'Під’єднані користувачі:': 'Connected users:',
    'Підключення': 'Connection',
    'Підключення до дзвінка...': 'Connecting to call...',
    'Мікрофон: увімк.': 'Microphone: on',
    'Камера: увімк.': 'Camera: on',
    'Показати екран': 'Share screen',
    'Гучність': 'Volume',
    'Графік': 'Chart',
    'Загальний огляд': 'Overview',
    'Питання': 'Questions',
    'Запитання': 'Questions',
    'Варіанти відповіді:': 'Answer options:',
    'Відповідь:': 'Your answer:',
    'Відповісти': 'Submit answer',
    'Введіть код': 'Enter code',
    'Ввести код': 'Enter code',
    'Введіть відповідь': 'Enter an answer',
    'Ввести відповідь': 'Enter an answer',
    'Оберіть': 'Choose',
    'Обрати': 'Choose',
    'Обрати вікторину': 'Browse quizzes',
    'Усі вікторини': 'All quizzes',
    'Популярні вікторини': 'Popular quizzes',
    'Знайдіть готові вікторини на вашу тему, створені іншими користувачами.': 'Find ready-made quizzes on your topic, created by other users.',
    'Теми на будь-який смак': 'Topics for every taste',
    'Від планет і столиць до загадок та логічних задач.': 'From planets and capitals to riddles and logic puzzles.',
    'Гра з друзями': 'Play with friends',
    'Практика для пам’яті': 'Practice your memory',
    'Запитання допомагають пригадати знайоме.': 'Questions help you recall what you already know.',
    'Економія часу': 'Save time',
    'ШІ допомагає вчителям швидше створювати тести.': 'AI helps teachers create tests faster.',
    'Власний темп': 'Go at your own pace',
    'Проходь вікторини самостійно, коли тобі зручно.': 'Take quizzes on your own whenever it suits you.',
    'Швидко й зручно': 'Quick and easy',
    'Обирай готову вікторину з каталогу й одразу починай.': 'Pick a ready-made quiz from the catalog and start right away.',
    'Готові почати?': 'Ready to get started?',
    'Обери вікторину або введи код, щоб зіграти з друзями.': 'Choose a quiz or enter a code to play with friends.',
    'Вікторини для допитливих.': 'Quizzes for curious minds.',
    'Грай самостійно або разом із друзями.': 'Play solo or with friends.',
    'Розділи сайту': 'Explore',
    'Соціальні мережі': 'Social media',
    'Всі права захищені.': 'All rights reserved.',
    'На початок ↑': 'Back to top ↑',
    'Чому саме ми?': 'Why choose us?',
    'Платформа тестів та вікторин': 'The quiz and test platform',
    'Введіть логін': 'Enter username',
    'Введіть пароль': 'Enter password',
    'Логін': 'Username',
    'Логін *': 'Username *',
    'Пароль': 'Password',
    'Пароль *': 'Password *',
    'Ваше ім`я *': 'First name *',
    'Ваше прізвище *': 'Last name *',
    'Ваша електронна адреса *': 'Email address *',
    'Не маєте аккаунту?': 'Don’t have an account?',
    'Вже маєте акаунт?': 'Already have an account?',
    'Забув пароль?': 'Forgot password?',
    'Неправильний логін або пароль.': 'Incorrect username or password.',
    'Декілька відповідей': 'Multiple answers',
    'Одна відповідь': 'Single answer',
    'Швидко - 15с': 'Quick — 15 sec',
    'Довго - 80с': 'Long — 80 sec',
    'Тест завершено!': 'Quiz complete!',
    'Пропущено': 'Skipped',
    'Пропущені': 'Skipped',
    'Правильно': 'Correct',
    'Правильні': 'Correct',
    'Не правильно': 'Incorrect',
    'Помилка': 'Error',
    'Упс! Сторінку не знайдено...': 'Oops! Page not found...',
    'Поки що сторінка знаходиться у розробці.': 'This page is still under development.',
    'Ця дія незворотня': 'This action cannot be undone',
    'Ви дійсно хочете очистити вікторину?': 'Are you sure you want to clear this quiz?',
    'Ви дійсно хочете видалити': 'Are you sure you want to delete',
    'Знайдіть будь-яку тему...': 'Find any topic...',
    'Знайдіть тему або створіть з ШІ...': 'Find a topic or create one with AI...',
    'Назва вікторини': 'Quiz title',
    'Опис вікторини': 'Quiz description',
    'Введіть запитання...': 'Enter a question...',
    'Введіть варіант відповіді...': 'Enter an answer option...',
    'Введіть логін': 'Enter username',
    'Введіть пароль': 'Enter password',
    'Прізвище та ім’я учня чи учнів (через абзац)': 'Student name(s), one per line',
    'Логіни учнів (автоматично з’являються)': 'Student usernames (filled in automatically)',
    'Вкажіть прізвище та ім’я учня:': 'Enter the student’s full name:',
    'Придумайте логін учня:': 'Create a username for the student:',
    'Передайте учню його дані:': 'Share these account details with the student:',
    'Або виберіть тип запитання, щоб створити запитання': 'Or choose a question type to create a question',
    'Виберіть тип запитання': 'Choose a question type',
    'Додайте зображення': 'Add an image',
    'або перетягніть зображення': 'or drag and drop an image',
    'Створення нової вікторини': 'Create a new quiz',
    'Створені запитання:': 'Created questions:',
    'Створення запитання з однією відповіддю': 'Create a single-answer question',
    'Створення запитання з декількома відповіддями': 'Create a multiple-answer question',
    'Створення запитання з заповненням бланка': 'Create a fill-in-the-blank question',
    'Редагування запитання з однією відповіддю': 'Edit a single-answer question',
    'Редагування запитання з декількома відповіддями': 'Edit a multiple-answer question',
    'Редагування запитання з заповненням бланка': 'Edit a fill-in-the-blank question',
    'Яка тема вам потрібна?': 'What topic do you need?',
    'Почати': 'Start',
    'Зачекайте...': 'Please wait...',
    'Кількість запитань:': 'Number of questions:',
    'Запитань': 'Questions',
    'Проходжень': 'Attempts',
    'сек': 'sec',
    'Сек': 'sec',
    'Опублікувати': 'Publish',
    'Авторизація | MindQuiz': 'Sign in | MindQuiz',
    'Реєстрація | MindQuiz': 'Sign up | MindQuiz',
    'Створення вікторини | MindQuiz': 'Create quiz | MindQuiz',
    'Тестування | MindQuiz': 'Quiz | MindQuiz',
    'Ввести код | MindQuiz': 'Enter code | MindQuiz',
    'Введіть дані від аккаунту наданими вчителем': 'Enter the account details provided by your teacher',
    'Неправильний логін або пароль.': 'Incorrect username or password.',
    'Приєднатись': 'Join',
    'Підключення до дзвінка...': 'Connecting to call...',
    'Ваша відповідь:': 'Your answer:',
    'Правильна відповідь:': 'Correct answer:',
    'Одне': 'One',
    'Назад до': 'Back to',
    'Увімкнути камеру': 'Turn camera on',
    'Вимкнути камеру': 'Turn camera off',
    'Увімкнути мікрофон': 'Turn microphone on',
    'Вимкнути мікрофон': 'Turn microphone off',
    'Ім\'я': 'Name',
    'Ім\'я вчителя: {{ teacher.surname }} {{ teacher.name }}': 'Teacher: {{ teacher.surname }} {{ teacher.name }}',
    'Вчитель:': 'Teacher:',
    'Вчитель: {{ name_teacher }}': 'Teacher: {{ name_teacher }}',
    'Назва:': 'Title:',
    'Дата:': 'Date:',
    'Кількість запитань:': 'Number of questions:',
    'Час приєднання:': 'Joined at:',
    'Час проходження:': 'Completed at:',
    'Привіт,': 'Hello,',
    'Клас ': 'Class ',
    'Сторінка ': 'Page ',
    'Було використано для': 'Used for',
    'Вкажіть прізвище та ім\'я учня:': 'Enter the student’s full name:',
    'Створімо вікторину!': 'Let’s create a quiz!',
    'Декiлька відповідей': 'Multiple answers',
    'Завантажте': 'Upload',
    'Задати на виконання': 'Assign',
    'Квіз {{ code }} | MindQuiz': 'Quiz {{ code }} | MindQuiz',
    'Налаштування': 'Settings',
    'Опублiкувати': 'Publish',
    'Опублiкувати вікторину': 'Publish quiz',
    'ПРИЄДНАТИСЬ': 'JOIN',
    'Прізвище Ім\'я': 'Last name First name',
    'Під\'єднані користувачі:': 'Connected users:',
    'Тести': 'Tests',
    'Точність': 'Accuracy',
    'Українська': 'Ukrainian',
    'Учні': 'Students',
    'Час приєднання: {{ report.created_at.strftime(\'%H:%M\') }}': 'Joined at: {{ report.created_at.strftime(\'%H:%M\') }}',
    'Час проходження: {{ report.created_at.strftime(\'%H:%M\') }}': 'Completed at: {{ report.created_at.strftime(\'%H:%M\') }}',
    'MindQuiz — онлайн-платформа для проходження, створення та аналізу тестів із власним ШІ-помічником.': 'MindQuiz is an online platform for taking, creating, and analyzing tests with your own AI assistant.',
    '25с': '25 sec',
    '60с': '60 sec',
    'Щоб закрити вікно натисніть на фон': 'Click the background to close this window',
    'запитань': 'questions',
    'питань': 'questions',
    'неправильних': 'incorrect',
    'правильних': 'correct',
    'пропущено': 'skipped',
    'проходження: {{ quiz.codes|length }}': 'attempts: {{ quiz.codes|length }}',
    'Ви': 'You'
}

const attributeTranslations = {
    'Вимкнути камеру': 'Turn camera off',
    'Вимкнути мікрофон': 'Turn microphone off',
    'Прокрутити вліво': 'Scroll left',
    'Прокрутити вправо': 'Scroll right',
    'Ваша електронна адреса *': 'Email address *',
    'Ваше прізвище *': 'Last name *',
    'Ваше ім`я *': 'First name *',
    'Введіть варіант відповіді...': 'Enter an answer option...',
    'Введіть запитання...': 'Enter a question...',
    'Введіть код': 'Enter code',
    'Введіть логін': 'Enter username',
    'Введіть пароль': 'Enter password',
    'Знайдіть будь-яку тему...': 'Find any topic...',
    'Знайдіть тему або створіть з ШІ...': 'Find a topic or create one with AI...',
    'Логін *': 'Username *',
    'Логіни учнів (автоматично з’являються)': 'Student usernames (filled in automatically)',
    'Назва вікторини': 'Quiz title',
    'Опис вікторини': 'Quiz description',
    'Пароль *': 'Password *',
    'Прізвище та ім’я учня чи учнів (через абзац)': 'Student name(s), one per line',
    'Вийти': 'Log out',
    'Закрити': 'Close'
}

const originalText = new WeakMap()
const originalAttributes = new WeakMap()
const originalTitle = document.title
let currentLanguage = 'uk'

const translate = value => {
    if (translations[value]) return translations[value]
    return Object.entries(translations)
        .filter(([source]) => source.length > 2)
        .sort(([a], [b]) => b.length - a.length)
        .reduce((text, [source, target]) => text.replaceAll(source, target), value)
}

const translatePage = language => {
    currentLanguage = language
    document.documentElement.lang = language
    document.title = language === 'en' ? translate(originalTitle) : originalTitle
    document.querySelectorAll('[data-en]').forEach(element => {
        if (!element.dataset.uk) element.dataset.uk = element.innerHTML
        const value = language === 'en' ? element.dataset.en : element.dataset.uk
        if (element.innerHTML !== value) element.innerHTML = value
    })
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
        const node = walker.currentNode
        if (!originalText.has(node)) originalText.set(node, node.nodeValue)
        const value = language === 'en' ? translate(originalText.get(node)) : originalText.get(node)
        if (node.nodeValue !== value) node.nodeValue = value
    }
    document.querySelectorAll('input, textarea, button, img, [aria-label], [title]').forEach(element => {
        const attributes = ['placeholder', 'title', 'aria-label']
        const saved = originalAttributes.get(element) ?? {}
        attributes.forEach(attribute => {
            const value = saved[attribute] ?? element.getAttribute(attribute)
            if (value === null) return
            if (!saved[attribute]) saved[attribute] = value
            const translated = language === 'en' ? translate(attributeTranslations[value] ?? value) : saved[attribute]
            if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated)
        })
        originalAttributes.set(element, saved)
    })
}

const mountLanguagePicker = () => {
    const hiddenPaths = ['/student', '/student/', '/student/me', '/student/me/', '/student/my-classroom', '/student/statistic', '/execution', '/execution/']
    if (document.querySelector('.language-picker') || document.body.hasAttribute('data-no-language-picker') || hiddenPaths.includes(location.pathname) || location.pathname.startsWith('/classrooms/calls/')) return
    const picker = document.createElement('div')
    const links = document.querySelector('.links')
    const adminFooter = document.querySelector('#asideCreate')?.closest('#aside')?.querySelector('.bottom-aside')
    picker.className = `language-picker language-picker-global${adminFooter ? ' language-picker-admin' : links ? ' language-picker-inline' : ''}`
    picker.innerHTML = '<button class="language-toggle" type="button" aria-label="Змінити мову" aria-haspopup="true" aria-expanded="false"><img src="/static/images/language.svg" alt="" /></button><div class="language-menu" role="menu" hidden><button type="button" role="menuitemradio" data-language="uk">Українська</button><button type="button" role="menuitemradio" data-language="en">English</button></div>'
    ;(adminFooter ?? links ?? document.querySelector('.secondNav') ?? document.querySelector('header') ?? document.body).append(picker)
}

const initLanguagePicker = () => {
    mountLanguagePicker()
    const picker = document.querySelector('.language-picker')
    if (!picker) {
        translatePage(localStorage.getItem('mindquiz-language') === 'en' ? 'en' : 'uk')
        new MutationObserver(() => translatePage(currentLanguage)).observe(document.body, { childList: true, subtree: true })
        return
    }
    const toggle = picker.querySelector('.language-toggle')
    const menu = picker.querySelector('.language-menu')
    const options = [...menu.querySelectorAll('[data-language]')]
    const setLanguage = language => {
        translatePage(language)
        toggle.setAttribute('aria-label', language === 'en' ? 'Change language' : 'Змінити мову')
        options.forEach(option => option.setAttribute('aria-checked', String(option.dataset.language === language)))
        localStorage.setItem('mindquiz-language', language)
    }
    const closeMenu = () => {
        menu.hidden = true
        toggle.setAttribute('aria-expanded', 'false')
    }
    toggle.addEventListener('click', () => {
        menu.hidden = !menu.hidden
        toggle.setAttribute('aria-expanded', String(!menu.hidden))
    })
    options.forEach(option => option.addEventListener('click', () => {
        setLanguage(option.dataset.language)
        closeMenu()
    }))
    document.addEventListener('click', event => {
        if (!picker.contains(event.target)) closeMenu()
    })
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu()
    })
    const savedLanguage = localStorage.getItem('mindquiz-language') === 'en' ? 'en' : 'uk'
    setLanguage(savedLanguage)
    new MutationObserver(() => translatePage(currentLanguage)).observe(document.body, { childList: true, subtree: true })
}

const originalAlert = window.alert.bind(window)
const originalConfirm = window.confirm.bind(window)
window.alert = message => originalAlert(currentLanguage === 'en' ? translate(String(message)) : message)
window.confirm = message => originalConfirm(currentLanguage === 'en' ? translate(String(message)) : message)

initLanguagePicker()
