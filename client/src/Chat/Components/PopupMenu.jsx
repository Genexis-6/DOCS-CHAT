import { useState } from "react"
import { X } from "lucide-react"
import { requestCreateRoom, privateRoomLogin } from "../static/js/requestData"


export default function PopUpRoomMenu({sendNoification, displayPopUp, authToken, popUpType, clickedRoomName,setAccessRoom}){
    const [roomPassword, setRoomPassword] = useState(false)
    const [submit, setSubmit] = useState(false)
    const [roomName, setRoomName]= useState('')
    const [roomType, setRoomType] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmittion = () =>{
        setSubmit(true)
        if(popUpType === "createRoom"){
            if(roomName.trim() === "" || roomType.trim()===""){
                sendNoification("ensure you fill the form correctly")
                setSubmit(false)
    
            }
            else if(roomType === "default"){
                sendNoification("you have't chose your room type")
                setSubmit(false)
    
            }
            else{
                const data = {
                    room_name: roomName,
                    room_type: roomType,
                    password: password
                }
                requestCreateRoom(data, setSubmit, sendNoification, authToken, displayPopUp)
                console.log(data)
            }
        }else{
            if(password.trim() === ""){
                sendNoification("provide the password for this room")
                setSubmit(false)
            }
            else{
                const data = {
                    room_name: clickedRoomName,
                    password:password
                }
                privateRoomLogin(authToken, data, sendNoification, setSubmit, setAccessRoom, displayPopUp)
            }
        }
    }
    return popUpType === "createRoom"?(
        
<div className="createRoom-popup" onKeyUp={(e)=>{e.key=="Enter" && handleSubmittion() }}>
       <div className="create-room-model">
            <div className="create-heading">
                <h1>Create room <X color="red" className="cancelOp" onClick={()=>{displayPopUp()}}/></h1>
                <div>Input the room name and type here</div>
            </div>
            <div className="input">
                <input type="text" placeholder="room name" autoFocus onChange={(e)=>{
                    setRoomName(e.target.value)
                }}/>
                <select name="" id="" onChange={(e)=>{
                    setRoomPassword(e.target.value === "private")
                    setRoomType(e.target.value)
                    !roomPassword && setPassword('')
                }}>
                    <option value="default">--choose room type--</option>
                    <option value="public">public</option>
                    <option value="private">private</option>
                </select>
                {roomPassword && <input type="text" placeholder="room password" maxLength={6} onChange={(e)=>{
                    setPassword(e.target.value)
                }}/>}
            </div>
            <button onClick={handleSubmittion}>
                {
                    !submit?"Create":"Creating..."
                }
            </button>
       </div>
    </div>
    ): 
    <div className="createRoom-popup" onKeyUp={(e)=>{e.key=="Enter" && handleSubmittion() }}>
           <div className="create-room-model">
                <div className="create-heading">
                    <h1 style={{color:"red"}} >Private Room <X color="red" className="cancelOp" onClick={()=>{displayPopUp()}}/></h1>
                    <div>Input the room password below: <span style={{color:"red", textDecoration:"underline"}}>{clickedRoomName}</span></div>
                </div>
                <div className="input">
                 <input type="text" placeholder="room password" maxLength={6} onChange={(e)=>{
                        setPassword(e.target.value)
                    }}/>
                </div>
                <button onClick={()=>{handleSubmittion()}}>
                    {
                        !submit?"Submit":"Submitting..."
                    }
                </button>
           </div>
        </div>
}
