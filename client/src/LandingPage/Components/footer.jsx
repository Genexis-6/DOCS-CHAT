import logo from "../../assets/logo.svg"
import facebook from "../../assets/facebook.svg"
import whatsapp from "../../assets/whatsapp.svg"
import instagram from "../../assets/instagram.svg"
import github from "../../assets/github.svg"


export default function Footer(){
    return <div className="footer">
        <div className="f">
        <div className="footer-img">
        Your Ideas. One Place. Unlimited Possibilities.
        </div>
        </div>
        <div className="text-section">
            <div>
                <div className="name">
                    <img src={logo} alt="" />
                    <h3>CollabDocs</h3>
                </div>
                <div className="description">
                CollabDocs is your trusted platform for seamless document collaboration. Secure, real-time editing designed to keep your team productive and connected.
                </div>
            </div>

            <div>
                <div className="footer-routes" onClick={()=>{window.location.href="/"}}>
                    .Home
                </div>
            </div>
        </div>
        <hr />
        <div className="terms">
            <div>
            Copyright 2025@collabdocs.All Rights Reserved
            </div>
            <div className="icons">
                <div>
                    <img src={facebook} alt="" />
                </div>
                <div>
                    <img src={instagram} alt="" />
                </div>
                <div>
                    <img src={github} alt="" />
                </div>
                <div>
                    <img src={whatsapp} alt="" />
                </div>
            </div>
        </div>
    </div>
}