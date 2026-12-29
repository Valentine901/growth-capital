import CryptoNavbar from "./components/CryptoNavbar";
import Navbar from "./components/Navbar";
import HomePg from "./pages/HomePg";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Plans from "./pages/Plans";
import Assurance from "./pages/Assurance";
import Guide from "./pages/Guide";
import Testimonial from "./pages/Testimonial";
import OurTeam from "./pages/OurTeam";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import { MessageCircle } from "lucide-react";
import ScrollReveal from "./components/ScrollReveal";

const GrowthGeneralPage = () => {

    return (
       <div className="relative min-h-screen w-full overflow-x-clip bg-black text-white">
            <CryptoNavbar />

            <Navbar />

            {/* home */}
            <ScrollReveal>
                <HomePg />
            </ScrollReveal>

            {/* about */}
            <ScrollReveal>
                <About />
            </ScrollReveal>

            {/* portfolio */}
            <ScrollReveal>
                <Portfolio />
            </ScrollReveal>

            {/* plans */}
            <ScrollReveal>
                <Plans />
            </ScrollReveal>

            {/* Assurance */}
            <ScrollReveal>
                <Assurance />
            </ScrollReveal>

            {/* Guide */}
            <ScrollReveal>
                <Guide />
            </ScrollReveal>

            {/* Our Team */}
            <ScrollReveal>
                <OurTeam />
            </ScrollReveal>

            {/* Testimonial */}
            <ScrollReveal>
                <Testimonial />
            </ScrollReveal>

            {/* Contact */}
            <ScrollReveal>
                <Contact />
            </ScrollReveal>

            {/* Footer */}
            <Footer />

       
        </div>
    )
}

export default GrowthGeneralPage