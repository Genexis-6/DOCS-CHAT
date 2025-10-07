from .authCrud import DbManger, Users, select, HTTPException, verify_hash_password
from Main.DataBaseSetup import CreateRoom, ChatRooms, PrivateRoomLogin, ChatRoomMessages, RoomId, LockRoom
from sqlalchemy import desc
from sqlalchemy.orm import selectinload
from Main.utils import generate_hash_password
from starlette.responses import JSONResponse

async def get_user_details(db: DbManger, user_email: str):
    result = await db.execute(select(Users).where(Users.email == user_email))
    particular_user = result.scalar_one_or_none()
    if particular_user:
        return particular_user
    raise HTTPException(
        detail="no user found",
        status_code=404
    )
    
async def create_chat_rom(db: DbManger, create: CreateRoom, user_id:int):
    result = await db.execute(select(ChatRooms).where(ChatRooms.room_name == create.room_name))
    room = result.scalar_one_or_none()
    if room:
        raise HTTPException(
            detail="room already exist with this name",
            status_code=403
        )
    db.add(
        ChatRooms(
            room_name = create.room_name,
            room_type = create.room_type,
            room_password = "" if not create.password else generate_hash_password(create.password), 
            user_id=user_id,
            room_active=True
        )
    )
    await db.commit()
    await db.flush()
    return True

async def get_all_rooms(db: DbManger):
    result = await db.execute(select(ChatRooms).options(selectinload(ChatRooms.users)).order_by(desc(ChatRooms.created)))
    rooms = result.scalars().all()
    return rooms

async def check_private_roon_login(db: DbManger, login: PrivateRoomLogin):
    result = await db.execute(select(ChatRooms).where(ChatRooms.room_name == login.room_name))
    room = result.scalar_one_or_none()
    if room:
        if verify_hash_password(login.password, room.room_password):
            return True
        raise HTTPException(
            detail="invlaid password for this room",
            status_code=403
        )
    raise  HTTPException(
        detail="room don't exist",
        status_code=404
    )
    
async def save_user_message(db:DbManger, sender:str, room: str, msg: str):
    user_result = await db.execute(select(Users).where(Users.email == sender))
    room_result = await db.execute(select(ChatRooms).where(ChatRooms.room_name == room))
    check_user = user_result.scalar_one_or_none()
    check_room = room_result.scalar_one_or_none()
    if not check_user:
        raise HTTPException(
            detail="user not authorized",
            status_code=401
        )
    if not check_room:
        raise HTTPException(
            detail="no room found",
            status_code=404
        )
    
    save_message = ChatRoomMessages(
        room_name = room,
        msg = msg,
        sender = sender,
        chatrooms_id= check_room.id
        )
    
    db.add(save_message)
    await db.commit()
    await db.flush()
    return JSONResponse(
        content="message saved",
        status_code=200
    )

async def get_room_msg(db: DbManger, room_id: RoomId):
    result = await db.execute(select(ChatRoomMessages).where(room_id.id == ChatRoomMessages.chatrooms_id))
    room_chat = result.scalars().all()
    return room_chat


async def lock_room(db: DbManger, room:LockRoom, user_id: int):
    result = await db.execute(select(ChatRooms).where(ChatRooms.id == room.id))
    check_room = result.scalar_one_or_none()
    if check_room:
        if user_id == check_room.user_id:
            check_room.room_active = room.lock
            await db.commit()
            await db.close()
            return True
        return False
    raise HTTPException(
        detail="no room with this id found",
        status_code=404
    )
    