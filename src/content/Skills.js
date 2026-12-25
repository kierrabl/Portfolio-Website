import SkillCard from "./SkillCard";

const skills = [
    { name: "Python", icon: "python/python-original.svg" },
    { name: "Java", icon: "java/java-original.svg" },
    { name: "C++", icon: "cplusplus/cplusplus-original.svg" },
    { name: "C", icon: "c/c-original.svg" },
    { name: "JavaScript", icon: "javascript/javascript-original.svg" },
    { name: "React", icon: "react/react-original.svg" },
    { name: "HTML", icon: "html5/html5-original.svg" },
    { name: "CSS", icon: "css3/css3-original.svg" },
    { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
    { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
    { name: "Git", icon: "git/git-original.svg" },
    { name: "OpenCV", icon: "opencv/opencv-original.svg" },
];

function Skills() {
    return (
        <section id="Skills" className="py-32 px-4 bg-transparent scroll-mt-32">
            <h2 className="text-5xl font-bold text-center text-white mb-12 font-body">Technical Skills</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
                {skills.map((skill, index) => (
                    <SkillCard key={index} {...skill} />
                ))}
            </div>
        </section>
    );
}

export default Skills;