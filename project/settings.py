import flask
from flask_socketio import SocketIO
import flask_sqlalchemy
import flask_migrate, os

active_rooms_cache = {}

project = flask.Flask(
    import_name='project',
    template_folder='templates',
    static_folder='static'
)

project.config['SECRET_KEY'] = os.environ.get('SECRET_KEY')
project.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL') or 'sqlite:///data.db'
project.secret_key = project.config['SECRET_KEY']
project.config['TURN_URL'] = os.environ.get('TURN_URL', '')
project.config['TURN_USERNAME'] = os.environ.get('TURN_USERNAME', '')
project.config['TURN_PASSWORD'] = os.environ.get('TURN_PASSWORD', '')

DATABASE = flask_sqlalchemy.SQLAlchemy(app=project)
migrate = flask_migrate.Migrate(app=project, db=DATABASE)

socketio = SocketIO(
    app=project,
    async_mode="eventlet",
    ping_timeout=10   
)


def background_cache_cleanup(app):
    with app.app_context():
        while True:
            print("Wait for 10 min to clear cache...")
            socketio.sleep(900) 
            print("Cache to clear:", active_rooms_cache)
            active_rooms_cache.clear()
            print("Cleanup: Cache cleared")
