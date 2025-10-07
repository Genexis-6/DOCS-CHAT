import display2 from "../static/images/display2.jpg"
import arrow from "../../assets/arrow.svg"
import { useNavigate } from "react-router-dom"


export default function SecSection(){
    const naigate = useNavigate()
    const handleNavigation = ()=>{
        naigate("/login")
    }
    return <div className="secSection">
        <h2 className="heading">
            ✨ Revolutionize Your Document Collaboration Experience
        </h2>
        <div>
            <div className="sec-text">
                <span>
                Say goodbye to endless email threads, version conflicts, and disorganized files.
            
                CollabDocs empowers teams, creators, businesses, and individuals to collaborate seamlessly on documents in real-time—anytime, anywhere.
                </span>
                <button onClick={handleNavigation}>try it out <span><img src={arrow} alt="" /></span></button>
            </div>
            <div className="sec-img">
                <div>
                    <img src={display2} alt="" />
                </div>
            </div>
        </div>

    </div>
}