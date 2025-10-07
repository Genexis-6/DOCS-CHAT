from .database import session_manager, Base
from .model import Users, ChatRooms, ChatRoomMessages
from .schemas import AddUser, UserDetails, CreateRoom, PrivateRoomLogin, RoomId, LockRoom
from fastapi import Depends
from typing import Annotated
from sqlalchemy.ext.asyncio import AsyncSession


async def get_session_db():
    async with session_manager.session() as session:
        yield session
        
        
DbManger = Annotated[AsyncSession, Depends(get_session_db)]