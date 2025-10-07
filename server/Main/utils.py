from passlib.context import CryptContext
from Main.config import settings
from typing import Optional
from datetime import timedelta, datetime
from fastapi.security import OAuth2PasswordBearer
from fastapi import Depends
from typing import Annotated
import jwt
from jwt.exceptions import InvalidTokenError
from starlette.exceptions import HTTPException
from fastapi import WebSocket, WebSocketDisconnect, WebSocketException
from typing import List
from datetime import datetime



SK = settings.SECRET_KEY
ALGO = settings.ALGO


pwd_context = CryptContext(schemes=['bcrypt'], deprecated="auto")
oath2_scheme = OAuth2PasswordBearer(tokenUrl="/security/token")

def generate_hash_password(password):
    return pwd_context.hash(password)


def verify_hash_password(password, hash_pass):
    return pwd_context.verify(password, hash=hash_pass)



def generate_access_token(user_email: str, user_id: id, exp_time: Optional[timedelta] = None):
    to_encode = {
        "id": user_id,
        "sub": user_email
    }
    if exp_time:
        exp = datetime.utcnow() + exp_time
    else:
        exp = datetime.utcnow() + timedelta(minutes=20)
    to_encode.update({"exp": exp})
    return  jwt.encode(to_encode, SK, algorithm=ALGO)


def generate_refresh_token(user_id: id, user_email: str):
    to_encode = {
        "id": user_id,
        "sub": user_email,
        "exp": datetime.utcnow() + timedelta(days=7)
    }
    return  jwt.encode(to_encode, SK, algorithm=ALGO)



async def verify_auth_token(token: Annotated[str, Depends(oath2_scheme)]):
    try:
        payload = jwt.decode(token, SK, algorithms=[ALGO])
        user_email: str = payload.get("sub")
        user_id: int = payload.get("id")
        exp: float = payload.get("exp")
        
        if not user_email or not user_id:
            raise HTTPException(
                detail="invaild auth token",
                status_code=401
            )
        if exp and datetime.utcnow().timestamp() > exp:
            raise HTTPException(
                detail="token expired",
                status_code=403
            )
        return {
            "user_email": user_email,
            "user_id": user_id,
            "exp": exp
        }
    except InvalidTokenError :
        raise HTTPException(
            detail='invalid token error',
            status_code=400
        )
    except Exception as e:
        raise HTTPException(
            detail=f"error due to {e}",
            status_code=500
        )
        
        
        
        
def format_datetime(time):
    dt_obj = datetime.fromisoformat(str(time))
    date = dt_obj.strftime("%d %b %Y %H:%M")
    return date

def msg_time(time):
    dt_obj = datetime.fromisoformat(str(time))
    date = dt_obj.strftime("%H:%M")
    return date


class BroadCastNewRoom:
    def __init__(self):
        self.all_users:List[WebSocket] = []
        
    async def connection(self, websocket: WebSocket):
        await websocket.accept()
        self.all_users.append(websocket)
        
    async def remove(self, websocket: WebSocket):
        self.all_users = [conn for conn in self.all_users if conn != websocket]
    
    async def broad_cast_new_room(self):
        disconnected = []
        for conn in self.all_users:
            try:
                await conn.send_json({
                    "message":"new was room created",
                    "type": "notification"
                })
            except:
                disconnected.append(conn)
        for conn in disconnected:
            await self.remove(conn)
            
    
    
    
class ChatConnectionManager:
    def __init__(self):
        self.members = {}
        
    async def create_room(self,room_name: str):
        if not room_name in self.members:
            self.members.update({room_name:[]})
    
    async def add_members(self, websocket: WebSocket, username: str, room_name: str):
        await websocket.accept()
        if room_name in self.members:
            self.members.get(room_name).append(
                {
                    "username": username,
                    "websocket": websocket,
                    "room_name": room_name,
                    "time_joined": datetime.utcnow()
                }
            )
    async def delete_members(self, websocket: WebSocket, room_name):
        if room_name in self.members:
            self.members.update({
                room_name: [user for user in self.members.get(room_name) if user['websocket'] != websocket]
            })
    
    async def broadcast_msg(self,username: str, message: str, room_name: str, msg_type: str):
        disconnect = []
        if room_name in self.members:
            for users in self.members.get(room_name):
                try:
                    await users["websocket"].send_json({
                        "username": username,
                        "message": message,
                        "room_name":room_name,
                        "time": msg_time(f"{datetime.now()}"),
                        "type":msg_type
                    })
                except:
                    disconnect.append(users)
            for conn in disconnect:
                await self.delete_members(
                    websocket=users["websocket"],
                    room_name = users["room_name"]
                )
                
    async def show_all_members(self, room_name: str):
        disconnect = []
        if room_name in self.members:
            member_list = [
                { 
                "username": users["username"],
                "room_name": users['room_name'],
                "time": users["time_joined"].isoformat()
                }
                for users  in self.members.get(room_name)
            ]
            
            for users in self.members.get(room_name):
                try:
                    await users['websocket'].send_json({                  
                        "members": member_list,
                        "room_name": room_name,
                        "type": "members"
                        })
                except:
                    disconnect.append(users)
            for conn in disconnect:
                await self.delete_members(
                    websocket=users["websocket"],
                    room_name = users["room_name"]
                )  