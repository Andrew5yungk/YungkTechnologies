import profilePic from "../../assets/porfilePic.jpg";

const skillGroups = [
    {
        category: "Languages",
        skills: ["JavaScript (ES6+)", "Python", "HTML5", "CSS3", "SQL"],
    },
    {
        category: "Frontend",
        skills: ["React", "React Native", "Expo", "Angular", "Bootstrap", "jQuery", "Responsive Web Design", "Cross-Browser Compatibility"],
    },
    {
        category: "Backend & APIs",
        skills: ["Node.js", "Express.js", "Supabase", ".NET", "RESTful APIs", "API Integration", "Application Security"],
    },
    {
        category: "Databases",
        skills: ["MongoDB", "Mongoose", "Relational Database Design", "Schema Modeling", "Data Validation"],
    },
    {
        category: "Tools & Practices",
        skills: ["Git", "Vite", "Chrome DevTools", "Agile/Scrum", "Unit Testing", "CI/CD", "Cloud Deployment"],
    },
];

export const About = () => {

    return<section id="about"
     className="min-h-screen flex items-center justify-center py-20">

        <div className="max-w-3xl w-full mx-auto px-4 flex flex-col items-center">
            <img src={profilePic} alt="Andrew Yungk" className="mb-6 h-32 w-32 rounded-full object-cover ring-2 ring-blue-400/50" />
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">About Me</h2>

            <div className="w-full rounded-xl p-8 border border-white/10 bg-white/5 text-center hover:-translate-y-1 transition-all">
                <p className="text-gray-300 text-lg">
                    I’m a Full-Stack and Frontend Software Developer based in San Antonio, TX, with a passion for building responsive, 
                    user-friendly web applications. Backed by an Associate of Applied Science in Computer Science Management from Southern Careers Institute (completed November 2026), 
                    I combine formal technical training with hands-on experience across the entire development stack.
                    Currently, I split my time between building reusable React UI components and refining responsive layouts as a Frontend Developer for Darbe.co, and operating as a Full-Stack Developer at Yungk Technologies. 
                    Through my work, I collaborate directly with clients to turn business ideas into scalable features using React, Node.js, Express, SQL, and MongoDB. Whether I’m integrating RESTful APIs, refactoring legacy code for better performance, or tracing bugs from the database to the UI, my focus is always on writing clean, reliable, and maintainable code.
                    Before diving into software engineering, I spent several years in technical hardware and operations—configuring and troubleshooting commercial scanning hardware at Barcodes,
                Inc. and maintaining campus operations at Shakopee Schools. That background taught me how to stay calm under pressure, pay close attention to quality control,
                and solve complex real-world problems—skills I bring to every line of code I write today.</p>
            </div>
            <div id="skills" className="w-full mt-12">
                <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Skills</h3>
                <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    {skillGroups.map(({ category, skills }) => (
                        <div key={category} className="border-t border-white/10 pt-4">
                            <h4 className="mb-3 text-lg font-semibold text-gray-200">{category}</h4>
                            <ul className="flex list-none flex-wrap gap-3 p-0">
                                {skills.map((skill, index) => (
                                    <li
                                        key={skill}
                                        className={`rounded p-[1px] border border-white/30 bg-transparent transition-all duration-500 hover:-translate-y-0.5 hover:border-transparent hover:bg-[linear-gradient(to_right,#3b82f6,#9333ea)] hover:bg-[length:200%_100%] ${index % 2 === 0 ? "hover:bg-[position:0_0]" : "hover:bg-[position:100%_0]"} hover:shadow-[0_0_12px_rgba(59,130,246,0.45),0_0_22px_rgba(147,51,234,0.35)]`}
                                    >
                                        <span className="block rounded-[3px] bg-transparent text-white py-2 px-4 font-medium">
                                            {skill}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            

        </div>
     </section>
};