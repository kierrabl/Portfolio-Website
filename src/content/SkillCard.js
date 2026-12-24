function SkillsCard({ name, icon }) {
    return (
        <div className="group p-6 border border-gray-300 rounded-lg shadow-lg bg-white bg-opacity-70 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <i className={`${icon} colored text-5xl grayscale group-hover:grayscale-0 transition-all duration-300`} />
            <p className="text-sm font-semibold font-body text-custom-text">{name}</p>
        </div>
    );
}

export default SkillsCard;