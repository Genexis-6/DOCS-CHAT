import ChatRoom from "./chatRoom"
import {serverWsUrl} from "../../config"
import useWebSocket from "react-use-websocket"
import { useEffect, useState } from "react";
import DisplayAllRooms from "../Components/DisplayAllRooms";
import { RiArrowDropDownFill } from "react-icons/ri";
import { GiExitDoor } from "react-icons/gi";
import { PiEmptyBold } from "react-icons/pi";
import { requestChatHistory } from "../static/js/requestData";
import { FaHouseLock, FaPeopleRobbery, FaCircleInfo } from "react-icons/fa6";
import { MdDeleteSweep, MdGroupRemove } from "react-icons/md";



export default function ChatLubby({setShowPopUpMenu, allRooms, setFilteredRooms, filteredRooms, sendNotification, 
    getRooms, screenWidth, setClickedRoomName, setPopUpType, userDetails, accessRoom, chatRoomSocketUrl, authToken
}){
    const [isMobile, setIsMoblie] = useState(false)
    const [isChatRoomListVisible, setIsChatRoomListVisible] = useState(true)
    const [isChatWindowVisible, setIsChatWindowVisible] = useState(false)
    const [seeRoomStarts, setSeeRoomStarts] = useState(false)
    const [roomName,setRoomName] = useState(null)
    const [members, setMembers] = useState([])
    const [seeMembers, setSeeMembers] = useState(false)
    const [roomId, setRoomId] = useState({
        id:null
    })
    const [history, setHistory] = useState([])
    const [isRoomAdminm, setIsRoomAdmin] = useState(false)
    const [lockRoom, setLockRoom] = useState(false)



    useEffect(
        ()=>{
            setIsMoblie(screenWidth<600)
            roomName && (isMobile && mobileView())
        },[screenWidth]
    )
    useEffect(
        ()=>{
            
            setSeeRoomStarts(false)
        }, [history]
    )
    useEffect(
        ()=>{
            console.log(roomName)
            if(roomName === accessRoom){
                isMobile && mobileView()
                setIsChatWindowVisible(true)
            }
        }, [accessRoom]
    )

    console.log(isMobile)
    const mobileView = () =>{
        setIsChatRoomListVisible(false)
        setIsChatWindowVisible(true)
    }
    const handleSearches = (e) =>{
        const value = e.target.value 
        const filteredSearch = allRooms.filter((item)=>item.room_name.toLowerCase().includes(value.toLowerCase()))
        setFilteredRooms(filteredSearch)

    }
    const getParticularRoom = (id, roomName, author, roomType) =>{
        requestChatHistory(authToken, {id: id}, setHistory)
        setClickedRoomName(roomName)
        setIsRoomAdmin(author === userDetails.email)
        if(author === userDetails.email){
            sendNotification("welcome admin😎")
            isMobile && mobileView()
            !isMobile && setIsChatWindowVisible(true)
            setRoomName(roomName)
            
        }
        else if(roomType === "public"){
            sendNotification("welcome to the room")
            isMobile && mobileView()
            !isMobile && setIsChatWindowVisible(true)
            setRoomName(roomName)
            
        }
        else{
            if(roomType === "private"){
                if(accessRoom === roomName){
                    isMobile && mobileView()
                    !isMobile && setIsChatWindowVisible(true)
                    sendNotification(`welcome to ${roomName} room`)
                    setRoomName(roomName)

                }else{
                    !isMobile && setIsChatWindowVisible(false)
                    setRoomName(roomName)
                    setPopUpType("privateRoom")
                    setShowPopUpMenu(true)
                    
                }

            }
        }


        

    }
    const {sendMessage} = useWebSocket(`${serverWsUrl}/boradcast_new_room`,{
        onOpen:()=>{console.log("connected")},
        onMessage:(message)=>{sendNotification(JSON.parse(message.data).message); getRooms()}
    })

    const activateLockMode = () =>{
        setLockRoom(prev =>prev)
        if(lockRoom){
            sendNotification("futher access to this room has been retricted")
        }else{
            sendNotification("room is now open for more members")
        }
    }
    console.log(isRoomAdminm)
    console.log(accessRoom && accessRoom)
    console.log(isChatWindowVisible)
    console.log(screenWidth)
    return <>
    <div className="chatLubby">
    <div className="display-all-chat-rooms" style={{display:isMobile?!isChatRoomListVisible?"none":"":""}}>
        {
          <DisplayAllRooms 
            handleSearches={handleSearches}
            setShowPopUpMenu={setShowPopUpMenu}
            filteredRooms={filteredRooms}
            setPopUpType={setPopUpType}
            getParticularRoom={getParticularRoom} 
    />
        }
    </div>
        <div className={isMobile?!isChatWindowVisible?"display-chat":"mobile-display-chat":"display-chat"}>
            <div className="chatroom-starts">
                <div>{
                    isChatWindowVisible && roomName
                    }</div>
                <div className="info" >info <FaCircleInfo size={14} />
                    <div className="dropdown" >
                        <RiArrowDropDownFill size={20} onClick={()=>{setSeeRoomStarts(prev=>!prev); setSeeMembers(false)}} />
                        {
                            seeRoomStarts && (
                                <div className="chatroom-info">
                                    <div onClick={()=>{setSeeMembers(prev => !prev)}}>memebers <FaPeopleRobbery /><span className="members-num">{members.length!== 0?members.members.length: "0"}</span></div>
                                    {
                        seeMembers && <div className="see-members">
                                        <hr />
                                        {
                                            members.length !== 0? members.members.map((item, key)=>(
                                            <div key={key}>
                                                <div>{item.username.split("@")[0]}</div>
                                                <hr />
                                            </div>)): <div>no members currently</div>
                                        }
                                    </div>
                                    }
                                    {
                                        isRoomAdminm && <>
                                            <div onClick={()=>activateLockMode()}>lock <FaHouseLock /></div>
                                            <div>delete <MdDeleteSweep /> </div>
                                            <div>remove <MdGroupRemove /></div>
                                        </>
                                    }
                                </div>
                            )
                        }
                            
                
                    </div>

                </div>
                {
                    isMobile && <div onClick={()=>{
                        setIsChatRoomListVisible(true)
                        setIsChatWindowVisible(false)
                        setRoomName(null)
                    }}>
                    exit <GiExitDoor />
                    </div>
                }
                
            </div>
           {
            isChatWindowVisible?<ChatRoom  chatRoomSocketUrl ={chatRoomSocketUrl} sendNotification={sendNotification} 
            userDetails={userDetails && userDetails} setMembers={setMembers} history={history} setHistory ={setHistory}
            roomId={roomId}
            />:(<div className="noChatroom">
                <div>no room selected</div> 
                <span><PiEmptyBold color="red" size={80}/></span>
            </div>)
           }
        </div>
    </div>
    </>
}