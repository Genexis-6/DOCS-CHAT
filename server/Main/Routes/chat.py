from fastapi import APIRouter,Depends, HTTPException
from fastapi.responses import JSONResponse

from Main.DataBaseSetup.Crud import (
    create_chat_rom, DbManger, 
    CreateRoom, get_user_details, 
    get_all_rooms, check_private_roon_login, 
    PrivateRoomLogin, save_user_message,
    get_room_msg, RoomId, LockRoom, lock_room
)
from typing import Annotated, List

from Main.utils import (
    verify_auth_token, format_datetime, 
    BroadCastNewRoom, WebSocket, WebSocketException, 
    WebSocketDisconnect, ChatConnectionManager, msg_time

)


chat = APIRouter(
    tags=['chat'],
    prefix="/chat",
    responses={
        404:{
            "message": "not found"
        }
    }
)

noitfy_all_user = BroadCastNewRoom()
connection = ChatConnectionManager()

@chat.post("/create")
async def create_room(db: DbManger, create: CreateRoom, current_user:Annotated[dict, Depends(verify_auth_token)]):
    user = await get_user_details(db, current_user.get("user_email"))
    if not user:
        raise HTTPException(
            detail="user not authenticated",
            status_code=401
        )
        
    room = await create_chat_rom(db, create=create, user_id=user.id)
    if room:
        await noitfy_all_user.broad_cast_new_room()
        return JSONResponse(
            content="room created successfully",
            status_code=201
        )
        
     
@chat.websocket("/ws/boradcast_new_room")
async def boradcast_new_room(websocket: WebSocket):
    await noitfy_all_user.connection(websocket)
    try:
        while True:
            try:
                await websocket.receive_text()
            except WebSocketException as e:
                print(f"error in ws due to {e}")
    except WebSocketDisconnect:
        await noitfy_all_user.remove(websocket=websocket)
        
        
    

        
@chat.get("/all_rooms")
async def get_rooms(db: DbManger, current_user:Annotated[dict, Depends(verify_auth_token)]):
    user = await get_user_details(db, current_user.get("user_email"))
    if not user:
        raise HTTPException(
            detail="user not authenticated",
            status_code=401
        )
    room = await get_all_rooms(db)
    if not room:
        return []
    return [{"author": item.users.email,
             "room_name": item.room_name,
             "room_type":item.room_type,
             "room_active":item.room_active,
             "user_id": item.user_id,
             "created": format_datetime(item.created),
             "id": item.id
             }
            for item in room]
    
@chat.post("/private_room_login")
async def private_room_login(db:DbManger, login:PrivateRoomLogin,current_user:Annotated[dict, Depends(verify_auth_token)] ):
    
    user = await get_user_details(db, current_user.get("user_email"))
    if not user:
        raise HTTPException(
            detail="user not authenticated",
            status_code=401
        )
    
    room = await check_private_roon_login(db, login)
    if room:
        return JSONResponse(
            content='user authenticated successfully',
            status_code=200
        )
    raise HTTPException(
        detail="error logging in user",
        status_code=400
    )
    
    
    
@chat.websocket("/ws/chatroom/{room}/{user}")
async def chatroom(websocket: WebSocket, room: str, user: str, db:DbManger):
    if room not in connection.members:
        await connection.create_room(room)
    await connection.add_members(websocket=websocket, username=user, room_name=room)
    await connection.broadcast_msg(username=user, message="your joined the chat", room_name=room, msg_type="joined")
    await connection.show_all_members(room)
    print(connection.members.get(room))
    print(connection.members)
    try:
        while True:
            try:
                data = await websocket.receive_text()
                await connection.broadcast_msg(
                    message=data,
                    username=user,
                    room_name=room,
                    msg_type="message"
                )
                await save_user_message(db, sender=user, room=room, msg=data)
            except WebSocketException as e:
                print(f"error in ws due to {e}")
                await connection.show_all_members(room)
    except WebSocketDisconnect:
        await connection.broadcast_msg(username=user, message="you left the chat", room_name=room, msg_type="exit")
        await connection.show_all_members(room)
        await connection.delete_members(
            websocket=websocket, room_name=room
        )
        
        print(connection.members)


@chat.post("/chat_history")
async def get_chat_history(db: DbManger, room_id: RoomId, current_user: Annotated[dict, Depends(verify_auth_token)]):
    check_user = await get_user_details(db, current_user.get("user_email"))
    if not check_user:
        raise HTTPException(
            detail="not authenticated",
            status_code=401
        )
    msg_chat = await get_room_msg(db,room_id)
    if msg_chat:
        return [
            {
                "message": msg.msg,
                "room_name": msg.room_name,
                "username": msg.sender,
                "time":msg_time(msg.sent_at),
                "type":"message"
            
        } for msg in msg_chat]
    return []
    
    
@chat.post("/room_active")
async def chat_room_active(db: DbManger, lock:LockRoom, current_user: Annotated[dict, Depends(verify_auth_token)]):
    check_user = await get_user_details(db, current_user.get("user_email"))
    if not check_user:
        raise HTTPException(
            detail="not authenticated",
            status_code=401
        )
    if await lock_room(db, lock, check_user.id):
        return JSONResponse(
            content="room_active status has changed",
            status_code=200
        )
    raise HTTPException(
        detail="error changing room_acivate status",
        status_code=500
    )
    
    