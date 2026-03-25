import Header from "../components/Header"
import "./about.css"
import Footer from "../components/footer"

export default function About(params) {
    return(
        <>
        <Header />
        <h1 className="titre">About us</h1>
        <p className="aboutext">We are the best streaning platform in the world!
           we bring distraction to your home with the higher experience
           our customer are really proud of our services.

        </p>

        <p className="aboutext1">
            We are the new generational of streaming platform we are ready to compete with the big names in the industry like netflix and disney plus.  
        </p>

        <p className="aboutext2">
            We are the best streaning platform in the world!
            we bring distraction to your home with the higher experience
            our customer are really proud of our services.
        </p>
          
          <p className="aboutext3">
            We are the best streaning platform in the world!
            we bring distraction to your home with the higher experience
            our customer are really proud of our services.
        </p>



        <Footer />
        </>
    )
}