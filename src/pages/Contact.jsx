import Header from "../components/Header";
import "./contact.css"
import Footer from "../components/footer";
export default function ContactForm(params) {
    return(
        <>
        <Header />
        <div className="contact">
            <h2 className="title">Contact Us</h2>
            <p className="text">We would love to hear from you! Please fill 
              out the form below to get in touch with us.</p>
            <form className="form">
               <h3 className="name">Name</h3> 
             <input 
             className="input1"
             type="text"
             placeholder="Your Name"  
             name="Name"/>

              <h3 className="email">Email</h3>
             <input 
             className="input2"
             type="email" 
             placeholder="Your Email" />
             <h3 className="message">Message</h3>
             <textarea className="input3" placeholder="Your Message" ></textarea>
             <button className="butn" type="submit">Send Message</button>   
            </form>
        </div>
        <Footer />
        </>
    )
    
};