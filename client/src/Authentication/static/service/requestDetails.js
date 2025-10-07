import { mainUrl } from "../../../config"

export const current_user = async (authtoken) =>{
    
    try{
        const fetchData = await fetch(`${mainUrl}/security/user_details`, {
            method:"GET",
            credentials:"include",
            headers:{
                "Content-type": "application/json",
                "Authorization": `Bearer ${authtoken}`
            }
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            sessionStorage.setItem("userDetails", JSON.stringify(data))


        }
        else{
            throw new Error("error getting user data")
        }

    }catch(error){
        console.log(
            "error due to ", error
        )
    }

}


export const requestNewToken = async (setAuthToken) =>{
    
    try{
        const fetchData = await fetch(`${mainUrl}/security/refresh_token`, {
            method:"GET",
            credentials:"include",
            headers:{
                "Content-type": "application/json",
    
            }
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            
            setAuthToken(data.access_token)


        }
        else{
            throw new Error("error getting access_token")
        }

    }catch(error){
        console.log(
            "error due to ", error
        )
    }

}