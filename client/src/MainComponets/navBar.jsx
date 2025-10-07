import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, Menu, X , LogOutIcon} from "lucide-react";
import { MdOutlineChat, MdOutlineCreate } from "react-icons/md";
import { FcCollaboration } from "react-icons/fc";
import logo from "../assets/logo.svg";
import { KeyRound} from "lucide-react";
import { PiCashRegisterThin } from "react-icons/pi";
import { useNavigate } from "react-router-dom";



export default function NavBar({ isAuthenticated, setShowPopUpMenu, setPopUpType}) {
  const [isOpen, setIsOpen] = useState(false);
  const [chatDropDown, setChatDropDown] = useState(false)
  const navigate = useNavigate('/chat')

  const toggleMenu = () => {
    setIsOpen(!isOpen);

  };


  return (
    <nav className="navbar">
   

      <div className="nav-left">
        <NavLink to="/" className="logo-container">
          <img src={logo} alt="CollabDocs Logo" className="logo" />
          <h4>CollabDocs</h4>
        </NavLink>
      </div>

      {
       <div className="hamburger" onClick={toggleMenu}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </div>
      }
      
      <div className={`nav-links ${isOpen ? "nav-active" : ""}`}>
        {
          !isAuthenticated?(
            <>
            <NavLink to="/login">Login <span><KeyRound size={16}/></span></NavLink>
            <NavLink to="/register">Register <span><PiCashRegisterThin size={16}/> </span></NavLink>
            </>
          ):(
            <>
              <NavLink to="/home" className={({isActive})=>isActive?"isActive":""}>Home<span> <HomeIcon size={16}/></span></NavLink>
              
              <div className="chat-room-drop-down">
              <NavLink onClick={()=>{setChatDropDown(prev => !prev)}}>Chatroom <span><MdOutlineChat size={16} /></span></NavLink>
              {
                chatDropDown &&<div>
                <div onClick={()=>{setShowPopUpMenu(true); setIsOpen(false); setPopUpType("createRoom")}}>Create room</div>
                <div onClick={()=>navigate("/chat")}>View rooms</div>
              </div>
              }
              </div>
              <NavLink to="/create">Create <MdOutlineCreate size={16}/> </NavLink>
              <NavLink to="/collab">Collab <span> <FcCollaboration size={16} /> </span></NavLink>
              <NavLink to="/logout">Logout <span> <LogOutIcon size={16}/></span></NavLink>
            </>
          )
        }

      </div>
    </nav>
  );
}


