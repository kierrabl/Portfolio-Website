import SkillCard from "./SkillCard";

const skills = [
    { name: "Python", icon: "devicon-python-plain" },
    { name: "Java", icon: "devicon-java-plain" },
    { name: "C++", icon: "devicon-cplusplus-plain" },
    { name: "C", icon: "devicon-c-plain" },
    { name: "JavaScript", icon: "devicon-javascript-plain" },
    { name: "React", icon: "devicon-react-original" },
    { name: "HTML", icon: "devicon-html5-plain" },
    { name: "CSS", icon: "devicon-css3-plain" },
    { name: "Tailwind CSS", icon: "devicon-tailwindcss-original" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
    { name: "Git", icon: "devicon-git-plain" },
    { name: "OpenCV", icon: "devicon-opencv-plain" },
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