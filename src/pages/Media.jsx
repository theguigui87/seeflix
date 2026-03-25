
import Header from  "../components/Header";
import MediaListsiute from "../components/MediaListsuite";
import { shows_movies } from "../data/shows&movies";
import "./Media.css"
import Footer from "../components/footer";


export default function Media(){
    return(
        <>
              <Header />
        <h2 className="media">
        Explore 
        </h2>
        <MediaListsiute  title="shows_movies" items={shows_movies} />
        <Footer />
        </>
    )
}
