import Navbar from "../components/Navbar";
import ServiceImg from '../assets/1.jpg'
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Trip from "../components/Trip";
function Service(){
    return(
        <>
            <Navbar />
            <Hero 
            cName="hero-mid"
            heroImg={ServiceImg}
            title = "Service"
            btnClass="hide"
            
            />
            <Trip />
            <Footer />
        </>
    )
}

export default Service;