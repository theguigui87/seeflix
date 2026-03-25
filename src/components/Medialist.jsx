import Mediacard from "./Mediacard";
import "./medialist.css"

export default function Medialist({title,items}){
    return(
        <>
        <div className="media_list">
             <h2 className="media_title">{title}</h2>
             <div className="media-items">
            {items.map((item => (
                <Mediacard key={item.id} title={item.title} cover={item.cover} rating={item.rating} Type={item.Type}/>
            )))}
             </div>
        </div>
       

        </>
    );
}