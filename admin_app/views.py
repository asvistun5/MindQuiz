import flask, flask_login, json, os
from library_app.models import Quiz, Question
from project import DATABASE
from project.decorators import login_required, teacher_required
from google import genai
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = BASE_DIR / '.env'

load_dotenv(ENV_PATH)

client = genai.Client(api_key=os.environ.get("AI_API"))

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

def sse_event(payload):
    return f"data: {json.dumps(payload, ensure_ascii=False)}\n\n"

def parse_question_line(line):
    cleaned = line.strip()
    if not cleaned or cleaned.startswith("```"):
        return None
    try:
        item = json.loads(cleaned)
    except json.JSONDecodeError:
        return None
    if not isinstance(item, dict):
        return None
    text = str(item.get("question", "")).strip()
    options = item.get("options")
    correct = item.get("correct")
    if not text or not isinstance(options, list) or len(options) != 4:
        return None
    opts = [str(o).strip()[:150] for o in options]
    if any(not o for o in opts):
        return None
    try:
        correct_idx = int(correct)
    except (TypeError, ValueError):
        return None
    if correct_idx not in (1, 2, 3, 4):
        return None
    return {
        "question": text[:255],
        "options": opts,
        "correct": correct_idx
    }

@login_required
@teacher_required
def generate_quiz():
    data = flask.request.get_json(silent=True) or {}
    topic = (data.get("topic") or "").strip()
    if not topic:
        return flask.jsonify({"success": False, "error": "Введіть тему тесту."}), 400
    try:
        questions_count = max(1, min(int(data.get("questions") or 10), 30))
    except (TypeError, ValueError):
        questions_count = 10

    author_id = flask_login.current_user.id

    prompt = (
        f"Ти — генератор тестових запитань українською мовою. "
        f"Згенеруй рівно {questions_count} тестових запитань на тему: {topic}. "
        f"Формат: РІВНО один JSON-об'єкт на кожен рядок (NDJSON), без markdown, без ``` та без будь-якого іншого тексту. "
        f'Кожен рядок має формат: {{"question": "текст питання", "options": ["варіант 1", "варіант 2", "варіант 3", "варіант 4"], "correct": 1}} '
        f"де correct — ціле число від 1 до 4 (номер правильного варіанта)."
    )

    def stream():
        buffer = ""
        parsed = []
        try:
            response = client.models.generate_content_stream(
                model="gemini-3.1-flash-lite",
                contents=prompt
            )
            for chunk in response:
                if not chunk.text:
                    continue
                buffer += chunk.text
                while "\n" in buffer:
                    line, buffer = buffer.split("\n", 1)
                    item = parse_question_line(line)
                    if item and len(parsed) < questions_count:
                        parsed.append(item)
                        yield sse_event({
                            "type": "question",
                            "index": len(parsed),
                            "question": item
                        })
            tail = parse_question_line(buffer)
            if tail and len(parsed) < questions_count:
                parsed.append(tail)
                yield sse_event({
                    "type": "question",
                    "index": len(parsed),
                    "question": tail
                })
            if not parsed:
                yield sse_event({
                    "type": "error",
                    "error": "Не вдалося згенерувати питання. Спробуйте іншу тему."
                })
                return

            quiz = Quiz(
                name=topic[:200],
                description=f"Згенеровано ШІ: {topic}",
                count_questions=len(parsed),
                author_id=author_id,
                image="/images/quizes/default.svg",
                is_draft=True
            )
            DATABASE.session.add(quiz)
            DATABASE.session.flush()
            for q in parsed:
                DATABASE.session.add(Question(
                    name=q["question"],
                    type="one answer",
                    variant_1=q["options"][0],
                    variant_2=q["options"][1],
                    variant_3=q["options"][2],
                    variant_4=q["options"][3],
                    correct_answer=str(q["correct"]),
                    quiz_id=quiz.id
                ))
            DATABASE.session.commit()
            yield sse_event({
                "type": "done",
                "quiz_id": quiz.id,
                "count": len(parsed)
            })
        except Exception:
            DATABASE.session.rollback()

            yield sse_event({
                "type": "error",
                "error": "ШІ зараз перевантажений. Спробуйте пізніше."
            })

    return flask.Response(
        flask.stream_with_context(stream()),
        mimetype="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no"
        }
    )

@login_required
@teacher_required
def edit_generated_quiz(quiz_id):
    quiz = Quiz.query.filter_by(
        id=quiz_id,
        author_id=flask_login.current_user.id
    ).first_or_404()
    flask_login.current_user.draft = quiz.id
    DATABASE.session.commit()
    return flask.redirect("/create-quiz/")

def search():
    data = flask.request.get_json(silent=True) or {}
    search_text = data.get('search', '')

    quizes = Quiz.query.filter(Quiz.is_draft == False)

    if search_text:
        quizes = quizes.filter(Quiz.name.ilike(f'%{search_text}%'))

    quizes = quizes.order_by(Quiz.id.desc()).all()

    return flask.jsonify([q.to_dict() for q in quizes])