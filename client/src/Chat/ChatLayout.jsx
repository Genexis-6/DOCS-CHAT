import { Outlet } from "react-router-dom"
import NavBar from "../MainComponets/navBar"
import "./static/css/Chat.css"
import "./static/css/ChatMobileView.css"

export default function ChatLayout({isAuthenticated, setShowPopUpMenu, setPopUpType}){

    return <>
    <NavBar isAuthenticated={isAuthenticated} setShowPopUpMenu ={setShowPopUpMenu} setPopUpType = {setPopUpType}/>
    <Outlet/>
    </>
}