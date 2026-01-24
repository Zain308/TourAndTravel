import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import heroImg from "../assets/12.jpg";
import Destination from "../components/Destination";
import Trip from "../components/Trip";
import Footer from "../components/Footer";


function Home(){
    return(
        <>
            <Navbar />
            <Hero 
            cName="hero"
            heroImg={heroImg}
            title = "Your Journey is Your Story"
            text = "Choose Your Favourite Destination."
            buttonText="Travel Plan"
            url = "/"
            btnClass="show"
            />
            <Destination />
            <Trip />
            <Footer />
        </>
    )   
}

export default Home;