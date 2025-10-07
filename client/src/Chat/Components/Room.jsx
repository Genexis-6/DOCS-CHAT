

export default function Room({roomName, roomType, createdAt, author, getParticularRoom, id}){
    return <div className="room" onClick={()=>{getParticularRoom(id, roomName, author, roomType)}}>
            <div className="start">
            <div className="time">{createdAt}</div>
            <div style={{color:roomType ==="private"?"red": "green"}}>{roomType}</div>
            </div>
        <div className="room-name">
            <div>
            <h2>{roomName}</h2>
            </div>
        </div>

        <div className="room-author">
            <div>{author.split("@")[0]}</div>
        </div>
    </div>
}