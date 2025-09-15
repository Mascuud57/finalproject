import { BiCategory } from "react-icons/bi"
import Hero from "../Components/Home/Hero"
import Category from "./Category"
import About from "./About"
// import Contact from "./Contact"

function Home() {
    return (
        <div>
            <Hero/>
            <Category/>
            <About/>
            {/* <Contact/> */}
            
        </div>
    )
}

export default Home
