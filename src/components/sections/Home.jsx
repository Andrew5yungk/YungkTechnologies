import logo from "../../assets/logo.svg";

export const Home = () => { 
    return <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >

    <div className="text-center z-10 px-4">
        <img src={logo} alt="Yungk Technologies logo" className="mx-auto mb-6 h-120 w-110 rounded-full object-cover bg-transparent" />
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-[0_0_14px_rgba(0,170,255,0.7)]">
            Welcome to Yungk Technologies!</h1>

        <p className="text-cyan-400 text-xl mb-8 max-width-lg mx-auto">
            I'm Andrew Yungk, a passionate developer creating innovative solutions.
        </p>
        <div className="flex justify-center space-x-4">
            <span className="rounded p-[1px] border border-white/30 bg-transparent transition-all duration-500 hover:-translate-y-0.5 hover:border-transparent hover:bg-[linear-gradient(to_right,#3b82f6,#9333ea)] hover:bg-[length:200%_100%] hover:bg-[position:0_0] hover:shadow-[0_0_12px_rgba(59,130,246,0.45),0_0_22px_rgba(147,51,234,0.35)]">
                <a href="#projects" className="block rounded-[3px] bg-transparent text-white py-3 px-6 font-medium">
                    View Projects
                </a>
            </span>
            <span className="rounded p-[1px] border border-white/30 bg-transparent transition-all duration-500 hover:-translate-y-0.5 hover:border-transparent hover:bg-[linear-gradient(to_right,#3b82f6,#9333ea)] hover:bg-[length:200%_100%] hover:bg-[position:100%_0] hover:shadow-[0_0_12px_rgba(59,130,246,0.45),0_0_22px_rgba(147,51,234,0.35)]">
                <a href="#contact" className="block rounded-[3px] bg-transparent text-white py-3 px-6 font-medium">
                    Contact Me
                </a>
            </span>
        </div>
    </div>

    </section>
}