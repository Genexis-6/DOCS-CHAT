import { useEffect } from "react";

export default function Notification({onClose, message}){
    useEffect(
        () =>{
            const timer = setTimeout(
                () =>{
                    onClose()
                }, 2000
            );
            return () => clearTimeout(timer);
        }, [onClose]
    )

    return <div className="message-container">
    
            <div className="message">
            {message}
            </div>
    </div>
}