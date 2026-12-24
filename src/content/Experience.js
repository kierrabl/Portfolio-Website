import ExperienceCard from "./ExperienceCard";

const experiences = [
	{
		job: "Test Automation Developer Intern",
		subtitle: "Co-op Ambassador",
		companyAndLocation: "Ford Motor Company of Canada, Ottawa ON",
		timeFrame: "September 2025 - August 2026",
	},
	{
		job: " Teaching Assistant",
		subtitle: "COMP3005 (Database Management Systems)",
		companyAndLocation: "Carleton University, Ottawa ON",
		timeFrame: "January 2027 - Present",
	},
	{
		job: "Software and Business Mentor",
		companyAndLocation: "FIRST Robotics - Team 8729 Sparkling H2O, Ottawa ON",
		timeFrame: "September 2025 - Present",
	},
	{
		job: "Vice President of Communications",
		companyAndLocation: "Carleton AI Society, Ottawa ON",
		timeFrame: "September 2024 - October 2025"
	},
	{
		job: "Teaching Assistant",
		subtitle: "COMP1001 (Introduction to Computers for the Arts and Social Sciences)",
		companyAndLocation: "Carleton University, Ottawa ON",
		timeFrame: "January 2025 - April 2025",
	},
	{
		job: "Teaching Assistant",
		subtitle: "COMP1805 (Discrete Structures I)",
		companyAndLocation: "Carleton University, Ottawa ON",
		timeFrame: "September 2024 - December 2025",
	},
	{
		job: "Lead Administrative Student",
		companyAndLocation: "FIRST Robotics - Team 3683 Team DAVE, Waterloo ON",
		timeFrame: "September 2017 - January 2022",
	},
];

function Experience() {
    return (
        <section id="Experience" className="py-32 px-4 bg-transparent scroll-mt-32" style={{ scrollMarginTop: "0px" }}>
            <h2 className="text-5xl font-bold text-center text-white mb-12 font-body">Experience</h2>
            <div className="relative max-w-6xl mx-auto">
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white opacity-50 transform -translate-x-1/2"/>
                {experiences.map((experience, index) => (
                    <div
                        key={index}
                        className={`relative flex items-center mb-4 ${index % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}>
                        <div className="absolute left-4 md:left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg z-10" />
                        <div className={`w-full pl-12 md:w-1/2 md:pl-0 ${index % 2 === 0 ? "md:pr-6" : "md:pl-6"}`}>
                            <ExperienceCard {...experience} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Experience;
