import { Outlet } from "react-router-dom";
import NavBar from "./navBar";


export default function Layout({isAuthenticated, screenWidth, setShowCreateRoom}){
    return <>
    <NavBar isAuthenticated={isAuthenticated} screenWidth={screenWidth} setShowCreateRoom = {setShowCreateRoom}/>
    <Outlet/>
    </>
}