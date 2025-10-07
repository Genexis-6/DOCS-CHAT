import collaboration from "../../assets/collaboration.svg"
import history from "../../assets/history.svg"
import access from "../../assets/access.svg"
import organize from "../../assets/organize.svg"
import secure from "../../assets/secure.svg"

export default function ThirdSection(){
    return <>
    <h2 className="heading">
    🚀 Why Choose Us? 
    </h2>
    <div className="thridSection">
        <div className="container">
            <div className="title">
            <div>
                    <img src={collaboration} alt="" />
            </div>
                <h3>
                Real-Time Collaboration  
                </h3>
            </div>

            <div className="text">
                <p>
                Edit, comment, and co-author documents simultaneously with your team. Watch updates happen live—no refresh needed!  
                </p>
            </div>
        </div>

        <div className="container">
            <div className="title">
            <div>
                    <img src={history} alt="" />
            </div>
                <h3>
                Version Control & History 
                </h3>
            </div>

            <div className="text">
                <p>
                Never lose track of changes. Our smart version history keeps every edit safe, so you can always revert back when needed.</p>
            </div>
        </div>

        <div className="container">
            <div className="title">
            <div>
                    <img src={access} alt="" />
            </div>
                <h3>
                Access Anywhere, Anytime 
                </h3>
            </div>

            <div className="text">
            <p>
            Work on your documents from any device. Whether you're on desktop, tablet, or mobile—stay connected and productive.</p>
            </div>
        </div>

        <div className="container">
            <div className="title">
            <div>
                    <img src={secure} alt="" />
            </div>
                <h3>
                Secure & Private  
                </h3>
            </div>

            <div className="text">
                <p>
                Your data is encrypted, protected, and stored safely. Collaborate confidently, knowing your information is secure.</p>
            </div>
        </div>

        <div className="container">
            <div className="title">
            <div>
                    <img src={organize} alt="" />
            </div>
                <h3>
                Organized & Easy to Use  
                </h3>
            </div>

            <div className="text">
                <p>
                Beautifully designed interface, intuitive navigation, and seamless integrations. Spend less time figuring out how things work, and more time getting things done.</p>
            </div>
        </div>
    </div>
    </>
}