from sqlalchemy.orm import declarative_base
from sqlalchemy.ext.asyncio import (
    create_async_engine,
    AsyncConnection, 
    AsyncSession,
    async_sessionmaker
)
from typing import AsyncIterable
import contextlib
from Main.config import settings

url = settings.DATABASE_URL

Base = declarative_base()

class DataBaseSessionManager:
    def __init__(self, host):
        self._engine = create_async_engine(url=host)
        self._session_maker = async_sessionmaker(bind=self._engine, autoflush=True, autocommit=False)
        
    async def close(self):
        if not self._engine:
            raise Exception("error initializing DataBaseSessionManager")
        self._engine.dispose()
        
        self._engine = None
        self._session_maker = None
        
        
    @contextlib.asynccontextmanager     
    async def session(self) -> AsyncIterable[AsyncSession]:
        if not self._session_maker:
            raise Exception("error initializing DataBaseSessionManager due to session maker")
        
        session = self._session_maker()
        async with session:
            try:
                yield session
            except Exception as e:
                await session.rollback()
                print(f"error initializing DataBaseSessionManager due to {e}")
                raise
                
            finally:
                await session.close()
                
                
    @contextlib.asynccontextmanager       
    async def engine(self) ->AsyncIterable[AsyncConnection]:
        if not self._engine:
            raise Exception("error initializing DataBaseSessionManager due to engine")
        async with self._engine.begin() as connection:
            try:
                yield connection
            except Exception as e:
                connection.rollback()
                raise Exception(f"error due to {e}")
            

session_manager = DataBaseSessionManager(host=url)

            
        