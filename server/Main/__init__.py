from fastapi import FastAPI
from .Routes import reg_routes
from Main.config import settings
from Main.DataBaseSetup import session_manager, Base
from fastapi.middleware.cors import CORSMiddleware




app = FastAPI()
reg_routes(app)

allowed_url = ["http://localhost:5173"]



@app.on_event("startup")
async def start_up():
    if settings.ENV == "development":
        async with session_manager.engine() as conn:
            await conn.run_sync(Base.metadata.create_all)
            

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_url,
    allow_methods=['*'],
    allow_credentials=True,
    allow_headers=['*']
)