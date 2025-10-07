import "./static/auth.css"
import "./static/mobileView.css"
import { NavLink } from "react-router-dom"
import { useState } from "react"
import {MdOutlineVisibility, MdOutlineVisibilityOff} from "react-icons/md"
import { handleLogin } from "./static/service/authForm"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"


export default function Login({sendNotification, setAuthToken, isAuthenticated, authToken}){
    const [isVisible, setIsVisible] = useState(false)
    const [submit, setSubmit] = useState(false)
    const navigate = useNavigate()


    useEffect(
        ()=>{
            if(isAuthenticated && authToken){
                navigate("/home")
            }

        },[authToken, isAuthenticated]
    )

    const handleSubmittion = (e) =>{
        setSubmit(true)
        e.preventDefault()

        const formData = new FormData(e.target)
        const email = formData.get("email")
        const password = formData.get("password")



        if(email.trim() === "" || password.trim() === ""){
            sendNotification("filed must not be empty")
        }else{
            const data = {
                username: email,
                password: password,

            }
            const processedData = new URLSearchParams(data).toString()
            handleLogin(processedData, e, setSubmit, sendNotification, setAuthToken)
        }
    }


    return <div className="registration">
        <div>
            <div className="details">
                <h1>
                    Welcome Back
                </h1>
                <span>
                    your email and password to are required
                </span>
            </div>

            <div className="login-form-section">

                <form onSubmit={handleSubmittion}>
                    <div>
                        <label htmlFor="">Email*</label>
                        <input type="text"  placeholder="email"  name="email" required/>
                    </div>
                    <div>
                        <label htmlFor="">Password*</label>
                        <input type={!isVisible?"password":"text"} placeholder="password" name="password" required />
                    </div>
                    <div>
                    <span className="showPass" onClick={()=>{setIsVisible(prev => !prev)}}>
                            {
                            isVisible?<MdOutlineVisibilityOff/>:<MdOutlineVisibility/>
                            }
                        </span>
                        <span>click <NavLink to={"/register"}>here</NavLink> to register</span>
                        <button >
                        {submit?"Submitting...": "Login"}
                        </button>
                    </div>
                </form>

            </div>
        </div>

        <div className="reg-display">
        </div>
    </div>
}