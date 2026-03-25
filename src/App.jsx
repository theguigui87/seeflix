
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Media from "./pages/Media";



function App() {
  return (
    <>
  <Router>
    

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/media" element={<Media />} />
      </Routes>

    </Router>
    
    </>
  )
};

export default App;
