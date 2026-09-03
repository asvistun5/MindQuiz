import flask_login
from project.settings import DATABASE

class User(DATABASE.Model, flask_login.UserMixin):
    id= DATABASE.Column(DATABASE.Integer, primary_key= True)
    
    login= DATABASE.Column(DATABASE.String(40), nullable= False)
    name= DATABASE.Column(DATABASE.String(30), nullable= False)
    surname= DATABASE.Column(DATABASE.String(30), nullable= False)
    email= DATABASE.Column(DATABASE.String(255), nullable= False)
    password= DATABASE.Column(DATABASE.String(30), nullable= False)
    is_student = DATABASE.Column(DATABASE.Boolean, default= False)
    is_verified = DATABASE.Column(DATABASE.Boolean, default= False)
    is_staff = DATABASE.Column(DATABASE.Boolean, default= False)
    created_quizes = DATABASE.relationship("Quiz",  backref='user',  lazy=True,  foreign_keys="Quiz.author_id")
    draft = DATABASE.Column(DATABASE.Integer,  DATABASE.ForeignKey("quiz.id", name="fk_user_quiz_draft", use_alter=True),  nullable=True)
    hosted = DATABASE.relationship("RedeemCode", backref = 'hosted', lazy = True)
    classes = DATABASE.relationship("GroupClass", backref="teacher", lazy=True)
    courses = DATABASE.relationship("Course", backref="teacher", lazy=True)

class VerificationCode(DATABASE.Model):
    id= DATABASE.Column(DATABASE.Integer, primary_key= True)

    email = DATABASE.Column(DATABASE.String)
    code = DATABASE.Column(DATABASE.String)