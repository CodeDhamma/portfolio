import { AboutSection } from "../components/AboutSection"
import { Captcha } from "../components/Captcha"
import { ContactSection } from "../components/ContactSection"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { HeroSection } from "../components/HeroSection"
import { ProjectSection } from "../components/ProjectSection"
import { SkillsSection } from "../components/SkillsSection"

export const Home = () => {
    return (
       
            <div className="min-h-screen bg-background text-forground overflow-x-hidden">
               
                {/* Theme Toggle */}
               

                {/* background Effect */}
                
                

                {/* Main Content */}
               
                    <main>

                        <Header />
                        <HeroSection />
                        <AboutSection />
                        <SkillsSection />
                        <ProjectSection />
                        <ContactSection />
                        
                    </main>

                    <Captcha />
               
                
                {/* footer */}
            <Footer />


            </div>


    )
}

