import { NavLink } from "react-router-dom"
import { handleReg } from "./static/service/authForm"
import { useNavigate } from "react-router-dom"
import "./static/auth.css"
import "./static/mobileView.css"
import { useState, useEffect } from "react"




export default function Register({sendNotification, isAuthenticated, authToken}){
    const navigate = useNavigate()
    const [submit, setSubmit] = useState(false)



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
        const firstname = formData.get("firstname")
        const lastname = formData.get("lastname")
        const email = formData.get("email")
        const password = formData.get("password")
        const confirmPassword = formData.get("confirmPassword")


        if(firstname.trim() === "" || lastname.trim() === "" || email.trim() === "" || password.trim() === "" || confirmPassword.trim() === ""){
            sendNotification("filed must not be empty")
        }else{
            const data = {
                firstname: firstname,
                lastname: lastname,
                email: email,
                confirm_password:confirmPassword,
                password: password,
                
            }
            handleReg(data, e, sendNotification, navigate, setSubmit)
        }
    }



    return <>
<div className="registration">
    <div>
        <div className="details">
            <h1>
                Create your account
            </h1>
            <span>
                fill the form bellow to create an account
            </span>
        </div>

        <div className="form-section">

            <form onSubmit={handleSubmittion}>
                <div className="section">
                    <div>
                        <label htmlFor="">First name*</label>
                        <input type="text"  placeholder="firstname" name="firstname" required/>
                    </div>

                    <div>
                        <label htmlFor="">Last name*</label>
                        <input type="text"  placeholder="lastname" name="lastname" required />
                    </div>
                </div>

                <div className="email">
                    <label htmlFor="">Email*</label>
                    <input type="text"  placeholder="email"  name="email" required/>
                </div>

                <div className="section">  
                    <div>

                        <label htmlFor="">Password*</label>
    
                        <input type="password" placeholder="password"   name="password" required/>
                    </div>

                    <div>
                        <label htmlFor="">Confirm password*</label>
                        <input type="password" placeholder="password" name="confirmPassword" required />
                    </div>
                </div>
                <span>click <NavLink to={"/login"}>here</NavLink> to login 
                </span>
                <button >
                   {submit?"Submitting...": "Register"}
                </button>
            </form>

        </div>
    </div>

    <div className="reg-display">
    </div>
</div>
    </>
}