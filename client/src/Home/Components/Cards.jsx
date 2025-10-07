import document from "../static/images/assets/documents.svg"

export default function Cards(){
    return <div className="card">
        <div className="card-img">
            <div>
                <img src={document} alt="" />
            </div>
        </div>
        <div className="card-discription">
            <span>name</span>
            <span>created at</span>
            <span>star</span>
        </div>
    </div>
}