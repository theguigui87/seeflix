import Mediasuite   from "./MediaCardsuite"
import "./medialistsuite.css"


export default function MediaListsiute({title,items}){
    return(
        <>
        <div className="Media_list">
                     
                     <div className="Media-items">
                    {items.map((item => ( 
                        <Mediasuite key={item.id} title={item.title} cover={item.cover} rating={item.rating} Type={item.Type} />
                    )))}
                     </div>
                </div>
        </>
    );
}