import { BrowserRouter } from "react-router-dom";
import Navbar from "./content/Navbar";
import About from "./content/About";
import Experience from "./content/Experience"
import Projects from "./content/Projects"
import Skills from "./content/Skills";

function App() {
	return (
		<div className="bg-custom-background">
			<BrowserRouter>
				<Navbar />
				<About />
				<Experience />
				<Skills />
				<Projects />
			</BrowserRouter>
		</div>
	);
}

export default App;
