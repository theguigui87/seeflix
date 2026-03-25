import "./mediacard.css"
import { MdStar } from "react-icons/md";

export default function Mediasiute({title,cover,rating,Type}) {
    return(
        <>
         <div className="mediacard">
            <div className="mediacardimage">
                <img src={cover} alt={title} width={"232px"} height={"390px"} />
            </div>
            <div className="mediacardinfo">
            <h3 className="mediacard_title">{title}</h3>
           <p className="mediacard_rating">
                <MdStar color="#ffbb00"/> {rating}
            </p>
            <p className="type">Type: {Type}</p>
        </div>
         </div>
        </>
    );
}