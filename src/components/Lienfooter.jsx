import { Link } from "react-router-dom";
import "./Navbar.css"

export default function Lienfooter(params) {
    return(
        <>
        
        <ul>
            <div>
            <h2 className="logof">Seeflix</h2>
        </div>
            <li>
                <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/about">About</Link>
            </li>
            <li>
                <Link to="/contact">Contact</Link>
            </li>
            <li>
                <Link to="/media">Media</Link>
            </li>
        </ul>
            <h1 className="logo">Seeflix</h1>
        </>
    )
    
};