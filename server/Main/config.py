from pydantic_settings import BaseSettings, SettingsConfigDict
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    DATABASE_URL: str
    DEBUG: bool
    APP_NAME: str
    ENV: str
    SECRET_KEY: str 
    ALGO: str
    
    SettingsConfigDict(env_file="../.env")
    
    
settings = Settings()