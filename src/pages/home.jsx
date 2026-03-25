import { Link } from "react-router-dom";
import Header from  "../components/Header";
import Medialist from "../components/Medialist";
import { trending_movies } from "../data/trending_movies";
import {top_shows}  from "../data/top_shows"
import Footer from "../components/footer";

import "./home.css"


export default function Home(params) {
    return(
    <>
    
    <Header />
       <Link To="/Media" className="btn-style">
      Explore
    </Link>
    <Medialist  title="top_shows" items={top_shows} />
    <Medialist title="trending_movies" items={trending_movies} />
     <h3 className="herotext">Streaming is no longer a luxury,it’s a Lifestyle</h3>
    <Footer />
    </>
    );
}