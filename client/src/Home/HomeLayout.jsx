import { Outlet, NavLink} from "react-router-dom"
import NavBar from "../MainComponets/navBar"
import "./static/css/Home.css"
import "./static/css/HomeMobileView.css"


export default function HomeLayout({isAuthenticated, setShowPopUpMenu, setPopUpType}){
    return <>
    <NavBar isAuthenticated={isAuthenticated} setShowPopUpMenu = {setShowPopUpMenu} setPopUpType={setPopUpType}/>
    <Outlet/>
    </>
}