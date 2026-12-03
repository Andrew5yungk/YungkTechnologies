export const Projects = () => {
    return <section id="projects" className="min-h-screen flex items-center justify-center py-20">
        <div className="max-w-3xl w-full mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                My Projects
            </h2>
            <a
                href="https://andrew5yungk.github.io/Digital-Business-Card/"
                target="_blank"
                rel="noreferrer"
                className="group grid overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all hover:-translate-y-1 hover:border-blue-500/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 md:grid-cols-2"
            >
                <div className="flex min-h-56 items-center justify-center bg-black/40 p-8 md:min-h-72">
                    <img
                        src="https://andrew5yungk.github.io/Digital-Business-Card/logo.jpg"
                        alt="Yungk Technologies logo"
                        loading="lazy"
                        className="h-36 w-36 rounded-xl object-contain"
                    />
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                    <p className="mb-2 text-sm font-medium text-blue-300">Yungk Technologies</p>
                    <h3 className="text-2xl font-bold text-white">Digital Business Card</h3>
                    <p className="mt-3 text-gray-300">
                        A mobile-friendly profile with quick contact actions, tech expertise, and a scannable QR code.
                    </p>
                    <span className="mt-6 font-semibold text-white transition-colors group-hover:text-blue-300">
                        View project
                    </span>
                </div>
            </a>
        </div>
    </section>
};