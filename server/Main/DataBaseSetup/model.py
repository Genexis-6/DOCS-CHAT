from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Boolean, DateTime, ForeignKey, Text, Index
from sqlalchemy.dialects.mysql import LONGTEXT
from .database import Base
from typing import List
from datetime import datetime

class Users(Base):
    __tablename__ = "users"
    id:Mapped[int] = mapped_column(primary_key=True, index=True, autoincrement=True)
    firstname: Mapped[str] = mapped_column(String(100),index=True, nullable=False, unique=False)
    lastname: Mapped[str] = mapped_column(String(100),index=True, nullable=False, unique=False)
    email: Mapped[str] = mapped_column(String(100), index=True, nullable=False, unique=True)
    password:Mapped[str] = mapped_column(String(500))
    created:Mapped[datetime] = mapped_column(DateTime, default=datetime.now())
    chatrooms:Mapped[List["ChatRooms"]] = relationship("ChatRooms", back_populates="users")
    chatroommessage:Mapped[List["ChatRoomMessages"]] = relationship("ChatRoomMessages", back_populates="users")
    
    
class ChatRooms(Base):
    __tablename__ = "chatrooms"
    id:Mapped[int] = mapped_column(primary_key=True, index=True, autoincrement=True)
    room_name: Mapped[str] = mapped_column(String(100),index=True, nullable=False, unique=True)
    room_type: Mapped[str] = mapped_column(String(50),index=True, nullable=False)
    room_active: Mapped[bool] = mapped_column(Boolean, default=True)
    room_password: Mapped[str] = mapped_column(String(500),nullable=True)
    user_id:Mapped[int] = mapped_column(ForeignKey("users.id"))
    users:Mapped["Users"] = relationship("Users", back_populates="chatrooms")
    chatroommessage:Mapped[List["ChatRoomMessages"]] = relationship("ChatRoomMessages", back_populates="chatrooms")
    created:Mapped[datetime] = mapped_column(DateTime, default=datetime.now())
    
class ChatRoomMessages(Base):
    __tablename__="chatroommessage"
    id:Mapped[int] = mapped_column(primary_key=True, index=True, autoincrement=True)
    room_name: Mapped[str] = mapped_column(String(100),index=True, nullable=False)
    msg:Mapped[str] = mapped_column(LONGTEXT)
    sender:Mapped[str] = mapped_column(ForeignKey("users.email"))
    users:Mapped["Users"] = relationship("Users", back_populates="chatroommessage")
    chatrooms:Mapped["ChatRooms"] = relationship("ChatRooms", back_populates="chatroommessage")
    chatrooms_id:Mapped[int] = mapped_column(ForeignKey("chatrooms.id"))
    sent_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.now())


    
    