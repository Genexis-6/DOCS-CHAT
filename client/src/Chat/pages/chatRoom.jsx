import { RiMailSendLine } from "react-icons/ri";
import UserText from "../Components/userText";
import { useEffect, useRef, useState } from "react";
import useWebSocket from "react-use-websocket";

export default function ChatRoom({chatRoomSocketUrl, sendNotification, userDetails, setMembers, history, setHistory}){
    const [text, setText] = useState("")
    const [textarea, setTextArea] = useState(false)
    const [textLength, setTextLength] = useState(false)
    const inputRef = useRef(null)
    const recentMessage = useRef(null)
    const cursorPosRef = useRef(0)
    
    useEffect(
        ()=>{
            setTextArea(text.length>30)
        }, [text]
    )

    useEffect(
        ()=>{
            setHistory([])
        },[chatRoomSocketUrl]
    )

    useEffect(
        ()=>{
            if(recentMessage.current){
                recentMessage.current.scrollIntoView({behavior: "smooth"})
            }
        }, [history]
      )

    const handleMessage = (e) =>{
        cursorPosRef.current = e.target.selectionStart
        setText(e.target.value)
        


    }
    const handleSendMessage = () =>{
        if(text.trim()!==""){
            sendMessage(text)
            setText("")
        }
    }
    useEffect(
        ()=>{
            if(inputRef.current){
                inputRef.current.setSelectionRange(cursorPosRef.current, cursorPosRef.current);
                inputRef.current.focus();
            }
        }, [textarea]
    )

    const {lastMessage, sendMessage} = useWebSocket(
        chatRoomSocketUrl,{
            onOpen: ()=>{console.log("connected")},
            onMessage:(message)=>{
                const enteredRoom =  JSON.parse(message.data).type === "joined" && JSON.parse(message.data)
                const exitRoom =  JSON.parse(message.data).type === "exit" && JSON.parse(message.data)
                const allMemebers = JSON.parse(message.data).type === "members" && JSON.parse(message.data)
                if(enteredRoom){
                    console.log(enteredRoom)
                    if(enteredRoom.username === userDetails.email){
                        
                        sendNotification("you joined the chat")
                    }else{
                        sendNotification(`${enteredRoom.username.split("@")[0]} joined the chat`)
                    }
                }
                if(exitRoom){
                    if(enteredRoom.username === userDetails.email){
                        sendNotification("you left the chat")
                    }else{
                        sendNotification(`${enteredRoom.username.split("@")[0]} left the chat`)
                    }
                }
                if(allMemebers){
                    setMembers(
                        allMemebers
                    )
                }

            },
            shouldReconnect:()=>true,
        }
    )

    useEffect(
        ()=>{
            if(lastMessage){
                const messageData = JSON.parse(lastMessage.data)
                messageData && (messageData.type!=="joined" && messageData.type!=="members") && setHistory(prev => [...prev, messageData])
            } 
        },[lastMessage]
    )

    return <div className="chat-room">
        <div className="display-messages">
           {
            history && history.map(
                (item, index) =>(
                   
                    <UserText key={index} msg={item.message} sender={item.username.split("@")[0]} time={item.time} userDetails ={userDetails && userDetails} recentMessage={recentMessage}/>
                   
                )
            )
           }
        </div>
        <div className="send-messages">
            {
                textarea? (<textarea 
                    value={text} 
                    onKeyUp={(e)=>{e.key === "Enter" && handleSendMessage()}} 
                    onChange={(e)=>{handleMessage(e)}} 
                    rows={3} 
                    ref={inputRef}
                    ></textarea>):(

                    <input type="text" placeholder="send message" 
                    value={text} 
                    onKeyUp={(e)=>{e.key === "Enter" && handleSendMessage()}} 
                    onChange={(e)=>{handleMessage(e)}} 
                    ref={inputRef}/>
                )
            }
            <button  
            onClick={()=>{handleSendMessage()}}
            disabled = {text === "" || textLength }
            style={{backgroundColor:(text==="" || textLength) && "#4b5b69"}}
            >send <RiMailSendLine size={15}/></button>
        </div>
    </div>
}