import { ArrowDown } from "lucide-react"
import { Link } from "react-router-dom"

export const HeroSection = () => {
    return (
        <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4 ">
            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold -tracking-tight">
                        <span className="opacity-0 animate-fade-in">Hi, Welcome </span>
                        <span className="text-amber-400 opacity-0 animate-fade-in-delay-1">Code</span>
                        <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">Dhamma</span>
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3 ">
                        A Full Stack MERN Developer specializing in building professional, responsive, and scalable web applications. With expertise in MongoDB, Express.js, React.js, and Node.js, create seamless user experiences backed by robust server-side logic. From designing intuitive frontends to developing secure APIs and integrating databases,  deliver end-to-end solutions tailored to client needs.
                    </p>
                    <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                        <Link to={'#projects'} className="cosmic-button">
                            View My Work
                        </Link>
                       
                    </div>
                </div>
            </div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce ">
                    <span className="text-sm text-muted-foreground mb-2">Scroll</span>
                    <ArrowDown className="h-5 w-5 text-primary" />
            </div>
        </section>
    )
}