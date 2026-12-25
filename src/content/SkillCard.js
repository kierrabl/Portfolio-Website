function SkillCard({ name, icon }) {
    return (
        <div className="group p-6 border border-gray-300 rounded-lg shadow-lg bg-white bg-opacity-70 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`}
                alt={name}
                className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all duration-300"
            />
            <p className="text-sm font-semibold font-body text-custom-text">{name}</p>
        </div>
    );
}

export default SkillCard;