import flask, time, os
from library_app.models import Quiz
from project.decorators import login_required, teacher_required
from google import genai

client = genai.Client(api_key=os.environ.get("AI_API", "AIzaSyCceaB3H4bf5Pfu1Y3r6H3ceB8ggwwrt4M"))

@login_required
@teacher_required
def render_admin_page():
    page = flask.request.args.get('page', 1, type=int)
    per_page = 12
    pagination = Quiz.query.filter(Quiz.is_draft == False)\
        .order_by(Quiz.id.desc())\
        .paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )

    return flask.render_template(
        template_name_or_list='admin.html',
        quizes=pagination.items,
        pagination=pagination,
        main_page=True
    )

def generate_quiz():
    data = flask.request.get_json()
    topic = data.get("topic", "історія україни")
    questions = data.get("questions", 12)

    prompt = f"""
        Ти — генератор тестових запитань українською мовою.

        Правила:
        1. Відповідай ТІЛЬКИ українською мовою.
        2. Ти генеруєш виключно тестові запитання.
        3. Якщо запит не стосується створення тестів — відповідай:
           "Я генерую тільки тестові запитання."
        4. НЕ пояснюй відповіді.
        5. НЕ додавай зайвий текст.

        Формат кожного питання:
        Питання: <текст питання>
        Варіанти:
        a) ...
        b) ...
        c) ...
        d) ...
        Правильно: <літера>

        Згенеруй приблизно {questions} питань.

        Тема: {topic}
    """

    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt
            )

            return flask.jsonify({
                "success": True,
                "data": response.text
            })

        except Exception:
            if attempt < 2:
                time.sleep(4)
            else:
                return flask.jsonify({
                    "success": False,
                    "error": "ШІ зараз перевантажен. Спробуйте пізніше."
                }), 500

def search():
    data = flask.request.get_json()
    search_text = data.get('search', '')

    quizes = Quiz.query.filter(Quiz.is_draft == False)

    if search_text:
        quizes = quizes.filter(Quiz.name.ilike(f'%{search_text}%'))

    quizes = quizes.order_by(Quiz.id.desc()).all()
    
    return flask.jsonify([q.to_dict() for q in quizes])