import FirstSection from "./Components/firstSection"
import SecSection from "./Components/secSection"
import ThirdSection from "./Components/thirdSection"
import FourthSection from "./Components/fourthSection"
import Footer from "./Components/footer"
import "./static/landingPage.css"
import "./static/mobileView.css"

export default function LandinPage(){
    return <div>
        <FirstSection/>
        <SecSection/>
        <ThirdSection/>
        <FourthSection/>
        <Footer/>
    </div>
}

