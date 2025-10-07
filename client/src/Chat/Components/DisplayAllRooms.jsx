import { PiEmptyBold } from "react-icons/pi";
import { IoCreate } from "react-icons/io5";
import Room from "./Room";

export default function DisplayAllRooms({setShowPopUpMenu, handleSearches, filteredRooms, getParticularRoom, setPopUpType}){
    return <>
    <div className="search-room">
        <div>
            <h2>Chat rooms</h2>
            <div className="create" onClick={()=>{setShowPopUpMenu(true); setPopUpType("createRoom")}}><IoCreate size={25} color="#008AFE"/></div>  
        </div>
        <div>
            <input type="search" placeholder="search for room" onChange={(e)=>{handleSearches(e)}} /> 
        </div>
    </div>
   <div className="all-rooms">
    {
        filteredRooms.length>0?filteredRooms.map((item, key)=>(
        <Room key={key}
        roomName={item.room_name}
        roomType={item.room_type}
        author={item.author}
        createdAt={item.created}
        getParticularRoom = {getParticularRoom}
        id={item.id}
        />
    
    )):(<div className="no-room">
        <PiEmptyBold size={60} color="red"/>
        <span>no room found</span>
    </div>)
    }
   </div>

    </>
}