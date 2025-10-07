import { useNavigate } from "react-router-dom"

export default function FourthSection(){
    const navigate = useNavigate()

    const handleNavigation = () =>{
        navigate("/register")
    }
    return <>
    <hr />
    <div className="fourthSection">
        <div>

            <div className="fourth-text">
            <h2 className="heading">
                🌍 Who is it for?
            </h2>
                <ul>
                    <li>Startups & Teams needing centralized document spaces.</li>
                    <li>Students & Educators working on group projects and research.</li>
                    <li>Freelancers & Clients managing proposals, contracts, and creative content.</li>
                    <li>Writers & Editors co-authoring articles, books, or manuals.</li>
                </ul>
            </div>
        </div>

        <div>

            <div className="fourth-text">
            <h2 className="heading">
            🔥 Start Collaborating Smarter Today!
            </h2>
                <div>
                    Join thousands of professionals who trust CollabDocs to streamline their workflow, boost productivity, and bring ideas to life.   
                    <span>
                    <button onClick={handleNavigation}>Sign up now</button> <span> — It’s free to get started!</span>
                    </span>
                </div>

            </div>
        </div>
    </div>
    </>
}