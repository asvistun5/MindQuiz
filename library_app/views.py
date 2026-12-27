import cloudinary
import cloudinary.uploader
import json, re, time, flask, flask_login, os
from pathlib import Path
from uuid import uuid4

from sqlalchemy import desc, or_
from project.decorators import login_required, teacher_required
from .models import Quiz, Question
from project import DATABASE
from werkzeug.utils import secure_filename

def store_image(image, folder, local_url=False):
    config = cloudinary.config()
    if all((config.cloud_name, config.api_key, config.api_secret)):
        result = cloudinary.uploader.upload(image)
        return result.get('secure_url'), result.get('public_id')
    filename = secure_filename(image.filename)
    filename = f"{uuid4().hex}{Path(filename).suffix}"
    relative_path = f"images/{folder}/{filename}"
    destination = Path(__file__).resolve().parent / 'static' / relative_path
    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination)
    return (f"/library/{relative_path}" if local_url else relative_path), None

def delete_image(image, public_id=None):
    if public_id:
        cloudinary.uploader.destroy(public_id)
        return
    if image:
        relative_path = image.removeprefix('/library/')
        if relative_path not in ('images/quizes/default.svg',) and relative_path.startswith(('images/quizes/', 'images/questions/')):
            path = Path(__file__).resolve().parent / 'static' / relative_path
            if path.is_file():
                path.unlink()

@login_required
@teacher_required
def render_library():
    quizes = Quiz.query.filter_by(
        author_id = flask_login.current_user.id,
        is_draft = False
    ).order_by(
        desc(Quiz.id)
    ).all()
    return flask.render_template(
        'library.html',
        created_quizes = quizes,
        main_page = True
    )

@login_required
def get_draft():
    if flask_login.current_user.draft:
        return flask.redirect("/create-quiz/")

    new_quiz = Quiz(
        name="draft",
        description="draft",
        count_questions=0,
        author_id=flask_login.current_user.id,
        image="/images/quizes/default.svg",
        is_draft=True 
    )
    
    try:
        DATABASE.session.add(new_quiz)
        DATABASE.session.commit()
        
        flask_login.current_user.draft = new_quiz.id
        DATABASE.session.commit()
    except Exception as e:
        DATABASE.session.rollback()
        print(f"Ошибка создания черновика: {e}")
        return "Internal Error", 500

    return flask.redirect("/create-quiz/")

@login_required
@teacher_required
def render_create_quiz():
    quiz_id = flask_login.current_user.draft
    if not quiz_id:
        return get_draft()
    quiz = Quiz.query.get(quiz_id)
    if not quiz:
        flask_login.current_user.draft = None
        DATABASE.session.commit()
        return get_draft()
    
    questions = quiz.questions if quiz.questions else []
    question = None
    create_question = False
    edit_question = None
    
    if flask.request.method == 'POST':
        button_action = flask.request.form.get("button", "")
        if flask.request.form['button'] == 'one_answer':
            question = 'One answer'
            create_question = True
        elif flask.request.form['button'] == 'enter_answer':
            question = 'Enter answer'
            create_question = True
        elif flask.request.form['button'] == 'multiple_answers':
            question = 'multiple answers'
            create_question = True
        elif flask.request.form["button"] == 'save_quiz':
            if len(quiz.questions) != 0:
                quiz.name = flask.request.form['Name-Quiz']
                quiz.description = flask.request.form['Description-Quiz']
                quiz.is_draft = False
                quiz_image = flask.request.files['image']
                if quiz_image and quiz_image.filename:
                    delete_image(quiz.image, quiz.public_id_img)
                    quiz.image, quiz.public_id_img = store_image(quiz_image, 'quizes')
                else:
                    quiz.image = f"/images/quizes/default.svg"
                flask_login.current_user.draft = None 
                DATABASE.session.commit()
                return flask.redirect("/library/")
        elif button_action == "delete_quiz":
            try:
                flask_login.current_user.draft = None
                DATABASE.session.delete(quiz)
                DATABASE.session.commit()
            except Exception as e:
                DATABASE.session.rollback()
                print(f"Ошибка удаления черновика: {e}")
            
            return flask.redirect("/")
        elif button_action.startswith("edit "):
            edit_question = Question.query.get(button_action.split(" ")[1])
            create_question = True
        elif button_action.startswith("editing "):
            question_id = flask.request.form["button"].split(" ")[1]
            edit_question = Question.query.get(question_id)

            if not edit_question:
                return "Question not found", 404

            custom_time = 60.0
            time_limit = flask.request.form.get('time-limit')
            if time_limit == "custom1":
                custom_time = 80.0
            elif time_limit == "custom2":
                custom_time = 100.0
            
            edit_question.name = flask.request.form['question']
            edit_question.variant_1 = flask.request.form['answer1']
            edit_question.limit_time = custom_time

            if edit_question.type != "enter answer":
                edit_question.variant_2 = flask.request.form['answer2']
                edit_question.variant_3 = flask.request.form['answer3']
                edit_question.variant_4 = flask.request.form['answer4']
                
                if edit_question.type == 'multiple answers':
                    edit_question.correct_answer = flask.request.form.getlist('correct answer')
                else:
                    edit_question.correct_answer = flask.request.form.get('correct answer')
            else:
                edit_question.correct_answer = flask.request.form['answer1']

            image_action = flask.request.form.get('image_action')
            if image_action == "delete":
                try:
                    delete_image(edit_question.image, edit_question.public_id_img)
                except Exception:
                    pass
                edit_question.image = None
                edit_question.public_id_img = None

            if 'image' in flask.request.files:
                q_image = flask.request.files['image']
                if q_image and q_image.filename != '':
                    try:
                        delete_image(edit_question.image, edit_question.public_id_img)
                    except Exception:
                        pass
                    edit_question.image, edit_question.public_id_img = store_image(q_image, 'questions', True)

            try:
                DATABASE.session.commit()
            except Exception as e:
                DATABASE.session.rollback()
                print(f"Error during commit: {e}")
                return "Database error", 500
        else:
            type_question = flask.request.form.get('type_question')
            custom_time = 25.0
            if flask.request.form['time-limit'] == "default":
                pass
            elif flask.request.form['time-limit'] == "custom1":
                custom_time = 15.0
            elif flask.request.form['time-limit'] == "custom2":
                custom_time = 60.0
            elif flask.request.form['time-limit'] == "custom3":
                custom_time = 80.0
            if type_question == 'one_answer':
                question = Question(
                    name=flask.request.form['question'],
                    type='one answer',
                    variant_1=flask.request.form['answer1'],
                    variant_2=flask.request.form['answer2'],
                    variant_3=flask.request.form['answer3'],
                    variant_4=flask.request.form['answer4'],
                    correct_answer=flask.request.form['correct answer'],
                    quiz_id=quiz.id,
                    limit_time=custom_time
                )

            elif type_question == 'enter_answer':
                question = Question(
                    name=flask.request.form['question'],
                    type='enter answer',
                    variant_1=flask.request.form['answer1'],
                    correct_answer=flask.request.form['answer1'],
                    quiz_id=quiz.id,
                    limit_time=custom_time
                )

            elif type_question == 'multiple_answers':
                question = Question(
                    name=flask.request.form['question'],
                    type='multiple answers',
                    variant_1=flask.request.form['answer1'],
                    variant_2=flask.request.form['answer2'],
                    variant_3=flask.request.form['answer3'],
                    variant_4=flask.request.form['answer4'],
                    correct_answer=flask.request.form.getlist('correct answer'),
                    quiz_id=quiz.id,
                    limit_time=custom_time
                )


            q_image = flask.request.files.get('image')
            if q_image and q_image.filename != '':
                question.image, question.public_id_img = store_image(q_image, 'questions', True)

            try:
                DATABASE.session.add(question)
                quiz.count_questions += 1
                DATABASE.session.commit()
                return flask.redirect(flask.url_for('library_app.render_create_quiz')) 
            except Exception as e:
                DATABASE.session.rollback()
                print(f"Error while saving question: {e}")

    return flask.render_template(
        'create_quiz.html',
        username = flask_login.current_user.login,
        quiz = quiz,
        questions = questions,
        question = question,
        create_question = create_question,
        edit_question = edit_question
    )
            
@login_required
@teacher_required
def search_in_library():
    data = flask.request.get_json(silent=True) or {}
    search_text = data.get('search', '').strip()

    quizes = Quiz.query.filter(
        Quiz.is_draft.is_(False),
        (Quiz.is_private.is_(False)) | (Quiz.author_id == flask_login.current_user.id)
    )

    if search_text:
        pattern = f'%{search_text}%'
        quizes = quizes.filter(
            or_(Quiz.name.ilike(pattern), Quiz.description.ilike(pattern))
        )

    results = []
    for quiz in quizes.order_by(desc(Quiz.id)).limit(50).all():
        image = quiz.image or '/images/quizes/default.svg'
        if not image.startswith(('http://', 'https://')):
            image = flask.url_for('library_app.static', filename=image)
        results.append({
            'id': quiz.id,
            'name': quiz.name,
            'description': quiz.description,
            'count_questions': quiz.count_questions,
            'image': image,
            'used_count': len(quiz.codes),
        })
    return flask.jsonify(results)

@login_required
@teacher_required
def import_quiz_questions(quiz_id):
    draft = Quiz.query.filter_by(
        id=flask_login.current_user.draft,
        author_id=flask_login.current_user.id,
        is_draft=True
    ).first()
    source = Quiz.query.filter(
        Quiz.id == quiz_id,
        Quiz.is_draft.is_(False),
        (Quiz.is_private.is_(False)) | (Quiz.author_id == flask_login.current_user.id)
    ).first()

    if not draft:
        return flask.jsonify({'error': 'Draft not found'}), 404
    if not source:
        return flask.jsonify({'error': 'Quiz not found'}), 404

    try:
        questions = Question.query.filter_by(quiz_id=source.id).all()
        for question in questions:
            DATABASE.session.add(Question(
                name=question.name,
                type=question.type,
                variant_1=question.variant_1,
                variant_2=question.variant_2,
                variant_3=question.variant_3,
                variant_4=question.variant_4,
                variant_5=question.variant_5,
                correct_answer=question.correct_answer,
                limit_time=question.limit_time,
                quiz_id=draft.id,
                image=question.image,
                public_id_img=None
            ))
        draft.count_questions += len(questions)
        DATABASE.session.commit()
        return flask.jsonify({'count': len(questions)})
    except Exception:
        DATABASE.session.rollback()
        return flask.jsonify({'error': 'Could not import quiz questions'}), 500

@login_required
@teacher_required
def generate_question():
    from admin_app.views import client

    data = flask.request.get_json(silent=True) or {}
    topic = (data.get("topic") or "").strip()
    q_type = (data.get("type") or "one_answer").strip()

    if not topic:
        return flask.jsonify({"success": False, "error": "Введіть тему питання."}), 400
    if q_type not in ("one_answer", "multiple_answers", "enter_answer"):
        return flask.jsonify({"success": False, "error": "Невідомий тип питання."}), 400

    formats = {
        "one_answer": (
            '{"question": "текст питання", "options": ["варіант 1", "варіант 2", "варіант 3", "варіант 4"], "correct": 1} '
            "де correct — одне ціле число від 1 до 4."
        ),
        "multiple_answers": (
            '{"question": "текст питання", "options": ["варіант 1", "варіант 2", "варіант 3", "варіант 4"], "correct": [1, 3]} '
            "де correct — масив із 2–3 правильних номерів від 1 до 4."
        ),
        "enter_answer": (
            '{"question": "текст питання", "answer": "коротка точна відповідь"} '
            "де answer — коротка правильна відповідь (1–3 слова)."
        ),
    }

    prompt = (
        f"Ти — генератор одного тестового питання українською мовою на тему: {topic}. "
        f"Поверни РІВНО один JSON-об'єкт без markdown і зайвого тексту у форматі: {formats[q_type]}"
    )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", (response.text or "").strip())
        item = json.loads(raw)
        if not isinstance(item, dict):
            raise ValueError("Invalid JSON")

        q_text = str(item.get("question", "")).strip()[:255]
        if not q_text:
            raise ValueError("Empty question")

        if q_type == "enter_answer":
            answer = str(item.get("answer", "")).strip()[:150]
            if not answer:
                raise ValueError("Empty answer")
            result = {"question": q_text, "answer": answer}
        else:
            options = item.get("options")
            if not isinstance(options, list) or len(options) != 4:
                raise ValueError("Invalid options")
            opts = [str(o).strip()[:150] for o in options]
            if any(not o for o in opts):
                raise ValueError("Empty option")
            correct = item.get("correct")
            if q_type == "one_answer":
                correct_val = int(correct)
                if correct_val not in (1, 2, 3, 4):
                    raise ValueError("Invalid correct")
            else:
                if not isinstance(correct, list):
                    raise ValueError("Invalid correct list")
                correct_val = sorted({int(c) for c in correct if int(c) in (1, 2, 3, 4)})
                if not correct_val:
                    raise ValueError("Empty correct list")
            result = {"question": q_text, "options": opts, "correct": correct_val}

        return flask.jsonify({"success": True, "type": q_type, "data": result})
    except Exception:
        return flask.jsonify({"success": False, "error": "Не вдалося згенерувати питання. Спробуйте ще раз."}), 500
