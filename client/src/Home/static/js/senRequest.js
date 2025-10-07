import { mainUrl } from "../../../config";


export const requestCreateRoom = async (payload, setSubmit, sendNotification, authToken, displayCreateRoom) =>{

    try{
        const fetchData = await fetch(`${mainUrl}/chat/create`, {
            method:"POST",
            credentials:"include",
            headers:{
                "Content-type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },
            body:JSON.stringify(payload)
        })
        if(fetchData.ok){
            setSubmit(false)
            const data = await fetchData.json()
            sendNotification(data)
            displayCreateRoom()


        }
        else if(fetchData.status === 401){
            setSubmit(false)
            sendNotification("user not authorized")
        }
        else if(fetchData.status === 403){
            setSubmit(false)
            sendNotification("room with this name already exist")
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





