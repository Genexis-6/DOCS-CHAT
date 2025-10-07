import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout({setAuthToken , isAuthenticated, setShowPopUpMenu, setAccessRoom}){
    const navigate = useNavigate()

    useEffect(
        ()=>{
            if(isAuthenticated){
                setAccessRoom('')
                setShowPopUpMenu(null)
                setAuthToken(null)
                sessionStorage.clear()
                navigate("/login")
            }
        }, []
    )

}