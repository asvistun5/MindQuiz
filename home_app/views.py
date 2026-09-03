import flask, flask_login
from sqlalchemy import func
from library_app.models import Quiz
from project.settings import project

def render_home_page():

    if flask_login.current_user.is_authenticated:
        role = flask.session.get('user_role') 
        if role == 'teacher':
            return flask.redirect("/admin/")
        if role == 'student':
            return flask.redirect("/student/")
    
    quizes = Quiz.query.filter_by(is_draft=False).order_by(func.random()).limit(10).all()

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