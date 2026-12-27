import flask, flask_login
from sqlalchemy import func
from library_app.models import Quiz, RedeemCode
from project.settings import project, DATABASE

def render_home_page():

    if flask_login.current_user.is_authenticated:
        role = flask.session.get('user_role') 
        if role == 'teacher':
            return flask.redirect("/admin/")
        if role == 'student':
            return flask.redirect("/student/")
    
    quizes = Quiz.query.filter_by(is_draft=False).order_by(func.random()).limit(10).all()
    plays = dict(
        DATABASE.session.query(RedeemCode.quiz_id, func.count(RedeemCode.id))
        .filter(RedeemCode.quiz_id.in_([quiz.id for quiz in quizes]))
        .group_by(RedeemCode.quiz_id)
        .all()
    ) if quizes else {}
    movements = {quiz.id: 0 for quiz in quizes}
    for _ in range(2):
        for index in range(1, len(quizes)):
            previous, current = quizes[index - 1:index + 1]
            if plays.get(current.id, 0) > plays.get(previous.id, 0) and movements[current.id] < 2 and movements[previous.id] < 2:
                quizes[index - 1:index + 1] = current, previous
                movements[current.id] += 1
                movements[previous.id] += 1

    return flask.render_template(
        template_name_or_list= 'home.html',
        quizes = quizes
    )

@project.errorhandler(404)
def page_not_found(error):
    return flask.render_template(
        '404.html',
        ignore_links= True
    ), 404
