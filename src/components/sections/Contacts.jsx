export const Contacts = () => {
    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
            <div className="max-w-3xl w-full mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    Contact Me
                </h2>

                <div className="grid gap-6 md:grid-cols-2">
                    <a
                        href="mailto:yungktechnologies@gmail.com"
                        className="rounded-xl border border-white/10 bg-white/5 p-8 text-center transition-all hover:-translate-y-1 hover:border-blue-500/50"
                    >
                        <h3 className="mb-3 flex items-center justify-center gap-2 text-xl font-semibold text-white">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-5 w-5 text-blue-400"
                            >
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                            Email
                        </h3>
                        <p className="text-gray-300">yungktechnologies@gmail.com</p>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/andrew5yungk/"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 bg-white/5 p-8 text-center transition-all hover:-translate-y-1 hover:border-purple-500/50"
                    >
                        <h3 className="mb-3 flex items-center justify-center gap-2 text-xl font-semibold text-white">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="h-5 w-5 text-purple-400"
                            >
                                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
                            </svg>
                            LinkedIn
                        </h3>
                        <p className="text-gray-300">Visit my LinkedIn profile</p>
                    </a>
                </div>
            </div>
        </section>
    );
};