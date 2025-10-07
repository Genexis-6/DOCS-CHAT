import { mainUrl } from "../../../config";

export const handleReg = async (payload, e, sendNotification, navigate, setSubmit) =>{
    
    try{
        const fetchData = await fetch(`${mainUrl}/security/registration`, {
            method:"POST",
            credentials:"include",
            headers:{
                "Content-type": "application/json"
            },
            body:JSON.stringify(payload)
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            setSubmit(false)
            sendNotification("user created successfully")
            e.target.reset()
            navigate("/login")

        }
        else if(fetchData.status === 403){
            setSubmit(false)
            sendNotification("password must match with confirm passwrd")
        }
        else if(fetchData.status == 400){
            setSubmit(false)
            sendNotification("user already exist")
        }
        else{
            setSubmit(prev => !prev)
            throw new Error("error submitting data")
        }

    }catch(error){
        console.log(
            "error due to ", error
        )
    }
}


export const handleLogin = async (payload, e, setSubmit, sendNotification, setAuthToken) =>{

    try{
        const fetchData = await fetch(`${mainUrl}/security/token`, {
            method:"POST",
            credentials:"include",
            headers:{
                "Content-type": "application/x-www-form-urlencoded"
            },
            body:payload
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            setAuthToken(data.access_token)
            e.target.reset()
            sendNotification("logged in successfully")
            sessionStorage.setItem("isAuthenticated", "true")
            setSubmit(false)


        }
        else if(fetchData.status === 404){
            setSubmit(false)
            sendNotification("user not found")
        }
        else if(fetchData.status === 400){
            setSubmit(false)
            sendNotification("invalid password")
        }
        else{
            throw new Error("error submitting data")
        }

    }catch(error){
        console.log(
            "error due to ", error
        )
    }

}


