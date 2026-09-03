from dotenv import load_dotenv
import os, sib_api_v3_sdk, cloudinary
from .settings import project

load_dotenv()

project.config['MAIL_DEFAULT_SENDER'] = os.environ.get('MAIL_USERNAME')

configuration = sib_api_v3_sdk.Configuration()
configuration.api_key['api-key'] = os.getenv('BREVO_API_TOKEN')
api_instance = sib_api_v3_sdk.TransactionalEmailsApi(sib_api_v3_sdk.ApiClient(configuration))
cloudinary.config( 
    cloud_name = os.environ.get('CLOUDINARY_CLOUD_NAME'), 
    api_key = os.environ.get('CLOUDINARY_API_KEY'), 
    api_secret = os.environ.get('CLOUDINARY_API_SECRET'),
    secure = True
)