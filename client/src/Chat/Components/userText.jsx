export default function UserText({sender, time, msg, userDetails, recentMessage}){
  

    return <div className="user-text" style={{marginLeft:userDetails.email.split("@")[0]===sender && "auto", backgroundColor:userDetails.email.split("@")[0]===sender &&"#dbe6ef"}}>
        <div className="sender">
            {sender}
        </div>
        <div className="sender-message">        
            {msg}
        </div>
        <div className="time-sent" ref={recentMessage}>
            {time}
        </div>
    </div>
}