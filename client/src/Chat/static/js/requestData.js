import { mainUrl } from "../../../config";


export const requestCreateRoom = async (payload, setSubmit, sendNotification, authToken, displayPopUp) =>{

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
            displayPopUp(false)
           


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


export const requestAllRoom = async (authToken, setAllRooms, setFilteredRooms) =>{

    try{
        const fetchData = await fetch(`${mainUrl}/chat/all_rooms`, {
            method:"GET",
            credentials:"include",
            headers:{
                "Content-type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            setAllRooms(data)
            setFilteredRooms(data)


        }
        else if(fetchData.status === 401){
            console("user not authorized")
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



export const privateRoomLogin = async (authToken, payload, sendNotification, setSubmit,  setAccessRoom, displayPopUp) =>{

    try{
        const fetchData = await fetch(`${mainUrl}/chat/private_room_login`, {
            method:"POST",
            credentials:"include",
            headers:{
                "Content-type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },body:JSON.stringify(payload)
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            console.log(data)
            sendNotification(`Access granted, now you can access "${payload.room_name}"😁`)
            setSubmit(false)
            setAccessRoom(payload.room_name)
            displayPopUp(false)
            
            sessionStorage.setItem("access", `${payload.room_name}`)


        }
        else if(fetchData.status === 401){
            console("user not authorized")
            setSubmit(false)
        }
        else if(fetchData.status === 403){
            sendNotification("invalid password")
            setSubmit(false)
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




export const requestChatHistory = async (authToken, payload, setHistory) =>{

    try{
        const fetchData = await fetch(`${mainUrl}/chat/chat_history`, {
            method:"POST",
            credentials:"include",
            headers:{
                "Content-type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },body:JSON.stringify(payload)
        })
        if(fetchData.ok){
            const data = await fetchData.json()
            console.log(data)
            setHistory(data)
        }
        else if(fetchData.status === 401){
            console("user not authorized")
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

