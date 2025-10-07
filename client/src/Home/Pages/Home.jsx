import { useState } from "react"
import Cards from "../Components/Cards"
import { Trash2,RefreshCw, ChevronDown} from "lucide-react"



export default function Home(){
    const [selectActivate, setSelectActivate] = useState(false)
    const [showDropDown, setShowDropDown] = useState(false)
    const [isChecked, setIsChecked] = useState(false)

    const handleCheckOp = () =>{
        setSelectActivate(true)
        setIsChecked(true)
        setShowDropDown(false)
    }
    return <div className="home">
        <div className="all-home-op">
            <div className="home-tab-op">
                <div className="select">
                    <input type="checkbox" checked = {isChecked} onChange={()=>{setIsChecked(prev=>!prev)}}/>
                    <div className="select-dropdown">
                        <ChevronDown size={20} onClick={()=>{setShowDropDown(prev=>!prev)}}/>
                        {
                            showDropDown && <div className="all-select-options">
                            <div onClick={()=>{handleCheckOp()}}>all</div>
                            <div onClick={()=>{setIsChecked(false)}}>none</div>
                            <div onClick={()=>{handleCheckOp()}} >stared</div>
                        </div>
                        }
                    </div>

                </div>
                <div className="reload">
                    <RefreshCw size={20}/>
                </div>
                {
                    isChecked && <div className="delete-selected">
                    <Trash2 size={20}/>
                </div>
                }

            </div>
            <div className="search-document">
                <input type="search" placeholder="search document" />
            </div>
        </div>
        <hr />
        <div className="display-documents">
            <div className="card-list">
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            <Cards/>
            </div>
        </div>
    </div>
}