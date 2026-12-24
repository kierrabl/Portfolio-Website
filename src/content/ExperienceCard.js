function ExperienceCard({ job, subtitle, companyAndLocation, timeFrame }) {
	return (
		<div className="p-6 border border-gray-300 rounded-lg shadow-lg bg-white bg-opacity-70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
			<h3 className="text-xl font-bold font-body text-custom-text mb-2">{job}</h3>
			{subtitle && (<span className="inline-block bg-custom-background text-custom-text text-xs font-semibold font-body px-3 py-1 rounded-md mb-2">{subtitle}</span>)}
			<p className="text-gray-600 font-body font-semibold text-sm italic">{companyAndLocation}</p>
			<p className="text-gray-500 text-sm font-body font-semibold italic">{timeFrame}</p>
		</div>
	);
}

export default ExperienceCard;
