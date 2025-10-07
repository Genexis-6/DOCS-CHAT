from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Literal, Optional,List

class AddUser(BaseModel):
    firstname: str
    lastname: str 
    email: EmailStr
    confirm_password:str
    password: str
    
    
class UserDetails(BaseModel):
    firstname: str
    lastname: str
    email: str
    created: datetime
    
    
class CreateRoom(BaseModel):
    room_name: str
    room_type: Literal["private", "public"]
    password: Optional[str]
    
class PrivateRoomLogin(BaseModel):
    room_name: str
    password: str
    
    

    
class RoomId(BaseModel):
    id: int
    
    
class LockRoom(BaseModel):
    id: int
    lock: bool