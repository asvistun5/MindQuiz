from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

from .settings import *
from .urls import *
from .flask_config import *
from .login_manager import *
