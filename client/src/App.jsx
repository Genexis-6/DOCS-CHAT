import { Route, BrowserRouter, Routes} from "react-router-dom"
import Layout from "./MainComponets/layout"
import LandinPage from "./LandingPage/landingPage"

import Notification from "./MainComponets/notification"
import { useState, useEffect } from "react"
import Logout from "./Authentication/Logout"
import { requestNewToken, current_user } from "./Authentication/static/service/requestDetails"
import { serverWsUrl } from "./config"

import Register from "./Authentication/Register"
import Login from "./Authentication/Login"

import HomeLayout from "./Home/HomeLayout"
import Home from "./Home/Pages/Home"

import PopUpRoomMenu from "./Chat/Components/PopupMenu"
import ChatLayout from "./Chat/ChatLayout"
import ChatLubby from "./Chat/pages/chatLubby"
import { requestAllRoom } from "./Chat/static/js/requestData"





function App() {
  const [notification, setNotification] = useState(null)
  const [authToken, setAuthToken] = useState("");
  const isAuthenticated = sessionStorage.getItem("isAuthenticated") === "true";
  const userDetails = JSON.parse(sessionStorage.getItem("userDetails")) || {}
  const [popUpMenu, setShowPopUpMenu] = useState(false)
  const [clickedRoomName, setClickedRoomName] = useState(null)
  const [allRooms, setAllRooms] = useState([])
  const [filteredRooms, setFilteredRooms] = useState([])
  const [screenWidth, setScreenWidth] = useState(window.innerWidth)
  const [accessRoom, setAccessRoom] = useState(sessionStorage.getItem("access") || "")
  const chatRoomSocketUrl = clickedRoomName && (userDetails && userDetails.email)?`${serverWsUrl}/chatroom/${clickedRoomName}/${userDetails.email}`: null
  
  const [popUpType, setPopUpType] = useState("")

  const getRooms = () =>{
    if(authToken){
      requestAllRoom(authToken, setAllRooms, setFilteredRooms)
    }
  }

  const displayPopUp = () =>{
    setShowPopUpMenu(prev => !prev)
    getRooms()
    
  }

  // const resetState = () =>{

  // }

  useEffect(
    ()=>{
      if(authToken){
        requestAllRoom(authToken, setAllRooms, setFilteredRooms)
      }
    },[authToken, isAuthenticated]
  )

  useEffect(
    ()=>{
      if(authToken && isAuthenticated){
        current_user(authToken)
      }
    }, [authToken, isAuthenticated]
  )

  useEffect(
    ()=>{
      if(isAuthenticated && !authToken){
        requestNewToken(setAuthToken)
        getRooms()
      }
    },[isAuthenticated, authToken]
  )

  const sendNotification = (msg) =>{
    setNotification(msg)
  }
  const closeNotification = () =>{
      setNotification(null)

  }


  useEffect(
    ()=>{
        const handleResize = ()=>{
            setScreenWidth(window.innerWidth)
        };
        window.addEventListener("resize", handleResize)

        return () =>{
            window.removeEventListener("resize", handleResize)
        }
    },
    [])
    
    console.log(popUpType)
    console.log(clickedRoomName)
    console.log(accessRoom)
    console.log(chatRoomSocketUrl)
  return <>
  {notification && <Notification   onClose={closeNotification} message={notification}/>}
  {popUpMenu && <PopUpRoomMenu sendNoification={sendNotification} displayPopUp = {displayPopUp} authToken={authToken} 
  popUpType={popUpType} clickedRoomName={clickedRoomName} setAccessRoom ={setAccessRoom} />}
  <BrowserRouter>
      <Routes>
          <Route element={<Layout isAuthenticated={isAuthenticated} setShowPopUpMenu = {setShowPopUpMenu}/>} path="/">
                <Route index element={<LandinPage/>} />
                <Route path="register" element ={<Register sendNotification={sendNotification} isAuthenticated={isAuthenticated} authToken={authToken}/>}/>
                <Route path="login" element ={<Login sendNotification={sendNotification} setAuthToken={setAuthToken} isAuthenticated={isAuthenticated} authToken={authToken}/>} />
                <Route path="/logout" element={<Logout setAuthToken={setAuthToken} isAuthenticated={isAuthenticated} setShowPopUpMenu = {setShowPopUpMenu} setAccessRoom={setAccessRoom}/>}/>
          </Route>

          <Route element={<HomeLayout  isAuthenticated={isAuthenticated}  setShowPopUpMenu = {setShowPopUpMenu} setPopUpType = {setPopUpType}/>} path="home">
              <Route index element ={<Home />}/>
          </Route>  
          <Route path="chat" element={<ChatLayout isAuthenticated={isAuthenticated} setShowPopUpMenu = {setShowPopUpMenu} setPopUpType = {setPopUpType}/>} >
            <Route index element ={<ChatLubby setShowPopUpMenu={setShowPopUpMenu} allRooms={allRooms.length>0 && allRooms}
              filteredRooms = {filteredRooms} setFilteredRooms = {setFilteredRooms} sendNotification={sendNotification} 
              getRooms={getRooms} screenWidth={screenWidth} setClickedRoomName = {setClickedRoomName} setPopUpType ={setPopUpType} 
              userDetails={userDetails && userDetails} accessRoom ={accessRoom && accessRoom} chatRoomSocketUrl={chatRoomSocketUrl} authToken={authToken}
         
              />}/>
          </Route>
      </Routes>
  </BrowserRouter>
  </>
}

export default App
