from .security import security
from .chat import chat

def reg_routes(app):
    app.include_router(security)
    app.include_router(chat)